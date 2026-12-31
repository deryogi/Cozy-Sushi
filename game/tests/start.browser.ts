import { existsSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { preview, type PreviewServer } from 'vite';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { starteBrowser } from '../tools/browser.ts';

const wurzel = join(import.meta.dirname, '..');
let server: PreviewServer;
let browser: Browser;

beforeAll(async () => {
  if (!existsSync(join(wurzel, 'dist/index.html'))) throw new Error('Kein Build vorhanden. Zuerst: npm run build');
  server = await preview({ root: wurzel, logLevel: 'error', preview: { host: '127.0.0.1', port: 0 } });
  browser = await starteBrowser();
});

afterAll(async () => {
  await browser?.close();
  await server?.close();
});

test('der Build startet im Hochformat, zeigt ein 3D-Bild und lädt nichts von fremden Servern', async () => {
  const adresse = server.resolvedUrls!.local[0]!;
  const seite = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const fehler: string[] = [];
  const fremd: string[] = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  seite.on('request', (r) => {
    if (!r.url().startsWith(adresse) && !/^(data|blob):/.test(r.url())) fremd.push(r.url());
  });

  await seite.goto(adresse);
  await seite.waitForSelector('.version');
  await seite.waitForTimeout(1500);
  const ordner = join(tmpdir(), 'cozy-sushi');
  mkdirSync(ordner, { recursive: true });
  const bild = await seite.screenshot({ path: join(ordner, 'start.png') });

  const farben = await seite.evaluate(async (daten) => {
    const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
    const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
    flaeche.drawImage(foto, 0, 0);
    const { data } = flaeche.getImageData(0, 0, foto.width, foto.height);
    const gesehen = new Set<number>();
    for (let i = 0; i < data.length; i += 4) gesehen.add((data[i]! << 16) | (data[i + 1]! << 8) | data[i + 2]!);
    return gesehen.size;
  }, bild.toString('base64'));

  expect(fehler).toEqual([]);
  expect(fremd).toEqual([]);
  expect(farben).toBeGreaterThan(1000);
});
