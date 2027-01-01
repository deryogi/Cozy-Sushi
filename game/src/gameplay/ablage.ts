/** Die Ablage rechts (Design-Dokument 2.7): wie viel auf ihren Platz je Art passt und was das Ablegen ändert. */
import type { Inhalte, Rezept, Spielstand, Sushi } from '../schema/index.ts';

export function sushiVon(id: string, rezepte: readonly Rezept[]): Sushi {
  return rezepte.find((rezept) => rezept.id === id)!.sushi;
}

/** So viele Stücke vom Teller haben auf dem Platz ihrer Art noch Platz. Vor dem Chef muss etwas liegen. */
export function passendeStuecke({ vorDemChef, ablage }: Spielstand, { rezepte, balancing }: Pick<Inhalte, 'rezepte' | 'balancing'>): number {
  const { rezept, stuecke } = vorDemChef!;
  const art = sushiVon(rezept, rezepte);
  const platz = balancing.ablage.plaetze.find((eintrag) => eintrag.sushi === art)!;
  const belegt = ablage.filter((stueck) => sushiVon(stueck.rezept, rezepte) === art).length;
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
