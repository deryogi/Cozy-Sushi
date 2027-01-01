import { describe, expect, test } from 'vitest';
import type { Ort } from '../../schema/index.ts';
import { kreisstueck } from './kreisen.ts';

const fuehrung = { mitte: [0, 0] as Ort, breite: 44, hoehe: 34 };
const gesten = { kreisenToteZone: 3, kreisenHoechstabstand: 15 };
const stueck = (von: Ort, nach: Ort) => kreisstueck(von, nach, fuehrung, gesten);

describe('ein Stück Kreis', () => {
  test('der Winkel hat ein Vorzeichen: links herum dazu, rechts herum ab', () => {
    expect(stueck([22, 0], [0, 17])?.grad).toBeCloseTo(90);
    expect(stueck([0, 17], [22, 0])?.grad).toBeCloseTo(-90);
    // Über die Naht bei 180 Grad hinweg bleibt es der kurze Weg.
    expect(stueck([-22, 1], [-22, -1])?.grad).toBeCloseTo(5.2, 1);
  });

  test('der Abstand wird auf der Geraden durch die Mitte gemessen, gemittelt aus beiden Enden', () => {
    expect(stueck([22, 0], [0, 17])?.abstand).toBeCloseTo(0);
    expect(stueck([26, 0], [28, 0])?.abstand).toBeCloseTo(5);
    expect(stueck([0, 10], [0, 12])?.abstand).toBeCloseTo(6);
    expect(stueck([26, 0], [28, 0])?.strecke).toBeCloseTo(2);
  });

  test('Abstände über 15 %B zählen als 15 %B', () => {
    expect(stueck([45, 0], [47, 0])?.abstand).toBe(15);
  });

  test('näher als 3 %B an der Mitte zählt nichts, genau 3 zählt schon', () => {
    expect(stueck([2.99, 0], [2.99, 4])).toBeNull();
    expect(stueck([2.99, 4], [2.99, 0])).toBeNull();
    expect(stueck([3, 0], [3, 4])?.grad).toBeCloseTo(53.13, 2);
  });

  test('auch quer durch die Mitte zählt nichts, selbst wenn beide Enden weit draußen liegen', () => {
    expect(stueck([10, 0], [-10, 0.01])).toBeNull();
  });

  test('außerhalb der Arbeitsfläche zählt nichts, ihr Rand zählt', () => {
    expect(stueck([50.01, 0], [50, 10])).toBeNull();
    expect(stueck([50, 10], [10, 44.01])).toBeNull();
    expect(stueck([50, 0], [50, 10])).not.toBeNull();
  });

  test('wer sich nicht bewegt, hat kein Stück', () => {
    expect(stueck([22, 0], [22, 0])).toBeNull();
  });
});
