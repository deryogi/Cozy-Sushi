/** Was ein Gast zahlt (Design-Dokument 2.7). Gerechnet wird in ganzen Zahlen, geteilt erst am Ende. */
import type { Inhalte, Spielstand } from '../schema/index.ts';
import { bewerte, type Bewertung } from './qualitaet.ts';

type Gegeben = Extract<Spielstand['plaetze'][number], { zustand: 'sitzt' }>['stuecke'];
type Daten = Pick<Inhalte, 'rezepte' | 'balancing'>;

/** Qualität, Stufe und Blüten der ganzen Bestellung, aus den bestellten Stücken. */
export function bestellqualitaet(stuecke: Gegeben, { balancing }: Daten): Bewertung {
  const bestellt = stuecke.filter(({ anteil }) => anteil === null);
  return bewerte(bestellt.map(({ qualitaet }) => qualitaet), balancing.qualitaetsstufen);
}

export function preisFuer(stuecke: Gegeben, { rezepte, balancing }: Daten): number {
  const { sockel } = balancing.geld;
  let zehntausendstel = 0;
  for (const { rezept, qualitaet } of stuecke) {
    const { grundpreis } = rezepte.find((eines) => eines.id === rezept)!.ergibt;
    zehntausendstel += grundpreis * (100 * sockel + (100 - sockel) * qualitaet);
  }
  return Math.round(zehntausendstel / 10_000);
}
