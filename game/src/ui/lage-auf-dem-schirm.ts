import { type Bildschirm, zuBildschirm } from '../engine/index.ts';
import type { Ort } from '../schema/index.ts';

/** Freier Rand oben für Kamera und Statusleiste, Anteil der Höhe (Design-Dokument 5). */
export const FREIER_RAND_OBEN = 0.06;

/**
 * Wohin ein Element gehört, in CSS-Pixeln. `mitte` und `oben` stehen in %B der Arbeitsfläche. Nichts rückt in den freien
 * Rand: Das greift nur, wenn das Bild viel breiter als hoch ist, etwa im Querformat.
 */
export function aufDemSchirm(mitte: number, oben: number, bildschirm: Bildschirm): { links: number; oben: number } {
  const ort: Ort = [mitte, oben];
  const [links, y] = zuBildschirm(ort, bildschirm);
  return { links, oben: Math.max(y, FREIER_RAND_OBEN * bildschirm.hoehe) };
}
