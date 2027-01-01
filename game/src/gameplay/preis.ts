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

/**
 * Preis und Trinkgeld in ganzen Pfötchen. `zufall` ist der gezogene Teil des Trinkgelds in Prozent.
 * Bestelltes zählt mit seinem ganzen Preis und bekommt Trinkgeld, jedes falsche Stück nur mit seinem Anteil.
 */
export function abrechnung(stuecke: Gegeben, zufall: number, daten: Daten): { preis: number; trinkgeld: number } {
  const { sockel, trinkgeld } = daten.balancing.geld;
  /** Summen über die bestellten Stücke, der Preis in Zehntausendsteln Pfötchen. */
  let bestellt = 0;
  let grundpreise = 0;
  let falsches = 0;
  for (const { rezept, qualitaet, anteil } of stuecke) {
    const { grundpreis } = daten.rezepte.find((eines) => eines.id === rezept)!.ergibt;
    const wert = grundpreis * (100 * sockel + (100 - sockel) * qualitaet);
    if (anteil === null) {
      bestellt += wert;
      grundpreise += grundpreis;
    } else {
      falsches += Math.ceil((wert * anteil) / 1_000_000);
    }
  }
  const { stufe } = bestellqualitaet(stuecke, daten);
  const prozent = trinkgeld.wuensche + daten.balancing.qualitaetsstufen.find(({ id }) => id === stufe)!.trinkgeld + zufall;
  return { preis: Math.round(bestellt / 10_000) + falsches, trinkgeld: Math.ceil((grundpreise * prozent) / 100) };
}
