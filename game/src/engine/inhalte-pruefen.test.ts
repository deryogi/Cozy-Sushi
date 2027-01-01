import { beforeEach, expect, test } from 'vitest';
import { type Datenbestand, leseDatenbestand, pruefeVerweise } from '../../tools/inhalte-lesen.ts';
import { Balancing, type Handgriff, Rezept } from '../schema/index.ts';

/** Prüft „Inhalte prüfen" mit veränderten Daten. Dass die echten stimmen, prüft `game/tests/inhalte.test.ts`. */
const echt = leseDatenbestand();
let daten: Datenbestand;
beforeEach(() => {
  daten = structuredClone(echt);
});

const nigiri = () => daten.rezepte.find((r) => r.id === 'lachs-nigiri')!;
function handgriff<G extends Handgriff['geste']>(geste: G) {
  return nigiri().handgriffe.find((h): h is Extract<Handgriff, { geste: G }> => h.geste === geste)!;
}
/** Nur, was durch die Änderung dazukam: Welche Modelle gerade wirklich fehlen, ändert sich laufend. */
function neuOhneModell() {
  const vorher = pruefeVerweise(echt).fehlendeModelle;
  return pruefeVerweise(daten).fehlendeModelle.filter((zeile) => !vorher.includes(zeile));
}

test('ein Knopf ohne Text ist ein Fehler', () => {
  delete daten.texte['knopf.lachs-nigiri'];
  expect(pruefeVerweise(daten).fehler).toEqual(['Text "knopf.lachs-nigiri" fehlt']);
});

test('ein Knopf für ein unbekanntes Rezept ist ein Fehler, auch wenn es einen Platz auf der Ablage und einen Text hat', () => {
  daten.balancing.vorDemChef.knoepfe.push({ rezept: 'thunfisch', ort: [0, 0] });
  daten.balancing.ablage.plaetze.push({ rezept: 'thunfisch', stuecke: [[0, 0]] });
  daten.texte['knopf.thunfisch'] = 'Thunfisch machen';
  Balancing.parse(daten.balancing); // Das Schema allein merkt es nicht.
  expect(pruefeVerweise(daten).fehler).toContain('balancing: vorDemChef.knoepfe: Rezept "thunfisch" fehlt');
});

test('ein Platz auf der Ablage für ein unbekanntes Rezept ist ein Fehler', () => {
  daten.balancing.ablage.plaetze.push({ rezept: 'thunfisch', stuecke: [[0, 0]] });
  expect(pruefeVerweise(daten).fehler).toEqual(['balancing: ablage.plaetze: Rezept "thunfisch" fehlt']);
});

test('ein Werkstück zählt nicht als Modell, auch wenn es kein Modell dieses Namens gibt', () => {
  daten.modelle = [];
  const namen = pruefeVerweise(daten).fehlendeModelle.map((zeile) => zeile.split(' ')[0]);
  expect(namen).not.toContain('nigiri');
  expect(namen).not.toContain('reisballen');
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
  ['balancing: vorDemChef.teller.modell', () => (daten.balancing.vorDemChef.teller.modell = 'tippfehler')],
  ['balancing: ablage.modell', () => (daten.balancing.ablage.modell = 'tippfehler')],
  ['balancing: gaeste.arten', () => daten.balancing.gaeste.arten.push('tippfehler')],
  ['rezepte/lachs-nigiri: ergibt.modell', () => (nigiri().ergibt.modell = 'tippfehler')],
  ['rezepte/lachs-nigiri: reis-formen.stufen', () => (handgriff('kreisen').stufen[1]!.modell = 'tippfehler')],
  ['rezepte/lachs-nigiri: reis-formen.aufbau', () => (handgriff('kreisen').aufbau[0]!.modell = 'tippfehler')],
  ['rezepte/lachs-nigiri: fisch-auflegen.gegenstand', () => (handgriff('ablegen').gegenstand = 'tippfehler')],
  ['rezepte/lachs-nigiri: werkstuecke.nigiri', () => (nigiri().werkstuecke.nigiri![1]!.modell = 'tippfehler')],
])('ein Tippfehler im Modell erscheint mit seiner Fundstelle: %s', (stelle, vertippe) => {
  vertippe();
  // Das Schema allein merkt es nicht.
  Balancing.parse(daten.balancing);
  Rezept.parse(nigiri());
  expect(neuOhneModell()).toContain(`tippfehler (${stelle})`);
  expect(pruefeVerweise(daten).fehler).toEqual([]);
});

test('ein Modell, das an mehreren Stellen fehlt, steht einmal da, mit allen Fundstellen', () => {
  daten.balancing.ablage.modell = 'tippfehler';
  daten.balancing.vorDemChef.teller.modell = 'tippfehler';
  expect(neuOhneModell()).toContain('tippfehler (balancing: vorDemChef.teller.modell; balancing: ablage.modell)');
});
