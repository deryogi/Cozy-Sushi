import { Box3, MeshStandardMaterial } from 'three';
import { describe, expect, test } from 'vitest';
import palettenDatei from '../../assets/palette.json';
import { baueModell } from '../engine/voxel.ts';
import { Modell, Palette } from '../schema/index.ts';

/**
 * Was Design 2.5 und die Architektur (M5) von den Modellen des Maki verlangen. Wie sie aussehen, zeigt nur das
 * gerenderte Bild. Ohne `engine/index.ts`: So hängt der Test an den Modellen und nicht an den Spieldaten.
 */
const dateien = import.meta.glob('../../assets/modelle/*.json', { eager: true, import: 'default' });
const palette = Palette.parse(palettenDatei);
const lade = (id: string) => Modell.parse(dateien[`../../assets/modelle/${id}.json`]);
const netz = (id: string) => baueModell(lade(id), palette, new MeshStandardMaterial());

/** Belegte Zellen eines Modells mit `voxel` 1: x und z ab der Mitte des Rasters, y die Lage. */
function wuerfel(id: string): { x: number; y: number; z: number; farbe: string }[] {
  const { schichten, farben } = lade(id);
  return schichten.flatMap((schicht, y) =>
    schicht.flatMap((zeile, k) =>
      [...zeile].flatMap((zeichen, i) =>
        zeichen === '.' ? [] : [{ x: i - zeile.length / 2 + 0.5, y, z: k - schicht.length / 2 + 0.5, farbe: farben[zeichen]! }],
      ),
    ),
  );
}

// [Modell, Breite, Höhe, Tiefe]
const MASSE: [string, number, number, number][] = [
  ['nori-platz', 18, 2, 18],
  ...Array.from({ length: 10 }, (_, i): [string, number, number, number] => [`nori-stapel-${i + 1}`, 14, i + 1, 14]),
  ['regal-nori', 58, 7, 18],
  ['noriblatt', 60, 1, 48],
  ['bambusmatte', 72, 2, 60],
  ['reisfeld', 60, 3, 38],
  ['lachsstreifen', 56, 4, 8],
  ['mattenrolle', 72, 14, 14],
  ['lachs-maki-rolle', 60, 11, 11],
  ['lachs-maki-haelfte', 30, 11, 11],
  ['lachs-maki-viertel', 15, 11, 11],
  ['lachs-maki', 11, 7, 11],
];

describe('Modelle des Maki', () => {
  test.each(MASSE)('%s: ein Netz dieses Namens, %i breit, %i hoch, %i tief, Ursprung Mitte der Unterseite', (id, b, h, t) => {
    const ding = netz(id);
    expect(ding.name).toBe(id);
    // Der Kasten der Würfel füllt das Raster aus, leere Ränder würden das Modell daneben setzen.
    const { min, max } = new Box3().setFromObject(ding);
    expect(min.toArray()).toEqual([-b / 2, 0, -t / 2]);
    expect(max.toArray()).toEqual([b / 2, h, t / 2]);
    const { schichten, voxel, farben } = lade(id);
    expect([voxel, schichten[0]![0]!.length, schichten.length, schichten[0]!.length]).toEqual([1, b, h, t]);
    expect(Object.keys(farben).length).toBeLessThanOrEqual(6);
  });

  test.each([
    ['lachs-maki-haelfte', [-15, 15]],
    ['lachs-maki-viertel', [-22.5, -7.5, 7.5, 22.5]],
  ])('%s nebeneinander ergibt Würfel für Würfel die Rolle', (id, mitten) => {
    const als = (teile: ReturnType<typeof wuerfel>) => teile.map((w) => `${w.x} ${w.y} ${w.z} ${w.farbe}`).sort();
    const zusammen = mitten.flatMap((mitte) => wuerfel(id).map((w) => ({ ...w, x: w.x + mitte })));
    expect(als(zusammen)).toEqual(als(wuerfel('lachs-maki-rolle')));
  });

  test('an beiden Enden jedes Teils und oben auf dem Stück: außen Nori, darin Reis, in der Mitte Lachs', () => {
    const pruefe = (flaeche: { a: number; b: number; farbe: string }[]) => {
      const bei = (a: number, b: number) => flaeche.find((w) => w.a === a && w.b === b)?.farbe;
      expect(bei(0, 0)).toMatch(/^lachs/);
      expect(bei(3, 0)).toMatch(/^reis/);
      for (const rand of [bei(5, 0), bei(-5, 0), bei(0, 5), bei(0, -5)]) expect(rand).toMatch(/^nori/);
    };
    for (const id of ['lachs-maki-rolle', 'lachs-maki-haelfte', 'lachs-maki-viertel']) {
      const zellen = wuerfel(id);
      const ende = Math.max(...zellen.map((w) => w.x));
      for (const x of [ende, -ende]) {
        pruefe(zellen.filter((w) => w.x === x).map((w) => ({ a: w.z, b: w.y - 5, farbe: w.farbe })));
      }
    }
    pruefe(wuerfel('lachs-maki').filter((w) => w.y === 6).map((w) => ({ a: w.x, b: w.z, farbe: w.farbe })));
  });

  test('Reis und Streifen liegen auf dem Blatt, das Blatt auf einem Stab der Matte', () => {
    const blatt = new Box3().setFromObject(netz('noriblatt'));
    // [Modell, Abstand seiner Mitte nach vorn von der Mitte des Blatts], Orte aus Design 2.5.
    for (const [id, z] of [['reisfeld', 5], ['lachsstreifen', 12]] as const) {
      const kasten = new Box3().setFromObject(netz(id));
      expect(kasten.min.x).toBeGreaterThanOrEqual(blatt.min.x);
      expect(kasten.max.x).toBeLessThanOrEqual(blatt.max.x);
      expect(kasten.max.z + z).toBeLessThanOrEqual(blatt.max.z);
    }
    const mitte = wuerfel('bambusmatte').filter((w) => w.x === 0.5 && w.z === 0.5);
    expect(Math.max(...mitte.map((w) => w.y)) + 1).toBe(2);
    // Unter dem Reis scheint nirgends Nori durch: Die unterste Lage ist bis auf die vier Ecken dicht.
    expect(wuerfel('reisfeld').filter((w) => w.y === 0)).toHaveLength(60 * 38 - 4);
  });

  test('der Stapel steht auf dem Boden des Platzes, ohne im Rand zu stecken', () => {
    const platz = wuerfel('nori-platz');
    const boden = platz.filter((w) => Math.abs(w.x) < 7 && Math.abs(w.z) < 7);
    expect(Math.max(...boden.map((w) => w.y)) + 1).toBe(1);
    const rand = new Set(platz.filter((w) => w.y === 1).map((w) => `${w.x} ${w.z}`));
    expect(wuerfel('nori-stapel-1').filter((w) => rand.has(`${w.x} ${w.z}`))).toHaveLength(0);
  });
});
