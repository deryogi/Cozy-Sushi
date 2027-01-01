import { z } from 'zod';
import { Kennung } from './grafik.ts';
import { Bestellung, Note, Ort, Sushi } from './inhalte.ts';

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
   * `bedeckt` nennt Kästchen mit ihrer Nummer aus `kaestchen`. `wegAussen` ist der Fingerweg mehr als `ausstreichenRand`
   * neben dem Feld. Gemessen wird bei jedem Griff erst, wenn der Finger das Feld erreicht hat.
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

/** Fertiges Sushi vor dem Spieler, an den `orte` aus `fertig` im Rezept. Aus `handgriffe` liest die Ansicht Fassung und Versatz. */
const VorDemChef = z.strictObject({
  rezept: Kennung,
  /** So viele Stücke liegen noch da. Mit dem letzten wird das ganze Feld null. */
  stuecke: z.int().positive(),
  handgriffe: z.array(FertigerHandgriff).min(1),
  qualitaet: z.int().min(0),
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
 * den Balancing-Daten. Der Finger zählt solange nur bei den Gästen (`griffAmTresen`).
 */
const GEHOERT_ZU = {
  /** Alles gleitet an seinen Ort für den nächsten Handgriff. */
  uebergang: ['durchgang'],
  /** Zwischen zwei Schnitten eines Handgriffs: Die Teile legen sich für den nächsten zurecht. */
  umlegen: ['durchgang'],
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

/** Ein fertiges Stück Sushi. Es trägt die Qualität seines Durchgangs. */
const Stueck = z.strictObject({ rezept: Kennung, qualitaet: z.int().min(0) });

/** Ein Stück, das der Spieler einem Gast gegeben hat. Es bleibt bis zum Zahlen stehen, daraus entsteht der Preis. */
const GegebenesStueck = Stueck.extend({
  /** null, wenn er es bestellt hat. Falsches nennt hier den Anteil in Prozent, den er dafür zahlt, gewählt beim Loslassen. */
  anteil: z.int().min(1).max(100).nullable(),
  /** So lange gleitet es noch zu ihm. 0 heißt: Es ist angekommen. */
  ankunftIn: Sekunden,
  gegessen: z.boolean(),
});

/** Das Modell des Gasts, damit nach dem Laden derselbe dasitzt. */
const gast = Kennung;

/** Der Teller an diesem Platz, null wenn keiner dasteht. Hingestellt wird immer ein frischer, mit dem Abkassieren ist er benutzt. */
const teller = z.enum(['frisch', 'benutzt']).nullable();
/** Ein neuer Gast kommt erst, wenn der benutzte Teller des vorigen abgeräumt ist. */
const nieBenutzt = z.literal('frisch').nullable();

const Sitzt = z
  .strictObject({
    zustand: z.literal('sitzt'),
    gast,
    /** Ohne Teller bestellt er schon, nimmt aber noch nichts an. */
    teller: nieBenutzt,
    /** Ändert sich nie. Was davon noch fehlt, sagt `offeneWuensche`. */
    bestellung: Bestellung,
    /** Alles, was er bekommen hat, in der Reihenfolge des Loslassens. */
    stuecke: z.array(GegebenesStueck),
    /** Das Stück, an dem er gerade isst, mit seiner Nummer in `stuecke`. null, wenn er keines angefangen hat. */
    isst: z.strictObject({ stueck: z.int().min(0), seit: Sekunden }).nullable(),
    /** Solange isst er nicht. Nach dem Freuen isst er das angefangene Stück weiter. */
    pause: z
      .discriminatedUnion('art', [
        /** Alles Bestellte ist da. Die Blüten der Bestellung sagen, wie sehr er sich freut. */
        z.strictObject({ art: z.literal('freut'), blueten: z.int().min(0), seit: Sekunden }),
        /** Nach einem falschen Stück. */
        z.strictObject({ art: z.literal('blockiert'), seit: Sekunden }),
      ])
      .nullable(),
  })
  .superRefine(({ teller, bestellung, stuecke, isst, pause }, ctx) => {
    const melde = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    if (!teller && stuecke.length) melde(['teller'], 'ohne Teller hat er noch nichts bekommen');
    const bestellt = stuecke.filter(({ anteil }) => anteil === null);
    for (const rezept of new Set(bestellt.map((stueck) => stueck.rezept))) {
      const gewuenscht = bestellung.find((wunsch) => wunsch.rezept === rezept)?.stuecke ?? 0;
      if (bestellt.filter((stueck) => stueck.rezept === rezept).length > gewuenscht) {
        melde(['stuecke'], `mehr "${rezept}" als bestellt, das Übrige braucht einen anteil`);
      }
    }
    stuecke.forEach(({ ankunftIn, gegessen }, nummer) => {
      if (gegessen && ankunftIn > 0) melde(['stuecke', nummer], 'gegessen, bevor es angekommen ist');
    });
    if (stuecke.filter(({ anteil, gegessen }) => anteil !== null && !gegessen).length > 1) {
      melde(['stuecke'], 'nach einem falschen Stück nimmt er nichts an, bis er es gegessen hat');
    }
    const angefangen = isst && stuecke[isst.stueck];
    if (isst && (!angefangen || angefangen.gegessen || angefangen.ankunftIn > 0)) {
      melde(['isst', 'stueck'], 'dieses Stück liegt nicht vor ihm');
    }
    if (pause?.art === 'blockiert' && (isst || !stuecke.some(({ anteil, gegessen }) => anteil !== null && gegessen))) {
      melde(['pause'], 'blockiert ist er erst, wenn er etwas Falsches aufgegessen hat, und dann isst er nicht');
    }
    const angekommen = bestellt.filter(({ ankunftIn }) => ankunftIn === 0).length;
    if (pause?.art === 'freut' && angekommen < bestellung.reduce((summe, wunsch) => summe + wunsch.stuecke, 0)) {
      melde(['pause'], 'er freut sich erst, wenn alles Bestellte da ist');
    }
  });

/** Ein Hocker und wer dort ist. Die Dauern stehen unter `gaeste` in den Balancing-Daten. */
const Platz = z.discriminatedUnion('zustand', [
  /**
   * So lange noch, bis der nächste Gast eintritt. Bei 0 wartet er nur noch, bis der Eingang frei und kein benutzter
   * Teller mehr da ist. null heißt: Hier kommt jemand, sobald der Spieler das allererste Stück serviert hat.
   */
  z.strictObject({ zustand: z.literal('leer'), teller, gastIn: Sekunden.nullable() }),
  /** Vom Eingang bis auf den Hocker. */
  z.strictObject({ zustand: z.literal('kommt'), gast, teller: nieBenutzt, seit: Sekunden }),
  Sitzt,
  /** Er hat aufgegessen und wartet auf den Tipp. Beide Beträge stehen fest, in ganzen Pfötchen. */
  z.strictObject({ zustand: z.literal('zahlt'), gast, teller: z.literal('frisch'), preis: z.int().min(0), trinkgeld: z.int().min(0) }),
  /**
   * Seit dem Tipp, das Geld ist schon gutgeschrieben. Der Spieler darf schon abräumen. `aufstehenNach` ist die Dauer des Winkens oder mehr, wenn sonst
   * zwei Gäste zugleich im Eingang stünden. Es steht mit dem Tipp fest.
   */
  z.strictObject({ zustand: z.literal('geht'), gast, teller, seit: Sekunden, aufstehenNach: Sekunden }),
]);
export type Platz = z.infer<typeof Platz>;

/** Vollständiger Zustand des Spiels. Genau dieses Objekt wird gespeichert, es gibt keinen zweiten. */
export const Spielstand = z
  .strictObject({
    version: z.literal(1),
    /**
     * Zustand des Zufallsgenerators. Jede Ziehung ersetzt ihn, anderen Zufall gibt es nicht: Gleicher Stand und gleiche
     * Eingaben ergeben immer dasselbe Spiel.
     */
    zufall: z.int(),
    /** Pfötchen */
    geld: z.int().min(0),
    /** Je Hocker ein Eintrag. Die Länge der Liste sagt, wie viele Hocker es gibt. */
    plaetze: z.array(Platz),
    /** So lange darf niemand eintreten, weil gerade erst jemand durch den Eingang kam oder ging. */
    eingangFreiIn: Sekunden,
    /** So viele Bestellungen sind schon entstanden. Die ersten stehen fest (`ersteBestellungen` in den Balancing-Daten). */
    bisherBestellt: z.int().min(0),
    /** Die zuletzt entstandene, egal an welchem Platz: Die nächste ist eine andere. */
    letzteBestellung: Bestellung.nullable(),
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
    ablage: z.array(Stueck),
    /** Rezepte, die schon einmal fertig wurden. Steuert, wann die Hilfe-Hand sofort erscheint. */
    bekannteRezepte: z.array(Kennung),
    /** Zutaten, die der Spieler schon einmal eingeräumt hat. Steuert ebenfalls die Hilfe-Hand. */
    bekannteZutaten: z.array(Kennung),
    /** Hat der Spieler schon einmal etwas auf die Ablage gelegt? Steuert ebenfalls die Hilfe-Hand. */
    kenntAblage: z.boolean(),
    /** Ebenso: Hat er schon einmal einem Gast etwas gegeben? */
    kenntServieren: z.boolean(),
    /** Ebenso: Hat er schon einmal abkassiert? */
    kenntAbkassieren: z.boolean(),
    /** Ebenso: Hat er schon einmal einem Gast einen Teller hingestellt? */
    kenntHinstellen: z.boolean(),
    /** Ebenso: Hat er schon einmal einen abgeräumt? */
    kenntAbraeumen: z.boolean(),
  })
  .superRefine(({ zutatenreihe, ablauf, bisherBestellt, letzteBestellung, ...stand }, ctx) => {
    if (bisherBestellt > 0 !== (letzteBestellung !== null)) {
      ctx.addIssue({ code: 'custom', path: ['letzteBestellung'], message: `passt nicht zu ${bisherBestellt} Bestellungen` });
    }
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
 * räumt sie ein. `handgriff`: Er macht Sushi. `bereit`: Fertiges liegt da. Sonst läuft etwas ab.
 */
export type Lage = 'frei' | 'regal' | 'geholt' | 'handgriff' | 'bereit' | NonNullable<Spielstand['ablauf']>['art'];

/** Was die Lage bestimmt. */
export type VorDemSpieler = Pick<Spielstand, 'regalOffen' | 'geholt' | 'durchgang' | 'vorDemChef' | 'ablauf'>;

/** In welcher Lage das Spiel ist. Regeln, Ansicht und Oberfläche fragen alle hier, damit sie sich nie widersprechen. */
export function lage(stand: VorDemSpieler): Lage {
  if (stand.ablauf) return stand.ablauf.art;
  if (stand.regalOffen) return 'regal';
  if (stand.geholt) return 'geholt';
  if (stand.durchgang) return 'handgriff';
  return stand.vorDemChef ? 'bereit' : 'frei';
}

/** Ablage und Lagertür stehen da, und in der ganzen Arbeitsfläche darf der Spieler greifen, was er möchte. */
export function zwischenDurchgaengen(stand: VorDemSpieler): boolean {
  return ['frei', 'bereit'].includes(lage(stand));
}
