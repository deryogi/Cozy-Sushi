import { beforeEach, expect, test } from 'vitest';
import { type Datenbestand, leseDatenbestand, pruefeVerweise } from '../../tools/inhalte-lesen.ts';
import { Balancing, type Handgriff, Rezept, Zutaten } from '../schema/index.ts';

/** Prüft „Inhalte prüfen" mit veränderten Daten. Dass die echten stimmen, prüft `game/tests/inhalte.test.ts`. */
const echt = leseDatenbestand();
let daten: Datenbestand;
beforeEach(() => {
  daten = structuredClone(echt);
});

const nigiri = () => daten.rezepte.find((r) => r.id === 'lachs-nigiri')!;
const maki = () => daten.rezepte.find((r) => r.id === 'lachs-maki')!;
function handgriff<G extends Handgriff['geste']>(geste: G, rezept = nigiri()) {
  return rezept.handgriffe.find((h): h is Extract<Handgriff, { geste: G }> => h.geste === geste)!;
}
/** Die Schnitte durch die Rolle. Das Maki schneidet vorher schon den Lachs. */
const rollenschnitte = () => maki().handgriffe.find((h): h is Extract<Handgriff, { geste: 'linie' }> => h.id === 'schneiden')!.schnitte;
const zutat = (id: string) => daten.zutaten.zutaten.find((z) => z.id === id)!;
/** Nur, was durch die Änderung dazukam: Welche Modelle gerade wirklich fehlen, ändert sich laufend. */
function neuOhneModell() {
  const vorher = pruefeVerweise(echt).fehlendeModelle;
  return pruefeVerweise(daten).fehlendeModelle.filter((zeile) => !vorher.includes(zeile));
}

test('ein Rezept, ein Handgriff oder eine Stufe ohne Text ist ein Fehler', () => {
  const schluessel = ['stufe.hausgemacht', 'rezept.lachs-nigiri', 'handgriff.reis-formen'];
  for (const text of schluessel) delete daten.texte[text];
  expect(pruefeVerweise(daten).fehler).toEqual(schluessel.map((text) => `Text "${text}" fehlt`));
});

/** Eine zweite Sorte, die bis auf Name und Belag der ersten gleicht. */
function thunfisch() {
  const rezept = structuredClone(nigiri());
  rezept.id = 'thunfisch-nigiri';
  rezept.zutaten[1]!.zutat = 'thunfisch';
  rezept.handgriffe.splice(1, 1, { ...handgriff('ablegen'), start: { zutat: 'thunfisch' } });
  daten.rezepte.push(rezept);
  daten.zutaten.zutaten.push({ ...structuredClone(daten.zutaten.zutaten[1]!), id: 'thunfisch' });
  daten.texte['rezept.thunfisch-nigiri'] = 'Thunfisch-Nigiri';
  return rezept;
}

/** Dasselbe beim Maki. Von der Füllung darf es auch eine andere Menge sein. */
function gurkenMaki() {
  const rezept = structuredClone(maki());
  rezept.id = 'gurken-maki';
  rezept.zutaten[2] = { zutat: 'gurke', menge: 3 };
  Object.assign(rezept.handgriffe[2]!, { id: 'gurke-einlegen', start: { zutat: 'gurke' } });
  daten.rezepte.push(rezept);
  daten.zutaten.zutaten.push({ ...structuredClone(zutat('lachs')), id: 'gurke' });
  Object.assign(daten.texte, { 'rezept.gurken-maki': 'Gurken-Maki', 'handgriff.gurke-einlegen': 'Gurke einlegen' });
  return rezept;
}

test('eine zweite Sorte mit anderem Belag oder anderer Füllung ist in Ordnung', () => {
  thunfisch();
  Rezept.parse(gurkenMaki());
  expect(pruefeVerweise(daten).fehler).toEqual([]);
});

test.each<[string, () => void]>([
  ['Rezept lachs-nigiri: Zutat "tippfehler" fehlt', () => (nigiri().zutaten[0]!.zutat = 'tippfehler')],
  ['balancing: zutatenreihe.plaetze: Zutat "tippfehler" fehlt', () => (daten.balancing.zutatenreihe.plaetze[3]!.nur = 'tippfehler')],
  ['Rezept lachs-nigiri: braucht 17 "lachs", eine Schüssel fasst nur 16', () => (nigiri().zutaten[1]!.menge = 17)],
  ['Rezept lachs-nigiri: balancing: ablage.plaetze hat keinen Platz für "nigiri"', () => daten.balancing.ablage.plaetze.shift()],
  ['Rezept lachs-nigiri, anrichten: ziel ist nicht teller.ort aus balancing', () => Object.assign(nigiri().handgriffe.at(-1)!, { ziel: [0, 15] })],
  [
    'Rezept thunfisch-nigiri: Zutaten und Handgriffe vor Belag oder Füllung müssen dieselben sein wie bei lachs-nigiri',
    () => (thunfisch().zutaten[0]!.menge = 2),
  ],
  [
    'Rezept thunfisch-nigiri: Zutaten und Handgriffe vor Belag oder Füllung müssen dieselben sein wie bei lachs-nigiri',
    () => Object.assign(thunfisch().handgriffe[0]!, { runden: 3 }),
  ],
  [
    'Rezept gurken-maki: Zutaten und Handgriffe vor Belag oder Füllung müssen dieselben sein wie bei lachs-maki',
    () => (gurkenMaki().zutaten[1]!.menge = 3),
  ],
  [
    'Rezept gurken-maki: Zutaten und Handgriffe vor Belag oder Füllung müssen dieselben sein wie bei lachs-maki',
    () => Object.assign(gurkenMaki().handgriffe[1]!, { noetig: 50 }),
  ],
])('ein Fehler, den nur beide Dateien zusammen zeigen: %s', (meldung, aendere) => {
  aendere();
  expect(pruefeVerweise(daten).fehler).toEqual([meldung]);
});

