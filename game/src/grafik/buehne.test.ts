import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';

/**
 * Android kann dem Spiel den Grafikkontext wegnehmen und wiedergeben, etwa beim App-Wechsel (B-074).
 * Ob das Bild danach wieder stimmt, zeigt nur ein echter Browser. Gemessen wird das Spiel selbst (index.html),
 * also mit allem, was darin aufgestellt wird.
 *
 * Annahmen: Was sich nach dem Start bewegt (Auftritt der Gäste), ist nach `AUFTRITT` Sekunden Bildzeit vorbei,
 * die Gäste sitzen dann, und das Bild steht still.
 */
const AUFTRITT = 5;
/** Höchster Anteil Bildpunkte, die zwischen zwei Bildern abweichen dürfen, die gleich sein sollen. */
const GLEICH = 0.002;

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
  // Kleines Fenster und einfache Pixeldichte sparen mit Software-Rendering Zeit, mit dem Fehler hat beides nichts zu tun.
  seite = await browser.newPage({ viewport: { width: 195, height: 422 } });
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.goto(server.resolvedUrls!.local[0]!);
  await seite.waitForSelector('.version');
  await warteBildzeit(AUFTRITT);
}, 120_000);

afterAll(async () => {
  await browser?.close();
  await server?.close();
});

/** Zählt die Zeit wie die Bildschleife: je Bild höchstens 0,1 s. So wartet auch ein langsamer Rechner lang genug. */
function warteBildzeit(sekunden: number): Promise<void> {
  return seite.evaluate(
    (ziel) =>
      new Promise<void>((fertig) => {
        let vergangen = 0;
        let zuletzt = performance.now();
        const zaehle = (jetzt: number) => {
          vergangen += Math.min(Math.max((jetzt - zuletzt) / 1000, 0), 0.1);
          zuletzt = jetzt;
          if (vergangen >= ziel) fertig();
          else requestAnimationFrame(zaehle);
        };
        requestAnimationFrame(zaehle);
      }),
    sekunden,
  );
}

/** Mittlere Helligkeit beider Bilder (0 bis 255) und der Anteil Bildpunkte, die voneinander abweichen. */
function vergleiche(eins: Buffer, zwei: Buffer) {
  return seite.evaluate(
    async ([a, b]) => {
      const punkte = async (daten: string) => {
        const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
        const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
        flaeche.drawImage(foto, 0, 0);
        return flaeche.getImageData(0, 0, foto.width, foto.height).data;
      };
      const [x, y] = [await punkte(a!), await punkte(b!)];
      let helligkeitEins = 0;
      let helligkeitZwei = 0;
      let abweichend = 0;
      for (let i = 0; i < x.length; i += 4) {
        helligkeitEins += x[i]! + x[i + 1]! + x[i + 2]!;
        helligkeitZwei += y[i]! + y[i + 1]! + y[i + 2]!;
        if ([0, 1, 2].some((k) => Math.abs(x[i + k]! - y[i + k]!) > 3)) abweichend++;
      }
      const bildpunkte = x.length / 4;
      return {
        helligkeit: [helligkeitEins / 3 / bildpunkte, helligkeitZwei / 3 / bildpunkte] as const,
        anteil: abweichend / bildpunkte,
      };
    },
    [eins.toString('base64'), zwei.toString('base64')],
  );
}

/**
 * Ein Bild, das sich eine halbe Sekunde Bildzeit lang nicht verändert hat. Dafür ruht ein Finger auf der freien
 * Theke, sonst winkt am Knopf die Hilfe-Hand. Der Verlust des Grafikkontexts beendet ihn, darum jedes Mal neu.
 */
async function ruhigesBild(): Promise<Buffer> {
  await seite.mouse.up();
  await seite.mouse.move(97, 244);
  await seite.mouse.down();
  await warteBildzeit(0.5);
  let zuletzt = await seite.screenshot();
  for (let versuch = 0; versuch < 10; versuch++) {
    await warteBildzeit(0.5);
    const jetzt = await seite.screenshot();
    if ((await vergleiche(zuletzt, jetzt)).anteil <= GLEICH) return jetzt;
    zuletzt = jetzt;
  }
  throw new Error('Das Bild steht nicht still, ein Vergleich vor und nach dem Verlust wäre sinnlos.');
}

/** Nimmt dem Spiel den Grafikkontext weg und gibt ihn wieder, so wie das Handy beim App-Wechsel. */
function verliereGrafikkontext(): Promise<void> {
  return seite.evaluate(async () => {
    const canvas = document.querySelector<HTMLCanvasElement>('#bild')!;
    // Die Erweiterung nur einmal holen: Solange der Kontext weg ist, gibt er sie nicht heraus.
    const merker = window as unknown as { verlust?: WEBGL_lose_context };
    const verlust = (merker.verlust ??= canvas.getContext('webgl2')!.getExtension('WEBGL_lose_context')!);
    const ereignis = (name: string) => new Promise((da) => canvas.addEventListener(name, da, { once: true }));
    const weg = ereignis('webglcontextlost');
    verlust.loseContext();
    await weg;
    // Wiedergeben geht erst, wenn der Browser den Verlust fertig gemeldet hat.
    await new Promise((weiter) => setTimeout(weiter, 100));
    const wieder = ereignis('webglcontextrestored');
    verlust.restoreContext();
    await wieder;
  });
}

test('nach Verlust und Rückkehr des Grafikkontexts sieht die Theke wieder aus wie vorher, auch beim zweiten Mal', async () => {
  const vorher = await ruhigesBild();
  for (const mal of ['erster', 'zweiter']) {
    await verliereGrafikkontext();
    const { helligkeit, anteil } = await vergleiche(vorher, await ruhigesBild());
    expect(helligkeit[1], `Helligkeit nach dem Verlust (${mal})`).toBeCloseTo(helligkeit[0], 0);
    // Die Helligkeit allein übersähe, wenn nur die Spiegelung oder ein Lichtschein fehlte.
    expect(anteil, `abweichende Bildpunkte nach dem Verlust (${mal})`).toBeLessThanOrEqual(GLEICH);
  }
  expect(fehler).toEqual([]);
}, 120_000);
