import { describe, expect, test } from 'vitest';
import balancingDatei from '../../content/balancing/balancing.json';
import { Balancing, Handgriff, inArbeitsflaeche, kaestchen, type Ort, Palette, Rezept, sortenhandgriff, Szene, Zutaten } from './index.ts';
import { GAESTE, GELD, LACHS, MAKI, NIGIRI, NORI, PLAETZE, REIS, STUFEN } from './beispiele.probe.ts';

const { ablage, ablauf, bewegung, gaeste, geld, gesten, muell, versatz, zutatenreihe } = Balancing.shape;

const nigiri = NIGIRI;
const [kreisen, auflegen, andruecken] = nigiri.handgriffe;

const gestenwerte = {
  ablegenGreifradius: 14,
  ablegenSchwebehoehe: 10,
  ablegenZielradius: 20,
  ablegenMindestweg: 5,
  reiheGreifradius: 10,
  beginnenZielradius: 30,
  linieGreifabstand: 15,
  kreisenHoechstabstand: 15,
  kreisenToteZone: 3,
  tippenRadius: 12,
  ausstreichenFingerradius: 8,
  ausstreichenRand: 3,
  servierenWeg: 12,
  servierenMitte: 10,
  fertigesGreifrand: 5,
};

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
      expect(fehlerBei(Rezept, { ...nigiri, ergibt: { ...ergibt, stuecke } }), `${stuecke}`).toContain('ergibt.stuecke');
    }
  });

  test('jede Sorte bringt Bild und Grundpreis selbst mit, der Preis ist eine ganze Zahl ab 1', () => {
    const mit = (aenderung: object) => fehlerBei(Rezept, { ...nigiri, ergibt: { ...nigiri.ergibt, ...aenderung } });
    expect(mit({ bild: undefined })).toEqual(['ergibt.bild']);
    for (const grundpreis of [undefined, 0, 9.5]) expect(mit({ grundpreis }), `${grundpreis}`).toEqual(['ergibt.grundpreis']);
  });

  test('ohne zusammengesetzte Werkstücke bleibt das Feld weg', () => {
    const { werkstuecke: _, ...ohne } = nigiri;
    expect(Rezept.parse(ohne).werkstuecke).toEqual({});
  });

  test('das Fertige bleibt genau dort, wo der letzte Handgriff es hinterlässt', () => {
    const mit = (fertig: object, aenderung: object = {}) => fehlerBei(Rezept, { ...nigiri, ...aenderung, fertig: { ...nigiri.fertig, ...fertig } });
    expect(fehlerBei(Rezept, { ...nigiri, fertig: undefined })).toEqual(['fertig']);
    expect(mit({ orte: [[0, 16]] })).toEqual(['fertig']);
    expect(mit({ stueck: 'teller' })).toEqual(['fertig']);
    // Endet ein Rezept mit dem Auflegen, liegt das Aufgelegte an seinem Ziel.
    expect(mit({ stueck: 'lachsscheibe' }, { handgriffe: [kreisen, auflegen] })).toBeUndefined();
    // Eine ungeschnittene Rolle entsteht erst beim letzten Handgriff.
    const rolle = (stueck: string) => ({
      ...MAKI,
      ergibt: { ...MAKI.ergibt, stuecke: 1 },
      handgriffe: MAKI.handgriffe.slice(0, 6),
      fertig: { stueck, breite: 60, hoehe: 11, orte: [[0, 30]] },
    });
    expect(fehlerBei(Rezept, rolle('lachs-maki-rolle'))).toBeUndefined();
    expect(fehlerBei(Rezept, rolle('lachs-maki'))).toEqual(['handgriffe.5.wird']);
  });

  test('je Stück gibt es einen Ort, und mehrere Stücke entstehen nur durch Schneiden', () => {
    expect(fehlerBei(Rezept, { ...nigiri, fertig: { ...nigiri.fertig, orte: [[0, 10], [0, 20]] } })).toEqual(['fertig.orte']);
    expect(fehlerBei(Rezept, { ...nigiri, ergibt: { ...nigiri.ergibt, stuecke: 2 }, fertig: { ...nigiri.fertig, orte: [[0, 10], [0, 20]] } })).toEqual(['ergibt.stuecke']);
  });

  test('jeder Handgriff kommt nur einmal vor', () => {
    const doppelt = [kreisen, auflegen, andruecken, andruecken];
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
    expect(fehlerBei(Rezept, { ...nigiri, handgriffe: [kreisen, zuFrueh, andruecken] })).toEqual(['handgriffe.1']);
  });

  test('Tippen rückt nur zurecht, was vorher abgelegt wurde', () => {
    const mit = (rueckt: string | undefined) =>
      fehlerBei(Rezept, { ...nigiri, handgriffe: [kreisen, auflegen, { ...andruecken, rueckt }] });
    expect(mit(undefined)).toBeUndefined();
    for (const falsch of ['reis-formen', 'andruecken', 'gibt-es-nicht']) expect(mit(falsch), falsch).toEqual(['handgriffe.2.rueckt']);
  });

  test('die Stufen beim Kreisen beginnen bei 0, steigen und enden vor dem fertigen Handgriff', () => {
    const mit = (ab: number[], runden = 2) => {
      const stufen = ab.map((x) => ({ ab: x, modell: 'reis' }));
      return fehlerBei(Rezept, { ...nigiri, handgriffe: [{ ...kreisen, runden, stufen }, auflegen, andruecken] });
    };
    expect(mit([0])).toBeUndefined();
    expect(mit([0, 719])).toBeUndefined();
    for (const falsch of [[], [10, 240], [0, 240, 240], [0, 720]]) expect(mit(falsch), `${falsch}`).toEqual(['handgriffe.0.stufen']);
    expect(mit([0, 240, 480], 1)).toEqual(['handgriffe.0.stufen']);
  });

  test('was beim Kreisen entsteht, kommt im nächsten Handgriff vor, als Aufbau oder als Gegenstand', () => {
    const mit = (wird: string, danach: object) =>
      fehlerBei(Rezept, { ...nigiri, handgriffe: [{ ...kreisen, wird }, danach, andruecken] });
    expect(mit('reisballen', auflegen)).toBeUndefined();
    expect(mit('reisballen', { ...auflegen, aufbau: [], gegenstand: 'reisballen' })).toBeUndefined();
    for (const falsch of ['reisbalen', 'nigiri']) expect(mit(falsch, auflegen), falsch).toEqual(['handgriffe.0.wird']);
  });
});

