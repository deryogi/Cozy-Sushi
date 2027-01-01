/** Die Ablage rechts (Design-Dokument 2.7): wo ein Finger das Brettchen trifft, wie viel passt und was das Ablegen ändert. */
import type { Balancing, Ort, Spielstand } from '../schema/index.ts';

type Ablage = Balancing['ablage'];

/** Liegt `punkt` im Rechteck des Brettchens, Rand eingeschlossen? */
export function trifftBrettchen([x, y]: Ort, { ort, breite, hoehe }: Ablage): boolean {
  return Math.abs(x - ort[0]) <= breite / 2 && Math.abs(y - ort[1]) <= hoehe / 2;
}

/** So viele Stücke vom Teller haben auf dem Platz ihrer Sorte noch Platz. Vor dem Chef muss etwas liegen. */
export function passendeStuecke({ vorDemChef, ablage }: Spielstand, { plaetze }: Ablage): number {
  const { rezept, stuecke } = vorDemChef!;
  const platz = plaetze.find((eintrag) => eintrag.rezept === rezept)!;
  const belegt = ablage.filter((stueck) => stueck.rezept === rezept).length;
  return Math.min(stuecke, platz.stuecke.length - belegt);
}

/** `anzahl` Stücke wandern vom Teller auf die Ablage. War es alles, gleitet der leere Teller hinaus. */
export function nachDemAblegen(stand: Spielstand, anzahl: number): Spielstand {
  const vorDemChef = stand.vorDemChef!;
  const { rezept, qualitaet } = vorDemChef;
  const rest = vorDemChef.stuecke - anzahl;
  return {
    ...stand,
    ablage: [...stand.ablage, ...Array.from({ length: anzahl }, () => ({ rezept, qualitaet }))],
    kenntAblage: true,
    vorDemChef: rest ? { ...vorDemChef, stuecke: rest } : null,
    ablauf: rest ? null : { art: 'tellerHinaus', seit: 0 },
  };
}
