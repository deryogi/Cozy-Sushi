import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { Box3, Color, Mesh, MeshBasicMaterial, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { Modell, Palette, Szene } from '../schema/index.ts';
import { ladeModell, palette } from './daten.ts';
import { baueModell, baueSzene } from './voxel.ts';

const material = new MeshBasicMaterial();
const probePalette = Palette.parse({
  farben: {
    rot: { farbe: '#c04020', rauheit: 0.25, metall: 0, leuchten: 1.5, woelbung: 0.125 },
    blau: { farbe: '#2040c0', rauheit: 0.75, metall: 1, leuchten: 0 },
  },
});

function probe(schichten: string[][], voxel = 1): Modell {
  return Modell.parse({ id: 'probe', voxel, farben: { a: 'rot', b: 'blau', c: 'rot' }, schichten });
}

function dreiecke(schichten: string[][]): number {
  return baueModell(probe(schichten), probePalette, material).geometry.index!.count / 3;
}

type Dreieck = { ecken: [Vector3, Vector3, Vector3]; normale: Vector3; farbe: number[]; eigen: number[] };

/** Liest das Netz so, wie die Grafikkarte es bekommt. Farbe, `eigen` und Normale müssen je Dreieck einheitlich sein. */
function lies(netz: Mesh): Dreieck[] {
  const { geometry } = netz;
  const index = geometry.index!;
  const werte = (name: string, n: number): number[] => {
    const attribut = geometry.getAttribute(name);
    return Array.from({ length: attribut.itemSize }, (_, k) => attribut.getComponent(n, k));
  };
  const ergebnis: Dreieck[] = [];
  for (let i = 0; i < index.count; i += 3) {
    const nummern = [0, 1, 2].map((k) => index.getX(i + k));
    for (const name of ['normal', 'color', 'eigen']) {
      const [erste, ...weitere] = nummern.map((n) => werte(name, n));
      for (const eine of weitere) expect(eine).toEqual(erste);
    }
    ergebnis.push({
      ecken: nummern.map((n) => new Vector3(...werte('position', n))) as Dreieck['ecken'],
      normale: new Vector3(...werte('normal', nummern[0]!)),
      farbe: werte('color', nummern[0]!),
      eigen: werte('eigen', nummern[0]!),
    });
  }
  return ergebnis;
}

/** Steht senkrecht auf dem Dreieck, zu der Seite, von der es sichtbar ist. Die Länge ist die doppelte Fläche. */
function kreuz([a, b, c]: Dreieck['ecken']): Vector3 {
  return b.clone().sub(a).cross(c.clone().sub(a));
}

/** Was in `color` und `eigen` stehen muss, in der Genauigkeit der Eckpunkte. */
function oberflaeche(quelle: Palette, farbname: string): string {
  const { farbe, rauheit, metall, leuchten, woelbung } = quelle.farben[farbname]!;
  return new Float32Array([...new Color(farbe).toArray(), rauheit, metall, leuchten, woelbung]).join(' ');
}

describe('Verschmelzen', () => {
  test('ein einfarbiger Quader hat zwölf Dreiecke, egal wie groß er ist', () => {
    expect(dreiecke([['a']])).toBe(12);
    expect(dreiecke([['aaaa', 'aaaa', 'aaaa'], ['aaaa', 'aaaa', 'aaaa']])).toBe(12);
  });

  test('über eine Farbgrenze wird nicht verschmolzen, und dazwischen entsteht keine Fläche', () => {
    expect(dreiecke([['ab']])).toBe(20);
    expect(dreiecke([['a'], ['b']])).toBe(20);
    expect(dreiecke([['aabb', 'aabb']])).toBe(20);
  });

  test('zwei Zeichen derselben Palettenfarbe gelten als eine Farbe', () => {
    expect(dreiecke([['ac']])).toBe(12);
  });

  test('ein Winkel wird in Rechtecke zerlegt, ohne die Lücke zu füllen', () => {
    // Oben und unten je zwei Rechtecke, dazu sechs Seitenflächen.
    expect(dreiecke([['aa', 'a.']])).toBe(20);
  });

  test('getrennte Flächen bleiben getrennt', () => {
    expect(dreiecke([['a.a']])).toBe(24);
  });

  test('ein vollständig eingeschlossener Voxel erzeugt keine Flächen', () => {
    const voll = ['aaa', 'aaa', 'aaa'];
    expect(dreiecke([voll, ['aaa', 'aba', 'aaa'], voll])).toBe(12);
  });
});

test('ein Modell ist genau ein Netz mit dem übergebenen Material und wirft und empfängt Schatten', () => {
  const netz = baueModell(probe([['ab']]), probePalette, material);
  expect(netz).toBeInstanceOf(Mesh);
  expect(netz.children).toEqual([]);
  expect(netz.material).toBe(material);
  expect([netz.castShadow, netz.receiveShadow]).toEqual([true, true]);
});

test('das Modell steht mittig auf seiner Unterseite und nutzt die Voxelgröße', () => {
  const rahmen = new Box3().setFromObject(baueModell(probe([['aaaa', 'aaaa'], ['aaaa', 'aaaa']], 0.5), probePalette, material));
  expect(rahmen.min.toArray()).toEqual([-1, 0, -0.5]);
  expect(rahmen.max.toArray()).toEqual([1, 1, 0.5]);
});

test('eine Farbe, die in der Palette fehlt, wird beim Namen genannt', () => {
  expect(() => baueModell(probe([['a']]), { farben: {} }, material)).toThrow('"rot"');
});

test('eine Szene hat je Eintrag ein Netz, alle mit demselben Material', () => {
  const szene = Szene.parse({
    id: 'probe',
    hintergrund: 'rot',
    kamera: { ort: [0, 0, 10], ziel: [0, 0, 0], bildwinkel: 30 },
    modelle: [
      { modell: 'probe', ort: [1, 2, 3], drehung: 90, groesse: 2 },
      { modell: 'probe', ort: [0, 0, 0] },
    ],
    spiegelflaechen: [],
  });
  const netze: Mesh[] = [];
  const gruppe = baueSzene(szene, () => probe([['ab']]), probePalette, material);
  gruppe.traverse((teil) => {
    if (teil instanceof Mesh) netze.push(teil);
  });
  expect(netze.map((netz) => netz.material)).toEqual([material, material]);
  expect(netze[0]!.position.toArray()).toEqual([1, 2, 3]);
  expect(netze[0]!.rotation.y).toBeCloseTo(Math.PI / 2);
  expect(netze[0]!.scale.toArray()).toEqual([2, 2, 2]);
});

const modelle = readdirSync(join(import.meta.dirname, '../../assets/modelle')).map((datei) => datei.replace('.json', ''));

describe.each(modelle)('Modell %s', (id) => {
  const modell = ladeModell(id);
  const netz = lies(baueModell(modell, palette, material));

  test('zeigt genau die offenen Voxelseiten des Bauplans, jede einmal, am richtigen Ort und in der richtigen Farbe', () => {
    const { schichten, voxel } = modell;
    const zeichenBei = (x: number, y: number, z: number): string => schichten[y]?.[z]?.[x] ?? '.';
    const soll: string[] = [];
    schichten.forEach((schicht, y) =>
      schicht.forEach((zeile, z) =>
        [...zeile].forEach((zeichen, x) => {
          if (zeichen === '.') return;
          for (const [rx, ry, rz] of [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]] as const) {
            if (zeichenBei(x + rx, y + ry, z + rz) !== '.') continue;
            soll.push(`${[x, y, z]} | ${[rx, ry, rz]} | ${oberflaeche(palette, modell.farben[zeichen]!)}`);
          }
        }),
      ),
    );

    // Je zwei Dreiecke bilden ein Rechteck. Es wird in die Voxelseiten zerlegt, die es bedeckt.
    const mitte = new Vector3(schichten[0]![0]!.length / 2, 0, schichten[0]!.length / 2);
    const ist: string[] = [];
    for (let i = 0; i < netz.length; i += 2) {
      const { normale, farbe, eigen } = netz[i]!;
      const ecken = [...netz[i]!.ecken, ...netz[i + 1]!.ecken].map((ecke) => ecke.clone().divideScalar(voxel).add(mitte).round());
      const { min, max } = new Box3().setFromPoints(ecken);
      const seiten: Vector3[] = [];
      for (let x = min.x; x < Math.max(max.x, min.x + 1); x++)
        for (let y = min.y; y < Math.max(max.y, min.y + 1); y++)
          for (let z = min.z; z < Math.max(max.z, min.z + 1); z++) seiten.push(new Vector3(x, y, z));
      expect((kreuz(netz[i]!.ecken).length() + kreuz(netz[i + 1]!.ecken).length()) / 2 / voxel ** 2).toBeCloseTo(seiten.length, 2);
      // Eine Seite, die nach rechts, oben oder vorn zeigt, gehört zum Voxel davor.
      const versatz = normale.clone().max(new Vector3());
      for (const seite of seiten) ist.push(`${seite.sub(versatz).toArray()} | ${normale.toArray()} | ${[...farbe, ...eigen].join(' ')}`);
    }
    expect(ist.sort()).toEqual(soll.sort());
  });

  test('alle Flächen zeigen nach außen', () => {
    for (const { ecken, normale } of netz) expect(kreuz(ecken).normalize().distanceTo(normale)).toBeLessThan(1e-4);
  });
});