describe('Rezept: Zutaten', () => {
  const [reis, lachs] = nigiri.zutaten;
  const mit = (zutaten: object[], handgriffe: readonly object[] = nigiri.handgriffe) => fehlerBei(Rezept, { ...nigiri, zutaten, handgriffe });

  test('die Art ist Nigiri oder Maki', () => {
    expect(fehlerBei(Rezept, { ...nigiri, sushi: 'maki' })).toBeUndefined();
    expect(fehlerBei(Rezept, { ...nigiri, sushi: 'lachs-nigiri' })).toEqual(['sushi']);
  });

  test('jede Zutat nennt eine ganze Menge ab 1 und kommt nur einmal vor', () => {
    for (const menge of [0, -1, 1.5, undefined]) expect(mit([reis!, { ...lachs, menge }]), `${menge}`).toEqual(['zutaten.1.menge']);
    expect(mit([reis!, lachs!, lachs!])).toEqual(['zutaten.2']);
  });

  test('jede Zutat nach der ersten nimmt genau ein Handgriff, sonst würde sie nie abgezogen', () => {
    expect(mit([reis!, lachs!, { zutat: 'ingwer', menge: 1 }])).toEqual(['zutaten.2']);
    expect(mit([reis!, lachs!], [kreisen, { ...auflegen, start: [0, -30] }, andruecken])).toEqual(['zutaten.1']);
    expect(mit([reis!, lachs!], [kreisen, auflegen, { ...auflegen, id: 'nochmal' }, andruecken])).toContain('zutaten.1');
  });

  test('die erste Zutat beginnt den Durchgang, kein Handgriff nimmt sie', () => {
    expect(mit([reis!, lachs!], [kreisen, auflegen, { ...auflegen, id: 'reis', start: { zutat: 'reis' } }, andruecken])).toEqual(['zutaten.0']);
  });

  test('ein Handgriff nimmt nur, was im Rezept steht', () => {
    expect(mit([reis!])).toEqual(['zutaten']);
  });
});

