import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Inhalte, kaestchen, lage, type Note, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  absetzen,
  amFertigen,
  aufDieAblage,
  beimMaki,
  fahre,
  geladen,
  halbiere,
  LACHS_PLATZ,
  legeAb,
  legeNori,
  legeScheibe,
  legeStreifen,
  macheMaki,
  macheMakiBis,
  macheNigiri,
  MAKI,
  makiHandgriff,
  makiVorrat,
  mitMakiVorrat,
  NIGIRI,
  NORI_PLATZ,
  REIS_PLATZ,
  rolle,
  schneideLachs,
  schuessel,
  tippe,
  verstreiche,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { ablauf, gesten, ablage, versatz, noten, lager } = inhalte.balancing;
const NORI = makiHandgriff(inhalte, 'ablegen', 'noriblatt-legen');
const REIS = makiHandgriff(inhalte, 'ausstreichen');
const SCHEIBE = makiHandgriff(inhalte, 'ablegen', 'lachs-hinlegen');
const LACHSSCHNITT = makiHandgriff(inhalte, 'linie', 'lachs-schneiden').schnitte[0]!.linie;
const STREIFEN = makiHandgriff(inhalte, 'ablegen', 'lachs-einlegen');
const ROLLEN = makiHandgriff(inhalte, 'rollen');
const SCHNITTE = makiHandgriff(inhalte, 'linie', 'schneiden').schnitte;
const rezept = inhalte.rezepte.find((r) => r.id === MAKI)!;
const STUECKE = rezept.ergibt.stuecke;
const bedarf = (zutat: string) => rezept.zutaten.find((z) => z.zutat === zutat)!.menge;

const menge = (spiel: Spiel, platz: number) => spiel.stand.zutatenreihe[platz]?.menge ?? 0;
const mengen = (spiel: Spiel) => [menge(spiel, NORI_PLATZ), menge(spiel, REIS_PLATZ), menge(spiel, LACHS_PLATZ)];
const zwischenstand = (spiel: Spiel) => spiel.stand.durchgang?.zwischenstand;

/** Ein Spiel, in dem von einer Zutat nur so viel daliegt. */
function mitMenge(platz: number, anzahl: number): Spiel {
  const stand = makiVorrat(inhalte);
  const inhalt = stand.zutatenreihe[platz]!;
  stand.zutatenreihe[platz] = anzahl ? { ...inhalt, menge: anzahl } : null;
  return erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);
}

function mit(aendere: (daten: Inhalte) => void): Inhalte {
  const daten = structuredClone(inhalte);
  aendere(daten);
  return daten;
}

/** Wo die Schüssel mit dem Reis steht. */
const REISSCHUESSEL = schuessel(inhalte, REIS_PLATZ);
/** Beim Reisverteilen: Das Noriblatt liegt, der Reis ist noch in der Schüssel. */
const beimReis = (daten: Inhalte = inhalte) => beimMaki(daten, 1);
/** Greift den Reis und fährt mit ihm über `orte`. Der Finger bleibt liegen. */
const streiche = (spiel: Spiel, ...orte: Ort[]) => fahre(spiel, [REISSCHUESSEL, ...orte]);
/** Ein Streifen quer übers Feld, auf dem Hinweg außen herum, damit er sonst nichts bedeckt. */
const STREIFEN_AUF_DEM_FELD: Ort[] = [[-40, -40], [-40, -14], [41, -14]];

