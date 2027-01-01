import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Ereignis, lage, type Spiel } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  bisErSitzt,
  bogen,
  fahre,
  geladen,
  halbiere,
  hole,
  LACHS_PLATZ,
  legeAb,
  legeHaufen,
  legeNori,
  legeScheibe,
  legeStreifen,
  macheNigiri,
  mitGaesten,
  MAKI,
  NORI_PLATZ,
  NIGIRI,
  nimmReis,
  raeumeEin,
  REIS_PLATZ,
  richteAn,
  rolle,
  schneideFertig,
  schneideLachs,
  schuessel,
  tippe,
  tippeGast,
  verstreiche,
  vomTellerZu,
  vonDerAblageZu,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { ablauf, teller, ablage } = inhalte.balancing;

// Der ganze Weg aus Design 2.9 und 2.4, vom ersten Öffnen bis aufs Brettchen, nur mit Fingereingaben und Zeit.
describe('vom leeren Spiel bis zum Nigiri auf dem Brettchen', () => {
  test('holen, schneiden, einräumen, Reis nehmen, Nigiri machen, ablegen', () => {
    const spiel: Spiel = erzeugeSpiel(inhalte, null, 1);
    const ereignisse: Ereignis['art'][] = [];
    const merke = (neue: Ereignis[]) => {
      ereignisse.push(...neue.map((e) => e.art));
      expect(geladen(spiel)).toEqual(spiel.stand);
    };

    merke(hole(inhalte, spiel, 'reis'));
    merke(raeumeEin(inhalte, spiel, REIS_PLATZ));
    merke(hole(inhalte, spiel, 'lachs'));
    merke(schneideFertig(inhalte, spiel));
    merke(raeumeEin(inhalte, spiel, LACHS_PLATZ));
    expect(lage(spiel.stand)).toBe('frei');
    expect(spiel.stand.zutatenreihe).toEqual([{ zutat: 'reis', menge: 20 }, { zutat: 'lachs', menge: 8 }, null, null]);
    expect(spiel.stand.bekannteZutaten).toEqual(['reis', 'lachs']);

    merke(nimmReis(inhalte, spiel));
    spiel.vergehen(ablauf.uebergang);
    merke(fahre(spiel, bogen(0, 725)));
    merke(spiel.eingabe({ art: 'absetzen' }));
    spiel.vergehen(ablauf.uebergang);
    merke(legeAb(inhalte, spiel, schuessel(inhalte, LACHS_PLATZ), [0, 10]));
    spiel.vergehen(ablauf.uebergang);
    merke(tippe(spiel, [-10, 0]));
    merke(tippe(spiel, [10, 0]));
    spiel.vergehen(ablauf.uebergang);
    merke(legeAb(inhalte, spiel, [0, -26], teller.ort));
    spiel.vergehen(100);
    merke(zug(spiel, teller.ort, [ablage.ort[0], ablage.ort[1] - inhalte.balancing.gesten.ablegenSchwebehoehe]));
    spiel.vergehen(ablauf.tellerHinaus);

    expect(ereignisse).toEqual([
      'regalGeoeffnet',
      'geholt',
      'eingeraeumt',
      'regalGeoeffnet',
      'geholt',
      ...Array(7).fill('geschnitten'),
      'eingeraeumt',
      'durchgangBegonnen',
      'handgriffFertig',
      'handgriffFertig',
      'teilschritt',
      'teilschritt',
      'handgriffFertig',
      'handgriffFertig',
      'durchgangFertig',
      'abgelegt',
    ]);
    expect(lage(spiel.stand)).toBe('frei');
    expect(spiel.stand).toMatchObject({
      zutatenreihe: [{ zutat: 'reis', menge: 19 }, { zutat: 'lachs', menge: 7 }, null, null],
      ablage: [{ rezept: NIGIRI, qualitaet: 100 }],
      geholt: null,
      durchgang: null,
      vorDemChef: null,
    });
  });
});

