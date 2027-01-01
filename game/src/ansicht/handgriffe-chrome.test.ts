import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import { inhalte } from '../engine/index.ts';
import type { Gezogen, Ort, Spielstand } from '../schema/index.ts';
import { aufstellung } from './aufstellung.ts';
import { amFinger, ausPlatz, LACHSPLATZ, MAKI, STAENDE } from './proben.probe.ts';

/**
 * Misst je Handgriff am gerenderten Bild bei 390 × 844, mit den echten Modellen: Das Werkstück und seine Führung
 * sind dort zu sehen, wo die Regeln sie erwarten. Ein Werkstück erkennt der Test an seiner Farbe und daran, dass
 * es im selben Bild ohne Arbeitsplatz fehlt: Im Lack spiegeln sich Laternen in ähnlichen Farben. Was ein Hinweis
 * ist, zeigt der Unterschied zum Bild ohne Hinweise.
 */
type Farbe = 'reis' | 'lachs' | 'porzellan';
type Was = Farbe | 'hinweis';
type Reichweite = { links: number; rechts: number; unten: number; hinten: number; punkte: number };
type Fenster = {
  zeige(stand: Spielstand, gezogen: Gezogen | null): void;
  miss(was: Was, von: Ort, bis: Ort): Reichweite;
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
  seite = await browser.newPage({ viewport: { width: 390, height: 844 } });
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
      // Ohne Gäste: Sie stehen nicht mitten in der Arbeitsfläche, spiegeln sich aber in ihr.
      buehne.zeigeAuftritt(0);
      buehne.setzeGroesse(schirm.breite, schirm.hoehe, 1);
      const nimmAb = () => {
        buehne.zeichne();
        // Sofort abnehmen, später hat der Browser die Zeichenfläche schon geleert.
        const kopie = new OffscreenCanvas(schirm.breite, schirm.hoehe).getContext('2d');
        kopie.drawImage(canvas, 0, 0);
        return kopie.getImageData(0, 0, schirm.breite, schirm.hoehe).data;
      };
      let mit;
      let ohne;
      let leer;
      window.zeige = (stand, gezogen) => {
        // Zwei Bilder mit viel Zeit: Jede Bewegung ist zu Ende.
        // Mit einem Finger auf dem Glas: Gemessen werden Werkstücke und Führungen, die Hilfe-Hand läge sonst darüber.
        for (let i = 0; i < 2; i++) arbeitsplatz.aktualisiere({ stand, finger: [0, 0], gezogen }, [], 10);
        mit = nimmAb();
        const hinweise = buehne.szene.getObjectByName('hinweise');
        const tisch = buehne.szene.getObjectByName('arbeitsplatz');
        hinweise.visible = false;
        ohne = nimmAb();
        tisch.visible = false;
        leer = nimmAb();
        hinweise.visible = tisch.visible = true;
      };
      const anders = (a, b, i) => Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 40;
      const passt = {
        reis: (r, g, b) => r > 170 && g > 160 && b > 130,
        // Nur das satte Orange des Fischs: Laternenschein und Holz sind gelber, der Glanz auf dem Teller blasser.
        lachs: (r, g, b) => r > 190 && r - g > 105 && r - b > 90 && g - b < 50,
        porzellan: (r, g, b) => b > r + 20 && g > r + 10,
      };
      /** Wie weit die Bildpunkte im Ausschnitt von/bis (%B) reichen, die eine Farbe haben oder ein Hinweis sind. */
      window.miss = (was, von, bis) => {
        const [x0, y0] = zuBildschirm([von[0], bis[1]], schirm).map((wert) => Math.max(0, Math.floor(wert)));
        const [x1, y1] = zuBildschirm([bis[0], von[1]], schirm).map(Math.ceil);
        let [links, rechts, oben, unten, punkte] = [Infinity, -Infinity, Infinity, -Infinity, 0];
        for (let y = y0; y < Math.min(y1, schirm.hoehe); y++) {
          for (let x = x0; x < Math.min(x1, schirm.breite); x++) {
            const i = (y * schirm.breite + x) * 4;
            const trifft = was === 'hinweis'
              ? anders(mit, ohne, i)
              : anders(ohne, leer, i) && passt[was](ohne[i], ohne[i + 1], ohne[i + 2]);
            if (!trifft) continue;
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

async function zeige(stand: Spielstand, gezogen: Gezogen | null = null) {
  await seite.evaluate(([s, g]) => (window as unknown as Fenster).zeige(s, g), [stand, gezogen] as const);
}

/** Die Schüssel mit dem Lachs (Design 5). */
const LACHSSCHUESSEL: Ort = [-35, 7];

/** Misst um `mitte` herum, mit 4 %B Luft um die erwarteten Maße. */
async function miss(was: Was, [x, y]: Ort, breite: number, tiefe: number) {
  const rand: Ort = [breite / 2 + 4, tiefe / 2 + 4];
  const ist = await seite.evaluate(([w, von, bis]) => (window as unknown as Fenster).miss(w, von, bis), [
    was,
    [x - rand[0], y - rand[1]] as Ort,
    [x + rand[0], y + rand[1]] as Ort,
  ] as const);
  return {
    ...ist,
    mitte: [(ist.links + ist.rechts) / 2, (ist.unten + ist.hinten) / 2] as Ort,
    breite: ist.rechts - ist.links,
    tiefe: ist.hinten - ist.unten,
  };
}

/** Da ist etwas, seine Mitte liegt bei `ort` und es ist ungefähr so groß. */
async function siehtBei(was: Was, ort: Ort, breite: number, tiefe: number, toleranz = 1.5) {
  const ist = await miss(was, ort, breite, tiefe);
  const wo = `${was} bei ${ort}: ${JSON.stringify(ist)}`;
  expect(ist.punkte, wo).toBeGreaterThan(50);
  expect(Math.abs(ist.mitte[0] - ort[0]), wo).toBeLessThan(toleranz);
  expect(Math.abs(ist.mitte[1] - ort[1]), wo).toBeLessThan(toleranz);
  expect(Math.abs(ist.breite - breite), wo).toBeLessThan(3);
  expect(Math.abs(ist.tiefe - tiefe), wo).toBeLessThan(4);
}

/** So viele Bildpunkte im Ausschnitt gehören zu Hinweisen. */
const hinweispunkte = async (ort: Ort, breite: number, tiefe: number) => (await miss('hinweis', ort, breite, tiefe)).punkte;

describe('am gerenderten Bild bei 390 × 844', () => {
  test('N2: der Reis in der Mitte, ringsum die Ellipse', async () => {
    await zeige(STAENDE.formen());
    // 34 × 30. Das lockere Häufchen ist hinten flach, darum liegt sein Bild tiefer als seine Grundfläche.
    const reis = await miss('reis', [0, 0], 34, 30);
    expect(Math.abs(reis.mitte[0]), JSON.stringify(reis)).toBeLessThan(1);
    expect(Math.abs(reis.mitte[1] + 4.5), JSON.stringify(reis)).toBeLessThan(2);
    expect(Math.abs(reis.breite - 34), JSON.stringify(reis)).toBeLessThan(2);
    // Der Lachs liegt noch in seiner Schüssel, vor dem Chef ist keiner.
    expect((await miss('lachs', [0, -30], 34, 16)).punkte).toBe(0);
    expect((await miss('lachs', LACHSSCHUESSEL, 18, 18)).punkte).toBeGreaterThan(50);
    // 44 × 34 bis zur Mitte des Strichs, außen Strich und Saum.
    await siehtBei('hinweis', [0, 0], 46.5, 36.5, 1);
    // Eine Bahn, keine Fläche: In der Mitte ist der Reis ohne Hinweis.
    expect(await hinweispunkte([0, 0], 20, 14)).toBe(0);
    expect(fehler).toEqual([]);
  }, 120_000);

  test('N2: gedreht bleibt der Reis auf dem Lack und an seinem Platz', async () => {
    await zeige(STAENDE.formen(500, 45));
    const reis = await miss('reis', [0, 0], 30, 30);
    expect(Math.abs(reis.mitte[0]), JSON.stringify(reis)).toBeLessThan(1.5);
    expect(Math.abs(reis.mitte[1] + 1), JSON.stringify(reis)).toBeLessThan(3);
  }, 120_000);

  test('N3: der Ballen am Ziel, darum der Umriss, und die Schüssel mit dem Lachs leuchtet', async () => {
    await zeige(STAENDE.auflegen());
    expect(await hinweispunkte(LACHSSCHUESSEL, 18, 18)).toBeGreaterThan(200);
    const ballen = await miss('reis', [0, 10], 32, 16);
    expect(Math.abs(ballen.mitte[0]), JSON.stringify(ballen)).toBeLessThan(1);
    expect(Math.abs(ballen.hinten - 18), JSON.stringify(ballen)).toBeLessThan(1.5);
    await siehtBei('hinweis', [0, 10], 37, 19, 1);
    expect(fehler).toEqual([]);
  }, 120_000);

  test.each([
    [[22, -8]],
    [[24, 28]],
  ] as Ort[][])('N3: gezogen ist die Scheibe bei %s zu sehen, der Umriss bleibt am Ziel', async (ort) => {
    await zeige(STAENDE.auflegen(), ausPlatz(LACHSPLATZ, ort!));
    await siehtBei('lachs', ort!, 34, 16, 2);
    expect(await hinweispunkte([0, 10], 37, 19)).toBeGreaterThan(100);
    expect((await miss('lachs', [0, -30], 20, 10)).punkte).toBe(0);
  }, 120_000);

  test('N4: der Fisch auf dem Reis und darauf zwei Markierungen, dann eine', async () => {
    await zeige(STAENDE.andruecken());
    await siehtBei('lachs', [0, 0], 34, 16);
    for (const x of [-10, 10]) await siehtBei('hinweis', [x, 0], 9, 11, 1);
    await zeige(STAENDE.andruecken([0, 0], [2, null]));
    expect(await hinweispunkte([-10, 0], 9, 11)).toBe(0);
    await siehtBei('hinweis', [10, 0], 9, 11, 1);
    expect(fehler).toEqual([]);
  }, 120_000);

  test('N5: am Finger schwebt das Nigiri über dem gezogenen Ort', async () => {
    await zeige(STAENDE.anrichten(), amFinger([10, -10]));
    await siehtBei('lachs', [11, -10], 34, 16, 2);
  }, 120_000);

  test('N5: der Teller hinten, das Nigiri davor, der Umriss auf dem Teller', async () => {
    await zeige(STAENDE.anrichten());
    const teller = await miss('porzellan', [0, 16], 44, 44);
    expect(Math.abs(teller.mitte[0]), JSON.stringify(teller)).toBeLessThan(1);
    expect(Math.abs(teller.breite - 44), JSON.stringify(teller)).toBeLessThan(3);
    // Von Hand: N3 ordentlich, 1 %B nach rechts.
    await siehtBei('lachs', [1, -26], 34, 16);
    await siehtBei('hinweis', [0, 16], 37, 19, 1);
    expect(fehler).toEqual([]);
  }, 120_000);

  test('danach liegt das Nigiri auf dem Teller, und kein Hinweis bleibt', async () => {
    for (const [stand, ort] of [
      [STAENDE.blueten(), [1, 15]],
      [STAENDE.bereit([0, -1]), [1, 15]],
    ] as [Spielstand, Ort][]) {
      await zeige(stand);
      await siehtBei('lachs', ort, 34, 16, 2);
      expect(await hinweispunkte([0, 0], 100, 88)).toBe(0);
    }
    expect(fehler).toEqual([]);
  }, 120_000);

  test('Maki M2: halb ausgestrichen liegt Reis nur auf den bedeckten Kästchen vorn', async () => {
    // Die vorderen drei der sechs Reihen.
    await zeige(MAKI.verteilen(Array.from({ length: 30 }, (_, i) => i)));
    // Bis x = 41 reicht das Blatt, daneben schaut die helle Matte hervor.
    for (const x of [-13, 33]) {
      expect((await miss('reis', [x, -12], 6, 6)).punkte, `vorn bei ${x}`).toBeGreaterThan(100);
      expect((await miss('reis', [x, 14], 6, 6)).punkte, `hinten bei ${x}`).toBe(0);
    }
    expect(fehler).toEqual([]);
  }, 120_000);

  test('Maki M6: 8 Stücke als Blüte auf dem Teller, jedes mit Reis und Lachs auf der Schnittfläche', async () => {
    await zeige(MAKI.blueten());
    const bluete = aufstellung(MAKI.blueten(), inhalte, null).at(-1)!;
    expect(bluete.teile).toHaveLength(8);
    for (const { versatz } of bluete.teile) {
      const ort: Ort = [bluete.ort[0] + versatz[0], bluete.ort[1] + versatz[1]];
      expect((await miss('reis', ort, 4, 4)).punkte, `Reis bei ${ort}`).toBeGreaterThan(20);
      expect((await miss('lachs', ort, 4, 4)).punkte, `Lachs bei ${ort}`).toBeGreaterThan(5);
    }
    expect(fehler).toEqual([]);
  }, 120_000);
});
