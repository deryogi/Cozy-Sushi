import type { Ort } from '../schema/index.ts';

/**
 * Bewegungen des einen zählenden Fingers, Orte in %B ab der Mitte der Arbeitsfläche.
 * `abbrechen` heißt: Das System hat die Geste beendet (pointercancel oder App in den Hintergrund).
 */
export type Fingereingabe =
  | { art: 'aufsetzen'; ort: Ort }
  | { art: 'ziehen'; ort: Ort }
  | { art: 'absetzen' }
  | { art: 'abbrechen' };

/** Meldet jede Bewegung sofort, ohne auf das nächste Bild zu warten. Gibt eine Funktion zum Abmelden zurück. */
export type LeseFinger = (flaeche: HTMLElement, melde: (eingabe: Fingereingabe) => void) => () => void;
