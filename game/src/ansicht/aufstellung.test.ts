import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import type { Gezogen, Spielstand } from '../schema/index.ts';
import { angetippt, aufstellung } from './aufstellung.ts';
import { ausPlatz, inDenMuell, LACHSPLATZ, REISPLATZ, STAENDE } from './proben.probe.ts';

/** Was außer Schüsseln und Lagertür daliegt (die stehen in `lager.test.ts`). */
const werk = (stand: Spielstand, gezogen: Gezogen | null = null) =>
  aufstellung(stand, inhalte, gezogen).filter(({ name }) => !name.startsWith('platz-') && name !== 'tuer');

/** Kurzform: je Stück Name, Ort und Modelle mit ihrem Versatz. */
const liegt = (stand: Spielstand) =>
  werk(stand).map(({ name, ort, teile }) => [name, ort, teile.map(({ modell, versatz }) => [modell, versatz])]);

const nigiri = (name: string, ort: number[], fisch: number[], note = 'sauber') => [
  name,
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
    expect(liegt(STAENDE.andruecken([-2, 1]))).toEqual([nigiri('nigiri', [0, 10], [-2, 1])]);
  });

  test('fertig bleibt es vor dem Chef liegen, wie es gemacht wurde, und ohne Unterlage', () => {
    expect(liegt(STAENDE.bereit([1, -1]))).toEqual([nigiri('fertiges', [0, 10], [1, -1])]);
    expect(werk(STAENDE.bereit())[0]!.auf).toBeNull();
    // Jedes Teil heißt, wie es am Finger heißen wird: So gleitet es von dort weiter.
    expect(werk(STAENDE.bereit())[0]!.teile.map(({ aus }) => aus)).toEqual(['am-finger', 'am-finger']);
  });

  test('vom Lack genommen ist es das fertige Modell am Finger', () => {
    const [genommen, ...mehr] = werk(STAENDE.bereit(), { was: 'fertiges', ort: [20, -5], stuecke: 1, ziel: null });
    expect(mehr).toEqual([]);
    expect(genommen).toMatchObject({ name: 'am-finger', ort: [20, -5], breite: 14, schwebt: true });
    expect(genommen!.teile.map(({ modell }) => modell)).toEqual(['lachs-nigiri']);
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

  test('im Handgriff kommt nur mit, was dran ist', () => {
    expect(werk(STAENDE.auflegen(), ausPlatz(REISPLATZ, [0, 0]))).toEqual(werk(STAENDE.auflegen()));
    expect(werk(STAENDE.formen(), ausPlatz(LACHSPLATZ, [0, 0]))).toEqual(werk(STAENDE.formen()));
  });

  test('zwischen zwei Durchgängen lässt sich jede Zutat greifen, denn jede könnte in den Müll sollen', () => {
    expect(werk(STAENDE.frei(), ausPlatz(LACHSPLATZ, [7, -3]))).toMatchObject([{ ort: [7, -3], schwebt: true, teile: [{ aus: 'inhalt-0' }] }]);
    const [, lachs] = werk(STAENDE.bereit(), ausPlatz(LACHSPLATZ, [7, -3]));
    expect(lachs).toMatchObject({ ort: [7, -3], schwebt: true });
    expect(werk(STAENDE.frei(), ausPlatz(2, [0, 0]))).toEqual([]);
  });

  test('über dem Müll hängt der ganze Inhalt der Schüssel am Finger', () => {
    const [inhalt, ...mehr] = werk(STAENDE.frei(), inDenMuell(ausPlatz(LACHSPLATZ, [-6, -40]) as Extract<Gezogen, { was: 'zutat' }>));
    expect(mehr).toEqual([]);
    expect(inhalt).toMatchObject({ name: 'am-finger', ort: [-6, -40], hoechstens: 14, schwebt: true });
    expect(inhalt!.teile).toMatchObject([{ id: 'inhalt-0' }]);
    // Auch was im Handgriff nicht dran ist.
    expect(werk(STAENDE.formen(), inDenMuell(ausPlatz(LACHSPLATZ, [-6, -40]) as Extract<Gezogen, { was: 'zutat' }>)).at(-1)!.name).toBe('am-finger');
  });

  test('beim Angefangenen hängt alles daran, auch über dem Müll', () => {
    const gezogen: Extract<Gezogen, { was: 'angefangenes' }> = { was: 'angefangenes', ort: [-20, 0], ziel: null };
    for (const ziel of [gezogen, inDenMuell(gezogen)]) {
      expect(werk(STAENDE.andruecken(), ziel).map(({ name, haengt, fest }) => [name, haengt, fest])).toEqual([['nigiri', true, false]]);
    }
    expect(werk(STAENDE.andruecken())[0]!.haengt).toBeUndefined();
  });
});

test('unter einem Tipp gibt der Fisch nach, auch noch nach dem letzten', () => {
  expect(angetippt(STAENDE.andruecken(), inhalte)).toBe('lachsscheibe');
  expect(angetippt(STAENDE.bereit(), inhalte)).toBe('lachsscheibe');
  for (const stand of [STAENDE.formen(), STAENDE.auflegen(), STAENDE.frei()]) {
    expect(angetippt(stand, inhalte)).toBeNull();
  }
});
