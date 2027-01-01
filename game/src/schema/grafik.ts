import { z } from 'zod';

/** Kennungen sind Dateinamen: Kleinbuchstaben, Ziffern, Bindestriche. */
export const Kennung = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);

const Hexfarbe = z.string().regex(/^#[0-9a-f]{6}$/);
const Anteil = z.number().min(0).max(1);
const Punkt3 = z.tuple([z.number(), z.number(), z.number()]);

/** `assets/palette.json`: die einzigen Farben des Spiels, jeweils mit ihrem Oberflächenverhalten. */
export const Palette = z.strictObject({
  farben: z.record(
    Kennung,
    z.strictObject({
      farbe: Hexfarbe,
      /** 0 = spiegelglatt, 1 = matt */
      rauheit: Anteil,
      /** 0 = nicht metallisch, 1 = Metall */
      metall: Anteil,
      /** Eigenleuchten. 0 = keins. Je weiter über 1, desto stärker der Lichtschein. */
      leuchten: z.number().min(0).max(20),
      /** Kippt die Flächennormale von der Modellmitte weg, je Welteinheit. So läuft ein weicher Glanz über ebene Flächen. 0 = eben. */
      woelbung: Anteil.default(0),
    }),
  ),
});
export type Palette = z.infer<typeof Palette>;

export const GROESSTE_KANTE = 96;

/** `assets/modelle/<id>.json`: ein starres Voxel-Modell. */
export const Modell = z
  .strictObject({
    id: Kennung,
    /** Kantenlänge eines Voxels in Welteinheiten. */
    voxel: z.number().positive(),
    /** Zeichen im Bauplan -> Name in der Palette. Punkt steht immer für leer. */
    farben: z.record(z.string().length(1), Kennung),
    /** Schichten von unten nach oben, darin Zeilen von hinten nach vorn, darin Zeichen von links nach rechts. */
    schichten: z.array(z.array(z.string().min(1).max(GROESSTE_KANTE)).min(1).max(GROESSTE_KANTE)).min(1).max(GROESSTE_KANTE),
  })
  .superRefine((modell, ctx) => {
    const zeilen = modell.schichten[0]!.length;
    const spalten = modell.schichten[0]![0]!.length;
    modell.schichten.forEach((schicht, y) => {
      if (schicht.length !== zeilen) {
        ctx.addIssue({ code: 'custom', message: `Schicht ${y} hat ${schicht.length} Zeilen, erwartet ${zeilen}` });
      }
      schicht.forEach((zeile, z) => {
        if (zeile.length !== spalten) {
          ctx.addIssue({ code: 'custom', message: `Schicht ${y}, Zeile ${z} ist ${zeile.length} lang, erwartet ${spalten}` });
        }
        for (const zeichen of zeile) {
          if (zeichen !== '.' && !(zeichen in modell.farben)) {
            ctx.addIssue({ code: 'custom', message: `Schicht ${y}, Zeile ${z}: Zeichen "${zeichen}" fehlt in farben` });
          }
        }
      });
    });
  });
export type Modell = z.infer<typeof Modell>;

/** `assets/szenen/<id>.json`: feste Anordnung von Modellen mit Kamera und spiegelnden Flächen. */
export const Szene = z
  .strictObject({
    id: Kennung,
    /** Name in der Palette */
    hintergrund: Kennung,
    kamera: z.strictObject({ ort: Punkt3, ziel: Punkt3, bildwinkel: z.number().min(5).max(90) }),
    modelle: z.array(
      z.strictObject({
        modell: Kennung,
        /** Mitte der Unterseite des Modells */
        ort: Punkt3,
        /** Drehung um die senkrechte Achse in Grad */
        drehung: z.number().default(0),
        groesse: z.number().positive().default(1),
      }),
    ),
    /**
     * Wo die Gäste sitzen, je Hocker ein Eintrag, in derselben Reihenfolge wie `gaeste.hocker` in den Balancing-Daten.
     * `ort` ist die Mitte der Unterseite des Gasts, `drehung` wie bei `modelle`.
     * `absprung` ist der Punkt auf dem Boden hinter dem Hocker, von dem der Gast auf den Sitz hüpft.
     */
    plaetze: z
      .array(z.strictObject({ ort: Punkt3, drehung: z.number().default(0), absprung: Punkt3.optional() }))
      .default([]),
    /**
     * Wo jeder Gast auftaucht: Mitte seiner Unterseite, auf dem Boden, für den Spieler verdeckt. Einblenden geht nicht.
     * Fehlt er, kommt in dieser Szene niemand herein. Mit `eingang` braucht jeder Platz einen `absprung`, ohne ihn keiner.
     */
    eingang: Punkt3.optional(),
    /**
     * Waagerechte Flächen, die ihre Umgebung zeigen. Jede kostet einen zusätzlichen Zeichendurchlauf, darum höchstens eine.
     *
     * `ort` ist die Mitte der Fläche. Seine Höhe y entscheidet, welche Art Spiegel entsteht:
     * - y ab 0: gewöhnlicher Spiegel auf Höhe y. Üblich ist 0.05, knapp über einer Oberfläche bei 0.
     * - y unter 0: tiefer Spiegel, nur für eine Oberfläche bei y = 0 wie die Theke. Die Schicht liegt dann nicht bei y,
     *   sondern immer bei 0.05. Was ganz hinter ihrer hinteren Kante steht (kleineres z), wird nur für das Spiegelbild
     *   angehoben, ab 20 Einheiten Abstand um das Doppelte der Tiefe: bei y = -42 um 84.
     *   Ausnahme Gäste: Netze, deren Name mit `gast-` beginnt, werden an jedem Ort um 12 angehoben, höchstens aber
     *   um das Doppelte der Tiefe. So läuft ihr Spiegelbild mit ihnen.
     *
     * Ein gewöhnlicher Spiegel unter y = 0, etwa auf dem Restaurantboden, ist damit nicht möglich. Er ergäbe
     * ohne Fehlermeldung eine Schicht bei 0.05, die als Schleier über dem Boden schwebt und verdeckt, was dahinter steht.
     */
    spiegelflaechen: z
      .array(z.strictObject({ ort: Punkt3, breite: z.number().positive(), tiefe: z.number().positive(), staerke: Anteil }))
      .max(1),
  })
  .superRefine((szene, ctx) => {
    szene.plaetze.forEach(({ absprung }, nummer) => {
      if (szene.eingang && !absprung) {
        ctx.addIssue({ code: 'custom', path: ['plaetze', nummer, 'absprung'], message: 'fehlt, denn die Szene hat einen eingang' });
      }
      if (!szene.eingang && absprung) {
        ctx.addIssue({ code: 'custom', path: ['eingang'], message: `fehlt, denn Platz ${nummer} hat einen absprung` });
      }
    });
  });
export type Szene = z.infer<typeof Szene>;
