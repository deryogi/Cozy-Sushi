/** Die Geste „Kreisen" (Design-Dokument 2.4, N2): was ein Stück Fingerweg zum Kreis beiträgt. */
import { type Balancing, inArbeitsflaeche, type Ort } from '../../schema/index.ts';
import { abstand, abstandZurStrecke } from '../geometrie.ts';

/** Die Ellipse, an der entlang der Finger kreisen soll. */
export type Fuehrung = { mitte: Ort; breite: number; hoehe: number };

export type Kreisstueck = {
  /** Winkel um die Mitte: links herum positiv, rechts herum negativ */
  grad: number;
  /** Länge des Fingerwegs */
  strecke: number;
  /** Mittlerer Abstand zur Führung, gemessen auf der Geraden durch die Mitte */
  abstand: number;
};

/**
 * null, wenn das Stück weder als Fortschritt noch für die Note zählt: Der Finger hat sich nicht bewegt, war an
 * einem Ende außerhalb der Arbeitsfläche oder kam unterwegs näher als die tote Zone an die Mitte.
 */
export function kreisstueck(
  von: Ort,
  nach: Ort,
  { mitte, breite, hoehe }: Fuehrung,
  gesten: Pick<Balancing['gesten'], 'kreisenToteZone' | 'kreisenHoechstabstand'>,
): Kreisstueck | null {
  const strecke = abstand(von, nach);
  if (!strecke || !inArbeitsflaeche(von) || !inArbeitsflaeche(nach)) return null;
  if (abstandZurStrecke(mitte, von, nach) < gesten.kreisenToteZone) return null;

  const [ax, ay, bx, by] = [von[0] - mitte[0], von[1] - mitte[1], nach[0] - mitte[0], nach[1] - mitte[1]];
  const zurFuehrung = (x: number, y: number) => {
    const weit = Math.hypot(x, y);
    const rand = weit / Math.hypot(x / (breite / 2), y / (hoehe / 2));
    return Math.min(Math.abs(weit - rand), gesten.kreisenHoechstabstand);
  };
  return {
    grad: (Math.atan2(ax * by - ay * bx, ax * bx + ay * by) * 180) / Math.PI,
    strecke,
    abstand: (zurFuehrung(ax, ay) + zurFuehrung(bx, by)) / 2,
  };
}
