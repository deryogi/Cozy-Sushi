import { Box3, MeshStandardMaterial } from 'three';
import { describe, expect, test } from 'vitest';
import { baueModell, inhalte, ladeModell, palette } from '../engine/index.ts';

/** Was Design 2.9 und 5 von den Modellen der Zutaten verlangt. Wie sie aussehen, zeigt nur das gerenderte Bild. */
const { zutaten } = inhalte.zutaten;
const { zutatenreihe, lager } = inhalte.balancing;
const zutat = (id: string) => zutaten.find((eintrag) => eintrag.id === id)!;

const netz = (id: string) => baueModell(ladeModell(id), palette, new MeshStandardMaterial());

/** Belegte Zellen eines Modells mit `voxel` 1: x und z ab der Mitte des Rasters, y die Lage. */
function wuerfel(id: string): { x: number; y: number; z: number; farbe: string }[] {
  const { schichten, farben } = ladeModell(id);
  return schichten.flatMap((schicht, y) =>
    schicht.flatMap((zeile, k) =>
      [...zeile].flatMap((zeichen, i) =>
        zeichen === '.' ? [] : [{ x: i - zeile.length / 2 + 0.5, y, z: k - schicht.length / 2 + 0.5, farbe: farben[zeichen]! }],
      ),
    ),
  );
}

const schluessel = (x: number, y: number, z: number) => `${x} ${y} ${z}`;

/** Wie viele Würfel von `inhalt`, um (dx, dy, dz) versetzt, in `huelle` stecken. */
function steckenDrin(inhalt: string, huelle: string, dx: number, dy: number, dz: number): number {
  const belegt = new Set(wuerfel(huelle).map(({ x, y, z }) => schluessel(x, y, z)));
  return wuerfel(inhalt).filter(({ x, y, z }) => belegt.has(schluessel(x + dx, y + dy, z + dz))).length;
}

/** Höhe der Oberfläche in der Mitte: Dort stellt die Ansicht den Inhalt ab (Architektur, Regel 3). */
const bodenBei = (id: string, x: number, z: number) =>
  Math.max(0, ...wuerfel(id).filter((w) => w.x === x && w.z === z).map((w) => w.y + 1));

// [Modell, Breite, Höhe, Tiefe]
const MASSE: [string, number, number, number][] = [
  ['schuessel', 18, 5, 18],
  ['schuessel-reis-1', 8, 2, 8],
  ['schuessel-reis-2', 10, 3, 10],
  ['schuessel-reis-3', 12, 4, 14],
  ['schuessel-reis-4', 14, 10, 14],
  ['schuessel-lachs-1', 6, 2, 10],
  ['schuessel-lachs-2', 12, 2, 10],
  ['schuessel-lachs-3', 14, 6, 10],
  ['schuessel-lachs-4', 14, 8, 14],
  ['lagertuer', 22, 3, 24],
  ['regal', 70, 5, 76],
  ['regal-reis', 60, 9, 18],
  ['regal-lachs', 60, 8, 18],
  ['holzzuber', 30, 8, 30],
  ['zuberreis', 24, 10, 24],
  ['lachsblock-scheibe', 6, 11, 30],
  ['lachs-geschnitten', 14, 11, 18],
];

