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

const auftritt = { ersterGastNach: 0.5, eingangAbstand: 1, hereinkommen: 2, hinsetzen: 0.5, schritt: 0.5 };

const gaestewerte = {
  arten: ['gast-katze'],
  ...auftritt,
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

test('der Auftritt braucht alle fünf Zeiten, jede größer als 0', () => {
  const vollstaendig = { ...gaestewerte, hocker: hocker(2) };
  expect(gaeste.safeParse(vollstaendig).success).toBe(true);
  for (const feld of Object.keys(auftritt)) {
    const { [feld]: _, ...ohne } = vollstaendig as Record<string, unknown>;
    expect(gaeste.safeParse(ohne).success, `ohne ${feld}`).toBe(false);
    for (const wert of [0, -1, '0.5']) {
      expect(gaeste.safeParse({ ...vollstaendig, [feld]: wert }).success, `${feld}: ${wert}`).toBe(false);
    }
  }
});

test('das Hereinkommen besteht aus ganzen Schritten', () => {
  const mit = (hereinkommen: number, schritt: number) =>
    gaeste.safeParse({ ...gaestewerte, hocker: hocker(2), hereinkommen, schritt });
  for (const [weg, schritt] of [[2, 0.5], [2.5, 0.5], [0.6, 0.2], [2.1, 0.7], [0.5, 0.5]] as const) {
    expect(mit(weg, schritt).success, `${weg} in Schritten zu ${schritt}`).toBe(true);
  }
  for (const [weg, schritt] of [[2, 0.6], [2, 0.45], [2, 0.51], [0.5, 1], [0.5, 2]] as const) {
    expect(mit(weg, schritt).success, `${weg} in Schritten zu ${schritt}`).toBe(false);
  }
  expect(mit(2, 0.6).error!.issues[0]!.path).toEqual(['schritt']);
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

test('eine Szene nennt Eingang und Absprungpunkte ganz oder gar nicht', () => {
  const ohne = { ort: [-22, -8, -72] };
  const mit = { ...ohne, absprung: [-22, -40, -104] };
  const eingang = [0, -40, -170];
  const pfade = (teil: object) => Szene.safeParse({ ...szene, ...teil }).error?.issues.map((fehler) => fehler.path);

  const fertig = Szene.parse({ ...szene, eingang, plaetze: [mit, mit] });
  expect(fertig.eingang).toEqual(eingang);
  expect(fertig.plaetze[1]!.absprung).toEqual(mit.absprung);

  expect(pfade({})).toBeUndefined();
  expect(pfade({ plaetze: [ohne, ohne] })).toBeUndefined();
  expect(pfade({ eingang, plaetze: [mit, ohne] })).toEqual([['plaetze', 1, 'absprung']]);
  expect(pfade({ plaetze: [ohne, mit] })).toEqual([['eingang']]);
  expect(pfade({ eingang: [0, -170], plaetze: [mit] })).toEqual([['eingang']]);
  expect(pfade({ eingang, plaetze: [{ ...mit, absprung: [-22, -104] }] })).toEqual([['plaetze', 0, 'absprung']]);
});
