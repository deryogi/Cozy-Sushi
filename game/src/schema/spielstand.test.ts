import { describe, expect, test } from 'vitest';
import { type Lage, lage, Spielstand } from './index.ts';

type Platz = Spielstand['plaetze'][number];
type Durchgang = NonNullable<Spielstand['durchgang']>;
type VorDemChef = NonNullable<Spielstand['vorDemChef']>;

const leer: Platz = { zustand: 'leer', gastIn: null };
const wartet: Platz = { zustand: 'wartet', rezept: 'lachs-nigiri', gast: 'katze' };
const bedient: Platz = { zustand: 'bedient', rezept: 'lachs-maki', gast: 'frosch', qualitaet: 88, blueten: 2, seit: 0.5 };

const gerade: Durchgang['handgriffe'][number] = { von: 'spieler', note: 'sauber', versatz: [0, 0] };
const schief: Durchgang['handgriffe'][number] = { von: 'spieler', note: 'eigenwillig', versatz: [-2.4, 3.2] };
const durchgang: Durchgang = { sushi: 'nigiri', rezept: 'lachs-nigiri', handgriffe: [gerade], zwischenstand: null, seit: 0 };
const geholt: NonNullable<Spielstand['geholt']> = { zutat: 'lachs', schnitte: 3, angeschnitten: null };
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
    zutatenreihe: [null, null, null],
    regalOffen: false,
    geholt: null,
    durchgang: null,
    vorDemChef: null,
    ablauf: null,
    ablage: [],
    bekannteRezepte: [],
    bekannteZutaten: [],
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
    ['umlegen', { durchgang, ablauf: { art: 'umlegen', seit } }],
    ['blueten', { vorDemChef: fertig, ablauf: { art: 'blueten', seit } }],
    ['ablageHerein', { vorDemChef: fertig, ablauf: { art: 'ablageHerein', seit } }],
    ['bereit', { vorDemChef: fertig }],
    ['tellerHinaus', { ablauf: { art: 'tellerHinaus', seit } }],
    ['regalAuf', { regalOffen: true, ablauf: { art: 'regalAuf', seit } }],
    ['regal', { regalOffen: true }],
    ['regalZu', { ablauf: { art: 'regalZu', seit } }],
    ['regalZu', { geholt, ablauf: { art: 'regalZu', seit } }],
    ['geholt', { geholt }],
    ['nachruecken', { geholt, ablauf: { art: 'nachruecken', seit } }],
    ['faechern', { geholt, ablauf: { art: 'faechern', seit } }],
    ['eingeraeumt', { geholt, ablauf: { art: 'eingeraeumt', seit } }],
  ];

  test.each(faelle)('"%s" ist ein gültiger Stand und bleibt beim Speichern gleich', (erwartet, aenderung) => {
    expect(gespeichertUndGeladen(stand(aenderung)).data).toEqual(stand(aenderung));
    expect(lage(stand(aenderung))).toBe(erwartet);
  });

  test('vor dem Chef geschieht immer nur eines', () => {
    const felder: Partial<Spielstand>[] = [{ durchgang }, { vorDemChef: fertig }, { geholt }, { regalOffen: true }];
    for (const eines of felder) {
      for (const anderes of felder) expect(laedt(stand({ ...eines, ...anderes })), JSON.stringify([eines, anderes])).toBe(eines === anderes);
    }
  });

  test('ein Ablauf passt zu dem, was vor dem Chef geschieht', () => {
    const passt: Record<NonNullable<Spielstand['ablauf']>['art'], string[]> = {
      uebergang: ['durchgang'],
      umlegen: ['durchgang'],
      blueten: ['vorDemChef'],
      ablageHerein: ['vorDemChef'],
      tellerHinaus: ['nichts'],
      regalAuf: ['regalOffen'],
      regalZu: ['nichts', 'geholt'],
      nachruecken: ['geholt'],
      faechern: ['geholt'],
      eingeraeumt: ['geholt'],
    };
    const gefuellt = { nichts: {}, durchgang: { durchgang }, vorDemChef: { vorDemChef: fertig }, geholt: { geholt }, regalOffen: { regalOffen: true } };
    for (const [art, erwartet] of Object.entries(passt)) {
      const gueltig = Object.entries(gefuellt).filter(([, was]) => laedt({ ...stand(was), ablauf: { art, seit } }));
      expect(gueltig.map(([name]) => name).sort(), art).toEqual([...erwartet].sort());
    }
    expect(laedt({ ...stand({ vorDemChef: fertig }), ablauf: { art: 'zumRuheplatz', seit } })).toBe(false);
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

describe('Zutaten', () => {
  const reis = { zutat: 'reis', menge: 20 };
  const mitReihe = (...zutatenreihe: unknown[]) => laedt({ ...stand(), zutatenreihe });

  test('je Platz liegt eine Zutat mit ihrer Menge darin, leer ist null', () => {
    expect(mitReihe(null, reis, { zutat: 'lachs', menge: 1 })).toBe(true);
    expect(mitReihe(null, reis, null, null, null)).toBe(true);
    for (const menge of [0, -1, 1.5]) expect(mitReihe({ ...reis, menge }), `${menge}`).toBe(false);
  });

  test('keine Zutat belegt zwei Schüsseln', () => {
    expect(mitReihe(reis, null, { ...reis, menge: 3 })).toBe(false);
  });

  test('an der geholten Zutat stehen die fertigen Schnitte und wie weit der laufende ist', () => {
    const mit = (aenderung: object) => laedt({ ...stand(), geholt: { ...geholt, ...aenderung } });
    expect(mit({ schnitte: 0, angeschnitten: { von: 0.2, bis: 0.7, abstandssumme: 1.5 } })).toBe(true);
    for (const falsch of [{ schnitte: -1 }, { schnitte: 1.5 }, { angeschnitten: undefined }, { zutat: undefined }]) {
      expect(mit(falsch), JSON.stringify(falsch)).toBe(false);
    }
  });

  test('die Art des Sushis steht von Anfang an fest, die Sorte darf noch offen sein', () => {
    expect(laedt(mitDurchgang({ rezept: null }))).toBe(true);
    expect(laedt(mitDurchgang({ rezept: undefined }))).toBe(false);
    expect(laedt(mitDurchgang({ sushi: undefined }))).toBe(false);
    expect(laedt(mitFertigem({ rezept: null }))).toBe(false);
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

  test('beim Ausstreichen die bedeckten Kästchen, auch wenn der Haufen nur daliegt', () => {
    const ausstreichen = { geste: 'ausstreichen', bedeckt: [0, 59], wegInnen: 30, wegAussen: 2.5 };
    expect(laedt(mitZwischenstand(ausstreichen))).toBe(true);
    expect(laedt(mitZwischenstand({ ...ausstreichen, bedeckt: [], wegInnen: 0, wegAussen: 0 }))).toBe(true);
    expect(laedt(mitZwischenstand({ ...ausstreichen, bedeckt: undefined }))).toBe(false);
  });

  test('beim Schneiden der Abstand je fertigem Schnitt und wie weit der laufende ist', () => {
    const linie = { geste: 'linie', abstaende: [2.5, 0], angeschnitten: { von: 0.2, bis: 0.7, abstandssumme: 1.5 } };
    expect(laedt(mitZwischenstand(linie))).toBe(true);
    expect(laedt(mitZwischenstand({ ...linie, abstaende: [], angeschnitten: null }))).toBe(true);
    for (const feld of ['abstaende', 'angeschnitten']) {
      expect(laedt(mitZwischenstand({ ...linie, [feld]: undefined })), `ohne ${feld}`).toBe(false);
    }
    expect(laedt(mitZwischenstand({ geste: 'linie', linien: [] }))).toBe(false);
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
      { rezept: 'lachs-maki', qualitaet: 88 },
      { rezept: 'lachs-nigiri', qualitaet: 94 },
      { rezept: 'lachs-maki', qualitaet: 50 },
    ];
    expect(gespeichertUndGeladen(stand({ ablage })).data?.ablage).toEqual(ablage);
    expect(laedt({ ...stand(), ablage: [{ rezept: 'lachs-nigiri' }] })).toBe(false);
  });
});
