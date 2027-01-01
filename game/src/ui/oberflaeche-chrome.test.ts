import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser, CDPSession, Page } from 'playwright-core';
import { build, preview, type PreviewServer } from 'vite';
import { afterAll, afterEach, beforeAll, beforeEach, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import type { Fingereingabe } from '../engine/index.ts';
import { type Eingabe, Spielstand } from '../schema/index.ts';

/**
 * Die Oberfläche in echtem Chrome: was zu sehen ist, und wen ein Finger trifft. Die Seite ist `index.html` samt
 * Stilen, nur steht statt `main.ts` ein Aufbau darin, der die Oberfläche mit von Hand geschriebenen Ständen füttert
 * und mitschreibt, was sie meldet und was beim Bild darunter ankommt.
 */
type Fenster = { gemeldet: Eingabe[]; amBild: Fingereingabe[]; zeige(stand: Spielstand): void };
const AUFBAU = `
  import { leseFinger } from '/src/engine/index.ts';
  import { erzeugeOberflaeche } from '/src/ui/index.ts';
  window.gemeldet = [];
  window.amBild = [];
  leseFinger(document.querySelector('#bild'), (eingabe) => window.amBild.push(eingabe));
  const oberflaeche = erzeugeOberflaeche(document.querySelector('#oberflaeche'), (eingabe) => window.gemeldet.push(eingabe));
  window.zeige = (stand) => oberflaeche.aktualisiere({ stand, finger: null, gezogen: null }, [], 1 / 60);
`;
const START = '<script type="module" src="./src/main.ts"></script>';

const stand = (teil: Partial<Spielstand> = {}): Spielstand =>
  Spielstand.parse({
    version: 1,
    zufall: 1,
    tellerzaehler: 0,
    zuletztServiert: null,
    plaetze: [],
    durchgang: null,
    vorDemChef: null,
    ablauf: null,
    ablage: [],
    bekannteRezepte: [],
    kenntAblage: false,
    ...teil,
  });
const durchgang = { rezept: 'lachs-nigiri', handgriffe: [], zwischenstand: null, seit: 0 };
const fertig = {
  rezept: 'lachs-nigiri',
  stuecke: 1,
  handgriffe: [{ von: 'spieler' as const, note: 'sauber' as const, versatz: [0, 0] as [number, number] }],
  qualitaet: 100,
  stufe: 'prachtstueck',
  blueten: 3,
};
const FREI = stand();
const NICHT_FREI: [string, Spielstand][] = [
  ['uebergang', stand({ durchgang, ablauf: { art: 'uebergang', seit: 0 } })],
  ['handgriff', stand({ durchgang })],
  ['blueten', stand({ vorDemChef: fertig, ablauf: { art: 'blueten', seit: 0 } })],
  ['zumRuheplatz', stand({ vorDemChef: fertig, ablauf: { art: 'zumRuheplatz', seit: 0 } })],
  ['bereit', stand({ vorDemChef: fertig })],
  ['tellerHinaus', stand({ ablauf: { art: 'tellerHinaus', seit: 0 } })],
];

const FORMATE: [number, number][] = [[360, 640], [390, 844], [412, 915]];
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
  await mitschrift();
});
afterEach(() => expect(fehler.splice(0)).toEqual([]));

const zeige = (s: Spielstand) => seite.evaluate((s) => (window as unknown as Fenster).zeige(s), s);

/** Was seit dem letzten Aufruf gemeldet wurde und beim Bild ankam. */
const mitschrift = () =>
  seite.evaluate(() => {
    const { gemeldet, amBild } = window as unknown as Fenster;
    return { gemeldet: gemeldet.splice(0), amBild: amBild.splice(0).map((eingabe) => eingabe.art) };
  });

async function setzeFormat(width: number, height: number) {
  await seite.setViewportSize({ width, height });
  await expect.poll(() => seite.evaluate(() => [innerWidth, innerHeight])).toEqual([width, height]);
}

const beruehre = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', ...punkte: [number, number, number?][]) =>
  sitzung.send('Input.dispatchTouchEvent', { type, touchPoints: punkte.map(([x, y, id = 0]) => ({ x, y, id })) });

async function tippe(x: number, y: number) {
  await beruehre('touchStart', [x, y]);
  await beruehre('touchEnd');
}

/** Ort in %B -> CSS-Pixel, Design-Dokument 2.1: 100 %B breit, Unterkante (y = -44) 8 %H über dem unteren Rand. */
const pixel = (x: number, y: number, [breite, hoehe]: [number, number] = [390, 844]): [number, number] => [
  ((x + 50) / 100) * breite,
  0.92 * hoehe - ((y + 44) / 100) * breite,
];

