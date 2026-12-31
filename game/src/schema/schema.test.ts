import { expect, test } from 'vitest';
import { Balancing, Handgriff, Palette, Szene } from './index.ts';

const { gaeste, gesten } = Balancing.shape;

const kreisen = { id: 'reis-formen', geste: 'kreisen', aufbau: [], mitte: [0, 0], breite: 44, hoehe: 34, runden: 2 };

const gestenwerte = {
  ablegenGreifradius: 14,
  ablegenSchwebehoehe: 10,
  ablegenZielradius: 20,
  linieGreifabstand: 15,
  kreisenHoechstabstand: 15,
  kreisenToteZone: 3,
  tippenRadius: 12,
  ausstreichenFingerradius: 8,
  ausstreichenRand: 3,
  servierenWeg: 12,
};

const gaestewerte = {
  arten: ['gast-katze'],
  ersterNachbarNach: 1,
  neuerGastNach: 3,
  reaktion: 1.5,
  essen: 6,
  gehen: 1,
};

function hocker(anzahl: number) {
  return Array.from({ length: anzahl }, (_, i) => ({ karte: [i * 10, -10] }));
}

const szene = {
  id: 'probe',
  hintergrund: 'nacht',
  kamera: { ort: [0, 10, 10], ziel: [0, 0, 0], bildwinkel: 30 },
  modelle: [],
  spiegelflaechen: [],
};

test('Kreisen kommt ohne Abschnitte aus und kennt das Feld nicht mehr', () => {
  expect(Handgriff.safeParse(kreisen).success).toBe(true);
  expect(Handgriff.safeParse({ ...kreisen, abschnitte: 16 }).success).toBe(false);
});

test('Kreisen braucht Höchstabstand und tote Zone, der alte Name gilt nicht mehr', () => {
  const { kreisenHoechstabstand, kreisenToteZone, ...rest } = gestenwerte;
  expect(gesten.safeParse(gestenwerte).success).toBe(true);
  expect(gesten.safeParse({ ...rest, kreisenHoechstabstand }).success).toBe(false);
  expect(gesten.safeParse({ ...rest, kreisenToteZone }).success).toBe(false);
  expect(gesten.safeParse({ ...gestenwerte, kreisenGreifabstand: 15 }).success).toBe(false);
});

test('die Zahl der Hocker ist frei, mindestens einer muss da sein', () => {
  for (const anzahl of [1, 2, 3, 5, 12]) {
    expect(gaeste.safeParse({ ...gaestewerte, hocker: hocker(anzahl) }).success, `${anzahl} Hocker`).toBe(true);
  }
  expect(gaeste.safeParse({ ...gaestewerte, hocker: [] }).success).toBe(false);
  expect(gaeste.safeParse(gaestewerte).success).toBe(false);
});

test('mindestens eine Gast-Art ist angegeben', () => {
  const { arten, ...rest } = { ...gaestewerte, hocker: hocker(2) };
  expect(gaeste.safeParse({ ...rest, arten }).success).toBe(true);
  expect(gaeste.safeParse({ ...rest, arten: [] }).success).toBe(false);
  expect(gaeste.safeParse(rest).success).toBe(false);
});

test('eine Farbe ohne Angabe ist nicht gewölbt', () => {
  const lachs = { farbe: '#f2784b', rauheit: 0.18, metall: 0, leuchten: 0 };
  const { farben } = Palette.parse({ farben: { lachs: { ...lachs, woelbung: 0.035 }, reis: lachs } });
  expect(farben['lachs']!.woelbung).toBe(0.035);
  expect(farben['reis']!.woelbung).toBe(0);
  expect(Palette.safeParse({ farben: { lachs: { ...lachs, woelbung: -0.1 } } }).success).toBe(false);
});

test('eine Szene nennt beliebig viele Plätze mit Ort und Drehung, ohne Angabe keinen', () => {
  const platz = { ort: [-19, -8, -82], drehung: 8 };
  expect(Szene.parse(szene).plaetze).toEqual([]);
  expect(Szene.parse({ ...szene, plaetze: [platz, { ort: [19, -8, -82] }] }).plaetze).toEqual([
    platz,
    { ort: [19, -8, -82], drehung: 0 },
  ]);
  expect(Szene.safeParse({ ...szene, plaetze: Array(5).fill(platz) }).success).toBe(true);
  expect(Szene.safeParse({ ...szene, plaetze: [{ drehung: 8 }] }).success).toBe(false);
});
