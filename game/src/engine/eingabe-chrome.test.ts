import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser, CDPSession, Page } from 'playwright-core';
import { build, preview, type PreviewServer } from 'vite';
import { afterAll, afterEach, beforeAll, beforeEach, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import type { Platz } from '../schema/index.ts';
import type { Fingereingabe } from './eingabe.ts';

/**
 * Was kommt aus echten Berührungen in Chrome an? Gemessen wird die Seite des Spiels als fertiger Build, mit allem,
 * was darin läuft. Dazu kommt ein zweiter Leser auf der Zeichenfläche, der die Meldungen aufschreibt. Er fragt wie
 * `main.ts`, welcher Finger zählt, nur nach Gästen, die der Test hinsetzt (`plaetze`). Der Knopf
 * der Oberfläche fehlt: Er läge über den Orten, an denen hier die Finger aufsetzen. Der Build entsteht hier neu,
 * `dist` bleibt unberührt.
 */
type Fenster = { gemeldet: Fingereingabe[]; plaetze: Platz[] };
const MITSCHRIFT = `
  import { inhalte, leseFinger } from '/src/engine/index.ts';
  import { griffAmTresen, inArbeitsflaeche } from '/src/schema/index.ts';
  window.gemeldet = [];
  window.plaetze = [];
  leseFinger(
    document.querySelector('#bild'),
    (eingabe) => window.gemeldet.push(eingabe),
    (ort) => inArbeitsflaeche(ort) || griffAmTresen(window, inhalte.balancing, ort) !== null,
  );
`;

const wurzel = join(import.meta.dirname, '../..');
let ordner: string;
let server: PreviewServer;
let browser: Browser;
let seite: Page;
let sitzung: CDPSession;
const fehler: string[] = [];

beforeAll(async () => {
  ordner = mkdtempSync(join(tmpdir(), 'cozy-sushi-finger-'));
  await build({
    root: wurzel,
    logLevel: 'error',
    build: { outDir: ordner, emptyOutDir: true },
    plugins: [
      {
        name: 'mitschrift',
        transformIndexHtml: {
          order: 'pre',
          handler: () => [
            { tag: 'script', attrs: { type: 'module' }, children: MITSCHRIFT, injectTo: 'body' },
            { tag: 'style', children: '.knopf { visibility: hidden }', injectTo: 'head' },
          ],
        },
      },
    ],
  });
  server = await preview({ root: wurzel, logLevel: 'error', build: { outDir: ordner }, preview: { host: '127.0.0.1', port: 0 } });
  browser = await starteBrowser();
  await oeffne(1);
}, 120_000);

afterAll(async () => {
  await browser?.close();
  await server?.close();
  rmSync(ordner, { recursive: true, force: true });
});

/** Öffnet das Spiel neu. Die Pixeldichte 1 reicht für fast alles und spart mit Software-Rendering Zeit. */
async function oeffne(pixeldichte: number) {
  await seite?.close();
  seite = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: pixeldichte, hasTouch: true, isMobile: true });
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.goto(server.resolvedUrls!.local[0]!);
  await seite.waitForSelector('.version');
  sitzung = await seite.context().newCDPSession(seite);
}

/** Ein roter Test kann mitten in einer Geste enden. Der nächste beginnt trotzdem ohne Finger und mit leerer Mitschrift. */
beforeEach(async () => {
  // Liegt kein Finger auf, lehnt Chrome das Wegnehmen ab.
  await beruehre('touchCancel').catch(() => undefined);
  await seite.mouse.up();
  await setzeFormat(390, 844);
  await setzeHin();
  await wartebild();
  await gemeldet();
}, 30_000);
afterEach(() => expect(fehler.splice(0)).toEqual([]));

/**
 * Jeder Punkt ist ein Finger: x, y in CSS-Pixeln, dazu seine Nummer. Bei `touchEnd` heben die genannten Finger ab,
 * nicht die übrigen; ohne Punkte heben alle ab.
 */
const beruehre = (type: 'touchStart' | 'touchMove' | 'touchEnd' | 'touchCancel', ...punkte: [number, number, number?][]) =>
  sitzung.send('Input.dispatchTouchEvent', { type, touchPoints: punkte.map(([x, y, id = 0]) => ({ x, y, id })) });

/** Bewegungen gibt Chrome erst kurz vor dem nächsten Bild weiter. */
const wartebild = () =>
  seite.evaluate(() => new Promise<void>((fertig) => requestAnimationFrame(() => requestAnimationFrame(() => fertig()))));

/** Was seit dem letzten Aufruf gemeldet wurde, Orte auf 0,1 %B gerundet. */
async function gemeldet() {
  const eingaben = await seite.evaluate(() => (window as unknown as Fenster).gemeldet.splice(0));
  return eingaben.map((eingabe) =>
    'ort' in eingabe ? [eingabe.art, ...eingabe.ort.map((wert) => Number(wert.toFixed(1)) + 0)] : [eingabe.art],
  );
}

