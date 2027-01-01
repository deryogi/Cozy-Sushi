import type { Bestellung, Inhalte, Note, Ort, Sushi } from './inhalte.ts';
import type { Spielstand } from './spielstand.ts';

/**
 * Was der Spieler tut. Orte stehen in %B ab der Mitte der Arbeitsfläche. Alles meldet `engine`, Knöpfe gibt es nicht.
 * Auch Abkassieren, Teller hinstellen und abräumen sind `aufsetzen` und was darauf folgt, bei den Gästen (`griffAmTresen`).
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
  /** Diese Zutat geht jetzt nicht, beim Holen passt nichts mehr hinein, oder beim Ausstreichen fehlt der Reis am Finger. */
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
  /** Das Sushi ist fertig und sofort greifbar. Die Blüten laufen danach in Bildzeit, im Spielstand stehen sie nicht. */
  | { art: 'durchgangFertig'; rezept: string; qualitaet: number; stufe: string; blueten: number }
  /** So viele Stücke sind auf die Ablage gekommen. */
  | { art: 'abgelegt'; rezept: string; stuecke: number }
  /** Was auf diesem Platz der Ablage liegt, wippt einmal: Der Platz ist voll. */
  | { art: 'ablageWippt'; sushi: Sushi }
  /** Was am Finger hing, ist im Müll. `was` wie bei `Gezogen`. */
  | { art: 'weggeworfen'; was: 'fertiges' | 'vorrat' | 'zutat' | 'geholtes' | 'angefangenes' }
  /** Ab hier zählt `platz` ab 0 wie `plaetze` im Spielstand. Der Gast steht im Eingang. */
  | { art: 'gastKommt'; platz: number }
  /** Er sitzt, und die Sprechblase erscheint. */
  | { art: 'bestellt'; platz: number; bestellung: Bestellung }
  /** Der Spieler hat losgelassen, die Stücke gehören dem Gast und gleiten zu ihm. */
  | { art: 'gegeben'; platz: number; rezept: string; stuecke: number; von: 'vorDemChef' | 'ablage'; falsch: boolean }
  /** Er hätte die Stücke bekommen, hat aber noch keinen Teller. Sie bleiben, wo sie lagen. */
  | { art: 'tellerFehlt'; platz: number }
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
  | { art: 'abkassiert'; platz: number; preis: number; trinkgeld: number }
  | { art: 'tellerHingestellt'; platz: number }
  /** Der benutzte Teller ist auf dem Stapel und wieder frisch. */
  | { art: 'tellerAbgeraeumt'; platz: number };

/** Ein Gast, an den das Gezogene beim Loslassen geht. `falsch`: Er hat es nicht bestellt, dann leuchtet seine Sprechblase nicht. */
type ZielGast = { art: 'gast'; platz: number; falsch: boolean };

/** Der Finger ist über dem Müll: Losgelassen ist alles weg. Was noch an derselben Stelle liegt, hängt dann mit am Finger. */
type ZielMuell = { art: 'muell' };

/** Was gerade am Finger hängt. `ort` ist die Mitte des Schwebenden, nicht der Finger. Das Ziel Müll geht jedem anderen vor. */
export type Gezogen =
  /** Der Gegenstand des aktiven Handgriffs, wenn sein `start` ein Ort ist */
  | { was: 'gegenstand'; ort: Ort }
  /**
   * Aus der Schüssel `platz`: in `frei` und `bereit` irgendeine, in `handgriff` die, die er braucht, und dann nie für den Müll. Abgezogen wird erst,
   * wenn der Handgriff fertig ist. Beim Ausstreichen ist `ort` der Finger selbst, und der Stand ändert sich schon beim Ziehen.
   */
  | { was: 'zutat'; platz: number; ort: Ort; ziel: ZielMuell | null }
  /** Die ganze geholte Zutat auf dem Weg in eine Schüssel. Wohin sie passt, sagt `passendePlaetze`. Noch nicht fertig geschnitten passt sie nur in den Müll. */
  | { was: 'geholtes'; ort: Ort; ziel: ZielMuell | null }
  /**
   * Das ganze angefangene Sushi. Arbeitet der Finger gerade am Handgriff, hängt es erst über dem Müll daran und löst sich
   * wieder, wenn er ihn verlässt.
   */
  | { was: 'angefangenes'; ort: Ort; ziel: ZielMuell | null }
  /**
   * Das Fertige vor dem Chef. `stuecke` schweben, der Rest liegt noch da. Das Ziel ist ein Gast, sobald der Finger weit
   * genug oben und nicht über der Ablage ist, und null, wenn ihm niemand etwas abnimmt. Sonst ist es die Ablage:
   * `ziel.stuecke` passen dort hin, null heißt keines. Ob der Finger schon richtig steht, sagt es dann nicht.
   */
  | { was: 'fertiges'; ort: Ort; stuecke: number; ziel: { art: 'ablage'; stuecke: number } | ZielGast | ZielMuell | null }
  /** Von der Ablage schweben die `stuecke` ältesten dieser Sorte, über dem Müll alles von ihrem Platz. Ohne `ziel` gleiten sie beim Loslassen zurück. */
  | { was: 'vorrat'; ort: Ort; rezept: string; stuecke: number; ziel: ZielGast | ZielMuell | null }
  /** Ein Teller: der benutzte von `platz`, oder ein frischer vom Stapel, dann ist `platz` null. */
  | { was: 'teller'; platz: number | null; ort: Ort };

/** Die Spielregeln. Kennen weder Bildschirm noch 3D und laufen deshalb auch in Tests und Bots. */
export interface Spiel {
  /** Nur lesen. Nach jedem Aufruf unten aktuell und jederzeit speicherbar, auch mitten in einer Geste. */
  readonly stand: Readonly<Spielstand>;
  /**
   * Wo der eine zählende Finger ist (Design-Dokument 2.2), auch wenn er gerade nichts ergriffen hat, sonst null.
   * Ein Finger, der außerhalb der Arbeitsfläche aufsetzt, zählt nur, wenn er dort etwas ergreift (`griffAmTresen`). Andere
   * meldet `engine` nie. Wird nicht gespeichert.
   */
  readonly finger: Ort | null;
  /** null, solange nichts gezogen wird. Wird nicht gespeichert: `stand` zeigt so lange den alten Ort. */
  readonly gezogen: Gezogen | null;
  eingabe(eingabe: Eingabe): Ereignis[];
  /** Lässt Spielzeit vergehen. Nur hierüber laufen Übergänge ab, und nur hierüber kommen, essen und gehen Gäste. */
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
