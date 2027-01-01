import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import {
  type Eingabe,
  type Ereignis,
  type Inhalte,
  kaestchen,
  lage,
  type Lage,
  type Ort,
  rezeptDesDurchgangs,
  sortenhandgriff,
  type Spiel,
  Spielstand,
} from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import { MAKI, makiHandgriff, NIGIRI, NORI_PLATZ } from './spielen.probe.ts';

const inhalte = leseInhalte();
const { balancing } = inhalte;

/** Dieselbe Folge bei jedem Lauf (mulberry32). */
function zufallsfolge(start: number): () => number {
  let a = start;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Stueck = Spielstand['ablage'][number];
/** `gemacht`: jedes Stück, das in diesem Spiel bisher fertig wurde, in der Reihenfolge des Fertigwerdens. */
type Aufnahme = {
  /** Zählt die Spiele eines Laufs: Nur Stände desselben Spiels folgen aufeinander. */
  spiel: number;
  eingabe: Eingabe['art'] | null;
  ereignisse: Ereignis[];
  stand: Spielstand;
  lage: Lage;
  gemacht: Stueck[];
};

/** Auf dem Platz der Art, die vor dem Chef liegt, ist nichts mehr frei: Weiter geht es dort nicht. */
function haengtFest({ balancing, rezepte }: Inhalte, { vorDemChef, ablage }: Spielstand): boolean {
  if (!vorDemChef) return false;
  const art = (id: string) => rezepte.find((r) => r.id === id)!.sushi;
  const platz = balancing.ablage.plaetze.find((p) => p.sushi === art(vorDemChef.rezept))!;
  return ablage.filter((s) => art(s.rezept) === art(vorDemChef.rezept)).length >= platz.stuecke.length;
}

/**
 * Wildes Spielen: Tipps, Züge, Kreise, Schnitte, Striche über den Reis, Wische zum Rollen, Abbrüche und Zeitschritte in zufälliger Reihenfolge, oft in der Nähe
 * dessen, worauf es ankommt, oft daneben. Nach jedem Aufruf wird der Stand festgehalten. Ist die Ablage voll und vor dem
 * Chef liegt wieder etwas, geht es eine Weile so weiter, dann beginnt ein neues Spiel.
 */
function wildesSpielen(daten: Inhalte, start: number, schritte: number): Aufnahme[] {
  const zufall = zufallsfolge(start);
  let spiel: Spiel = erzeugeSpiel(daten, null, start);
  let nummer = 0;
  let gemacht: Stueck[] = [];
  const aufnahmen: Aufnahme[] = [];
  const merke = (ereignisse: Ereignis[], eingabe: Eingabe['art'] | null = null) => {
    for (const e of ereignisse) {
      if (e.art !== 'durchgangFertig') continue;
      const { stuecke } = daten.rezepte.find((r) => r.id === e.rezept)!.ergibt;
      gemacht = [...gemacht, ...Array.from({ length: stuecke }, () => ({ rezept: e.rezept, qualitaet: e.qualitaet }))];
    }
    aufnahmen.push({ spiel: nummer, eingabe, ereignisse, stand: spiel.stand, lage: lage(spiel.stand), gemacht });
  };
  const gib = (eingabe: Eingabe) => merke(spiel.eingabe(eingabe), eingabe.art);
  const warte = (sekunden: number) => merke(spiel.vergehen(sekunden));
  const wuerfel = <T>(liste: readonly T[]): T => liste[Math.floor(zufall() * liste.length)]!;
  const irgendwo = (): Ort => [zufall() * 140 - 70, zufall() * 120 - 60];
  const nahe = ([x, y]: Ort): Ort => [x + zufall() * 16 - 8, y + zufall() * 16 - 8];

  const { teller, lager, zutatenreihe, gesten, ablage } = daten.balancing;
  const unter = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];
  const schuesseln = zutatenreihe.plaetze.map((p) => p.ort);
  const bretter = daten.zutaten.zutaten.map((z) => z.regal.ort);
  const unterlagen = daten.zutaten.zutaten.map((z) => z.unterlage.ort);
  // Wo der Finger etwas aufnimmt, und wo er es hinbringt.
  const zuege: [Ort[], Ort[]][] = [
    [schuesseln, [unter([0, 0]), unter([0, 10])]],
    [unterlagen, schuesseln.map(unter)],
    [[teller.ort], [unter(ablage.ort)]],
    // Manchmal bleibt das Angerichtete unterwegs liegen.
    [[[0, -26]], [unter(teller.ort), [0, -35]]],
  ];
  const makiZiele = [
    unter(makiHandgriff(daten, 'ablegen', 'noriblatt-legen').ziel),
    unter(makiHandgriff(daten, 'ablegen', 'lachs-hinlegen').ziel),
    unter([11, 1]),
  ];
  zuege.push([schuesseln, makiZiele]);
  // Die Lachsstreifen von vor der Matte auf den Reis.
  const streifen = makiHandgriff(daten, 'ablegen', 'lachs-einlegen');
  zuege.push([[streifen.start as Ort], [unter(streifen.ziel)]]);
  const ziel = (): Ort =>
    nahe(wuerfel<Ort>([...schuesseln, ...bretter, ...unterlagen, teller.ort, lager.tuer.ort, [0, -26], [0, 0], [-10, 0], [10, 0], unter(ablage.ort), irgendwo()]));

  const linien = [
    ...daten.zutaten.zutaten.flatMap((z) => (z.schneiden ? [z.schneiden.linie] : [])),
    ...['lachs-schneiden', 'schneiden'].flatMap((id) => makiHandgriff(daten, 'linie', id).schnitte.map((s) => s.linie)),
  ];
  const feld = kaestchen(makiHandgriff(daten, 'ausstreichen'));

  /** Ein Strich quer über eine Reihe des Reisfelds, manchmal weit daneben. */
  const verreibe = () => {
    const [, y] = wuerfel(feld);
    const versetzt = wuerfel([0, 0, 0, 15, -30]);
    gib({ art: 'aufsetzen', ort: [-20, y + versetzt] });
    for (let i = 1; i <= 4; i++) gib({ art: 'ziehen', ort: [-20 + 15 * i, y + versetzt + (zufall() - 0.5) * 8] });
    gib({ art: wuerfel(['absetzen', 'absetzen', 'abbrechen']) });
  };

  /** Ein Wisch nach oben, mal gerade, mal schräg, mal mit einem Stück zurück. */
  const schiebe = () => {
    const [x, y, schraeg] = [zufall() * 40 - 20, -30 + zufall() * 20, wuerfel([-30, -8, 0, 0, 8, 30])];
    gib({ art: 'aufsetzen', ort: [x, y] });
    for (const anteil of [0.25, 0.5, 0.3, 1]) gib({ art: 'ziehen', ort: [x + schraeg * anteil, y + 40 * anteil] });
    gib({ art: wuerfel(['absetzen', 'absetzen', 'abbrechen']) });
  };

  /** Ein Wisch entlang einer Schnittlinie, ganz oder nur ein Stück, mal genauer, mal schief. */
  const wische = () => {
    const linie = wuerfel(linien);
    const streuung = wuerfel([2, 10, 30]);
    const [von, bis] = wuerfel([[0, 1], [1, 0], [0, 0.6], [0.4, 1], [0.7, 0.2]] as const);
    const punkt = (anteil: number): Ort => [
      linie.messVon[0] + anteil * (linie.messBis[0] - linie.messVon[0]) + (zufall() - 0.5) * streuung,
      linie.messVon[1] + anteil * (linie.messBis[1] - linie.messVon[1]) + (zufall() - 0.5) * 4,
    ];
    gib({ art: 'aufsetzen', ort: punkt(von) });
    for (let i = 1; i <= 4; i++) gib({ art: 'ziehen', ort: punkt(von + ((bis - von) * i) / 4) });
  };

  while (aufnahmen.length < schritte) {
    const wurf = zufall();
    if (wurf < 0.2) warte(wuerfel([0, 0.016, 0.1, 0.4, 1, 5]));
    else if (wurf < 0.3) gib({ art: 'aufsetzen', ort: ziel() });
    else if (wurf < 0.36) gib({ art: 'absetzen' });
    else if (wurf < 0.39) gib({ art: 'abbrechen' });
    else if (wurf < 0.46) gib({ art: 'ziehen', ort: ziel() });
    else if (wurf < 0.53) {
      gib({ art: 'aufsetzen', ort: nahe(wuerfel([lager.tuer.ort, ...bretter, ...bretter, irgendwo()])) });
      gib({ art: 'absetzen' });
    } else if (wurf < 0.63) {
      wische();
      gib({ art: wuerfel(['absetzen', 'absetzen', 'abbrechen']) });
    } else if (wurf < 0.67) {
      const [radius, anfang, richtung] = [zufall() * 40, zufall() * 6, zufall() < 0.5 ? -1 : 1];
      const kreis = (i: number): Ort => [radius * Math.cos(anfang + richtung * i * 0.5), radius * Math.sin(anfang + richtung * i * 0.5)];
      gib({ art: 'aufsetzen', ort: kreis(0) });
      const laenge = Math.floor(zufall() * 60);
      for (let i = 1; i < laenge; i++) gib({ art: 'ziehen', ort: kreis(i) });
    } else if (wurf < 0.72) {
      for (const markierung of [[-10, 0], [10, 0]] as Ort[]) {
        gib({ art: 'aufsetzen', ort: nahe(markierung) });
        gib({ art: 'absetzen' });
      }
    } else if (wurf < 0.77) verreibe();
    else if (wurf < 0.81) schiebe();
    else if (wurf < 0.98) {
      // Ein ganzer Zug in einem: So kommt das wilde Spielen auch weit genug.
      const [von, nach] = wuerfel(zuege);
      gib({ art: 'aufsetzen', ort: nahe(wuerfel(von)) });
      gib({ art: 'ziehen', ort: zufall() < 0.85 ? nahe(wuerfel(nach)) : ziel() });
      gib({ art: 'absetzen' });
    } else if (wurf > 0.99 && haengtFest(daten, spiel.stand)) {
      spiel = erzeugeSpiel(daten, null, start);
      nummer++;
      gemacht = [];
    }
  }
  return aufnahmen;
}

