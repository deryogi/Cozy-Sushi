import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Inhalte, lage, type Ort } from '../schema/index.ts';
import { beiHandgriff, fahre, geladen, LACHS_PLATZ, legeAb, schuessel, tippe } from './spielen.probe.ts';

const inhalte = leseInhalte();
const beimAndruecken = () => beiHandgriff(inhalte, 'andruecken');
type Spiel = ReturnType<typeof beimAndruecken>;

const abstaende = (spiel: Spiel) => {
  const zwischenstand = spiel.stand.durchgang?.zwischenstand;
  return zwischenstand?.geste === 'tippen' ? zwischenstand.abstaende : null;
};

/** Beim Andrücken, mit der Scheibe `daneben` rechts vom Ziel aufgelegt. */
function mitSchieferScheibe(daten: Inhalte, daneben: number): Spiel {
  const spiel = beiHandgriff(daten, 'fisch-auflegen');
  legeAb(daten, spiel, schuessel(daten, LACHS_PLATZ), [daneben, 10]);
  spiel.vergehen(daten.balancing.ablauf.uebergang);
  return spiel;
}
/** Nach dem letzten Tipp steht alles vor dem Chef, davor noch im Durchgang. */
const fertige = (spiel: Spiel) => (spiel.stand.durchgang ?? spiel.stand.vorDemChef)!.handgriffe;
const versatzN3 = (spiel: Spiel) => fertige(spiel)[1]!.versatz;

