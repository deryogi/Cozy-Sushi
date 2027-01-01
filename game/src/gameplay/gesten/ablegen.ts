/** Die Geste „Ablegen" (Design-Dokument 2.3) ohne Teller und Note: greifen, schweben, loslassen. */
import type { Balancing, Ort } from '../../schema/index.ts';
import { abstand } from '../geometrie.ts';

/** Hebt ein Finger, der bei `finger` aufsetzt, den Gegenstand mit der Mitte `mitte` auf? */
export function greift(finger: Ort, mitte: Ort, radius: number): boolean {
  return abstand(finger, mitte) <= radius;
}

/** Die Mitte des Gezogenen, solange es am Finger hängt. */
export function schwebeOrt([x, y]: Ort, hoehe: number): Ort {
  return [x, y + hoehe];
}

/**
 * Wo die Mitte des Gezogenen beim Loslassen ist. null, wenn der Finger näher als der Mindestweg an seinem
 * Aufsetzpunkt abhebt: Dann ist nichts geschehen, egal wie weit der Weg dazwischen war.
 */
export function losgelassen(
  aufsetzOrt: Ort,
  fingerOrt: Ort,
  gesten: Pick<Balancing['gesten'], 'ablegenMindestweg' | 'ablegenSchwebehoehe'>,
): Ort | null {
  if (abstand(aufsetzOrt, fingerOrt) < gesten.ablegenMindestweg) return null;
  return schwebeOrt(fingerOrt, gesten.ablegenSchwebehoehe);
}
