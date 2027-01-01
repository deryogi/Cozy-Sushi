import type { Inhalte, Note, Ort, Sushi } from './inhalte.ts';
import type { Spielstand } from './spielstand.ts';

/** Was der Spieler tut. Orte stehen in %B ab der Mitte der Arbeitsfläche. Alles meldet `engine`, Knöpfe gibt es nicht. */
export type Eingabe =
  | { art: 'aufsetzen'; ort: Ort }
  | { art: 'ziehen'; ort: Ort }
  | { art: 'absetzen' }
  /** Die Geste ist ohne Absetzen vorbei (Anruf, App-Wechsel, neue Bildgröße). Gezogenes liegt wieder, wo es aufgenommen wurde. */
  | { art: 'abbrechen' };

/** Nimmt eine Eingabe entgegen. `main.ts` reicht sie sofort an `Spiel.eingabe` weiter. */
export type MeldeEingabe = (eingabe: Eingabe) => void;

/**
 * Was gerade passiert ist. Ansicht und Oberfläche reagieren darauf mit Bewegung, Klang und Vibration.
 * Schließt eine Eingabe einen Handgriff ab, kommen die Ereignisse immer so: `teilschritt`, `handgriffFertig`, `durchgangFertig`.
 * Was nicht zutrifft, fehlt: Ablegen, Kreisen und Ausstreichen haben keinen Teilschritt, `durchgangFertig` kommt nur nach dem letzten Handgriff.
 */
export type Ereignis =
  | { art: 'regalGeoeffnet' }
  /** Ein Tipp neben das Regal. Nach dem Holen kommt stattdessen `geholt`. */
  | { art: 'regalGeschlossen' }
  | { art: 'geholt'; zutat: string }
  /** Ein Schnitt an der geholten Zutat. `nummer` zählt ab 0. Die Note zählt nicht für die Blüten. */
  | { art: 'geschnitten'; zutat: string; nummer: number; note: Note; abweichung: number }
  /** `platz` zählt ab 0 wie `zutatenreihe` im Spielstand. */
  | { art: 'eingeraeumt'; zutat: string; platz: number }
  /** Die erste Zutat liegt vor dem Chef. Hat sie damit schon den ersten Handgriff erledigt, folgt gleich `handgriffFertig`. */
  | { art: 'durchgangBegonnen'; sushi: Sushi }
  /** Diese Zutat geht jetzt nicht: falsche Schüssel, oder beim Holen passt nichts mehr hinein. */
  | { art: 'platzWippt'; platz: number }
  /** Für ein ganzes Sushi fehlt eine Zutat, im Lager gibt es sie. */
  | { art: 'tuerWippt' }
  /** Vor dem Chef liegt noch Fertiges, darum geht weder Nehmen noch Holen. */
  | { art: 'fertigesWippt' }
  /** Ein Schnitt, ein gezählter Tipp oder ein Rollabschnitt ist geschafft. `nummer` zählt ab 0, beim Tippen die Markierung. */
  | { art: 'teilschritt'; nummer: number }
  /** Ein Tipp auf eine schon gedrückte Markierung. Er zählt nicht, das Werkstück federt nur. */
  | { art: 'federt'; nummer: number }
  /** `abweichung` in der Einheit des Grenzwerts, `dauer` in Sekunden. Beides braucht die Auswertung. */
  | { art: 'handgriffFertig'; handgriff: string; note: Note; abweichung: number; dauer: number }
  | { art: 'durchgangFertig'; rezept: string; qualitaet: number; stufe: string; blueten: number }
  /** So viele Stücke sind vom Teller auf die Ablage gekommen. */
  | { art: 'abgelegt'; rezept: string; stuecke: number }
  /** Was auf diesem Platz der Ablage liegt, wippt einmal: Der Platz ist voll, oder niemand möchte es. */
  | { art: 'ablageWippt'; sushi: Sushi }
  /** Die letzten drei löst noch keine Regel aus, B-103 fasst sie neu. */
  | { art: 'gastSetztSich'; platz: number }
  | { art: 'serviert'; platz: number }
  | { art: 'gastGeht'; platz: number };

/** Was gerade am Finger hängt. `ort` ist die Mitte des Schwebenden, nicht der Finger. */
export type Gezogen =
  /** Der Gegenstand des aktiven Handgriffs, wenn sein `start` ein Ort ist */
  | { was: 'gegenstand'; ort: Ort }
  /** Aus der Schüssel `platz`: in der Lage `frei` die erste Zutat, in `handgriff` der Gegenstand oder der Haufen zum Ausstreichen. Gezählt wird erst beim Ablegen. */
  | { was: 'zutat'; platz: number; ort: Ort }
  /** Die ganze geholte Zutat auf dem Weg in eine Schüssel. Wohin sie passt, sagt `passendePlaetze`. */
  | { was: 'geholtes'; ort: Ort }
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

/** Die Oberfläche in `ui`. Sie zeigt nur, gemeldet wird von ihr nichts. */
export type ErzeugeOberflaeche = (ziel: HTMLElement) => Anzeige;
