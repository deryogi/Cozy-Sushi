import type { Bestellung, Inhalte, Note, Ort, Sushi } from './inhalte.ts';
import type { Spielstand } from './spielstand.ts';

/**
 * Was der Spieler tut. Orte stehen in %B ab der Mitte der Arbeitsfläche. Alles meldet `engine`, Knöpfe gibt es nicht.
 * Auch der Tipp zum Abkassieren ist `aufsetzen` und `absetzen`, auf dem Gast über der Arbeitsfläche (`kassierplatz`).
 */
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
  /** Ab hier zählt `platz` ab 0 wie `plaetze` im Spielstand. Der Gast steht im Eingang. */
  | { art: 'gastKommt'; platz: number }
  /** Er sitzt, und die Sprechblase erscheint. */
  | { art: 'bestellt'; platz: number; bestellung: Bestellung }
  /** Der Spieler hat losgelassen, die Stücke gehören dem Gast und gleiten zu ihm. */
  | { art: 'gegeben'; platz: number; rezept: string; stuecke: number; von: 'teller' | 'ablage'; falsch: boolean }
  /** Stücke sind angekommen, bei mehreren im selben Moment einmal. */
  | { art: 'serviert'; platz: number }
  /** Kommt gleich nach `serviert`, wenn nichts mehr fehlt. Er freut sich. */
  | { art: 'bedient'; platz: number; blueten: number }
  /** Nach einem falschen Stück ist er ab jetzt blockiert. */
  | { art: 'aufgegessen'; platz: number; rezept: string; falsch: boolean }
  /** Er möchte nichts Falsches mehr, das Stück bleibt, wo es lag. */
  | { art: 'winktAb'; platz: number }
  | { art: 'moechteZahlen'; platz: number }
  /** Das Geld ist gutgeschrieben, der Gast winkt und geht. */
  | { art: 'abkassiert'; platz: number; preis: number; trinkgeld: number };

/** Ein Gast, an den das Gezogene beim Loslassen geht. `falsch`: Er hat es nicht bestellt, dann leuchtet seine Sprechblase nicht. */
type ZielGast = { art: 'gast'; platz: number; falsch: boolean };

/** Was gerade am Finger hängt. `ort` ist die Mitte des Schwebenden, nicht der Finger. */
export type Gezogen =
  /** Der Gegenstand des aktiven Handgriffs, wenn sein `start` ein Ort ist */
  | { was: 'gegenstand'; ort: Ort }
  /** Aus der Schüssel `platz`: in der Lage `frei` die erste Zutat, in `handgriff` der Gegenstand oder der Haufen zum Ausstreichen. Gezählt wird erst beim Ablegen. */
  | { was: 'zutat'; platz: number; ort: Ort }
  /** Die ganze geholte Zutat auf dem Weg in eine Schüssel. Wohin sie passt, sagt `passendePlaetze`. */
  | { was: 'geholtes'; ort: Ort }
  /**
   * Vom Teller vor dem Chef. `stuecke` schweben, der Rest liegt noch da. Das Ziel ist ein Gast, sobald der Finger weit
   * genug oben und nicht über der Ablage ist, und null, wenn ihm niemand etwas abnimmt. Sonst ist es die Ablage:
   * `ziel.stuecke` passen dort hin, null heißt keines. Ob der Finger schon richtig steht, sagt es dann nicht.
   */
  | { was: 'fertiges'; ort: Ort; stuecke: number; ziel: { art: 'ablage'; stuecke: number } | ZielGast | null }
  /** Von der Ablage schweben die `stuecke` ältesten dieser Sorte. Ohne `ziel` gleiten sie beim Loslassen zurück. */
  | { was: 'vorrat'; ort: Ort; rezept: string; stuecke: number; ziel: ZielGast | null };

/** Die Spielregeln. Kennen weder Bildschirm noch 3D und laufen deshalb auch in Tests und Bots. */
export interface Spiel {
  /** Nur lesen. Nach jedem Aufruf unten aktuell und jederzeit speicherbar, auch mitten in einer Geste. */
  readonly stand: Readonly<Spielstand>;
  /**
   * Wo der eine zählende Finger ist (Design-Dokument 2.2), auch wenn er gerade nichts ergriffen hat, sonst null.
   * Ein Finger, der außerhalb der Arbeitsfläche aufsetzt, zählt nur auf einem Gast, der zahlen möchte. Andere meldet
   * `engine` nie. Wird nicht gespeichert.
   */
  readonly finger: Ort | null;
  /** null, solange nichts gezogen wird. Wird nicht gespeichert: `stand` zeigt so lange den alten Ort. */
  readonly gezogen: Gezogen | null;
  eingabe(eingabe: Eingabe): Ereignis[];
  /** Lässt Spielzeit vergehen. Nur hierüber laufen Übergänge und Blüten ab, und nur hierüber kommen, essen und gehen Gäste. */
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