const knopf = () => seite.locator('.knopf');
const kasten = async () => (await knopf().boundingBox())!;
const BEGINNEN = { art: 'durchgangBeginnen', rezept: 'lachs-nigiri' };

test('der Knopf ist nur zu sehen, wenn vor dem Chef nichts liegt', async () => {
  expect(await knopf().allTextContents()).toEqual(['Nigiri machen']);
  expect(await knopf().isVisible()).toBe(true);
  for (const [name, s] of NICHT_FREI) {
    await zeige(s);
    expect(await knopf().isVisible(), name).toBe(false);
    await zeige(FREI);
    expect(await knopf().isVisible(), `nach ${name}`).toBe(true);
  }
});

test('ein Tipp meldet genau einmal, auch beim Doppeltipp, und erreicht das Bild nicht', async () => {
  const mitte = pixel(-14, -5);
  await tippe(...mitte);
  expect(await mitschrift()).toEqual({ gemeldet: [BEGINNEN], amBild: [] });
  // Der zweite Tipp kommt, bevor das Spiel neu gezeichnet hat. Der Knopf ist schon weg, der Finger trifft das Bild.
  await tippe(...mitte);
  expect(await mitschrift()).toEqual({ gemeldet: [], amBild: ['aufsetzen', 'absetzen'] });
});

test('ein Daumen außerhalb der Arbeitsfläche sperrt den Knopf nicht', async () => {
  const daumen: [number, number, number] = [8, 300, 0];
  const [x, y] = pixel(-14, -5);
  await beruehre('touchStart', daumen);
  await beruehre('touchStart', daumen, [x, y, 1]);
  await beruehre('touchEnd', [x, y, 1]);
  await beruehre('touchEnd');
  expect((await mitschrift()).gemeldet).toEqual([BEGINNEN]);
});

test('kein Start, wenn der Finger weggleitet, Android ihn wegnimmt oder der Knopf schon weg ist', async () => {
  const mitte = pixel(-14, -5);
  await beruehre('touchStart', mitte);
  await beruehre('touchMove', pixel(-14, 15));
  await beruehre('touchEnd');
  await beruehre('touchStart', mitte);
  await beruehre('touchCancel');
  await beruehre('touchStart', mitte);
  await zeige(NICHT_FREI[0]![1]);
  await beruehre('touchEnd');
  // Auf dem Knopf abheben genügt nicht, wenn der Finger daneben aufgesetzt hat.
  await zeige(FREI);
  await beruehre('touchStart', pixel(-14, 15));
  await beruehre('touchMove', mitte);
  await beruehre('touchEnd');
  expect((await mitschrift()).gemeldet).toEqual([]);
});

test('Maus und Tastatur bedienen den Knopf ebenso, die rechte Maustaste nicht', async () => {
  const mitte = pixel(-14, -5);
  await seite.mouse.click(...mitte, { button: 'right' });
  expect((await mitschrift()).gemeldet).toEqual([]);
  await seite.mouse.click(...mitte);
  expect((await mitschrift()).gemeldet).toEqual([BEGINNEN]);
  for (const taste of ['Enter', 'Space']) {
    await zeige(FREI);
    await knopf().focus();
    await seite.keyboard.press(taste);
    expect((await mitschrift()).gemeldet, taste).toEqual([BEGINNEN]);
  }
});

test('ein Finger neben dem Knopf erreicht weiter das Bild darunter', async () => {
  // Je 3 %B neben den vier Kanten: Mitte (-14, -5), 40 breit, 14 hoch. Noch näher gibt Chrome den Finger dem Knopf.
  for (const [x, y] of [[-37, -5], [9, -5], [-14, 5], [-14, -15]] as const) {
    await tippe(...pixel(x, y));
    expect(await mitschrift(), `${x}, ${y}`).toEqual({ gemeldet: [], amBild: ['aufsetzen', 'absetzen'] });
  }
});

test('ein ruhender Tipp knapp neben der Kante, den Chrome dem Knopf gibt, zählt', async () => {
  await tippe(...pixel(-35, -5));
  expect(await mitschrift()).toEqual({ gemeldet: [BEGINNEN], amBild: [] });
});

test('der Knopf nimmt dem Browser Zoom, Markieren, Tipp-Rahmen und Kontextmenü', async () => {
  const stil = await knopf().evaluate((k) => {
    const s = getComputedStyle(k);
    return [s.touchAction, s.userSelect, s.getPropertyValue('-webkit-tap-highlight-color'), getComputedStyle(k.parentElement!).pointerEvents];
  });
  expect(stil).toEqual(['none', 'none', 'rgba(0, 0, 0, 0)', 'none']);
  expect(await knopf().evaluate((k) => k.dispatchEvent(new MouseEvent('contextmenu', { cancelable: true })))).toBe(false);
});

