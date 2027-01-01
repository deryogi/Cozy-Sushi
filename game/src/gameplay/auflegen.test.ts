import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { lage, type Ort } from '../schema/index.ts';
import { beiHandgriff, fahre, geladen, legeAb, zug } from './spielen.probe.ts';

const inhalte = leseInhalte();
const beimAuflegen = () => beiHandgriff(inhalte, 'fisch-auflegen');
const beimAnrichten = () => beiHandgriff(inhalte, 'anrichten');
type Spiel = ReturnType<typeof beimAuflegen>;

/** Wo der Gegenstand nach dem Stand liegt, wenn er schon einmal daneben losgelassen wurde. */
const liegt = (spiel: Spiel) => {
  const zwischenstand = spiel.stand.durchgang?.zwischenstand;
  return zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : null;
};
const auflegen = (spiel: Spiel) => spiel.stand.durchgang?.handgriffe[1];

describe('N3 Fisch auflegen: greifen und ziehen', () => {
  test('wer höchstens 14 %B neben der Scheibe aufsetzt, hebt sie sofort 10 %B über den Finger', () => {
    const spiel = beimAuflegen();
    spiel.eingabe({ art: 'aufsetzen', ort: [0, -16] });

    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [0, -6] });
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
  });

  test('weiter daneben hebt sich nichts, auch wenn der Finger danach darüberfährt', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);
    expect(zug(spiel, [0, -15.9], [0, 0])).toEqual([]);

    fahre(spiel, [[0, -15.9], [0, -30], [0, 0]]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Ziehen folgt nur das Gezogene, der Stand ändert sich nicht, auch außerhalb der Arbeitsfläche', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);
    fahre(spiel, [[0, -30], [80, 50]]);

    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [80, 60] });
    expect(geladen(spiel)).toEqual(stand);
  });
});

