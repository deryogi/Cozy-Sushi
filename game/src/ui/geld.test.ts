import { expect, test } from 'vitest';
import type { Ereignis } from '../schema/index.ts';
import { geldZaehler, ZAEHLEN } from './geld.ts';

const WARTEN = 0.6;
const kassiert = (preis: number, trinkgeld: number): Ereignis[] => [{ art: 'abkassiert', platz: 0, preis, trinkgeld }];

test('ohne Ereignis steht gleich die richtige Zahl da, am Anfang 0', () => {
  expect(geldZaehler(WARTEN)(0, [], 0)).toBe(0);
  expect(geldZaehler(WARTEN)(12345, [], 1 / 60)).toBe(12345);
});

test('die alte Zahl bleibt stehen, solange die Pfötchen fliegen, und zählt dann hoch', () => {
  const zaehle = geldZaehler(WARTEN);
  zaehle(100, [], 0.1);
  expect(zaehle(175, kassiert(60, 15), 5)).toBe(100);
  expect(zaehle(175, [], WARTEN)).toBe(100);
  const mitte = zaehle(175, [], ZAEHLEN / 2);
  expect(mitte).toBeGreaterThan(100);
  expect(mitte).toBeLessThan(175);
  expect(zaehle(175, [], ZAEHLEN / 2)).toBe(175);
  expect(zaehle(175, [], 0)).toBe(175);
});

test('kommt das Ereignis mit dem ersten Bild, beginnt sie beim Stand davor', () => {
  expect(geldZaehler(WARTEN)(75, kassiert(60, 15), 0.1)).toBe(0);
});

test('ein zweites Abkassieren beim Warten: keine neue Pause, dann bis zur ganzen Summe', () => {
  const zaehle = geldZaehler(WARTEN);
  zaehle(0, [], 0);
  zaehle(50, kassiert(40, 10), 0);
  expect(zaehle(100, kassiert(40, 10), 0.3)).toBe(0);
  expect(zaehle(100, [], 0.3)).toBe(0);
  expect(zaehle(100, [], ZAEHLEN)).toBe(100);
});

test('ein zweites Abkassieren beim Zählen: ohne Sprung und ohne Halt weiter', () => {
  const zaehle = geldZaehler(WARTEN);
  zaehle(0, [], 0);
  zaehle(100, kassiert(80, 20), 0);
  const vorher = zaehle(100, [], WARTEN + ZAEHLEN / 2);
  expect(zaehle(200, kassiert(80, 20), 0)).toBe(vorher);
  expect(zaehle(200, [], 0.1)).toBeGreaterThan(vorher);
  expect(zaehle(200, [], ZAEHLEN)).toBe(200);
});
