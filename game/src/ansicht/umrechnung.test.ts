import { describe, expect, test } from 'vitest';
import { zuFlaeche } from '../engine/index.ts';
import type { Ort } from '../schema/index.ts';
import { aufDemBild, kameraFuer, kameraNachB075 } from './proben.probe.ts';
import { inDieWelt, streckung } from './umrechnung.ts';

const FORMATE = [
  [390, 844],
  [360, 640],
  [412, 915],
  [430, 932],
  [844, 390],
] as const;
/** Mitte, Ränder und Ecken der Arbeitsfläche, dazu Orte aus dem Design. */
const ORTE: Ort[] = [
  [0, 0],
  [-50, 0],
  [50, 0],
  [0, 44],
  [0, -44],
  [-50, 44],
  [50, 44],
  [-50, -44],
  [50, -44],
  [0, 16],
  [30, -12],
  [-14, -14],
];
const HOEHEN = [0, 3, 10, 14, 19];

describe('Orte über den Sehstrahl', () => {
  test.each(FORMATE)('bei %i × %i erscheint jeder Ort auf jeder Arbeitshöhe dort, wo die Regeln ihn erwarten', (breite, hoehe) => {
    const kamera = kameraFuer(breite, hoehe);
    for (const ort of ORTE) {
      for (const h of HOEHEN) {
        const welt = inDieWelt(kamera, ort, h);
        expect(welt.y, `Höhe bei ${ort}`).toBeCloseTo(h, 6);
        // Zurück über die Kamera und die Umrechnung der engine, nicht über die Formel des Hinwegs.
        const [x, y] = aufDemBild(welt, kamera);
        expect(Math.abs(x - ort[0]), `x von ${ort} auf ${h}`).toBeLessThan(0.5);
        expect(Math.abs(y - ort[1]), `y von ${ort} auf ${h}`).toBeLessThan(0.5);
      }
    }
  });

  // B-075 versetzt den Bildausschnitt, M5 rückt heran. Beides steckt in der Kamera und braucht keine Sonderregel.
  test.each(FORMATE)('bei %i × %i auch mit versetztem und herangerücktem Bildausschnitt', (breite, hoehe) => {
    const kamera = kameraNachB075(breite, hoehe);
    kamera.zoom = 1.2;
    kamera.updateProjectionMatrix();
    for (const ort of ORTE) {
      const [x, y] = aufDemBild(inDieWelt(kamera, ort, 10), kamera);
      expect(x).toBeCloseTo(ort[0], 4);
      expect(y).toBeCloseTo(ort[1], 4);
    }
  });

  // Die Kontrolltabelle aus der Architektur, „Vom Bildschirm in die Welt". Sie gilt mit der Kamera aus B-075.
  test.each([
    [44, -55.5, -52.4, -44.0, 54.2],
    [20, -24.1, -21.4, -13.9, 51.8],
    [15, -17.9, -15.3, -8.0, 51.4],
    [0, 0, 2.4, 9.1, 50],
    [-15, 17.0, 19.2, 25.4, 48.7],
    [-20, 22.5, 24.6, 30.6, 48.3],
    [-44, 47.5, 49.4, 54.6, 46.4],
  ])('y = %f %B liegt auf Lack, Brett und Block bei z = %f, %f, %f, der Rand bei x = %f', (y, lack, brett, block, x) => {
    const kamera = kameraNachB075();
    for (const [h, z] of [
      [0, lack],
      [4, brett],
      [15, block],
    ]) {
      expect(Math.abs(inDieWelt(kamera, [0, y], h!).z - z!)).toBeLessThan(0.1);
    }
    expect(Math.abs(inDieWelt(kamera, [50, y], 0).x - x)).toBeLessThan(0.1);
  });

  test('stimmt nach einer neuen Bildgröße, auch bevor wieder gezeichnet wurde', () => {
    const kamera = kameraFuer(390, 844);
    inDieWelt(kamera, [20, -30], 0);
    kamera.aspect = 360 / 640;
    kamera.updateProjectionMatrix();
    const welt = inDieWelt(kamera, [20, -30], 0);
    const v = welt.clone().project(kamera);
    const [x, y] = zuFlaeche(((v.x + 1) / 2) * 360, ((1 - v.y) / 2) * 640, { breite: 360, hoehe: 640 });
    expect(x).toBeCloseTo(20, 4);
    expect(y).toBeCloseTo(-30, 4);
  });
});

test('nimmt die Kamera, wie sie jetzt steht, auch wenn seitdem nicht gezeichnet wurde', () => {
  const kamera = kameraFuer();
  const vorher = inDieWelt(kamera, [0, 0], 0);
  kamera.position.x += 50;
  expect(inDieWelt(kamera, [0, 0], 0).x).toBeCloseTo(vorher.x + 50, 6);
});

describe('Streckung', () => {
  test('ist in der Breite (348 − h) / 348, in der Tiefe das 1,163-Fache davon, in der Höhe 1', () => {
    const kamera = kameraFuer();
    for (const h of [0, 3, 14]) {
      const [x, y, z] = streckung(kamera, h);
      expect(x).toBeCloseTo((348 - h) / 348, 6);
      expect(y).toBe(1);
      expect(z / x).toBeCloseTo(1.163, 3);
    }
  });
});
