/** B-119 am gerenderten Bild bei 390 × 844: das kleine Nigiri sitzt in seiner Mulde. */
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import type { Ort, Spielstand } from '../schema/index.ts';
import { STAENDE } from './proben.probe.ts';

/** Ein Bild: Stand, Finger und vergangene Zeit. */
type Schritt = [Spielstand, { finger?: Ort; sekunden?: number }?];
type Ausschnitt = { links: number; rechts: number; unten: number; hinten: number };
type Gemessen = Ausschnitt & { punkte: number };
type Fenster = {
  zeige(schritte: Schritt[]): void;
  merke(name: string): void;
  unterschied(a: string, b: string, wo: Ausschnitt, nur: 'alles' | 'lachs'): Gemessen;
  helligkeit(name: string, wo: Ausschnitt): number;
};

/** Ein Arbeitsplatz in Chrome, mit der echten Bühne und den echten Modellen, ohne das Spiel und seine Bildschleife. */
async function oeffnePruefstand() {
  const server: ViteDevServer = await createServer({
    root: join(import.meta.dirname, '../..'),
    logLevel: 'error',
    server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
  });
  await server.listen();
  const browser: Browser = await starteBrowser();
  const seite = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const fehler: string[] = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => ['error', 'warning'].includes(m.type()) && !m.text().includes('GPU stall') && fehler.push(m.text()));
  // Eine leere Seite statt des Spiels, dessen Bildschleife dazwischenzeichnen würde.
  await seite.route('**/pruefstand.html', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="icon" href="data:,"><canvas></canvas>' }),
  );
  await seite.goto(`${server.resolvedUrls!.local[0]!}pruefstand.html`);
  await seite.addScriptTag({
    type: 'module',
    content: `
      import { erzeugeArbeitsplatz, stelleSzeneAuf } from '/src/ansicht/index.ts';
      import { zuBildschirm, zuFlaeche } from '/src/engine/index.ts';
      const schirm = { breite: 390, hoehe: 844 };
      const canvas = document.querySelector('canvas');
      const buehne = stelleSzeneAuf(canvas, 'theke');
      const arbeitsplatz = erzeugeArbeitsplatz(buehne);
      // Ohne Gäste: Sie spiegeln sich in der Arbeitsfläche.
      buehne.zeigeAuftritt(0);
      buehne.setzeGroesse(schirm.breite, schirm.hoehe, 1);
      const bilder = new Map();
      window.zeige = (schritte) => {
        for (const [stand, { finger = null, sekunden = 0 } = {}] of schritte) {
          arbeitsplatz.aktualisiere({ stand, finger, gezogen: null }, [], sekunden);
        }
      };
      window.merke = (name) => {
        buehne.zeichne();
        // Sofort abnehmen, später hat der Browser die Zeichenfläche schon geleert.
        const kopie = new OffscreenCanvas(schirm.breite, schirm.hoehe).getContext('2d');
        kopie.drawImage(canvas, 0, 0);
        bilder.set(name, kopie.getImageData(0, 0, schirm.breite, schirm.hoehe).data);
      };
      const jeBildpunkt = ({ links, rechts, unten, hinten }, tue) => {
        const [x0, y0] = zuBildschirm([links, hinten], schirm).map((wert) => Math.max(0, Math.floor(wert)));
        const [x1, y1] = zuBildschirm([rechts, unten], schirm).map(Math.ceil);
        for (let y = y0; y < Math.min(y1, schirm.hoehe); y++) {
          for (let x = x0; x < Math.min(x1, schirm.breite); x++) tue((y * schirm.breite + x) * 4, x, y);
        }
      };
      /** Wie weit in diesem Ausschnitt reicht, was sich von a zu b geändert hat, auf Wunsch nur das Orange des Fischs. */
      window.unterschied = (a, b, wo, nur) => {
        const [vorher, nachher] = [bilder.get(a), bilder.get(b)];
        let [links, rechts, oben, unten, punkte] = [Infinity, -Infinity, Infinity, -Infinity, 0];
        jeBildpunkt(wo, (i, x, y) => {
          const anders = [0, 1, 2].reduce((summe, k) => summe + Math.abs(vorher[i + k] - nachher[i + k]), 0) > 30;
          const [r, g, blau] = [nachher[i], nachher[i + 1], nachher[i + 2]];
          const lachs = r > 190 && r - g > 105 && r - blau > 90 && g - blau < 50;
          if (!anders || (nur === 'lachs' && !lachs)) return;
          [links, rechts, oben, unten] = [Math.min(links, x), Math.max(rechts, x + 1), Math.min(oben, y), Math.max(unten, y + 1)];
          punkte++;
        });
        const [l, h] = zuFlaeche(links, oben, schirm);
        const [r, u] = zuFlaeche(rechts, unten, schirm);
        return { links: l, rechts: r, unten: u, hinten: h, punkte };
      };
      window.helligkeit = (name, wo) => {
        const bild = bilder.get(name);
        let [summe, anzahl] = [0, 0];
        jeBildpunkt(wo, (i) => {
          summe += (bild[i] + bild[i + 1] + bild[i + 2]) / 3;
          anzahl++;
        });
        return summe / anzahl;
      };`,
  });
  await seite.waitForFunction(() => 'zeige' in window);

  return {
    fehler,
    /** Zeigt die Bilder der Reihe nach und behält das letzte unter `name`. */
    async nimmAuf(name: string, schritte: Schritt[]): Promise<void> {
      await seite.evaluate(
        ([s, n]) => {
          const fenster = window as unknown as Fenster;
          fenster.zeige(s);
          fenster.merke(n);
        },
        [schritte, name] as const,
      );
    },
    unterschied: (a: string, b: string, wo: Ausschnitt, nur: 'alles' | 'lachs' = 'alles') =>
      seite.evaluate((args) => (window as unknown as Fenster).unterschied(...args), [a, b, wo, nur] as const),
    helligkeit: (name: string, wo: Ausschnitt) =>
      seite.evaluate((args) => (window as unknown as Fenster).helligkeit(...args), [name, wo] as const),
    async schliesse(): Promise<void> {
      await browser.close();
      await server.close();
    },
  };
}

