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

/** Was ein Gast möchte, in der Reihenfolge der Zeilen in seiner Sprechblase. */
export const Bestellung = z
  .array(z.strictObject({ rezept: Kennung, stuecke: z.int().positive() }))
  .min(1)
  .refine((wuensche) => new Set(wuensche.map(({ rezept }) => rezept)).size === wuensche.length, 'jede Sorte nur einmal');
export type Bestellung = z.infer<typeof Bestellung>;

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

/**
 * Von hier gleitet etwas herein, das vorher nicht da war, und dorthin geht es wieder, wenn der nächste Handgriff es nicht
 * mehr nennt. Ohne Angabe kommt es vom Bildrand, bei x bis 0 von links, sonst von rechts, und verschwindet an Ort und
 * Stelle: Es ist im nächsten Werkstück aufgegangen.
 */
const von = Ort.optional();

const gemeinsam = {
  id: Kennung,
  /**
   * Was auf der Arbeitsfläche liegt, wenn der Handgriff beginnt. Was der Finger bewegt (`gegenstand`, `stufen`), steht nicht hier.
   * `modell` nennt einen Eintrag aus `werkstuecke` oder, wenn es dort keinen gibt, ein Modell.
   */
  aufbau: z.array(z.strictObject({ modell: Kennung, ort: Ort, von })),
  /** Die Zutatenreihe ist bei diesem Handgriff links hinausgeglitten, weil er den ganzen Platz braucht. */
  reiheWeg: z.literal(true).optional(),
};

/** Auch eine leere Liste ist falsch: Jeder Wert ab 0 braucht eine Stufe. */
const beginntBei0UndSteigt = (stufen: { ab: number }[]) =>
  stufen[0]?.ab === 0 && steigt(stufen);

/** Der Platz der Zutatenreihe mit dieser Zutat. Wie viel davon genommen wird, steht in `zutaten` des Rezepts. */
const AusDerReihe = z.strictObject({ zutat: Kennung });

/** So heißt das Werkstück, sobald der Handgriff fertig ist. Unter demselben Namen liegt es beim nächsten Handgriff da. */
const wird = Kennung;

/** Eine Teilaufgabe beim Sushi-Machen. `geste` bestimmt die Regel, die übrigen Felder ihre Maße. */
export const Handgriff = z.discriminatedUnion('geste', [
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('ablegen'),
    /** Wie `modell` in `aufbau` */
    gegenstand: Kennung,
    /** Wo der Gegenstand vorher liegt: an einem Ort oder in der Zutatenreihe. */
    start: z.union([Ort, AusDerReihe]),
    ziel: Ort,
  }),
  z.strictObject({
    ...gemeinsam,
    geste: z.literal('linie'),
    /**
     * Die Schnitte nacheinander. Jeder halbiert alles, was daliegt: erst 1 Teil, dann 2, dann 4. `orte` sind die Mitten
     * der Teile, durch jede geht die Linie. Aus Teil n wird links der Linie Teil 2n des nächsten Schnitts und rechts
     * Teil 2n + 1, gezählt ab 0, bei einer waagerechten Linie davor und dahinter. `modell` wie in `aufbau`. Was der
     * letzte Schnitt ergibt, legt der nächste Handgriff ab. Ist es der letzte Handgriff, sind es die fertigen Stücke, in
     * derselben Zählung wie `fertig.orte`.
     */
    schnitte: z.array(z.strictObject({ linie: Linie, modell: Kennung, orte: z.array(Ort) })).min(1),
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
    wird,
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
    /** Der Spieler greift diese Zutat in ihrer Schüssel und streicht sie im selben Zug aufs Feld. Nach jedem Absetzen neu. */
    start: AusDerReihe,
    /** So sitzt sie direkt unter dem Finger. `breite` ist die auf dem Bildschirm. */
    klumpen: z.strictObject({ modell: Kennung, breite: Mass }),
    /** Das volle Feld. Beim Verteilen ist davon zu sehen, was bedeckt ist. */
    wird,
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
    /** So weit schiebt der Finger insgesamt nach oben, und so weit wandert die Rolle dabei. */
    weg: Mass,
    /** Mitte der Rolle am Anfang: die vordere Kante dessen, was flach daliegt. */
    kante: Ort,
    /** Was sich aufrollt, in voller Größe. Nach dem letzten Stück Weg wird es zu `wird`. */
    rolle: Kennung,
    wird,
    /** So oft knistert das Noriblatt, gleichmäßig über den Weg verteilt. Zählt nicht für die Note. */
    abschnitte: z.int().positive(),
  }),
]);
export type Handgriff = z.infer<typeof Handgriff>;

