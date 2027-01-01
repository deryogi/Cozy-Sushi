import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import type { Gezogen, Ort, Spielstand } from '../schema/index.ts';
import { ausPlatz, LACHSPLATZ, STAENDE } from './proben.probe.ts';

/**
 * Misst am gerenderten Bild, ob Werkstücke dort und so groß erscheinen, wie die Regeln es erwarten. Das Bild
 * entsteht mit der echten Bühne der Szene `theke`, vom Bild zurück nach %B rechnet `zuFlaeche` aus `engine`.
 *
 * Statt der Lachsscheibe schwebt ein Klotz in ihren Maßen am Finger, aus der Schüssel gezogen: dunkel, nur die
 * oberste halbe Einheit hellgrün. Was grün ist, ist also seine Oberseite.
 */
type Farbe = 'gruen' | 'hell';
type Reichweite = { links: number; rechts: number; unten: number; hinten: number; punkte: number };
type Fenster = {
  zeige(stand: Spielstand, gezogen: Gezogen | null, breite: number, hoehe: number): void;
  miss(farbe: Farbe, von: Ort, bis: Ort): Reichweite;
};

let server: ViteDevServer;
let browser: Browser;
let seite: Page;
const fehler: string[] = [];

beforeAll(async () => {
  server = await createServer({
    root: join(import.meta.dirname, '../..'),
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
  });
  await server.listen();
  browser = await starteBrowser();
  seite = await browser.newPage();
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  // Eine leere Seite statt des Spiels, dessen Bildschleife dazwischenzeichnen würde.
  await seite.route('**/pruefstand.html', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="icon" href="data:,"><canvas></canvas>' }),
  );
  await seite.goto(`${server.resolvedUrls!.local[0]!}pruefstand.html`);
  await seite.addScriptTag({
    type: 'module',
    content: `
      import { erzeugeArbeitsplatz, stelleSzeneAuf } from '/src/ansicht/index.ts';
      import { ladeModell, zuBildschirm, zuFlaeche } from '/src/engine/index.ts';
      const klotz = { id: 'lachsscheibe', voxel: 0.5, farben: { d: 'nacht', o: 'gurke' },
        schichten: Array.from({ length: 8 }, (_, y) => Array.from({ length: 32 }, () => (y === 7 ? 'o' : 'd').repeat(68))) };
      const canvas = document.querySelector('canvas');
      const buehne = stelleSzeneAuf(canvas, 'theke');
      const arbeitsplatz = erzeugeArbeitsplatz(buehne, (id) => (id === klotz.id ? klotz : ladeModell(id)));
      let bild;
      let schirm;
      // Ohne Gäste: Der Frosch ist auch grün, und quer stehen sie mitten in der Arbeitsfläche.
      buehne.zeigeAuftritt(0);
      window.zeige = (stand, gezogen, breite, hoehe) => {
        schirm = { breite, hoehe };
        buehne.setzeGroesse(breite, hoehe, 1);
        // Mit einem Finger auf dem Glas: Gemessen werden die Werkstücke, die Hilfe-Hand läge sonst darüber.
        // Zwei Bilder mit viel Zeit: Jede Bewegung ist zu Ende.
        for (let i = 0; i < 2; i++) arbeitsplatz.aktualisiere({ stand, finger: [0, 0], gezogen }, [], 10);
        buehne.zeichne();
        // Sofort abnehmen, später hat der Browser die Zeichenfläche schon geleert.
        const kopie = new OffscreenCanvas(breite, hoehe).getContext('2d');
        kopie.drawImage(canvas, 0, 0);
        bild = kopie.getImageData(0, 0, breite, hoehe).data;
      };
      const passt = {
        gruen: (r, g, b) => g > 110 && g > r + 12 && g > b + 40,
        hell: (r, g, b) => r > 170 && g > 160 && b > 130,
      };
      /** Wie weit die Bildpunkte dieser Farbe im Ausschnitt von/bis (%B) reichen. */
      window.miss = (farbe, von, bis) => {
        const [x0, y0] = zuBildschirm([von[0], bis[1]], schirm).map((wert) => Math.max(0, Math.floor(wert)));
        const [x1, y1] = zuBildschirm([bis[0], von[1]], schirm).map(Math.ceil);
        let [links, rechts, oben, unten, punkte] = [Infinity, -Infinity, Infinity, -Infinity, 0];
        for (let y = y0; y < Math.min(y1, schirm.hoehe); y++) {
          for (let x = x0; x < Math.min(x1, schirm.breite); x++) {
            const i = (y * schirm.breite + x) * 4;
            if (!passt[farbe](bild[i], bild[i + 1], bild[i + 2])) continue;
            [links, rechts, oben, unten] = [Math.min(links, x), Math.max(rechts, x + 1), Math.min(oben, y), Math.max(unten, y + 1)];
            punkte++;
          }
        }
        const [l, h] = zuFlaeche(links, oben, schirm);
        const [r, u] = zuFlaeche(rechts, unten, schirm);
        return { links: l, rechts: r, unten: u, hinten: h, punkte };
      };`,
  });
  await seite.waitForFunction(() => 'zeige' in window);
}, 120_000);

