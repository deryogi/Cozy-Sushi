import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

const wurzel = join(import.meta.dirname, '..');
const { icons } = JSON.parse(readFileSync(join(wurzel, 'public/manifest.webmanifest'), 'utf8')) as {
  icons: { src: string; sizes: string }[];
};

test('die ausgelieferten App-Symbole sind die Kopien aus assets/symbol', () => {
  for (const name of ['symbol-192.png', 'symbol-512.png']) {
    const kopie = readFileSync(join(wurzel, 'public', name));
    expect(kopie.equals(readFileSync(join(wurzel, 'assets/symbol', name))), name).toBe(true);
  }
});

test('das Manifest nennt 192 und 512, und jede Datei ist so groß wie angegeben', () => {
  expect([...new Set(icons.map((symbol) => symbol.sizes))].sort()).toEqual(['192x192', '512x512']);
  for (const { src, sizes } of icons) {
    // Breite und Höhe stehen in einem PNG an den Stellen 16 und 20.
    const png = readFileSync(join(wurzel, 'public', src));
    expect(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, src).toBe(sizes);
  }
});
