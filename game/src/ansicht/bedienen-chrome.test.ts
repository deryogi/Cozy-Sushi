import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import { inhalte } from '../engine/index.ts';
import type { Ort, Spielstand } from '../schema/index.ts';
import { GAST, gegeben, MAKI_WUNSCH, mitGaesten, NIGIRI_WUNSCH } from './proben.probe.ts';

/**
 * B-018 am gerenderten Bild bei 390 × 844: Was zum Bedienen gehört, ist dort zu sehen, wo der Spieler es sucht. Gezeigt
 * wird es durch den Unterschied zum selben Bild ohne das eine Ding.
 */
type Reichweite = { links: number; rechts: number; unten: number; hinten: number; punkte: number };
type Fenster = {
  zeige(stand: Spielstand): void;
  /** Wo im ganzen Bild sich etwas ändert, wenn alles mit diesem Namen fehlt. */
  ohne(name: string): Reichweite;
};

const { hocker, abkassieren } = inhalte.balancing.gaeste;
/** So breit und tief erscheint der Gästeteller höchstens, in %B. */
const TELLER = { breite: 28, tiefe: 24 };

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
  seite = await browser.newPage({ viewport: { width: 390, height: 844 } });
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
      import { zuFlaeche } from '/src/engine/index.ts';
      const schirm = { breite: 390, hoehe: 844 };
      const canvas = document.querySelector('canvas');
      const buehne = stelleSzeneAuf(canvas, 'theke');
      buehne.setzeGroesse(schirm.breite, schirm.hoehe, 1);
      const arbeitsplatz = erzeugeArbeitsplatz(buehne);
      const nimm = () => {
        buehne.zeichne();
        // Sofort abnehmen, später hat der Browser die Zeichenfläche schon geleert.
        const kopie = new OffscreenCanvas(schirm.breite, schirm.hoehe).getContext('2d');
        kopie.drawImage(canvas, 0, 0);
        return kopie.getImageData(0, 0, schirm.breite, schirm.hoehe).data;
      };
      window.zeige = (stand) => {
        // Mit einem Finger auf dem Glas, sonst läge die Hilfe-Hand darüber. Mit viel Zeit ist jede Bewegung zu Ende.
        for (let i = 0; i < 2; i++) arbeitsplatz.aktualisiere({ stand, finger: [0, 0], gezogen: null }, [], 10);
      };
      window.ohne = (name) => {
        const mit = nimm();
        const weg = [];
        buehne.szene.traverseVisible((ding) => ding.name === name && weg.push(ding));
        weg.forEach((ding) => (ding.visible = false));
        const leer = nimm();
        weg.forEach((ding) => (ding.visible = true));
        let [links, rechts, oben, unten, punkte] = [Infinity, -Infinity, Infinity, -Infinity, 0];
        for (let y = 0; y < schirm.hoehe; y++) {
          for (let x = 0; x < schirm.breite; x++) {
            const i = (y * schirm.breite + x) * 4;
            if (Math.max(...[0, 1, 2].map((k) => Math.abs(mit[i + k] - leer[i + k]))) <= 40) continue;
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

const zeige = (stand: Spielstand) => seite.evaluate((s) => (window as unknown as Fenster).zeige(s), stand);
const ohne = (name: string) => seite.evaluate((n) => (window as unknown as Fenster).ohne(n), name);

/** Alles Geänderte liegt im Rechteck um `mitte`. */
function liegtIn(bild: Reichweite, [x, y]: Ort, breite: number, tiefe: number): void {
  expect(bild.punkte, 'nichts zu sehen').toBeGreaterThan(100);
  expect(bild.links).toBeGreaterThan(x - breite / 2);
  expect(bild.rechts).toBeLessThan(x + breite / 2);
  expect(bild.unten).toBeGreaterThan(y - tiefe / 2);
  expect(bild.hinten).toBeLessThan(y + tiefe / 2);
}

test('die Sprechblase steht im Tippbereich über dem Gast und spiegelt sich nicht im Lack', async () => {
  for (const [platz, { teller }] of hocker.entries()) {
    const gast = GAST.sitzt({ gast: platz ? 'gast-frosch' : 'gast-katze', bestellung: [NIGIRI_WUNSCH(2), MAKI_WUNSCH(4)] });
    await zeige(mitGaesten(platz ? [GAST.leer, gast] : [gast, GAST.leer]));
    const bild = await ohne(`sprechblase-${platz}`);
    // Nur über dem Kopf ändert sich etwas: Ein Spiegelbild läge weit darunter.
    liegtIn(bild, [teller[0], (70 + abkassieren.bis) / 2], abkassieren.breite, abkassieren.bis - 70 + 1);
  }
  expect(fehler).toEqual([]);
}, 120_000);

test('Stücke und Zahlschale sind vor dem Gast auf seinem Teller zu sehen', async () => {
  const teller = hocker[0]!.teller;
  const stuecke = [gegeben('lachs-nigiri'), gegeben('lachs-maki')];
  await zeige(mitGaesten([GAST.sitzt({ bestellung: [NIGIRI_WUNSCH(2), MAKI_WUNSCH(4)], stuecke }), GAST.leer]));
  // Im Lack darunter darf sich der Teller mit allem spiegeln, darum zählt nur, was über seinem vorderen Rand liegt.
  for (const name of ['ruhend-lachs-nigiri', 'ruhend-lachs-maki']) {
    const bild = await ohne(name);
    expect(bild.punkte, name).toBeGreaterThan(50);
    expect(bild.hinten, name).toBeGreaterThan(teller[1] - TELLER.tiefe / 2);
    expect(bild.hinten, name).toBeLessThan(teller[1] + TELLER.tiefe / 2);
    expect(Math.abs((bild.links + bild.rechts) / 2 - teller[0]), name).toBeLessThan(TELLER.breite / 2);
  }

  await zeige(mitGaesten([GAST.zahlt(), GAST.leer]));
  const schale = await ohne('zahlschale');
  expect(schale.punkte).toBeGreaterThan(100);
  expect(Math.abs((schale.links + schale.rechts) / 2 - teller[0])).toBeLessThan(4);
  expect(fehler).toEqual([]);
}, 120_000);