describe('Modelle der Zutaten', () => {
  test.each(MASSE)('%s: ein Netz dieses Namens, %i breit, %i hoch, %i tief, Ursprung Mitte der Unterseite', (id, b, h, t) => {
    const ding = netz(id);
    expect(ding.name).toBe(id);
    // Der Kasten der Würfel füllt das Raster aus, leere Ränder würden das Modell daneben setzen.
    const { min, max } = new Box3().setFromObject(ding);
    expect(min.toArray()).toEqual([-b / 2, 0, -t / 2]);
    expect(max.toArray()).toEqual([b / 2, h, t / 2]);
    const { schichten, voxel } = ladeModell(id);
    expect([voxel, schichten[0]![0]!.length, schichten.length, schichten[0]!.length]).toEqual([1, b, h, t]);
  });

  test('jedes Modell, das die Daten für Zutaten, Reihe und Lager nennen, gibt es', () => {
    const namen = [
      ...zutaten.flatMap((z) => [
        z.regal.modell,
        z.unterlage.modell,
        z.modell,
        z.schneiden?.block.modell,
        z.schneiden?.faecher.modell,
        ...z.fuellstaende.map((stufe) => stufe.modell),
      ]),
      ...zutatenreihe.plaetze.map((platz) => platz.modell),
      lager.tuer.modell,
      lager.regal.modell,
    ].filter((name) => name !== undefined);
    for (const name of namen) expect(netz(name).name).toBe(name);
  });

  test.each(['reis', 'lachs'])('Füllstände %s: jede Stufe zeigt mehr und steht in der Schüssel, ohne in der Wand zu stecken', (id) => {
    expect(bodenBei('schuessel', 0.5, 0.5)).toBe(1);
    const stufen = zutat(id).fuellstaende.map((stufe) => stufe.modell);
    const mengen = stufen.map((stufe) => wuerfel(stufe).length);
    for (let i = 1; i < mengen.length; i++) expect(mengen[i]).toBeGreaterThan(mengen[i - 1]!);
    for (const stufe of stufen) expect(steckenDrin(stufe, 'schuessel', 0, 1, 0), stufe).toBe(0);
  });

  test('der Reis liegt im Zuber, ohne im Holz zu stecken, und schaut über den Rand', () => {
    expect(bodenBei('holzzuber', 0.5, 0.5)).toBe(2);
    expect(steckenDrin('zuberreis', 'holzzuber', 0, 2, 0)).toBe(0);
    expect(2 + new Box3().setFromObject(netz('zuberreis')).max.y).toBeGreaterThan(new Box3().setFromObject(netz('holzzuber')).max.y);
  });

  test.each(['reis', 'lachs'])('Vorrat %s steht in seinem Fach auf dem Boden des Regals', (id) => {
    const { regal } = zutat(id);
    // Im Modell zeigt z nach vorn, in %B zeigt y nach hinten.
    const [x, z] = [regal.ort[0] - lager.regal.ort[0], lager.regal.ort[1] - regal.ort[1]];
    expect(bodenBei('regal', x + 0.5, z + 0.5)).toBe(2);
    expect(steckenDrin(regal.modell, 'regal', x, 2, z)).toBe(0);
  });

  test('der Block aus Scheiben ist so breit, wie die Daten sagen', () => {
    const { holen, schneiden } = zutat('lachs');
    const { max, min } = new Box3().setFromObject(netz(schneiden!.block.modell));
    expect((max.x - min.x) * holen).toBe(schneiden!.block.breite);
  });

  // Die Ansicht legt die Scheiben auf gleiche Höhe. Wäre eine vordere irgendwo nicht höher, flimmerten beide.
  test('Fächer: jede vordere Scheibe liegt überall über der hinteren, zusammen höchstens 16 x 34', () => {
    const { holen, schneiden } = zutat('lachs');
    const [dx, dy] = schneiden!.faecher.abstand;
    expect(dx).toBe(0);
    const zellen = wuerfel(schneiden!.faecher.modell);
    const oben = new Map<string, number>();
    for (const { x, y, z } of zellen) oben.set(`${x} ${z}`, Math.max(y, oben.get(`${x} ${z}`) ?? 0));
    for (let weiter = 1; weiter < holen; weiter++) {
      for (const [saeule, hoehe] of oben) {
        const [x, z] = saeule.split(' ').map(Number) as [number, number];
        const vordere = oben.get(`${x} ${z + weiter * dy}`);
        if (vordere !== undefined) expect(vordere, `${saeule}, ${weiter} weiter`).toBeGreaterThan(hoehe);
      }
    }
    const { max, min } = new Box3().setFromObject(netz(schneiden!.faecher.modell));
    expect(max.x - min.x).toBeLessThanOrEqual(16);
    expect(max.z - min.z + (holen - 1) * Math.abs(dy)).toBeLessThanOrEqual(34);
  });

  test('auf dem Schild der Lagertür stehen fünf Buchstaben in nacht', () => {
    const spalten = [...new Set(wuerfel('lagertuer').filter((w) => w.farbe === 'nacht').map((w) => w.x))].sort((a, b) => a - b);
    const buchstaben = spalten.filter((x, i) => x !== spalten[i - 1]! + 1).length;
    expect(buchstaben).toBe(5);
  });
});
