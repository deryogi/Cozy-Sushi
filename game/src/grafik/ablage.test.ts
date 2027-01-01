import { Box3, MeshStandardMaterial } from 'three';
import { describe, expect, test } from 'vitest';
import { baueModell, inhalte, ladeModell, ladeSzene, palette } from '../engine/index.ts';

/** Was Design (2.7, 5) und die Balancing-Daten vom Brettchen rechts verlangen. */
const { modell, ort, breite, hoehe, plaetze } = inhalte.balancing.ablage;
const { schichten, farben, voxel } = ladeModell(modell);
const [spalten, zeilen] = [schichten[0]![0]!.length, schichten[0]!.length];

/** Höhe und Farbe der Oberfläche an einer Stelle, x nach rechts und z nach vorn ab der Mitte des Bretts. */
function oberflaeche(x: number, z: number): { hoehe: number; farbe: string | null } {
  const [i, k] = [Math.floor(x + spalten / 2), Math.floor(z + zeilen / 2)];
  for (let y = schichten.length - 1; y >= 0; y--) {
    const zeichen = schichten[y]![k]?.[i];
    if (zeichen && zeichen !== '.') return { hoehe: y + 1, farbe: farben[zeichen]! };
  }
  return { hoehe: 0, farbe: null };
}

/** Ob jede Zelle im Rechteck um (x, z) Muldenboden ist, also 1 tiefer als der Rand. */
function aufDemBoden(x: number, z: number, b: number, t: number): boolean {
  for (let dx = -b / 2 + 0.5; dx < b / 2; dx++) {
    for (let dz = -t / 2 + 0.5; dz < t / 2; dz++) if (oberflaeche(x + dx, z + dz).hoehe !== 2) return false;
  }
  return true;
}

/** Wo der Platz eines Stücks auf dem Brett liegt: In %B wächst y nach hinten, im Modell z nach vorn. */
const aufDemBrett = ([x, y]: [number, number]) => [x - ort[0], ort[1] - y] as const;

const platz = (rezept: string) => plaetze.find((eintrag) => eintrag.rezept === rezept)!;

/** Design 5: die beiden Mulden, je um die Mitte ihres Platzes. */
const mulden = [
  { rezept: 'lachs-nigiri', breite: 16, tiefe: 10 },
  { rezept: 'gurken-maki', breite: 28, tiefe: 14 },
].map(({ rezept, ...maße }) => {
  const orte = platz(rezept).stuecke.map(aufDemBrett);
  const mitte = (achse: 0 | 1) => (Math.min(...orte.map((o) => o[achse])) + Math.max(...orte.map((o) => o[achse]))) / 2;
  return { rezept, ...maße, x: mitte(0), z: mitte(1) };
});

describe('Ablage', () => {
  test('ist ein Netz mit den Maßen aus den Daten, 3 dick und mittig im Raster', () => {
    const netz = baueModell(ladeModell(modell), palette, new MeshStandardMaterial());
    expect(netz.name).toBe('ablage');
    const { min, max } = new Box3().setFromObject(netz);
    expect(min.toArray()).toEqual([-breite / 2, 0, -hoehe / 2]);
    expect(max.toArray()).toEqual([breite / 2, 3, hoehe / 2]);
    expect([voxel, spalten, zeilen]).toEqual([1, breite, hoehe]);
  });

  test('hat die Nigiri-Mulde 8 hinter der Mitte und die Maki-Mulde 6 davor, wie die Orte in den Daten', () => {
    expect(mulden.map(({ x, z }) => [x, z])).toEqual([[0, -8], [0, 6]]);
  });

  test.each(mulden)('Mulde für $rezept: $breite x $tiefe, 1 tief, an den Ecken um einen Würfel gebrochen', (mulde) => {
    const { x, z, breite: b, tiefe: t } = mulde;
    expect(aufDemBoden(x, z, b - 2, t)).toBe(true);
    expect(aufDemBoden(x, z, b, t - 2)).toBe(true);
    // Gleich außerhalb ist wieder Brett in voller Höhe.
    for (const seite of [-1, 1]) {
      expect(oberflaeche(x + seite * (b / 2 + 0.5), z).hoehe).toBe(3);
      expect(oberflaeche(x, z + seite * (t / 2 + 0.5)).hoehe).toBe(3);
    }
  });

  test('lässt ringsum mindestens 2 Rand und dazwischen einen Steg von 2', () => {
    const [nigiri, maki] = mulden;
    expect(maki!.z - maki!.tiefe / 2 - (nigiri!.z + nigiri!.tiefe / 2)).toBe(2);
    for (const mulde of mulden) {
      expect(breite / 2 - (Math.abs(mulde.x) + mulde.breite / 2)).toBeGreaterThanOrEqual(2);
      expect(hoehe / 2 - (Math.abs(mulde.z) + mulde.tiefe / 2)).toBeGreaterThanOrEqual(2);
    }
  });

  test('ist auch leer zu erkennen: Der Boden der Mulden hat eine andere Farbe als der Rand', () => {
    const rand = oberflaeche(-breite / 2 + 1, 0).farbe;
    for (const { x, z } of mulden) expect(oberflaeche(x, z).farbe).not.toBe(rand);
  });

  test('jedes Stück hat unter seinem Ort aus den Daten Muldenboden', () => {
    // Das Nigiri steht mit seiner untersten Lage auf, auf die Breite aus dem Rezept verkleinert.
    const nigiri = ladeModell('lachs-nigiri');
    const fuss = nigiri.schichten[0]!;
    const inSpalten = fuss.flatMap((zeile) => [...zeile].flatMap((z, i) => (z === '.' ? [] : [i])));
    const inZeilen = fuss.flatMap((zeile, k) => (/[^.]/.test(zeile) ? [k] : []));
    const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === 'lachs-nigiri')!;
    const ganz = new Box3().setFromObject(baueModell(nigiri, palette, new MeshStandardMaterial()));
    const faktor = rezept.ergibt.breite / (ganz.max.x - ganz.min.x);
    const masse = (stellen: number[]) => (Math.max(...stellen) - Math.min(...stellen) + 1) * faktor;

    for (const stueck of platz('lachs-nigiri').stuecke) {
      expect(aufDemBoden(...aufDemBrett(stueck), Math.floor(masse(inSpalten)), Math.floor(masse(inZeilen)))).toBe(true);
    }
    // Ein Maki ist rund und hat 6 im Durchmesser (Design 2.7).
    for (const stueck of platz('gurken-maki').stuecke) {
      const [x, z] = aufDemBrett(stueck);
      for (let dx = -3; dx <= 3; dx += 0.5) {
        for (let dz = -3; dz <= 3; dz += 0.5) {
          if (Math.hypot(dx, dz) <= 3) expect(oberflaeche(x + dx, z + dz).hoehe, `${stueck}`).toBe(2);
        }
      }
    }
  });

  test('stellt die Ansicht auf: In der Szene steht sie nicht fest, sonst läge sie doppelt', () => {
    expect(ladeSzene('theke').modelle.map((eintrag) => eintrag.modell)).not.toContain(modell);
  });
});
