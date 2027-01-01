import { beforeEach, expect, test } from 'vitest';
import { type Datenbestand, leseDatenbestand, pruefeVerweise } from '../../tools/inhalte-lesen.ts';
import { Balancing, Rezept } from '../schema/index.ts';

/** Was „Inhalte prüfen" fürs Bedienen verlangt, mit veränderten Daten: Bestellungen, Hocker und die Modelle dazu. */
const echt = leseDatenbestand();
let daten: Datenbestand;
beforeEach(() => {
  daten = structuredClone(echt);
});

const gaeste = () => daten.balancing.gaeste;
const rezept = (id: string) => daten.rezepte.find((eines) => eines.id === id)!;
/** Nur, was durch die Änderung dazukam. */
function neueFehler() {
  const vorher = pruefeVerweise(echt).fehler;
  return pruefeVerweise(daten).fehler.filter((zeile) => !vorher.includes(zeile));
}

test.each<[string, () => void]>([
  ['balancing: gaeste.ersteBestellungen.1: Rezept "tippfehler" fehlt', () => (gaeste().ersteBestellungen[1]![0]!.rezept = 'tippfehler')],
  ['balancing: gaeste.bestellungen.0: Rezept "tippfehler" fehlt', () => (gaeste().bestellungen[0]![1]!.rezept = 'tippfehler')],
  [
    'balancing: gaeste.ersteBestellungen.0: 3 lachs-nigiri passt nicht auf den Teller',
    () => (gaeste().ersteBestellungen = [[{ rezept: 'lachs-nigiri', stuecke: 3 }]]),
  ],
  [
    'Szene theke: 2 plaetze für 3 Hocker aus balancing: gaeste.hocker',
    () => gaeste().hocker.push(structuredClone(gaeste().hocker[0]!)),
  ],
  ['Modell fehlt: tippfehler (balancing: gaeste.arten)', () => gaeste().arten.push('tippfehler')],
  ['Modell fehlt: tippfehler (balancing: gaeste.teller.modell)', () => (gaeste().teller.modell = 'tippfehler')],
  ['Modell fehlt: tippfehler (balancing: gaeste.teller.benutzt)', () => (gaeste().teller.benutzt = 'tippfehler')],
  ['Modell fehlt: tippfehler (balancing: gaeste.teller.schale)', () => (gaeste().teller.schale.modell = 'tippfehler')],
  ['Modell fehlt: tippfehler (balancing: gaeste.stapel.modell)', () => (gaeste().stapel.modell = 'tippfehler')],
  ['Modell fehlt: tippfehler (balancing: muell.modell)', () => (daten.balancing.muell.modell = 'tippfehler')],
  ['Modell fehlt: tippfehler (balancing: muell.offen)', () => (daten.balancing.muell.offen = 'tippfehler')],
  ['Modell fehlt: tippfehler (rezepte/lachs-nigiri: ergibt.bild)', () => (rezept('lachs-nigiri').ergibt.bild = 'tippfehler')],
])('ein Fehler, den das Schema allein nicht merkt: %s', (meldung, aendere) => {
  aendere();
  Balancing.parse(daten.balancing);
  for (const eines of daten.rezepte) Rezept.parse(eines);
  expect(neueFehler()).toEqual([meldung]);
});

test('zwei Sorten derselben Art teilen sich die Plätze auf dem Teller', () => {
  daten.rezepte.push({ ...structuredClone(rezept('lachs-maki')), id: 'gurken-maki' });
  daten.texte['rezept.gurken-maki'] = 'Gurken-Maki';
  gaeste().ersteBestellungen = [[{ rezept: 'lachs-maki', stuecke: 4 }, { rezept: 'gurken-maki', stuecke: 3 }]];
  expect(neueFehler()).toEqual([
    'balancing: gaeste.ersteBestellungen.0: 4 lachs-maki, dann 3 gurken-maki passt nicht auf den Teller',
    'balancing: gaeste.ersteBestellungen.0: 3 gurken-maki, dann 4 lachs-maki passt nicht auf den Teller',
  ]);
});

test('eine Bestellung muss auf den Teller passen, egal welche Zeile der Spieler zuerst serviert', () => {
  // Liegt das Maki zuerst in der Mitte, ist für das Nigiri kein Platz mehr. Andersherum weicht es aus.
  gaeste().teller.plaetze = [
    { sushi: 'nigiri', stuecke: [[0, 0]] },
    { sushi: 'maki', stuecke: [[0, 0], [10, 0]] },
  ];
  gaeste().ersteBestellungen = [];
  const [einNigiri, einMaki] = [{ rezept: 'lachs-nigiri', stuecke: 1 }, { rezept: 'lachs-maki', stuecke: 1 }];
  gaeste().bestellungen = [[einNigiri, einMaki], [einMaki, einNigiri]];
  expect(neueFehler()).toEqual([
    'balancing: gaeste.bestellungen.0: 1 lachs-maki, dann 1 lachs-nigiri passt nicht auf den Teller',
    'balancing: gaeste.bestellungen.1: 1 lachs-maki, dann 1 lachs-nigiri passt nicht auf den Teller',
  ]);
});

test('eine Bestellung, die alle Plätze ihrer Art belegt, und mehr Sitze als Hocker sind in Ordnung', () => {
  gaeste().ersteBestellungen = gaeste().teller.plaetze.map(({ sushi, stuecke }) => [
    { rezept: daten.rezepte.find((eines) => eines.sushi === sushi)!.id, stuecke: stuecke.length },
  ]);
  gaeste().hocker.pop();
  expect(neueFehler()).toEqual([]);
});

test('die festen Bilder fehlen als Fehler, die anderen Haltungen der Gäste nur als Hinweis', () => {
  daten.modelle = [];
  const { fehler, fehlendeModelle } = pruefeVerweise(daten);
  for (const bild of ['bild-pfoetchen', 'bild-herz']) expect(fehler).toContain(`Modell fehlt: ${bild} (festes Bild)`);
  for (const haltung of ['gast-frosch-satt', 'gast-frosch-winkt', 'gast-katze-satt', 'gast-katze-winkt']) {
    expect(fehlendeModelle).toContain(`${haltung} (balancing: gaeste.arten, andere Haltung)`);
    expect(fehler.join()).not.toContain(haltung);
  }
});
