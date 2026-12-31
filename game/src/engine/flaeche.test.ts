import { expect, test } from 'vitest';
import { zuBildschirm, zuFlaeche } from './flaeche.ts';

const handy = { breite: 400, hoehe: 800 };

test('die Unterkante der Arbeitsfläche liegt 8 %H über dem unteren Bildschirmrand', () => {
  const [x, y] = zuBildschirm([0, -44], handy);
  expect(x).toBeCloseTo(200);
  expect(y).toBeCloseTo(800 - 64);
});

test('der rechte Bildschirmrand liegt bei x = 50 und oben ist positiv', () => {
  const [x, y] = zuFlaeche(400, 0, handy);
  expect(x).toBeCloseTo(50);
  expect(y).toBeGreaterThan(44);
});

test('Hin- und Rückweg ergeben denselben Punkt', () => {
  const [px, py] = zuBildschirm([12, -26], handy);
  const [x, y] = zuFlaeche(px, py, handy);
  expect(x).toBeCloseTo(12);
  expect(y).toBeCloseTo(-26);
});