describe('Rezept: Maki', () => {
  const [legen, verteilen, hinlegen, zerteilen, einlegen, rollen, schneiden] = MAKI.handgriffe;
  /** Alles ab der Füllung. */
  const abLachs = [hinlegen, zerteilen, einlegen, rollen, schneiden];
  const mit = (aenderung: object) => fehlerBei(Rezept, { ...MAKI, ...aenderung });
  /** Das Maki mit einem veränderten Handgriff. */
  const mitHandgriff = (nummer: number, aenderung: object) =>
    mit({ handgriffe: MAKI.handgriffe.map((handgriff, i) => (i === nummer ? { ...handgriff, ...aenderung } : handgriff)) });

  test('das Lachs-Maki aus dem Design-Dokument ist gültig', () => {
    expect(mit({})).toBeUndefined();
  });

  test('der erste Handgriff kreist oder legt die erste Zutat ab', () => {
    expect(mitHandgriff(0, { start: [0, 0] })).toContain('handgriffe.0');
    expect(mit({ handgriffe: [verteilen, legen, ...abLachs] })).toContain('handgriffe.0');
    expect(mit({ handgriffe: [verteilen, ...abLachs] })).toContain('handgriffe.0');
  });

  test('jede Zutat nimmt genau ein Handgriff, auch das Ausstreichen', () => {
    const [nori, reis, lachs] = MAKI.zutaten;
    expect(mitHandgriff(1, { start: { zutat: 'lachs' } })).toEqual(['zutaten.1', 'zutaten.2']);
    expect(mit({ zutaten: [nori, reis] })).toEqual(['zutaten']);
    expect(mit({ zutaten: [nori, lachs, reis] })).toEqual(['zutaten']);
  });

  test('die letzte Zutat bestimmt die Sorte', () => {
    expect(sortenhandgriff(Rezept.parse(MAKI))).toBe(2);
    expect(sortenhandgriff(Rezept.parse(NIGIRI))).toBe(1);
  });

  test('aus einer Reihe, die weg ist, nimmt kein Handgriff etwas', () => {
    expect(mitHandgriff(2, { reiheWeg: true })).toEqual(['handgriffe.2.reiheWeg']);
  });

  test('der Reis sitzt als Klumpen am Finger, einen Haufen in der Mitte gibt es nicht mehr', () => {
    expect(mitHandgriff(1, { klumpen: undefined })).toEqual(['handgriffe.1.klumpen']);
    expect(mitHandgriff(1, { haufen: 'reishaeufchen' })).toEqual(['handgriffe.1']);
  });

  test('das Ausstreichen verlangt nicht mehr Kästchen, als es gibt', () => {
    expect(mitHandgriff(1, { noetig: 60 })).toBeUndefined();
    expect(mitHandgriff(1, { noetig: 61 })).toEqual(['handgriffe.1.noetig']);
  });

  test('die Kästchen zählen zeilenweise von vorn links nach hinten rechts', () => {
    const orte = kaestchen({ feldVon: [-19, -18], feldBis: [41, 20], spalten: 10, zeilen: 6 });
    expect(orte).toHaveLength(60);
    expect(orte[0]![0]).toBeCloseTo(-16);
    expect(orte[0]![1]).toBeCloseTo(-18 + 38 / 12);
    expect(orte[9]![0]).toBeCloseTo(38);
    expect(orte[9]![1]).toBeCloseTo(orte[0]![1]);
    expect(orte[10]![0]).toBeCloseTo(-16);
    expect(orte[59]![1]).toBeCloseTo(20 - 38 / 12);
  });

  test('was beim Ausstreichen und Rollen entsteht, liegt beim nächsten Handgriff da', () => {
    expect(mitHandgriff(1, { wird: 'reisfeldd' })).toEqual(['handgriffe.1.wird']);
    expect(mitHandgriff(5, { wird: 'rolle' })).toEqual(['handgriffe.5.wird']);
  });

  test('jeder Schnitt halbiert alle Teile: erst 1, dann 2, dann 4, am Ende 8 Stücke', () => {
    const [ganz, haelften, viertel] = schneiden.schnitte;
    const schnitte = (...liste: object[]) => mitHandgriff(6, { schnitte: liste });
    expect(schnitte(ganz!, { ...haelften, orte: [[0, 0]] }, viertel!)).toEqual(['handgriffe.6.schnitte.1.orte']);
    expect(schnitte(ganz!, haelften!)).toEqual(['ergibt.stuecke']);
    expect(schnitte()).toContain('handgriffe.6.schnitte');
  });

  test('was ein früherer Schnitt ergibt, legt der nächste Handgriff ab, jedes Teil neben der Mitte', () => {
    const paar = MAKI.werkstuecke['lachsstreifen-paar'];
    const mitPaar = (teile: object[]) => mit({ werkstuecke: { ...MAKI.werkstuecke, 'lachsstreifen-paar': teile } });
    expect(mitPaar(paar.slice(1))).toEqual(['handgriffe.3.schnitte']);
    expect(mitPaar(paar.map(({ modell }) => ({ modell })))).toEqual(['handgriffe.3.schnitte']);
    expect(mitHandgriff(4, { gegenstand: 'lachsstreifen' })).toEqual(['handgriffe.3.schnitte']);
    expect(mit({ handgriffe: [legen, verteilen, hinlegen, zerteilen, rollen, schneiden] })).toEqual(['handgriffe.3.schnitte']);
  });

  test('die Linie geht durch die Mitte jedes Teils, auch gemessen', () => {
    const [ganz, haelften, viertel] = schneiden.schnitte;
    const mitOrten = (orte: number[][]) => mitHandgriff(6, { schnitte: [ganz, { ...haelften, orte }, viertel] });
    expect(mitOrten([[0, -11], [0, 11]])).toBeUndefined();
    for (const falsch of [[[1, -5.5], [0, 5.5]], [[0, -5.5], [0, 12]]]) expect(mitOrten(falsch)).toEqual(['handgriffe.6.schnitte.1.orte']);
  });

  test('die acht Stücke liegen in der Zählung der Schnitte da: aus jedem Viertel eines links und eines rechts', () => {
    const viertel = schneiden.schnitte[2]!.orte;
    viertel.forEach(([x, y], n) => {
      const [links, rechts] = MAKI.fertig.orte.slice(2 * n, 2 * n + 2);
      expect([links![0]! < x!, rechts![0]! > x!]).toEqual([true, true]);
      for (const stueck of [links, rechts]) expect(Math.abs(stueck![1]! - y!)).toBeLessThan(1);
    });
    expect(mit({ fertig: { ...MAKI.fertig, orte: MAKI.fertig.orte.slice(1) } })).toEqual(['fertig.orte']);
  });
});