const spieleMit = (daten: Inhalte) =>
  [1, 2, 3, 4, 5].flatMap((start) => wildesSpielen(daten, start, 24000).map((a) => ({ ...a, spiel: start * 100000 + a.spiel })));
const aufnahmen = spieleMit(inhalte);

// Beim Nigiri ist es ein Stück auf einen Platz. Drei Stücke auf zwei Plätze kommen nur zum Teil hinüber.
const dreiAufZwei = structuredClone(inhalte);
dreiAufZwei.rezepte.find((r) => r.id === NIGIRI)!.ergibt.stuecke = 3;
dreiAufZwei.balancing.ablage.plaetze[0]!.stuecke = [[23, -16], [37, -16]];

const ablageSpiele = [
  { daten: inhalte, aufnahmen },
  { daten: dreiAufZwei, aufnahmen: spieleMit(dreiAufZwei) },
];
// Reis und Lachs halten weit länger als ein Lauf. Braucht eines gleich alles, werden die Schüsseln leer.
const knapp = structuredClone(inhalte);
for (const bedarf of knapp.rezepte.find((r) => r.id === NIGIRI)!.zutaten) {
  bedarf.menge = knapp.zutaten.zutaten.find((z) => z.id === bedarf.zutat)!.holen;
}
const vorratsSpiele = [
  { daten: inhalte, aufnahmen },
  { daten: knapp, aufnahmen: spieleMit(knapp) },
];

