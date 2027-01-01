import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { lage, type Ort, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import { beiHandgriff, fahre, geladen, LACHS_PLATZ, legeAb, schuessel, zug } from './spielen.probe.ts';

const inhalte = leseInhalte();
const beimAuflegen = () => beiHandgriff(inhalte, 'fisch-auflegen');
const beimAnrichten = () => beiHandgriff(inhalte, 'anrichten');
type Spiel = ReturnType<typeof beimAuflegen>;
/** Die Schüssel mit dem Lachs, aus ihr kommt bei N3 die Scheibe. */
const LACHS = schuessel(inhalte, LACHS_PLATZ);
const menge = (spiel: Spiel) => spiel.stand.zutatenreihe[LACHS_PLATZ]?.menge;

/** Wo der Gegenstand nach dem Stand liegt, wenn er schon einmal daneben losgelassen wurde. */
const liegt = (spiel: Spiel) => {
  const zwischenstand = spiel.stand.durchgang?.zwischenstand;
  return zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : null;
};
const auflegen = (spiel: Spiel) => spiel.stand.durchgang?.handgriffe[1];

describe('N3 Fisch auflegen: aus der Schüssel', () => {
  test('wer höchstens 10 %B neben der Schüssel aufsetzt, hat eine Scheibe 10 %B über dem Finger', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [LACHS[0] + 10, LACHS[1]] })).toEqual([]);
    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: LACHS_PLATZ, ort: [LACHS[0] + 10, LACHS[1] + 10] });
    expect(geladen(spiel)).toEqual(stand);
  });

  test('weiter daneben hebt sich nichts, auch wenn der Finger danach darüberfährt', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);

    fahre(spiel, [[LACHS[0] + 10.01, LACHS[1]], LACHS, [0, 0]]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Ziehen folgt nur das Gezogene, Menge und Stand ändern sich nicht, auch außerhalb der Arbeitsfläche', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);
    fahre(spiel, [LACHS, [80, 50]]);

    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: LACHS_PLATZ, ort: [80, 60] });
    expect(geladen(spiel)).toEqual(stand);
  });

  test('erst am Ziel wird die Scheibe abgezogen und die Sorte bestimmt', () => {
    const spiel = beimAuflegen();
    expect(spiel.stand.durchgang?.rezept).toBeNull();
    expect(menge(spiel)).toBe(8);

    expect(legeAb(inhalte, spiel, LACHS, [0, 10])).toMatchObject([{ art: 'handgriffFertig', handgriff: 'fisch-auflegen' }]);
    expect(menge(spiel)).toBe(7);
    expect(geladen(spiel).durchgang?.rezept).toBe('lachs-nigiri');
  });

  test('weiter als 20 %B daneben gleitet sie in die Schüssel zurück: nichts bleibt liegen, nichts wird abgezogen', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);

    expect(legeAb(inhalte, spiel, LACHS, [20.5, 10])).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(legeAb(inhalte, spiel, LACHS, [0, 10])).toMatchObject([{ note: 'sauber' }]);
  });

  test('ein Zug unter dem Mindestweg legt nichts auf, auch über dem Ziel', () => {
    const daten = structuredClone(inhalte);
    // Die Schüssel so nah am Ziel, dass schon die angehobene Scheibe darüber schwebt.
    daten.balancing.zutatenreihe.plaetze[LACHS_PLATZ]!.ort = [0, 0];
    const spiel = beiHandgriff(daten, 'fisch-auflegen');
    const stand = geladen(spiel);

    expect(zug(spiel, [0, 0], [4.9, 0])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(zug(spiel, [0, 0], [5, 0])).toMatchObject([{ art: 'handgriffFertig' }]);
  });

  test('der letzte Lachs macht die Schüssel leer', () => {
    const stand = geladen(beimAuflegen());
    stand.zutatenreihe[LACHS_PLATZ] = { zutat: 'lachs', menge: 1 };
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);
    legeAb(inhalte, spiel, LACHS, [0, 10]);

    expect(spiel.stand.zutatenreihe[LACHS_PLATZ]).toBeNull();
  });

  test('abbrechen bringt die Scheibe zurück, auch über dem Ziel', () => {
    const spiel = beimAuflegen();
    const stand = geladen(spiel);
    fahre(spiel, [LACHS, [0, 0]]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('N5 Anrichten: greifen und ziehen', () => {
  const radius = inhalte.balancing.gesten.ablegenGreifradius;
  /** Das Nigiri liegt beim Anrichten bei (0, −26). */
  const amRand = -26 + radius;

  test(`wer höchstens ${radius} %B neben dem Nigiri aufsetzt, hebt es sofort 10 %B über den Finger`, () => {
    const spiel = beimAnrichten();
    spiel.eingabe({ art: 'aufsetzen', ort: [0, amRand] });

    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [0, amRand + 10] });
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
  });

  test('weiter daneben hebt sich nichts, auch wenn der Finger danach darüberfährt', () => {
    const spiel = beimAnrichten();
    const stand = geladen(spiel);
    const daneben: Ort = [0, amRand + 0.1];
    expect(zug(spiel, daneben, [0, 0])).toEqual([]);

    fahre(spiel, [daneben, [0, -26], [0, 0]]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Ziehen folgt nur das Gezogene, der Stand ändert sich nicht, auch außerhalb der Arbeitsfläche', () => {
    const spiel = beimAnrichten();
    const stand = geladen(spiel);
    fahre(spiel, [[0, -26], [80, 50]]);

    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [80, 60] });
    expect(geladen(spiel)).toEqual(stand);
  });
});