test('ein Werkstück zählt nicht als Modell, auch wenn es kein Modell dieses Namens gibt', () => {
  daten.modelle = [];
  const namen = pruefeVerweise(daten).fehlendeModelle.map((zeile) => zeile.split(' ')[0]);
  for (const werkstueck of ['nigiri', 'reisballen', 'maki-bluete']) expect(namen).not.toContain(werkstueck);
});

test('ein Teil mit fassungNach braucht ein Modell je Note, ein Teil ohne nur das eine', () => {
  nigiri().werkstuecke = { nigiri: [{ modell: 'ballen', fassungNach: 'reis-formen' }, { modell: 'scheibe' }] };
  expect(neuOhneModell().filter((zeile) => zeile.includes('werkstuecke'))).toEqual([
    'ballen-eigenwillig (rezepte/lachs-nigiri: werkstuecke.nigiri)',
    'ballen-ordentlich (rezepte/lachs-nigiri: werkstuecke.nigiri)',
    'ballen-sauber (rezepte/lachs-nigiri: werkstuecke.nigiri)',
    'scheibe (rezepte/lachs-nigiri: werkstuecke.nigiri)',
  ]);
});

test.each<[string, () => void]>([
  ['balancing: teller.modell', () => (daten.balancing.teller.modell = 'tippfehler')],
  ['balancing: zutatenreihe.plaetze', () => (daten.balancing.zutatenreihe.plaetze[2]!.modell = 'tippfehler')],
  ['balancing: lager.tuer.modell', () => (daten.balancing.lager.tuer.modell = 'tippfehler')],
  ['balancing: lager.regal.modell', () => (daten.balancing.lager.regal.modell = 'tippfehler')],
  ['zutaten: reis.regal', () => (zutat('reis').regal.modell = 'tippfehler')],
  ['zutaten: reis.unterlage', () => (zutat('reis').unterlage.modell = 'tippfehler')],
  ['zutaten: reis.modell', () => (zutat('reis').modell = 'tippfehler')],
  ['zutaten: lachs.schneiden.block', () => (zutat('lachs').schneiden!.block.modell = 'tippfehler')],
  ['zutaten: lachs.schneiden.faecher', () => (zutat('lachs').schneiden!.faecher.modell = 'tippfehler')],
  ['zutaten: lachs.fuellstaende', () => (zutat('lachs').fuellstaende[1]!.modell = 'tippfehler')],
  ['balancing: ablage.modell', () => (daten.balancing.ablage.modell = 'tippfehler')],
  ['balancing: gaeste.arten', () => daten.balancing.gaeste.arten.push('tippfehler')],
  ['rezepte/lachs-nigiri: ergibt.modell', () => (nigiri().ergibt.modell = 'tippfehler')],
  ['rezepte/lachs-nigiri: reis-formen.stufen', () => (handgriff('kreisen').stufen[1]!.modell = 'tippfehler')],
  ['rezepte/lachs-nigiri: andruecken.aufbau', () => (handgriff('tippen').aufbau[0]!.modell = 'tippfehler')],
  ['rezepte/lachs-nigiri: fisch-auflegen.gegenstand', () => (handgriff('ablegen').gegenstand = 'tippfehler')],
  ['rezepte/lachs-nigiri: werkstuecke.nigiri', () => (nigiri().werkstuecke.nigiri![1]!.modell = 'tippfehler')],
  ['rezepte/lachs-maki: reis-verteilen.haufen', () => (handgriff('ausstreichen', maki()).haufen = 'tippfehler')],
  ['rezepte/lachs-maki: rollen.rolle', () => (handgriff('rollen', maki()).rolle = 'tippfehler')],
  ['rezepte/lachs-maki: schneiden.schnitte', () => (rollenschnitte()[1]!.modell = 'tippfehler')],
  [
    'rezepte/lachs-maki: rollen.wird; rezepte/lachs-maki: schneiden.schnitte',
    () => (handgriff('rollen', maki()).wird = rollenschnitte()[0]!.modell = 'tippfehler'),
  ],
])('ein Tippfehler im Modell erscheint mit seiner Fundstelle: %s', (stelle, vertippe) => {
  vertippe();
  // Das Schema allein merkt es nicht.
  Balancing.parse(daten.balancing);
  Zutaten.parse(daten.zutaten);
  for (const rezept of daten.rezepte) Rezept.parse(rezept);
  expect(neuOhneModell()).toContain(`tippfehler (${stelle})`);
  expect(pruefeVerweise(daten).fehler).toEqual([]);
});

test('ein Modell, das an mehreren Stellen fehlt, steht einmal da, mit allen Fundstellen', () => {
  daten.balancing.ablage.modell = 'tippfehler';
  daten.balancing.teller.modell = 'tippfehler';
  expect(neuOhneModell()).toContain('tippfehler (balancing: teller.modell; balancing: ablage.modell)');
});
