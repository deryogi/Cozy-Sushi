import { BufferGeometry, Float32BufferAttribute, Group, type Material, MathUtils, Mesh } from 'three';
import type { Modell, Szene } from '../schema/index.ts';

/** Liefert zu einem Farbnamen der Palette das Material. */
export type Materialquelle = (farbname: string) => Material;

type Seite = { nachbar: [number, number, number]; ecken: [number, number, number][] };

const SEITEN: Seite[] = [
  { nachbar: [1, 0, 0], ecken: [[1, 0, 1], [1, 0, 0], [1, 1, 0], [1, 1, 1]] },
  { nachbar: [-1, 0, 0], ecken: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]] },
  { nachbar: [0, 1, 0], ecken: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]] },
  { nachbar: [0, -1, 0], ecken: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
  { nachbar: [0, 0, 1], ecken: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]] },
  { nachbar: [0, 0, -1], ecken: [[1, 0, 0], [0, 0, 0], [0, 1, 0], [1, 1, 0]] },
];

/**
 * Baut ein Modell als Gruppe mit einem Netz je Farbe. Verdeckte Innenflächen entfallen.
 * Der Ursprung liegt in der Mitte der Unterseite.
 */
export function baueModell(modell: Modell, material: Materialquelle): Group {
  const { schichten, voxel } = modell;
  const tiefe = schichten[0]!.length;
  const breite = schichten[0]![0]!.length;
  const zeichenBei = (x: number, y: number, z: number): string => schichten[y]?.[z]?.[x] ?? '.';

  const jeZeichen = new Map<string, { orte: number[]; normalen: number[]; index: number[] }>();
  schichten.forEach((schicht, y) =>
    schicht.forEach((zeile, z) =>
      [...zeile].forEach((zeichen, x) => {
        if (zeichen === '.') return;
        let netz = jeZeichen.get(zeichen);
        if (!netz) jeZeichen.set(zeichen, (netz = { orte: [], normalen: [], index: [] }));
        for (const { nachbar, ecken } of SEITEN) {
          if (zeichenBei(x + nachbar[0], y + nachbar[1], z + nachbar[2]) !== '.') continue;
          const start = netz.orte.length / 3;
          for (const [ex, ey, ez] of ecken) {
            netz.orte.push((x + ex - breite / 2) * voxel, (y + ey) * voxel, (z + ez - tiefe / 2) * voxel);
            netz.normalen.push(...nachbar);
          }
          netz.index.push(start, start + 1, start + 2, start, start + 2, start + 3);
        }
      }),
    ),
  );

  const gruppe = new Group();
  gruppe.name = modell.id;
  for (const [zeichen, netz] of jeZeichen) {
    if (netz.index.length === 0) continue;
    const geometrie = new BufferGeometry();
    geometrie.setAttribute('position', new Float32BufferAttribute(netz.orte, 3));
    geometrie.setAttribute('normal', new Float32BufferAttribute(netz.normalen, 3));
    geometrie.setIndex(netz.index);
    const teil = new Mesh(geometrie, material(modell.farben[zeichen]!));
    teil.castShadow = true;
    teil.receiveShadow = true;
    gruppe.add(teil);
  }
  return gruppe;
}

/** Stellt alle Modelle einer Szene auf. Kamera, Licht und Spiegelflächen übernimmt das Modul grafik. */
export function baueSzene(szene: Szene, holeModell: (id: string) => Modell, material: Materialquelle): Group {
  const alles = new Group();
  alles.name = szene.id;
  for (const eintrag of szene.modelle) {
    const teil = baueModell(holeModell(eintrag.modell), material);
    teil.position.set(...eintrag.ort);
    teil.rotation.y = MathUtils.degToRad(eintrag.drehung);
    teil.scale.setScalar(eintrag.groesse);
    alles.add(teil);
  }
  return alles;
}