describe('Zutaten im Lager', () => {
  const mit = (zutat: object) => fehlerBei(Zutaten, { zutaten: [zutat] });
  const { schneiden } = LACHS;

  test('Reis, Lachs und Nori aus dem Design-Dokument sind gültig, jede Zutat nur einmal', () => {
    expect(fehlerBei(Zutaten, { zutaten: [REIS, LACHS, NORI] })).toBeUndefined();
    expect(fehlerBei(Zutaten, { zutaten: [REIS, REIS] })).toEqual(['zutaten']);
  });

  test('was geholt wird, passt in eine leere Schüssel', () => {
    expect(mit({ ...LACHS, fasst: 9 })).toBeUndefined();
    expect(mit({ ...REIS, holen: 21 })).toEqual(['zutaten.0.holen']);
  });

  test('eine Zutat wird geschnitten oder kommt fertig, nie beides und nie keines', () => {
    expect(mit({ ...REIS, modell: undefined })).toEqual(['zutaten.0.modell']);
    expect(mit({ ...LACHS, modell: 'lachsblock' })).toEqual(['zutaten.0.modell']);
  });

  test('die Füllstände beginnen bei 1, steigen und lassen sich erreichen', () => {
    const stufen = (ab: number[]) => mit({ ...LACHS, fuellstaende: ab.map((x) => ({ ab: x, modell: 'lachs' })) });
    expect(stufen([1])).toBeUndefined();
    expect(stufen([1, 16])).toBeUndefined();
    for (const falsch of [[], [0, 3], [3], [1, 6, 6], [1, 17]]) expect(stufen(falsch), `${falsch}`).toEqual(['zutaten.0.fuellstaende']);
  });

  test('die Schnittlinie liegt genau eine Scheibe neben der rechten Kante des Blocks', () => {
    const beiX = (x: number) => ({ von: [x, 20], bis: [x, -20], messVon: [x, 15], messBis: [x, -15] });
    expect(mit({ ...LACHS, schneiden: { ...schneiden, linie: beiX(22) } })).toEqual(['zutaten.0.schneiden.linie']);
    // Sechs Scheiben, je 8 breit: Die Linie rückt mit.
    const fuenfSchnitte = { ...LACHS, holen: 6 };
    expect(mit(fuenfSchnitte)).toEqual(['zutaten.0.schneiden.linie']);
    expect(mit({ ...fuenfSchnitte, schneiden: { ...schneiden, linie: beiX(21) } })).toBeUndefined();
  });

  test('ein Block ergibt mindestens zwei Scheiben', () => {
    expect(mit({ ...LACHS, holen: 1 })).toContain('zutaten.0.holen');
  });
});