/** Welche Zutat der Spieler bei diesem Handgriff aus der Zutatenreihe nimmt, null wenn keine. */
export function nimmtZutat(handgriff: Handgriff): string | null {
  return 'start' in handgriff && 'zutat' in handgriff.start ? handgriff.start.zutat : null;
}

/**
 * Die Mitten der Kästchen beim Ausstreichen. Ihre Stelle in der Liste ist die Nummer in `bedeckt` im Spielstand:
 * Zeile für Zeile von links nach rechts, die vorderste zuerst.
 */
export function kaestchen(
  { feldVon, feldBis, spalten, zeilen }: Pick<Extract<Handgriff, { geste: 'ausstreichen' }>, 'feldVon' | 'feldBis' | 'spalten' | 'zeilen'>,
): Ort[] {
  const mitte = (achse: 0 | 1, nummer: number, anzahl: number) =>
    feldVon[achse] + ((feldBis[achse] - feldVon[achse]) * (nummer + 0.5)) / anzahl;
  return Array.from({ length: spalten * zeilen }, (_, nummer) => [
    mitte(0, nummer % spalten, spalten),
    mitte(1, Math.floor(nummer / spalten), zeilen),
  ]);
}

/** Liegt der Ort auf der Messstrecke, bis auf Rundungsfehler? */
function aufDerMessstrecke([x, y]: Ort, { messVon: [ax, ay], messBis: [bx, by] }: Linie): boolean {
  const umweg = Math.hypot(x - ax, y - ay) + Math.hypot(bx - x, by - y) - Math.hypot(bx - ax, by - ay);
  return umweg < 1e-6;
}

/** Ein Modell in einem Werkstück. Beide Zusätze nennen die `id` eines Handgriffs aus demselben Rezept. */
const Teil = z.strictObject({
  modell: Kennung,
  /** Das Modell gibt es je Note dieses Handgriffs einmal: `<modell>-sauber`, `<modell>-ordentlich`, `<modell>-eigenwillig`. */
  fassungNach: Kennung.optional(),
  /** Das Teil liegt so weit neben der Mitte, wie `versatz` dieses Handgriffs im Spielstand sagt. */
  versatzNach: Kennung.optional(),
  /** Das Teil ist abgeschnitten und liegt so weit neben der Mitte, auf gleicher Höhe wie die anderen. */
  neben: Ort.optional(),
});

