import { Box3, Mesh, MeshBasicMaterial } from 'three';
import { expect, test } from 'vitest';
import { Modell } from '../schema/index.ts';
import { baueModell } from './voxel.ts';

const material = new MeshBasicMaterial();

function flaechen(schichten: string[][]): number {
  const modell = Modell.parse({ id: 'probe', voxel: 1, farben: { a: 'rot', b: 'blau' }, schichten });
  let dreiecke = 0;
  baueModell(modell, () => material).traverse((teil) => {
    if (teil instanceof Mesh) dreiecke += teil.geometry.index.count / 3;
  });
  return dreiecke / 2;
}

test('ein einzelner Voxel hat sechs Flächen', () => {
  expect(flaechen([['a']])).toBe(6);
});

test('zwischen Nachbarn entfallen die verdeckten Flächen, auch bei verschiedenen Farben', () => {
  expect(flaechen([['ab']])).toBe(10);
  expect(flaechen([['a'], ['b']])).toBe(10);
});

test('das Modell steht mittig auf seiner Unterseite und nutzt die Voxelgröße', () => {
  const modell = Modell.parse({ id: 'probe', voxel: 0.5, farben: { a: 'rot' }, schichten: [['aa', 'aa'], ['aa', 'aa']] });
  const rahmen = new Box3().setFromObject(baueModell(modell, () => material));
  expect(rahmen.min.toArray()).toEqual([-0.5, 0, -0.5]);
  expect(rahmen.max.toArray()).toEqual([0.5, 1, 0.5]);
});

test('alle Flächen zeigen nach außen', () => {
  const modell = Modell.parse({ id: 'probe', voxel: 1, farben: { a: 'rot' }, schichten: [['a']] });
  const netz = baueModell(modell, () => material).children[0] as Mesh;
  const orte = netz.geometry.getAttribute('position');
  const normalen = netz.geometry.getAttribute('normal');
  const index = netz.geometry.index!;
  for (let i = 0; i < index.count; i += 3) {
    const [a, b, c] = [0, 1, 2].map((k) => {
      const n = index.getX(i + k);
      return [orte.getX(n), orte.getY(n), orte.getZ(n)] as const;
    });
    const u = [b![0] - a![0], b![1] - a![1], b![2] - a![2]] as const;
    const v = [c![0] - a![0], c![1] - a![1], c![2] - a![2]] as const;
    const kreuz = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const n = index.getX(i);
    expect(kreuz.map((w) => w + 0)).toEqual([normalen.getX(n), normalen.getY(n), normalen.getZ(n)]);
  }
});
