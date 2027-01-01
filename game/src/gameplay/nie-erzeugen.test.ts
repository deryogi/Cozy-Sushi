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
  sitztFest,
} from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';
import {
  beimGast,
  hole,
  LACHS_PLATZ,
  macheMaki,
  macheNigiri,
  MAKI,
  makiHandgriff,
  makiVorrat,
  NIGIRI,
  NORI_PLATZ,
  raeumeEin,
  REIS_PLATZ,
  schneideFertig,
  tippeGast,
  zug,
} from './spielen.probe.ts';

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
/**
 * `gemacht`: jedes Stück, das in diesem Spiel bisher fertig wurde, in der Reihenfolge des Fertigwerdens.
 * `beimGast`: jedes, das bisher bei einem Gast angekommen oder zu ihm unterwegs war, auch bei längst gegangenen.
 */
type Aufnahme = {
  /** Zählt die Spiele eines Laufs: Nur Stände desselben Spiels folgen aufeinander. */
  spiel: number;
  eingabe: Eingabe['art'] | null;
  ereignisse: Ereignis[];
  stand: Spielstand;
  lage: Lage;
  gemacht: Stueck[];
  beimGast: Stueck[];
};

/**
 * Wildes Spielen: Tipps, Züge, Kreise, Schnitte, Striche über den Reis, Wische zum Rollen, Abbrüche und Zeitschritte in zufälliger Reihenfolge, oft in der Nähe
 * dessen, worauf es ankommt, oft daneben. Dazwischen schiebt es den Gästen Stücke hin, tippt sie an und lässt sie essen.
 * Nach jedem Aufruf wird der Stand festgehalten.
 */
