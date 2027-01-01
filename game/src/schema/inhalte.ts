import { z } from 'zod';
import { Kennung } from './grafik.ts';

/** Position in %B ab der Mitte der Arbeitsfläche: x nach rechts, y nach oben (Design-Dokument 2.1). */
export const Ort = z.tuple([z.number(), z.number()]);
export type Ort = z.infer<typeof Ort>;

/** Maße der Arbeitsfläche in %B (Design-Dokument 2.1). Orte darauf reichen von −50 bis 50 und von −44 bis 44. */
export const ARBEITSFLAECHE = { breite: 100, hoehe: 88 } as const;

/** Der Rand gehört dazu. Ob ein Finger zählt, entscheidet `engine` damit, ob ein Stück Kreis zählt, entscheiden die Regeln damit. */
export function inArbeitsflaeche([x, y]: Ort): boolean {
  return Math.abs(x) <= ARBEITSFLAECHE.breite / 2 && Math.abs(y) <= ARBEITSFLAECHE.hoehe / 2;
}

const Mass = z.number().positive();

/** `content/zutaten.json` */
export const Zutaten = z.strictObject({
  zutaten: z.array(z.strictObject({ id: Kennung, art: z.enum(['reis', 'fisch', 'gemuese', 'blatt']) })).min(1),
});
export type Zutaten = z.infer<typeof Zutaten>;

/** Von hier gleitet etwas herein, das vorher nicht da war. Ohne Angabe vom Bildrand: bei x bis 0 von links, sonst von rechts. */
const von = Ort.optional();

const gemeinsam = {
  id: Kennung,
  /**
   * Was auf der Arbeitsfläche liegt, wenn der Handgriff beginnt. Was der Finger bewegt (`gegenstand`, `stufen`), steht nicht hier.
   * `modell` nennt einen Eintrag aus `werkstuecke` oder, wenn es dort keinen gibt, ein Modell.
   */
  aufbau: z.array(z.strictObject({ modell: Kennung, ort: Ort, von })),
};

/** Auch eine leere Liste ist falsch: Jeder Wert ab 0 braucht eine Stufe. */
const beginntBei0UndSteigt = (stufen: { ab: number }[]) =>
  stufen[0]?.ab === 0 && stufen.every((x, i) => i === 0 || x.ab > stufen[i - 1]!.ab);

/** Eine Teilaufgabe beim Sushi-Machen. `geste` bestimmt die Regel, die übrigen Felder ihre Maße. */
export const Handgriff = z.discriminatedUnion('geste', [
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('ablegen'),
    /** Wie `modell` in `aufbau` */
    gegenstand: Kennung,
    start: Ort,
    ziel: Ort,
    /** Welche Zeile aus `versatz` in den Balancing-Daten sagt, wie weit daneben der Gegenstand liegen bleibt. */
    versatz: z.enum(['auflegen', 'anrichten']),
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('linie'),
    grenzwert: z.enum(['schnitt', 'legen']),
    /** Sichtbare Linie von/bis, gemessen wird nur zwischen messVon und messBis. */
    linien: z.array(z.strictObject({ von: Ort, bis: Ort, messVon: Ort, messBis: Ort })).min(1),
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('kreisen'),
    mitte: Ort,
    breite: Mass,
    hoehe: Mass,
    runden: z.int().positive(),
    /** Aussehen des Werkstücks in der Mitte: `modell` gilt ab so viel gekreisten Grad. Beginnt bei 0 und steigt. */
    stufen: z
      .array(z.strictObject({ ab: z.number().min(0), modell: Kennung }))
      .refine(beginntBei0UndSteigt, 'ab muss bei 0 beginnen und steigen'),
    /** So heißt das Werkstück, sobald der Handgriff fertig ist: derselbe Name wie im `aufbau` oder `gegenstand` des nächsten Handgriffs. */
    wird: Kennung,
    von,
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('tippen'),
    markierungen: z.array(Ort).min(1),
    /** Ein früherer Handgriff `ablegen`, dessen Versatz mit jedem gezählten Tipp kleiner wird (`versatz.jeTipp`). */
    rueckt: Kennung.optional(),
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('ausstreichen'),
    /** Linke untere und rechte obere Ecke des Felds */
    feldVon: Ort,
    feldBis: Ort,
    spalten: z.int().positive(),
    zeilen: z.int().positive(),
    /** So viele Kästchen müssen bedeckt sein. */
    noetig: z.int().positive(),
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('rollen'),
    weg: Mass,
    /** So oft knistert das Noriblatt, gleichmäßig über den Weg verteilt. Zählt nicht für die Note. */
    abschnitte: z.int().positive(),
  }),
]);
export type Handgriff = z.infer<typeof Handgriff>;

