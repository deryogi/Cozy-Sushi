/** Was von selbst abläuft (Architektur, „Der Spielstand"). Nur hierüber vergeht Spielzeit. */
import type { Balancing, Spielstand } from '../schema/index.ts';
import { TOLERANZ } from './toleranz.ts';

type Art = NonNullable<Spielstand['ablauf']>['art'];

function dauer(art: Art, { vorDemChef }: Spielstand, { ablauf }: Balancing): number {
  switch (art) {
    case 'uebergang':
      return ablauf.uebergang;
    case 'blueten':
      return vorDemChef!.blueten * ablauf.bluetenAbstand + ablauf.bluetenStehen;
    case 'zumRuheplatz':
      return ablauf.tellerGleitet;
    case 'tellerHinaus':
      return ablauf.tellerHinaus;
  }
}

const DANACH: Record<Art, Spielstand['ablauf']> = {
  uebergang: null,
  blueten: { art: 'zumRuheplatz', seit: 0 },
  zumRuheplatz: null,
  tellerHinaus: null,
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
    jetzt = { ...jetzt, ablauf: DANACH[art] };
  }
  const { durchgang } = jetzt;
  return durchgang ? { ...jetzt, durchgang: { ...durchgang, seit: durchgang.seit + rest } } : jetzt;
}
