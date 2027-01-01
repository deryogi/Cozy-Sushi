import { describe, expect, test } from 'vitest';
import balancingDatei from '../../content/balancing/balancing.json';
import { Balancing, Handgriff, inArbeitsflaeche, type Ort, Palette, Rezept, Szene } from './index.ts';

const { ablage, ablauf, gaeste, gesten, versatz, vorDemChef } = Balancing.shape;

const kreisen = {
  id: 'reis-formen',
  geste: 'kreisen',
  aufbau: [{ modell: 'lachsscheibe', ort: [0, -30], von: [39, 18] }],
  mitte: [0, 0],
  breite: 44,
  hoehe: 34,
  runden: 2,
  stufen: [
    { ab: 0, modell: 'reishaeufchen' },
    { ab: 240, modell: 'reis-halb-geformt' },
    { ab: 480, modell: 'reis-fast-fertig' },
  ],
  wird: 'reisballen',
  von: [-39, 18],
};
const auflegen = {
  id: 'fisch-auflegen',
  geste: 'ablegen',
  aufbau: [{ modell: 'reisballen', ort: [0, 10] }],
  gegenstand: 'lachsscheibe',
  start: [0, -30],
  ziel: [0, 10],
  versatz: 'auflegen',
};
const andruecken = {
  id: 'andruecken',
  geste: 'tippen',
  aufbau: [{ modell: 'nigiri', ort: [0, 0] }],
  markierungen: [[-10, 0], [10, 0]],
  rueckt: 'fisch-auflegen',
};
const anrichten = {
  id: 'anrichten',
  geste: 'ablegen',
  aufbau: [{ modell: 'teller', ort: [0, 16] }],
  gegenstand: 'nigiri',
  start: [0, -26],
  ziel: [0, 16],
  versatz: 'anrichten',
};
const ballen = { modell: 'reisballen', fassungNach: 'reis-formen' };
const scheibe = { modell: 'lachsscheibe', versatzNach: 'fisch-auflegen' };
const nigiri = {
  id: 'lachs-nigiri',
  zutaten: ['reis', 'lachs'],
  ergibt: { stuecke: 1, modell: 'lachs-nigiri', breite: 14 },
  werkstuecke: { reisballen: [ballen], nigiri: [ballen, scheibe] },
  handgriffe: [kreisen, auflegen, andruecken, anrichten],
};