/** Wer auf den Hockern ist, soweit es den zweiten Leser angeht. */
const setzeHin = (...plaetze: Platz[]) =>
  seite.evaluate((neue) => void ((window as unknown as Fenster).plaetze = neue), plaetze);

async function setzeFormat(width: number, height: number) {
  await seite.setViewportSize({ width, height });
  await expect
    .poll(() => seite.evaluate(() => [document.querySelector('canvas')!.width / devicePixelRatio, innerHeight]), { timeout: 15_000 })
    .toEqual([width, height]);
}

test('eine schnelle Bewegung verliert keinen Punkt', { timeout: 60_000 }, async () => {
  await beruehre('touchStart', [75, 600]);
  await gemeldet();
  await seite.evaluate(() => {
    const zaehler = window as unknown as { bewegungen: number };
    zaehler.bewegungen = 0;
    addEventListener('pointermove', () => zaehler.bewegungen++, true);
  });
  // Ohne zu warten abgeschickt: Chrome fasst die Punkte zu wenigen Ereignissen zusammen.
  await Promise.all(Array.from({ length: 40 }, (_, i) => beruehre('touchMove', [78 + 3.9 * (i + 1), 600])));
  await beruehre('touchEnd');
  const x = (await gemeldet()).filter(([art]) => art === 'ziehen').map(([, ort]) => ort);
  const bewegungen = await seite.evaluate(() => (window as unknown as { bewegungen: number }).bewegungen);
  expect(bewegungen, 'der Versuch taugt nur, wenn Chrome zusammenfasst').toBeLessThan(40);
  expect(x).toEqual(Array.from({ length: 40 }, (_, i) => -29 + i));
});

test('weitere Finger ändern nichts, und keiner übernimmt', { timeout: 60_000 }, async () => {
  await beruehre('touchStart', [195, 600, 0]);
  await beruehre('touchStart', [195, 600, 0], [39, 500, 1]);
  await beruehre('touchStart', [195, 600, 0], [39, 500, 1], [300, 500, 2]);
  await beruehre('touchMove', [195, 600, 0], [78, 500, 1], [310, 500, 2]);
  await beruehre('touchMove', [234, 600, 0], [78, 500, 1], [310, 500, 2]);
  // Nur der erste hebt ab, die anderen liegen noch.
  await beruehre('touchEnd', [234, 600, 0]);
  expect(await gemeldet()).toEqual([['aufsetzen', 0, 1.3], ['ziehen', 10, 1.3], ['absetzen']]);
  await beruehre('touchMove', [117, 500, 1], [320, 500, 2]);
  await wartebild();
  expect(await gemeldet()).toEqual([]);
  await beruehre('touchEnd');
  expect(await gemeldet()).toEqual([]);
});

test('ein Daumen außerhalb der Arbeitsfläche zählt nicht und stört den zweiten Finger nicht', { timeout: 60_000 }, async () => {
  const daumen: [number, number, number] = [8, 371, 0]; // (-47.9, 60)
  await beruehre('touchStart', daumen);
  await beruehre('touchStart', daumen, [195, 722, 1]);
  // Der Daumen hebt ab und setzt neu auf, während der zweite liegt.
  await beruehre('touchEnd', daumen);
  await beruehre('touchStart', [195, 722, 1], daumen);
  await beruehre('touchMove', [234, 722, 1], [12, 371, 0]);
  await beruehre('touchEnd', [234, 722, 1]);
  expect(await gemeldet()).toEqual([['aufsetzen', 0, -30], ['ziehen', 10, -30], ['absetzen']]);
  // Hineingerutscht zählt er immer noch nicht.
  await beruehre('touchMove', [195, 600, 0]);
  await wartebild();
  await beruehre('touchEnd');
  expect(await gemeldet()).toEqual([]);
});

test('auf einem essenden Gast zählt kein Finger und sperrt niemanden, auf einem zahlenden zählt der Tipp', { timeout: 60_000 }, async () => {
  const isst: Platz = { zustand: 'sitzt', gast: 'gast-katze', teller: 'frisch', bestellung: [{ rezept: 'lachs-nigiri', stuecke: 2 }], stuecke: [], isst: null, pause: null };
  const zahlt: Platz = { zustand: 'zahlt', gast: 'gast-frosch', teller: 'frisch', preis: 80, trinkgeld: 8 };
  const katze: [number, number, number] = [117, 332, 0]; // (-20, 70)
  const frosch: [number, number, number] = [273, 332, 1]; // (20, 70)
  await setzeHin(isst, zahlt);
  await beruehre('touchStart', katze);
  expect(await gemeldet()).toEqual([]);
  // Der Daumen ruht weiter auf der Katze.
  await beruehre('touchStart', katze, frosch);
  await beruehre('touchEnd', frosch);
  expect(await gemeldet()).toEqual([['aufsetzen', 20, 70], ['absetzen']]);
  await beruehre('touchEnd', katze);
  expect(await gemeldet()).toEqual([]);
});

