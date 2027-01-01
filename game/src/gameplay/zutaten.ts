/**
 * Lager, geholte Zutat und Schüsseln (Design-Dokument 2.9): was die einzelnen Schritte am Stand ändern.
 * Ob ein Schritt gerade erlaubt ist, entscheidet der Aufrufer.
 */
import type { Spielstand, Zutat } from '../schema/index.ts';

type Reihe = Spielstand['zutatenreihe'];

export function nachDemOeffnen(stand: Spielstand): Spielstand {
  return { ...stand, regalOffen: true, ablauf: { art: 'regalAuf', seit: 0 } };
}

/** Das Regal gleitet hinaus, mit `geholt` kommt die Zutat herein. */
export function nachDemRegal(stand: Spielstand, geholt: string | null): Spielstand {
  return {
    ...stand,
    regalOffen: false,
    geholt: geholt === null ? null : { zutat: geholt, schnitte: 0, angeschnitten: null },
    ablauf: { art: 'regalZu', seit: 0 },
  };
}

/** Nach dem letzten Schnitt rückt nichts mehr nach: Die Scheiben fächern sich in die Mitte. */
export function nachDemSchnitt(stand: Spielstand, { holen }: Zutat): Spielstand {
  const geholt = stand.geholt!;
  const schnitte = geholt.schnitte + 1;
  return {
    ...stand,
    geholt: { ...geholt, schnitte, angeschnitten: null },
    ablauf: { art: schnitte < holen - 1 ? 'nachruecken' : 'faechern', seit: 0 },
  };
}

/** Die Menge zählt sofort. `geholt` bleibt, bis die leere Unterlage draußen ist. */
export function nachDemEinraeumen(stand: Spielstand, { id, holen, fasst }: Zutat, platz: number): Spielstand {
  const menge = Math.min((stand.zutatenreihe[platz]?.menge ?? 0) + holen, fasst);
  const bekannt = stand.bekannteZutaten;
  return {
    ...stand,
    zutatenreihe: stand.zutatenreihe.map((inhalt, i) => (i === platz ? { zutat: id, menge } : inhalt)),
    bekannteZutaten: bekannt.includes(id) ? bekannt : [...bekannt, id],
    ablauf: { art: 'eingeraeumt', seit: 0 },
  };
}

/** Die Reihe ohne `menge` aus dem Platz. Ein leerer Platz ist null und wieder für jede Zutat frei. */
export function entnommen(reihe: Reihe, platz: number, menge: number): Reihe {
  return reihe.map((inhalt, i) => {
    if (i !== platz || !inhalt) return inhalt;
    return inhalt.menge > menge ? { ...inhalt, menge: inhalt.menge - menge } : null;
  });
}
