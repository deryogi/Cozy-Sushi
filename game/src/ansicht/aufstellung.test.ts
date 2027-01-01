import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import type { Spielstand } from '../schema/index.ts';
import { aufstellung } from './aufstellung.ts';
import { STAENDE } from './proben.probe.ts';

/** Kurzform: je Stück Name, Ort und Modelle mit ihrem Versatz. */
const liegt = (stand: Spielstand) =>
  aufstellung(stand, inhalte).map(({ name, ort, teile }) => [name, ort, teile.map(({ modell, versatz }) => [modell, versatz])]);

const scheibe = (ort: number[]) => ['lachsscheibe', ort, [['lachsscheibe', [0, 0]]]];
const teller = (ort: number[]) => ['teller', ort, [['teller', [0, 0]]]];
const nigiri = (ort: number[], fisch: number[], note = 'sauber') => [
  'nigiri',
  ort,
  [
    [`reisballen-${note}`, [0, 0]],
    ['lachsscheibe', fisch],
  ],
];

describe('was laut Spielstand auf der Arbeitsfläche liegt', () => {
  test('ohne Durchgang und Fertiges nichts', () => {
    expect(liegt(STAENDE.frei())).toEqual([]);
  });

  test('beim Reisformen die wartende Scheibe und das Häufchen, das schon so heißt wie der Ballen danach', () => {
    expect(liegt(STAENDE.formen())).toEqual([scheibe([0, -30]), ['reisballen', [0, 0], [['reishaeufchen', [0, 0]]]]]);
  });

  test('beim Auflegen der Ballen in der Fassung seiner Note und die Scheibe am Start oder dort, wo sie liegen blieb', () => {
    const ballen = (note: string) => ['reisballen', [0, 10], [[`reisballen-${note}`, [0, 0]]]];
    expect(liegt(STAENDE.auflegen())).toEqual([ballen('sauber'), scheibe([0, -30])]);
    expect(liegt(STAENDE.auflegen([35, -5], 'eigenwillig'))).toEqual([ballen('eigenwillig'), scheibe([35, -5])]);
  });

  test('beim Andrücken das Nigiri, der Fisch so weit versetzt, wie der Spielstand sagt', () => {
    expect(liegt(STAENDE.andruecken([-2, 1]))).toEqual([nigiri([0, 0], [-2, 1])]);
  });

  test('beim Anrichten Teller und Nigiri, am Start oder wo es liegen blieb', () => {
    expect(liegt(STAENDE.anrichten())).toEqual([teller([0, 16]), nigiri([0, -26], [1, 0])]);
    expect(liegt(STAENDE.anrichten([-30, -10]))).toEqual([teller([0, 16]), nigiri([-30, -10], [1, 0])]);
  });

  test('während der Blüten und vor dem Gleiten Teller am Ziel, darauf das Nigiri um seinen Versatz daneben', () => {
    for (const stand of [STAENDE.blueten(), STAENDE.zumRuheplatz()]) {
      expect(liegt(stand)).toEqual([teller([0, 16]), nigiri([0, 15], [1, 0])]);
    }
  });

  test('wenn es bereit liegt, Teller und Nigiri am Ruheplatz', () => {
    expect(liegt(STAENDE.bereit([1, -1]))).toEqual([teller([-14, -14]), nigiri([-13, -15], [1, 0])]);
  });

  test('beim Hinausgleiten nur noch der leere Teller', () => {
    expect(liegt(STAENDE.tellerHinaus())).toEqual([teller([-14, -14])]);
  });
});