function wildesSpielen(daten: Inhalte, start: number, schritte: number, kocht = false): Aufnahme[] {
  const zufall = zufallsfolge(start);
  // Wer kocht, fängt mit vollem Vorrat an und macht zwischendurch ein Sushi richtig, damit die Gäste satt werden.
  const vorher = kocht ? { ...makiVorrat(daten), zufall: start, plaetze: neuerSpielstand(daten, start).plaetze } : null;
  const spiel: Spiel = erzeugeSpiel(daten, vorher, start);
  let gemacht: Stueck[] = [];
  let beimGast: Stueck[] = [];
  let plaetze = spiel.stand.plaetze;
  const aufnahmen: Aufnahme[] = [];
  const merke = (ereignisse: Ereignis[], eingabe: Eingabe['art'] | null = null) => {
    for (const e of ereignisse) {
      if (e.art !== 'durchgangFertig') continue;
      const { stuecke } = daten.rezepte.find((r) => r.id === e.rezept)!.ergibt;
      gemacht = [...gemacht, ...Array.from({ length: stuecke }, () => ({ rezept: e.rezept, qualitaet: e.qualitaet }))];
    }
    // Was neu bei einem Gast liegt, hängt hinten an seiner Liste.
    spiel.stand.plaetze.forEach((platz, i) => {
      const vorher = plaetze[i]!;
      if (platz.zustand !== 'sitzt') return;
      const neue = platz.stuecke.slice(vorher.zustand === 'sitzt' ? vorher.stuecke.length : 0);
      if (neue.length) beimGast = [...beimGast, ...neue.map(({ rezept, qualitaet }) => ({ rezept, qualitaet }))];
    });
    plaetze = spiel.stand.plaetze;
    aufnahmen.push({ spiel: start, eingabe, ereignisse, stand: spiel.stand, lage: lage(spiel.stand), gemacht, beimGast });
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

  const { hocker } = daten.balancing.gaeste;
  /** Ein Zug vom Teller oder von der Ablage zu einem Gast, manchmal zu kurz, in die Mitte oder abgebrochen. */
  const bediene = () => {
    const orte = ablage.plaetze.flatMap((p) => p.stuecke);
    const von = wuerfel<Ort>([teller.ort, teller.ort, ...orte]);
    const x = wuerfel([...hocker.map((h) => h.brett[0]), 0, zufall() * 80 - 40]);
    gib({ art: 'aufsetzen', ort: nahe(von) });
    gib({ art: 'ziehen', ort: [x + zufall() * 10 - 5, von[1] + wuerfel([8, 20, 30, 45])] });
    // Während der Finger liegt, essen und gehen die Gäste weiter.
    if (zufall() < 0.2) warte(wuerfel([0.1, 1, 5]));
    gib({ art: wuerfel(['absetzen', 'absetzen', 'absetzen', 'abbrechen']) });
  };
  const tippeEinenGast = () => {
    const ort = nahe([wuerfel(hocker).brett[0], wuerfel([47, 60, 90])]);
    gib({ art: 'aufsetzen', ort });
    if (zufall() < 0.2) gib({ art: 'ziehen', ort: nahe(ort) });
    gib({ art: 'absetzen' });
  };

  /** Dasselbe Spiel, nur wird jeder Aufruf mitgeschrieben: So spielen die Testhilfen hinein. */
  const mitschrift: Spiel = {
    get stand() {
      return spiel.stand;
    },
    get finger() {
      return spiel.finger;
    },
    get gezogen() {
      return spiel.gezogen;
    },
    eingabe: (eingabe) => {
      gib(eingabe);
      return aufnahmen.at(-1)!.ereignisse;
    },
    vergehen: (sekunden) => {
      warte(sekunden);
      return aufnahmen.at(-1)!.ereignisse;
    },
  };

  /** Ein ganzes Nigiri oder Maki, mit Nachschub aus dem Lager, wenn eine Schüssel zur Neige geht. */
  const koche = () => {
    if (lage(spiel.stand) !== 'frei') return;
    for (const [zutat, platz, noetig] of [['reis', REIS_PLATZ, 4], ['lachs', LACHS_PLATZ, 1], ['nori', NORI_PLATZ, 1]] as const) {
      const inhalt = spiel.stand.zutatenreihe[platz];
      if (inhalt && (inhalt.zutat !== zutat || inhalt.menge >= noetig)) continue;
      hole(daten, mitschrift, zutat);
      if (spiel.stand.geholt) {
        schneideFertig(daten, mitschrift);
        raeumeEin(daten, mitschrift, platz);
      }
    }
    const passt = [['reis', REIS_PLATZ], ['lachs', LACHS_PLATZ], ['nori', NORI_PLATZ]] as const;
    if (!passt.every(([zutat, platz]) => spiel.stand.zutatenreihe[platz]?.zutat === zutat)) return;
    if (zufall() < 0.5) macheNigiri(daten, mitschrift);
    else macheMaki(daten, mitschrift);
  };

  while (aufnahmen.length < schritte) {
    if (kocht && zufall() < 0.02) koche();
    const wurf = zufall();
    const amTisch = zufall();
    if (amTisch < 0.1) bediene();
    else if (amTisch < 0.13) tippeEinenGast();
    else if (amTisch < 0.16) warte(wuerfel([0.5, 1, 3, 3, 10]));
    else if (wurf < 0.2) warte(wuerfel([0, 0.016, 0.1, 0.4, 1, 5]));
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
    }
  }
  return aufnahmen;
}

const spieleMit = (daten: Inhalte) => [1, 2, 3, 4, 5].flatMap((start) => wildesSpielen(daten, start, 30000));
const aufnahmen = spieleMit(inhalte);
const gastSpiele = [1, 2, 3, 4, 5].flatMap((start) => wildesSpielen(inhalte, start + 10, 20000, true));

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

function spielerTippt(spiel: Spiel, platz: number): Ereignis[] {
  return tippeGast(inhalte, spiel, platz);
}

/** Je zwei Stände desselben Spiels, die aufeinander folgen. */
const paare = (liste: Aufnahme[]) => liste.slice(1).flatMap((jetzt, i) => (liste[i]!.spiel === jetzt.spiel ? [[liste[i]!, jetzt] as const] : []));

