import type { Inhalte, Note, Ort } from './inhalte.ts';
import type { Spielstand } from './spielstand.ts';

/** Was der Spieler tut. Orte stehen in %B ab der Mitte der Arbeitsfläche. Die ersten vier meldet `engine`, die letzte `ui`. */
export type Eingabe =
  | { art: 'aufsetzen'; ort: Ort }
  | { art: 'ziehen'; ort: Ort }
  | { art: 'absetzen' }
  /** Die Geste ist ohne Absetzen vorbei (Anruf, App-Wechsel, neue Bildgröße). Gezogenes liegt wieder, wo es aufgenommen wurde. */
  | { art: 'abbrechen' }
  /** Ohne Wirkung, wenn die Lage nicht `frei` ist oder das Rezept keinen Knopf hat. */
  | { art: 'durchgangBeginnen'; rezept: string };

/** Nimmt eine Eingabe entgegen. `main.ts` reicht sie sofort an `Spiel.eingabe` weiter. */
export type MeldeEingabe = (eingabe: Eingabe) => void;

/**
 * Was gerade passiert ist. Ansicht und Oberfläche reagieren darauf mit Bewegung, Klang und Vibration.
 * Schließt eine Eingabe einen Handgriff ab, kommen die Ereignisse immer so: `teilschritt`, `handgriffFertig`, `durchgangFertig`.
 * Was nicht zutrifft, fehlt: Ablegen und Kreisen haben keinen Teilschritt, `durchgangFertig` kommt nur nach dem letzten Handgriff.
 */
export type Ereignis =
  | { art: 'durchgangBegonnen'; rezept: string }
  /** Ein Schnitt, ein gezählter Tipp, ein Rollabschnitt oder ein gelegter Streifen ist geschafft. `nummer` zählt ab 0, beim Tippen die Markierung. */
  | { art: 'teilschritt'; nummer: number }
  /** Ein Tipp auf eine schon gedrückte Markierung. Er zählt nicht, das Werkstück federt nur. */
  | { art: 'federt'; nummer: number }
  /** `abweichung` in der Einheit des Grenzwerts, `dauer` in Sekunden. Beides braucht die Auswertung. */
  | { art: 'handgriffFertig'; handgriff: string; note: Note; abweichung: number; dauer: number }
  | { art: 'durchgangFertig'; rezept: string; qualitaet: number; stufe: string; blueten: number }
  /** So viele Stücke sind vom Teller auf die Ablage gekommen. */
  | { art: 'abgelegt'; rezept: string; stuecke: number }
  /** Was von dieser Sorte auf der Ablage liegt, wippt einmal: Der Platz ist voll, oder niemand möchte es. */
  | { art: 'ablageWippt'; rezept: string }
  /** Die letzten drei löst noch keine Regel aus, B-103 fasst sie neu. */
  | { art: 'gastSetztSich'; platz: number }
  | { art: 'serviert'; platz: number }
  | { art: 'gastGeht'; platz: number };

/** Was gerade am Finger hängt. `ort` ist die Mitte des Schwebenden, nicht der Finger. */
export type Gezogen =
  /** Der Gegenstand des aktiven Handgriffs */
  | { was: 'gegenstand'; ort: Ort }
  /**
   * Alles vom Teller vor dem Chef. `ziel` leuchtet: So viele Stücke passen auf die Ablage. null, wenn dort kein Platz ist.
   * Ob der Finger schon richtig steht, sagt es nicht.
   */
  | { was: 'fertiges'; ort: Ort; ziel: { art: 'ablage'; stuecke: number } | null };

/** Die Spielregeln. Kennen weder Bildschirm noch 3D und laufen deshalb auch in Tests und Bots. */
export interface Spiel {
  /** Nur lesen. Nach jedem Aufruf unten aktuell und jederzeit speicherbar, auch mitten in einer Geste. */
  readonly stand: Readonly<Spielstand>;
  /**
   * Wo der eine zählende Finger ist (Design-Dokument 2.2), auch wenn er gerade nichts ergriffen hat, sonst null.
   * Ein Finger, der außerhalb der Arbeitsfläche aufsetzt, zählt nicht, `engine` meldet ihn nie. Wird nicht gespeichert.
   */
  readonly finger: Ort | null;
  /** null, solange nichts gezogen wird. Wird nicht gespeichert: `stand` zeigt so lange den alten Ort. */
  readonly gezogen: Gezogen | null;
  eingabe(eingabe: Eingabe): Ereignis[];
  /** Lässt Spielzeit vergehen. Nur hierüber laufen Übergänge und Blüten ab, später auch die Gäste. */
  vergehen(sekunden: number): Ereignis[];
}

/** Ohne `stand` beginnt ein neues Spiel mit `zufallsstart`. */
export type ErzeugeSpiel = (inhalte: Inhalte, stand: Spielstand | null, zufallsstart: number) => Spiel;

/** Was den Spielzustand zeigt: die 3D-Ansicht und die Oberfläche. Beide lesen nur. */
export interface Anzeige {
  /** Einmal je Bild, mit allem, was seit dem letzten Bild passiert ist. */
  aktualisiere(spiel: Pick<Spiel, 'stand' | 'finger' | 'gezogen'>, ereignisse: readonly Ereignis[], sekunden: number): void;
}

/** Die Oberfläche in `ui`. Sie meldet über `melde` nur den Tipp auf einen Knopf. */
export type ErzeugeOberflaeche = (ziel: HTMLElement, melde: MeldeEingabe) => Anzeige;