/** Je zwei Stände desselben Spiels, die aufeinander folgen. */
const paare = (liste: Aufnahme[]) => liste.slice(1).flatMap((jetzt, i) => (liste[i]!.spiel === jetzt.spiel ? [[liste[i]!, jetzt] as const] : []));

const rezeptVon = (id: string) => inhalte.rezepte.find((r) => r.id === id);
const durchgangsRezept = (durchgang: NonNullable<Spielstand['durchgang']>) => rezeptDesDurchgangs(durchgang, inhalte.rezepte);
const zutatVon = (id: string) => inhalte.zutaten.zutaten.find((z) => z.id === id);
const fertige = (stand: Spielstand) => stand.durchgang ?? stand.vorDemChef;
const schritte = paare(aufnahmen);

// Architektur, „Was die Regeln nie erzeugen dürfen": je Punkt ein Test über alles, was beim wilden Spielen entsteht.
describe('was die Regeln nie erzeugen dürfen', () => {
  test('das wilde Spielen kommt überall vorbei', () => {
    expect(new Set(aufnahmen.map((a) => a.lage))).toEqual(
      new Set([
        'frei',
        'regalAuf',
        'regal',
        'regalZu',
        'geholt',
        'nachruecken',
        'faechern',
        'eingeraeumt',
        'uebergang',
        'umlegen',
        'handgriff',
        'blueten',
        'ablageHerein',
        'bereit',
        'tellerHinaus',
      ]),
    );
    const ereignisse = aufnahmen.flatMap((a) => a.ereignisse);
    const arten = [
      'regalGeoeffnet',
      'regalGeschlossen',
      'geholt',
      'geschnitten',
      'eingeraeumt',
      'durchgangBegonnen',
      'teilschritt',
      'platzWippt',
      'tuerWippt',
      'fertigesWippt',
    ] as const;
    for (const art of arten) expect(ereignisse.filter((e) => e.art === art).length, art).toBeGreaterThan(5);
    const schnittNoten = new Set(ereignisse.flatMap((e) => (e.art === 'geschnitten' ? [e.note] : [])));
    expect(schnittNoten).toEqual(new Set(['sauber', 'ordentlich', 'eigenwillig']));
    // Schüsseln werden auch wieder leer.
    const geleert = paare(vorratsSpiele[1]!.aufnahmen).filter(([vorher, jetzt]) =>
      vorher.stand.zutatenreihe.some((p, i) => p && !jetzt.stand.zutatenreihe[i]),
    );
    expect(geleert.length).toBeGreaterThan(5);
    // Beim Auflegen aus der Schüssel bleibt nichts liegen, einen Zwischenstand haben nur die anderen Handgriffe.
    const nummern = new Set(
      aufnahmen.flatMap(({ stand: { durchgang } }) => (durchgang?.zwischenstand ? [`${durchgang.sushi} ${durchgang.handgriffe.length}`] : [])),
    );
    expect(nummern).toEqual(new Set(['nigiri 0', 'nigiri 2', 'nigiri 3', 'maki 1', 'maki 3', 'maki 4', 'maki 5', 'maki 6', 'maki 7']));
    for (const rezept of [NIGIRI, MAKI]) {
      expect(ereignisse.filter((e) => e.art === 'durchgangFertig' && e.rezept === rezept).length, rezept).toBeGreaterThan(5);
      const noten = new Set(aufnahmen.flatMap(({ stand }) => (fertige(stand)?.rezept === rezept ? fertige(stand)!.handgriffe.map((h) => h.note) : [])));
      expect(noten, rezept).toEqual(new Set(['sauber', 'ordentlich', 'eigenwillig']));
    }
  });

  test('das wilde Spielen legt ab, auch zum Teil, und versucht es bei vollem Platz', () => {
    for (const spiele of ablageSpiele) {
      const ereignisse = spiele.aufnahmen.flatMap((a) => a.ereignisse);
      expect(ereignisse.filter((e) => e.art === 'abgelegt').length).toBeGreaterThan(5);
      // Wippen beim Loslassen: Das Fertige war über der Ablage, und der Platz war voll.
      const abgewiesen = spiele.aufnahmen.filter((a) => a.eingabe === 'absetzen' && a.ereignisse[0]?.art === 'ablageWippt');
      expect(abgewiesen.length).toBeGreaterThan(5);
    }
    const teile = ablageSpiele[1]!.aufnahmen.filter((a) => a.stand.vorDemChef && a.stand.vorDemChef.stuecke < 3);
    expect(teile.length).toBeGreaterThan(0);
  });

  test('jeder Stand besteht das Schema', () => {
    const ungueltig = [...ablageSpiele, vorratsSpiele[1]!].flatMap((s) => s.aufnahmen).filter(({ stand }) => !Spielstand.safeParse(JSON.parse(JSON.stringify(stand))).success);
    expect(ungueltig).toEqual([]);
  });

  test('ein Rezept, das es nicht gibt', () => {
    const genannt = aufnahmen.flatMap(({ stand }) => [fertige(stand)?.rezept ?? NIGIRI, ...stand.bekannteRezepte]);
    expect([...new Set(genannt)].filter((rezept) => !rezeptVon(rezept))).toEqual([]);
  });

  test('mehr Stücke einer Art auf der Ablage, als ihr Platz Orte hat', () => {
    for (const { daten, aufnahmen } of ablageSpiele) {
      for (const platz of daten.balancing.ablage.plaetze) {
        const meiste = Math.max(...aufnahmen.map(({ stand }) => stand.ablage.filter((s) => rezeptVon(s.rezept)!.sushi === platz.sushi).length));
        expect(meiste).toBeLessThanOrEqual(platz.stuecke.length);
        // Sonst wäre die Grenze nie auf die Probe gestellt.
        expect(meiste, platz.sushi).toBe(platz.stuecke.length);
      }
    }
  });

  test('ein Stück zugleich vor dem Chef und auf der Ablage, oder eines, das verschwindet', () => {
    for (const { aufnahmen } of ablageSpiele) {
      const falsch = aufnahmen.filter(
        ({ stand, gemacht }) => stand.ablage.length + (stand.vorDemChef?.stuecke ?? 0) !== gemacht.length,
      );
      expect(falsch.slice(0, 1)).toEqual([]);
    }
  });

  // Auf die Ablage kommt nur, was ein abgeschlossener Durchgang ergeben hat, mit seiner Qualität.
  test('ein unfertiges Stück auf der Ablage', () => {
    for (const { aufnahmen } of ablageSpiele) {
      for (const { stand, gemacht } of aufnahmen) expect(stand.ablage).toEqual(gemacht.slice(0, stand.ablage.length));
    }
  });

  test('alle Handgriffe fertig, aber noch ein Durchgang', () => {
    for (const { stand } of aufnahmen) {
      if (stand.durchgang) expect(stand.durchgang.handgriffe.length).toBeLessThan(durchgangsRezept(stand.durchgang).handgriffe.length);
      if (stand.vorDemChef) expect(stand.vorDemChef.handgriffe).toHaveLength(rezeptVon(stand.vorDemChef.rezept)!.handgriffe.length);
    }
  });

  test('ein Zwischenstand, der nicht zum Handgriff passt, oder mit falscher Zahl von Markierungen', () => {
    for (const { stand } of aufnahmen) {
      const durchgang = stand.durchgang;
      if (!durchgang?.zwischenstand) continue;
      const handgriff = durchgangsRezept(durchgang).handgriffe[durchgang.handgriffe.length]!;
      expect(durchgang.zwischenstand.geste).toBe(handgriff.geste);
      // Unberührt heißt null: nie ein Zwischenstand aus lauter Nullen.
      if (durchgang.zwischenstand.geste === 'tippen' && handgriff.geste === 'tippen') {
        expect(durchgang.zwischenstand.abstaende).toHaveLength(handgriff.markierungen.length);
        expect(durchgang.zwischenstand.abstaende.some((a) => a !== null)).toBe(true);
      }
      if (durchgang.zwischenstand.geste === 'kreisen') expect(durchgang.zwischenstand.strecke).toBeGreaterThan(0);
      if (durchgang.zwischenstand.geste === 'ausstreichen' && handgriff.geste === 'ausstreichen') {
        const { bedeckt, wegInnen, wegAussen } = durchgang.zwischenstand;
        expect(new Set(bedeckt).size).toBe(bedeckt.length);
        expect(bedeckt.length).toBeLessThan(handgriff.noetig);
        expect(bedeckt.every((nummer) => nummer >= 0 && nummer < handgriff.spalten * handgriff.zeilen)).toBe(true);
        expect(Math.min(wegInnen, wegAussen)).toBeGreaterThanOrEqual(0);
      }
      if (durchgang.zwischenstand.geste === 'rollen' && handgriff.geste === 'rollen') {
        expect(durchgang.zwischenstand.weg).toBeGreaterThan(0);
        expect(durchgang.zwischenstand.weg).toBeLessThan(handgriff.weg);
      }
      if (durchgang.zwischenstand.geste === 'linie' && handgriff.geste === 'linie') {
        const { abstaende, angeschnitten } = durchgang.zwischenstand;
        expect(abstaende.length).toBeLessThan(handgriff.schnitte.length);
        expect(abstaende.length > 0 || angeschnitten !== null).toBe(true);
      }
    }
  });

  test('ein Winkel unter 0 oder über dem nötigen', () => {
    const winkel = aufnahmen.flatMap(({ stand }) => {
      const zwischenstand = stand.durchgang?.zwischenstand;
      return zwischenstand?.geste === 'kreisen' ? [zwischenstand.winkel] : [];
    });
    expect(winkel.length).toBeGreaterThan(0);
    expect(winkel.filter((w) => w < 0 || w > 720)).toEqual([]);
  });

  test('die Note Sauber mit einem Versatz', () => {
    const sauber = aufnahmen.flatMap(({ stand }) => fertige(stand)?.handgriffe.filter((h) => h.note === 'sauber') ?? []);
    expect(sauber.length).toBeGreaterThan(0);
    expect(sauber.filter((h) => h.versatz[0] !== 0 || h.versatz[1] !== 0)).toEqual([]);
  });

  test('ablauf.seit über der Dauer des Abschnitts', () => {
    const { ablauf } = balancing;
    for (const { stand } of aufnahmen) {
      if (!stand.ablauf) continue;
      const dauer = {
        uebergang: ablauf.uebergang,
        umlegen: ablauf.umlegen,
        blueten: (stand.vorDemChef?.blueten ?? 0) * ablauf.bluetenAbstand + ablauf.bluetenStehen,
        ablageHerein: ablauf.ablageHerein,
        tellerHinaus: ablauf.tellerHinaus,
        regalAuf: ablauf.regalAuf,
        regalZu: ablauf.regalZu,
        nachruecken: ablauf.nachruecken,
        faechern: ablauf.faechern,
        eingeraeumt: ablauf.eingeraeumt,
      }[stand.ablauf.art];
      expect(stand.ablauf.seit).toBeLessThanOrEqual(dauer);
    }
  });

  test('eine Zutat, die es nicht gibt', () => {
    const genannt = aufnahmen.flatMap(({ stand }) => [
      ...stand.zutatenreihe.flatMap((p) => p?.zutat ?? []),
      ...stand.bekannteZutaten,
      stand.geholt?.zutat ?? 'reis',
    ]);
    expect([...new Set(genannt)].filter((id) => !zutatVon(id))).toEqual([]);
  });

  test('mehr in einer Schüssel, als die Zutat fasst', () => {
    const inhalt = vorratsSpiele.flatMap((s) => s.aufnahmen).flatMap(({ stand }) => stand.zutatenreihe.flatMap((p) => p ?? []));
    expect(inhalt.length).toBeGreaterThan(0);
    expect(inhalt.filter(({ zutat, menge }) => menge > zutatVon(zutat)!.fasst || menge < 1)).toEqual([]);
  });

  test('zwei Zutaten in einer Schüssel, oder eine Zutat in zwei', () => {
    for (const { aufnahmen } of vorratsSpiele) {
      for (const { stand } of aufnahmen) {
        const belegt = stand.zutatenreihe.flatMap((p) => p?.zutat ?? []);
        expect(new Set(belegt).size).toBe(belegt.length);
      }
      // Eine Schüssel wechselt ihre Zutat nie, ohne dazwischen leer zu sein.
      const gewechselt = paare(aufnahmen).filter(([vorher, jetzt]) =>
        vorher.stand.zutatenreihe.some((p, i) => p && jetzt.stand.zutatenreihe[i] && p.zutat !== jetzt.stand.zutatenreihe[i]!.zutat),
      );
      expect(gewechselt.slice(0, 1)).toEqual([]);
    }
  });

  // Gebucht wird nach den Ereignissen: Herein kommt, was eingeräumt wurde, hinaus geht, was ein Sushi braucht. Nur der
  // Haufen Reis beim Maki meldet keines, er zählt, sobald er auf dem Blatt liegt.
  test('eine Zutat, die verloren geht oder doppelt entsteht', () => {
    for (const { daten, aufnahmen } of vorratsSpiele) {
      const rezept = (id: string) => daten.rezepte.find((r) => r.id === id)!;
      const bedarf = (id: string, zutat: string) => rezept(id).zutaten.find((b) => b.zutat === zutat)!.menge;
      let spiel = -1;
      let soll: Record<string, number> = {};
      let haufenLag = false;
      for (const aufnahme of aufnahmen) {
        if (aufnahme.spiel !== spiel) [spiel, soll, haufenLag] = [aufnahme.spiel, { reis: 0, lachs: 0, nori: 0 }, false];
        for (const e of aufnahme.ereignisse) {
          if (e.art === 'eingeraeumt') soll[e.zutat] = Math.min(soll[e.zutat]! + zutatVon(e.zutat)!.holen, zutatVon(e.zutat)!.fasst);
          if (e.art === 'durchgangBegonnen') {
            const erste = daten.rezepte.find((r) => r.sushi === e.sushi)!.zutaten[0]!;
            soll[erste.zutat]! -= erste.menge;
          }
          if (e.art === 'handgriffFertig' && e.handgriff === 'fisch-auflegen') soll.lachs! -= bedarf(NIGIRI, 'lachs');
          if (e.art === 'handgriffFertig' && e.handgriff === 'lachs-hinlegen') soll.lachs! -= bedarf(MAKI, 'lachs');
        }
        const haufenLiegt = aufnahme.stand.durchgang?.zwischenstand?.geste === 'ausstreichen';
        if (haufenLiegt && !haufenLag) soll.reis! -= bedarf(MAKI, 'reis');
        haufenLag = haufenLiegt;
        for (const [zutat, menge] of Object.entries(soll)) {
          expect(aufnahme.stand.zutatenreihe.find((p) => p?.zutat === zutat)?.menge ?? 0, zutat).toBe(menge);
        }
      }
    }
  });

  test('eine geholte Zutat verschwindet ohne Einräumen, ein Durchgang ohne fertiges Sushi', () => {
    for (const [vorher, jetzt] of schritte) {
      if (vorher.stand.geholt && jetzt.stand.geholt?.zutat !== vorher.stand.geholt.zutat) {
        expect(vorher.lage).toBe('eingeraeumt');
        expect(jetzt.stand.geholt).toBeNull();
      }
      if (vorher.stand.durchgang && !jetzt.stand.durchgang) expect(jetzt.stand.vorDemChef).not.toBeNull();
    }
  });

  test('mehr als eines von offenem Regal, geholter Zutat, Durchgang und Fertigem', () => {
    const zuviel = aufnahmen.filter(
      ({ stand }) => [stand.regalOffen, stand.geholt, stand.durchgang, stand.vorDemChef].filter(Boolean).length > 1,
    );
    expect(zuviel.slice(0, 1)).toEqual([]);
  });

  test('mehr Schnitte als nötig, oder ein angefangener Schnitt, der keiner ist', () => {
    const { linieGreifabstand } = balancing.gesten;
    let angefangen = 0;
    for (const { stand } of aufnahmen) {
      if (!stand.geholt) continue;
      const { holen, schneiden } = zutatVon(stand.geholt.zutat)!;
      const noetig = schneiden ? holen - 1 : 0;
      expect(stand.geholt.schnitte).toBeLessThanOrEqual(noetig);
      const schnitt = stand.geholt.angeschnitten;
      if (!schnitt) continue;
      angefangen++;
      expect(stand.geholt.schnitte).toBeLessThan(noetig);
      expect(schnitt.von).toBeGreaterThanOrEqual(0);
      expect(schnitt.bis).toBeLessThanOrEqual(1);
      expect(schnitt.bis).toBeGreaterThan(schnitt.von);
      expect(schnitt.bis - schnitt.von).toBeLessThan(1);
      expect(schnitt.abstandssumme).toBeGreaterThanOrEqual(0);
      expect(schnitt.abstandssumme).toBeLessThanOrEqual((schnitt.bis - schnitt.von) * linieGreifabstand + 1e-9);
    }
    expect(angefangen).toBeGreaterThan(0);
  });

  test('eine Sorte vor dem Belag, keine danach, oder eine von anderer Art', () => {
    for (const { stand } of aufnahmen) {
      if (!stand.durchgang) continue;
      const { sushi, rezept, handgriffe } = stand.durchgang;
      expect(rezept === null).toBe(handgriffe.length <= sortenhandgriff(durchgangsRezept(stand.durchgang)));
      if (rezept !== null) expect(rezeptVon(rezept)!.sushi).toBe(sushi);
    }
  });

  test('ein Maki ohne fertigen Handgriff, oder Nori auf einem anderen als seinem Platz', () => {
    for (const { stand } of vorratsSpiele.flatMap((s) => s.aufnahmen)) {
      if (stand.durchgang?.sushi === 'maki') expect(stand.durchgang.handgriffe.length).toBeGreaterThan(0);
      stand.zutatenreihe.forEach((inhalt, platz) => {
        if (inhalt) expect(inhalt.zutat === 'nori').toBe(platz === NORI_PLATZ);
      });
    }
  });

  test('umlegen ohne einen Zwischenstand mit fertigem Schnitt', () => {
    const umgelegt = aufnahmen.filter((a) => a.lage === 'umlegen');
    expect(umgelegt.length).toBeGreaterThan(0);
    for (const { stand } of umgelegt) {
      const zwischenstand = stand.durchgang?.zwischenstand;
      expect(zwischenstand?.geste === 'linie' && zwischenstand.abstaende.length > 0).toBe(true);
    }
  });
});
