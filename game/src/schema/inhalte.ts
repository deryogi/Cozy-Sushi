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

const steigt = (stufen: { ab: number }[]) => stufen.every((x, i) => i === 0 || x.ab > stufen[i - 1]!.ab);

/** Die Art des Sushis. Sie folgt aus der ersten Zutat, die Sorte (das Rezept) erst aus Belag oder Füllung. */
export const Sushi = z.enum(['nigiri', 'maki']);
export type Sushi = z.infer<typeof Sushi>;

/** Sichtbar ist die Linie von/bis, gemessen wird nur zwischen messVon und messBis. */
const Linie = z.strictObject({ von: Ort, bis: Ort, messVon: Ort, messBis: Ort });
export type Linie = z.infer<typeof Linie>;

/**
 * Ein Block wird zu `holen` gleich breiten Scheiben, also mit `holen` − 1 Schnitten. Die Linie bleibt stehen, der
 * Rest des Blocks rückt nach jedem Schnitt um eine Scheibe nach rechts: Seine rechte Kante bleibt, wo sie ist.
 */
const Schneiden = z.strictObject({
  linie: Linie,
  /** Der ganze Block: Mitte und Breite. `modell` ist eine einzelne Scheibe darin, sie liegen dicht an dicht. */
  block: z.strictObject({ modell: Kennung, ort: Ort, breite: Mass }),
  /** Die abgeschnittenen Scheiben: Mitte des Fächers, Abstand von Scheibe zu Scheibe, `modell` ist eine davon. */
  faecher: z.strictObject({ modell: Kennung, ort: Ort, abstand: Ort }),
});

