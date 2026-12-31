import { z } from 'zod';
import { Kennung } from './grafik.ts';

/** Position in %B ab der Mitte der Arbeitsfläche: x nach rechts, y nach oben (Design-Dokument 2.1). */
export const Ort = z.tuple([z.number(), z.number()]);
export type Ort = z.infer<typeof Ort>;

const Mass = z.number().positive();

/** `content/zutaten.json` */
export const Zutaten = z.strictObject({
  zutaten: z.array(z.strictObject({ id: Kennung, art: z.enum(['reis', 'fisch', 'gemuese', 'blatt']) })).min(1),
});
export type Zutaten = z.infer<typeof Zutaten>;

const gemeinsam = {
  id: Kennung,
  /** Was auf der Arbeitsfläche liegt, wenn der Handgriff beginnt. Der gezogene Gegenstand steht nicht hier. */
  aufbau: z.array(z.strictObject({ modell: Kennung, ort: Ort })),
};

/** Eine Teilaufgabe beim Sushi-Machen. `geste` bestimmt die Regel, die übrigen Felder ihre Maße. */
export const Handgriff = z.discriminatedUnion('geste', [
  z.strictObject({ ...gemeinsam, geste: z.literal('ablegen'), gegenstand: Kennung, start: Ort, ziel: Ort }),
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
  }),
  z.strictObject({ ...gemeinsam, geste: z.literal('tippen'), markierungen: z.array(Ort).min(1) }),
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

/** `content/rezepte/<id>.json` */
export const Rezept = z.strictObject({
  id: Kennung,
  zutaten: z.array(Kennung).min(1),
  handgriffe: z.array(Handgriff).min(1),
});
export type Rezept = z.infer<typeof Rezept>;

export const Note = z.enum(['sauber', 'ordentlich', 'eigenwillig']);
export type Note = z.infer<typeof Note>;

const Notenwert = z.strictObject({ punkte: z.number().min(0).max(100), vibrationMs: z.number().min(0) });

/** Bis einschließlich `sauber` gilt Sauber, bis einschließlich `ordentlich` Ordentlich, darüber Eigenwillig. */
const Grenzwert = z
  .strictObject({ sauber: z.number().positive(), ordentlich: z.number().positive() })
  .refine((g) => g.sauber < g.ordentlich, 'sauber muss kleiner sein als ordentlich');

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
  ablauf: z.strictObject({ uebergang: Mass, hilfeNach: Mass, bluetenAbstand: Mass, tellerGleitet: Mass }),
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
    .min(1)
    .refine((s) => s[0]!.ab === 0 && s.every((x, i) => i === 0 || x.ab > s[i - 1]!.ab), 'ab muss bei 0 beginnen und steigen'),
});
export type Balancing = z.infer<typeof Balancing>;

/** `content/texte/de.json`: jeder Text, den der Spieler liest. Schlüssel wie `rezept.lachs-nigiri`. */
export const Texte = z.record(z.string().regex(/^[a-z0-9-]+(\.[a-z0-9-]+)+$/), z.string().min(1));
export type Texte = z.infer<typeof Texte>;

/** Alles, was die Spielregeln an Daten brauchen. */
export type Inhalte = { rezepte: Rezept[]; zutaten: Zutaten; balancing: Balancing };
