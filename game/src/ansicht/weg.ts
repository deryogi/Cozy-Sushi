/** Wie etwas von hier nach dort kommt: weich, und wenn es hinaus soll, bis hinter den Bildrand. */
import { ARBEITSFLAECHE, type Ort } from '../schema/index.ts';

/** So weit hinter dem Bildrand beginnt oder endet, was vom Rand kommt, als Anteil seiner Breite. */
const HINTER_DEM_RAND = 0.6;
/** Unter der Arbeitsfläche bleibt noch ein Rand, bei hohen Handys am breitesten (Design 5: 8 %H, gut 17 %B). */
const RAND_UNTEN = 20;

/** 0 bis 1, weich an- und auslaufend. Was davor oder danach liegt, bleibt an seinem Ende. */
export function weich(anteil: number): number {
  const x = Math.min(1, Math.max(0, anteil));
  return x * x * (3 - 2 * x);
}

export const zwischen = (von: Ort, nach: Ort, anteil: number): Ort => [
  von[0] + (nach[0] - von[0]) * anteil,
  von[1] + (nach[1] - von[1]) * anteil,
];

/** x in %B, bei dem etwas dieser Breite links (−1) oder rechts (1) ganz aus dem Bild ist. */
export const hinterDemRand = (seite: -1 | 1, breite: number): number => seite * (50 + HINTER_DEM_RAND * breite);

/** y in %B, bei dem etwas dieser Tiefe unten ganz aus dem Bild ist. */
export const unterDemRand = (tiefe: number): number => -(ARBEITSFLAECHE.hoehe / 2 + RAND_UNTEN + HINTER_DEM_RAND * tiefe);