// Design 2.3, „Beispiele zum Nachrechnen": Scheibe bei (0, −30), Ziel (0, 10).
describe('Mindestweg beim Ablegen', () => {
  test.each([
    ['Tipp', [0, -17], [0, -17]],
    ['Verwackelter Tipp', [0, -17], [3, -14]],
  ] as [string, Ort, Ort][])('%s: nichts geschehen, N3 bleibt offen', (_, auf, ab) => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);

    expect(zug(spiel, auf, ab)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('Genau der Mindestweg: erledigt, Eigenwillig', () => {
    const spiel = beimAuflegen();
    const [fertig] = zug(spiel, [0, -17], [3, -13]);

    expect(fertig).toMatchObject({ art: 'handgriffFertig', handgriff: 'fisch-auflegen', note: 'eigenwillig' });
    expect(fertig?.art === 'handgriffFertig' && fertig.abweichung).toBeCloseTo(13.34, 2);
  });

  test('Kurzer Zug: erledigt, Ordentlich', () => {
    const spiel = beimAuflegen();
    expect(zug(spiel, [0, -17], [0, -8])).toMatchObject([{ note: 'ordentlich', abweichung: 8 }]);
    expect(auflegen(spiel)).toEqual({ von: 'spieler', note: 'ordentlich', versatz: [0, -2] });
  });

  test('Kurzer Zug, noch zu weit weg, danach ein Tipp darauf', () => {
    const spiel = beimAuflegen();
    expect(zug(spiel, [0, -30], [0, -24])).toEqual([]);
    expect(liegt(spiel)).toEqual([0, -14]);
    const stand = geladen(spiel);

    // Die Mitte schwebt dabei 14 %B vom Ziel, also im Zielradius. Trotzdem wandert nichts.
    expect(zug(spiel, [0, -14], [0, -14])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('Tipp bei N5, Nigiri bei (0, −26), Ziel (0, 16): nichts geschehen', () => {
    const spiel = beimAnrichten();
    const stand = geladen(spiel);

    expect(zug(spiel, [0, -13], [0, -13])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('getragen und fast am Aufsetzpunkt wieder losgelassen ist zurückgelegt, egal wie weit der Weg war', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);
    fahre(spiel, [[0, -20], [0, 0], [30, 20], [0, -17]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('der Mindestweg kommt aus den Daten', () => {
    const streng = structuredClone(inhalte);
    streng.balancing.gesten.ablegenMindestweg = 12;
    const spiel = beiHandgriff(streng, 'fisch-auflegen');

    expect(zug(spiel, [0, -17], [0, -8])).toEqual([]);
    expect(lage(spiel.stand)).toBe('handgriff');
  });
});

describe('Loslassen', () => {
  // Gemessen wird der Abstand der Mitte zur Zielmitte, die Grenzen gelten einschließlich.
  test.each([
    [0, 'sauber', 0],
    [4, 'sauber', 0],
    [4.25, 'ordentlich', 2],
    [9, 'ordentlich', 2],
    [9.25, 'eigenwillig', 4],
    [20, 'eigenwillig', 4],
  ])('%f %%B neben dem Ziel: %s, sichtbarer Versatz %i in dieselbe Richtung', (daneben, erwartet, versatz) => {
    const spiel = beimAuflegen();
    const [fertig] = legeAb(inhalte, spiel, [0, -30], [-daneben, 10]);

    expect(fertig).toMatchObject({ note: erwartet, abweichung: daneben });
    expect(auflegen(spiel)).toEqual({ von: 'spieler', note: erwartet, versatz: [versatz && -versatz, 0] });
  });

  test('der Versatz behält die Richtung schräg', () => {
    const spiel = beimAuflegen();
    legeAb(inhalte, spiel, [0, -30], [9, 22]);

    expect(auflegen(spiel)?.versatz[0]).toBeCloseTo(2.4);
    expect(auflegen(spiel)?.versatz[1]).toBeCloseTo(3.2);
  });

  test('N5 nimmt seine eigene Zeile aus den Versatzwerten', () => {
    const spiel = beimAnrichten();
    legeAb(inhalte, spiel, [0, -26], [0, 24]);

    expect(spiel.stand.vorDemChef?.handgriffe[3]).toEqual({ von: 'spieler', note: 'ordentlich', versatz: [0, 1] });
  });

  test('weiter als 20 %B daneben bleibt die Scheibe liegen und kann neu aufgenommen werden', () => {
    const spiel = beimAuflegen();
    expect(legeAb(inhalte, spiel, [0, -30], [20.5, 10])).toEqual([]);
    expect(liegt(spiel)).toEqual([20.5, 10]);
    expect(lage(spiel.stand)).toBe('handgriff');

    // Am alten Platz ist nichts mehr.
    spiel.eingabe({ art: 'aufsetzen', ort: [0, -30] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'absetzen' });

    expect(legeAb(inhalte, spiel, [20.5, 10], [0, 10])).toMatchObject([{ note: 'sauber' }]);
  });

  test('außerhalb der Arbeitsfläche losgelassen gleitet sie an den nächsten Rand', () => {
    const spiel = beimAuflegen();
    legeAb(inhalte, spiel, [0, -30], [-75, 99]);

    expect(liegt(spiel)).toEqual([-50, 44]);
    expect(geladen(spiel).durchgang?.handgriffe).toHaveLength(1);
  });

  test('es zählt der zuletzt gemeldete Fingerort', () => {
    const spiel = beimAuflegen();
    fahre(spiel, [[0, -30], [0, 0], [0, 40]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(liegt(spiel)).toEqual([0, 44]);
  });
});

describe('Unterbrechen', () => {
  test('abbrechen bringt Gezogenes zurück, auch über dem Ziel', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);
    fahre(spiel, [[0, -30], [0, 0]]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('zurück an die Stelle, wo die Scheibe zuletzt aufgenommen wurde', () => {
    const spiel = beimAuflegen();
    legeAb(inhalte, spiel, [0, -30], [30, 0]);
    fahre(spiel, [[30, 0], [0, 0]]);
    spiel.eingabe({ art: 'abbrechen' });

    expect(liegt(spiel)).toEqual([30, 0]);
    spiel.eingabe({ art: 'aufsetzen', ort: [30, 0] });
    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [30, 10] });
  });
});
