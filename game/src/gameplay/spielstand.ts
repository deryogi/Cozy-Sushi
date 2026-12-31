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
  /** `winkel` in Grad, beide Richtungen zählen. Die Summe der Abstände ist mit der Strecke gewichtet. */
  z.strictObject({ geste: z.literal('kreisen'), winkel: Zahl, abstandssumme: Zahl, strecke: Zahl }),
  /** Je Markierung der Abstand des Tipps, null solange sie offen ist. */
  z.strictObject({ geste: z.literal('tippen'), abstaende: z.array(Zahl.nullable()) }),
  z.strictObject({ geste: z.literal('ausstreichen'), bedeckt: z.array(z.int()), wegInnen: Zahl, wegAussen: Zahl }),
  /** `seitlich` addiert die seitliche Bewegung während des gezählten Wegs, links negativ, rechts positiv. */
  z.strictObject({ geste: z.literal('rollen'), weg: Zahl, seitlich: Zahl }),
]);

const Platz = z.discriminatedUnion('zustand', [
  /** `gastIn` zählt in Sekunden herunter. null heißt: Hier kommt noch niemand. */
  z.strictObject({ zustand: z.literal('leer'), gastIn: Zahl.nullable() }),
  /** `gast` nennt das Modell des Gasts, damit nach dem Laden derselbe dasitzt. */
  z.strictObject({ zustand: z.literal('wartet'), rezept: Kennung, gast: Kennung }),
  /** Reagiert, isst und geht. `seit` zählt die Sekunden ab dem Servieren. */
  z.strictObject({
    zustand: z.literal('bedient'),
    rezept: Kennung,
    gast: Kennung,
    qualitaet: z.int(),
    blueten: z.int().min(0),
    seit: Zahl,
  }),
]);

/** Ein fertiger Handgriff: wer ihn gemacht hat und wie gut. */
const FertigerHandgriff = z.strictObject({ von: z.literal('spieler'), note: Note });

/** Vollständiger Zustand des Spiels. Genau dieses Objekt wird gespeichert, es gibt keinen zweiten. */
export const Spielstand = z.strictObject({
  version: z.literal(1),
  /** Zustand des Zufallsgenerators. Gleicher Stand und gleiche Eingaben ergeben immer dasselbe Spiel. */
  zufall: z.int(),
  tellerzaehler: z.int(),
  zuletztServiert: Kennung.nullable(),
  /** Je Hocker ein Eintrag. Die Länge der Liste sagt, wie viele Hocker es gibt. */
  plaetze: z.array(Platz),
  /** Der Teller in Arbeit. `platz` zählt in `plaetze`. Sind alle Handgriffe fertig, wartet er aufs Servieren. */
  teller: z
    .strictObject({ platz: z.int().min(0), handgriffe: z.array(FertigerHandgriff), zwischenstand: Zwischenstand.nullable() })
    .nullable(),
  /** Rezepte, die schon einmal fertig wurden. Steuert, wann die Hilfe-Hand sofort erscheint. */
  bekannteRezepte: z.array(Kennung),
});
export type Spielstand = z.infer<typeof Spielstand>;
