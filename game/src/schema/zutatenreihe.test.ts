import { describe, expect, test } from 'vitest';
import { LACHS, MAKI, NIGIRI, NORI, PLAETZE, REIS } from './beispiele.probe.ts';
import { nimmtAuf as nimmtAufMit, passendePlaetze, Rezept, rezeptDesDurchgangs, schnitteOffen, type Spielstand, Zutat } from './index.ts';

const reis = Zutat.parse(REIS);
const lachs = Zutat.parse(LACHS);
const nori = Zutat.parse(NORI);
const lachsNigiri = Rezept.parse(NIGIRI);
/** Eine zweite Sorte mit demselben Anfang: Erst der Belag unterscheidet sie. Sie braucht zwei Scheiben. */
const thunfischNigiri = Rezept.parse({
  ...NIGIRI,
  id: 'thunfisch-nigiri',
  zutaten: [{ zutat: 'reis', menge: 1 }, { zutat: 'thunfisch', menge: 2 }],
  handgriffe: NIGIRI.handgriffe.map((handgriff) =>
    handgriff.id === 'fisch-auflegen' ? { ...handgriff, start: { zutat: 'thunfisch' } } : handgriff,
  ),
});
const lachsMaki = Rezept.parse(MAKI);
const inhalte = {
  rezepte: [lachsNigiri, thunfischNigiri, lachsMaki],
  zutaten: { zutaten: [reis, lachs, nori] },
  balancing: { zutatenreihe: { breite: 18, plaetze: PLAETZE } },
};

type Reihe = Spielstand['zutatenreihe'];
const nimmtAuf = (reihe: Reihe, zutat: Zutat) => nimmtAufMit(reihe, zutat, PLAETZE);
const mit = (zutat: string, menge: number) => ({ zutat, menge });
const passt = (zutatenreihe: Reihe, aenderung: Partial<Parameters<typeof passendePlaetze>[0]> = {}) =>
  passendePlaetze(
    { zutatenreihe, regalOffen: false, geholt: null, durchgang: null, vorDemChef: null, ablauf: null, ...aenderung },
    inhalte,
  );

describe('Einräumen', () => {
  test('eine neue Zutat darf in jede leere Schüssel, in eine belegte nie', () => {
    expect(nimmtAuf([null, mit('reis', 3), null], lachs)).toEqual([0, 2]);
    expect(nimmtAuf([mit('reis', 3), mit('gurke', 1)], lachs)).toEqual([]);
  });

  test('liegt schon etwas von ihr da, passt nur diese Schüssel', () => {
    expect(nimmtAuf([null, null, mit('lachs', 1)], lachs)).toEqual([2]);
  });

  test('Nori kommt nur auf seinen eigenen Platz, und nichts anderes dorthin', () => {
    expect(nimmtAuf([null, null, null, null], nori)).toEqual([3]);
    expect(nimmtAuf([null, mit('reis', 3), null, null], lachs)).toEqual([0, 2]);
    expect(nimmtAuf([mit('gurke', 1), mit('reis', 3), mit('paprika', 1), null], lachs)).toEqual([]);
    expect(nimmtAuf([null, null, null, mit('nori', 9)], nori)).toEqual([3]);
    expect(nimmtAuf([null, null, null, mit('nori', 10)], nori)).toEqual([]);
  });

  test('ein Block muss ganz hineinpassen, Reis füllt auf', () => {
    expect(nimmtAuf([mit('lachs', 8), null], lachs)).toEqual([0]);
    expect(nimmtAuf([mit('lachs', 9), null], lachs)).toEqual([]);
    expect(nimmtAuf([mit('reis', 19), null], reis)).toEqual([0]);
    expect(nimmtAuf([mit('reis', 20), null], reis)).toEqual([]);
  });

  test('acht Scheiben brauchen sieben Schnitte, Reis keinen', () => {
    const offen = (schnitte: number) => schnitteOffen({ zutat: 'lachs', schnitte, angeschnitten: null }, lachs);
    expect([0, 6, 7].map(offen)).toEqual([7, 1, 0]);
    expect(schnitteOffen({ zutat: 'reis', schnitte: 0, angeschnitten: null }, reis)).toBe(0);
  });

  test('erst nach dem letzten Schnitt passt der Lachs irgendwo hin', () => {
    const geholt = (schnitte: number) => ({ geholt: { zutat: 'lachs', schnitte, angeschnitten: null } });
    expect(passt([null, mit('reis', 1), null], geholt(6))).toEqual([]);
    expect(passt([null, mit('reis', 1), null], geholt(7))).toEqual([0, 2]);
    expect(passt([null, null, null], { ...geholt(7), ablauf: { art: 'faechern', seit: 0 } })).toEqual([]);
  });
});