test('während ein Finger zieht, wird der Tipp auf einen zahlenden Gast überhört', { timeout: 60_000 }, async () => {
  const frosch: [number, number, number] = [273, 332, 1];
  await setzeHin({ zustand: 'leer', teller: null, gastIn: null }, { zustand: 'zahlt', gast: 'gast-frosch', teller: 'frisch', preis: 80, trinkgeld: 8 });
  await beruehre('touchStart', [195, 600, 0]);
  await beruehre('touchStart', [195, 600, 0], frosch);
  await beruehre('touchEnd', frosch);
  await beruehre('touchMove', [234, 600, 0]);
  await beruehre('touchEnd', [234, 600, 0]);
  expect(await gemeldet()).toEqual([['aufsetzen', 0, 1.3], ['ziehen', 10, 1.3], ['absetzen']]);
});

test.each<[string, () => Promise<unknown>]>([
  ['Android nimmt den Finger weg', () => beruehre('touchCancel')],
  ['die Bildgröße ändert sich', () => setzeFormat(360, 640)],
  [
    'der Grafikkontext geht verloren',
    () =>
      seite.evaluate(
        () =>
          new Promise((fertig) => {
            const canvas = document.querySelector<HTMLCanvasElement>('#bild')!;
            canvas.addEventListener('webglcontextlost', fertig);
            canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!.loseContext();
          }).then(() => undefined),
      ),
  ],
])('%s: abgebrochen, und erst ein neues Aufsetzen zählt wieder', { timeout: 60_000 }, async (_, unterbrich) => {
  await beruehre('touchStart', [195, 500]);
  await beruehre('touchMove', [215, 500]);
  await wartebild();
  expect((await gemeldet()).map(([art]) => art)).toEqual(['aufsetzen', 'ziehen']);
  await unterbrich();
  expect(await gemeldet()).toEqual([['abbrechen']]);

  // Nach `touchCancel` liegt für Chrome kein Finger mehr auf, sonst bewegt sich hier der alte weiter.
  await beruehre('touchMove', [230, 500]).catch(() => undefined);
  await beruehre('touchEnd').catch(() => undefined);
  expect(await gemeldet()).toEqual([]);
  await beruehre('touchStart', [195, 500]);
  await beruehre('touchEnd');
  expect((await gemeldet()).map(([art]) => art)).toEqual(['aufsetzen', 'absetzen']);
});

test('ein ruhender Finger bleibt eine Geste, auch nach langem Drücken', { timeout: 60_000 }, async () => {
  await beruehre('touchStart', [195, 600]);
  await seite.waitForTimeout(1500);
  await beruehre('touchMove', [234, 600]);
  await beruehre('touchEnd');
  expect(await gemeldet()).toEqual([['aufsetzen', 0, 1.3], ['ziehen', 10, 1.3], ['absetzen']]);
});

test('die Maus zählt auch außerhalb des Fensters weiter, die rechte Taste nicht', { timeout: 60_000 }, async () => {
  await seite.mouse.move(100, 600);
  await seite.mouse.click(100, 600, { button: 'right' });
  expect(await gemeldet()).toEqual([]);
  await seite.mouse.move(195, 600);
  await seite.mouse.down();
  await seite.mouse.move(-39, 600);
  await seite.mouse.up();
  expect(await gemeldet()).toEqual([['aufsetzen', 0, 1.3], ['ziehen', -60, 1.3], ['absetzen']]);
});

// Querformat zwischen zwei Hochformaten: So folgt jedes Format auf eine Größenänderung. Ein Format genügt für die
// doppelte Pixeldichte, sie kostet mit Software-Rendering viel Zeit. Sie steht am Ende, weil sie das Spiel neu öffnet.
test.each<[number, [number, number][]]>([
  [1, [[390, 844], [360, 640], [844, 390], [412, 915]]],
  [2, [[360, 640]]],
])('Aufsetzen, Ziehen und Absetzen kommen an der richtigen Stelle an, Pixeldichte %i', { timeout: 120_000 }, async (pixeldichte, formate) => {
  await oeffne(pixeldichte);
  for (const [breite, hoehe] of formate) {
    await setzeFormat(breite, hoehe);
    // Design 2.1: 100 %B breit, Unterkante (y = -44) 8 %H über dem unteren Bildschirmrand.
    const pixel = (x: number, y: number): [number, number] => [((x + 50) / 100) * breite, 0.92 * hoehe - ((y + 44) / 100) * breite];
    await beruehre('touchStart', pixel(-40, -40));
    expect(await gemeldet(), `${breite} x ${hoehe}`).toEqual([['aufsetzen', -40, -40]]);
    await beruehre('touchMove', pixel(0, -25));
    await beruehre('touchMove', pixel(40, -10));
    await wartebild();
    expect(await gemeldet(), `${breite} x ${hoehe}`).toEqual([['ziehen', 0, -25], ['ziehen', 40, -10]]);
    await beruehre('touchEnd');
    expect(await gemeldet(), `${breite} x ${hoehe}`).toEqual([['absetzen']]);
  }
});
