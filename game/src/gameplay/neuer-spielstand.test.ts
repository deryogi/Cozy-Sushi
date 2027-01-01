import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Inhalte, lage, Spielstand } from '../schema/index.ts';
import { neuerSpielstand } from './index.ts';

const inhalte = leseInhalte();
const leererPlatz = { zustand: 'leer', gastIn: null };

function mitHockern(anzahl: number): Inhalte {
  const hocker = Array.from({ length: anzahl }, () => inhalte.balancing.gaeste.hocker[0]!);
  return { ...inhalte, balancing: { ...inhalte.balancing, gaeste: { ...inhalte.balancing.gaeste, hocker } } };
}

describe('neuerSpielstand', () => {
  test('vor dem Chef und auf der Ablage liegt nichts, nichts läuft, und noch nichts ist bekannt', () => {
    const { plaetze: _, ...stand } = neuerSpielstand(inhalte, 7);

    expect(stand).toEqual({
      version: 1,
      zufall: 7,
      tellerzaehler: 0,
      zuletztServiert: null,
      durchgang: null,
      vorDemChef: null,
      ablauf: null,
      ablage: [],
      bekannteRezepte: [],
      kenntAblage: false,
    });
  });

  test('er besteht die Prüfung beim Laden und ist in der Lage "frei"', () => {
    const stand = neuerSpielstand(inhalte, 7);

    expect(Spielstand.parse(JSON.parse(JSON.stringify(stand)))).toEqual(stand);
    expect(lage(stand)).toBe('frei');
  });

  test.each([1, 2, 5])('je Hocker aus den Balancing-Daten ist ein Platz leer, hier %i', (anzahl) => {
    expect(neuerSpielstand(mitHockern(anzahl), 7).plaetze).toEqual(Array(anzahl).fill(leererPlatz));
  });

  test('zwei neue Stände teilen sich nichts', () => {
    const erster = neuerSpielstand(inhalte, 7);
    erster.ablage.push({ rezept: 'lachs-nigiri', qualitaet: 100 });
    erster.bekannteRezepte.push('lachs-nigiri');
    erster.plaetze[0] = { zustand: 'wartet', rezept: 'lachs-nigiri', gast: 'gast-katze' };

    const zweiter = neuerSpielstand(inhalte, 7);
    expect(zweiter.ablage).toEqual([]);
    expect(zweiter.bekannteRezepte).toEqual([]);
    expect(zweiter.plaetze[0]).toEqual(leererPlatz);
  });
});
