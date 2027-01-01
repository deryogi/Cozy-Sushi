import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import type { Ort, Spielstand } from '../schema/index.ts';
import { angetippt, aufstellung } from './aufstellung.ts';
import { STAENDE, uebergang } from './proben.probe.ts';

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

describe('Reis formen: die Stufe und die Drehung kommen aus dem Stand', () => {
  const reis = (stand: Spielstand, vorhanden?: (modell: string) => boolean) =>
    aufstellung(stand, inhalte, null, vorhanden).at(-1)!.teile[0]!;

  test.each([
    [undefined, 'reishaeufchen'],
    [0, 'reishaeufchen'],
    [239.9, 'reishaeufchen'],
    [240, 'reis-halb-geformt'],
    [479.9, 'reis-halb-geformt'],
    [480, 'reis-fast-fertig'],
    [719.9, 'reis-fast-fertig'],
  ])('nach %s Grad liegt %s da', (winkel, modell) => {
    expect(reis(STAENDE.formen(winkel)).modell).toBe(modell);
  });

  test('gedreht ist er so weit wie im Stand, auch rechts herum, und er heißt schon wie der Ballen', () => {
    expect(reis(STAENDE.formen())).toMatchObject({ id: 'reisballen', drehung: 0 });
    expect(reis(STAENDE.formen(500, -140))).toMatchObject({ id: 'reisballen', drehung: -140 });
    const ballen = aufstellung(STAENDE.auflegen(), inhalte)[0]!.teile[0]!;
    expect(ballen).toMatchObject({ id: 'reisballen', modell: 'reisballen-sauber' });
    expect(ballen.drehung).toBeUndefined();
  });

  test('fehlt eine spätere Stufe, bleibt die vorige stehen', () => {
    const ohne = (...fehlt: string[]) => (modell: string) => !fehlt.includes(modell);
    expect(reis(STAENDE.formen(500), ohne('reis-fast-fertig')).modell).toBe('reis-halb-geformt');
    expect(reis(STAENDE.formen(700), ohne('reis-fast-fertig', 'reis-halb-geformt')).modell).toBe('reishaeufchen');
    expect(reis(STAENDE.formen(300), ohne('reishaeufchen', 'reis-halb-geformt')).modell).toBe('reishaeufchen');
  });
});

describe('am Finger', () => {
  const amFinger = (ort: Ort) => ({ was: 'gegenstand', ort }) as const;

  test('der Gegenstand schwebt, wo das Gezogene ist, egal wo er laut Stand liegt', () => {
    for (const stand of [STAENDE.auflegen(), STAENDE.auflegen([30, -5])]) {
      const [ballen, fisch] = aufstellung(stand, inhalte, amFinger([7, -3]));
      expect([ballen!.ort, ballen!.schwebt]).toEqual([[0, 10], undefined]);
      expect([fisch!.name, fisch!.ort, fisch!.schwebt]).toEqual(['lachsscheibe', [7, -3], true]);
    }
    const [teller, nigiri] = aufstellung(STAENDE.anrichten(), inhalte, amFinger([7, -3]));
    expect([teller!.schwebt, nigiri!.name, nigiri!.ort, nigiri!.schwebt]).toEqual([undefined, 'nigiri', [7, -3], true]);
  });

  test('Gezogenes vom Teller und ein Finger bei anderen Gesten ändern nichts', () => {
    const fertiges = { was: 'fertiges', ort: [9, 9] as Ort, ziel: null } as const;
    expect(aufstellung(STAENDE.bereit(), inhalte, fertiges)).toEqual(aufstellung(STAENDE.bereit(), inhalte));
    expect(aufstellung(STAENDE.andruecken(), inhalte, amFinger([9, 9]))).toEqual(aufstellung(STAENDE.andruecken(), inhalte));
  });
});

test('von wo etwas hereinkommt, steht im Rezept', () => {
  const [scheibe, reis] = aufstellung(STAENDE.formen(), inhalte);
  expect(scheibe!.von).toEqual([70, -30]);
  expect(reis!.von).toBeUndefined();
});

test('unter einem Tipp gibt der Fisch nach, auch noch nach dem letzten', () => {
  expect(angetippt(STAENDE.andruecken(), inhalte)).toBe('lachsscheibe');
  expect(angetippt(uebergang(STAENDE.anrichten(), 0.1), inhalte)).toBe('lachsscheibe');
  for (const stand of [STAENDE.formen(), STAENDE.auflegen(), STAENDE.bereit(), STAENDE.frei()]) {
    expect(angetippt(stand, inhalte)).toBeNull();
  }
});
