/** Qualität, Stufe und Blüten (Design-Dokument 2.6). Sie werden nur hier berechnet. */
import type { Balancing, Rezept, Spielstand } from '../schema/index.ts';

type VorDemChef = NonNullable<Spielstand['vorDemChef']>;
export type Bewertung = { qualitaet: number; stufe: string; blueten: number };

/**
 * Aus den Punkten aller Handgriffe eines Durchgangs: ihr Durchschnitt, kaufmännisch gerundet. Die Stufen beginnen
 * bei 0 und steigen (Schema), es gilt also die letzte, die erreicht ist.
 */
export function bewerte(punkte: number[], stufen: Balancing['qualitaetsstufen']): Bewertung {
  const qualitaet = Math.round(punkte.reduce((summe, wert) => summe + wert, 0) / punkte.length);
  const stufe = stufen.findLast(({ ab }) => ab <= qualitaet)!;
  return { qualitaet, stufe: stufe.id, blueten: stufe.blueten };
}

/**
 * Was nach dem letzten Handgriff vor dem Chef liegt, und wie es bewertet ist. Jedes Stück daraus trägt diese Qualität.
 * Stufe und Blüten stehen nicht im Spielstand, sie gehen nur mit dem Ereignis hinaus.
 */
export function fertiges(
  rezept: Rezept,
  handgriffe: VorDemChef['handgriffe'],
  balancing: Balancing,
): { vorDemChef: VorDemChef; stufe: string; blueten: number } {
  const punkte = handgriffe.map(({ note }) => balancing.noten[note].punkte);
  const { qualitaet, stufe, blueten } = bewerte(punkte, balancing.qualitaetsstufen);
  return { vorDemChef: { rezept: rezept.id, stuecke: rezept.ergibt.stuecke, handgriffe, qualitaet }, stufe, blueten };
}