describe('Ein Sushi beginnen', () => {
  test('nur die erste Zutat, und nur wenn für mindestens eine Sorte alles reicht', () => {
    expect(passt([mit('reis', 1), null, mit('lachs', 1)])).toEqual([0]);
    expect(passt([mit('reis', 20), null, null])).toEqual([]);
    expect(passt([null, null, mit('lachs', 16)])).toEqual([]);
    expect(passt([mit('reis', 20), mit('thunfisch', 1), null])).toEqual([]);
    expect(passt([mit('reis', 20), mit('thunfisch', 2), null])).toEqual([0]);
  });

  test('ein Noriblatt beginnt das Maki, wenn vier Reis und zwei Lachs daliegen', () => {
    expect(passt([mit('reis', 4), mit('lachs', 2), null, mit('nori', 1)])).toEqual([0, 3]);
    expect(passt([mit('reis', 3), mit('lachs', 2), null, mit('nori', 1)])).toEqual([0]);
    expect(passt([mit('reis', 4), mit('lachs', 1), null, mit('nori', 1)])).toEqual([0]);
  });

  test('nicht, solange das Regal offen ist', () => {
    expect(passt([mit('reis', 1), mit('lachs', 1)], { regalOffen: true })).toEqual([]);
  });
});

describe('Im Durchgang', () => {
  const gerade = { von: 'spieler' as const, note: 'sauber' as const, versatz: [0, 0] as [number, number] };
  const beim = (fertige: number, rezept: string | null = null) => ({
    durchgang: { sushi: 'nigiri' as const, rezept, handgriffe: Array(fertige).fill(gerade), zwischenstand: null, seit: 0 },
  });
  const voll: Reihe = [mit('lachs', 1), mit('reis', 9), mit('thunfisch', 2)];

  test('beim Auflegen leuchtet jeder Belag, der reicht, beim Formen und Anrichten nichts', () => {
    expect(passt(voll, beim(1))).toEqual([0, 2]);
    expect(passt([mit('lachs', 1), mit('reis', 9), mit('thunfisch', 1)], beim(1))).toEqual([0]);
    for (const handgriff of [0, 2, 3]) expect(passt(voll, beim(handgriff)), `${handgriff}`).toEqual([]);
  });

  test('beim Maki nach dem Blatt der Reis, bis er auf dem Feld liegt, dann der Lachs, danach nichts', () => {
    const reihe: Reihe = [mit('lachs', 2), mit('reis', 4), null, mit('nori', 5)];
    const maki = (fertige: number, zwischenstand: NonNullable<Spielstand['durchgang']>['zwischenstand'] = null) => ({
      durchgang: { ...beim(fertige).durchgang, sushi: 'maki' as const, zwischenstand },
    });
    expect(passt(reihe, maki(1))).toEqual([1]);
    expect(passt(reihe, maki(1, { geste: 'ausstreichen', bedeckt: [], wegInnen: 0, wegAussen: 0 }))).toEqual([]);
    expect(passt(reihe, maki(2))).toEqual([0]);
    for (const handgriff of [3, 4, 5]) expect(passt(reihe, maki(handgriff)), `${handgriff}`).toEqual([]);
  });

  test('steht die Sorte fest, zählt nur ihr Belag', () => {
    expect(passt(voll, beim(1, 'thunfisch-nigiri'))).toEqual([2]);
  });

  test('solange die Sorte offen ist, gelten die Handgriffe der ersten Sorte dieser Art', () => {
    const { rezepte } = inhalte;
    expect(rezeptDesDurchgangs({ sushi: 'nigiri', rezept: null }, rezepte).id).toBe('lachs-nigiri');
    expect(rezeptDesDurchgangs({ sushi: 'nigiri', rezept: 'thunfisch-nigiri' }, rezepte).id).toBe('thunfisch-nigiri');
  });
});