const rezeptVon = (id: string) => inhalte.rezepte.find((r) => r.id === id);
const durchgangsRezept = (durchgang: NonNullable<Spielstand['durchgang']>) => rezeptDesDurchgangs(durchgang, inhalte.rezepte);
const zutatVon = (id: string) => inhalte.zutaten.zutaten.find((z) => z.id === id);
const fertige = (stand: Spielstand) => stand.durchgang ?? stand.vorDemChef;
const schritte = paare(aufnahmen);
const gastSchritte = paare(gastSpiele);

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
  });

  test('mit Gästen: richtiges und falsches Essen, Abwinken, Zahlen und Nachkommen', () => {
    const ereignisse = gastSpiele.flatMap((a) => a.ereignisse);
    for (const art of ['gastKommt', 'bestellt', 'gegeben', 'serviert', 'bedient', 'aufgegessen', 'moechteZahlen', 'abkassiert'] as const) {
      expect(ereignisse.filter((e) => e.art === art).length, art).toBeGreaterThan(5);
    }
    // Vom Teller und von der Ablage, und auch abgewinkt wird.
    const gegeben = new Set(ereignisse.flatMap((e) => (e.art === 'gegeben' ? [`${e.von} ${e.falsch}`] : [])));
    expect(gegeben).toEqual(new Set(['teller false', 'teller true', 'ablage false', 'ablage true']));
    expect(ereignisse.filter((e) => e.art === 'winktAb').length).toBeGreaterThan(0);
    // Beide Hocker werden mehr als einmal neu besetzt.
    for (const platz of [0, 1]) {
      expect(ereignisse.filter((e) => e.art === 'abkassiert' && e.platz === platz).length, `${platz}`).toBeGreaterThan(5);
    }
  });

  test('das wilde Spielen schneidet mit jeder Note, leert Schüsseln und macht beide Sorten mit jeder Note', () => {
    const ereignisse = aufnahmen.flatMap((a) => a.ereignisse);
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
    // Bewirkt ein Aufruf nichts, ist es derselbe Stand wie davor. Jeden prüft der Test einmal.
    const staende = new Set([...ablageSpiele.flatMap((s) => s.aufnahmen), ...vorratsSpiele[1]!.aufnahmen, ...gastSpiele].map((a) => a.stand));
    const ungueltig = [...staende].filter((stand) => !Spielstand.safeParse(JSON.parse(JSON.stringify(stand))).success);
    expect(ungueltig).toEqual([]);
  }, 60_000);

  test('ein Rezept, das es nicht gibt', () => {
    const genannt = aufnahmen.flatMap(({ stand }) => [fertige(stand)?.rezept ?? NIGIRI, ...stand.bekannteRezepte]);
    expect([...new Set(genannt)].filter((rezept) => !rezeptVon(rezept))).toEqual([]);
  });

  test('mehr Stücke einer Art auf der Ablage, als ihr Platz Orte hat', () => {
    for (const { daten, aufnahmen } of ablageSpiele) {
      for (const platz of daten.balancing.ablage.plaetze) {
        const meiste = aufnahmen.reduce((bisher, { stand }) => Math.max(bisher, stand.ablage.filter((s) => rezeptVon(s.rezept)!.sushi === platz.sushi).length), 0);
        expect(meiste).toBeLessThanOrEqual(platz.stuecke.length);
        // Sonst wäre die Grenze nie auf die Probe gestellt.
        expect(meiste, platz.sushi).toBe(platz.stuecke.length);
      }
    }
  });

  // Gezählt wird jedes Stück mit Sorte und Qualität, von der Herstellung bis zum Gast.
  test('ein Stück, das zwischen Teller, Ablage und Gast verschwindet oder doppelt ist', () => {
    const sortiert = (stuecke: Stueck[]) => stuecke.map(({ rezept, qualitaet }) => `${rezept} ${qualitaet}`).sort();
    for (const aufnahmen of [...ablageSpiele.map((s) => s.aufnahmen), gastSpiele]) {
      let geprueft: Aufnahme | null = null;
      for (const aufnahme of aufnahmen) {
        const { stand, gemacht, beimGast } = aufnahme;
        // Nur wenn sich etwas getan hat, sonst stimmt es wie davor.
        if (geprueft?.stand === stand && geprueft.gemacht === gemacht) continue;
        geprueft = aufnahme;
        const vorDemChef = stand.vorDemChef
          ? Array.from({ length: stand.vorDemChef.stuecke }, () => ({ rezept: stand.vorDemChef!.rezept, qualitaet: stand.vorDemChef!.qualitaet }))
          : [];
        expect(stand.ablage.length + vorDemChef.length + beimGast.length).toBe(gemacht.length);
        expect(sortiert([...stand.ablage, ...vorDemChef, ...beimGast])).toEqual(sortiert(gemacht));
      }
    }
  }, 60_000);

  // Auf die Ablage kommt nur, was ein abgeschlossener Durchgang ergeben hat, mit seiner Qualität, und in dieser
  // Reihenfolge. Nur so ist das erste einer Sorte das, das am längsten liegt.
  test('ein unfertiges Stück auf der Ablage, oder eines, das sich vordrängt', () => {
    for (const { aufnahmen } of ablageSpiele) {
      for (const { stand, gemacht } of aufnahmen) {
        let stelle = 0;
        const fehlt = stand.ablage.find(({ rezept, qualitaet }) => {
          while (stelle < gemacht.length && (gemacht[stelle]!.rezept !== rezept || gemacht[stelle]!.qualitaet !== qualitaet)) stelle++;
          return stelle++ >= gemacht.length;
        });
        expect(fehlt).toBeUndefined();
      }
    }
  });

  test('ein Gast verliert ein Stück, bekommt eines dazu, ohne dass gegeben wurde, oder zahlt, bevor alles gegessen ist', () => {
    for (const [vorher, jetzt] of [...schritte, ...gastSchritte]) {
      // Bewirkt ein Aufruf nichts, ist es derselbe Stand wie davor.
      if (vorher.stand === jetzt.stand) continue;
      jetzt.stand.plaetze.forEach((platz, i) => {
        const alt = vorher.stand.plaetze[i]!;
        const gegeben = jetzt.ereignisse.reduce((summe, e) => summe + (e.art === 'gegeben' && e.platz === i ? e.stuecke : 0), 0);
        if (platz.zustand === 'sitzt') {
          const bisher = alt.zustand === 'sitzt' ? alt.stuecke : [];
          expect(platz.stuecke.length).toBe(bisher.length + gegeben);
          bisher.forEach((stueck, n) => {
            expect(platz.stuecke[n]).toMatchObject({ rezept: stueck.rezept, qualitaet: stueck.qualitaet, anteil: stueck.anteil });
            if (stueck.gegessen) expect(platz.stuecke[n]!.gegessen).toBe(true);
          });
          if (alt.zustand === 'sitzt') expect(platz.bestellung).toEqual(alt.bestellung);
        } else {
          expect(gegeben).toBe(0);
        }
        // Wer geht vom Sitzen zum Zahlen, hat in diesem Schritt höchstens noch das letzte Stück vor sich gehabt.
        if (alt.zustand === 'sitzt' && platz.zustand !== 'sitzt') expect(platz.zustand).toBe('zahlt');
      });
    }
  }, 60_000);

  test('mehr Stücke einer Art auf einem Servierbrett, als es Orte hat, und mehr Falsches, als ein Gast nimmt', () => {
    const { servierbrett, falsches } = balancing.gaeste;
    for (const { stand } of [...aufnahmen, ...gastSpiele]) {
      for (const platz of stand.plaetze) {
        if (platz.zustand !== 'sitzt') continue;
        for (const { sushi, stuecke } of servierbrett.plaetze) {
          const liegen = platz.stuecke.filter((s) => !s.gegessen && rezeptVon(s.rezept)!.sushi === sushi).length;
          expect(liegen).toBeLessThanOrEqual(stuecke.length);
        }
      }
    }
    // Über das Höchste hinaus geht es nur, wenn der Spieler sonst festsäße.
    for (const [vorher, jetzt] of [...schritte, ...gastSchritte]) {
      for (const e of jetzt.ereignisse) {
        if (e.art !== 'gegeben' || !e.falsch) continue;
        const alt = vorher.stand.plaetze[e.platz]!;
        const bisher = alt.zustand === 'sitzt' ? alt.stuecke.filter((s) => s.anteil !== null).length : 0;
        if (bisher >= falsches.hoechstens) expect(sitztFest(vorher.stand, inhalte)).toBe(true);
      }
    }
  });

  test('Geld, das ohne Abkassieren kommt oder je weniger wird', () => {
    for (const [vorher, jetzt] of [...schritte, ...gastSchritte]) {
      const kassiert = jetzt.ereignisse.reduce((summe, e) => summe + (e.art === 'abkassiert' ? e.preis + e.trinkgeld : 0), 0);
      expect(jetzt.stand.geld - vorher.stand.geld).toBe(kassiert);
      expect(kassiert).toBeGreaterThanOrEqual(0);
    }
    expect(gastSpiele.at(-1)!.stand.geld).toBeGreaterThan(0);
  }, 60_000);

  // Der Platz behält seinen Gast vom Eintreten bis zur Tür.
  test('zwei Gäste auf einem Hocker oder zwei zugleich im Eingang', () => {
    const { eingangAbstand } = balancing.gaeste;
    let zeit = 0;
    const zuletzt = new Map<number, number>();
    for (const [vorher, jetzt] of [...schritte, ...gastSchritte]) {
      jetzt.stand.plaetze.forEach((platz, i) => {
        const alt = vorher.stand.plaetze[i]!;
        if (platz.zustand === 'kommt' && alt.zustand !== 'kommt') expect(alt.zustand).toBe('leer');
        if (alt.zustand !== 'leer' && platz.zustand !== 'leer') expect(platz.gast).toBe(alt.gast);
      });
      expect(jetzt.stand.plaetze).toHaveLength(balancing.gaeste.hocker.length);
    }
    // Wer eintritt oder hinausgegangen ist, hält den Eingang frei. In diesem Lauf mit Uhr nachgerechnet.
    for (const start of [1, 2, 3]) {
      const spiel = erzeugeSpiel(inhalte, null, start);
      zeit = 0;
      zuletzt.clear();
      let letzter = -Infinity;
      let davor = spiel.stand.plaetze;
      for (let schritt = 0; schritt < 20000; schritt++) {
        const ereignisse = spiel.vergehen(0.05);
        zeit += 0.05;
        spiel.stand.plaetze.forEach((platz, i) => {
          const amEingang = ereignisse.some((e) => e.art === 'gastKommt' && e.platz === i) || (davor[i]!.zustand === 'geht' && platz.zustand === 'leer');
          if (!amEingang) return;
          expect(zeit - letzter).toBeGreaterThanOrEqual(eingangAbstand - 0.06);
          letzter = zeit;
        });
        davor = spiel.stand.plaetze;
        // Wer zahlen möchte, wird gleich abkassiert, so kommen und gehen viele.
        spiel.stand.plaetze.forEach((platz, i) => {
          if (platz.zustand === 'zahlt') spielerTippt(spiel, i);
        });
      }
    }
  }, 60_000);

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

