/** Alle Klänge der ersten spielbaren Version. Welcher wann ertönt, steht im Design-Dokument, Abschnitt 2. */
export type Klang = 'sauber' | 'ordentlich' | 'eigenwillig' | 'noriblatt-knistert' | 'teller-klackt';

/** Bleibt still, solange der Browser vor der ersten Berührung keinen Ton erlaubt. */
export type SpieleKlang = (klang: Klang) => void;