describe('M1 Noriblatt legen', () => {
  test('das Blatt hängt am Finger, erst das Loslassen beginnt das Maki und erledigt den Handgriff', () => {
    const spiel = mitMakiVorrat(inhalte);
    const von = schuessel(inhalte, NORI_PLATZ);

    spiel.eingabe({ art: 'aufsetzen', ort: von });
    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: NORI_PLATZ, ort: [von[0], von[1] + gesten.ablegenSchwebehoehe], ziel: null });
    expect(spiel.stand).toEqual(makiVorrat(inhalte));
    absetzen(spiel);

    expect(legeNori(inhalte, spiel)).toEqual([
      { art: 'durchgangBegonnen', sushi: 'maki' },
      { art: 'handgriffFertig', handgriff: NORI.id, note: 'sauber', abweichung: 0, dauer: 0 },
    ]);
    expect(geladen(spiel)).toMatchObject({
      durchgang: { sushi: 'maki', rezept: null, handgriffe: [{ note: 'sauber', versatz: [0, 0] }], zwischenstand: null, seit: 0 },
      ablauf: { art: 'uebergang', seit: 0 },
    });
    expect(mengen(spiel)).toEqual([9, 20, 8]);
  });

  test('daneben zählt die Note, und der Versatz zeigt dorthin', () => {
    const spiel = mitMakiVorrat(inhalte);
    legeNori(inhalte, spiel, 7);

    expect(spiel.stand.durchgang?.handgriffe).toEqual([{ von: 'spieler', note: 'ordentlich', versatz: [versatz.ordentlich, 0] }]);
  });

  test('bis zum Zielradius beginnt es, weiter daneben gleitet das Blatt zurück', () => {
    const am = mitMakiVorrat(inhalte);
    expect(legeNori(inhalte, am, gesten.ablegenZielradius)).toHaveLength(2);

    const daneben = mitMakiVorrat(inhalte);
    expect(legeNori(inhalte, daneben, gesten.ablegenZielradius + 0.1)).toEqual([]);
    expect(daneben.stand).toEqual(makiVorrat(inhalte));
  });

  test.each([
    ['zu wenig Reis', REIS_PLATZ, bedarf('reis') - 1],
    ['gar kein Reis', REIS_PLATZ, 0],
    ['zu wenig Lachs', LACHS_PLATZ, bedarf('lachs') - 1],
    ['gar kein Lachs', LACHS_PLATZ, 0],
  ])('%s: Es beginnt nichts, das Blatt gleitet zurück, und die Tür wippt', (_, platz, anzahl) => {
    const spiel = mitMenge(platz, anzahl);
    const stand = geladen(spiel);

    expect(legeNori(inhalte, spiel)).toEqual([{ art: 'tuerWippt' }]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(legeNori(inhalte, spiel, gesten.ablegenZielradius + 1)).toEqual([]);
  });

  test('genau genug für eine Rolle reicht, danach sind die Plätze leer', () => {
    const stand = makiVorrat(inhalte);
    stand.zutatenreihe[REIS_PLATZ] = { zutat: 'reis', menge: bedarf('reis') };
    stand.zutatenreihe[LACHS_PLATZ] = { zutat: 'lachs', menge: bedarf('lachs') };
    stand.zutatenreihe[NORI_PLATZ] = { zutat: 'nori', menge: bedarf('nori') };
    const spiel = erzeugeSpiel(inhalte, stand, 1);

    macheMakiBis(inhalte, spiel, 3);

    expect(spiel.stand.zutatenreihe).toEqual([null, null, null, null]);
    expect(spiel.stand.durchgang?.rezept).toBe(MAKI);
  });

  test('ein Tipp auf den Nori-Platz legt nichts ab', () => {
    const spiel = mitMakiVorrat(inhalte);

    expect(tippe(spiel, schuessel(inhalte, NORI_PLATZ))).toEqual([]);
    expect(spiel.stand).toEqual(makiVorrat(inhalte));
  });
});

