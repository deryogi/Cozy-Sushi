import { z } from 'zod';
import { Kennung } from './grafik.ts';
import { Note, Ort } from './inhalte.ts';

const Zahl = z.number();
const Sekunden = z.number().min(0);

/** Erreichter Stand im laufenden Handgriff. Er stimmt auch mitten in der Geste (Design-Dokument 2.8). */
const Zwischenstand = z.discriminatedUnion('geste', [
  /** Wo der Gegenstand liegt, wenn er daneben losgelassen wurde. Beim Ziehen ändert sich das nicht. */
  z.strictObject({ geste: z.literal('ablegen'), ort: Ort }),
  z.strictObject({
    geste: z.literal('linie'),
    /** Je Linie: überstrichener Teil der Messstrecke (0 bis 1) und die Summe der Abstände, gewichtet mit der Strecke. */
    linien: z.array(z.strictObject({ von: Zahl, bis: Zahl, abstandssumme: Zahl })),
  }),
  z.strictObject({
    geste: z.literal('kreisen'),
    /** Gekreiste Grad, beide Richtungen zählen. Das ist der Fortschritt. */
    winkel: Zahl,
    /** So weit ist das Werkstück gedreht, in Grad: links herum zählt dazu, rechts herum ab. Nur fürs Bild. */
    drehung: Zahl,
    /** Mit der Strecke gewichtet */
    abstandssumme: Zahl,
    strecke: Zahl,
  }),
  /** Je Markierung der Abstand des Tipps, null solange sie offen ist. */
  z.strictObject({ geste: z.literal('tippen'), abstaende: z.array(Zahl.nullable()) }),
  z.strictObject({ geste: z.literal('ausstreichen'), bedeckt: z.array(z.int()), wegInnen: Zahl, wegAussen: Zahl }),
  /** `seitlich` addiert die seitliche Bewegung während des gezählten Wegs, links negativ, rechts positiv. */
  z.strictObject({ geste: z.literal('rollen'), weg: Zahl, seitlich: Zahl }),
]);

/**
 * Ein fertiger Handgriff: wer ihn gemacht hat, wie gut, und wie weit sein Gegenstand jetzt neben dem Ziel liegt,
 * in %B mit Richtung. `versatz` ist [0, 0], wenn nichts daneben liegt oder der Handgriff nichts ablegt.
 */
const FertigerHandgriff = z.strictObject({ von: z.literal('spieler'), note: Note, versatz: Ort });

/** Ein Sushi in Arbeit. Aktiv ist der Handgriff mit der Nummer `handgriffe.length`, gezählt ab 0. */
const Durchgang = z.strictObject({
  rezept: Kennung,
  /** Die fertigen Handgriffe in der Reihenfolge des Rezepts. */
  handgriffe: z.array(FertigerHandgriff),
  /** null, solange der aktive Handgriff unberührt ist. */
  zwischenstand: Zwischenstand.nullable(),
  /** So lange ist der aktive Handgriff schon offen, ohne Übergang. Nur für die Auswertung. */
  seit: Sekunden,
});

/** Fertiges Sushi auf dem Teller vor dem Spieler. Aus `handgriffe` liest die Ansicht Fassung und Versatz. */
const VorDemChef = z.strictObject({
  rezept: Kennung,
  /** So viele Stücke liegen noch da. Mit dem letzten wird das ganze Feld null. */
  stuecke: z.int().positive(),
  handgriffe: z.array(FertigerHandgriff).min(1),
  qualitaet: z.int().min(0),
  /** `id` aus `qualitaetsstufen` */
  stufe: Kennung,
  blueten: z.int().min(0),
});

/**
 * Was gerade von selbst abläuft, und seit wann. Die Dauern stehen unter `ablauf` in den Balancing-Daten.
 * - `uebergang`: Alles gleitet an seinen Ort für den nächsten Handgriff. Der Finger zählt nicht.
 * - `blueten`: Der Teller steht beim Anrichten, die Blüten erscheinen und bleiben stehen. Der Finger zählt nicht.
 * - `zumRuheplatz`: Der Teller gleitet zum Spieler, die Ablage herein. Der Finger zählt nicht.
 * - `tellerHinaus`: Der leere Teller gleitet hinaus. Der Finger zählt, nur die Knöpfe fehlen noch.
 */
