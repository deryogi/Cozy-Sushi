import { execFile } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import { inhalte } from './index.ts';

/**
 * Prüft den Bild-Befehl so, wie man ihn eingibt. Er kennt nur Szenen aus `assets/szenen/`, darum läuft er hier
 * in einer Kopie des Spielordners, in der eine Probeszene dazukommt.
 *
 * In der Probeszene gibt es nur die Gäste. Jeder Bildpunkt, der nicht Hintergrund ist, gehört also zu einem Gast:
 * Sie sitzen links und rechts, der Eingang liegt in der Mitte.
 */
const PROBE = {
  id: 'probe',
  hintergrund: 'nacht',
  kamera: { ort: [0, 20, 300], ziel: [0, 20, 0], bildwinkel: 30 },
  modelle: [],
  eingang: [0, 0, -40],
  plaetze: [
    { ort: [-100, 0, 0], absprung: [-100, 0, -30] },
    { ort: [100, 0, 0], absprung: [100, 0, -30] },
  ],
  spiegelflaechen: [],
};
const wurzel = join(import.meta.dirname, '../..');
let kopie: string;

beforeAll(() => {
  kopie = mkdtempSync(join(tmpdir(), 'cozy-sushi-bild-'));
  for (const teil of ['src', 'tools', 'content', 'assets/modelle', 'assets/palette.json', 'package.json']) {
    cpSync(join(wurzel, teil), join(kopie, teil), { recursive: true });
  }
  mkdirSync(join(kopie, 'assets/szenen'));
  writeFileSync(join(kopie, 'assets/szenen/probe.json'), JSON.stringify(PROBE));
  symlinkSync(join(wurzel, 'node_modules'), join(kopie, 'node_modules'));
  // Eigener Zwischenspeicher, sonst schriebe Vite über den Verweis in den des echten Ordners.
  writeFileSync(join(kopie, 'vite.config.ts'), `export default { cacheDir: '.vite' };`);
});

afterAll(() => rmSync(kopie, { recursive: true, force: true }));

const rufeAuf = (...angaben: string[]) => promisify(execFile)(process.execPath, [join(kopie, 'tools/bild.ts'), ...angaben], { cwd: kopie });

/** Rendert die Probeszene. Jedes Bild entsteht in einem eigenen Lauf des Befehls. */
async function rendere(name: string, ...angaben: string[]): Promise<Buffer> {
  const ziel = join(kopie, `${name}.png`);
  await rufeAuf('--szene', 'probe', '--breite', '400', '--hoehe', '200', '--aus', ziel, ...angaben);
  return readFileSync(ziel);
}

/** In welchem Drittel des Bilds (links, Mitte, rechts) jemand zu sehen ist. */
async function werIstWo(bilder: Buffer[]): Promise<boolean[][]> {
  const browser = await starteBrowser();
  try {
    const seite = await browser.newPage();
    return await seite.evaluate(
      (fotos) =>
        Promise.all(
          fotos.map(async (daten) => {
            const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
            const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
            flaeche.drawImage(foto, 0, 0);
            const { data } = flaeche.getImageData(0, 0, foto.width, foto.height);
            const belegt = [0, 0, 0];
            for (let i = 0; i < data.length; i += 4) {
              // Die Ecke oben links ist Hintergrund. Ein Lichtschein um die Gäste zählt nicht mit.
              if ([0, 1, 2].some((k) => Math.abs(data[i + k]! - data[k]!) > 40)) {
                belegt[Math.floor((((i / 4) % foto.width) * 3) / foto.width)]! += 1;
              }
            }
            return belegt.map((punkte) => punkte > 500);
          }),
        ),
      bilder.map((bild) => bild.toString('base64')),
    );
  } finally {
    await browser.close();
  }
}

describe('Bild-Befehl mit --zeit', () => {
  test('zeigt bei 0 niemanden, unterwegs nur den ersten Gast und ohne die Angabe beide auf ihren Plätzen', async () => {
    const { ersterGastNach, eingangAbstand } = inhalte.balancing.gaeste;
    const bilder = [
      await rendere('null', '--zeit', '0'),
      // Der erste Gast ist gerade eingetreten, der zweite noch nicht.
      await rendere('unterwegs', '--zeit', String(ersterGastNach + eingangAbstand / 4)),
      await rendere('ohne'),
    ];
    expect(await werIstWo(bilder)).toEqual([
      [false, false, false],
      [false, true, false],
      [true, false, true],
    ]);
  }, 120_000);

  test.each([
    ['leer', ['--szene', 'probe', '--zeit=']],
    ['negativ', ['--szene', 'probe', '--zeit=-1']],
    ['mit Komma', ['--szene', 'probe', '--zeit', '1,5']],
    ['bei einem Modell', ['--modell', 'gast-katze', '--zeit', '1']],
  ])('weist eine unbrauchbare Angabe ab: %s', async (_, angaben) => {
    await expect(rufeAuf(...angaben)).rejects.toMatchObject({ code: 1, stderr: expect.stringContaining('--zeit braucht') });
  }, 30_000);
});
