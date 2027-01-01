import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { lage, type Ort, type Platz, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  beiHandgriff,
  bisErSitzt,
  fahre,
  macheNigiri,
  makiVorrat,
  mitGaesten,
  NORI_PLATZ,
  raeumeTellerAb,
  stelleTeller,
  tippe,
  vomChefZu,
  vorrat,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { gaeste, gesten } = inhalte.balancing;
const { stapel, hocker, teller } = gaeste;

const leer: Platz = { zustand: 'leer', teller: null, gastIn: null };
const schmutzig: Platz = { zustand: 'leer', teller: 'benutzt', gastIn: 0 };

function spielMit(plaetze: Platz[], daten = inhalte): Spiel {
  return erzeugeSpiel(daten, Spielstand.parse({ ...vorrat(daten), plaetze }), 1);
}

describe('ohne Teller nimmt kein Gast etwas an', () => {
  test('die Stücke gleiten zurück, und erst mit Teller nimmt er sie', () => {
    const spiel = mitGaesten(inhalte);
    bisErSitzt(inhalte, spiel);
    macheNigiri(inhalte, spiel);
    const vorher = spiel.stand;
    expect(vomChefZu(inhalte, spiel, 0)).toEqual([{ art: 'tellerFehlt', platz: 0 }]);
    expect(spiel.stand).toEqual(vorher);
    stelleTeller(inhalte, spiel, 0);
    expect(vomChefZu(inhalte, spiel, 0)).toMatchObject([{ art: 'gegeben', platz: 0, von: 'vorDemChef' }]);
  });

  test('ein neuer Gast kommt erst nach dem Abräumen, und dann gleich', () => {
    const spiel = spielMit([schmutzig, leer]);
    expect(spiel.vergehen(1000)).toEqual([]);
    expect(raeumeTellerAb(inhalte, spiel, 0)).toEqual([{ art: 'tellerAbgeraeumt', platz: 0 }]);
    expect(spiel.stand.kenntAbraeumen).toBe(true);
    expect(spiel.vergehen(gaeste.nachAbraeumen - 0.01)).toEqual([]);
    expect(spiel.vergehen(0.01)).toEqual([{ art: 'gastKommt', platz: 0 }]);
  });
});

describe('hinstellen und abräumen', () => {
  test.each([
    ['mitten im Handgriff', false],
    ['mitten im Übergang', true],
  ])('%s, ohne dass sich am Sushi etwas ändert', (_, imUebergang) => {
    const kueche = beiHandgriff(inhalte, 'andruecken');
    const ablauf = imUebergang ? { art: 'uebergang' as const, seit: 0.1 } : null;
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse({ ...kueche.stand, ablauf, plaetze: [leer, schmutzig] }), 1);
    expect(lage(spiel.stand)).toBe(imUebergang ? 'uebergang' : 'handgriff');
    const { durchgang } = spiel.stand;
    expect(stelleTeller(inhalte, spiel, 0)).toEqual([{ art: 'tellerHingestellt', platz: 0 }]);
    expect(raeumeTellerAb(inhalte, spiel, 1)).toEqual([{ art: 'tellerAbgeraeumt', platz: 1 }]);
    expect(spiel.stand.plaetze.map((platz) => platz.teller)).toEqual(['frisch', null]);
    expect(spiel.stand.durchgang).toEqual(durchgang);
    expect(spiel.stand.kenntHinstellen).toBe(true);
  });

  test('am Finger hängt der Teller, und weit daneben gleitet er zurück', () => {
    const spiel = spielMit([leer, schmutzig]);
    const vorher = spiel.stand;
    fahre(spiel, [stapel.ort, [0, 0]]);
    expect(spiel.gezogen).toEqual({ was: 'teller', platz: null, ort: [0, gesten.ablegenSchwebehoehe] });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    fahre(spiel, [hocker[1]!.teller, [0, 0]]);
    expect(spiel.gezogen).toMatchObject({ was: 'teller', platz: 1 });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(spiel.stand).toEqual(vorher);
    const [x, y] = hocker[0]!.teller;
    const knappDaneben: Ort = [x - teller.fangbereich - 0.1, y - gesten.ablegenSchwebehoehe];
    expect(zug(spiel, stapel.ort, knappDaneben)).toEqual([]);
    expect(stelleTeller(inhalte, spiel, 0)).toHaveLength(1);
    expect(stelleTeller(inhalte, spiel, 0)).toEqual([]);
  });

  test('ein Tipp auf den Stapel stellt nichts hin', () => {
    const spiel = spielMit([leer, leer]);
    expect(tippe(spiel, stapel.ort)).toEqual([]);
    expect(spiel.stand.plaetze).toEqual([leer, leer]);
  });
});

describe('Teller und Nori-Platz greifen ineinander', () => {
  test('es gilt die nähere Mitte', () => {
    const daten = structuredClone(inhalte);
    daten.balancing.zutatenreihe.plaetze[NORI_PLATZ]!.ort = [-30, 36];
    const stand = Spielstand.parse({ ...makiVorrat(daten), plaetze: [schmutzig, leer] });
    const spiel = erzeugeSpiel(daten, stand, 1);
    fahre(spiel, [[-29, 38], [0, 0]]);
    expect(spiel.gezogen).toMatchObject({ was: 'zutat', platz: NORI_PLATZ });
    spiel.eingabe({ art: 'abbrechen' });
    fahre(spiel, [[-24, 41], [0, 0]]);
    expect(spiel.gezogen).toMatchObject({ was: 'teller', platz: 0 });
  });
});
