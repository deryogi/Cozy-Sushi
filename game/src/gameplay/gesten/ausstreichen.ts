/** Die Geste „Ausstreichen" (Design-Dokument 2.5, M2) ohne Durchgang und Note: Kästchen bedecken und den Weg messen. */
import { type Balancing, type Handgriff, kaestchen, type Ort } from '../../schema/index.ts';
import { abschnittImRechteck, abstand, abstandZurStrecke, anteilImRechteck } from '../geometrie.ts';

type Feld = Pick<Extract<Handgriff, { geste: 'ausstreichen' }>, 'feldVon' | 'feldBis' | 'spalten' | 'zeilen'>;

/** Nummern der bedeckten Kästchen in der Reihenfolge des Bedeckens, dazu der Fingerweg beim Feld und daneben. */
export type Verteilt = { bedeckt: number[]; wegInnen: number; wegAussen: number };

/** Das Feld samt seinem Rand, in dem der Weg noch als darauf zählt. */
function mitRand({ feldVon, feldBis }: Feld, rand: number): [unten: Ort, oben: Ort] {
  return [
    [feldVon[0] - rand, feldVon[1] - rand],
    [feldBis[0] + rand, feldBis[1] + rand],
  ];
}

/** Wo der Fingerweg von `von` nach `nach` das Feld samt Rand zum ersten Mal erreicht, null wenn gar nicht. */
export function eintritt(von: Ort, nach: Ort, feld: Feld, rand: number): Ort | null {
  const abschnitt = abschnittImRechteck(von, nach, ...mitRand(feld, rand));
  if (!abschnitt) return null;
  const [anteil] = abschnitt;
  return [von[0] + anteil * (nach[0] - von[0]), von[1] + anteil * (nach[1] - von[1])];
}

/**
 * Der Stand nach dem Fingerweg von `von` nach `nach`, null wenn sich nichts ändert. Auch ein Aufsetzen ohne Weg
 * bedeckt, was nah genug ist. Gemessen wird erst ab `ab`: Das ist `von`, sobald der Griff das Feld einmal erreicht hat,
 * die Stelle, an der er es gerade erreicht, oder null, solange er noch auf dem Weg dorthin ist. Als daneben zählt der
 * Teil des Wegs, der mehr als `ausstreichenRand` neben dem Feld verläuft, nach links, rechts, oben oder unten gemessen.
 */
export function verteile(
  von: Ort,
  nach: Ort,
  ab: Ort | null,
  feld: Feld,
  stand: Verteilt,
  { ausstreichenFingerradius: radius, ausstreichenRand: rand }: Balancing['gesten'],
): Verteilt | null {
  const neu = kaestchen(feld).flatMap((mitte, nummer) =>
    abstandZurStrecke(mitte, von, nach) <= radius && !stand.bedeckt.includes(nummer) ? [nummer] : [],
  );
  const strecke = ab ? abstand(ab, nach) : 0;
  if (!neu.length && !strecke) return null;
  const innen = ab ? strecke * anteilImRechteck(ab, nach, ...mitRand(feld, rand)) : 0;
  return {
    bedeckt: [...stand.bedeckt, ...neu],
    wegInnen: stand.wegInnen + innen,
    wegAussen: stand.wegAussen + (strecke - innen),
  };
}

/** Anteil des Fingerwegs neben dem Feld in Prozent. Ohne Weg, nur mit Tipps verteilt, ist nichts daneben gegangen. */
export function anteilDaneben({ wegInnen, wegAussen }: Verteilt): number {
  const ganz = wegInnen + wegAussen;
  return ganz ? (wegAussen / ganz) * 100 : 0;
}
