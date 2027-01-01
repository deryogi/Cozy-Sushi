/** Die Geste „Rollen" (Design-Dokument 2.5, M4) ohne Durchgang und Note: Es zählt nur neuer Weg nach oben. */
import type { Ort } from '../../schema/index.ts';

export type Rollstueck = {
  /** Neu gezählter Weg nach oben */
  weg: number;
  /** Seitliche Bewegung währenddessen: links negativ, rechts positiv */
  seitlich: number;
};

/**
 * Was der Fingerweg von `von` nach `nach` beiträgt. `hoechste` ist die höchste Stelle (y), die dieser Zug bisher
 * erreicht hat, nie unter `von`. Mehr als `rest` zählt nicht. null, wenn es nicht höher hinausgeht.
 */
export function rollstueck([x0, y0]: Ort, [x1, y1]: Ort, hoechste: number, rest: number): Rollstueck | null {
  const weg = Math.min(y1 - hoechste, rest);
  if (weg <= 0) return null;
  return { weg, seitlich: ((x1 - x0) * weg) / (y1 - y0) };
}

/** Winkel in Grad, dessen Tangens der Betrag der summierten seitlichen Bewegung geteilt durch den Rollweg ist. */
export function schraege(seitlich: number, weg: number): number {
  return (Math.atan(Math.abs(seitlich) / weg) * 180) / Math.PI;
}
