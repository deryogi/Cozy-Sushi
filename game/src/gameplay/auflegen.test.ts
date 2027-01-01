import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { lage, type Ort, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import { beiHandgriff, beimMaki, fahre, geladen, LACHS_PLATZ, legeAb, schuessel, zug } from './spielen.probe.ts';

const inhalte = leseInhalte();
const beimAuflegen = () => beiHandgriff(inhalte, 'fisch-auflegen');
/** M3c: Die Streifen liegen bei (11, −34), ihr Ziel ist (11, −2). */
const beimEinlegen = () => beimMaki(inhalte, 4);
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
    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: LACHS_PLATZ, ort: [LACHS[0] + 10, LACHS[1] + 10], ziel: null });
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

    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: LACHS_PLATZ, ort: [80, 60], ziel: null });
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

describe('M3c Streifen einlegen: greifen und ziehen', () => {
  const radius = inhalte.balancing.gesten.ablegenGreifradius;
  /** Nach vorn gemessen, dort liegt sonst nichts. */
  const amRand = -34 - radius;

  test(`wer höchstens ${radius} %B neben den Streifen aufsetzt, hebt sie sofort 10 %B über den Finger`, () => {
    const spiel = beimEinlegen();
    spiel.eingabe({ art: 'aufsetzen', ort: [11, amRand] });

    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [11, amRand + 10] });
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
  });

  test('weiter daneben hebt sich nichts, auch wenn der Finger danach darüberfährt', () => {
    const spiel = beimEinlegen();
    const stand = geladen(spiel);
    const daneben: Ort = [11, amRand - 0.1];
    expect(zug(spiel, daneben, [11, -20])).toEqual([]);

    fahre(spiel, [daneben, [11, -34], [11, -20]]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Ziehen folgt nur das Gezogene, der Stand ändert sich nicht, auch außerhalb der Arbeitsfläche', () => {
    const spiel = beimEinlegen();
    const stand = geladen(spiel);
    fahre(spiel, [[11, -34], [80, 50]]);

    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [80, 60] });
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('Mindestweg beim Ablegen', () => {
  test.each([
    ['Tipp', [11, -15], [11, -15]],
    ['Verwackelter Tipp', [11, -15], [14, -12]],
  ] as [string, Ort, Ort][])('%s: nichts geschehen, M3c bleibt offen', (_, auf, ab) => {
    const spiel = beimEinlegen();
    const stand = geladen(spiel);

    expect(zug(spiel, auf, ab)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('Genau der Mindestweg: erledigt, Eigenwillig', () => {
    const spiel = beimEinlegen();
    const [fertig] = zug(spiel, [11, -31], [14, -27]);

    expect(fertig).toMatchObject({ art: 'handgriffFertig', handgriff: 'lachs-einlegen', note: 'eigenwillig' });
    expect(fertig?.art === 'handgriffFertig' && fertig.abweichung).toBeCloseTo(15.3, 1);
  });

  test('Kurzer Zug: erledigt, Ordentlich', () => {
    const spiel = beimEinlegen();
    expect(zug(spiel, [11, -31], [11, -20])).toMatchObject([{ note: 'ordentlich', abweichung: 8 }]);
    expect(spiel.stand.durchgang?.handgriffe[4]).toEqual({ von: 'spieler', note: 'ordentlich', versatz: [0, -2] });
  });

  test('Kurzer Zug, noch zu weit weg, danach ein Tipp darauf', () => {
    const spiel = beimEinlegen();
    expect(zug(spiel, [11, -45], [11, -37])).toEqual([]);
    expect(liegt(spiel)).toEqual([11, -27]);
    const stand = geladen(spiel);

    // Die Mitte schwebt dabei 15 %B vom Ziel, also im Zielradius. Trotzdem wandert nichts.
    expect(zug(spiel, [11, -27], [11, -27])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('getragen und fast am Aufsetzpunkt wieder losgelassen ist zurückgelegt, egal wie weit der Weg war', () => {
    const spiel = beimEinlegen();
    const stand = geladen(spiel);
    fahre(spiel, [[11, -24], [11, 0], [30, 20], [11, -21]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('der Mindestweg kommt aus den Daten', () => {
    const streng = structuredClone(inhalte);
    streng.balancing.gesten.ablegenMindestweg = 12;
    const spiel = beimMaki(streng, 4);

    expect(zug(spiel, [11, -31], [11, -20])).toEqual([]);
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

  test('weiter als 20 %B daneben bleiben die Streifen liegen und können neu aufgenommen werden', () => {
    const spiel = beimEinlegen();
    expect(legeAb(inhalte, spiel, [11, -34], [31.5, -2])).toEqual([]);
    expect(liegt(spiel)).toEqual([31.5, -2]);
    expect(lage(spiel.stand)).toBe('handgriff');

    // Am alten Platz ist nichts mehr.
    spiel.eingabe({ art: 'aufsetzen', ort: [11, -34] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'absetzen' });

    expect(legeAb(inhalte, spiel, [31.5, -2], [11, -2])).toMatchObject([{ note: 'sauber' }]);
  });

  test('außerhalb der Arbeitsfläche losgelassen gleiten sie an den nächsten Rand', () => {
    const spiel = beimEinlegen();
    legeAb(inhalte, spiel, [11, -34], [-75, 99]);

    expect(liegt(spiel)).toEqual([-50, 44]);
    expect(geladen(spiel).durchgang?.handgriffe).toHaveLength(4);
  });

  test('es zählt der zuletzt gemeldete Fingerort', () => {
    const spiel = beimEinlegen();
    fahre(spiel, [[11, -34], [11, 6], [11, -60]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(liegt(spiel)).toEqual([11, -44]);
  });
});

describe('Unterbrechen beim Einlegen', () => {
  test('abbrechen bringt Gezogenes zurück, auch über dem Ziel', () => {
    const spiel = beimEinlegen();
    const stand = geladen(spiel);
    fahre(spiel, [[11, -34], [11, -12]]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('zurück an die Stelle, wo die Streifen zuletzt aufgenommen wurden', () => {
    const spiel = beimEinlegen();
    legeAb(inhalte, spiel, [11, -34], [41, -34]);
    fahre(spiel, [[41, -34], [0, 0]]);
    spiel.eingabe({ art: 'abbrechen' });

    expect(liegt(spiel)).toEqual([41, -34]);
    spiel.eingabe({ art: 'aufsetzen', ort: [41, -34] });
    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [41, -24] });
  });
});