describe('N4 Andrücken', () => {
  test('ein Tipp wirkt schon beim Aufsetzen, danach bewirkt der Finger nichts mehr', () => {
    const spiel = beimAndruecken();

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [10, 12] })).toEqual([{ art: 'teilschritt', nummer: 1 }]);
    expect(abstaende(spiel)).toEqual([null, 2]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'ziehen', ort: [-10, 10] })).toEqual([]);
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(abstaende(spiel)).toEqual([null, 2]);
  });

  test('der zweite gezählte Tipp ergibt Teilschritt und fertigen Handgriff, in dieser Reihenfolge', () => {
    const spiel = beimAndruecken();
    tippe(spiel, [-10, 13]);

    expect(tippe(spiel, [10, 5])).toMatchObject([
      { art: 'teilschritt', nummer: 1 },
      { art: 'handgriffFertig', handgriff: 'andruecken', note: 'sauber', abweichung: 4 },
      { art: 'durchgangFertig' },
    ]);
    expect(lage(spiel.stand)).toBe('bereit');
    expect(spiel.stand.vorDemChef?.handgriffe[2]).toEqual({ von: 'spieler', note: 'sauber', versatz: [0, 0] });
  });

  test.each([
    [5, 5, 'sauber'],
    [5.5, 5, 'ordentlich'],
    [9, 9, 'ordentlich'],
    [9.5, 9, 'eigenwillig'],
    [12, 12, 'eigenwillig'],
  ])('Abstände %f und %f: %s, benotet wird das Mittel', (links, rechts, note) => {
    const spiel = beimAndruecken();
    tippe(spiel, [-10, 10 + links]);
    const [, fertig] = tippe(spiel, [10, 10 + rechts]);

    expect(fertig).toMatchObject({ note, abweichung: (links + rechts) / 2 });
  });

  test('ein Tipp auf schon Gedrücktes federt nur und ändert nichts', () => {
    const spiel = beimAndruecken();
    tippe(spiel, [-10, 18]);
    const stand = geladen(spiel);

    expect(tippe(spiel, [-10, 10])).toEqual([{ art: 'federt', nummer: 0 }]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('genau dazwischen gilt zuerst die linke, dann die noch offene', () => {
    const spiel = beimAndruecken();

    expect(tippe(spiel, [0, 10])).toEqual([{ art: 'teilschritt', nummer: 0 }]);
    expect(tippe(spiel, [0, 10])).toMatchObject([{ art: 'teilschritt', nummer: 1 }, { art: 'handgriffFertig' }, { art: 'durchgangFertig' }]);
  });

  test('weiter als 12 %B von jeder Markierung passiert nichts', () => {
    const spiel = beimAndruecken();
    const stand = geladen(spiel);

    for (const ort of [[0, 22], [23, 10], [-10, -2.5], [0, -30]] as Ort[]) expect(tippe(spiel, ort)).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('unterbrochen bleiben die gezählten Tipps', () => {
    const spiel = beimAndruecken();
    fahre(spiel, [[-10, 10]]);
    spiel.eingabe({ art: 'abbrechen' });

    expect(abstaende(spiel)).toEqual([0, null]);
  });
});

describe('die schiefe Scheibe rückt zurecht', () => {
  test('mit den echten Daten bleibt nach zwei Tipps die Hälfte, die Note von N3 bleibt', () => {
    const spiel = mitSchieferScheibe(inhalte, 12);
    expect(versatzN3(spiel)).toEqual([4, 0]);

    tippe(spiel, [-10, 10]);
    expect(versatzN3(spiel)).toEqual([3, 0]);
    tippe(spiel, [10, 10]);
    expect(versatzN3(spiel)).toEqual([2, 0]);
    expect(fertige(spiel)[1]!.note).toBe('eigenwillig');
  });

  test('schräg bleibt die Richtung', () => {
    const spiel = beiHandgriff(inhalte, 'fisch-auflegen');
    legeAb(inhalte, spiel, schuessel(inhalte, LACHS_PLATZ), [-9, -2]);
    spiel.vergehen(inhalte.balancing.ablauf.uebergang);
    tippe(spiel, [-10, 10]);

    expect(versatzN3(spiel)[0]).toBeCloseTo(-1.8);
    expect(versatzN3(spiel)[1]).toBeCloseTo(-2.4);
  });

  test('wer federt, rückt nicht', () => {
    const spiel = mitSchieferScheibe(inhalte, 12);
    tippe(spiel, [-10, 10]);
    tippe(spiel, [-10, 10]);

    expect(versatzN3(spiel)).toEqual([3, 0]);
  });

  test('sauber aufgelegt bleibt [0, 0]', () => {
    const spiel = mitSchieferScheibe(inhalte, 0);
    tippe(spiel, [-10, 10]);
    expect(versatzN3(spiel)).toEqual([0, 0]);
  });

  // Nach dem n-ten Tipp: versatz × max(0, 1 − n × jeTipp). Kein NaN, kein Umschlagen auf die andere Seite.
  test.each([
    [0.5, [2, 0]],
    [0.9, [0.4, 0]],
    [0, [4, 4]],
  ])('jeTipp %f', (jeTipp, erwartet) => {
    const daten = structuredClone(inhalte);
    daten.balancing.versatz.jeTipp = jeTipp;
    const spiel = mitSchieferScheibe(daten, 12);

    for (const [ort, laenge] of [[[-10, 10], erwartet[0]!], [[10, 10], erwartet[1]!]] as [Ort, number][]) {
      tippe(spiel, ort);
      const [x, y] = versatzN3(spiel);
      expect(x).toBeCloseTo(laenge);
      expect(Object.is(x, -0) || x < 0).toBe(false);
      expect(y).toBe(0);
    }
    expect(fertige(spiel)).toHaveLength(3);
    geladen(spiel);
  });

  test('mit drei Markierungen wird immer aus der Länge in den Daten gerechnet', () => {
    const daten = structuredClone(inhalte);
    const andruecken = daten.rezepte.find((r) => r.id === 'lachs-nigiri')!.handgriffe[2]!;
    if (andruecken.geste === 'tippen') andruecken.markierungen = [[-30, 0], [0, 0], [30, 0]];
    const spiel = mitSchieferScheibe(daten, 12);

    const laengen = [-30, 0, 30].map((x) => {
      tippe(spiel, [x, 0]);
      return versatzN3(spiel)[0];
    });
    expect(laengen).toEqual([3, 2, 1]);
  });
});
