import { z } from 'zod';
import { Kennung } from './grafik.ts';
import { Note, Ort, Sushi } from './inhalte.ts';

const Zahl = z.number();
const Sekunden = z.number().min(0);

/** Überstrichener Teil einer Messstrecke (0 bis 1) und die Summe der Abstände, gewichtet mit der Strecke. */
const Linienstand = z.strictObject({ von: Zahl, bis: Zahl, abstandssumme: Zahl });
export type Linienstand = z.infer<typeof Linienstand>;

/** Erreichter Stand im laufenden Handgriff. Er stimmt auch mitten in der Geste (Design-Dokument 2.8). */
const Zwischenstand = z.discriminatedUnion('geste', [
  /** Wo der Gegenstand liegt, wenn er daneben losgelassen wurde. Beim Ziehen ändert sich das nicht. */
  z.strictObject({ geste: z.literal('ablegen'), ort: Ort }),
  z.strictObject({
    geste: z.literal('linie'),
    /** Je fertigem Schnitt sein mittlerer Abstand. So viele Schnitte sind fertig, und 2 hoch so viele Teile liegen da. */
    abstaende: z.array(Zahl),
    /** Der laufende Schnitt, null solange er unberührt ist. */
    angeschnitten: Linienstand.nullable(),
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
  /**
   * Gibt es, sobald die Zutat auf dem Feld liegt, auch wenn noch nichts verteilt ist. `bedeckt` nennt Kästchen mit
   * ihrer Nummer aus `kaestchen`. `wegAussen` ist der Fingerweg mehr als `ausstreichenRand` neben dem Feld.
   */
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
  sushi: Sushi,
  /** null, bis Belag oder Füllung die Sorte bestimmt. Welche Handgriffe bis dahin gelten, sagt `rezeptDesDurchgangs`. */
  rezept: Kennung.nullable(),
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

/** Eine Zutat aus dem Lager, die vor dem Chef liegt, bis sie eingeräumt ist. */
const Geholt = z.strictObject({
  zutat: Kennung,
  /** So viele Schnitte sind fertig. Bleibt 0, wenn nichts zu schneiden ist. */
  schnitte: z.int().min(0),
  /** Der laufende Schnitt, null solange er unberührt ist. */
  angeschnitten: Linienstand.nullable(),
});

/**
 * Was gefüllt sein muss, solange etwas von selbst abläuft, null für nichts davon. Die Dauern stehen unter `ablauf` in
 * den Balancing-Daten. Der Finger zählt solange nicht, außer auf der Ablage bei `tellerHinaus`.
 */
const GEHOERT_ZU = {
  /** Alles gleitet an seinen Ort für den nächsten Handgriff. */
  uebergang: ['durchgang'],
  /** Zwischen zwei Schnitten eines Handgriffs: Die Teile legen sich für den nächsten zurecht. */
  umlegen: ['durchgang'],
  /** Die Blüten erscheinen und bleiben stehen. */
  blueten: ['vorDemChef'],
  /** Ablage und Lagertür gleiten herein. */
  ablageHerein: ['vorDemChef'],
  /** Der leere Teller gleitet hinaus. */
  tellerHinaus: [null],
  /** Das Regal gleitet herein, Ablage und Lagertür hinaus. */
  regalAuf: ['regalOffen'],
  /** Das Regal gleitet hinaus. Herein kommt die geholte Zutat, oder Ablage und Lagertür, wenn nichts geholt wurde. */
  regalZu: ['geholt', null],
  /** Nach einem Schnitt: Die Scheibe kippt zu den anderen, der Block rückt nach. */
  nachruecken: ['geholt'],
  /** Nach dem letzten Schnitt: Alle Scheiben gleiten auf die Mitte des Bretts. */
  faechern: ['geholt'],
  /** Der Inhalt zählt schon zur Schüssel. Die leere Unterlage gleitet hinaus, Ablage und Lagertür herein. */
  eingeraeumt: ['geholt'],
} as const;
type Ablaufart = keyof typeof GEHOERT_ZU;

/** Was gerade von selbst abläuft, und seit wann. */
const Ablauf = z.strictObject({ art: z.enum(Object.keys(GEHOERT_ZU) as [Ablaufart, ...Ablaufart[]]), seit: Sekunden });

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
    /** Je Platz links, auch dem für Nori, was darin liegt, null wenn er leer ist. Die Plätze zählen wie in den Balancing-Daten. */
    zutatenreihe: z.array(z.strictObject({ zutat: Kennung, menge: z.int().positive() }).nullable()),
    /** Von diesen vier ist höchstens eines gefüllt: Solange vor dem Chef etwas geschieht oder liegt, beginnt nichts Neues. */
    regalOffen: z.boolean(),
    geholt: Geholt.nullable(),
    durchgang: Durchgang.nullable(),
    vorDemChef: VorDemChef.nullable(),
    /** null heißt: Das Spiel wartet auf den Spieler. */
    ablauf: Ablauf.nullable(),
    /** Fertige Stücke auf dem Brettchen rechts, alle Sorten in einer Liste, das am längsten liegende zuerst. */
    ablage: z.array(z.strictObject({ rezept: Kennung, qualitaet: z.int().min(0) })),
    /** Rezepte, die schon einmal fertig wurden. Steuert, wann die Hilfe-Hand sofort erscheint. */
    bekannteRezepte: z.array(Kennung),
    /** Zutaten, die der Spieler schon einmal eingeräumt hat. Steuert ebenfalls die Hilfe-Hand. */
    bekannteZutaten: z.array(Kennung),
    /** Hat der Spieler schon einmal etwas auf die Ablage gelegt? Steuert ebenfalls die Hilfe-Hand. */
    kenntAblage: z.boolean(),
  })
  .superRefine(({ zutatenreihe, ablauf, ...stand }, ctx) => {
    const zutaten = zutatenreihe.flatMap((inhalt) => inhalt?.zutat ?? []);
    if (new Set(zutaten).size < zutaten.length) {
      ctx.addIssue({ code: 'custom', path: ['zutatenreihe'], message: 'eine Zutat liegt in zwei Schüsseln' });
    }
    const gefuellt = (['regalOffen', 'geholt', 'durchgang', 'vorDemChef'] as const).filter((feld) => stand[feld]);
    if (gefuellt.length > 1) {
      ctx.addIssue({ code: 'custom', path: [gefuellt[0]!], message: `nicht zugleich mit ${gefuellt.slice(1).join(', ')}` });
    }
    if (!ablauf) return;
    const erlaubt: readonly (string | null)[] = GEHOERT_ZU[ablauf.art];
    if (!erlaubt.includes(gefuellt[0] ?? null)) {
      ctx.addIssue({ code: 'custom', path: ['ablauf'], message: `"${ablauf.art}" passt nicht zu ${gefuellt[0] ?? 'einem freien Platz'}` });
    }
  });
export type Spielstand = z.infer<typeof Spielstand>;

/**
 * `frei`: Nichts liegt vor dem Chef. `regal`: Das Regal ist offen. `geholt`: Der Spieler schneidet die geholte Zutat oder
 * räumt sie ein. `handgriff`: Er macht Sushi. `bereit`: Fertiges liegt auf dem Teller. Sonst läuft etwas ab.
 */
export type Lage = 'frei' | 'regal' | 'geholt' | 'handgriff' | 'bereit' | NonNullable<Spielstand['ablauf']>['art'];

/** In welcher Lage das Spiel ist. Regeln, Ansicht und Oberfläche fragen alle hier, damit sie sich nie widersprechen. */
export function lage(stand: Pick<Spielstand, 'regalOffen' | 'geholt' | 'durchgang' | 'vorDemChef' | 'ablauf'>): Lage {
  if (stand.ablauf) return stand.ablauf.art;
  if (stand.regalOffen) return 'regal';
  if (stand.geholt) return 'geholt';
  if (stand.durchgang) return 'handgriff';
  return stand.vorDemChef ? 'bereit' : 'frei';
}