/** Ein Modell in einem Werkstück. Beide Zusätze nennen die `id` eines Handgriffs aus demselben Rezept. */
const Teil = z.strictObject({
  modell: Kennung,
  /** Das Modell gibt es je Note dieses Handgriffs einmal: `<modell>-sauber`, `<modell>-ordentlich`, `<modell>-eigenwillig`. */
  fassungNach: Kennung.optional(),
  /** Das Teil liegt so weit neben der Mitte, wie `versatz` dieses Handgriffs im Spielstand sagt. */
  versatzNach: Kennung.optional(),
});

/** `content/rezepte/<id>.json` */
export const Rezept = z
  .strictObject({
    id: Kennung,
    zutaten: z.array(Kennung).min(1),
    /** Was ein Durchgang ergibt. `modell` ist ein einzelnes fertiges Stück, `breite` seine Breite auf der Ablage und beim Gast. */
    ergibt: z.strictObject({ stuecke: z.int().positive(), modell: Kennung, breite: Mass }),
    /** Werkstücke, die mehr sind als ein Modell. Teile von unten nach oben, der Ort gilt für die Mitte des untersten. */
    werkstuecke: z.record(Kennung, z.array(Teil).min(1)).default({}),
    /** Der letzte Handgriff ist immer `ablegen`: Er bringt das Fertige auf den Teller. */
    handgriffe: z.array(Handgriff).min(1),
  })
  .superRefine(({ handgriffe, werkstuecke }, ctx) => {
    const melde = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    const nummerVon = (id: string) => handgriffe.findIndex((h) => h.id === id);
    const legtAb = (id: string) => handgriffe[nummerVon(id)]?.geste === 'ablegen';
    const liegtBei = (handgriff: Handgriff) => [
      ...handgriff.aufbau.map((teil) => teil.modell),
      ...(handgriff.geste === 'ablegen' ? [handgriff.gegenstand] : []),
    ];

    if (handgriffe.at(-1)!.geste !== 'ablegen') melde(['handgriffe'], 'der letzte Handgriff muss ablegen sein');
    for (const [name, teile] of Object.entries(werkstuecke)) {
      teile.forEach(({ fassungNach, versatzNach }, i) => {
        if (fassungNach && nummerVon(fassungNach) < 0) {
          melde(['werkstuecke', name, i, 'fassungNach'], `Handgriff "${fassungNach}" fehlt`);
        }
        if (versatzNach && !legtAb(versatzNach)) {
          melde(['werkstuecke', name, i, 'versatzNach'], `"${versatzNach}" ist kein Handgriff ablegen`);
        }
      });
    }
    handgriffe.forEach((handgriff, nummer) => {
      if (nummerVon(handgriff.id) !== nummer) melde(['handgriffe', nummer, 'id'], `"${handgriff.id}" gibt es doppelt`);
      if (handgriff.geste === 'kreisen' && (handgriff.stufen.at(-1)?.ab ?? 0) >= handgriff.runden * 360) {
        melde(['handgriffe', nummer, 'stufen'], 'die letzte Stufe beginnt erst, wenn der Handgriff schon fertig ist');
      }
      const danach = handgriffe[nummer + 1];
      if (handgriff.geste === 'kreisen' && danach && !liegtBei(danach).includes(handgriff.wird)) {
        melde(['handgriffe', nummer, 'wird'], `"${handgriff.wird}" kommt im nächsten Handgriff "${danach.id}" nicht vor`);
      }
      if (handgriff.geste === 'tippen' && handgriff.rueckt) {
        if (!legtAb(handgriff.rueckt) || nummerVon(handgriff.rueckt) >= nummer) {
          melde(['handgriffe', nummer, 'rueckt'], `"${handgriff.rueckt}" ist kein früherer Handgriff ablegen`);
        }
      }
      // Note und Versatz eines Handgriffs stehen erst fest, wenn er fertig ist.
      for (const name of liegtBei(handgriff)) {
        const zuFrueh = werkstuecke[name]?.some(
          ({ fassungNach, versatzNach }) => Math.max(...[fassungNach, versatzNach].map((id) => (id ? nummerVon(id) : -1))) >= nummer,
        );
        if (zuFrueh) melde(['handgriffe', nummer], `Werkstück "${name}" hängt an einem Handgriff, der noch nicht fertig ist`);
      }
    });
  });
