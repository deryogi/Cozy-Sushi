import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser, CDPSession, Page } from 'playwright-core';
import { build, preview, type PreviewServer } from 'vite';
import { afterAll, afterEach, beforeAll, beforeEach, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import type { Fingereingabe } from '../engine/index.ts';
import { type Ereignis, Spielstand } from '../schema/index.ts';

/**
 * Die Oberfläche in echtem Chrome: was zu sehen ist, und dass sie keinen Finger abfängt. Die Seite ist `index.html`
 * samt Stilen, nur steht statt `main.ts` ein Aufbau darin, der die Oberfläche mit von Hand geschriebenen Ständen
 * füttert und mitschreibt, was beim Bild darunter ankommt.
 */
type Fenster = { amBild: Fingereingabe[]; zeige(stand: Spielstand, ereignisse?: Ereignis[], sekunden?: number): void };
const AUFBAU = `
  import { leseFinger } from '/src/engine/index.ts';
  import { erzeugeOberflaeche } from '/src/ui/index.ts';
  window.amBild = [];
  leseFinger(document.querySelector('#bild'), (eingabe) => window.amBild.push(eingabe));
  const oberflaeche = erzeugeOberflaeche(document.querySelector('#oberflaeche'));
  window.zeige = (stand, ereignisse = [], sekunden = 1 / 60) =>
    oberflaeche.aktualisiere({ stand, finger: null, gezogen: null }, ereignisse, sekunden);
`;
const START = '<script type="module" src="./src/main.ts"></script>';

const stand = (teil: Partial<Spielstand> = {}): Spielstand =>
  Spielstand.parse({
    version: 1,
    zufall: 1,
    geld: 0,
    eingangFreiIn: 0,
    bisherBestellt: 0,
    letzteBestellung: null,
    plaetze: [],
    zutatenreihe: [null, null, null],
    regalOffen: false,
    geholt: null,
    durchgang: null,
    vorDemChef: null,
    ablauf: null,
    ablage: [],
    bekannteRezepte: [],
    bekannteZutaten: [],
    kenntAblage: false,
    kenntServieren: false,
    kenntAbkassieren: false,
    ...teil,
  });
const durchgang = { sushi: 'nigiri' as const, rezept: 'lachs-nigiri', handgriffe: [], zwischenstand: null, seit: 0 };
const fertig = {
  rezept: 'lachs-nigiri',
  stuecke: 1,
  handgriffe: [{ von: 'spieler' as const, note: 'sauber' as const, versatz: [0, 0] as [number, number] }],
  qualitaet: 100,
  stufe: 'prachtstueck',
  blueten: 3,
};
const FREI = stand();
const ANDERE: Spielstand[] = [
  FREI,
  stand({ durchgang }),
  stand({ vorDemChef: fertig }),
  stand({ ablauf: { art: 'tellerHinaus', seit: 0 } }),
];

const wurzel = join(import.meta.dirname, '../..');
let ordner: string;
let server: PreviewServer;
let browser: Browser;
let seite: Page;
let sitzung: CDPSession;
const fehler: string[] = [];

beforeAll(async () => {
  ordner = mkdtempSync(join(tmpdir(), 'cozy-sushi-oberflaeche-'));
  await build({
    root: wurzel,
    logLevel: 'error',
    build: { outDir: ordner, emptyOutDir: true },
    plugins: [
      {
        name: 'aufbau',
        transformIndexHtml: {
          order: 'pre',
          handler: (html) => {
            if (!html.includes(START)) throw new Error('index.html startet das Spiel nicht mehr wie erwartet');
            return html.replace(START, `<script type="module">${AUFBAU}</script>`);
          },
        },
      },
    ],
  });
  server = await preview({ root: wurzel, logLevel: 'error', build: { outDir: ordner }, preview: { host: '127.0.0.1', port: 0 } });
  browser = await starteBrowser();
  seite = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.goto(server.resolvedUrls!.local[0]!);
  await seite.waitForFunction(() => 'zeige' in window);
  sitzung = await seite.context().newCDPSession(seite);
}, 120_000);

afterAll(async () => {
  await seite?.close();
  await browser?.close();
  await server?.close();
  rmSync(ordner, { recursive: true, force: true });
});

beforeEach(async () => {
  await setzeFormat(390, 844);
  await zeige(FREI);
  await amBild();
});
afterEach(() => expect(fehler.splice(0)).toEqual([]));

const zeige = (s: Spielstand, ereignisse: Ereignis[] = [], sekunden = 1 / 60) =>
  seite.evaluate(([s, e, t]) => (window as unknown as Fenster).zeige(s, e, t), [s, ereignisse, sekunden] as const);

/** Was seit dem letzten Aufruf beim Bild ankam. */
const amBild = () => seite.evaluate(() => (window as unknown as Fenster).amBild.splice(0).map((eingabe) => eingabe.art));

async function setzeFormat(width: number, height: number) {
  await seite.setViewportSize({ width, height });
  await expect.poll(() => seite.evaluate(() => [innerWidth, innerHeight])).toEqual([width, height]);
}

const beruehre = (type: 'touchStart' | 'touchEnd', ...punkte: [number, number][]) =>
  sitzung.send('Input.dispatchTouchEvent', { type, touchPoints: punkte.map(([x, y]) => ({ x, y })) });

async function tippe(x: number, y: number) {
  await beruehre('touchStart', [x, y]);
  await beruehre('touchEnd');
}

/** Ort in %B -> CSS-Pixel, Design-Dokument 2.1: 100 %B breit, Unterkante (y = -44) 8 %H über dem unteren Rand. */
const pixel = (x: number, y: number, [breite, hoehe]: [number, number] = [390, 844]): [number, number] => [
  ((x + 50) / 100) * breite,
  0.92 * hoehe - ((y + 44) / 100) * breite,
];

const blueten = (seit: number, stufe = 'prachtstueck', anzahl = 3) =>
  stand({ vorDemChef: { ...fertig, stufe, blueten: anzahl }, ablauf: { art: 'blueten', seit } });
const gleiten = (seit: number) => stand({ vorDemChef: fertig, ablauf: { art: 'ablageHerein', seit } });

/** Was man von der Anzeige sieht: Zahl der Blüten, Name und Deckkraft. null, wenn nichts. */
const gesehen = () =>
  seite.evaluate(() => {
    const anzeige = document.querySelector<HTMLElement>('.blueten')!;
    if (!anzeige.checkVisibility()) return null;
    return [
      [...anzeige.querySelectorAll('.bluete')].filter((b) => b.checkVisibility({ visibilityProperty: true })).length,
      anzeige.querySelector('.stufenname')!.textContent,
      Number(Number(getComputedStyle(anzeige).opacity).toFixed(2)),
    ];
  });

test.each<[string, number, string]>([
  ['hausgemacht', 1, 'Hausgemacht'],
  ['schoener-teller', 2, 'Schöner Teller'],
  ['prachtstueck', 3, 'Prachtstück'],
])('%s: die Blüten kommen alle 0,3 Sekunden, der Name mit der ersten', async (stufe, anzahl, name) => {
  await zeige(blueten(0.29, stufe, anzahl));
  expect(await gesehen()).toBeNull();
  for (let i = 1; i <= anzahl; i++) {
    await zeige(blueten(i * 0.3, stufe, anzahl));
    expect(await gesehen(), `nach ${i} x 0,3 s`).toEqual([i, name, 1]);
  }
  // Bis zum Ende der Lage bleibt alles stehen, mehr wird es nicht.
  await zeige(blueten(anzahl * 0.3 + 1, stufe, anzahl));
  expect(await gesehen()).toEqual([anzahl, name, 1]);
});

test('während die Ablage hereingleitet, verblassen sie, danach sind sie weg', async () => {
  for (const [seit, deckkraft] of [[0, 1], [0.3, 0.5], [0.45, 0.25], [0.6, 0]] as const) {
    await zeige(gleiten(seit));
    expect(await gesehen(), `${seit} s`).toEqual([3, 'Prachtstück', deckkraft]);
  }
  for (const s of ANDERE) {
    await zeige(gleiten(0));
    await zeige(s);
    expect(await gesehen()).toBeNull();
  }
});

test('ohne neuen Spielstand ändert sich nichts, auch wenn Zeit vergeht', async () => {
  await zeige(blueten(0.3));
  await seite.waitForTimeout(700);
  await zeige(blueten(0.3));
  expect(await gesehen()).toEqual([1, 'Prachtstück', 1]);
});

const flaeche = () => seite.locator('.blueten').boundingBox();

test('schon vorhandene Blüten rücken nicht, wenn die nächste kommt', async () => {
  const orte = async () => (await seite.locator('.bluete').first().boundingBox())!.x;
  await zeige(blueten(0.3));
  const zuerst = await orte();
  await zeige(blueten(0.9));
  expect(await orte()).toBe(zuerst);
});

test('Blüten und Name fangen keinen Finger ab', async () => {
  await zeige(blueten(0.9));
  const mitte = async (teil: string): Promise<[number, number]> => {
    const { x, y, width, height } = (await seite.locator(teil).first().boundingBox())!;
    return [x + width / 2, y + height / 2];
  };
  for (const teil of ['.bluete', '.stufenname']) {
    expect(await seite.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, await mitte(teil)), teil).toBe('bild');
  }
  // Der Name liegt in der Arbeitsfläche, dort zählt der Finger für das Spiel. Die Blüten liegen darüber.
  await tippe(...(await mitte('.stufenname')));
  expect(await amBild()).toEqual(['aufsetzen', 'absetzen']);
});