/**
 * Spielt von `stand` aus wie jemand, der nur den Platz vor sich frei bekommen will: ablegen, allen Gästen hinschieben,
 * was da ist, zahlen lassen, warten. null, wenn das nach `hoechstens` Sekunden nicht gelungen ist, sonst die Sekunden.
 */
function machtFrei(daten: Inhalte, stand: Spielstand, hoechstens: number): number | null {
  const spiel = erzeugeSpiel(daten, stand, 1);
  const { teller, ablage, gesten, gaeste } = daten.balancing;
  const aufDieAblage: Ort = [ablage.ort[0], ablage.ort[1] - gesten.ablegenSchwebehoehe];
  const orte = [teller.ort, ...ablage.plaetze.flatMap((p) => p.stuecke)];
  for (let sekunden = 0; sekunden <= hoechstens; sekunden++) {
    spiel.eingabe({ art: 'abbrechen' });
    spiel.stand.plaetze.forEach((platz, i) => {
      if (platz.zustand === 'zahlt') tippeGast(daten, spiel, i);
    });
    if (spiel.stand.vorDemChef) zug(spiel, teller.ort, aufDieAblage);
    for (const von of orte) for (let i = 0; i < gaeste.hocker.length; i++) zug(spiel, von, beimGast(daten, i));
    if (!spiel.stand.vorDemChef) return sekunden;
    spiel.vergehen(1);
  }
  return null;
}

describe('man sitzt nie fest', () => {
  // Nachkommen (höchstens 15 Sekunden), essen und Blockaden: reichlich bemessen.
  test('aus jedem erreichten Stand mit Fertigem vor dem Chef wird der Platz wieder frei', () => {
    let eng = 0;
    for (const { daten, aufnahmen } of [...ablageSpiele, { daten: inhalte, aufnahmen: gastSpiele }]) {
      const mitFertigem = [...new Set(aufnahmen.map((a) => a.stand))].filter((stand) => stand.vorDemChef);
      // Jeden Stand zu spielen dauert zu lange: jeder dreißigste, und jeder, in dem der Spieler gerade festsitzt.
      const probe = mitFertigem.filter((stand, i) => i % 30 === 0 || (i % 5 === 0 && sitztFest(stand, daten)));
      for (const stand of probe) {
        if (sitztFest(stand, daten)) eng++;
        expect(machtFrei(daten, stand, 120), JSON.stringify(stand)).not.toBeNull();
      }
    }
    expect(eng).toBeGreaterThan(5);
  }, 120_000);
});
