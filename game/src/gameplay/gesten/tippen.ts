/** Die Geste „Tippen" (Design-Dokument 2.3) ohne Teller und Note. */
import type { Ort } from '../../schema/index.ts';
import { abstand } from '../geometrie.ts';

export type Tipp = { nummer: number; abstand: number; offen: boolean };

/**
 * Zu welcher Markierung ein Tipp gehört: zur nächsten, offen oder gedrückt, höchstens `radius` entfernt.
 * Bei gleichem Abstand zur offenen, sind beide offen, zur linken. null, wenn keine nah genug ist.
 * `abstaende` sagt je Markierung, wie weit ihr gezählter Tipp daneben lag, null oder nichts, solange sie offen ist.
 */
export function getippt(ort: Ort, markierungen: Ort[], abstaende: (number | null)[], radius: number): Tipp | null {
  const nah = markierungen
    .map((markierung, nummer) => ({
      nummer,
      abstand: abstand(ort, markierung),
      offen: (abstaende[nummer] ?? null) === null,
      x: markierung[0],
    }))
    .filter((tipp) => tipp.abstand <= radius)
    .sort((a, b) => a.abstand - b.abstand || Number(b.offen) - Number(a.offen) || a.x - b.x);
  const erster = nah[0];
  return erster ? { nummer: erster.nummer, abstand: erster.abstand, offen: erster.offen } : null;
}