describe('M2 Reis verteilen', () => {
  test('aus den anderen Schüsseln geht nichts, und auf dem Blatt ohne Reis federt die Reisschüssel', () => {
    const spiel = beimReis();
    const stand = geladen(spiel);

    for (const platz of [NORI_PLATZ, LACHS_PLATZ]) {
      expect(tippe(spiel, schuessel(inhalte, platz))).toEqual([{ art: 'platzWippt', platz }]);
    }
    expect([...fahre(spiel, [[-10, 0], [30, 0]]), ...absetzen(spiel)]).toEqual([{ art: 'platzWippt', platz: REIS_PLATZ }]);
    expect(tippe(spiel, [45, -30])).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('der Reis sitzt unter dem Finger und wirkt schon beim Ziehen, abgezogen wird er erst beim vollen Feld', () => {
    const spiel = beimReis();

    expect(spiel.eingabe({ art: 'aufsetzen', ort: REISSCHUESSEL })).toEqual([]);
    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: REIS_PLATZ, ort: REISSCHUESSEL, ziel: null });
    expect(zwischenstand(spiel)).toBeNull();
    spiel.eingabe({ art: 'ziehen', ort: [0, 0] });

    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: REIS_PLATZ, ort: [0, 0], ziel: null });
    const stand = zwischenstand(spiel);
    expect(stand?.geste === 'ausstreichen' && stand.bedeckt.length).toBeGreaterThan(0);
    expect(mengen(spiel)).toEqual([9, 20, 8]);
    expect(absetzen(spiel)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(zwischenstand(spiel)).toEqual(stand);
    expect(geladen(spiel)).toMatchObject({ durchgang: { rezept: null }, ablauf: null });
  });

  test('in mehreren Griffen sind es immer dieselben Portionen', () => {
    const spiel = beimReis();
    for (let i = 0; i < 5; i++) {
      streiche(spiel, ...STREIFEN_AUF_DEM_FELD);
      absetzen(spiel);
    }
    expect(mengen(spiel)).toEqual([9, 20, 8]);

    verstreiche(inhalte, spiel);

    expect(bedarf('reis')).toBe(3);
    expect(mengen(spiel)).toEqual([9, 17, 8]);
  });

  test('der Weg bis zum Feld zählt nicht, bei jedem Griff neu', () => {
    const spiel = beimReis();

    streiche(spiel, [-40, -40], [0, -40], [0, 0]);
    expect(zwischenstand(spiel)).toMatchObject({ wegInnen: expect.closeTo(21), wegAussen: 0 });
    absetzen(spiel);
    streiche(spiel, [-40, -40], [20, -40], [20, -21]);

    expect(zwischenstand(spiel)).toMatchObject({ wegInnen: expect.closeTo(21), wegAussen: 0 });
  });

  test('bedeckt ist, was der ganze Fingerweg nah genug streift, nicht nur sein Ende', () => {
    const spiel = beimReis();

    streiche(spiel, ...STREIFEN_AUF_DEM_FELD);

    const nah = kaestchen(REIS).flatMap(([, y], nummer) => (Math.abs(y + 14) <= gesten.ausstreichenFingerradius ? [nummer] : []));
    const stand = zwischenstand(spiel);
    expect(stand).toMatchObject({ wegInnen: 63, wegAussen: 0 });
    expect(stand?.geste === 'ausstreichen' && stand.bedeckt.toSorted((a, b) => a - b)).toEqual(nah);
  });

  test('Absetzen ist erlaubt, jedes Kästchen zählt nur einmal, und weiter geht es aus der Schüssel', () => {
    const spiel = beimReis();

    streiche(spiel, ...STREIFEN_AUF_DEM_FELD);
    absetzen(spiel);
    const erst = zwischenstand(spiel)!;
    // Ohne neuen Griff in die Schüssel ist kein Reis am Finger.
    zug(spiel, [0, 10], [20, 10]);
    expect(zwischenstand(spiel)).toEqual(erst);
    streiche(spiel, ...STREIFEN_AUF_DEM_FELD);

    expect(zwischenstand(spiel)).toMatchObject({ bedeckt: erst.geste === 'ausstreichen' && erst.bedeckt });
  });

  test(`fertig ist es beim Kästchen Nummer ${REIS.noetig}, danach bewirkt derselbe Finger nichts`, () => {
    const spiel = beimReis();

    const ereignisse = verstreiche(inhalte, spiel);

    expect(ereignisse).toMatchObject([{ art: 'handgriffFertig', handgriff: REIS.id, note: 'sauber', abweichung: 0 }]);
    expect(spiel.stand.durchgang).toMatchObject({ rezept: null, zwischenstand: null });
    expect(mengen(spiel)).toEqual([9, 17, 8]);
    expect(lage(spiel.stand)).toBe('uebergang');

    const nochNicht = beimReis(mit((d) => (makiHandgriff(d, 'ausstreichen').noetig = 60)));
    streiche(nochNicht, [-16, -15], [38, -15], [38, -8], [-16, -8]);
    expect(lage(nochNicht.stand)).toBe('handgriff');
  });

  test.each([
    [0, 'sauber'],
    [60, 'ordentlich'],
    [240, 'eigenwillig'],
  ] as [number, Note][])('%i %%B Weg neben dem Feld: %s', (daneben, note) => {
    const [fertig] = verstreiche(inhalte, beimReis(), daneben);

    expect(fertig).toMatchObject({ note });
  });

  test('die Abweichung ist der Anteil des Wegs neben dem Feld in Prozent', () => {
    const daten = mit((d) => {
      makiHandgriff(d, 'ausstreichen').noetig = 1;
      d.balancing.gesten.ausstreichenFingerradius = 1;
    });
    const spiel = beimReis(daten);
    const [x, y] = kaestchen(REIS)[2 * REIS.spalten]!;

    // Am Rand 30 %B hinaus und zurück, dann aufs erste Kästchen der dritten Reihe.
    const ereignisse = streiche(spiel, [-40, -40], [-40, 0], [-22, 0], [-52, 0], [-22, 0], [x, y]);

    const innen = Math.hypot(x + 22, y);
    expect(ereignisse).toMatchObject([{ art: 'handgriffFertig', abweichung: expect.closeTo((60 / (60 + innen)) * 100) }]);
  });
});

