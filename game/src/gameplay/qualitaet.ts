/** Qualität, Stufe und Blüten (Design-Dokument 2.6). Sie werden nur hier berechnet. */
import type { Balancing, Rezept, Spielstand } from '../schema/index.ts';

type VorDemChef = NonNullable<Spielstand['vorDemChef']>;
export type Bewertung = Pick<VorDemChef, 'qualitaet' | 'stufe' | 'blueten'>;

/**
 * Aus den Punkten aller Handgriffe eines Durchgangs: ihr Durchschnitt, kaufmännisch gerundet. Die Stufen beginnen
 * bei 0 und steigen (Schema), es gilt also die letzte, die erreicht ist.
 */
export function bewerte(punkte: number[], stufen: Balancing['qualitaetsstufen']): Bewertung {
  const qualitaet = Math.round(punkte.reduce((summe, wert) => summe + wert, 0) / punkte.length);
  const stufe = stufen.findLast(({ ab }) => ab <= qualitaet)!;
  return { qualitaet, stufe: stufe.id, blueten: stufe.blueten };
}

/** Was nach dem letzten Handgriff auf dem Teller liegt. Jedes Stück daraus trägt diese Qualität. */
export function fertiges(rezept: Rezept, handgriffe: VorDemChef['handgriffe'], balancing: Balancing): VorDemChef {
  const punkte = handgriffe.map(({ note }) => balancing.noten[note].punkte);
  return {
    rezept: rezept.id,
    stuecke: rezept.ergibt.stuecke,
    handgriffe,
    ...bewerte(punkte, balancing.qualitaetsstufen),
  };
}
