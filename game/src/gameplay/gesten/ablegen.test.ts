import { describe, expect, test } from 'vitest';
import { begrenzeAufArbeitsflaeche } from '../geometrie.ts';
import { greift, losgelassen, schwebeOrt } from './ablegen.ts';

// Eigene Werte statt der Spieldaten: Die Geste braucht weder Rezept noch Teller noch Note.
const gesten = { ablegenSchwebehoehe: 10, ablegenMindestweg: 5 };

describe('Ablegen als Baustein', () => {
  test('greift bis einschließlich zum Radius', () => {
    expect(greift([14, 0], [0, 0], 14)).toBe(true);
    expect(greift([14.01, 0], [0, 0], 14)).toBe(false);
    expect(greift([3, 4], [0, 0], 5)).toBe(true);
  });

  test('das Gezogene schwebt mit seiner Mitte über dem Finger', () => {
    expect(schwebeOrt([7, -20], 10)).toEqual([7, -10]);
  });

  test('kürzer als der Mindestweg ist nichts geschehen, genau der Mindestweg zählt', () => {
    expect(losgelassen([0, 0], [4.999, 0], gesten)).toBeNull();
    expect(losgelassen([0, 0], [5, 0], gesten)).toEqual([5, 10]);
    expect(losgelassen([0, -17], [3, -13], gesten)).toEqual([3, -3]);
    expect(losgelassen([0, 0], [0, -5], gesten)).toEqual([0, 5]);
  });

  test('außerhalb Losgelassenes gleitet an den nächsten Rand', () => {
    expect(begrenzeAufArbeitsflaeche([60, 10])).toEqual([50, 10]);
    expect(begrenzeAufArbeitsflaeche([-51, -99])).toEqual([-50, -44]);
    expect(begrenzeAufArbeitsflaeche([50, 44])).toEqual([50, 44]);
    expect(begrenzeAufArbeitsflaeche([1, 45])).toEqual([1, 44]);
  });
});
