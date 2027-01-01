import { describe, expect, test } from 'vitest';
import { type Lage, lage, Spielstand } from './index.ts';

type Platz = Spielstand['plaetze'][number];
type Durchgang = NonNullable<Spielstand['durchgang']>;
type VorDemChef = NonNullable<Spielstand['vorDemChef']>;

const leer: Platz = { zustand: 'leer', gastIn: null };
const wartet: Platz = { zustand: 'wartet', rezept: 'lachs-nigiri', gast: 'katze' };
const bedient: Platz = { zustand: 'bedient', rezept: 'gurken-maki', gast: 'frosch', qualitaet: 88, blueten: 2, seit: 0.5 };

const gerade: Durchgang['handgriffe'][number] = { von: 'spieler', note: 'sauber', versatz: [0, 0] };
const schief: Durchgang['handgriffe'][number] = { von: 'spieler', note: 'eigenwillig', versatz: [-2.4, 3.2] };
const durchgang: Durchgang = { rezept: 'lachs-nigiri', handgriffe: [gerade], zwischenstand: null, seit: 0 };
const fertig: VorDemChef = {
  rezept: 'lachs-nigiri',
  stuecke: 1,
  handgriffe: [gerade, schief, gerade, gerade],
  qualitaet: 88,
  stufe: 'schoener-teller',
  blueten: 2,
};

function stand(aenderung: Partial<Spielstand> = {}): Spielstand {
  return {
    version: 1,
    zufall: 1,
    tellerzaehler: 0,
    zuletztServiert: null,
    plaetze: [leer, leer],
    durchgang: null,
    vorDemChef: null,
    ablauf: null,
    ablage: [],
    bekannteRezepte: [],
    kenntAblage: false,
    ...aenderung,
  };
}

/** Prüft wie beim Laden: aus dem gespeicherten JSON, auch mit Daten, die der Typ nicht zulässt. */
const gespeichertUndGeladen = (daten: unknown) => Spielstand.safeParse(JSON.parse(JSON.stringify(daten)));
const laedt = (daten: unknown) => gespeichertUndGeladen(daten).success;

const mitPlatz = (platz: object) => ({ ...stand(), plaetze: [platz] });
const mitDurchgang = (aenderung: object) => ({ ...stand(), durchgang: { ...durchgang, ...aenderung } });
const mitZwischenstand = (zwischenstand: object) => mitDurchgang({ zwischenstand });
const mitFertigem = (aenderung: object) => ({ ...stand(), vorDemChef: { ...fertig, ...aenderung } });

describe('Lage', () => {
  const seit = 0.2;
  const faelle: [Lage, Partial<Spielstand>][] = [
    ['frei', {}],
    ['uebergang', { durchgang, ablauf: { art: 'uebergang', seit } }],
    ['handgriff', { durchgang }],
    ['blueten', { vorDemChef: fertig, ablauf: { art: 'blueten', seit } }],
    ['zumRuheplatz', { vorDemChef: fertig, ablauf: { art: 'zumRuheplatz', seit } }],
    ['bereit', { vorDemChef: fertig }],
    ['tellerHinaus', { ablauf: { art: 'tellerHinaus', seit } }],
  ];

  test.each(faelle)('"%s" ist ein gültiger Stand und bleibt beim Speichern gleich', (erwartet, aenderung) => {
    expect(gespeichertUndGeladen(stand(aenderung)).data).toEqual(stand(aenderung));
    expect(lage(stand(aenderung))).toBe(erwartet);
  });

  test('solange vor dem Chef etwas liegt, läuft kein Durchgang', () => {
    expect(laedt(stand({ durchgang, vorDemChef: fertig }))).toBe(false);
  });

  test('ein Ablauf passt zu dem, was vor dem Chef geschieht', () => {
    for (const art of ['uebergang', 'blueten', 'zumRuheplatz', 'tellerHinaus'] as const) {
      const gueltig = [{}, { durchgang }, { vorDemChef: fertig }].filter((was) => laedt(stand({ ...was, ablauf: { art, seit } })));
      expect(gueltig, art).toHaveLength(1);
    }
    expect(laedt(stand({ durchgang, ablauf: { art: 'uebergang', seit: -0.1 } }))).toBe(false);
  });
});

describe('Plätze', () => {
  test.each([2, 3, 4, 12])('ein Stand mit %i Hockern ist gültig und bleibt beim Speichern gleich', (anzahl) => {
    const plaetze = Array.from({ length: anzahl }, (_, i) => [wartet, leer, bedient][i % 3]!);
    expect(gespeichertUndGeladen(stand({ plaetze })).data).toEqual(stand({ plaetze }));
  });

  test.each([
    ['wartet', wartet],
    ['bedient', bedient],
  ])('bei "%s" steht fest, welcher Gast dasitzt', (_, platz) => {
    expect(laedt(mitPlatz(platz))).toBe(true);
    expect(laedt(mitPlatz({ ...platz, gast: undefined }))).toBe(false);
    expect(laedt(mitPlatz({ ...platz, gast: 'Die Katze' }))).toBe(false);
  });

  test('bei bedienten Plätzen stehen die Blüten fest, eine ganze Zahl ab 0', () => {
    expect(laedt(mitPlatz({ ...bedient, blueten: 0 }))).toBe(true);
    expect(laedt(mitPlatz({ ...bedient, blueten: undefined }))).toBe(false);
    expect(laedt(mitPlatz({ ...bedient, blueten: -1 }))).toBe(false);
    expect(laedt(mitPlatz({ ...bedient, blueten: 1.5 }))).toBe(false);
  });
});

