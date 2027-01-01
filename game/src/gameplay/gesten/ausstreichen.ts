/** Die Geste „Ausstreichen" (Design-Dokument 2.5, M2) ohne Durchgang und Note: Kästchen bedecken und den Weg messen. */
import { type Balancing, type Handgriff, kaestchen, type Ort } from '../../schema/index.ts';
import { abstand, abstandZurStrecke, anteilImRechteck } from '../geometrie.ts';

type Feld = Pick<Extract<Handgriff, { geste: 'ausstreichen' }>, 'feldVon' | 'feldBis' | 'spalten' | 'zeilen'>;

/** Nummern der bedeckten Kästchen in der Reihenfolge des Bedeckens, dazu der Fingerweg beim Feld und daneben. */
export type Verteilt = { bedeckt: number[]; wegInnen: number; wegAussen: number };

/**
 * Der Stand nach dem Fingerweg von `von` nach `nach`, null wenn sich nichts ändert. Auch ein Aufsetzen ohne Weg
 * bedeckt, was nah genug ist. Als daneben zählt der Teil des Wegs, der mehr als `ausstreichenRand` neben dem Feld
 * verläuft, nach links, rechts, oben oder unten gemessen.
 */
export function verteile(
  von: Ort,
  nach: Ort,
  feld: Feld,
  stand: Verteilt,
  { ausstreichenFingerradius: radius, ausstreichenRand: rand }: Balancing['gesten'],
): Verteilt | null {
  const neu = kaestchen(feld).flatMap((mitte, nummer) =>
    abstandZurStrecke(mitte, von, nach) <= radius && !stand.bedeckt.includes(nummer) ? [nummer] : [],
  );
  const strecke = abstand(von, nach);
  if (!neu.length && !strecke) return null;
  const { feldVon, feldBis } = feld;
  const innen = strecke * anteilImRechteck(von, nach, [feldVon[0] - rand, feldVon[1] - rand], [feldBis[0] + rand, feldBis[1] + rand]);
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