describe('Balancing: Gäste und Geld', () => {
  const mit = (aenderung: object) => fehlerBei(gaeste, { ...GAESTE, ...aenderung });

  test('die Werte aus dem Design-Dokument sind gültig, jedes Feld ist nötig', () => {
    expect(mit({})).toBeUndefined();
    for (const feld of Object.keys(GAESTE)) {
      const { [feld]: _, ...ohne } = GAESTE as Record<string, unknown>;
      expect(fehlerBei(gaeste, ohne), `ohne ${feld}`).toEqual([feld]);
    }
    for (const alt of ['gehen', 'reaktion', 'servierbrett']) expect(mit({ [alt]: 1 }), alt).toEqual(['']);
    expect(mit({ neuerGastNach: 3 })).toEqual(['neuerGastNach']);
  });

  test('die Zahl der Hocker ist frei, mindestens einer muss da sein, Karten und Bretter gibt es nicht mehr', () => {
    for (const anzahl of [1, 2, 3, 12]) expect(mit({ hocker: Array(anzahl).fill({ teller: [0, 46] }) }), `${anzahl}`).toBeUndefined();
    expect(mit({ hocker: [] })).toEqual(['hocker']);
    for (const alt of ['karte', 'brett']) expect(mit({ hocker: [{ [alt]: [-20, 46] }] }), alt).toContain('hocker.0.teller');
    expect(mit({ arten: [] })).toEqual(['arten']);
  });

  test('jede Zeit ist größer als 0', () => {
    for (const feld of ['ersterGastNach', 'eingangAbstand', 'hereinkommen', 'hinsetzen', 'schritt', 'nachAbraeumen', 'hinuebergleiten', 'essen', 'freuen', 'winken', 'hinausgehen']) {
      for (const wert of [0, -1, '0.5']) expect(mit({ [feld]: wert }), `${feld}: ${wert}`).toContain(feld);
    }
  });

  test('Hereinkommen und Hinausgehen bestehen aus ganzen Schritten, hinaus nach dem Hüpfer vom Hocker', () => {
    for (const [hereinkommen, schritt] of [[2, 0.5], [2.5, 0.5], [0.6, 0.2], [2.1, 0.7], [0.5, 0.5]] as const) {
      expect(mit({ hereinkommen, schritt, hinausgehen: 0.5 + schritt }), `${hereinkommen} zu ${schritt}`).toBeUndefined();
    }
    for (const [hereinkommen, schritt] of [[2, 0.6], [2, 0.45], [2, 0.51], [0.5, 1]] as const) {
      expect(mit({ hereinkommen, schritt, hinausgehen: 0.5 + schritt }), `${hereinkommen} zu ${schritt}`).toEqual(['schritt']);
    }
    for (const hinausgehen of [1, 1.5, 2.5]) expect(mit({ hinausgehen }), `${hinausgehen}`).toBeUndefined();
    for (const hinausgehen of [0.4, 0.5, 2.2]) expect(mit({ hinausgehen }), `${hinausgehen}`).toEqual(['hinausgehen']);
  });

  test('jede Bestellung gibt es einmal, mit ganzen Stückzahlen ab 1 und jeder Sorte höchstens einmal', () => {
    const eine = (stuecke: number, rezept = 'lachs-maki') => [{ rezept, stuecke }];
    expect(mit({ bestellungen: [eine(1), eine(2)], ersteBestellungen: [] })).toBeUndefined();
    expect(mit({ bestellungen: [eine(1)] })).toEqual(['bestellungen']);
    expect(mit({ bestellungen: [eine(1), eine(2), eine(1)] })).toEqual(['bestellungen']);
    expect(mit({ bestellungen: [eine(1), []] })).toEqual(['bestellungen.1']);
    expect(mit({ bestellungen: [eine(1), eine(0)] })).toEqual(['bestellungen.1.0.stuecke']);
    expect(mit({ ersteBestellungen: [[...eine(1), ...eine(2)]] })).toEqual(['ersteBestellungen.0']);
  });

  test('Spannen laufen von klein nach groß, der Anteil für Falsches in ganzen Prozent ab 1', () => {
    expect(mit({ neuerGastNach: { von: 7.5, bis: 7.5 } })).toBeUndefined();
    expect(mit({ neuerGastNach: { von: 15, bis: 5 } })).toEqual(['neuerGastNach']);
    for (const anteil of [{ von: 0, bis: 30 }, { von: 10, bis: 101 }, { von: 10.5, bis: 30 }, { von: 30, bis: 10 }]) {
      expect(mit({ falsches: { ...GAESTE.falsches, anteil } }), JSON.stringify(anteil)).toContain('falsches.anteil');
    }
  });

  test('abkassiert wird über der Arbeitsfläche', () => {
    expect(mit({ abkassieren: { ...GAESTE.abkassieren, bis: 44 } })).toEqual(['abkassieren.bis']);
  });

  test('Teller und Stapel lassen sich auch über der Arbeitsfläche greifen, sonst ginge es mitten in der Arbeit nicht', () => {
    for (const feld of ['teller', 'stapel'] as const) {
      const greifen = (aenderung: object) => mit({ [feld]: { ...GAESTE[feld], greifen: { ...GAESTE[feld].greifen, ...aenderung } } });
      expect(greifen({ von: 45, bis: 46 }), feld).toBeUndefined();
      expect(greifen({ bis: 44 }), feld).toEqual([`${feld}.greifen.bis`]);
      expect(greifen({ von: 60, bis: 50 }), feld).toEqual([`${feld}.greifen`]);
    }
  });

  test('Preis und Trinkgeld rechnen in ganzen Prozent', () => {
    expect(fehlerBei(geld, GELD)).toBeUndefined();
    for (const sockel of [-1, 101, 90.5]) expect(fehlerBei(geld, { ...GELD, sockel }), `${sockel}`).toEqual(['sockel']);
    expect(fehlerBei(geld, { ...GELD, trinkgeld: { ...GELD.trinkgeld, kreativitaet: 15 } })).toEqual(['trinkgeld']);
  });
});

