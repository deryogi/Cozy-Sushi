import type { Inhalte, Spielstand } from '../schema/index.ts';

/**
 * Der Stand eines neuen Spiels: Schüsseln, Platz vor dem Chef und Ablage sind leer, und je Hocker aus den Daten ist ein
 * Platz frei.
 * `zufall` ist der Startwert des Zufalls, eine ganze Zahl.
 */
export function neuerSpielstand({ balancing }: Inhalte, zufall: number): Spielstand {
  return {
    version: 1,
    zufall,
    tellerzaehler: 0,
    zuletztServiert: null,
    plaetze: balancing.gaeste.hocker.map(() => ({ zustand: 'leer', gastIn: null })),
    zutatenreihe: balancing.zutatenreihe.plaetze.map(() => null),
    regalOffen: false,
    geholt: null,
    durchgang: null,
    vorDemChef: null,
    ablauf: null,
    ablage: [],
    bekannteRezepte: [],
    bekannteZutaten: [],
    kenntAblage: false,
  };
}
