import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Note, Spielstand } from '../schema/index.ts';
import { neuerSpielstand } from './index.ts';
import { bewerte, fertiges } from './qualitaet.ts';

const inhalte = leseInhalte();
const { balancing } = inhalte;
const nigiri = inhalte.rezepte.find((r) => r.id === 'lachs-nigiri')!;

const handgriffe = (noten: Note[]) => noten.map((note) => ({ von: 'spieler' as const, note, versatz: [0, 0] as [number, number] }));
const S = 'sauber';
const O = 'ordentlich';
const E = 'eigenwillig';

/** Was vor dem Chef liegt und wie es bewertet ist, in einem. */
const bewertet = (...args: Parameters<typeof fertiges>) => {
  const { vorDemChef, stufe, blueten } = fertiges(...args);
  return { ...vorDemChef, stufe, blueten };
};

// Design 2.6: die Rechenbeispiele samt „Folge aus E-042".
describe('Qualität je Durchgang', () => {
  test.each([
    ['Nigiri, 3 Sauber, 1 Ordentlich', [S, S, S, O], 94, 'prachtstueck', 3],
    ['Nigiri, 2 Sauber, 1 Ordentlich, 1 Eigenwillig', [S, S, O, E], 81, 'schoener-teller', 2],
    ['Nigiri, 3 Ordentlich, 1 Eigenwillig', [O, O, O, E], 69, 'hausgemacht', 1],
    ['Maki, 3 Sauber, 3 Ordentlich', [S, S, S, O, O, O], 88, 'schoener-teller', 2],
    ['Maki, 6 Eigenwillig', [E, E, E, E, E, E], 50, 'hausgemacht', 1],
  ] as [string, Note[], number, string, number][])('%s', (_, noten, qualitaet, stufe, blueten) => {
    expect(bewertet(nigiri, handgriffe(noten), balancing)).toMatchObject({ qualitaet, stufe, blueten });
  });

  test('die Grenzen der Stufen gelten ab der genannten Zahl', () => {
    for (const [punkte, stufe] of [[69, 'hausgemacht'], [70, 'schoener-teller'], [89, 'schoener-teller'], [90, 'prachtstueck']] as const) {
      expect(bewerte([punkte], balancing.qualitaetsstufen).stufe, `${punkte}`).toBe(stufe);
    }
  });

  test('gerundet wird kaufmännisch auf eine ganze Zahl', () => {
    expect(bewerte([87, 88], balancing.qualitaetsstufen).qualitaet).toBe(88);
    expect(bewerte([87, 87, 88], balancing.qualitaetsstufen).qualitaet).toBe(87);
  });

  test('die Punkte der Noten und die Blüten der Stufen kommen aus den Daten', () => {
    const anders = structuredClone(balancing);
    anders.noten.sauber.punkte = 60;
    anders.qualitaetsstufen = [{ id: 'einzig', ab: 0, blueten: 5, trinkgeld: 0 }];

    expect(bewertet(nigiri, handgriffe([S, S]), anders)).toMatchObject({ qualitaet: 60, stufe: 'einzig', blueten: 5 });
  });

  test('vor dem Chef liegt das Fertige mit Rezept, Stückzahl und allen Handgriffen, gültig nach dem Schema', () => {
    const fertig = handgriffe([S, O, S, E]);
    const drei = { ...nigiri, ergibt: { ...nigiri.ergibt, stuecke: 3 } };

    expect(fertiges(nigiri, fertig, balancing).vorDemChef).toEqual({
      rezept: 'lachs-nigiri',
      stuecke: 1,
      handgriffe: fertig,
      qualitaet: 81,
    });
    expect(fertiges(drei, fertig, balancing).vorDemChef.stuecke).toBe(3);
    const { vorDemChef } = fertiges(nigiri, fertig, balancing);
    expect(Spielstand.safeParse({ ...neuerSpielstand(inhalte, 1), vorDemChef }).success).toBe(true);
  });
});