test.each(FORMATE)('%i x %i: der Knopf liegt an seiner Stelle, ist lesbar und ganz treffbar', async (breite, hoehe) => {
  await setzeFormat(breite, hoehe);
  await zeige(FREI);
  const { x, y, width, height } = await kasten();
  const [links, oben] = pixel(-34, 2, [breite, hoehe]);
  for (const [ist, soll] of [[x, links], [y, oben], [width, 0.4 * breite], [height, 0.14 * breite]]) {
    expect(ist).toBeCloseTo(soll!, 0);
  }
  expect(Math.min(width, height)).toBeGreaterThanOrEqual(48);
  // Die Beschriftung steht in einer Zeile und passt ganz hinein.
  expect(await knopf().evaluate((k) => [k.scrollWidth <= k.clientWidth, parseFloat(getComputedStyle(k).fontSize) >= 14])).toEqual([true, true]);
  for (const ecke of [[x + 6, y + 6], [x + width - 6, y + height - 6]] as const) {
    await zeige(FREI);
    await tippe(...ecke);
    expect((await mitschrift()).gemeldet).toEqual([BEGINNEN]);
  }
});

test('im Querformat bleibt der Knopf ganz im Bild, und nichts läuft über', async () => {
  await setzeFormat(844, 390);
  await zeige(FREI);
  const { x, y, width, height } = await kasten();
  expect(y).toBeGreaterThanOrEqual(0.06 * 390 - 0.5);
  expect(y + height).toBeLessThanOrEqual(390);
  expect(x).toBeGreaterThanOrEqual(0);
  expect(x + width).toBeLessThanOrEqual(844);
  expect(await seite.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.scrollHeight])).toEqual([844, 390]);
  await tippe(x + width / 2, y + height / 2);
  expect((await mitschrift()).gemeldet).toEqual([BEGINNEN]);
});

const blueten = (seit: number, stufe = 'prachtstueck', anzahl = 3) =>
  stand({ vorDemChef: { ...fertig, stufe, blueten: anzahl }, ablauf: { art: 'blueten', seit } });
const gleiten = (seit: number) => stand({ vorDemChef: fertig, ablauf: { art: 'zumRuheplatz', seit } });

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

test('beim Gleiten zum Ruheplatz verblassen sie, danach sind sie weg', async () => {
  for (const [seit, deckkraft] of [[0, 1], [0.3, 0.5], [0.45, 0.25], [0.6, 0]] as const) {
    await zeige(gleiten(seit));
    expect(await gesehen(), `${seit} s`).toEqual([3, 'Prachtstück', deckkraft]);
  }
  for (const s of [FREI, stand({ vorDemChef: fertig }), NICHT_FREI[1]![1]]) {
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
  // Der Name liegt in der Arbeitsfläche, dort zählt der Finger für das Spiel. Die Blüten reichen darüber hinaus.
  await tippe(...(await mitte('.stufenname')));
  expect(await mitschrift()).toEqual({ gemeldet: [], amBild: ['aufsetzen', 'absetzen'] });
});

/**
 * Ob sie über oder unter dem Sushi liegen. Gäste: am Bild der Theke gemessen, Halstuch und Brust enden vor 49 %
 * der Höhe. Sushi: beim Anrichten um (0, 16), von y = 28 bis y = 8.
 */
test.each<[number, number, 'ueber' | 'unter']>([
  [360, 640, 'unter'],
  [360, 800, 'ueber'],
  [390, 844, 'ueber'],
  [412, 915, 'ueber'],
])('%i x %i: Blüten und Name verdecken weder Gäste noch Sushi, sie liegen %s dem Sushi', async (breite, hoehe, wo) => {
  await setzeFormat(breite, hoehe);
  await zeige(blueten(0.9));
  const { x, y, width, height } = (await flaeche())!;
  expect(x + width / 2).toBeCloseTo(pixel(0, 16, [breite, hoehe])[0], 0);
  expect(y).toBeGreaterThanOrEqual(0.49 * hoehe - 0.5);
  expect(y + height).toBeLessThanOrEqual(0.92 * hoehe);
  const [, sushiOben] = pixel(0, 28, [breite, hoehe]);
  const [, sushiUnten] = pixel(0, 8, [breite, hoehe]);
  if (wo === 'ueber') expect(y + height).toBeLessThanOrEqual(sushiOben);
  else expect(y).toBeGreaterThanOrEqual(sushiUnten - 0.5);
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
