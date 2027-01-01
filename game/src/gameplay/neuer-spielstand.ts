import type { Inhalte, Spielstand } from '../schema/index.ts';

/**
 * Der Stand eines neuen Spiels: Vor dem Chef und auf der Ablage liegt nichts, und je Hocker aus den Daten ist ein Platz leer.
 * `zufall` ist der Startwert des Zufalls, eine ganze Zahl.
 */
export function neuerSpielstand({ balancing }: Inhalte, zufall: number): Spielstand {
  return {
    version: 1,
    zufall,
    tellerzaehler: 0,
    zuletztServiert: null,
    plaetze: balancing.gaeste.hocker.map(() => ({ zustand: 'leer', gastIn: null })),
    durchgang: null,
    vorDemChef: null,
    ablauf: null,
    ablage: [],
    bekannteRezepte: [],
    kenntAblage: false,
  };
}