const Ablauf = z.strictObject({ art: z.enum(['uebergang', 'blueten', 'zumRuheplatz', 'tellerHinaus']), seit: Sekunden });

/** Stammt aus der Zeit vor den Bestellungen in Stückzahlen. Keine Regel benutzt es, B-103 ersetzt es. */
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

/** Welches der beiden Felder gefüllt sein muss, solange etwas von selbst abläuft. */
const GEHOERT_ZU = { uebergang: 'durchgang', blueten: 'vorDemChef', zumRuheplatz: 'vorDemChef', tellerHinaus: null } as const;

/** Vollständiger Zustand des Spiels. Genau dieses Objekt wird gespeichert, es gibt keinen zweiten. */
export const Spielstand = z
  .strictObject({
    version: z.literal(1),
    /** Zustand des Zufallsgenerators. Gleicher Stand und gleiche Eingaben ergeben immer dasselbe Spiel. */
    zufall: z.int(),
    /** Wie `plaetze` ohne Benutzer, bis B-103 es ersetzt. */
    tellerzaehler: z.int(),
    /** Wie `plaetze` ohne Benutzer, bis B-103 es ersetzt. */
    zuletztServiert: Kennung.nullable(),
    /** Je Hocker ein Eintrag. Die Länge der Liste sagt, wie viele Hocker es gibt. */
    plaetze: z.array(Platz),
    /** Nie zugleich mit `vorDemChef` gefüllt: Solange dort etwas liegt, beginnt nichts Neues. */
    durchgang: Durchgang.nullable(),
    vorDemChef: VorDemChef.nullable(),
    /** null heißt: Das Spiel wartet auf den Spieler. */
    ablauf: Ablauf.nullable(),
    /** Fertige Stücke auf dem Brettchen rechts, alle Sorten in einer Liste, das am längsten liegende zuerst. */
    ablage: z.array(z.strictObject({ rezept: Kennung, qualitaet: z.int().min(0) })),
    /** Rezepte, die schon einmal fertig wurden. Steuert, wann die Hilfe-Hand sofort erscheint. */
    bekannteRezepte: z.array(Kennung),
    /** Hat der Spieler schon einmal etwas auf die Ablage gelegt? Steuert ebenfalls die Hilfe-Hand. */
    kenntAblage: z.boolean(),
  })
  .superRefine(({ durchgang, vorDemChef, ablauf }, ctx) => {
    if (durchgang && vorDemChef) {
      ctx.addIssue({ code: 'custom', path: ['durchgang'], message: 'läuft, obwohl vor dem Chef noch etwas liegt' });
    }
    if (!ablauf) return;
    const gefuellt = durchgang ? 'durchgang' : vorDemChef ? 'vorDemChef' : null;
    if (gefuellt !== GEHOERT_ZU[ablauf.art]) {
      ctx.addIssue({ code: 'custom', path: ['ablauf'], message: `"${ablauf.art}" passt nicht zu ${gefuellt ?? 'einem freien Platz'}` });
    }
  });
export type Spielstand = z.infer<typeof Spielstand>;

/** `frei`: Die Knöpfe sind da. `handgriff`: Der Spieler arbeitet. `bereit`: Fertiges liegt am Ruheplatz. Sonst läuft etwas ab. */
export type Lage = 'frei' | 'handgriff' | 'bereit' | NonNullable<Spielstand['ablauf']>['art'];

/** In welcher Lage das Spiel ist. Regeln, Ansicht und Oberfläche fragen alle hier, damit sie sich nie widersprechen. */
export function lage({ durchgang, vorDemChef, ablauf }: Pick<Spielstand, 'durchgang' | 'vorDemChef' | 'ablauf'>): Lage {
  if (ablauf) return ablauf.art;
  if (durchgang) return 'handgriff';
  return vorDemChef ? 'bereit' : 'frei';
}