describe('Durchgang', () => {
  test('er gehört zu keinem Platz, und den alten Teller gibt es nicht mehr', () => {
    expect(laedt(mitDurchgang({}))).toBe(true);
    expect(laedt(mitDurchgang({ platz: 0 }))).toBe(false);
    expect(laedt({ ...stand(), teller: null })).toBe(false);
  });

  test('je fertigem Handgriff steht fest, wer ihn gemacht hat, wie gut und wie weit daneben', () => {
    expect(laedt(mitDurchgang({ handgriffe: [gerade, schief] }))).toBe(true);
    for (const feld of ['von', 'note', 'versatz']) {
      expect(laedt(mitDurchgang({ handgriffe: [{ ...gerade, [feld]: undefined }] })), `ohne ${feld}`).toBe(false);
    }
    expect(laedt(mitDurchgang({ handgriffe: [{ ...gerade, versatz: 4 }] }))).toBe(false);
  });

  test('in Phase 1 macht jeden Handgriff der Spieler', () => {
    expect(laedt(mitDurchgang({ handgriffe: [{ ...gerade, von: 'chef' }] }))).toBe(false);
  });

  test('Noten ohne Urheber werden nicht angenommen', () => {
    expect(laedt(mitDurchgang({ noten: ['sauber'] }))).toBe(false);
  });
});

describe('Zwischenstand', () => {
  test('beim Reisformen der gekreiste Winkel, die Drehung mit Richtung und die Messwerte', () => {
    const kreisen = { geste: 'kreisen', winkel: 450.5, drehung: -90, abstandssumme: 120, strecke: 90 };
    expect(laedt(mitZwischenstand(kreisen))).toBe(true);
    for (const feld of ['winkel', 'drehung', 'abstandssumme', 'strecke']) {
      expect(laedt(mitZwischenstand({ ...kreisen, [feld]: undefined })), `ohne ${feld}`).toBe(false);
    }
    expect(laedt(mitZwischenstand({ ...kreisen, volleRunden: 1 }))).toBe(false);
    expect(laedt(mitZwischenstand({ ...kreisen, beruehrt: [0] }))).toBe(false);
  });

  test('beim Andrücken je Markierung der Abstand, offen ist null', () => {
    expect(laedt(mitZwischenstand({ geste: 'tippen', abstaende: [3.5, null] }))).toBe(true);
    expect(laedt(mitZwischenstand({ geste: 'tippen' }))).toBe(false);
  });

  test('beim Rollen der Weg und eine Summe der seitlichen Bewegung, links negativ', () => {
    const rollen = { geste: 'rollen', weg: 20, seitlich: -7.5 };
    expect(laedt(mitZwischenstand(rollen))).toBe(true);
    expect(laedt(mitZwischenstand({ ...rollen, seitlich: undefined }))).toBe(false);
    expect(laedt(mitZwischenstand({ ...rollen, seitlichJeAbschnitt: [-7.5] }))).toBe(false);
  });
});

describe('Fertiges', () => {
  test('vor dem Chef liegt mindestens ein Stück, mit allem, was Bild und Blüten brauchen', () => {
    expect(laedt(mitFertigem({}))).toBe(true);
    expect(laedt(mitFertigem({ stuecke: 8 }))).toBe(true);
    expect(laedt(mitFertigem({ stuecke: 0 }))).toBe(false);
    expect(laedt(mitFertigem({ blueten: 0 }))).toBe(true);
    for (const feld of ['rezept', 'stuecke', 'handgriffe', 'qualitaet', 'stufe', 'blueten']) {
      expect(laedt(mitFertigem({ [feld]: undefined })), `ohne ${feld}`).toBe(false);
    }
  });

  test('die Ablage hält je Stück Sorte und Qualität und behält die Reihenfolge', () => {
    const ablage = [
      { rezept: 'gurken-maki', qualitaet: 88 },
      { rezept: 'lachs-nigiri', qualitaet: 94 },
      { rezept: 'gurken-maki', qualitaet: 50 },
    ];
    expect(gespeichertUndGeladen(stand({ ablage })).data?.ablage).toEqual(ablage);
    expect(laedt({ ...stand(), ablage: [{ rezept: 'lachs-nigiri' }] })).toBe(false);
  });
});
