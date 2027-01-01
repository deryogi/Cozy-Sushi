/** Beispieldaten für die Tests des Schemas, mit den Maßen aus dem Design-Dokument 2.4, 2.5 und 2.9. Nicht Teil des Spiels. */

const kreisen = {
  id: 'reis-formen',
  geste: 'kreisen',
  aufbau: [],
  mitte: [0, 0],
  breite: 44,
  hoehe: 34,
  runden: 2,
  stufen: [
    { ab: 0, modell: 'reishaeufchen' },
    { ab: 240, modell: 'reis-halb-geformt' },
    { ab: 480, modell: 'reis-fast-fertig' },
  ],
  wird: 'reisballen',
  von: [-39, 18],
};
const auflegen = {
  id: 'fisch-auflegen',
  geste: 'ablegen',
  aufbau: [{ modell: 'reisballen', ort: [0, 10] }],
  gegenstand: 'lachsscheibe',
  start: { zutat: 'lachs' },
  ziel: [0, 10],
};
const andruecken = {
  id: 'andruecken',
  geste: 'tippen',
  aufbau: [{ modell: 'nigiri', ort: [0, 10] }],
  markierungen: [[-10, 10], [10, 10]],
  rueckt: 'fisch-auflegen',
};
const ballen = { modell: 'reisballen', fassungNach: 'reis-formen' };
const scheibe = { modell: 'lachsscheibe', versatzNach: 'fisch-auflegen' };
export const NIGIRI = {
  id: 'lachs-nigiri',
  sushi: 'nigiri',
  zutaten: [{ zutat: 'reis', menge: 1 }, { zutat: 'lachs', menge: 1 }],
  ergibt: { stuecke: 1, modell: 'lachs-nigiri', breite: 14, bild: 'bild-lachs-nigiri', grundpreis: 40 },
  werkstuecke: { reisballen: [ballen], nigiri: [ballen, scheibe] },
  handgriffe: [kreisen, auflegen, andruecken] as const,
  fertig: { stueck: 'nigiri', breite: 34, hoehe: 16, orte: [[0, 10]] },
};

const legen = {
  id: 'noriblatt-legen',
  geste: 'ablegen',
  aufbau: [],
  gegenstand: 'noriblatt',
  start: { zutat: 'nori' },
  ziel: [11, 6],
};
const verteilen = {
  id: 'reis-verteilen',
  geste: 'ausstreichen',
  aufbau: [{ modell: 'bambusmatte', ort: [11, 6], von: [90, 6] }, { modell: 'noriblatt', ort: [11, 6] }],
  start: { zutat: 'reis' },
  klumpen: { modell: 'reishaeufchen', breite: 12 },
  wird: 'reisfeld',
  feldVon: [-19, -18],
  feldBis: [41, 20],
  spalten: 10,
  zeilen: 6,
  noetig: 57,
};
const belegt = [
  { modell: 'bambusmatte', ort: [11, 6], von: [90, 6] },
  { modell: 'noriblatt', ort: [11, 6] },
  { modell: 'reisfeld', ort: [11, 1] },
];
/** Die Scheibe kommt vor die Matte, ein Längsschnitt macht zwei Streifen daraus, beide kommen zusammen auf den Reis. */
const hinlegen = {
  id: 'lachs-hinlegen',
  geste: 'ablegen',
  aufbau: belegt,
  gegenstand: 'lachsscheibe',
  start: { zutat: 'lachs' },
  ziel: [11, -34],
};
const zerteilen = {
  id: 'lachs-schneiden',
  geste: 'linie',
  aufbau: belegt,
  schnitte: [
    {
      linie: { von: [-14, -34], bis: [36, -34], messVon: [-6, -34], messBis: [28, -34] },
      modell: 'lachsscheibe',
      orte: [[11, -34]],
    },
  ],
};
const einlegen = {
  id: 'lachs-einlegen',
  geste: 'ablegen',
  aufbau: belegt,
  gegenstand: 'lachsstreifen-paar',
  start: [11, -34],
  ziel: [11, -2],
};
const rollen = {
  id: 'rollen',
  geste: 'rollen',
  reiheWeg: true,
  aufbau: [
    { modell: 'bambusmatte', ort: [0, 6], von: [90, 6] },
    { modell: 'noriblatt', ort: [0, 6] },
    { modell: 'reisfeld', ort: [0, 1] },
    { modell: 'lachsstreifen-paar', ort: [0, -2] },
  ],
  weg: 48,
  kante: [0, -18],
  rolle: 'mattenrolle',
  wird: 'lachs-maki-rolle',
  abschnitte: 3,
};
/** Ein senkrechter Schnitt bei x = 0, gemessen bis `halb` vor und hinter der Mitte. */
const schnitt = (modell: string, halb: number, orte: number[][]) => ({
  linie: { von: [0, halb + 10], bis: [0, -halb - 10], messVon: [0, halb], messBis: [0, -halb] },
  modell,
  orte,
});
const schneiden = {
  id: 'schneiden',
  geste: 'linie',
  reiheWeg: true,
  aufbau: [{ modell: 'schneidebrett', ort: [0, -6], von: [90, -6] }],
  schnitte: [
    schnitt('lachs-maki-rolle', 5.5, [[0, 0]]),
    schnitt('lachs-maki-haelfte', 11, [[0, -5.5], [0, 5.5]]),
    schnitt('lachs-maki-viertel', 22, [[0, -5.5], [0, -16.5], [0, 5.5], [0, 16.5]]),
  ],
};
/** Zwei Spalten, vier Reihen: Aus jedem Viertel wird ein Stück links und eines rechts, an Ort und Stelle. */
const GEKIPPT = [-5.75, -17.25, 5.75, 17.25].flatMap((y) => [[-5.75, y], [5.75, y]]);
export const MAKI = {
  id: 'lachs-maki',
  sushi: 'maki',
  zutaten: [{ zutat: 'nori', menge: 1 }, { zutat: 'reis', menge: 3 }, { zutat: 'lachs', menge: 1 }],
  ergibt: { stuecke: 8, modell: 'lachs-maki', breite: 6, bild: 'bild-lachs-maki', grundpreis: 10 },
  werkstuecke: {
    'lachsstreifen-paar': [{ modell: 'lachsstreifen-vorn', neben: [11, -4] }, { modell: 'lachsstreifen-hinten', neben: [-11, 4] }],
  },
  handgriffe: [legen, verteilen, hinlegen, zerteilen, einlegen, rollen, schneiden] as const,
  fertig: { stueck: 'lachs-maki', breite: 11, hoehe: 11, orte: GEKIPPT },
};