/** `content/rezepte/<id>.json` */
export const Rezept = z
  .strictObject({
    id: Kennung,
    sushi: Sushi,
    /**
     * Was ein Durchgang verbraucht, in der Reihenfolge des Nehmens. Die erste Zutat beginnt ihn, die letzte ist Belag oder
     * Füllung und bestimmt die Sorte. Jede nimmt genau ein Handgriff (`start`). Nur die erste nimmt keiner, wenn der
     * erste Handgriff `kreisen` ist: Dann zieht der Spieler sie vorher an dessen Mitte.
     */
    zutaten: z.array(z.strictObject({ zutat: Kennung, menge: z.int().positive() })).min(1),
    /** Was ein Durchgang ergibt. */
    ergibt: z.strictObject({
      stuecke: z.int().positive(),
      /** Ein einzelnes fertiges Stück und seine Breite auf der Ablage und beim Gast */
      modell: Kennung,
      breite: Mass,
      /** Flaches Modell für die Sprechblase */
      bild: Kennung,
      /** Was ein Gast für ein Stück mit Qualität 100 zahlt, in Pfötchen */
      grundpreis: z.int().positive(),
    }),
    /**
     * Werkstücke, die mehr sind als ein Modell. Teile von unten nach oben, der Ort gilt für die Mitte des untersten.
     * Mit `neben` liegen sie nebeneinander, dann gilt er für die Mitte der Gruppe.
     */
    werkstuecke: z.record(Kennung, z.array(Teil).min(1)).default({}),
    /** Mit dem letzten ist das Sushi fertig und sofort greifbar. */
    handgriffe: z.array(Handgriff).min(1),
    /** Das Fertige vor dem Chef. Es bleibt liegen, wo es der letzte Handgriff hinterlässt. */
    fertig: z.strictObject({
      /** Ein einzelnes Stück, in voller Größe. `stueck` wie `modell` in `aufbau`, Breite und Höhe auf dem Bildschirm. */
      stueck: Kennung,
      breite: Mass,
      hoehe: Mass,
      /** Die Mitte jedes Stücks. Sind weniger übrig, liegen die ersten noch da. */
      orte: z.array(Ort).min(1),
    }),
  })
  .superRefine(({ zutaten, ergibt, handgriffe, werkstuecke, fertig }, ctx) => {
    const melde = (path: (string | number)[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    const nummerVon = (id: string) => handgriffe.findIndex((h) => h.id === id);
    const legtAb = (id: string) => handgriffe[nummerVon(id)]?.geste === 'ablegen';
    const liegtBei = (handgriff: Handgriff) => [
      ...handgriff.aufbau.map((teil) => teil.modell),
      ...(handgriff.geste === 'ablegen' ? [handgriff.gegenstand] : []),
      ...(handgriff.geste === 'linie' ? handgriff.schnitte.map(({ modell }) => modell) : []),
    ];

    const genommen = handgriffe.flatMap((h) => nimmtZutat(h) ?? []);
    const kreistZuerst = handgriffe[0]!.geste === 'kreisen';
    if (!kreistZuerst && !(handgriffe[0]!.geste === 'ablegen' && genommen[0] === zutaten[0]!.zutat && nimmtZutat(handgriffe[0]!))) {
      melde(['handgriffe', 0], 'der erste Handgriff muss kreisen sein oder die erste Zutat ablegen');
    }
    zutaten.forEach(({ zutat }, nummer) => {
      if (zutaten.findIndex((eintrag) => eintrag.zutat === zutat) !== nummer) melde(['zutaten', nummer], `"${zutat}" gibt es doppelt`);
      const noetig = nummer === 0 && kreistZuerst ? 0 : 1;
      if (genommen.filter((id) => id === zutat).length !== noetig) {
        melde(['zutaten', nummer], noetig ? `"${zutat}" muss genau ein Handgriff nehmen` : `"${zutat}" liegt schon da, kein Handgriff nimmt es`);
      }
    });
    for (const id of genommen) {
      if (!zutaten.some(({ zutat }) => zutat === id)) melde(['zutaten'], `"${id}" wird genommen, steht aber nicht hier`);
    }
    const reihenfolge = zutaten.slice(kreistZuerst ? 1 : 0).map(({ zutat }) => zutat);
    if (!ctx.issues.length && reihenfolge.some((zutat, i) => zutat !== genommen[i])) {
      melde(['zutaten'], `müssen in der Reihenfolge stehen, in der sie genommen werden: ${genommen.join(', ')}`);
    }

    const letzter = handgriffe.at(-1)!;
    if (fertig.orte.length !== ergibt.stuecke) melde(['fertig', 'orte'], `nötig ist je Stück ein Ort, also ${ergibt.stuecke}`);
    if (letzter.geste !== 'linie' && ergibt.stuecke > 1) {
      melde(['ergibt', 'stuecke'], 'mehrere Stücke ergibt nur ein letzter Handgriff linie');
    }
    if (letzter.geste === 'tippen' || letzter.geste === 'ablegen') {
      const liegt = [...letzter.aufbau, ...(letzter.geste === 'ablegen' ? [{ modell: letzter.gegenstand, ort: letzter.ziel }] : [])];
      const [x, y] = fertig.orte[0]!;
      if (!liegt.some(({ modell, ort }) => modell === fertig.stueck && ort[0] === x && ort[1] === y)) {
        melde(['fertig'], `"${fertig.stueck}" liegt beim letzten Handgriff "${letzter.id}" nicht bei ${x}, ${y}`);
      }
    }
    for (const [name, teile] of Object.entries(werkstuecke)) {
      if (new Set(teile.map(({ neben }) => neben === undefined)).size > 1) {
        melde(['werkstuecke', name], 'neben gehört an alle Teile oder an keines');
      }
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
      if (handgriff.reiheWeg && nimmtZutat(handgriff)) {
        melde(['handgriffe', nummer, 'reiheWeg'], `"${nimmtZutat(handgriff)}" liegt in der Zutatenreihe, sie muss zu sehen sein`);
      }
      if (handgriff.geste === 'ausstreichen' && handgriff.noetig > handgriff.spalten * handgriff.zeilen) {
        melde(['handgriffe', nummer, 'noetig'], 'so viele Kästchen hat das Feld nicht');
      }
      if (handgriff.geste === 'linie') {
        handgriff.schnitte.forEach(({ linie, orte }, i) => {
          const pfad = ['handgriffe', nummer, 'schnitte', i, 'orte'];
          if (orte.length !== 2 ** i) melde(pfad, `hier liegen ${2 ** i} Teile, jeder Schnitt halbiert alle`);
          if (!orte.every((ort) => aufDerMessstrecke(ort, linie))) melde(pfad, 'die Messstrecke muss durch die Mitte jedes Teils gehen');
        });
        const teile = 2 ** handgriff.schnitte.length;
        if (!danach) {
          if (ergibt.stuecke !== teile) melde(['ergibt', 'stuecke'], `${handgriff.schnitte.length} Schnitte ergeben ${teile} Stücke`);
        } else {
          const abgelegt = danach.geste === 'ablegen' ? werkstuecke[danach.gegenstand]?.filter(({ neben }) => neben).length : 0;
          if (abgelegt !== teile) {
            melde(['handgriffe', nummer, 'schnitte'], `ergeben ${teile} Teile, der nächste Handgriff muss sie ablegen, jedes mit neben`);
          }
        }
      }
      if ('wird' in handgriff && !(danach ? liegtBei(danach) : [fertig.stueck]).includes(handgriff.wird)) {
        melde(['handgriffe', nummer, 'wird'], `"${handgriff.wird}" kommt ${danach ? `im nächsten Handgriff "${danach.id}"` : 'in fertig.stueck'} nicht vor`);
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

/** Die Nummer des Handgriffs, der die Sorte bestimmt: Er nimmt Belag oder Füllung, die letzte Zutat des Rezepts. */
export function sortenhandgriff({ zutaten, handgriffe }: Rezept): number {
  return handgriffe.findIndex((handgriff) => nimmtZutat(handgriff) === zutaten.at(-1)!.zutat);
}

export const Note = z.enum(['sauber', 'ordentlich', 'eigenwillig']);
export type Note = z.infer<typeof Note>;

const Notenwert = z.strictObject({ punkte: z.number().min(0).max(100), vibrationMs: z.number().min(0) });

/** Bis einschließlich `sauber` gilt Sauber, bis einschließlich `ordentlich` Ordentlich, darüber Eigenwillig. */
const Grenzwert = z
  .strictObject({ sauber: z.number().positive(), ordentlich: z.number().positive() })
  .refine((g) => g.sauber < g.ordentlich, 'sauber muss kleiner sein als ordentlich');

/** Wie weit ein Gegenstand nach dem Ablegen sichtbar daneben liegt, in %B. Bei Sauber ist es immer 0. Die Note richtet sich nach dem gemessenen Abstand. */
const Versatz = z
  .strictObject({
    ordentlich: z.number().min(0),
    eigenwillig: z.number().min(0),
    /** Um diesen Anteil des ursprünglichen Versatzes rückt ein Teil mit jedem gezählten Tipp zur Mitte. Ein Tipp allein genügt nie. */
    jeTipp: z.number().min(0).lt(1),
  })
  .refine((v) => v.ordentlich <= v.eigenwillig, 'ordentlich darf nicht größer sein als eigenwillig');

/** Fängt Rundungsfehler ab: 0.6 / 0.2 ergibt im Rechner nicht genau 3. */
function istVielfaches(ganzes: number, teil: number): boolean {
  const anzahl = Math.round(ganzes / teil);
  return anzahl >= 1 && Math.abs(ganzes / teil - anzahl) < 1e-6;
}

/** Je Art Sushi ein Platz mit der Mitte jedes Stücks, in der Reihenfolge des Hinlegens. So viele Stücke passen hin. */
const Stueckplaetze = z
  .array(z.strictObject({ sushi: Sushi, stuecke: z.array(Ort).min(1) }))
  .min(1)
  .refine((liste) => new Set(liste.map(({ sushi }) => sushi)).size === liste.length, 'ein Platz je Art Sushi');

/** So breit um die Mitte und von y bis y. `bis` reicht über die Arbeitsfläche hinaus: Mitten in der Arbeit zählt nur, wer dort aufsetzt. */
const Griffbereich = z
  .strictObject({ breite: Mass, von: z.number(), bis: z.number().gt(ARBEITSFLAECHE.hoehe / 2) })
  .refine(({ von, bis }) => von < bis, 'von muss unter bis liegen');

/** Dazwischen ist jeder Wert gleich wahrscheinlich, beide Enden eingeschlossen. */
const Spanne = z
  .strictObject({ von: z.number().min(0), bis: z.number().min(0) })
  .refine(({ von, bis }) => von <= bis, 'von darf nicht größer sein als bis');

const Prozent = z.int().min(0).max(100);
const ProzentSpanne = Spanne.refine(({ von, bis }) => Prozent.safeParse(von).success && Prozent.safeParse(bis).success, 'nur ganze Prozent');

/** `content/balancing/balancing.json`: alle Stellschrauben des Spielgefühls. Längen in %B, Zeiten in Sekunden. */
export const Balancing = z.strictObject({
  noten: z.strictObject({ sauber: Notenwert, ordentlich: Notenwert, eigenwillig: Notenwert }),
  grenzwerte: z.strictObject({
    ablegen: Grenzwert,
    schnitt: Grenzwert,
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
    /** So weit neben der Mitte darf beim Loslassen höchstens sein, was danach gekreist wird. */
    beginnenZielradius: Mass,
    linieGreifabstand: Mass,
    /** Größere Abstände zur Führung zählen als dieser Wert. */
    kreisenHoechstabstand: Mass,
    /** Näher an der Mitte zählt der Fingerweg weder als Fortschritt noch für die Note. */
    kreisenToteZone: Mass,
    tippenRadius: Mass,
    ausstreichenFingerradius: Mass,
    ausstreichenRand: Mass,
    /** So weit nach oben geschoben geht Fertiges an einen Gast, gemessen vom Aufsetzen zum Loslassen. */
    servierenWeg: Mass,
    /** Ist der Finger höchstens so weit neben der Mitte (x), bekommt der Gast die Stücke, dem sie als Einzigem fehlen. */
    servierenMitte: Mass,
    /** So weit neben dem Rand eines fertigen Stücks vor dem Chef greift der Finger es noch. */
    fertigesGreifrand: Mass,
  }),
  versatz: Versatz,
  /** Spielzeit. Die Dauer jedes Ablaufs heißt wie seine `art` im Spielstand. */
  ablauf: z.strictObject({
    uebergang: Mass,
    hilfeNach: Mass,
    regalAuf: Mass,
    regalZu: Mass,
    /** Nach einem Schnitt */
    nachruecken: Mass,
    /** Nach dem letzten Schnitt */
    faechern: Mass,
    eingeraeumt: Mass,
    /** Zwischen zwei Schnitten eines Handgriffs */
    umlegen: Mass,
  }),
  /** Bildzeit. Nur `ansicht` und `ui` lesen sie, keine Regel hängt daran, und nichts davon sperrt den Finger. */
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
    /** So lange winkt ein Gast ab, der nichts Falsches mehr möchte. */
    abwinken: Mass,
    /** Die Pfötchen fliegen zur Geldanzeige, danach zählt sie hoch. */
    geldFlug: Mass,
    /** So lange stehen Preis und Trinkgeld nach dem Tipp da. */
    betragStehen: Mass,
    /** Nach dem letzten Handgriff kommen Ablage, Lagertür und Zutatenreihe zurück. Sie zählen schon vorher als da. */
    hereingleiten: Mass,
    /** Von Blüte zu Blüte. Die erste erscheint sofort. */
    bluetenAbstand: Mass,
    /** Nach der letzten Blüte. So lange leuchtet auch das Prachtstück. */
    bluetenStehen: Mass,
    bluetenVerblassen: Mass,
    /** Stattdessen, wenn der Spieler schon weitermacht. */
    bluetenAbbruch: Mass,
    /** So lange leuchtet der Umriss eines Tellers auf, der beim Servieren fehlt. */
    umrissAufleuchten: Mass,
  }),
  /** Die Plätze links. Platz n hier ist Platz n in `zutatenreihe` im Spielstand, neue kommen ans Ende. */
  zutatenreihe: z.strictObject({
    breite: Mass,
    plaetze: z
      .array(
        z.strictObject({
          modell: Kennung,
          ort: Ort,
          /** Gehört dieser Zutat allein, und sie kommt nirgendwo sonst hin. Ohne Angabe ist es eine Schüssel für alle übrigen. */
          nur: Kennung.optional(),
        }),
      )
      .min(1)
      .refine((liste) => {
        const eigene = liste.flatMap(({ nur }) => nur ?? []);
        return new Set(eigene).size === eigene.length;
      }, 'eine Zutat hat höchstens einen eigenen Platz'),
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
    plaetze: Stueckplaetze,
  }),
  /**
   * Steht immer da, knapp unter der Arbeitsfläche: Dort endet kein Handgriff. Was hier losgelassen wird, ist weg.
   * `fangbereich` misst vom Finger bis `ort`, nicht vom Gezogenen. `offen` ist das Modell mit offenem Deckel.
   */
  muell: z.strictObject({ modell: Kennung, offen: Kennung, ort: Ort, fangbereich: Mass }),
  gaeste: z
    .strictObject({
      /**
       * Die Hocker zu Beginn eines neuen Spiels, von links nach rechts. `teller` ist die Mitte des Platzes für seinen
       * Teller, sein x zugleich die Mitte des Gasts.
       */
      hocker: z.array(z.strictObject({ teller: Ort })).min(1),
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
      /** Vom allerersten servierten Stück, bis auch an den übrigen Hockern jemand eintritt. */
      ersterNachbarNach: Mass,
      /** Vom Verlassen des Eingangs, bis für diesen Platz der nächste Gast eintritt. */
      neuerGastNach: Spanne,
      /** Ist diese Zeit schon um, wenn der benutzte Teller abgeräumt wird, tritt der nächste Gast so viel später ein. */
      nachAbraeumen: Mass,
      /** Die allerersten Bestellungen des Spiels, nacheinander und ohne Zufall. */
      ersteBestellungen: z.array(Bestellung),
      /** Danach wird eine hieraus gewählt, nie dieselbe zweimal hintereinander. */
      bestellungen: z
        .array(Bestellung)
        .refine((liste) => new Set(liste.map((eine) => JSON.stringify(eine))).size === liste.length, 'jede Bestellung nur einmal')
        .refine((liste) => liste.length > 1, 'nötig sind zwei, sonst gibt es nach der ersten keine andere'),
      /** So lange gleiten Stücke vom Loslassen bis auf den Teller. */
      hinuebergleiten: Mass,
      /** Je Stück */
      essen: Mass,
      freuen: Mass,
      falsches: z.strictObject({
        /** So viele falsche Stücke nimmt ein Gast, danach winkt er ab. */
        hoechstens: z.int().positive(),
        /** Anteil am Preis, den er dafür zahlt */
        anteil: ProzentSpanne.refine(({ von }) => von > 0, 'auch Falsches bringt immer etwas'),
        /** So lange isst er danach nichts und nimmt nichts an. */
        blockade: Mass,
      }),
      /** Nach dem Tipp, bis er aufsteht. */
      winken: Mass,
      /** Vom Aufstehen bis zum Eingang, mit dem Hüpfer vom Hocker. Der dauert wie `hinsetzen`. */
      hinausgehen: Mass,
      /**
       * Der Teller vor einem Gast, `benutzt` ist sein Modell nach dem Essen. Orte in `plaetze` und `schale` zählen ab
       * seiner Mitte. Überdecken sich zwei Plätze, ist nur einer belegt (`tellerorte`).
       */
      teller: z.strictObject({
        modell: Kennung,
        benutzt: Kennung,
        plaetze: Stueckplaetze,
        schale: z.strictObject({ modell: Kennung, ort: Ort }),
        /** Hier greift der Finger einen benutzten Teller. */
        greifen: Griffbereich,
        /** So weit neben dem Ziel darf seine Mitte beim Loslassen höchstens sein, beim Gast und am Stapel. */
        fangbereich: Mass,
      }),
      /** Der Tellerstapel. Er wird nie leer. */
      stapel: z.strictObject({ modell: Kennung, ort: Ort, greifen: Griffbereich }),
      /**
       * Hier kassiert ein Tipp ab: von der Oberkante der Arbeitsfläche bis zur Höhe `bis`, so breit um die Mitte des
       * Gasts. Hebt der Finger `tippweg` oder mehr neben dem Aufsetzpunkt ab, war es kein Tipp.
       */
      abkassieren: z.strictObject({ breite: Mass, bis: z.number().gt(ARBEITSFLAECHE.hoehe / 2), tippweg: Mass }),
    })
    .refine((g) => istVielfaches(g.hereinkommen, g.schritt), {
      path: ['schritt'],
      message: 'hereinkommen muss aus ganzen Schritten bestehen, sonst endet der Weg mitten im Sprung',
    })
    .refine((g) => istVielfaches(g.hinausgehen - g.hinsetzen, g.schritt), {
      path: ['hinausgehen'],
      message: 'nach dem Hüpfer vom Hocker (hinsetzen) müssen ganze Schritte übrig sein',
    }),
  /** Was ein Gast zahlt, in Prozent des Grundpreises (`ergibt.grundpreis` im Rezept). */
  geld: z.strictObject({
    /** So viel bei Qualität 0. Der Rest bis 100 wächst mit der Qualität. */
    sockel: Prozent,
    /** Trinkgeld auf bestellte Stücke. Was die Qualität bringt, steht an den Qualitätsstufen. */
    trinkgeld: z.strictObject({ wuensche: Prozent, zufall: ProzentSpanne }),
  }),
  /** Aufsteigend nach `ab`. Die erste Stufe beginnt bei 0, damit jedes Sushi eine Stufe hat. `trinkgeld` in Prozent, für ganze Bestellungen. */
  qualitaetsstufen: z
    .array(z.strictObject({ id: Kennung, ab: z.number().min(0), blueten: z.int().positive(), trinkgeld: Prozent }))
    .refine(beginntBei0UndSteigt, 'ab muss bei 0 beginnen und steigen'),
});
export type Balancing = z.infer<typeof Balancing>;

/** `content/texte/de.json`: jeder Text, den der Spieler liest. Schlüssel wie `rezept.lachs-nigiri`. */
export const Texte = z.record(z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/), z.string().min(1));
export type Texte = z.infer<typeof Texte>;

/** Alles, was die Spielregeln an Daten brauchen. */
export type Inhalte = { rezepte: Rezept[]; zutaten: Zutaten; balancing: Balancing };