let stand: Awaited<ReturnType<typeof oeffnePruefstand>>;
beforeAll(async () => {
  stand = await oeffnePruefstand();
}, 120_000);
afterAll(() => stand?.schliesse());

describe('B-119: die Ablage', () => {
  const leer: Spielstand = { ...STAENDE.frei(), bekannteRezepte: ['lachs-nigiri'] };
  const belegt: Spielstand = { ...leer, ablage: [{ rezept: 'lachs-nigiri', qualitaet: 88 }] };
  /** Das Brettchen mit etwas Luft: Mitte (30, −12), 32 × 30 (Design 5). */
  const BRETT = { links: 12, rechts: 48, unten: -29, hinten: 7 };

  test('Nigiri in der Mulde: 14 breit, hinten auf dem Brettchen, sonst bleibt das Bild gleich', async () => {
    await stand.nimmAuf('leer', [[leer]]);
    await stand.nimmAuf('belegt', [[belegt]]);
    const fisch = await stand.unterschied('leer', 'belegt', BRETT, 'lachs');
    const wo = JSON.stringify(fisch);
    expect(fisch.punkte, wo).toBeGreaterThan(200);
    // Architektur, Regel 3: Seine Oberseite erscheint bei (29,8, −1,3).
    expect(Math.abs((fisch.links + fisch.rechts) / 2 - 29.8), wo).toBeLessThan(1);
    expect(Math.abs((fisch.unten + fisch.hinten) / 2 + 1.3), wo).toBeLessThan(1.5);
    expect(Math.abs(fisch.rechts - fisch.links - 14), wo).toBeLessThan(1.5);
    expect(Math.abs(fisch.hinten - fisch.unten - 7), wo).toBeLessThan(2);
    // Das Brettchen rückt nicht: Vorn, wo nichts liegt, ändert sich kein Bildpunkt.
    expect((await stand.unterschied('leer', 'belegt', { ...BRETT, hinten: -12 })).punkte).toBe(0);
    expect(stand.fehler).toEqual([]);
  }, 120_000);
});