/** Drei Schüsseln und dahinter der Platz, der nur Nori nimmt. */
export const PLAETZE = [
  ...[7, -13, -33].map((y) => ({ modell: 'schuessel', ort: [-35, y] as [number, number] })),
  { modell: 'nori-platz', ort: [-35, 28] as [number, number], nur: 'nori' },
];

export const NORI = {
  id: 'nori',
  art: 'blatt',
  holen: 10,
  fasst: 10,
  regal: { modell: 'regal-nori', ort: [13, 25] },
  unterlage: { modell: 'nori-platz', ort: [0, 0] },
  modell: 'nori-stapel-10',
  durchmesser: 24,
  fuellstaende: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((ab) => ({ ab, modell: `nori-stapel-${ab}` })),
};

export const REIS = {
  id: 'reis',
  art: 'reis',
  holen: 20,
  fasst: 20,
  regal: { modell: 'regal-reis', ort: [13, 0] },
  unterlage: { modell: 'holzzuber', ort: [0, 0] },
  modell: 'zuberreis',
  durchmesser: 30,
  fuellstaende: [{ ab: 1, modell: 'schuessel-reis-1' }, { ab: 5, modell: 'schuessel-reis-2' }],
};

export const LACHS = {
  id: 'lachs',
  art: 'fisch',
  holen: 8,
  fasst: 16,
  regal: { modell: 'regal-lachs', ort: [13, -25] },
  unterlage: { modell: 'schneidebrett', ort: [11, 0] },
  schneiden: {
    linie: { von: [23, 20], bis: [23, -20], messVon: [23, 15], messBis: [23, -15] },
    block: { modell: 'lachsblock-scheibe', ort: [5, 0], breite: 48 },
    faecher: { modell: 'lachs-geschnitten', ort: [38, 0], abstand: [0, -2] },
  },
  durchmesser: 34,
  fuellstaende: [{ ab: 1, modell: 'schuessel-lachs-1' }, { ab: 3, modell: 'schuessel-lachs-2' }],
};

const mengen = (nigiri: number, maki: number) =>
  [{ rezept: 'lachs-nigiri', stuecke: nigiri }, { rezept: 'lachs-maki', stuecke: maki }].filter(({ stuecke }) => stuecke > 0);

/** Werte aus dem Design-Dokument 2.7 und 5. */
export const GAESTE = {
  hocker: [-20, 20].map((x) => ({ teller: [x, 45.5] as [number, number] })),
  arten: ['gast-katze', 'gast-frosch'],
  ersterGastNach: 0.5,
  eingangAbstand: 1,
  hereinkommen: 2,
  hinsetzen: 0.5,
  schritt: 0.5,
  ersterNachbarNach: 1,
  neuerGastNach: { von: 5, bis: 15 },
  nachAbraeumen: 1,
  ersteBestellungen: [mengen(2, 0), mengen(0, 2)],
  bestellungen: [mengen(1, 2), mengen(1, 3), mengen(1, 4), mengen(2, 2), mengen(0, 2), mengen(0, 3), mengen(0, 4), mengen(2, 0)],
  hinuebergleiten: 0.6,
  essen: 3,
  freuen: 1.5,
  falsches: { hoechstens: 2, anteil: { von: 10, bis: 30 }, blockade: 10 },
  winken: 0.5,
  hinausgehen: 2,
  teller: {
    modell: 'gaesteteller',
    benutzt: 'gaesteteller-benutzt',
    plaetze: [
      { sushi: 'nigiri', stuecke: [[-3, 3.6], [-3, -3.6]] },
      { sushi: 'maki', stuecke: [[7, 3.5], [7, -3.5], [0.5, -3.5], [-6, -3.5], [0.5, 3.5], [-6, 3.5]] },
    ],
    schale: { modell: 'zahlschale', ort: [0, 3.5] },
    greifen: { breite: 28, von: 37, bis: 60 },
    fangbereich: 20,
  },
  stapel: { modell: 'tellerstapel', ort: [0, 45.5], greifen: { breite: 16, von: 37, bis: 56 } },
  abkassieren: { breite: 32, bis: 101, tippweg: 5 },
};
export const GELD = { sockel: 90, trinkgeld: { wuensche: 10, zufall: { von: 0, bis: 10 } } };
export const STUFEN = [
  { id: 'hausgemacht', ab: 0, blueten: 1, trinkgeld: 0 },
  { id: 'schoener-teller', ab: 70, blueten: 2, trinkgeld: 5 },
  { id: 'prachtstueck', ab: 90, blueten: 3, trinkgeld: 10 },
];
