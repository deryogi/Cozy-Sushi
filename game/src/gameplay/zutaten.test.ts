import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { lage, type Ort, passendePlaetze, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  beiHandgriff,
  bereit,
  fahre,
  geladen,
  hole,
  LACHS_PLATZ,
  legeAb,
  mitVorrat,
  nimmReis,
  oeffne,
  raeumeEin,
  REIS_PLATZ,
  schneideFertig,
  schnitt,
  schuessel,
  tippe,
  vorrat,
  zug,
  zutatVon,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { lager, ablauf } = inhalte.balancing;
const TUER = lager.tuer.ort;
const REGAL_REIS = zutatVon(inhalte, 'reis').regal.ort;
const REGAL_LACHS = zutatVon(inhalte, 'lachs').regal.ort;
const BRETT = zutatVon(inhalte, 'lachs').unterlage.ort;
const ZUBER = zutatVon(inhalte, 'reis').unterlage.ort;
const SCHNITTE = zutatVon(inhalte, 'lachs').holen - 1;
const SCHUESSELN = inhalte.balancing.zutatenreihe.plaetze.map((p) => p.ort);

type Reihe = Spielstand['zutatenreihe'];
const leer: Reihe = [null, null, null, null];
const reis = (menge: number) => ({ zutat: 'reis', menge });
const lachs = (menge: number) => ({ zutat: 'lachs', menge });

const neu = () => erzeugeSpiel(inhalte, null, 1);
/** Ein Spiel mit genau dieser Zutatenreihe. */
const mitReihe = (zutatenreihe: Reihe) => erzeugeSpiel(inhalte, Spielstand.parse({ ...vorrat(inhalte), zutatenreihe }), 1);

/** Der Lachsblock liegt auf dem Brett. */
function beimSchneiden(zutatenreihe: Reihe = leer): Spiel {
  const spiel = mitReihe(zutatenreihe);
  hole(inhalte, spiel, 'lachs');
  return spiel;
}

/** Alle Scheiben sind geschnitten und warten auf eine Schüssel. */
function geschnitten(zutatenreihe: Reihe = leer): Spiel {
  const spiel = beimSchneiden(zutatenreihe);
  schneideFertig(inhalte, spiel);
  return spiel;
}

describe('Holen', () => {
  test('ein Tipp auf die Tür öffnet das Regal, der Finger zählt erst, wenn es da ist', () => {
    const spiel = neu();

    expect(tippe(spiel, TUER)).toEqual([{ art: 'regalGeoeffnet' }]);
    expect(geladen(spiel)).toMatchObject({ regalOffen: true, ablauf: { art: 'regalAuf', seit: 0 } });
    expect(tippe(spiel, REGAL_LACHS)).toEqual([]);
    spiel.vergehen(ablauf.regalAuf);
    expect(lage(spiel.stand)).toBe('regal');
  });

  test('die Tür ist ein Rechteck: 18 breit, 24 hoch', () => {
    for (const ort of [[29, 4], [47, 28]] as Ort[]) expect(tippe(neu(), ort)).toEqual([{ art: 'regalGeoeffnet' }]);
    for (const ort of [[28.9, 16], [38, 28.1], [38, 3.9]] as Ort[]) expect(tippe(neu(), ort)).toEqual([]);
  });

  test.each([
    ['reis', REGAL_REIS],
    ['lachs', REGAL_LACHS],
  ] as [string, Ort][])('ein Tipp auf das Brett holt %s, sie liegt nach dem Schließen vor dem Chef', (zutat, ort) => {
    const spiel = neu();
    oeffne(inhalte, spiel);

    expect(tippe(spiel, ort)).toEqual([{ art: 'geholt', zutat }]);
    expect(geladen(spiel)).toMatchObject({
      regalOffen: false,
      geholt: { zutat, schnitte: 0, angeschnitten: null },
      ablauf: { art: 'regalZu', seit: 0 },
      zutatenreihe: leer,
    });
    spiel.vergehen(ablauf.regalZu);
    expect(lage(spiel.stand)).toBe('geholt');
  });

  test.each([
    ['links daneben', [-30, 0]],
    ['auf einer Schüssel', [-35, -13]],
    ['darüber', [0, 40]],
  ] as [string, Ort][])('ein Tipp neben das Regal (%s) schließt es', (_, ort) => {
    const spiel = mitVorrat(inhalte);
    oeffne(inhalte, spiel);

    expect(tippe(spiel, ort)).toEqual([{ art: 'regalGeschlossen' }]);
    expect(spiel.stand).toMatchObject({ regalOffen: false, geholt: null });
    spiel.vergehen(ablauf.regalZu);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('im Regal neben den Brettern geschieht nichts', () => {
    const spiel = neu();
    oeffne(inhalte, spiel);
    const stand = geladen(spiel);

    // Zwischen dem Brett vom Reis und dem vom Nori.
    expect(tippe(spiel, [13, 12.5])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each([
    ['Reis bei vollem Platz', REGAL_REIS, [reis(20), null, null, null], 0],
    ['Lachs bei 9 Scheiben', REGAL_LACHS, [null, null, lachs(9), null], 2],
    ['Lachs bei 16 Scheiben', REGAL_LACHS, [null, lachs(16), null, null], 1],
  ] as [string, Ort, Reihe, number][])('%s: Die Schüssel wippt, das Regal bleibt offen', (_, ort, reihe, platz) => {
    const spiel = mitReihe(reihe);
    oeffne(inhalte, spiel);
    const stand = geladen(spiel);

    expect(tippe(spiel, ort)).toEqual([{ art: 'platzWippt', platz }]);
    expect(geladen(spiel)).toEqual(stand);
    expect(lage(spiel.stand)).toBe('regal');
  });

  test.each([
    ['reis', [reis(19), null, null, null], 20],
    ['lachs', [null, lachs(8), null, null], 16],
    ['lachs', [null, lachs(1), null, null], 9],
  ] as [string, Reihe, number][])('%s bei %j geht noch und ergibt %i', (zutat, reihe, erwartet) => {
    const spiel = mitReihe(reihe);
    const platz = reihe.findIndex((p) => p !== null);
    hole(inhalte, spiel, zutat);
    schneideFertig(inhalte, spiel);
    raeumeEin(inhalte, spiel, platz);

    expect(spiel.stand.zutatenreihe[platz]).toEqual({ zutat, menge: erwartet });
  });
});

describe('N1 Lachs schneiden', () => {
  test('sieben Wische ergeben 8 Scheiben, jeder mit eigener Note, der letzte fächert', () => {
    const spiel = beimSchneiden();

    for (let nummer = 0; nummer < SCHNITTE; nummer++) {
      expect(zug(spiel, [23, 15], [23, -15])).toEqual([
        { art: 'geschnitten', zutat: 'lachs', nummer, note: 'sauber', abweichung: 0 },
      ]);
      const art = nummer < SCHNITTE - 1 ? 'nachruecken' : 'faechern';
      expect(geladen(spiel)).toMatchObject({ geholt: { schnitte: nummer + 1, angeschnitten: null }, ablauf: { art } });
      spiel.vergehen(ablauf[art]);
    }
    expect(lage(spiel.stand)).toBe('geholt');
    expect(passendePlaetze(spiel.stand, inhalte)).toEqual([0, 1, 2]);
  });

  test.each([
    [4, 'sauber'],
    [4.5, 'ordentlich'],
    [9, 'ordentlich'],
    [9.5, 'eigenwillig'],
  ])('%f %%B daneben: %s', (daneben, note) => {
    expect(schnitt(inhalte, beimSchneiden(), -daneben)).toMatchObject([{ note, abweichung: daneben }]);
  });

  test('der Reis wird nicht geschnitten', () => {
    const spiel = neu();
    hole(inhalte, spiel, 'reis');

    expect(zug(spiel, [23, 15], [23, -15])).toEqual([]);
    expect(spiel.stand.geholt).toEqual({ zutat: 'reis', schnitte: 0, angeschnitten: null });
  });

  test('während eine Scheibe kippt, zählt nichts, und derselbe Finger schneidet nicht weiter', () => {
    const spiel = beimSchneiden();
    fahre(spiel, [[23, 15], [23, -15]]);

    expect(spiel.eingabe({ art: 'ziehen', ort: [23, 15] })).toEqual([]);
    spiel.vergehen(ablauf.nachruecken);
    expect(spiel.eingabe({ art: 'ziehen', ort: [23, -15] })).toEqual([]);
    expect(spiel.stand.geholt).toEqual({ zutat: 'lachs', schnitte: 1, angeschnitten: null });
  });

  test('ein angefangener Schnitt bleibt über Absetzen und Abbrechen stehen und geht am Ende weiter', () => {
    const spiel = beimSchneiden();
    fahre(spiel, [[23, 15], [23, 0]]);
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'abbrechen' });
    expect(geladen(spiel).geholt?.angeschnitten).toMatchObject({ von: 0, bis: 0.5 });

    // Zu weit vom erreichten Ende: Es geschieht nichts.
    expect(zug(spiel, [23, 16], [23, -15])).toEqual([]);
    expect(spiel.stand.geholt?.angeschnitten).toMatchObject({ bis: 0.5 });
    expect(zug(spiel, [23, 0], [23, -15])).toMatchObject([{ art: 'geschnitten', nummer: 0, note: 'sauber' }]);
  });

  test('wer nur aufsetzt, hat den Schnitt nicht berührt', () => {
    const spiel = beimSchneiden();

    expect(tippe(spiel, [23, 0])).toEqual([]);
    expect(spiel.stand.geholt?.angeschnitten).toBeNull();
  });

  test('vor dem letzten Schnitt lässt sich nichts nehmen', () => {
    const spiel = beimSchneiden();
    spiel.eingabe({ art: 'aufsetzen', ort: BRETT });

    expect(spiel.gezogen).toBeNull();
    expect(passendePlaetze(spiel.stand, inhalte)).toEqual([]);
  });

  test('der Schnitt zählt nicht für die Blüten', () => {
    const spiel = mitReihe([reis(20), null, null, null]);
    hole(inhalte, spiel, 'lachs');
    for (let i = 0; i < SCHNITTE; i++) expect(schnitt(inhalte, spiel, 12)).toMatchObject([{ note: 'eigenwillig' }]);
    raeumeEin(inhalte, spiel, LACHS_PLATZ);
    nimmReis(inhalte, spiel);

    expect(spiel.stand.durchgang?.handgriffe).toEqual([]);
  });
});

describe('Einräumen', () => {
  test('die Menge zählt sofort, die geholte Zutat bleibt, bis die Unterlage draußen ist', () => {
    const spiel = geschnitten();

    expect(legeAb(inhalte, spiel, BRETT, SCHUESSELN[2]!)).toEqual([{ art: 'eingeraeumt', zutat: 'lachs', platz: 2 }]);
    expect(geladen(spiel)).toMatchObject({
      zutatenreihe: [null, null, lachs(8), null],
      geholt: { zutat: 'lachs', schnitte: SCHNITTE, angeschnitten: null },
      ablauf: { art: 'eingeraeumt', seit: 0 },
      bekannteZutaten: ['reis', 'lachs'],
    });
    spiel.vergehen(ablauf.eingeraeumt);
    expect(spiel.stand).toMatchObject({ geholt: null, ablauf: null });
  });

  test('gegriffen wird bis zum halben Durchmesser neben der Unterlage, geschwebt wird über dem Finger', () => {
    const spiel = geschnitten();

    spiel.eingabe({ art: 'aufsetzen', ort: [BRETT[0] + 17.1, BRETT[1]] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'aufsetzen', ort: [BRETT[0] + 17, BRETT[1]] });
    expect(spiel.gezogen).toEqual({ was: 'geholtes', ort: [BRETT[0] + 17, BRETT[1] + 10], ziel: null });
  });

  test('passen mehrere Schüsseln, gilt die nächste', () => {
    const spiel = geschnitten();
    // Zwischen oben (y 7) und Mitte (y −13), näher an der Mitte.
    legeAb(inhalte, spiel, BRETT, [-35, -4]);

    expect(spiel.stand.zutatenreihe).toEqual([null, lachs(8), null, null]);
  });

  test('liegt schon Lachs in einer Schüssel, passt nur diese', () => {
    const spiel = geschnitten([null, lachs(2), null, null]);
    const stand = geladen(spiel);

    expect(passendePlaetze(spiel.stand, inhalte)).toEqual([1]);
    expect(legeAb(inhalte, spiel, BRETT, SCHUESSELN[2]!)).toEqual([{ art: 'eingeraeumt', zutat: 'lachs', platz: 1 }]);
    expect(stand.zutatenreihe[2]).toBeNull();
    expect(spiel.stand.zutatenreihe).toEqual([null, lachs(10), null, null]);
  });

  test.each([
    ['weit daneben', [20, 0]],
    ['20,1 neben der obersten', [-35, 27.1]],
    ['über einer falschen Schüssel, weit weg von der eigenen', [-35, -33]],
  ] as [string, Ort][])('%s: Die Zutat gleitet zurück, ohne Ereignis', (_, mitte) => {
    const spiel = geschnitten([lachs(2), reis(5), null, null]);
    const stand = geladen(spiel);

    expect(legeAb(inhalte, spiel, BRETT, mitte)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('genau 20 neben der Schüssel zählt', () => {
    expect(legeAb(inhalte, geschnitten(), BRETT, [-35, 27])).toMatchObject([{ art: 'eingeraeumt', platz: 0 }]);
  });

  test('unter dem Mindestweg ist nichts geschehen, auch wenn die Zutat über einer Schüssel schwebt', () => {
    const daten = structuredClone(inhalte);
    daten.balancing.zutatenreihe.plaetze[0]!.ort = [0, 10];
    const spiel = erzeugeSpiel(daten, null, 1);
    hole(daten, spiel, 'reis');

    expect(zug(spiel, ZUBER, [4.9, 0])).toEqual([]);
    expect(spiel.stand.zutatenreihe).toEqual(leer);
    expect(zug(spiel, ZUBER, [5, 0])).toMatchObject([{ art: 'eingeraeumt' }]);
  });

  test('abbrechen legt die Zutat zurück, auch über der Schüssel', () => {
    const spiel = geschnitten();
    const stand = geladen(spiel);
    fahre(spiel, [BRETT, [-35, -3]]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('vor dem Einräumen geht nichts anderes: weder Tür noch Schüssel', () => {
    const spiel = geschnitten([reis(20), null, null, null]);
    const stand = geladen(spiel);

    expect(tippe(spiel, TUER)).toEqual([]);
    expect(nimmReis(inhalte, spiel)).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('die erste Zutat', () => {
  test('Lachs zuerst lässt sich nur für den Müll greifen, anderswo losgelassen federt seine Schüssel', () => {
    const spiel = mitVorrat(inhalte);
    const stand = geladen(spiel);
    expect(spiel.eingabe({ art: 'aufsetzen', ort: schuessel(inhalte, LACHS_PLATZ) })).toEqual([]);

    expect(spiel.gezogen).toMatchObject({ was: 'zutat', platz: LACHS_PLATZ, ziel: null });
    expect(zug(spiel, schuessel(inhalte, LACHS_PLATZ), [0, 0])).toEqual([{ art: 'platzWippt', platz: LACHS_PLATZ }]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('der Reis hängt am Finger, der Stand bleibt bis zum Loslassen', () => {
    const spiel = mitVorrat(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [schuessel(inhalte, REIS_PLATZ), [0, -10]]);

    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: REIS_PLATZ, ort: [0, 0], ziel: null });
    expect(geladen(spiel)).toEqual(stand);
  });

  test('fehlt der Lachs, gleitet der Reis zurück und die Tür wippt', () => {
    const spiel = mitReihe([reis(20), null, null, null]);
    const stand = geladen(spiel);

    expect(passendePlaetze(spiel.stand, inhalte)).toEqual([]);
    expect(nimmReis(inhalte, spiel)).toEqual([{ art: 'tuerWippt' }]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each([
    ['genau 30 neben der Mitte', [30, 0], 'durchgangBegonnen'],
    ['30,1 daneben', [30.1, 0], undefined],
    ['zurück an die Schüssel', [-30, 10], undefined],
  ] as [string, Ort, string | undefined][])('%s', (_, mitte, erwartet) => {
    const spiel = mitVorrat(inhalte);

    expect(legeAb(inhalte, spiel, schuessel(inhalte, REIS_PLATZ), mitte)[0]?.art).toBe(erwartet);
    expect(spiel.stand.zutatenreihe[REIS_PLATZ]?.menge).toBe(erwartet ? 19 : 20);
  });

  test('daneben losgelassen wippt auch ohne Lachs nichts', () => {
    expect(legeAb(inhalte, mitReihe([reis(20), null, null, null]), SCHUESSELN[0]!, [40, 0])).toEqual([]);
  });

  test('die letzte Portion macht die Schüssel leer und wieder frei für jede Zutat', () => {
    const spiel = mitReihe([reis(1), lachs(8), null, null]);
    nimmReis(inhalte, spiel);

    expect(spiel.stand.zutatenreihe).toEqual([null, lachs(8), null, null]);
  });

  test('beim Auflegen federt jede Schüssel, die nicht dran ist', () => {
    const spiel = beiHandgriff(inhalte, 'fisch-auflegen');
    const stand = geladen(spiel);

    expect(zug(spiel, schuessel(inhalte, REIS_PLATZ), [0, 0])).toEqual([{ art: 'platzWippt', platz: REIS_PLATZ }]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(passendePlaetze(spiel.stand, inhalte)).toEqual([LACHS_PLATZ]);
  });
});

describe('Fertiges liegt vor dem Chef', () => {
  test.each([
    ['die Reisschüssel', schuessel(inhalte, REIS_PLATZ)],
    ['die Lachsschüssel', schuessel(inhalte, LACHS_PLATZ)],
    ['die Lagertür', TUER],
  ] as [string, Ort][])('%s anfassen: Das Fertige wippt, es geht weder Nehmen noch Holen', (_, ort) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(zug(spiel, ort, [0, -10])).toEqual([{ art: 'fertigesWippt' }]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('eine leere Schüssel wippt nichts', () => {
    expect(tippe(bereit(inhalte), SCHUESSELN[2]!)).toEqual([]);
  });
});
