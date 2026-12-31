/** Dauerhafte Ablage auf dem Handy. Weiß nichts über den Inhalt, prüfen und umwandeln ist Sache von gameplay. */
export interface Speicher {
  /** Schreibt sofort und vollständig. false, wenn das Handy es nicht zulässt (voll oder gesperrt). */
  schreibe(name: string, daten: unknown): boolean;
  /** null, wenn nichts da oder der Eintrag unlesbar ist. */
  lies(name: string): unknown;
}
