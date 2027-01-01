/** Was von selbst geschieht (Architektur, „Der Spielstand"). Nur hierüber vergeht Spielzeit. */
import type { Balancing, Ereignis, Inhalte, Spielstand } from '../schema/index.ts';
import { bisZumNaechsten, type Schritt, weiter } from './gaeste.ts';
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

/** Sekunden, bis der laufende Abschnitt endet, ohne einen solchen nie. */
function bisZumEnde(stand: Spielstand, balancing: Balancing): number {
  return stand.ablauf ? Math.max(0, dauer(stand.ablauf.art, stand, balancing) - stand.ablauf.seit) : Infinity;
}

/** Der laufende Abschnitt rückt `dt` vor. Läuft keiner und ist ein Handgriff offen, zählt `dt` zu seiner Dauer. */
function ruecke(stand: Spielstand, dt: number, balancing: Balancing): Spielstand {
  const { ablauf, durchgang } = stand;
  if (!ablauf) return durchgang ? { ...stand, durchgang: { ...durchgang, seit: durchgang.seit + dt } } : stand;
  const seit = ablauf.seit + dt;
  if (seit < dauer(ablauf.art, stand, balancing) - TOLERANZ) return { ...stand, ablauf: { art: ablauf.art, seit } };
  return { ...stand, ...DANACH[ablauf.art] };
}

/**
 * Der Stand, nachdem `sekunden` vergangen sind, und was dabei geschehen ist. Es geht von einem Zeitpunkt zum nächsten,
 * an dem etwas geschieht, im selben Moment zuerst der Abschnitt, dann die Gäste. Was ein Abschnitt übrig lässt, zählt
 * für den nächsten.
 */
export function vergangen(stand: Spielstand, sekunden: number, inhalte: Inhalte): Schritt {
  const { balancing } = inhalte;
  let jetzt = stand;
  let rest = sekunden;
  const ereignisse: Ereignis[] = [];
  while (rest > 0) {
    const dt = Math.min(rest, bisZumEnde(jetzt, balancing), bisZumNaechsten(jetzt, inhalte));
    const schritt = weiter(ruecke(jetzt, dt, balancing), dt, inhalte);
    jetzt = schritt.stand;
    ereignisse.push(...schritt.ereignisse);
    rest -= dt;
  }
  return { stand: jetzt, ereignisse };
}