// Design 2.5, M1 bis M6: vom leeren Spiel bis zu den 8 Maki auf der Ablage.
describe('vom leeren Spiel bis zum Maki auf dem Brettchen', () => {
  test('Nori holen, hinlegen, Reis verteilen, Lachs hinlegen, schneiden, einlegen, rollen, dreimal halbieren, ablegen', () => {
    const spiel: Spiel = erzeugeSpiel(inhalte, null, 1);
    const ereignisse: Ereignis['art'][] = [];
    const merke = (neue: Ereignis[]) => {
      ereignisse.push(...neue.map((e) => e.art));
      expect(geladen(spiel)).toEqual(spiel.stand);
    };
    const weiter = () => spiel.vergehen(ablauf.uebergang);

    hole(inhalte, spiel, 'reis');
    raeumeEin(inhalte, spiel, REIS_PLATZ);
    hole(inhalte, spiel, 'lachs');
    schneideFertig(inhalte, spiel);
    raeumeEin(inhalte, spiel, LACHS_PLATZ);
    merke(hole(inhalte, spiel, 'nori'));
    merke(raeumeEin(inhalte, spiel, NORI_PLATZ));
    expect(spiel.stand.zutatenreihe[NORI_PLATZ]).toEqual({ zutat: 'nori', menge: 10 });

    merke(legeNori(inhalte, spiel));
    weiter();
    merke(legeHaufen(inhalte, spiel));
    merke(verstreiche(inhalte, spiel));
    weiter();
    merke(legeScheibe(inhalte, spiel));
    weiter();
    merke(schneideLachs(inhalte, spiel));
    weiter();
    merke(legeStreifen(inhalte, spiel));
    weiter();
    merke(rolle(inhalte, spiel));
    weiter();
    merke(halbiere(inhalte, spiel));
    merke(halbiere(inhalte, spiel));
    merke(halbiere(inhalte, spiel));
    weiter();
    merke(richteAn(inhalte, spiel));
    spiel.vergehen(100);
    expect(spiel.stand.vorDemChef).toMatchObject({ rezept: MAKI, stuecke: 8, qualitaet: 100 });
    merke(zug(spiel, teller.ort, [ablage.ort[0], ablage.ort[1] - inhalte.balancing.gesten.ablegenSchwebehoehe]));
    spiel.vergehen(ablauf.tellerHinaus);

    expect(ereignisse).toEqual([
      'regalGeoeffnet',
      'geholt',
      'eingeraeumt',
      'durchgangBegonnen',
      'handgriffFertig',
      'handgriffFertig',
      'handgriffFertig',
      'teilschritt',
      'handgriffFertig',
      'handgriffFertig',
      'teilschritt',
      'teilschritt',
      'teilschritt',
      'handgriffFertig',
      'teilschritt',
      'teilschritt',
      'teilschritt',
      'handgriffFertig',
      'handgriffFertig',
      'durchgangFertig',
      'abgelegt',
    ]);
    expect(lage(spiel.stand)).toBe('frei');
    expect(spiel.stand).toMatchObject({
      zutatenreihe: [{ zutat: 'reis', menge: 16 }, { zutat: 'lachs', menge: 7 }, null, { zutat: 'nori', menge: 9 }],
      ablage: Array(8).fill({ rezept: MAKI, qualitaet: 100 }),
      durchgang: null,
      vorDemChef: null,
    });
  });
});

// Design 2.7: der ganze Besuch, vom leeren Hocker bis zum nächsten Gast, nur mit Fingereingaben und Zeit.
describe('vom ersten Gast bis zum nächsten', () => {
  test('er kommt, bestellt, bekommt seine zwei Nigiri, isst, zahlt, geht, und ein neuer kommt', () => {
    const { gaeste, geld } = inhalte.balancing;
    const spiel = mitGaesten(inhalte);
    const ereignisse: Ereignis[] = [];
    const merke = (neue: Ereignis[]) => {
      ereignisse.push(...neue);
      expect(geladen(spiel)).toEqual(spiel.stand);
    };

    merke(bisErSitzt(inhalte, spiel));
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'sitzt', gast: gaeste.arten[0], bestellung: gaeste.ersteBestellungen[0] });
    // Das erste Nigiri wartet auf der Ablage, das zweite liegt auf dem Teller.
    macheNigiri(inhalte, spiel);
    merke(zug(spiel, teller.ort, [ablage.ort[0], ablage.ort[1] - inhalte.balancing.gesten.ablegenSchwebehoehe]));
    spiel.vergehen(ablauf.tellerHinaus);
    macheNigiri(inhalte, spiel);
    merke(vomTellerZu(inhalte, spiel, 0));
    merke(spiel.vergehen(gaeste.hinuebergleiten));
    merke(vonDerAblageZu(inhalte, spiel, ablage.ort, 0));
    merke(spiel.vergehen(gaeste.hinuebergleiten));
    merke(spiel.vergehen(gaeste.freuen + 2 * gaeste.essen));
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'zahlt' });
    expect(spiel.stand.geld).toBe(0);
    merke(tippeGast(inhalte, spiel, 0));
    const { grundpreis } = inhalte.rezepte.find((rezept) => rezept.id === NIGIRI)!.ergibt;
    expect(spiel.stand.geld).toBeGreaterThanOrEqual(2 * Math.round((grundpreis * (geld.sockel + (100 - geld.sockel))) / 100));
    merke(spiel.vergehen(gaeste.winken + gaeste.hinausgehen));
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'leer' });
    merke(bisErSitzt(inhalte, spiel));

    const amErsten = ereignisse.filter((e) => 'platz' in e && e.platz === 0).map((e) => e.art);
    expect(amErsten).toEqual([
      'gastKommt',
      'bestellt',
      'gegeben',
      'serviert',
      'gegeben',
      'serviert',
      'bedient',
      'aufgegessen',
      'aufgegessen',
      'moechteZahlen',
      'abkassiert',
      'gastKommt',
      'bestellt',
    ]);
  });
});