export type Rezept = z.infer<typeof Rezept>;

export const Note = z.enum(['sauber', 'ordentlich', 'eigenwillig']);
export type Note = z.infer<typeof Note>;

const Notenwert = z.strictObject({ punkte: z.number().min(0).max(100), vibrationMs: z.number().min(0) });

/** Bis einschließlich `sauber` gilt Sauber, bis einschließlich `ordentlich` Ordentlich, darüber Eigenwillig. */
const Grenzwert = z
  .strictObject({ sauber: z.number().positive(), ordentlich: z.number().positive() })
  .refine((g) => g.sauber < g.ordentlich, 'sauber muss kleiner sein als ordentlich');

/** Sichtbarer Versatz nach dem Ablegen in %B. Bei Sauber ist er immer 0. */
const Versatz = z
  .strictObject({ ordentlich: z.number().min(0), eigenwillig: z.number().min(0) })
  .refine((v) => v.ordentlich <= v.eigenwillig, 'ordentlich darf nicht größer sein als eigenwillig');

const jedesRezeptEinmal = (liste: { rezept: string }[]) => new Set(liste.map((x) => x.rezept)).size === liste.length;

/** Fängt Rundungsfehler ab: 0.6 / 0.2 ergibt im Rechner nicht genau 3. */
function istVielfaches(ganzes: number, teil: number): boolean {
  const anzahl = Math.round(ganzes / teil);
  return anzahl >= 1 && Math.abs(ganzes / teil - anzahl) < 1e-6;
}

