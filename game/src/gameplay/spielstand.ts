import { z } from 'zod';
import { Kennung, Note, Ort } from '../schema/index.ts';

const Zahl = z.number();

/** Erreichter Stand im laufenden Handgriff, festgehalten nach jeder abgeschlossenen Teilgeste (Design-Dokument 2.8). */
const Zwischenstand = z.discriminatedUnion('geste', [
  z.strictObject({ geste: z.literal('ablegen'), ort: Ort }),
  z.strictObject({
    geste: z.literal('linie'),
    /** Je Linie: überstrichener Teil der Messstrecke (0 bis 1) und die Summe der Abstände, gewichtet mit der Strecke. */
    linien: z.array(z.strictObject({ von: Zahl, bis: Zahl, abstandssumme: Zahl })),
  }),
  z.strictObject({
    geste: z.literal('kreisen'),
    volleRunden: z.int(),
    beruehrt: z.array(z.int()),
    abstandssumme: Zahl,
    strecke: Zahl,
  }),
  /** Je Markierung der Abstand des Tipps, null solange sie offen ist. */
  z.strictObject({ geste: z.literal('tippen'), abstaende: z.array(Zahl.nullable()) }),
  z.strictObject({ geste: z.literal('ausstreichen'), bedeckt: z.array(z.int()), wegInnen: Zahl, wegAussen: Zahl }),
  z.strictObject({ geste: z.literal('rollen'), weg: Zahl, seitlichJeAbschnitt: z.array(Zahl) }),
]);

const Platz = z.discriminatedUnion('zustand', [
  /** `gastIn` zählt in Sekunden herunter. null heißt: Hier kommt noch niemand. */
  z.strictObject({ zustand: z.literal('leer'), gastIn: Zahl.nullable() }),
  z.strictObject({ zustand: z.literal('wartet'), rezept: Kennung }),
  /** Reagiert, isst und geht. `seit` zählt die Sekunden ab dem Servieren. */
  z.strictObject({ zustand: z.literal('bedient'), rezept: Kennung, qualitaet: z.int(), seit: Zahl }),
]);

/** Vollständiger Zustand des Spiels. Genau dieses Objekt wird gespeichert, es gibt keinen zweiten. */
export const Spielstand = z.strictObject({
  version: z.literal(1),
  /** Zustand des Zufallsgenerators. Gleicher Stand und gleiche Eingaben ergeben immer dasselbe Spiel. */
  zufall: z.int(),
  tellerzaehler: z.int(),
  zuletztServiert: Kennung.nullable(),
  /** Links, Mitte, rechts */
  plaetze: z.tuple([Platz, Platz, Platz]),
  /** Der Teller in Arbeit. Sind alle Handgriffe benotet, wartet er aufs Servieren. */
  teller: z.strictObject({ platz: z.int().min(0).max(2), noten: z.array(Note), zwischenstand: Zwischenstand.nullable() }).nullable(),
  /** Rezepte, die schon einmal fertig wurden. Steuert, wann die Hilfe-Hand sofort erscheint. */
  bekannteRezepte: z.array(Kennung),
});
export type Spielstand = z.infer<typeof Spielstand>;
