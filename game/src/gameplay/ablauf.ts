/** Was von selbst abläuft (Architektur, „Der Spielstand"). Nur hierüber vergeht Spielzeit. */
import type { Balancing, Spielstand } from '../schema/index.ts';
import { TOLERANZ } from './toleranz.ts';

type Art = NonNullable<Spielstand['ablauf']>['art'];

/** Jeder Abschnitt heißt in den Daten wie seine Art, nur die Dauer der Blüten wird gerechnet. */
function dauer(art: Art, { vorDemChef }: Spielstand, { ablauf }: Balancing): number {
  return art === 'blueten' ? vorDemChef!.blueten * ablauf.bluetenAbstand + ablauf.bluetenStehen : ablauf[art];
}

/** Was sich am Ende eines Abschnitts ändert. */
const DANACH: Record<Art, Partial<Spielstand>> = {
  uebergang: { ablauf: null },
  umlegen: { ablauf: null },
  blueten: { ablauf: { art: 'ablageHerein', seit: 0 } },
  ablageHerein: { ablauf: null },
  tellerHinaus: { ablauf: null },
  regalAuf: { ablauf: null },
  regalZu: { ablauf: null },
  nachruecken: { ablauf: null },
  faechern: { ablauf: null },
  eingeraeumt: { ablauf: null, geholt: null },
};

/**
 * Der Stand, nachdem `sekunden` vergangen sind. Was ein Abschnitt übrig lässt, zählt für den nächsten. Läuft nichts
 * mehr und ist ein Handgriff offen, zählt der Rest zu seiner Dauer.
 */
export function vergangen(stand: Spielstand, sekunden: number, balancing: Balancing): Spielstand {
  let rest = sekunden;
  let jetzt = stand;
  while (jetzt.ablauf) {
    const { art } = jetzt.ablauf;
    const seit = jetzt.ablauf.seit + rest;
    const ende = dauer(art, jetzt, balancing);
    if (seit < ende - TOLERANZ) return { ...jetzt, ablauf: { art, seit } };
    rest = Math.max(0, seit - ende);
    jetzt = { ...jetzt, ...DANACH[art] };
  }
  const { durchgang } = jetzt;
  return durchgang ? { ...jetzt, durchgang: { ...durchgang, seit: durchgang.seit + rest } } : jetzt;
}