/** `content/balancing/balancing.json`: alle Stellschrauben des Spielgefühls. Längen in %B, Zeiten in Sekunden. */
export const Balancing = z
  .strictObject({
    noten: z.strictObject({ sauber: Notenwert, ordentlich: Notenwert, eigenwillig: Notenwert }),
    grenzwerte: z.strictObject({
      ablegen: Grenzwert,
      schnitt: Grenzwert,
      legen: Grenzwert,
      tippen: Grenzwert,
      kreisen: Grenzwert,
      /** Anteil des Fingerwegs außerhalb des Felds in Prozent */
      ausstreichen: Grenzwert,
      /** Eine Schräge in Grad über den ganzen Rollweg: Ihr Tangens ist der Betrag der summierten seitlichen Bewegung geteilt durch `weg`. */
      rollen: Grenzwert,
    }),
    gesten: z.strictObject({
      ablegenGreifradius: Mass,
      ablegenSchwebehoehe: Mass,
      ablegenZielradius: Mass,
      /** Liegt der Finger beim Loslassen näher als so viel an seinem Aufsetzpunkt, ist nichts geschehen. Gilt auch beim Ablegen auf die Ablage. */
      ablegenMindestweg: Mass,
      linieGreifabstand: Mass,
      /** Größere Abstände zur Führung zählen als dieser Wert. */
      kreisenHoechstabstand: Mass,
      /** Näher an der Mitte zählt der Fingerweg weder als Fortschritt noch für die Note. */
      kreisenToteZone: Mass,
      tippenRadius: Mass,
      ausstreichenFingerradius: Mass,
      ausstreichenRand: Mass,
      servierenWeg: Mass,
    }),
    /** Wie weit ein Gegenstand sichtbar daneben liegen bleibt. Die Note richtet sich nach dem gemessenen Abstand. */
    versatz: z.strictObject({
      auflegen: Versatz,
      anrichten: Versatz,
      /** Um diesen Anteil des ursprünglichen Versatzes rückt ein Teil mit jedem gezählten Tipp zur Mitte. Ein Tipp allein genügt nie. */
      jeTipp: z.number().min(0).lt(1),
    }),
    /** Spielzeit. Was davon Eingaben sperrt, steht beim Feld `ablauf` im Spielstand. */
    ablauf: z.strictObject({
      uebergang: Mass,
      hilfeNach: Mass,
      /** Vom Aufsetzen auf dem Teller bis zur ersten Blüte und von Blüte zu Blüte. */
      bluetenAbstand: Mass,
      /** Nach der letzten Blüte, bis der Teller an seinen Ruheplatz gleitet. */
      bluetenStehen: Mass,
      tellerGleitet: Mass,
      /** Der leere Teller gleitet hinaus. Erst danach sind die Knöpfe da. */
      tellerHinaus: Mass,
    }),
    /** Dauer kurzer Bewegungen in Bildzeit. Nur `ansicht` liest sie, keine Regel hängt daran. */
    bewegung: z.strictObject({
      /** Zum Finger hinauf, bei fertigem Sushi auch das Schrumpfen */
      aufnehmen: Mass,
      /** Bei Sauber genau ins Ziel */
      einrasten: Mass,
      /** Sonst ins Ziel, auf die Ablage und zurück an den alten Ort, wenn nichts abgelegt wurde */
      absinken: Mass,
      federn: Mass,
      stufenwechsel: Mass,
      glanzstreifen: Mass,
      wackeln: Mass,
    }),
    /** Die Stelle direkt vor dem Spieler, wenn kein Durchgang läuft: entweder der Teller mit Fertigem oder die Knöpfe. */
    vorDemChef: z.strictObject({
      teller: z.strictObject({ modell: Kennung, durchmesser: Mass, ruheplatz: Ort }),
      knopf: z.strictObject({ breite: Mass, hoehe: Mass }),
      /** Je Sorte, die der Spieler machen kann, ein Knopf mit seiner Mitte. Was hier fehlt, lässt sich nicht beginnen. */
      knoepfe: z.array(z.strictObject({ rezept: Kennung, ort: Ort })).min(1).refine(jedesRezeptEinmal, 'ein Knopf je Rezept'),
    }),
    /** Das Brettchen rechts für fertiges Sushi. */
    ablage: z.strictObject({
      modell: Kennung,
      ort: Ort,
      breite: Mass,
      hoehe: Mass,
      /** So weit neben `ort` darf die Mitte des Gezogenen beim Loslassen höchstens sein. */
      fangbereich: Mass,
      /** Je Sorte ein Platz mit der Mitte jedes Stücks, in der Reihenfolge des Hinlegens. So viele Stücke passen hin. */
      plaetze: z
        .array(z.strictObject({ rezept: Kennung, stuecke: z.array(Ort).min(1) }))
        .min(1)
        .refine(jedesRezeptEinmal, 'ein Platz je Rezept'),
    }),
    gaeste: z
      .strictObject({
        /** Die Hocker zu Beginn eines neuen Spiels, von links nach rechts. `karte` ist die Mitte der Bestellkarte. */
        hocker: z.array(z.strictObject({ karte: Ort })).min(1),
        /** Modelle, die als Gast kommen können. */
        arten: z.array(Kennung).min(1),
        /** Vom ersten Bild, bis der erste Gast im Eingang steht. */
        ersterGastNach: Mass,
        /** So viel Zeit liegt mindestens zwischen zwei Gästen im Eingang. */
        eingangAbstand: Mass,
        /** Vom `eingang` der Szene bis zum `absprung` des Platzes, zu jedem Hocker gleich lang. */
        hereinkommen: Mass,
        /** Vom `absprung` bis auf den Sitz. Folgt direkt auf `hereinkommen` und zählt dort nicht mit. */
        hinsetzen: Mass,
        /** Ein Schritt beim Hoppeln. */
        schritt: Mass,
        ersterNachbarNach: Mass,
        neuerGastNach: Mass,
        reaktion: Mass,
        essen: Mass,
        gehen: Mass,
      })
      .refine((g) => istVielfaches(g.hereinkommen, g.schritt), {
        path: ['schritt'],
        message: 'hereinkommen muss aus ganzen Schritten bestehen, sonst endet der Weg mitten im Sprung',
      }),
    /** Aufsteigend nach `ab`. Die erste Stufe beginnt bei 0, damit jeder Teller eine Stufe hat. */
    qualitaetsstufen: z
      .array(z.strictObject({ id: Kennung, ab: z.number().min(0), blueten: z.int().positive() }))
      .refine(beginntBei0UndSteigt, 'ab muss bei 0 beginnen und steigen'),
  })
  .superRefine(({ vorDemChef, ablage }, ctx) => {
    vorDemChef.knoepfe.forEach(({ rezept }, nummer) => {
      if (!ablage.plaetze.some((platz) => platz.rezept === rezept)) {
        ctx.addIssue({ code: 'custom', path: ['vorDemChef', 'knoepfe', nummer], message: `"${rezept}" hat keinen Platz auf der Ablage` });
      }
    });
  });
export type Balancing = z.infer<typeof Balancing>;

/** `content/texte/de.json`: jeder Text, den der Spieler liest. Schlüssel wie `rezept.lachs-nigiri`. */
export const Texte = z.record(z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/), z.string().min(1));
export type Texte = z.infer<typeof Texte>;

/** Alles, was die Spielregeln an Daten brauchen. */
export type Inhalte = { rezepte: Rezept[]; zutaten: Zutaten; balancing: Balancing };