/**
 * Alles am Bild gemessen. Gäste: Halstuch und Brust enden vor 49 % der Höhe. Teller bei (0, 16), Durchmesser 44: Sein
 * Rand reicht unten bis y = -6. Lachs: Er beginnt oben bei y = 23.
 */
test.each<[number, number]>([
  [360, 640],
  [360, 800],
  [390, 844],
  [412, 915],
])('%i x %i: Blüten über, Name unter dem Teller, Gäste, Lachs und für den Namen auch der Teller bleiben frei', async (breite, hoehe) => {
  await setzeFormat(breite, hoehe);
  await zeige(blueten(0.9));
  const reihe = (await seite.locator('.blueten-reihe').boundingBox())!;
  const name = (await seite.locator('.stufenname').boundingBox())!;
  for (const teil of [reihe, name]) expect(teil.x + teil.width / 2).toBeCloseTo(pixel(0, 16, [breite, hoehe])[0], 0);
  expect(reihe.y).toBeGreaterThanOrEqual(0.49 * hoehe - 0.5);
  expect(reihe.y + reihe.height).toBeLessThanOrEqual(pixel(0, 23, [breite, hoehe])[1]);
  expect(name.y).toBeGreaterThanOrEqual(pixel(0, -6, [breite, hoehe])[1] - 0.5);
  expect(name.y + name.height).toBeLessThanOrEqual(0.92 * hoehe);
  expect(await seite.locator('.stufenname').evaluate((n) => [parseFloat(getComputedStyle(n).fontSize), n.scrollWidth <= n.clientWidth])).toEqual([20, true]);
});