const gestenwerte = {
  ablegenGreifradius: 14,
  ablegenSchwebehoehe: 10,
  ablegenZielradius: 20,
  ablegenMindestweg: 5,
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

test('Ablegen braucht einen Mindestweg größer als 0', () => {
  const { ablegenMindestweg: _, ...ohne } = gestenwerte;
  expect(gesten.safeParse(ohne).success).toBe(false);
  expect(gesten.safeParse({ ...ohne, ablegenMindestweg: 0 }).success).toBe(false);
});

test('der Rand gehört zur Arbeitsfläche, alles dahinter nicht', () => {
  const drinnen: Ort[] = [[0, 0], [50, 44], [-50, 44], [50, -44], [-50, -44]];
  const draussen: Ort[] = [[50.01, 0], [-50.01, 0], [0, 44.01], [0, -44.01], [-48, 60]];
  for (const ort of drinnen) expect(inArbeitsflaeche(ort), `${ort}`).toBe(true);
  for (const ort of draussen) expect(inArbeitsflaeche(ort), `${ort}`).toBe(false);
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

/** Wo ein Schema etwas beanstandet, undefined wenn nichts. */
const fehlerBei = (
  schema: { safeParse(daten: unknown): { error?: { issues: { path: PropertyKey[] }[] } | undefined } },
  daten: unknown,
) => schema.safeParse(daten).error?.issues.map((fehler) => fehler.path.join('.'));

describe('Rezept', () => {
  test('das Nigiri aus dem Design-Dokument ist gültig', () => {
    expect(fehlerBei(Rezept, nigiri)).toBeUndefined();
  });

  test('ein Rezept nennt Zahl, Modell und Breite der Stücke aus einem Durchgang', () => {
    const { ergibt, ...ohne } = nigiri;
    expect(fehlerBei(Rezept, ohne)).toEqual(['ergibt']);
    for (const stuecke of [0, -1, 1.5]) {
      expect(fehlerBei(Rezept, { ...nigiri, ergibt: { ...ergibt, stuecke } }), `${stuecke}`).toEqual(['ergibt.stuecke']);
    }
    expect(fehlerBei(Rezept, { ...nigiri, ergibt: { ...ergibt, stuecke: 8 } })).toBeUndefined();
  });

  test('ohne zusammengesetzte Werkstücke bleibt das Feld weg', () => {
    const { werkstuecke: _, ...ohne } = nigiri;
    expect(Rezept.parse(ohne).werkstuecke).toEqual({});
  });

  test('der letzte Handgriff legt auf den Teller', () => {
    expect(fehlerBei(Rezept, { ...nigiri, handgriffe: [kreisen, auflegen, andruecken] })).toEqual(['handgriffe']);
  });

  test('jeder Handgriff kommt nur einmal vor', () => {
    const doppelt = [kreisen, auflegen, andruecken, auflegen, anrichten];
    expect(fehlerBei(Rezept, { ...nigiri, handgriffe: doppelt })).toEqual(['handgriffe.3.id']);
  });

  test('ein Werkstück verweist nur auf Handgriffe aus demselben Rezept, für den Versatz auf ein Ablegen', () => {
    const mit = (teil: object) => fehlerBei(Rezept, { ...nigiri, werkstuecke: { ...nigiri.werkstuecke, probe: [teil] } });
    expect(mit({ modell: 'reisballen' })).toBeUndefined();
    expect(mit({ modell: 'reisballen', fassungNach: 'rollen' })).toEqual(['werkstuecke.probe.0.fassungNach']);
    expect(mit({ modell: 'reisballen', versatzNach: 'reis-formen' })).toEqual(['werkstuecke.probe.0.versatzNach']);
  });

  test('ein Werkstück erscheint erst, wenn seine Note und sein Versatz feststehen', () => {
    const zuFrueh = { ...auflegen, aufbau: [...auflegen.aufbau, { modell: 'nigiri', ort: [0, 10] }] };
    expect(fehlerBei(Rezept, { ...nigiri, handgriffe: [kreisen, zuFrueh, andruecken, anrichten] })).toEqual(['handgriffe.1']);
  });

  test('Tippen rückt nur zurecht, was vorher abgelegt wurde', () => {
    const mit = (rueckt: string | undefined) =>
      fehlerBei(Rezept, { ...nigiri, handgriffe: [kreisen, auflegen, { ...andruecken, rueckt }, anrichten] });
    expect(mit(undefined)).toBeUndefined();
    for (const falsch of ['reis-formen', 'anrichten', 'gibt-es-nicht']) expect(mit(falsch), falsch).toEqual(['handgriffe.2.rueckt']);
  });

  test('die Stufen beim Kreisen beginnen bei 0, steigen und enden vor dem fertigen Handgriff', () => {
    const mit = (ab: number[], runden = 2) => {
      const stufen = ab.map((x) => ({ ab: x, modell: 'reis' }));
      return fehlerBei(Rezept, { ...nigiri, handgriffe: [{ ...kreisen, runden, stufen }, auflegen, andruecken, anrichten] });
    };
    expect(mit([0])).toBeUndefined();
    expect(mit([0, 719])).toBeUndefined();
    for (const falsch of [[], [10, 240], [0, 240, 240], [0, 720]]) expect(mit(falsch), `${falsch}`).toEqual(['handgriffe.0.stufen']);
    expect(mit([0, 240, 480], 1)).toEqual(['handgriffe.0.stufen']);
  });

  test('was beim Kreisen entsteht, kommt im nächsten Handgriff vor, als Aufbau oder als Gegenstand', () => {
    const mit = (wird: string, danach: object) =>
      fehlerBei(Rezept, { ...nigiri, handgriffe: [{ ...kreisen, wird }, danach, andruecken, anrichten] });
    expect(mit('reisballen', auflegen)).toBeUndefined();
    expect(mit('reisballen', { ...auflegen, aufbau: [], gegenstand: 'reisballen' })).toBeUndefined();
    for (const falsch of ['reisbalen', 'nigiri']) expect(mit(falsch, auflegen), falsch).toEqual(['handgriffe.0.wird']);
  });
});

describe('Balancing: Platz vor dem Chef und Ablage', () => {
  const nigiriPlatz = { rezept: 'lachs-nigiri', stuecke: [[30, -4]] };
  const makiPlatz = {
    rezept: 'gurken-maki',
    stuecke: [-14.5, -21.5].flatMap((y) => [19.5, 26.5, 33.5, 40.5].map((x) => [x, y])),
  };
  const ablagewerte = {
    modell: 'ablage',
    ort: [30, -12],
    breite: 32,
    hoehe: 30,
    fangbereich: 20,
    plaetze: [nigiriPlatz, makiPlatz],
  };
  const chefwerte = {
    teller: { modell: 'teller', durchmesser: 44, ruheplatz: [-14, -14] },
    knopf: { breite: 40, hoehe: 14 },
    knoepfe: [{ rezept: 'lachs-nigiri', ort: [-14, -5] }],
  };
  const zeiten = { uebergang: 0.4, hilfeNach: 4, bluetenAbstand: 0.3, bluetenStehen: 1, tellerGleitet: 0.6, tellerHinaus: 0.4 };
  const gesamt = {
    ...balancingDatei,
    versatz: { auflegen: { ordentlich: 2, eigenwillig: 4 }, anrichten: { ordentlich: 1, eigenwillig: 2 }, jeTipp: 0.25 },
    ablauf: zeiten,
    bewegung: { aufnehmen: 0.1, einrasten: 0.1, absinken: 0.2, federn: 0.2, stufenwechsel: 0.15, glanzstreifen: 0.5, wackeln: 0.3 },
    vorDemChef: chefwerte,
    ablage: ablagewerte,
  };

  test('die Werte aus dem Design-Dokument sind gültig', () => {
    expect(fehlerBei(Balancing, gesamt)).toBeUndefined();
  });

  test('ein Platz fasst so viele Stücke, wie er Orte nennt', () => {
    const groesser = { ...ablagewerte, plaetze: [{ ...nigiriPlatz, stuecke: [[26, -4], [34, -4], [30, 2]] }, makiPlatz] };
    expect(fehlerBei(ablage, groesser)).toBeUndefined();
    expect(fehlerBei(ablage, { ...ablagewerte, plaetze: [{ ...nigiriPlatz, stuecke: [] }] })).toEqual(['plaetze.0.stuecke']);
  });

  test('jede Sorte hat höchstens einen Platz und einen Knopf', () => {
    const { knoepfe } = chefwerte;
    expect(fehlerBei(ablage, { ...ablagewerte, plaetze: [nigiriPlatz, nigiriPlatz] })).toEqual(['plaetze']);
    expect(fehlerBei(vorDemChef, { ...chefwerte, knoepfe: [...knoepfe, ...knoepfe] })).toEqual(['knoepfe']);
    expect(fehlerBei(vorDemChef, { ...chefwerte, knoepfe: [] })).toEqual(['knoepfe']);
  });

  test('was sich machen lässt, hat einen Platz auf der Ablage', () => {
    expect(fehlerBei(Balancing, { ...gesamt, ablage: { ...ablagewerte, plaetze: [makiPlatz] } })).toEqual(['vorDemChef.knoepfe.0']);
  });

  test('jede Zeit des Ablaufs steht in den Daten', () => {
    for (const feld of Object.keys(zeiten)) {
      const { [feld]: _, ...ohne } = zeiten as Record<string, number>;
      expect(fehlerBei(ablauf, ohne), `ohne ${feld}`).toEqual([feld]);
    }
  });

  test('die Qualitätsstufen beginnen bei 0 und steigen', () => {
    const mit = (ab: number[]) => fehlerBei(Balancing, { ...gesamt, qualitaetsstufen: ab.map((x) => ({ id: 'probe', ab: x, blueten: 1 })) });
    expect(mit([0, 70, 90])).toBeUndefined();
    for (const falsch of [[], [50, 70], [0, 90, 70]]) expect(mit(falsch), `${falsch}`).toEqual(['qualitaetsstufen']);
  });

  test('der Versatz wächst mit der schlechteren Note', () => {
    expect(fehlerBei(versatz, { ...gesamt.versatz, auflegen: { ordentlich: 5, eigenwillig: 4 } })).toEqual(['auflegen']);
  });

  test('ein einzelner Tipp nimmt nie den ganzen Versatz weg', () => {
    const mit = (jeTipp: number) => fehlerBei(versatz, { ...gesamt.versatz, jeTipp });
    for (const gut of [0, 0.25, 0.5, 0.99]) expect(mit(gut), `${gut}`).toBeUndefined();
    for (const falsch of [-0.1, 1, 1.1]) expect(mit(falsch), `${falsch}`).toEqual(['jeTipp']);
  });
});
