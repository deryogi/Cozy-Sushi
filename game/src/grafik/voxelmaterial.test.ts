import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { build, type Rolldown } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import type { Abweichung, Ergebnis } from './voxelmaterial.probe.ts';

/** Ob ein Material richtig zeichnet, zeigt nur die Grafikschnittstelle. Darum rendert dieser Test in Chrome. */
let browser: Browser;
let ergebnis: Ergebnis;
const fehler: string[] = [];

beforeAll(async () => {
  const [gebaut] = (await build({
    configFile: false,
    logLevel: 'error',
    build: {
      write: false,
      lib: { entry: join(import.meta.dirname, 'voxelmaterial.probe.ts'), formats: ['iife'], name: 'probe' },
    },
  })) as Rolldown.RolldownOutput[];

  browser = await starteBrowser();
  const seite = await browser.newPage();
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.setContent('<canvas></canvas>');
  await seite.addScriptTag({ content: gebaut!.output[0].code });
  ergebnis = await seite.evaluate<Ergebnis>('probe.vergleiche()');
}, 60_000);

afterAll(async () => {
  await browser?.close();
});

/** Einzelne Bildpunkte an Kanten und Schatten dürfen abweichen, Flächen nicht. */
function gleich({ anteil }: Abweichung): void {
  expect(anteil).toBeLessThan(0.002);
}

describe('das Voxelmaterial liest Farbe, Rauheit, Metall, Leuchten und Wölbung aus den Eckpunkten', () => {
  test('ohne Fehler im Shader', () => {
    expect(fehler).toEqual([]);
    expect(ergebnis.farbenImVorbild).toBeGreaterThan(500);
  });

  test('und sieht aus wie das gewöhnliche Material je Farbe', () => {
    gleich(ergebnis.jeVoxel);
  });

  test('auch wenn die Flächen zu großen Rechtecken verschmolzen sind', () => {
    gleich(ergebnis.verschmolzen);
  });

  test('auch als Kopie', () => {
    gleich(ergebnis.kopie);
  });
});
