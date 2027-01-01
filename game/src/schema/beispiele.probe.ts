/** Beispieldaten für die Tests des Schemas, mit den Maßen aus dem Design-Dokument 2.4 und 2.9. Nicht Teil des Spiels. */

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
  versatz: 'auflegen',
};
const andruecken = {
  id: 'andruecken',
  geste: 'tippen',
  aufbau: [{ modell: 'nigiri', ort: [0, 0] }],
  markierungen: [[-10, 0], [10, 0]],
  rueckt: 'fisch-auflegen',
};
const anrichten = {
  id: 'anrichten',
  geste: 'ablegen',
  aufbau: [{ modell: 'teller', ort: [0, 16] }],
  gegenstand: 'nigiri',
  start: [0, -26],
  ziel: [0, 16],
  versatz: 'anrichten',
};
const ballen = { modell: 'reisballen', fassungNach: 'reis-formen' };
const scheibe = { modell: 'lachsscheibe', versatzNach: 'fisch-auflegen' };
export const NIGIRI = {
  id: 'lachs-nigiri',
  sushi: 'nigiri',
  zutaten: [{ zutat: 'reis', menge: 1 }, { zutat: 'lachs', menge: 1 }],
  ergibt: { stuecke: 1, modell: 'lachs-nigiri', breite: 14 },
  werkstuecke: { reisballen: [ballen], nigiri: [ballen, scheibe] },
  handgriffe: [kreisen, auflegen, andruecken, anrichten] as const,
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