// Design 2.3, „Beispiele zum Nachrechnen": Nigiri bei (0, −26), Ziel (0, 16).
describe('Mindestweg beim Ablegen', () => {
  test.each([
    ['Tipp', [0, -13], [0, -13]],
    ['Verwackelter Tipp', [0, -13], [3, -10]],
  ] as [string, Ort, Ort][])('%s: nichts geschehen, N5 bleibt offen', (_, auf, ab) => {
    const spiel = beimAnrichten();
    const stand = geladen(spiel);

    expect(zug(spiel, auf, ab)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('Genau der Mindestweg: erledigt, Eigenwillig', () => {
    const spiel = beimAnrichten();
    const [fertig] = zug(spiel, [0, -13], [3, -9]);

    expect(fertig).toMatchObject({ art: 'handgriffFertig', handgriff: 'anrichten', note: 'eigenwillig' });
    expect(fertig?.art === 'handgriffFertig' && fertig.abweichung).toBeCloseTo(15.3, 1);
  });

  test('Kurzer Zug: erledigt, Ordentlich', () => {
    const spiel = beimAnrichten();
    expect(zug(spiel, [0, -13], [0, -2])).toMatchObject([{ note: 'ordentlich', abweichung: 8 }, { art: 'durchgangFertig' }]);
    expect(spiel.stand.vorDemChef?.handgriffe[3]).toEqual({ von: 'spieler', note: 'ordentlich', versatz: [0, -1] });
  });

  test('Kurzer Zug, noch zu weit weg, danach ein Tipp darauf', () => {
    const spiel = beimAnrichten();
    expect(zug(spiel, [0, -26], [0, -18])).toEqual([]);
    expect(liegt(spiel)).toEqual([0, -8]);
    const stand = geladen(spiel);

    // Die Mitte schwebt dabei 14 %B vom Ziel, also im Zielradius. Trotzdem wandert nichts.
    expect(zug(spiel, [0, -8], [0, -8])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('getragen und fast am Aufsetzpunkt wieder losgelassen ist zurückgelegt, egal wie weit der Weg war', () => {
    const spiel = beimAnrichten();
    const stand = geladen(spiel);
    fahre(spiel, [[0, -16], [0, 0], [30, 20], [0, -13]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('der Mindestweg kommt aus den Daten', () => {
    const streng = structuredClone(inhalte);
    streng.balancing.gesten.ablegenMindestweg = 12;
    const spiel = beiHandgriff(streng, 'anrichten');

    expect(zug(spiel, [0, -13], [0, -2])).toEqual([]);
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
  ])('N3, %f %%B neben dem Ziel: %s, sichtbarer Versatz %i in dieselbe Richtung', (daneben, erwartet, versatz) => {
    const spiel = beimAuflegen();
    const [fertig] = legeAb(inhalte, spiel, LACHS, [-daneben, 10]);

    expect(fertig).toMatchObject({ note: erwartet, abweichung: daneben });
    expect(auflegen(spiel)).toEqual({ von: 'spieler', note: erwartet, versatz: [versatz && -versatz, 0] });
  });

  test('der Versatz behält die Richtung schräg', () => {
    const spiel = beimAuflegen();
    legeAb(inhalte, spiel, LACHS, [9, 22]);

    expect(auflegen(spiel)?.versatz[0]).toBeCloseTo(2.4);
    expect(auflegen(spiel)?.versatz[1]).toBeCloseTo(3.2);
  });

  test('N5 nimmt seine eigene Zeile aus den Versatzwerten', () => {
    const spiel = beimAnrichten();
    legeAb(inhalte, spiel, [0, -26], [0, 24]);

    expect(spiel.stand.vorDemChef?.handgriffe[3]).toEqual({ von: 'spieler', note: 'ordentlich', versatz: [0, 1] });
  });

  test('weiter als 20 %B daneben bleibt das Nigiri liegen und kann neu aufgenommen werden', () => {
    const spiel = beimAnrichten();
    expect(legeAb(inhalte, spiel, [0, -26], [20.5, 16])).toEqual([]);
    expect(liegt(spiel)).toEqual([20.5, 16]);
    expect(lage(spiel.stand)).toBe('handgriff');

    // Am alten Platz ist nichts mehr.
    spiel.eingabe({ art: 'aufsetzen', ort: [0, -26] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'absetzen' });

    expect(legeAb(inhalte, spiel, [20.5, 16], [0, 16])).toMatchObject([{ note: 'sauber' }, { art: 'durchgangFertig' }]);
  });

  test('außerhalb der Arbeitsfläche losgelassen gleitet es an den nächsten Rand', () => {
    const spiel = beimAnrichten();
    legeAb(inhalte, spiel, [0, -26], [-75, 99]);

    expect(liegt(spiel)).toEqual([-50, 44]);
    expect(geladen(spiel).durchgang?.handgriffe).toHaveLength(3);
  });

  test('es zählt der zuletzt gemeldete Fingerort', () => {
    const spiel = beimAnrichten();
    fahre(spiel, [[0, -26], [0, 6], [0, -60]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(liegt(spiel)).toEqual([0, -44]);
  });
});

describe('Unterbrechen beim Anrichten', () => {
  test('abbrechen bringt Gezogenes zurück, auch über dem Ziel', () => {
    const spiel = beimAnrichten();
    const stand = geladen(spiel);
    fahre(spiel, [[0, -26], [0, 6]]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('zurück an die Stelle, wo das Nigiri zuletzt aufgenommen wurde', () => {
    const spiel = beimAnrichten();
    legeAb(inhalte, spiel, [0, -26], [30, -26]);
    fahre(spiel, [[30, -26], [0, 0]]);
    spiel.eingabe({ art: 'abbrechen' });

    expect(liegt(spiel)).toEqual([30, -26]);
    spiel.eingabe({ art: 'aufsetzen', ort: [30, -26] });
    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [30, -16] });
  });
});
