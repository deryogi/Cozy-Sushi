/**
 * Der warme Schein um eine passende Schüssel (Design 2.9). Die Schüssel selbst behält ihre Farben: Heller gemacht
 * sieht Porzellan grau aus, als wäre es gerade nicht zu haben.
 */
import { AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshBasicMaterial } from 'three';
import type { Hinweis } from '../grafik/index.ts';
import { palette } from '../engine/index.ts';

/** Radien als Vielfache des Schüsselradius, mit ihrer Deckung: am Rand am hellsten, nach außen verlaufend. */
const VERLAUF = [
  { radius: 0.96, deckung: 0 },
  { radius: 1.08, deckung: 0.65 },
  { radius: 1.4, deckung: 0 },
];
const ECKEN = 40;

/** So eckig ist der Ring um einen quadratischen Platz: 2 wäre rund, je größer, desto eckiger. */
const ECKIGKEIT = 6;

/** Ein flacher Ring in der Ebene y = 0 um eine Schüssel mit diesem Durchmesser in %B, `eckig` um ein Quadrat. */
export function erzeugeSchein(durchmesser: number, eckig = false): Hinweis {
  const potenz = eckig ? ECKIGKEIT : 2;
  const farbe = new Color(palette.farben['laterne']!.farbe).toArray();
  const orte: number[] = [];
  const farben: number[] = [];
  const index: number[] = [];
  for (const { radius, deckung } of VERLAUF) {
    for (let i = 0; i < ECKEN; i++) {
      // Gegen den Uhrzeigersinn von oben gesehen, damit die Flächen nach oben zeigen.
      const winkel = (-2 * Math.PI * i) / ECKEN;
      const [x, z] = [Math.cos(winkel), Math.sin(winkel)];
      const weit = (radius * durchmesser) / 2 / (Math.abs(x) ** potenz + Math.abs(z) ** potenz) ** (1 / potenz);
      orte.push(x * weit, 0, z * weit);
      farben.push(...farbe, deckung);
    }
  }
  for (let ring = 0; ring + 1 < VERLAUF.length; ring++) {
    for (let i = 0; i < ECKEN; i++) {
      const [innen, weiter] = [ring * ECKEN + i, ring * ECKEN + ((i + 1) % ECKEN)];
      index.push(innen, innen + ECKEN, weiter + ECKEN, innen, weiter + ECKEN, weiter);
    }
  }
  const geometrie = new BufferGeometry();
  geometrie.setAttribute('position', new Float32BufferAttribute(orte, 3));
  geometrie.setAttribute('color', new Float32BufferAttribute(farben, 4));
  geometrie.setIndex(index);
  const material = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending });
  const netz = new Mesh(geometrie, material);
  netz.name = 'schein';
  netz.renderOrder = 10;
  return netz;
}