test('im Querformat bleiben Blüten und Name im Bild', async () => {
  await setzeFormat(844, 390);
  await zeige(blueten(0.9));
  const { x, y, width, height } = (await flaeche())!;
  expect(y).toBeGreaterThanOrEqual(0.06 * 390);
  expect(y + height).toBeLessThanOrEqual(390);
  expect(x).toBeGreaterThanOrEqual(0);
  expect(x + width).toBeLessThanOrEqual(844);
});

const geldText = () => seite.locator('.geld').textContent();

test('Geld: am Anfang 0, nach dem Abkassieren erst nach dem Flug die neue Summe', async () => {
  expect(await geldText()).toBe('0');
  await zeige(stand({ geld: 75 }), [{ art: 'abkassiert', platz: 0, preis: 60, trinkgeld: 15 }]);
  expect(await geldText()).toBe('0');
  await zeige(stand({ geld: 75 }), [], 5);
  expect(await geldText()).toBe('75');
});

test.each<[number, number]>([
  [360, 640],
  [390, 844],
  [412, 915],
])('%i x %i: Geld oben rechts, bis fünf Stellen in seiner Ecke, und lässt den Finger durch', async (breite, hoehe) => {
  await setzeFormat(breite, hoehe);
  const pb = breite / 100;
  for (const geld of [0, 9999, 99999]) {
    await zeige(stand({ geld }));
    const kasten = (await seite.locator('.geld').boundingBox())!;
    expect(kasten.x + kasten.width).toBeCloseTo(98 * pb, 0);
    expect(kasten.y).toBeCloseTo(0.06 * hoehe, 0);
    expect(kasten.y + kasten.height).toBeLessThanOrEqual(0.06 * hoehe + 14 * pb);
    // Design 5: rechts von der Handgriffleiste, die bis x = 30 reicht. Erst fünf Stellen dürfen weiter nach links.
    expect(kasten.x).toBeGreaterThanOrEqual((geld < 10000 ? 80 : 75) * pb);
    expect(await seite.locator('.geld').evaluate((n) => n.scrollWidth <= n.clientWidth)).toBe(true);
    const [x, y] = [kasten.x + kasten.width / 2, kasten.y + kasten.height / 2];
    expect(await seite.evaluate(([x, y]) => document.elementFromPoint(x!, y!)?.id, [x, y])).toBe('bild');
  }
});