describe('Balancing: Zutatenreihe, Lager, Ablage und Müll', () => {
  const nigiriPlatz = { sushi: 'nigiri', stuecke: [[30, -16]] };
  const makiPlatz = {
    sushi: 'maki',
    stuecke: [-26.5, -33.5].flatMap((y) => [19.5, 26.5, 33.5, 40.5].map((x) => [x, y])),
  };
  const ablagewerte = {
    modell: 'ablage',
    ort: [30, -24],
    breite: 32,
    hoehe: 30,
    fangbereich: 20,
    plaetze: [nigiriPlatz, makiPlatz],
  };
  const reihenwerte = { breite: 18, plaetze: PLAETZE };
  const zeiten = {
    uebergang: 0.4,
    hilfeNach: 4,
    regalAuf: 0.4,
    regalZu: 0.4,
    nachruecken: 0.2,
    faechern: 0.4,
    eingeraeumt: 0.4,
    umlegen: 0.4,
  };
  const bewegungen = {
    aufnehmen: 0.1,
    wachsen: 0.2,
    einrasten: 0.1,
    absinken: 0.2,
    federn: 0.2,
    stufenwechsel: 0.15,
    glanzstreifen: 0.5,
    wackeln: 0.3,
    abwinken: 0.5,
    geldFlug: 0.6,
    betragStehen: 1,
    hereingleiten: 0.4,
    bluetenAbstand: 0.3,
    bluetenStehen: 1,
    bluetenVerblassen: 0.6,
    bluetenAbbruch: 0.2,
    umrissAufleuchten: 0.5,
  };
  const muellwerte = { modell: 'muell', offen: 'muell-offen', ort: [-6, -50], fangbereich: 10 };
  const { noten } = balancingDatei;
  const grenzwert = { sauber: 4, ordentlich: 9 };
  const grenzwerte = Object.fromEntries(
    ['ablegen', 'schnitt', 'tippen', 'kreisen', 'ausstreichen', 'rollen'].map((geste) => [geste, grenzwert]),
  );
  const gesamt = {
    noten,
    grenzwerte,
    gaeste: GAESTE,
    geld: GELD,
    qualitaetsstufen: STUFEN,
    gesten: gestenwerte,
    versatz: { ordentlich: 2, eigenwillig: 4, jeTipp: 0.25 },
    ablauf: zeiten,
    bewegung: bewegungen,
    zutatenreihe: reihenwerte,
    lager: {
      tuer: { modell: 'lagertuer', ort: [38, 16], breite: 18, hoehe: 24 },
      regal: { modell: 'regal', ort: [13, 0], breite: 74, hoehe: 76 },
      brett: { breite: 70, hoehe: 23 },
    },
    ablage: ablagewerte,
    muell: muellwerte,
  };

  test('die Werte aus dem Design-Dokument sind gültig', () => {
    expect(fehlerBei(Balancing, gesamt)).toBeUndefined();
  });

  test('ein Platz fasst so viele Stücke, wie er Orte nennt', () => {
    const groesser = { ...ablagewerte, plaetze: [{ ...nigiriPlatz, stuecke: [[26, -4], [34, -4], [30, 2]] }, makiPlatz] };
    expect(fehlerBei(ablage, groesser)).toBeUndefined();
    expect(fehlerBei(ablage, { ...ablagewerte, plaetze: [{ ...nigiriPlatz, stuecke: [] }] })).toEqual(['plaetze.0.stuecke']);
  });

  test('jede Art Sushi hat höchstens einen Platz, eine Sorte allein hat keinen', () => {
    expect(fehlerBei(ablage, { ...ablagewerte, plaetze: [nigiriPlatz, nigiriPlatz] })).toEqual(['plaetze']);
    expect(fehlerBei(ablage, { ...ablagewerte, plaetze: [{ ...nigiriPlatz, sushi: 'lachs-nigiri' }] })).toEqual(['plaetze.0.sushi']);
  });

  test('die Zahl der Schüsseln ist frei, mindestens eine muss da sein', () => {
    const [erste] = reihenwerte.plaetze;
    expect(fehlerBei(zutatenreihe, { ...reihenwerte, plaetze: Array(6).fill(erste) })).toBeUndefined();
    expect(fehlerBei(zutatenreihe, { ...reihenwerte, plaetze: [] })).toEqual(['plaetze']);
  });

  test('eine Zutat hat höchstens einen Platz für sich allein', () => {
    const nori = PLAETZE.at(-1)!;
    expect(fehlerBei(zutatenreihe, { ...reihenwerte, plaetze: [...PLAETZE, { ...nori, nur: 'ingwer' }] })).toBeUndefined();
    expect(fehlerBei(zutatenreihe, { ...reihenwerte, plaetze: [...PLAETZE, nori] })).toEqual(['plaetze']);
  });

  test('den Anrichte-Teller gibt es nicht mehr', () => {
    expect(fehlerBei(Balancing, { ...gesamt, teller: { modell: 'teller', durchmesser: 44, ort: [0, 16] } })).toEqual(['']);
    expect(fehlerBei(Balancing, { ...gesamt, versatz: { ...gesamt.versatz, anrichten: { ordentlich: 1, eigenwillig: 2 } } })).toEqual(['versatz']);
  });

  test('der Müll hat zwei Bilder, einen Ort und einen Fangbereich', () => {
    for (const feld of Object.keys(muellwerte)) {
      const { [feld]: _, ...ohne } = muellwerte as Record<string, unknown>;
      expect(fehlerBei(muell, ohne), `ohne ${feld}`).toEqual([feld]);
    }
  });

  test('jede Zeit steht in den Daten, Blüten und Hereingleiten nur als Bildzeit', () => {
    for (const [schema, werte] of [[ablauf, zeiten], [bewegung, bewegungen]] as const) {
      for (const feld of Object.keys(werte)) {
        const { [feld]: _, ...ohne } = werte as Record<string, number>;
        expect(fehlerBei(schema, ohne), `ohne ${feld}`).toEqual([feld]);
      }
    }
    for (const alt of ['bluetenStehen', 'ablageHerein', 'tellerHinaus']) expect(fehlerBei(ablauf, { ...zeiten, [alt]: 1 }), alt).toEqual(['']);
  });

  test('die Qualitätsstufen beginnen bei 0 und steigen', () => {
    const mit = (ab: number[]) => fehlerBei(Balancing, { ...gesamt, qualitaetsstufen: ab.map((x) => ({ id: 'probe', ab: x, blueten: 1, trinkgeld: 0 })) });
    expect(mit([0, 70, 90])).toBeUndefined();
    for (const falsch of [[], [50, 70], [0, 90, 70]]) expect(mit(falsch), `${falsch}`).toEqual(['qualitaetsstufen']);
  });

  test('der Versatz wächst mit der schlechteren Note', () => {
    expect(fehlerBei(versatz, { ...gesamt.versatz, ordentlich: 5 })).toEqual(['']);
  });

  test('ein einzelner Tipp nimmt nie den ganzen Versatz weg', () => {
    const mit = (jeTipp: number) => fehlerBei(versatz, { ...gesamt.versatz, jeTipp });
    for (const gut of [0, 0.25, 0.5, 0.99]) expect(mit(gut), `${gut}`).toBeUndefined();
    for (const falsch of [-0.1, 1, 1.1]) expect(mit(falsch), `${falsch}`).toEqual(['jeTipp']);
  });
});
