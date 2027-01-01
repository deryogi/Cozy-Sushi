import type { Inhalte, Spielstand } from '../schema/index.ts';

/**
 * Der Stand eines neuen Spiels: Schüsseln, Platz vor dem Chef und Ablage sind leer, und je Hocker aus den Daten ist ein
 * Platz frei. Nur auf den ersten kommt gleich jemand, auf die anderen erst nach dem allerersten Servieren.
 * `zufall` ist der Startwert des Zufalls, eine ganze Zahl.
 */
export function neuerSpielstand({ balancing }: Inhalte, zufall: number): Spielstand {
  return {
    version: 1,
    zufall,
    geld: 0,
    plaetze: balancing.gaeste.hocker.map((_, platz) => ({
      zustand: 'leer',
      teller: null,
      gastIn: platz === 0 ? balancing.gaeste.ersterGastNach : null,
    })),
    eingangFreiIn: 0,
    bisherBestellt: 0,
    letzteBestellung: null,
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
    kenntServieren: false,
    kenntAbkassieren: false,
    kenntHinstellen: false,
    kenntAbraeumen: false,
  };
}
