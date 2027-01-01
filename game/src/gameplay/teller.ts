/** Die Teller der Gäste (Design-Dokument 2.7): vom Stapel hinstellen und nach dem Kassieren abräumen. */
import type { Inhalte, Ort, Platz, Spielstand } from '../schema/index.ts';
import type { Schritt } from './gaeste.ts';
import { abstand } from './geometrie.ts';

function mitPlatz(stand: Spielstand, nummer: number, platz: Platz): Spielstand {
  return { ...stand, plaetze: stand.plaetze.map((alt, i) => (i === nummer ? platz : alt)) };
}

/** Der Hocker ohne Teller, dessen Platz dem losgelassenen bei `ort` am nächsten ist, null wenn keiner nah genug ist. */
function hinstellZiel(stand: Spielstand, ort: Ort, { balancing }: Inhalte): number | null {
  const { hocker, teller } = balancing.gaeste;
  const weit = (platz: number) => abstand(ort, hocker[platz]!.teller);
  const frei = stand.plaetze.flatMap((platz, nummer) => (!platz.teller && weit(nummer) <= teller.fangbereich ? [nummer] : []));
  return frei.sort((a, b) => weit(a) - weit(b))[0] ?? null;
}

/** Ein frischer Teller vom Stapel ist bei `ort` losgelassen. Ohne freien Platz in der Nähe gleitet er zurück. */
export function stelleHin(stand: Spielstand, ort: Ort, inhalte: Inhalte): Schritt {
  const nummer = hinstellZiel(stand, ort, inhalte);
  if (nummer === null) return { stand, ereignisse: [] };
  // Wo noch kein Teller steht, darf jeder Zustand einen frischen haben.
  const platz = { ...stand.plaetze[nummer]!, teller: 'frisch' } as Platz;
  return {
    stand: { ...mitPlatz(stand, nummer, platz), kenntHinstellen: true },
    ereignisse: [{ art: 'tellerHingestellt', platz: nummer }],
  };
}

/**
 * Der benutzte Teller von `nummer` ist bei `ort` losgelassen. Beim Stapel ist er damit weg. War dort nur noch er dem
 * nächsten Gast im Weg, kommt der kurz darauf.
 */
export function raeumeAb(stand: Spielstand, nummer: number, ort: Ort, { balancing }: Inhalte): Schritt {
  const { stapel, teller, nachAbraeumen } = balancing.gaeste;
  if (abstand(ort, stapel.ort) > teller.fangbereich) return { stand, ereignisse: [] };
  // Benutzt ist ein Teller nur, solange der Gast geht und danach.
  const platz = stand.plaetze[nummer] as Extract<Platz, { zustand: 'leer' | 'geht' }>;
  const frei: Platz =
    platz.zustand === 'leer' && platz.gastIn === 0
      ? { ...platz, teller: null, gastIn: nachAbraeumen }
      : { ...platz, teller: null };
  return {
    stand: { ...mitPlatz(stand, nummer, frei), kenntAbraeumen: true },
    ereignisse: [{ art: 'tellerAbgeraeumt', platz: nummer }],
  };
}
