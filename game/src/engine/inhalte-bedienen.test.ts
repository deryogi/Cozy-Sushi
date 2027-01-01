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
    'balancing: gaeste.ersteBestellungen.0: 3 Stück nigiri, auf das Servierbrett passen 2',
    () => (gaeste().ersteBestellungen = [[{ rezept: 'lachs-nigiri', stuecke: 3 }]]),
  ],
  [
    // Zwei Sorten derselben Art teilen sich die Orte.
    'balancing: gaeste.ersteBestellungen.0: 7 Stück maki, auf das Servierbrett passen 6',
    () => {
      daten.rezepte.push({ ...structuredClone(rezept('lachs-maki')), id: 'gurken-maki' });
      daten.texte['rezept.gurken-maki'] = 'Gurken-Maki';
      gaeste().ersteBestellungen = [[{ rezept: 'lachs-maki', stuecke: 4 }, { rezept: 'gurken-maki', stuecke: 3 }]];
    },
  ],
  [
    'Szene theke: 2 plaetze für 3 Hocker aus balancing: gaeste.hocker',
    () => gaeste().hocker.push(structuredClone(gaeste().hocker[0]!)),
  ],
  ['Modell fehlt: tippfehler (balancing: gaeste.arten)', () => gaeste().arten.push('tippfehler')],
  ['Modell fehlt: tippfehler (balancing: gaeste.servierbrett.modell)', () => (gaeste().servierbrett.modell = 'tippfehler')],
  ['Modell fehlt: tippfehler (balancing: gaeste.servierbrett.schale)', () => (gaeste().servierbrett.schale.modell = 'tippfehler')],
  ['Modell fehlt: tippfehler (rezepte/lachs-nigiri: ergibt.bild)', () => (rezept('lachs-nigiri').ergibt.bild = 'tippfehler')],
])('ein Fehler, den das Schema allein nicht merkt: %s', (meldung, aendere) => {
  aendere();
  Balancing.parse(daten.balancing);
  for (const eines of daten.rezepte) Rezept.parse(eines);
  expect(neueFehler()).toEqual([meldung]);
});

test('eine Bestellung, die das Servierbrett genau füllt, und mehr Plätze als Hocker sind in Ordnung', () => {
  gaeste().ersteBestellungen = [[{ rezept: 'lachs-nigiri', stuecke: 2 }, { rezept: 'lachs-maki', stuecke: 6 }]];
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
