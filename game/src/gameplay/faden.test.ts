import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Ereignis, lage, type Spiel } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  amFertigen,
  aufDieAblage,
  bisErSitzt,
  bogen,
  fahre,
  geladen,
  halbiere,
  hole,
  inDenMuell,
  LACHS_PLATZ,
  legeAb,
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
  raeumeTellerAb,
  REIS_PLATZ,
  rolle,
  schneideFertig,
  schneideLachs,
  schuessel,
  stelleTeller,
  tippe,
  tippeGast,
  verstreiche,
  vomChefZu,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { ablauf, gaeste } = inhalte.balancing;

// Der Faden aus Sprint 5, Etappe 2 (Design 2.4 und 2.7), nur mit Fingereingaben und Zeit.
describe('Teller hin, Nigiri zum Gast, kassieren, abräumen, Rest in den Müll', () => {
  test('der ganze Besuch, und danach sind ein Rest und ein angefangenes Nigiri weg', () => {
    const spiel = mitGaesten(inhalte);
    const ereignisse: Ereignis[] = [];
    const merke = (neue: Ereignis[]) => {
      ereignisse.push(...neue);
      expect(geladen(spiel)).toEqual(spiel.stand);
    };
    /** Bringt dem Gast ein Nigiri: machen, ohne Zeit hinüberschieben, ankommen lassen. */
    const bringeNigiri = () => {
      macheNigiri(inhalte, spiel);
      expect(lage(spiel.stand)).toBe('bereit');
      merke(vomChefZu(inhalte, spiel, 0));
      expect(lage(spiel.stand)).toBe('frei');
      merke(spiel.vergehen(gaeste.hinuebergleiten));
    };

    merke(bisErSitzt(inhalte, spiel));
    merke(stelleTeller(inhalte, spiel, 0));
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'sitzt', teller: 'frisch', bestellung: gaeste.ersteBestellungen[0] });
    bringeNigiri();
    bringeNigiri();
    merke(spiel.vergehen(gaeste.freuen + 2 * gaeste.essen));
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'zahlt', teller: 'frisch' });
    merke(tippeGast(inhalte, spiel, 0));
    expect(spiel.stand.geld).toBeGreaterThan(0);
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'geht', teller: 'benutzt' });
    merke(raeumeTellerAb(inhalte, spiel, 0));
    expect(spiel.stand.plaetze[0]).toMatchObject({ teller: null });

    macheNigiri(inhalte, spiel);
    merke(inDenMuell(inhalte, spiel, amFertigen(inhalte, spiel)));
    expect(lage(spiel.stand)).toBe('frei');
    nimmReis(inhalte, spiel);
    spiel.vergehen(ablauf.uebergang);
    merke(inDenMuell(inhalte, spiel, [0, 0]));

    expect(spiel.stand).toMatchObject({ durchgang: null, vorDemChef: null, ablauf: null, ablage: [] });
    expect(spiel.stand).toMatchObject({ kenntHinstellen: true, kenntServieren: true, kenntAbkassieren: true, kenntAbraeumen: true });
    const anDenGaesten = ereignisse.filter((e) => ('platz' in e && e.platz === 0) || e.art === 'weggeworfen');
    expect(anDenGaesten.map((e) => (e.art === 'weggeworfen' ? `${e.art} ${e.was}` : e.art))).toEqual([
      'gastKommt',
      'bestellt',
      'tellerHingestellt',
      'gegeben',
      'serviert',
      'gegeben',
      'serviert',
      'bedient',
      'aufgegessen',
      'aufgegessen',
      'moechteZahlen',
      'abkassiert',
      'tellerAbgeraeumt',
      'weggeworfen fertiges',
      'weggeworfen angefangenes',
    ]);
    merke(bisErSitzt(inhalte, spiel));
    expect(spiel.stand.plaetze[0]).toMatchObject({ zustand: 'sitzt', teller: null });
  });
});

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
    merke(tippe(spiel, [-10, 10]));
    merke(tippe(spiel, [10, 10]));
    merke(aufDieAblage(inhalte, spiel));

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

// Design 2.5, M1 bis M5: vom leeren Spiel bis zu den 8 Maki auf der Ablage.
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
    expect(spiel.stand.vorDemChef).toMatchObject({ rezept: MAKI, stuecke: 8, qualitaet: 100 });
    merke(aufDieAblage(inhalte, spiel));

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
      'durchgangFertig',
      'abgelegt',
    ]);
    expect(lage(spiel.stand)).toBe('frei');
    expect(spiel.stand).toMatchObject({
      zutatenreihe: [{ zutat: 'reis', menge: 17 }, { zutat: 'lachs', menge: 7 }, null, { zutat: 'nori', menge: 9 }],
      ablage: Array(8).fill({ rezept: MAKI, qualitaet: 100 }),
      durchgang: null,
      vorDemChef: null,
    });
  });
});

