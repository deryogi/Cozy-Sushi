import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Inhalte, kaestchen, lage, type Note, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  absetzen,
  beimMaki,
  fahre,
  feldmitte,
  geladen,
  halbiere,
  LACHS_PLATZ,
  legeAb,
  legeHaufen,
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
  richteAn,
  rolle,
  schneideLachs,
  schuessel,
  tippe,
  verstreiche,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { ablauf, gesten, ablage, teller, versatz, noten, lager } = inhalte.balancing;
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

/** Der Haufen liegt, noch nichts ist verteilt. */
function mitHaufen(daten: Inhalte = inhalte): Spiel {
  const spiel = beimMaki(daten, 1);
  legeHaufen(daten, spiel);
  return spiel;
}

describe('M1 Noriblatt legen', () => {
  test('das Blatt hängt am Finger, erst das Loslassen beginnt das Maki und erledigt den Handgriff', () => {
    const spiel = mitMakiVorrat(inhalte);
    const von = schuessel(inhalte, NORI_PLATZ);

    spiel.eingabe({ art: 'aufsetzen', ort: von });
    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: NORI_PLATZ, ort: [von[0], von[1] + gesten.ablegenSchwebehoehe] });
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

    expect(spiel.stand.durchgang?.handgriffe).toEqual([{ von: 'spieler', note: 'ordentlich', versatz: [versatz.auflegen.ordentlich, 0] }]);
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
  test('vor dem Reis wippt alles andere, und Streichen über das Feld bewirkt nichts', () => {
    const spiel = beimMaki(inhalte, 1);
    const stand = geladen(spiel);

    for (const platz of [NORI_PLATZ, LACHS_PLATZ]) {
      expect(tippe(spiel, schuessel(inhalte, platz))).toEqual([{ art: 'platzWippt', platz }]);
    }
    expect([...fahre(spiel, [[-10, 0], [30, 0]]), ...absetzen(spiel)]).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('der Haufen liegt ohne Note und ohne Übergang, die Sorte bleibt offen', () => {
    const spiel = beimMaki(inhalte, 1);
    spiel.eingabe({ art: 'aufsetzen', ort: schuessel(inhalte, REIS_PLATZ) });
    expect(spiel.gezogen).toMatchObject({ was: 'zutat', platz: REIS_PLATZ });
    absetzen(spiel);

    expect(legeHaufen(inhalte, spiel)).toEqual([]);

    expect(zwischenstand(spiel)).toEqual({ geste: 'ausstreichen', bedeckt: [], wegInnen: 0, wegAussen: 0 });
    expect(geladen(spiel)).toMatchObject({ durchgang: { rezept: null }, ablauf: null });
    expect(mengen(spiel)).toEqual([9, 16, 8]);
  });

  test('weiter als der Zielradius neben der Mitte des Felds gleitet der Reis zurück', () => {
    const spiel = beimMaki(inhalte, 1);
    const [x, y] = feldmitte(inhalte);
    const reis = schuessel(inhalte, REIS_PLATZ);

    expect(legeAb(inhalte, spiel, reis, [x + gesten.beginnenZielradius + 0.1, y])).toEqual([]);
    expect(zwischenstand(spiel)).toBeNull();
    expect(mengen(spiel)).toEqual([9, 20, 8]);
    legeAb(inhalte, spiel, reis, [x + gesten.beginnenZielradius, y]);
    expect(mengen(spiel)).toEqual([9, 16, 8]);
  });

  test('bedeckt ist, was der ganze Fingerweg nah genug streift, nicht nur sein Ende', () => {
    const spiel = mitHaufen();

    fahre(spiel, [[-19, -14], [41, -14]]);

    const nah = kaestchen(REIS).flatMap(([, y], nummer) => (Math.abs(y + 14) <= gesten.ausstreichenFingerradius ? [nummer] : []));
    const stand = zwischenstand(spiel);
    expect(stand).toMatchObject({ wegInnen: 60, wegAussen: 0 });
    expect(stand?.geste === 'ausstreichen' && stand.bedeckt.toSorted((a, b) => a - b)).toEqual(nah);
  });

  test('Absetzen ist erlaubt, jedes Kästchen zählt nur einmal, und schon das Aufsetzen bedeckt', () => {
    const spiel = mitHaufen();

    tippe(spiel, feldmitte(inhalte));
    const erst = zwischenstand(spiel)!;
    tippe(spiel, feldmitte(inhalte));

    expect(erst).toMatchObject({ geste: 'ausstreichen', wegInnen: 0 });
    expect(erst.geste === 'ausstreichen' && erst.bedeckt.length).toBeGreaterThan(0);
    expect(zwischenstand(spiel)).toEqual(erst);
  });

  test(`fertig ist es beim Kästchen Nummer ${REIS.noetig}, danach bewirkt derselbe Finger nichts`, () => {
    const spiel = mitHaufen();

    const ereignisse = verstreiche(inhalte, spiel);

    expect(ereignisse).toMatchObject([{ art: 'handgriffFertig', handgriff: REIS.id, note: 'sauber', abweichung: 0 }]);
    expect(spiel.stand.durchgang).toMatchObject({ rezept: null, zwischenstand: null });
    expect(lage(spiel.stand)).toBe('uebergang');

    const nochNicht = mitHaufen(mit((d) => (makiHandgriff(d, 'ausstreichen').noetig = 60)));
    fahre(nochNicht, [[-16, -15], [38, -15], [38, -8], [-16, -8]]);
    expect(lage(nochNicht.stand)).toBe('handgriff');
  });

  test.each([
    [0, 'sauber'],
    [60, 'ordentlich'],
    [240, 'eigenwillig'],
  ] as [number, Note][])('%i %%B Weg unter dem Feld: %s', (daneben, note) => {
    const spiel = mitHaufen();

    const [fertig] = verstreiche(inhalte, spiel, daneben);

    expect(fertig).toMatchObject({ note });
  });

  test('die Abweichung ist der Anteil des Wegs neben dem Feld in Prozent', () => {
    const daten = mit((d) => (makiHandgriff(d, 'ausstreichen').noetig = 1));
    const spiel = mitHaufen(daten);

    // Unter dem Feld 30 %B, dann senkrecht hinauf: bis y = −21 zählt noch als daneben, ab da als beim Feld.
    const ereignisse = fahre(spiel, [[-30, -40], [0, -40], [0, -24], [0, -14]]);

    const daneben = 30 + 16 + 3;
    expect(ereignisse).toMatchObject([{ art: 'handgriffFertig', abweichung: expect.closeTo((daneben / (daneben + 7)) * 100) }]);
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
    expect(mengen(spiel)).toEqual([9, 16, 7]);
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
    ]);
    expect(geladen(spiel)).toMatchObject({ durchgang: { zwischenstand: null }, ablauf: { art: 'uebergang' } });
  });

  test('die Note kommt aus dem einfachen Mittel der drei Schnitte', () => {
    const spiel = offen();

    halbiere(inhalte, spiel, 0);
    halbiere(inhalte, spiel, 3);
    const ereignisse = halbiere(inhalte, spiel, 12);

    expect(ereignisse.at(-1)).toMatchObject({ abweichung: expect.closeTo(5), note: 'ordentlich' });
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

describe('M6 Anrichten und Qualität', () => {
  test('alle 8 Stücke bleiben auf dem Teller, mit der Note aller acht Handgriffe', () => {
    const spiel = beimMaki(inhalte, 7);

    const ereignisse = richteAn(inhalte, spiel);

    expect(ereignisse.map((e) => e.art)).toEqual(['handgriffFertig', 'durchgangFertig']);
    expect(ereignisse[1]).toEqual({ art: 'durchgangFertig', rezept: MAKI, qualitaet: 100, stufe: 'prachtstueck', blueten: 3 });
    expect(geladen(spiel)).toMatchObject({
      durchgang: null,
      vorDemChef: { rezept: MAKI, stuecke: STUECKE, qualitaet: 100 },
      bekannteRezepte: [MAKI],
    });
    expect(spiel.stand.vorDemChef!.handgriffe).toHaveLength(8);
  });

  const S: Note = 'sauber';
  const O: Note = 'ordentlich';
  const E: Note = 'eigenwillig';

  // Die Rechenbeispiele aus Design 2.6.
  test.each([
    ['4 Sauber, 4 Ordentlich', [S, O, S, O, S, O, S, O], 88, 'schoener-teller', 2],
    ['8 Eigenwillig', [E, E, E, E, E, E, E, E], 50, 'hausgemacht', 1],
  ] as [string, Note[], number, string, number][])('%s', (_, gewollt, qualitaet, stufe, blueten) => {
    const spiel = mitMakiVorrat(inhalte);

    const ereignisse = macheMaki(inhalte, spiel, gewollt);

    expect(ereignisse.flatMap((e) => (e.art === 'handgriffFertig' ? [e.note] : []))).toEqual(gewollt);
    expect(spiel.stand.vorDemChef).toMatchObject({ qualitaet, stufe, blueten });
    expect(Math.round(gewollt.reduce((summe, note) => summe + noten[note].punkte, 0) / 8)).toBe(qualitaet);
    expect(mengen(spiel)).toEqual([9, 16, 7]);
  });
});

describe('Maki und Ablage', () => {
  const unter = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];
  const aufDieAblage = (spiel: Spiel) => zug(spiel, teller.ort, unter(ablage.ort));
  const ORTE = (sushi: 'nigiri' | 'maki') => ablage.plaetze.find((p) => p.sushi === sushi)!.stuecke;

  function fertig(): Spiel {
    const spiel = mitMakiVorrat(inhalte);
    macheMaki(inhalte, spiel);
    return spiel;
  }

  test('alle 8 Stücke gehen auf einmal hinüber, dann ist der Platz frei', () => {
    const spiel = fertig();
    spiel.eingabe({ art: 'aufsetzen', ort: teller.ort });
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', ziel: { art: 'ablage', stuecke: STUECKE } });
    absetzen(spiel);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: MAKI, stuecke: STUECKE }]);

    expect(geladen(spiel).ablage).toEqual(Array(STUECKE).fill({ rezept: MAKI, qualitaet: 100 }));
    spiel.vergehen(ablauf.tellerHinaus);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('ist der Maki-Platz belegt, wippt er, und die zweite Rolle bleibt vor dem Chef', () => {
    const spiel = fertig();
    aufDieAblage(spiel);
    spiel.vergehen(ablauf.tellerHinaus);
    macheMaki(inhalte, spiel);
    const stand = geladen(spiel);

    spiel.eingabe({ art: 'aufsetzen', ort: teller.ort });
    expect(spiel.gezogen).toMatchObject({ ziel: null });
    absetzen(spiel);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'ablageWippt', sushi: 'maki' }]);
    expect(geladen(spiel)).toEqual(stand);
    expect(mengen(spiel)).toEqual([8, 12, 6]);
  });

  test('liegen schon Stücke da, geht nur hinüber, was Platz hat', () => {
    const stand = { ...geladen(fertig()), ablage: Array(5).fill({ rezept: MAKI, qualitaet: 70 }) };
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: MAKI, stuecke: 3 }]);
    expect(spiel.stand.ablage).toHaveLength(STUECKE);
    expect(spiel.stand.vorDemChef?.stuecke).toBe(STUECKE - 3);
    expect(lage(spiel.stand)).toBe('bereit');
  });

  test.each([
    ['erst Nigiri, dann Maki', ['nigiri', 'maki']],
    ['erst Maki, dann Nigiri', ['maki', 'nigiri']],
  ] as const)('%s: Beide Plätze füllen sich, und Anstoßen trifft die nächste Art', (_, reihenfolge) => {
    const spiel = mitMakiVorrat(inhalte);
    for (const sushi of reihenfolge) {
      if (sushi === 'maki') macheMaki(inhalte, spiel);
      else macheNigiri(inhalte, spiel);
      aufDieAblage(spiel);
      spiel.vergehen(ablauf.tellerHinaus);
    }

    expect(spiel.stand.ablage.filter((s) => s.rezept === MAKI)).toHaveLength(STUECKE);
    expect(spiel.stand.ablage.filter((s) => s.rezept === NIGIRI)).toHaveLength(1);
    expect(tippe(spiel, ORTE('nigiri')[0]!)).toEqual([{ art: 'ablageWippt', sushi: 'nigiri' }]);
    expect(tippe(spiel, ORTE('maki')[0]!)).toEqual([{ art: 'ablageWippt', sushi: 'maki' }]);
    expect(tippe(spiel, ORTE('maki')[7]!)).toEqual([{ art: 'ablageWippt', sushi: 'maki' }]);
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
    ['beim Haufen', 1, REIS_PLATZ, [11, 1] as Ort],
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
    const spiel = mitHaufen();
    fahre(spiel, [[-19, -14], [41, -14]]);

    const stand = bricht(spiel);

    expect(stand.durchgang?.zwischenstand).toMatchObject({ geste: 'ausstreichen', wegInnen: 60 });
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

  test('beim Anrichten liegen die Stücke, wo sie aufgenommen wurden', () => {
    const spiel = beimMaki(inhalte, 7);
    fahre(spiel, [[0, -26], [0, 0]]);

    bricht(spiel);

    expect(zwischenstand(spiel)).toBeNull();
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
    const spiel = mitHaufen(daten);
    const [x, y] = kaestchen(REIS)[0]!;

    expect(fahre(spiel, [[x, -38], [x, y - 1.1]]).map((e) => e.art)).toEqual([]);
    expect(zwischenstand(spiel)).toMatchObject({ wegAussen: expect.closeTo(0), wegInnen: expect.closeTo(38 + y - 1.1) });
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

    expect(halbiere(daten, spiel, 2)).toMatchObject([{ art: 'teilschritt' }, { art: 'handgriffFertig', note: 'eigenwillig' }]);
  });

  test('Zielradius des Haufens und die Mengen aus dem Rezept', () => {
    const daten = mit((d) => {
      d.balancing.gesten.beginnenZielradius = 5;
      d.rezepte.find((r) => r.id === MAKI)!.zutaten.forEach((z) => (z.menge += 1));
    });
    const spiel = beimMaki(daten, 1);
    const [x, y] = feldmitte(daten);

    legeAb(daten, spiel, schuessel(daten, REIS_PLATZ), [x + 5.1, y]);
    expect(zwischenstand(spiel)).toBeNull();
    legeAb(daten, spiel, schuessel(daten, REIS_PLATZ), [x + 5, y]);
    expect(zwischenstand(spiel)).not.toBeNull();
    expect(mengen(spiel)).toEqual([8, 15, 8]);
  });
});