/** Eine Zutat im Lager. Mengen zählen in Portionen oder Scheiben. */
export const Zutat = z
  .strictObject({
    id: Kennung,
    art: z.enum(['reis', 'fisch', 'gemuese', 'blatt']),
    /** So viel bringt einmal Holen. */
    holen: z.int().positive(),
    /** So viel passt höchstens in die Schüssel. */
    fasst: z.int().positive(),
    /** So liegt sie im offenen Regal, `ort` ist die Mitte ihres Bretts. */
    regal: z.strictObject({ modell: Kennung, ort: Ort }),
    /** Worauf sie vor dem Chef liegt (Holzzuber, Schneidebrett), bis sie eingeräumt ist. Fertiges liegt auf `ort`. */
    unterlage: z.strictObject({ modell: Kennung, ort: Ort }),
    /** Was fertig aus dem Lager kommt, nennt hier sein Aussehen. Alles andere nennt stattdessen `schneiden`. */
    modell: Kennung.optional(),
    schneiden: Schneiden.optional(),
    /** Der Finger greift das Fertige bis zur Hälfte davon neben der Mitte. */
    durchmesser: Mass,
    /** Aussehen des Inhalts einer Schüssel: `modell` gilt ab so viel. Beginnt bei 1 und steigt. */
    fuellstaende: z
      .array(z.strictObject({ ab: z.int(), modell: Kennung }))
      .refine((stufen) => stufen[0]?.ab === 1 && steigt(stufen), 'ab muss bei 1 beginnen und steigen'),
  })
  .superRefine(({ holen, fasst, modell, schneiden, fuellstaende }, ctx) => {
    const melde = (path: string[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    if (holen > fasst) melde(['holen'], 'passt nicht einmal in eine leere Schüssel');
    if ((modell === undefined) === (schneiden === undefined)) melde(['modell'], 'nötig ist genau eines von modell und schneiden');
    if ((fuellstaende.at(-1)?.ab ?? 0) > fasst) melde(['fuellstaende'], 'so voll wird die Schüssel nie');
    if (!schneiden) return;
    if (holen < 2) melde(['holen'], 'aus einem Schnitt werden mindestens 2 Scheiben');
    const { linie, block } = schneiden;
    const schnitt = block.ort[0] + block.breite / 2 - block.breite / holen;
    if (Object.values(linie).some(([x]) => Math.abs(x - schnitt) > 1e-6)) {
      melde(['schneiden', 'linie'], `die Linie muss bei x = ${schnitt} liegen, eine Scheibe neben der rechten Kante des Blocks`);
    }
  });
export type Zutat = z.infer<typeof Zutat>;

/** `content/zutaten.json`: Was hier steht, liegt im Lager und lässt sich holen. */
export const Zutaten = z.strictObject({
  zutaten: z
    .array(Zutat)
    .min(1)
    .refine((liste) => new Set(liste.map(({ id }) => id)).size === liste.length, 'jede Zutat nur einmal'),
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
  stufen[0]?.ab === 0 && steigt(stufen);

/** Eine Teilaufgabe beim Sushi-Machen. `geste` bestimmt die Regel, die übrigen Felder ihre Maße. */
export const Handgriff = z.discriminatedUnion('geste', [
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('ablegen'),
    /** Wie `modell` in `aufbau` */
    gegenstand: Kennung,
    /** Wo der Gegenstand vorher liegt: an einem Ort oder in der Schüssel mit dieser Zutat. Wie viel davon, steht in `zutaten`. */
    start: z.union([Ort, z.strictObject({ zutat: Kennung })]),
    ziel: Ort,
    /** Welche Zeile aus `versatz` in den Balancing-Daten sagt, wie weit daneben der Gegenstand liegen bleibt. */
    versatz: z.enum(['auflegen', 'anrichten']),
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('linie'),
    grenzwert: z.enum(['schnitt', 'legen']),
    linien: z.array(Linie).min(1),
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
    sushi: Sushi,
    /**
     * Was ein Durchgang verbraucht. Die erste Zutat beginnt ihn: Der Spieler zieht sie vor sich hin.
     * Jede weitere nimmt genau ein Handgriff aus ihrer Schüssel (`start`).
     */
    zutaten: z.array(z.strictObject({ zutat: Kennung, menge: z.int().positive() })).min(1),
    /** Was ein Durchgang ergibt. `modell` ist ein einzelnes fertiges Stück, `breite` seine Breite auf der Ablage und beim Gast. */
    ergibt: z.strictObject({ stuecke: z.int().positive(), modell: Kennung, breite: Mass }),
    /** Werkstücke, die mehr sind als ein Modell. Teile von unten nach oben, der Ort gilt für die Mitte des untersten. */
    werkstuecke: z.record(Kennung, z.array(Teil).min(1)).default({}),
    /** Der letzte Handgriff ist immer `ablegen`: Er bringt das Fertige auf den Teller. */
    handgriffe: z.array(Handgriff).min(1),
  })
  .superRefine(({ zutaten, handgriffe, werkstuecke }, ctx) => {
    const melde = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    const nummerVon = (id: string) => handgriffe.findIndex((h) => h.id === id);
    const legtAb = (id: string) => handgriffe[nummerVon(id)]?.geste === 'ablegen';
    const liegtBei = (handgriff: Handgriff) => [
      ...handgriff.aufbau.map((teil) => teil.modell),
      ...(handgriff.geste === 'ablegen' ? [handgriff.gegenstand] : []),
    ];

    const genommen = handgriffe.flatMap((h) => (h.geste === 'ablegen' && 'zutat' in h.start ? [h.start.zutat] : []));
    zutaten.forEach(({ zutat }, nummer) => {
      if (zutaten.findIndex((eintrag) => eintrag.zutat === zutat) !== nummer) melde(['zutaten', nummer], `"${zutat}" gibt es doppelt`);
      const noetig = nummer === 0 ? 0 : 1;
      if (genommen.filter((id) => id === zutat).length !== noetig) {
        melde(['zutaten', nummer], noetig ? `"${zutat}" muss genau ein Handgriff nehmen` : `"${zutat}" liegt schon da, kein Handgriff nimmt es`);
      }
    });
    for (const id of genommen) {
      if (!zutaten.some(({ zutat }) => zutat === id)) melde(['zutaten'], `"${id}" wird genommen, steht aber nicht hier`);
    }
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

/** Fängt Rundungsfehler ab: 0.6 / 0.2 ergibt im Rechner nicht genau 3. */
function istVielfaches(ganzes: number, teil: number): boolean {
  const anzahl = Math.round(ganzes / teil);
  return anzahl >= 1 && Math.abs(ganzes / teil - anzahl) < 1e-6;
}

/** `content/balancing/balancing.json`: alle Stellschrauben des Spielgefühls. Längen in %B, Zeiten in Sekunden. */
export const Balancing = z.strictObject({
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
    /** So weit neben der Mitte ihres Platzes greift der Finger eine Zutat aus der Zutatenreihe. */
    reiheGreifradius: Mass,
    /** So weit neben `mitte` des ersten Handgriffs darf die erste Zutat beim Loslassen höchstens sein. */
    beginnenZielradius: Mass,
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
  /** Spielzeit. Bis auf `blueten` heißt die Dauer jedes Ablaufs wie seine `art` im Spielstand. */
  ablauf: z.strictObject({
    uebergang: Mass,
    hilfeNach: Mass,
    /** Vom Aufsetzen auf dem Teller bis zur ersten Blüte und von Blüte zu Blüte. */
    bluetenAbstand: Mass,
    /** Nach der letzten Blüte, bis Ablage und Lagertür hereingleiten. */
    bluetenStehen: Mass,
    ablageHerein: Mass,
    tellerHinaus: Mass,
    regalAuf: Mass,
    regalZu: Mass,
    /** Nach einem Schnitt */
    nachruecken: Mass,
    /** Nach dem letzten Schnitt */
    faechern: Mass,
    eingeraeumt: Mass,
  }),
  /** Dauer kurzer Bewegungen in Bildzeit. Nur `ansicht` liest sie, keine Regel hängt daran. */
  bewegung: z.strictObject({
    /** Zum Finger hinauf, bei fertigem Sushi auch das Schrumpfen */
    aufnehmen: Mass,
    /** Was aus einer Schüssel kommt, wächst dabei auf seine volle Größe. */
    wachsen: Mass,
    /** Bei Sauber genau ins Ziel */
    einrasten: Mass,
    /** Sonst ins Ziel, auf die Ablage und zurück an den alten Ort, wenn nichts abgelegt wurde */
    absinken: Mass,
    federn: Mass,
    stufenwechsel: Mass,
    glanzstreifen: Mass,
    wackeln: Mass,
  }),
  /** Der Anrichte-Teller. `ort` ist zugleich das Ziel des letzten Handgriffs, der Teller bleibt danach liegen. */
  teller: z.strictObject({ modell: Kennung, durchmesser: Mass, ort: Ort }),
  /** Die Schüsseln links. Platz n hier ist Platz n in `zutatenreihe` im Spielstand, neue kommen ans Ende. */
  zutatenreihe: z.strictObject({
    breite: Mass,
    plaetze: z.array(z.strictObject({ modell: Kennung, ort: Ort })).min(1),
  }),
  /** Der Finger trifft Tür, Regal und Brett im Rechteck um ihre Mitte. Was auf den Brettern liegt, sagt `zutaten.json`. */
  lager: z.strictObject({
    tuer: z.strictObject({ modell: Kennung, ort: Ort, breite: Mass, hoehe: Mass }),
    regal: z.strictObject({ modell: Kennung, ort: Ort, breite: Mass, hoehe: Mass }),
    brett: z.strictObject({ breite: Mass, hoehe: Mass }),
  }),
  /** Das Brettchen rechts für fertiges Sushi. */
  ablage: z.strictObject({
    modell: Kennung,
    ort: Ort,
    breite: Mass,
    hoehe: Mass,
    /** So weit neben `ort` darf die Mitte des Gezogenen beim Loslassen höchstens sein. */
    fangbereich: Mass,
    /** Je Art Sushi ein Platz mit der Mitte jedes Stücks, in der Reihenfolge des Hinlegens. So viele Stücke passen hin. */
    plaetze: z
      .array(z.strictObject({ sushi: Sushi, stuecke: z.array(Ort).min(1) }))
      .min(1)
      .refine((liste) => new Set(liste.map(({ sushi }) => sushi)).size === liste.length, 'ein Platz je Art Sushi'),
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
});
export type Balancing = z.infer<typeof Balancing>;

/** `content/texte/de.json`: jeder Text, den der Spieler liest. Schlüssel wie `rezept.lachs-nigiri`. */
export const Texte = z.record(z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/), z.string().min(1));
export type Texte = z.infer<typeof Texte>;

/** Alles, was die Spielregeln an Daten brauchen. */
export type Inhalte = { rezepte: Rezept[]; zutaten: Zutaten; balancing: Balancing };