describe('M3a Lachs hinlegen', () => {
  test('nur der Lachs geht, mit ihm steht die Sorte fest, und eine Scheibe ist weg', () => {
    const spiel = beimMaki(inhalte, 2);
    expect(tippe(spiel, schuessel(inhalte, REIS_PLATZ))).toEqual([{ art: 'platzWippt', platz: REIS_PLATZ }]);
    expect(tippe(spiel, schuessel(inhalte, NORI_PLATZ))).toEqual([{ art: 'platzWippt', platz: NORI_PLATZ }]);
    expect(spiel.stand.durchgang?.rezept).toBeNull();

    expect(legeScheibe(inhalte, spiel)).toMatchObject([{ art: 'handgriffFertig', handgriff: SCHEIBE.id, note: 'sauber' }]);

    expect(bedarf('lachs')).toBe(1);
    expect(spiel.stand.durchgang?.rezept).toBe(MAKI);
    expect(mengen(spiel)).toEqual([9, 17, 7]);
    expect(lage(spiel.stand)).toBe('uebergang');
  });

  test('die letzte Scheibe reicht, danach ist die Schüssel leer', () => {
    const spiel = mitMenge(LACHS_PLATZ, 1);
    macheMakiBis(inhalte, spiel, 2);

    legeScheibe(inhalte, spiel);

    expect(spiel.stand.zutatenreihe[LACHS_PLATZ]).toBeNull();
    expect(spiel.stand.durchgang?.rezept).toBe(MAKI);
  });

  test('weit daneben gleitet sie zurück, nichts ist verbraucht, und die Sorte bleibt offen', () => {
    const spiel = beimMaki(inhalte, 2);
    const stand = geladen(spiel);

    expect(legeScheibe(inhalte, spiel, gesten.ablegenZielradius + 0.1)).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('M3b Lachs schneiden', () => {
  const offen = () => beimMaki(inhalte, 3);
  const { messVon, messBis } = LACHSSCHNITT;

  test('ein Schnitt genügt, ohne Umlegen, und es geht kein Lachs mehr ab', () => {
    const spiel = offen();
    const vorher = mengen(spiel);

    expect(schneideLachs(inhalte, spiel)).toMatchObject([
      { art: 'teilschritt', nummer: 0 },
      { art: 'handgriffFertig', handgriff: 'lachs-schneiden', note: 'sauber', abweichung: 0 },
    ]);

    expect(geladen(spiel)).toMatchObject({ durchgang: { zwischenstand: null }, ablauf: { art: 'uebergang', seit: 0 } });
    expect(mengen(spiel)).toEqual(vorher);
  });

  test.each([
    [0, 'sauber'],
    [7, 'ordentlich'],
    [12, 'eigenwillig'],
  ] as [number, Note][])('%i %%B neben der Linie: %s', (daneben, note) => {
    expect(schneideLachs(inhalte, offen(), daneben).at(-1)).toMatchObject({ note, abweichung: expect.closeTo(daneben) });
  });

  test('ein halber Schnitt bleibt stehen, und die andere Hälfte genügt', () => {
    const spiel = offen();
    const mitte: Ort = [(messVon[0] + messBis[0]) / 2, messVon[1]];

    zug(spiel, messVon, mitte);

    expect(zwischenstand(spiel)).toMatchObject({ geste: 'linie', abstaende: [], angeschnitten: { von: 0, bis: 0.5 } });
    expect(zug(spiel, mitte, messBis).map((e) => e.art)).toEqual(['teilschritt', 'handgriffFertig']);
  });
});

describe('M3c Lachs einlegen', () => {
  const offen = () => beimMaki(inhalte, 4);
  const start = STREIFEN.start as Ort;

  test('die Streifen hängen am Finger und liegen auf dem Reis, ohne dass noch etwas abgeht', () => {
    const spiel = offen();
    const vorher = mengen(spiel);
    spiel.eingabe({ art: 'aufsetzen', ort: start });
    expect(spiel.gezogen).toMatchObject({ was: 'gegenstand' });
    absetzen(spiel);

    expect(legeStreifen(inhalte, spiel)).toMatchObject([{ art: 'handgriffFertig', handgriff: STREIFEN.id, note: 'sauber' }]);

    expect(mengen(spiel)).toEqual(vorher);
  });

  test('aus der Schüssel geht jetzt nichts mehr', () => {
    const spiel = offen();

    expect(tippe(spiel, schuessel(inhalte, LACHS_PLATZ))).toEqual([]);
    expect(spiel.gezogen).toBeNull();
  });

  test('auch an ihren Enden, 28 %B neben der Mitte, lassen sie sich greifen', () => {
    const spiel = offen();

    for (const seite of [-1, 1]) {
      spiel.eingabe({ art: 'aufsetzen', ort: [start[0] + seite * 28, start[1]] });
      expect(spiel.gezogen).toMatchObject({ was: 'gegenstand' });
      spiel.eingabe({ art: 'abbrechen' });
    }
    spiel.eingabe({ art: 'aufsetzen', ort: [start[0] + gesten.ablegenGreifradius + 0.1, start[1]] });
    expect(spiel.gezogen).toBeNull();
  });

  test('weit daneben bleiben sie liegen und lassen sich dort wieder greifen', () => {
    const spiel = offen();
    const [x, y] = STREIFEN.ziel;

    expect(legeStreifen(inhalte, spiel, gesten.ablegenZielradius + 0.1)).toEqual([]);

    const liegt: Ort = [x + gesten.ablegenZielradius + 0.1, y];
    expect(zwischenstand(spiel)).toMatchObject({ geste: 'ablegen', ort: [expect.closeTo(liegt[0]), liegt[1]] });
    expect(legeAb(inhalte, spiel, liegt, STREIFEN.ziel)).toMatchObject([{ art: 'handgriffFertig', handgriff: STREIFEN.id }]);
  });
});

describe('M4 Rollen', () => {
  const offen = () => beimMaki(inhalte, 5);
  const stueck = ROLLEN.weg / ROLLEN.abschnitte;

  test('es zählt nur neuer Weg nach oben, jeder Zug von dort, wo er aufsetzt', () => {
    const spiel = offen();

    expect(tippe(spiel, [20, 30])).toEqual([]);
    expect(zwischenstand(spiel)).toBeNull();
    fahre(spiel, [[0, 0], [0, 10], [0, -20]]);
    expect(zwischenstand(spiel)).toEqual({ geste: 'rollen', weg: 10, seitlich: 0 });
    fahre(spiel, [[0, 0], [0, 10], [0, -5], [0, 10], [0, 14]]);
    expect(zwischenstand(spiel)).toMatchObject({ weg: 24 });
    zug(spiel, [0, 40], [0, -40]);
    expect(zwischenstand(spiel)).toMatchObject({ weg: 24 });
  });

  test('seitlich zählt nur zusammen mit gezähltem Weg, links gegen rechts', () => {
    const spiel = offen();

    fahre(spiel, [[0, 0], [4, 5]]);
    expect(zwischenstand(spiel)).toMatchObject({ weg: 5, seitlich: 4 });
    // Zurück und zur Seite zählt nicht, erst das Stück über der höchsten Stelle, anteilig.
    spiel.eingabe({ art: 'ziehen', ort: [20, 1] });
    spiel.eingabe({ art: 'ziehen', ort: [12, 9] });
    expect(zwischenstand(spiel)).toMatchObject({ weg: 9, seitlich: 0 });
  });

  test('das Noriblatt knistert je Abschnitt, bei einem schnellen Zug mehrmals auf einmal', () => {
    const spiel = offen();

    expect(fahre(spiel, [[0, -20], [0, -20 + stueck - 1]])).toEqual([]);
    expect(spiel.eingabe({ art: 'ziehen', ort: [0, -20 + stueck] })).toEqual([{ art: 'teilschritt', nummer: 0 }]);
    expect(spiel.eingabe({ art: 'ziehen', ort: [0, 40] })).toEqual([
      { art: 'teilschritt', nummer: 1 },
      { art: 'teilschritt', nummer: 2 },
      expect.objectContaining({ art: 'handgriffFertig', handgriff: ROLLEN.id, note: 'sauber', abweichung: 0 }),
    ]);
    expect(lage(spiel.stand)).toBe('uebergang');
  });

  test('was über den Rollweg hinausgeht, zählt nicht mehr, auch nicht zur Seite', () => {
    const spiel = offen();

    const ereignisse = fahre(spiel, [[0, -40], [20, 60]]);

    const grad = (Math.atan((20 * (ROLLEN.weg / 100)) / ROLLEN.weg) * 180) / Math.PI;
    expect(ereignisse.at(-1)).toMatchObject({ abweichung: expect.closeTo(grad), note: 'sauber' });
  });

  test.each([
    [14.9, 'sauber'],
    [15.1, 'ordentlich'],
    [24.9, 'ordentlich'],
    [25.1, 'eigenwillig'],
  ] as [number, Note][])('%f Grad schräg: %s', (grad, note) => {
    const spiel = offen();

    expect(rolle(inhalte, spiel, grad).at(-1)).toMatchObject({ note, abweichung: expect.closeTo(grad) });
  });

  test('ein Bogen, der zur Mitte zurückführt, gleicht sich aus, über mehrere Züge hinweg', () => {
    const spiel = offen();

    fahre(spiel, [[0, -30], [20, -6]]);
    absetzen(spiel);
    const ereignisse = fahre(spiel, [[10, -30], [-10, -6]]);

    expect(ereignisse.at(-1)).toMatchObject({ abweichung: 0, note: 'sauber' });
  });
});

describe('M5 Schneiden', () => {
  const offen = () => beimMaki(inhalte, 6);

  test('dreimal halbieren, dazwischen legen sich die Teile um', () => {
    const spiel = offen();
    const { messVon, messBis } = SCHNITTE[0]!.linie;

    expect(zug(spiel, messVon, messBis)).toEqual([{ art: 'teilschritt', nummer: 0 }]);
    expect(geladen(spiel)).toMatchObject({
      durchgang: { zwischenstand: { geste: 'linie', abstaende: [0], angeschnitten: null } },
      ablauf: { art: 'umlegen', seit: 0 },
    });
    spiel.vergehen(ablauf.umlegen - 0.01);
    expect(lage(spiel.stand)).toBe('umlegen');
    spiel.vergehen(0.01);
    expect(lage(spiel.stand)).toBe('handgriff');

    expect(halbiere(inhalte, spiel)).toEqual([{ art: 'teilschritt', nummer: 1 }]);
    expect(halbiere(inhalte, spiel)).toMatchObject([
      { art: 'teilschritt', nummer: 2 },
      { art: 'handgriffFertig', handgriff: 'schneiden', note: 'sauber', abweichung: 0 },
      { art: 'durchgangFertig' },
    ]);
    expect(geladen(spiel)).toMatchObject({ durchgang: null, ablauf: null });
  });

  test('die Note kommt aus dem einfachen Mittel der drei Schnitte', () => {
    const spiel = offen();

    halbiere(inhalte, spiel, 0);
    halbiere(inhalte, spiel, 3);
    const ereignisse = halbiere(inhalte, spiel, 12);

    expect(ereignisse.at(-2)).toMatchObject({ abweichung: expect.closeTo(5), note: 'ordentlich' });
  });

  test('jeder Schnitt hat seine eigene Messstrecke: Die erste reicht beim zweiten nicht', () => {
    const spiel = offen();
    halbiere(inhalte, spiel);
    const { messVon, messBis } = SCHNITTE[0]!.linie;

    expect(zug(spiel, messVon, messBis)).toEqual([]);
    expect(zwischenstand(spiel)).toMatchObject({ abstaende: [0], angeschnitten: { von: 0.25, bis: 0.75 } });
  });

  test('wer nur aufsetzt oder zu weit von der Linie beginnt, hat nichts berührt', () => {
    const spiel = offen();
    const { messVon } = SCHNITTE[0]!.linie;

    tippe(spiel, messVon);
    zug(spiel, [gesten.linieGreifabstand + 1, 10], [0, -10]);

    expect(zwischenstand(spiel)).toBeNull();
  });
});

describe('umlegen sperrt jede Eingabe', () => {
  test.each([1, 2])('nach Schnitt %i', (schnitte) => {
    const spiel = beimMaki(inhalte, 6);
    for (let i = 1; i < schnitte; i++) halbiere(inhalte, spiel);
    const { messVon, messBis } = SCHNITTE[schnitte - 1]!.linie;
    fahre(spiel, [messVon, messBis]);
    expect(lage(spiel.stand)).toBe('umlegen');
    const stand = geladen(spiel);
    const naechster = SCHNITTE[schnitte]!.linie;

    // Derselbe Finger, ein neuer Wisch, Tipps auf alles, was sonst etwas bewirkt.
    const ereignisse = [
      ...spiel.eingabe({ art: 'ziehen', ort: naechster.messVon }),
      ...spiel.eingabe({ art: 'ziehen', ort: naechster.messBis }),
      ...absetzen(spiel),
      ...zug(spiel, naechster.messVon, naechster.messBis),
      ...[NORI_PLATZ, REIS_PLATZ, LACHS_PLATZ].flatMap((platz) => tippe(spiel, schuessel(inhalte, platz))),
      ...tippe(spiel, lager.tuer.ort),
      ...tippe(spiel, ablage.ort),
      ...spiel.eingabe({ art: 'abbrechen' }),
    ];

    expect(ereignisse).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);

    // Auch ein Finger, der liegen bleibt, schneidet danach erst nach neuem Aufsetzen.
    spiel.eingabe({ art: 'aufsetzen', ort: naechster.messVon });
    spiel.vergehen(ablauf.umlegen);
    expect(spiel.eingabe({ art: 'ziehen', ort: naechster.messBis })).toEqual([]);
    expect(zwischenstand(spiel)).toEqual(stand.durchgang!.zwischenstand);
  });

  test('die Zeit dafür zählt nicht zur Dauer des Handgriffs', () => {
    const spiel = beimMaki(inhalte, 6);
    const seit = spiel.stand.durchgang!.seit;
    const { messVon, messBis } = SCHNITTE[0]!.linie;
    zug(spiel, messVon, messBis);

    spiel.vergehen(ablauf.umlegen + 1);

    expect(spiel.stand.durchgang!.seit).toBeCloseTo(seit + 1);
  });
});

describe('fertig und Qualität', () => {
  test('mit dem dritten Schnitt liegen alle 8 ohne vergangene Zeit bereit, mit der Note aller sieben Handgriffe', () => {
    const spiel = beimMaki(inhalte, 6);
    halbiere(inhalte, spiel);
    halbiere(inhalte, spiel);

    const ereignisse = halbiere(inhalte, spiel);

    expect(ereignisse.map((e) => e.art)).toEqual(['teilschritt', 'handgriffFertig', 'durchgangFertig']);
    expect(ereignisse[2]).toEqual({ art: 'durchgangFertig', rezept: MAKI, qualitaet: 100, stufe: 'prachtstueck', blueten: 3 });
    expect(geladen(spiel)).toMatchObject({
      durchgang: null,
      ablauf: null,
      vorDemChef: { rezept: MAKI, stuecke: STUECKE, qualitaet: 100 },
      bekannteRezepte: [MAKI],
    });
    expect(lage(spiel.stand)).toBe('bereit');
    expect(spiel.stand.vorDemChef!.handgriffe).toHaveLength(7);
    spiel.eingabe({ art: 'aufsetzen', ort: amFertigen(inhalte, spiel) });
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', stuecke: STUECKE });
  });

  const S: Note = 'sauber';
  const O: Note = 'ordentlich';
  const E: Note = 'eigenwillig';

  test.each([
    ['3 Sauber, 4 Ordentlich', [S, O, S, O, S, O, O], 86, 'schoener-teller'],
    ['7 Eigenwillig', [E, E, E, E, E, E, E], 50, 'hausgemacht'],
  ] as [string, Note[], number, string][])('%s', (_, gewollt, qualitaet, stufe) => {
    const spiel = mitMakiVorrat(inhalte);

    const ereignisse = macheMaki(inhalte, spiel, gewollt);

    expect(ereignisse.flatMap((e) => (e.art === 'handgriffFertig' ? [e.note] : []))).toEqual(gewollt);
    expect(ereignisse.at(-1)).toMatchObject({ art: 'durchgangFertig', qualitaet, stufe });
    expect(spiel.stand.vorDemChef).toMatchObject({ qualitaet });
    expect(Math.round(gewollt.reduce((summe, note) => summe + noten[note].punkte, 0) / 7)).toBe(qualitaet);
    expect(mengen(spiel)).toEqual([9, 17, 7]);
  });
});

describe('Maki und Ablage', () => {
  const ORTE = (sushi: 'nigiri' | 'maki') => ablage.plaetze.find((p) => p.sushi === sushi)!.stuecke;

  function fertig(): Spiel {
    const spiel = mitMakiVorrat(inhalte);
    macheMaki(inhalte, spiel);
    return spiel;
  }

  test('alle 8 Stücke gehen auf einmal hinüber, dann ist der Platz frei', () => {
    const spiel = fertig();
    spiel.eingabe({ art: 'aufsetzen', ort: amFertigen(inhalte, spiel) });
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', ziel: { art: 'ablage', stuecke: STUECKE } });
    absetzen(spiel);

    expect(aufDieAblage(inhalte, spiel)).toEqual([{ art: 'abgelegt', rezept: MAKI, stuecke: STUECKE }]);

    expect(geladen(spiel).ablage).toEqual(Array(STUECKE).fill({ rezept: MAKI, qualitaet: 100 }));
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('ist der Maki-Platz belegt, wippt er, und die zweite Rolle bleibt vor dem Chef', () => {
    const spiel = fertig();
    aufDieAblage(inhalte, spiel);
    macheMaki(inhalte, spiel);
    const stand = geladen(spiel);

    spiel.eingabe({ art: 'aufsetzen', ort: amFertigen(inhalte, spiel) });
    expect(spiel.gezogen).toMatchObject({ ziel: null });
    absetzen(spiel);

    expect(aufDieAblage(inhalte, spiel)).toEqual([{ art: 'ablageWippt', sushi: 'maki' }]);
    expect(geladen(spiel)).toEqual(stand);
    expect(mengen(spiel)).toEqual([8, 14, 6]);
  });

  test('liegen schon Stücke da, geht nur hinüber, was Platz hat', () => {
    const stand = { ...geladen(fertig()), ablage: Array(5).fill({ rezept: MAKI, qualitaet: 70 }) };
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);

    expect(aufDieAblage(inhalte, spiel)).toEqual([{ art: 'abgelegt', rezept: MAKI, stuecke: 3 }]);
    expect(spiel.stand.ablage).toHaveLength(STUECKE);
    expect(spiel.stand.vorDemChef?.stuecke).toBe(STUECKE - 3);
    expect(lage(spiel.stand)).toBe('bereit');
  });

  test.each([
    ['erst Nigiri, dann Maki', ['nigiri', 'maki']],
    ['erst Maki, dann Nigiri', ['maki', 'nigiri']],
  ] as const)('%s: Beide Plätze füllen sich, und der Finger fasst die nächste Art', (_, reihenfolge) => {
    const spiel = mitMakiVorrat(inhalte);
    for (const sushi of reihenfolge) {
      if (sushi === 'maki') macheMaki(inhalte, spiel);
      else macheNigiri(inhalte, spiel);
      aufDieAblage(inhalte, spiel);
    }

    expect(spiel.stand.ablage.filter((s) => s.rezept === MAKI)).toHaveLength(STUECKE);
    expect(spiel.stand.ablage.filter((s) => s.rezept === NIGIRI)).toHaveLength(1);
    for (const [ort, erwartet] of [[ORTE('nigiri')[0]!, NIGIRI], [ORTE('maki')[0]!, MAKI], [ORTE('maki')[7]!, MAKI]] as const) {
      spiel.eingabe({ art: 'aufsetzen', ort });
      expect(spiel.gezogen).toMatchObject({ was: 'vorrat', rezept: erwartet });
      spiel.eingabe({ art: 'abbrechen' });
    }
  });
});

// `abbrechen` lässt den Stand, wie er ist: Nur der Finger und das Getragene sind weg.
describe('abbrechen', () => {
  function bricht(spiel: Spiel): Spielstand {
    const stand = geladen(spiel);
    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.finger).toBeNull();
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(spiel.eingabe({ art: 'ziehen', ort: [0, 40] })).toEqual([]);
    expect(absetzen(spiel)).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    return stand;
  }

  test.each([
    ['beim Noriblatt', 0, NORI_PLATZ, NORI.ziel],
    ['beim Reis', 1, REIS_PLATZ, [11, 1] as Ort],
    ['bei der Lachsscheibe', 2, LACHS_PLATZ, SCHEIBE.ziel],
  ])('%s: Es liegt wieder in seiner Schüssel', (_, nummer, platz, [x, y]) => {
    const spiel = beimMaki(inhalte, nummer);
    const vorher = mengen(spiel);
    fahre(spiel, [schuessel(inhalte, platz), [x, y - gesten.ablegenSchwebehoehe]]);
    expect(spiel.gezogen).not.toBeNull();

    bricht(spiel);

    expect(mengen(spiel)).toEqual(vorher);
  });

  test('beim Lachsschnitt bleibt der halbe Schnitt stehen, und es geht dort weiter', () => {
    const spiel = beimMaki(inhalte, 3);
    const { messVon, messBis } = LACHSSCHNITT;
    const mitte: Ort = [(messVon[0] + messBis[0]) / 2, messVon[1]];
    fahre(spiel, [messVon, mitte]);

    const stand = bricht(spiel);

    expect(stand.durchgang?.zwischenstand).toEqual({
      geste: 'linie',
      abstaende: [],
      angeschnitten: { von: 0, bis: 0.5, abstandssumme: 0 },
    });
    expect(zug(spiel, mitte, messBis).map((e) => e.art)).toEqual(['teilschritt', 'handgriffFertig']);
  });

  test('gezogene Streifen liegen wieder, wo sie aufgenommen wurden', () => {
    const spiel = beimMaki(inhalte, 4);
    const start = STREIFEN.start as Ort;
    fahre(spiel, [start, [start[0], start[1] + 10]]);
    expect(spiel.gezogen).not.toBeNull();

    const stand = bricht(spiel);

    expect(stand.durchgang?.zwischenstand).toBeNull();
  });

  test('beim Reis bleibt `bedeckt` samt Weg stehen, und es geht dort weiter', () => {
    const spiel = beimReis();
    streiche(spiel, ...STREIFEN_AUF_DEM_FELD);

    const stand = bricht(spiel);

    expect(stand.durchgang?.zwischenstand).toMatchObject({ geste: 'ausstreichen', wegInnen: 63 });
    expect(verstreiche(inhalte, spiel)).toMatchObject([{ art: 'handgriffFertig', handgriff: REIS.id }]);
  });

  test('beim Rollen bleiben `weg` und `seitlich` stehen', () => {
    const spiel = beimMaki(inhalte, 5);
    fahre(spiel, [[0, -20], [5, 0]]);

    const stand = bricht(spiel);

    expect(stand.durchgang?.zwischenstand).toEqual({ geste: 'rollen', weg: 20, seitlich: 5 });
    zug(spiel, [0, 0], [0, 10]);
    expect(zwischenstand(spiel)).toMatchObject({ weg: 30, seitlich: 5 });
  });

  test('beim Schneiden bleiben `abstaende` und `angeschnitten` stehen', () => {
    const spiel = beimMaki(inhalte, 6);
    halbiere(inhalte, spiel, 2);
    const { messVon } = SCHNITTE[1]!.linie;
    fahre(spiel, [messVon, [0, 0]]);

    const stand = bricht(spiel);

    expect(stand.durchgang?.zwischenstand).toEqual({
      geste: 'linie',
      abstaende: [2],
      angeschnitten: { von: 0, bis: 0.5, abstandssumme: 0 },
    });
    expect(zug(spiel, [0, 0], SCHNITTE[1]!.linie.messBis)).toEqual([{ art: 'teilschritt', nummer: 1 }]);
  });
});

// Jeder Wert wird verstellt. Stünde er fest im Code, bliebe das Verhalten gleich.
describe('die Zahlen des Maki kommen aus den Daten', () => {
  test('Fingerradius und Rand beim Ausstreichen, Grenzwerte', () => {
    const daten = mit((d) => {
      d.balancing.gesten.ausstreichenFingerradius = 1;
      d.balancing.gesten.ausstreichenRand = 20;
      d.balancing.grenzwerte.ausstreichen = { sauber: 40, ordentlich: 50 };
      makiHandgriff(d, 'ausstreichen').noetig = 1;
    });
    const spiel = beimReis(daten);
    const [x, y] = kaestchen(REIS)[0]!;

    expect(streiche(spiel, [x, -38], [x, y - 1.1]).map((e) => e.art)).toEqual([]);
    // Mit dem breiten Rand liegt schon die Schüssel beim Feld.
    const weg = Math.hypot(x - REISSCHUESSEL[0], -38 - REISSCHUESSEL[1]) + 38 + y - 1.1;
    expect(zwischenstand(spiel)).toMatchObject({ wegAussen: expect.closeTo(0), wegInnen: expect.closeTo(weg) });
    expect(spiel.eingabe({ art: 'ziehen', ort: [x, y - 0.9] })).toMatchObject([{ note: 'sauber' }]);
  });

  test('Rollweg, Abschnitte und Grenzwerte beim Rollen', () => {
    const daten = mit((d) => {
      makiHandgriff(d, 'rollen').weg = 20;
      makiHandgriff(d, 'rollen').abschnitte = 2;
      d.balancing.grenzwerte.rollen = { sauber: 1, ordentlich: 2 };
    });
    const spiel = beimMaki(daten, 5);

    expect(fahre(spiel, [[0, 0], [0.5, 10], [1, 20]])).toMatchObject([
      { art: 'teilschritt', nummer: 0 },
      { art: 'teilschritt', nummer: 1 },
      { art: 'handgriffFertig', note: 'eigenwillig' },
    ]);
  });

  test('Zahl der Schnitte, Dauer des Umlegens und Grenzwerte', () => {
    const daten = mit((d) => {
      makiHandgriff(d, 'linie', 'schneiden').schnitte.pop();
      d.balancing.ablauf.umlegen = 3;
      d.balancing.grenzwerte.schnitt = { sauber: 0.5, ordentlich: 1 };
    });
    const spiel = beimMaki(daten, 6);
    const { messVon, messBis } = SCHNITTE[0]!.linie;
    zug(spiel, [messVon[0] + 2, messVon[1]], [messBis[0] + 2, messBis[1]]);
    spiel.vergehen(2.9);
    expect(lage(spiel.stand)).toBe('umlegen');
    spiel.vergehen(0.1);

    expect(halbiere(daten, spiel, 2)).toMatchObject([{ art: 'teilschritt' }, { art: 'handgriffFertig', note: 'eigenwillig' }, { art: 'durchgangFertig' }]);
  });

  test('die Mengen aus dem Rezept', () => {
    const daten = mit((d) => d.rezepte.find((r) => r.id === MAKI)!.zutaten.forEach((z) => (z.menge += 1)));
    const spiel = beimReis(daten);

    verstreiche(daten, spiel);

    expect(mengen(spiel)).toEqual([8, 16, 8]);
  });
});
