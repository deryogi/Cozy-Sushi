import type { Inhalte, Note, Ort } from '../schema/index.ts';
import type { Spielstand } from './spielstand.ts';

/** Was der Spieler tut. Orte stehen in %B ab der Mitte der Arbeitsfläche. */
export type Eingabe =
  | { art: 'aufsetzen'; ort: Ort }
  | { art: 'ziehen'; ort: Ort }
  | { art: 'absetzen' }
  /** Das System hat die Geste beendet (Anruf, App-Wechsel). Ein gezogener Gegenstand kehrt an seinen Ausgangsort zurück. */
  | { art: 'abbrechen' }
  | { art: 'bestellungWaehlen'; platz: number };

/** Was gerade passiert ist. Ansicht und Oberfläche reagieren darauf mit Bewegung, Klang und Vibration. */
export type Ereignis =
  | { art: 'gastSetztSich'; platz: number }
  | { art: 'tellerBegonnen'; platz: number }
  /** Ein Schnitt, ein Tipp, ein Rollabschnitt oder ein gelegter Streifen ist geschafft. */
  | { art: 'teilschritt'; nummer: number }
  /** `abweichung` in der Einheit des Grenzwerts, `dauer` in Sekunden. Beides braucht die Auswertung. */
  | { art: 'handgriffFertig'; handgriff: string; note: Note; abweichung: number; dauer: number }
  | { art: 'tellerFertig'; qualitaet: number; stufe: string; blueten: number }
  | { art: 'serviert'; platz: number }
  | { art: 'gastGeht'; platz: number };

/** Die Spielregeln. Kennen weder Bildschirm noch 3D und laufen deshalb auch in Tests und Bots. */
export interface Spiel {
  /** Nur lesen. Nach jedem Aufruf unten aktuell und jederzeit speicherbar. */
  readonly stand: Readonly<Spielstand>;
  /** Wo der gezogene Gegenstand gerade schwebt, sonst null. Wird nicht gespeichert. */
  readonly gezogen: Ort | null;
  eingabe(eingabe: Eingabe): Ereignis[];
  /** Lässt Spielzeit vergehen. Nur hierüber kommen und gehen Gäste. */
  vergehen(sekunden: number): Ereignis[];
}

/** Ohne `stand` beginnt ein neues Spiel mit `zufallsstart`. */
export type ErzeugeSpiel = (inhalte: Inhalte, stand: Spielstand | null, zufallsstart: number) => Spiel;

/** Was den Spielzustand zeigt: die 3D-Ansicht und die Oberfläche. Beide lesen nur. */
export interface Anzeige {
  /** Einmal je Bild, mit allem, was seit dem letzten Bild passiert ist. */
  aktualisiere(spiel: Spiel, ereignisse: readonly Ereignis[], sekunden: number): void;
}
