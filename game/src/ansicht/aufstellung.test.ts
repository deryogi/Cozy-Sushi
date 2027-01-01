import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import type { Gezogen, Spielstand } from '../schema/index.ts';
import { angetippt, aufstellung } from './aufstellung.ts';
import { amFinger, ausPlatz, LACHSPLATZ, REISPLATZ, STAENDE, uebergang } from './proben.probe.ts';

/** Was außer Schüsseln und Lagertür daliegt (die stehen in `lager.test.ts`). */
const werk = (stand: Spielstand, gezogen: Gezogen | null = null) =>
  aufstellung(stand, inhalte, gezogen).filter(({ name }) => !name.startsWith('platz-') && name !== 'tuer');

/** Kurzform: je Stück Name, Ort und Modelle mit ihrem Versatz. */
const liegt = (stand: Spielstand) =>
  werk(stand).map(({ name, ort, teile }) => [name, ort, teile.map(({ modell, versatz }) => [modell, versatz])]);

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
  test('ohne Durchgang, Fertiges und Geholtes nur Schüsseln und Lagertür', () => {
    expect(liegt(STAENDE.frei())).toEqual([]);
    expect(aufstellung(STAENDE.frei(), inhalte).map(({ name }) => name)).toEqual(['platz-0', 'platz-1', 'platz-2', 'platz-3', 'tuer']);
  });

  test('beim Reisformen nur das Häufchen, das schon so heißt wie der Ballen danach', () => {
    expect(liegt(STAENDE.formen())).toEqual([['reisballen', [0, 0], [['reishaeufchen', [0, 0]]]]]);
  });

  test('beim Auflegen der Ballen in der Fassung seiner Note, der Lachs liegt noch in seiner Schüssel', () => {
    const ballen = (note: string) => ['reisballen', [0, 10], [[`reisballen-${note}`, [0, 0]]]];
    expect(liegt(STAENDE.auflegen())).toEqual([ballen('sauber')]);
    expect(liegt(STAENDE.auflegen(undefined, 'eigenwillig'))).toEqual([ballen('eigenwillig')]);
  });

  test('beim Andrücken das Nigiri, der Fisch so weit versetzt, wie der Spielstand sagt', () => {
    expect(liegt(STAENDE.andruecken([-2, 1]))).toEqual([nigiri([0, 0], [-2, 1])]);
  });

  test('beim Anrichten Teller und Nigiri, am Start oder wo es liegen blieb', () => {
    expect(liegt(STAENDE.anrichten())).toEqual([teller([0, 16]), nigiri([0, -26], [1, 0])]);
    expect(liegt(STAENDE.anrichten([-30, -10]))).toEqual([teller([0, 16]), nigiri([-30, -10], [1, 0])]);
  });

  test('während der Blüten und beim Hereingleiten der Ablage Teller am Ziel, darauf das Nigiri um seinen Versatz daneben', () => {
    for (const stand of [STAENDE.blueten(), STAENDE.ablageHerein(0.3)]) {
      expect(liegt(stand)).toEqual([teller([0, 16]), nigiri([0, 15], [1, 0])]);
    }
  });

  test('wenn es bereit liegt, bleiben Teller und Nigiri, wo angerichtet wurde', () => {
    expect(liegt(STAENDE.bereit([1, -1]))).toEqual([teller([0, 16]), nigiri([1, 15], [1, 0])]);
  });

  test('vom Teller genommen ist es das fertige Modell am Finger, der Teller bleibt', () => {
    const [darunter, genommen] = werk(STAENDE.bereit(), { was: 'fertiges', ort: [20, -5], stuecke: 1, ziel: null });
    expect([darunter!.name, darunter!.ort]).toEqual(['teller', [0, 16]]);
    expect(genommen).toMatchObject({ name: 'am-finger', ort: [20, -5], breite: 14, schwebt: true });
    expect(genommen!.teile.map(({ modell }) => modell)).toEqual(['lachs-nigiri']);
  });

  test('der leere Teller gleitet nach unten aus dem Bild, sein Weg steht im Stand fest', () => {
    const [los] = werk(STAENDE.tellerHinaus(0));
    const [fast] = werk(STAENDE.tellerHinaus(0.2));
    const [weg] = werk(STAENDE.tellerHinaus(0.4));
    expect(werk(STAENDE.tellerHinaus(0))).toHaveLength(1);
    expect([los!.name, los!.ort, los!.fest]).toEqual(['teller', [0, 16], true]);
    expect([fast!.ort[0], weg!.ort[0]]).toEqual([0, 0]);
    expect(fast!.ort[1]).toBeLessThan(16);
    // Unter der Unterkante der Arbeitsfläche, mit seiner ganzen Tiefe.
    expect(weg!.ort[1]).toBeLessThan(-(44 + inhalte.balancing.teller.durchmesser / 2));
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
    const ballen = werk(STAENDE.auflegen())[0]!.teile[0]!;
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
  test('der Gegenstand schwebt, wo das Gezogene ist, egal wo er laut Stand liegt', () => {
    for (const stand of [STAENDE.anrichten(), STAENDE.anrichten([30, -5])]) {
      const [darunter, getragen] = werk(stand, amFinger([7, -3]));
      expect([darunter!.schwebt, getragen!.name, getragen!.ort, getragen!.schwebt]).toEqual([undefined, 'nigiri', [7, -3], true]);
    }
  });

  test('der Lachs aus der Schüssel ist die Scheibe des Rezepts, sie wächst aus dem Inhalt', () => {
    const [ballen, fisch] = werk(STAENDE.auflegen(), ausPlatz(LACHSPLATZ, [7, -3]));
    expect([ballen!.ort, ballen!.schwebt]).toEqual([[0, 10], undefined]);
    expect(fisch).toMatchObject({ name: 'lachsscheibe', ort: [7, -3], schwebt: true });
    expect(fisch!.teile).toEqual([{ id: 'lachsscheibe', modell: 'lachsscheibe', versatz: [0, 0], aus: 'inhalt-0', wachsend: true }]);
  });

  test('der Reis aus der Schüssel ist schon das Häufchen, aus dem das Nigiri wird', () => {
    const [getragen] = werk(STAENDE.frei(), ausPlatz(REISPLATZ, [-20, 5]));
    expect(getragen).toMatchObject({ ort: [-20, 5], schwebt: true });
    const [liegend] = werk(STAENDE.formen());
    expect(getragen!.teile[0]).toMatchObject({ id: liegend!.teile[0]!.id, modell: liegend!.teile[0]!.modell, aus: 'inhalt-1' });
  });

  test('was gerade nicht dran ist, kommt nicht mit: Lachs als Erstes, Reis als Belag, eine leere Schüssel', () => {
    expect(werk(STAENDE.frei(), ausPlatz(LACHSPLATZ, [0, 0]))).toEqual([]);
    expect(werk(STAENDE.frei(), ausPlatz(2, [0, 0]))).toEqual([]);
    expect(werk(STAENDE.auflegen(), ausPlatz(REISPLATZ, [0, 0]))).toEqual(werk(STAENDE.auflegen()));
    expect(werk(STAENDE.formen(), ausPlatz(LACHSPLATZ, [0, 0]))).toEqual(werk(STAENDE.formen()));
  });

  test('ein Finger bei anderen Gesten ändert nichts', () => {
    expect(aufstellung(STAENDE.andruecken(), inhalte, amFinger([9, 9]))).toEqual(aufstellung(STAENDE.andruecken(), inhalte));
  });
});

test('von wo etwas hereinkommt, steht im Rezept', () => {
  const [darunter, getragen] = werk(STAENDE.anrichten());
  expect(darunter!.von).toEqual([75, 16]);
  expect(getragen!.von).toBeUndefined();
});

test('unter einem Tipp gibt der Fisch nach, auch noch nach dem letzten', () => {
  expect(angetippt(STAENDE.andruecken(), inhalte)).toBe('lachsscheibe');
  expect(angetippt(uebergang(STAENDE.anrichten(), 0.1), inhalte)).toBe('lachsscheibe');
  for (const stand of [STAENDE.formen(), STAENDE.auflegen(), STAENDE.bereit(), STAENDE.frei()]) {
    expect(angetippt(stand, inhalte)).toBeNull();
  }
});
