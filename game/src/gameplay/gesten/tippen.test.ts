import { describe, expect, test } from 'vitest';
import type { Ort } from '../../schema/index.ts';
import { getippt } from './tippen.ts';

// Eigene Markierungen statt der Spieldaten: Die Geste braucht weder Rezept noch Teller noch Note.
const zwei: Ort[] = [[-10, 0], [10, 0]];

describe('Tippen als Baustein', () => {
  test('ein Tipp gehört zur nächsten Markierung, bis einschließlich zum Radius', () => {
    expect(getippt([12, 0], zwei, [null, null], 12)).toEqual({ nummer: 1, abstand: 2, offen: true });
    expect(getippt([22, 0], zwei, [null, null], 12)).toEqual({ nummer: 1, abstand: 12, offen: true });
    expect(getippt([22.01, 0], zwei, [null, null], 12)).toBeNull();
    expect(getippt([0, 20], zwei, [null, null], 12)).toBeNull();
  });

  test('genau dazwischen gilt die offene, sind beide offen, die linke', () => {
    expect(getippt([0, 0], zwei, [null, null], 12)).toMatchObject({ nummer: 0, offen: true });
    expect(getippt([0, 0], zwei, [3, null], 12)).toMatchObject({ nummer: 1, offen: true });
    expect(getippt([0, 0], zwei, [null, 3], 12)).toMatchObject({ nummer: 0, offen: true });
    // Die linke bleibt die linke, auch wenn sie hinten in der Liste steht.
    expect(getippt([0, 0], [[10, 0], [-10, 0]], [null, null], 12)).toMatchObject({ nummer: 1 });
  });

  test('eine gedrückte Markierung, die näher liegt, geht der offenen vor', () => {
    expect(getippt([-1, 0], zwei, [3, null], 12)).toEqual({ nummer: 0, abstand: 9, offen: false });
  });
});