afterAll(async () => {
  await browser?.close();
  await server?.close();
});

async function zeige(stand: Spielstand, breite: number, hoehe: number, gezogen: Gezogen | null = null) {
  await seite.setViewportSize({ width: breite, height: hoehe });
  await seite.evaluate(([s, g, b, h]) => (window as unknown as Fenster).zeige(s, g, b, h), [stand, gezogen, breite, hoehe] as const);
}

/** Beim Auflegen mit dem Lachs aus seiner Schüssel am Finger. */
const scheibeBei = (ort: Ort, breite: number, hoehe: number) => zeige(STAENDE.auflegen(), breite, hoehe, ausPlatz(LACHSPLATZ, ort));

/** Misst um `mitte` herum, mit 6 %B Luft um die erwarteten Maße. */
async function miss(farbe: Farbe, [x, y]: Ort, breite: number, tiefe: number): Promise<Reichweite> {
  const rand: Ort = [breite / 2 + 6, tiefe / 2 + 6];
  return seite.evaluate(([f, von, bis]) => (window as unknown as Fenster).miss(f, von, bis), [
    farbe,
    [x - rand[0], y - rand[1]] as Ort,
    [x + rand[0], y + rand[1]] as Ort,
  ] as const);
}

const HOCH: Ort[] = [
  [0, 0],
  [0, 36],
  [0, -36],
  [-32, 0],
  [32, 0],
  [-32, 34],
  [32, 34],
  [-32, -34],
  [32, -34],
];
/** Quer ist die Arbeitsfläche höher als der Bildschirm, sichtbar ist nur ihr unterer Teil. */
const QUER: Ort[] = [
  [0, -34],
  [-32, -20],
  [32, -34],
];

describe('am gerenderten Bild', () => {
  test.each([
    [390, 844, HOCH],
    [360, 640, HOCH],
    [412, 915, HOCH],
    [844, 390, QUER],
  ] as const)('bei %i × %i liegt die Scheibe mitten über ihrem Ort', async (breite, hoehe, orte) => {
    for (const ort of orte) {
      await scheibeBei(ort, breite, hoehe);
      const bild = await miss('gruen', ort, 34, 16);
      expect(bild.punkte, `bei ${ort} ist nichts zu sehen`).toBeGreaterThan(100);
      const mitte = [(bild.links + bild.rechts) / 2, (bild.unten + bild.hinten) / 2];
      expect(Math.abs(mitte[0]! - ort[0]), `x bei ${ort}: ${mitte[0]}`).toBeLessThan(0.5);
      expect(Math.abs(mitte[1]! - ort[1]), `y bei ${ort}: ${mitte[1]}`).toBeLessThan(0.5);
    }
    expect(fehler).toEqual([]);
  }, 120_000);

  // Design 2.4: Scheibe 34 × 16, Teller 44. Bei 360 × 640 erscheint alles um ein Sechstel kleiner, bis B-075
  // den Bildausschnitt richtet (Architektur, „Die vier Formate"). Darum hier nur die Formate, bei denen er passt.
  test.each([
    [390, 844],
    [412, 915],
  ])('bei %i × %i haben Scheibe und Teller ihre Maße, auch in der Tiefe', async (breite, hoehe) => {
    await scheibeBei([0, 0], breite, hoehe);
    const scheibe = await miss('gruen', [0, 0], 34, 16);
    expect(Math.abs(scheibe.rechts - scheibe.links - 34 * (breite === 412 ? 1.024 : 1))).toBeLessThan(1);
    expect(Math.abs(scheibe.hinten - scheibe.unten - 16 * (breite === 412 ? 1.024 : 1))).toBeLessThan(1);

    // Der helle Rand des Tellers an seinem Platz (0, 16), am Bild gemessen von y = 36 bis −6: So weit hinten staucht
    // die Perspektive ihn etwas. In der Breite darf sie bis zu 8 % dazugeben.
    await zeige(STAENDE.tellerHinaus(), breite, hoehe);
    const teller = await miss('hell', [0, 16], 38, 44);
    expect(Math.abs((teller.links + teller.rechts) / 2), `${teller.links} bis ${teller.rechts}`).toBeLessThan(0.5);
    expect(teller.rechts - teller.links).toBeGreaterThan(44 * 0.97);
    expect(teller.rechts - teller.links).toBeLessThan(44 * 1.08);
    expect(Math.abs(teller.hinten - 36), `hinten ${teller.hinten}`).toBeLessThan(1);
    expect(Math.abs(teller.unten + 6), `vorn ${teller.unten}`).toBeLessThan(2);
    expect(fehler).toEqual([]);
  }, 120_000);
});
