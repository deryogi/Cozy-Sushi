import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Eingabe, lage, type Lage, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import { NIGIRI } from './spielen.probe.ts';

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

type Aufnahme = { stand: Spielstand; lage: Lage };

/**
 * Wildes Spielen: Tipps, Züge, Kreise, Abbrüche und Zeitschritte in zufälliger Reihenfolge, oft in der Nähe dessen,
 * worauf es ankommt, oft daneben. Nach jedem Aufruf wird der Stand festgehalten. Liegt Fertiges vor dem Chef,
 * beginnt ein neues Spiel, denn ohne Ablage geht es dort nicht weiter.
 */
function wildesSpielen(start: number, schritte: number): Aufnahme[] {
  const zufall = zufallsfolge(start);
  let spiel: Spiel = erzeugeSpiel(inhalte, null, start);
  const aufnahmen: Aufnahme[] = [];
  const merke = () => aufnahmen.push({ stand: spiel.stand, lage: lage(spiel.stand) });
  const gib = (eingabe: Eingabe) => {
    spiel.eingabe(eingabe);
    merke();
  };
  const warte = (sekunden: number) => {
    spiel.vergehen(sekunden);
    merke();
  };
  const wuerfel = <T>(liste: T[]): T => liste[Math.floor(zufall() * liste.length)]!;
  const irgendwo = (): Ort => [zufall() * 140 - 70, zufall() * 120 - 60];
  const ziel = (): Ort => {
    const [x, y] = wuerfel<Ort>([[0, -30], [0, -26], [0, 10], [0, 0], [0, 6], [-10, 0], [10, 0], irgendwo()]);
    return [x + zufall() * 16 - 8, y + zufall() * 16 - 8];
  };
  while (aufnahmen.length < schritte) {
    const wurf = zufall();
    if (wurf < 0.06) gib({ art: 'durchgangBeginnen', rezept: wuerfel([NIGIRI, NIGIRI, 'gurken-maki', 'nichts']) });
    else if (wurf < 0.25) warte(wuerfel([0, 0.016, 0.1, 0.4, 1, 5]));
    else if (wurf < 0.45) gib({ art: 'aufsetzen', ort: ziel() });
    else if (wurf < 0.6) gib({ art: 'absetzen' });
    else if (wurf < 0.64) gib({ art: 'abbrechen' });
    else if (wurf < 0.9) gib({ art: 'ziehen', ort: ziel() });
    else if (wurf < 0.93) {
      const [radius, anfang, richtung] = [zufall() * 40, zufall() * 6, zufall() < 0.5 ? -1 : 1];
      const kreis = (i: number): Ort => [radius * Math.cos(anfang + richtung * i * 0.5), radius * Math.sin(anfang + richtung * i * 0.5)];
      gib({ art: 'aufsetzen', ort: kreis(0) });
      const laenge = Math.floor(zufall() * 60);
      for (let i = 1; i < laenge; i++) gib({ art: 'ziehen', ort: kreis(i) });
    } else if (lage(spiel.stand) === 'bereit') {
      spiel = erzeugeSpiel(inhalte, null, start);
    }
  }
  return aufnahmen;
}

const aufnahmen = [1, 2, 3, 4, 5].flatMap((start) => wildesSpielen(start, 6000));
const rezeptVon = (id: string) => inhalte.rezepte.find((r) => r.id === id);
const fertige = (stand: Spielstand) => stand.durchgang ?? stand.vorDemChef;

// Architektur, „Was die Regeln nie erzeugen dürfen": je Punkt ein Test über alles, was beim wilden Spielen entsteht.
describe('was die Regeln nie erzeugen dürfen', () => {
  test('das wilde Spielen kommt überall vorbei', () => {
    expect(new Set(aufnahmen.map((a) => a.lage))).toEqual(new Set(['frei', 'uebergang', 'handgriff', 'blueten', 'zumRuheplatz', 'bereit']));
    const nummern = new Set(aufnahmen.filter((a) => a.stand.durchgang?.zwischenstand).map((a) => a.stand.durchgang!.handgriffe.length));
    expect(nummern).toEqual(new Set([0, 1, 2, 3]));
    const noten = new Set(aufnahmen.flatMap((a) => fertige(a.stand)?.handgriffe.map((h) => h.note) ?? []));
    expect(noten).toEqual(new Set(['sauber', 'ordentlich', 'eigenwillig']));
  });

  test('jeder Stand besteht das Schema', () => {
    const ungueltig = aufnahmen.filter(({ stand }) => !Spielstand.safeParse(JSON.parse(JSON.stringify(stand))).success);
    expect(ungueltig).toEqual([]);
  });

  test('ein Rezept, das es nicht gibt', () => {
    const genannt = aufnahmen.flatMap(({ stand }) => [fertige(stand)?.rezept ?? NIGIRI, ...stand.bekannteRezepte]);
    expect([...new Set(genannt)].filter((rezept) => !rezeptVon(rezept))).toEqual([]);
  });

  test('mehr Stücke einer Sorte auf der Ablage, als ihr Platz Orte hat', () => {
    for (const { stand } of aufnahmen) {
      for (const platz of balancing.ablage.plaetze) {
        expect(stand.ablage.filter((s) => s.rezept === platz.rezept).length).toBeLessThanOrEqual(platz.stuecke.length);
      }
    }
  });

  test('alle Handgriffe fertig, aber noch ein Durchgang', () => {
    for (const { stand } of aufnahmen) {
      if (stand.durchgang) expect(stand.durchgang.handgriffe.length).toBeLessThan(rezeptVon(stand.durchgang.rezept)!.handgriffe.length);
      if (stand.vorDemChef) expect(stand.vorDemChef.handgriffe).toHaveLength(rezeptVon(stand.vorDemChef.rezept)!.handgriffe.length);
    }
  });

  test('ein Zwischenstand, der nicht zum Handgriff passt, oder mit falscher Zahl von Markierungen', () => {
    for (const { stand } of aufnahmen) {
      const durchgang = stand.durchgang;
      if (!durchgang?.zwischenstand) continue;
      const handgriff = rezeptVon(durchgang.rezept)!.handgriffe[durchgang.handgriffe.length]!;
      expect(durchgang.zwischenstand.geste).toBe(handgriff.geste);
      // Unberührt heißt null: nie ein Zwischenstand aus lauter Nullen.
      if (durchgang.zwischenstand.geste === 'tippen' && handgriff.geste === 'tippen') {
        expect(durchgang.zwischenstand.abstaende).toHaveLength(handgriff.markierungen.length);
        expect(durchgang.zwischenstand.abstaende.some((a) => a !== null)).toBe(true);
      }
      if (durchgang.zwischenstand.geste === 'kreisen') expect(durchgang.zwischenstand.strecke).toBeGreaterThan(0);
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
        blueten: (stand.vorDemChef?.blueten ?? 0) * ablauf.bluetenAbstand + ablauf.bluetenStehen,
        zumRuheplatz: ablauf.tellerGleitet,
        tellerHinaus: ablauf.tellerHinaus,
      }[stand.ablauf.art];
      expect(stand.ablauf.seit).toBeLessThanOrEqual(dauer);
    }
  });
});
