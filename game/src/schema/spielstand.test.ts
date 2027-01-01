import { describe, expect, test } from 'vitest';
import { type Lage, lage, type Platz, Spielstand, zwischenDurchgaengen } from './index.ts';

type Sitzt = Extract<Platz, { zustand: 'sitzt' }>;
type Stueck = Sitzt['stuecke'][number];
type Durchgang = NonNullable<Spielstand['durchgang']>;
type VorDemChef = NonNullable<Spielstand['vorDemChef']>;

const leer: Platz = { zustand: 'leer', teller: null, gastIn: null };
const nigiri: Stueck = { rezept: 'lachs-nigiri', qualitaet: 94, anteil: null, ankunftIn: 0, gegessen: false };
const maki: Stueck = { ...nigiri, rezept: 'lachs-maki', qualitaet: 88 };
const gast = 'gast-katze';
/** Möchte 1 Nigiri und 2 Maki. */
const sitzt: Sitzt = {
  zustand: 'sitzt',
  gast,
  teller: 'frisch',
  bestellung: [{ rezept: 'lachs-nigiri', stuecke: 1 }, { rezept: 'lachs-maki', stuecke: 2 }],
  stuecke: [],
  isst: null,
  pause: null,
};

const gerade: Durchgang['handgriffe'][number] = { von: 'spieler', note: 'sauber', versatz: [0, 0] };
const schief: Durchgang['handgriffe'][number] = { von: 'spieler', note: 'eigenwillig', versatz: [-2.4, 3.2] };
const durchgang: Durchgang = { sushi: 'nigiri', rezept: 'lachs-nigiri', handgriffe: [gerade], zwischenstand: null, seit: 0 };
const geholt: NonNullable<Spielstand['geholt']> = { zutat: 'lachs', schnitte: 3, angeschnitten: null };
const fertig: VorDemChef = {
  rezept: 'lachs-nigiri',
  stuecke: 1,
  handgriffe: [gerade, schief, gerade],
  qualitaet: 83,
};

function stand(aenderung: Partial<Spielstand> = {}): Spielstand {
  return {
    version: 1,
    zufall: 1,
    geld: 0,
    plaetze: [leer, leer],
    eingangFreiIn: 0,
    bisherBestellt: 0,
    letzteBestellung: null,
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
    kenntServieren: false,
    kenntAbkassieren: false,
    kenntHinstellen: false,
    kenntAbraeumen: false,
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
    ['bereit', { vorDemChef: fertig }],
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

  test('Ablage und Tür stehen nur da, wenn der Spieler nichts in Arbeit hat', () => {
    for (const [name, aenderung] of faelle) {
      const erwartet = name === 'frei' || name === 'bereit';
      expect(zwischenDurchgaengen(stand(aenderung)), name).toBe(erwartet);
    }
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
    for (const alt of ['blueten', 'ablageHerein', 'tellerHinaus']) {
      for (const was of Object.values(gefuellt)) expect(laedt({ ...stand(was), ablauf: { art: alt, seit } }), alt).toBe(false);
    }
    expect(laedt(stand({ durchgang, ablauf: { art: 'uebergang', seit: -0.1 } }))).toBe(false);
  });
});

describe('Plätze', () => {
  const gegessen = { ...nigiri, gegessen: true };
  const gleitet = { ...maki, ankunftIn: 0.4 };
  const falsch = { ...nigiri, anteil: 20 };
  const staende: [string, Platz][] = [
    ['leer, der nächste kommt bald', { zustand: 'leer', teller: null, gastIn: 7.25 }],
    ['leer, der benutzte Teller hält den nächsten auf', { zustand: 'leer', teller: 'benutzt', gastIn: 0 }],
    ['leer, für den nächsten steht schon ein Teller da', { ...leer, teller: 'frisch' }],
    ['leer, es kommt erst nach dem ersten Servieren jemand', leer],
    ['kommt', { zustand: 'kommt', gast, teller: null, seit: 1.2 }],
    ['sitzt und hat noch nichts', sitzt],
    ['sitzt und hat noch keinen Teller', { ...sitzt, teller: null }],
    ['isst, ein Stück gleitet noch', { ...sitzt, stuecke: [gegessen, maki, gleitet], isst: { stueck: 1, seit: 2.9 } }],
    ['freut sich mitten im Stück', { ...sitzt, stuecke: [gegessen, maki, maki], isst: { stueck: 1, seit: 1 }, pause: { art: 'freut', blueten: 3, seit: 0.5 } }],
    ['isst erst das Angefangene, dann das Falsche', { ...sitzt, stuecke: [nigiri, { ...falsch, ankunftIn: 0.1 }], isst: { stueck: 0, seit: 1 } }],
    ['blockiert, Bestelltes liegt noch da', { ...sitzt, stuecke: [maki, { ...falsch, gegessen: true }], pause: { art: 'blockiert', seit: 9.5 } }],
    ['zahlt', { zustand: 'zahlt', gast, teller: 'frisch', preis: 60, trinkgeld: 15 }],
    ['geht, der Eingang ist erst später frei', { zustand: 'geht', gast, teller: 'benutzt', seit: 0.6, aufstehenNach: 0.8 }],
    ['geht, sein Teller ist schon abgeräumt', { zustand: 'geht', gast, teller: null, seit: 0.6, aufstehenNach: 0.5 }],
  ];

  test.each(staende)('%s: gültig und beim Speichern gleich', (_, platz) => {
    expect(gespeichertUndGeladen(stand({ plaetze: [platz, leer] })).data).toEqual(stand({ plaetze: [platz, leer] }));
  });

  test.each([1, 3, 12])('ein Stand mit %i Hockern ist gültig', (anzahl) => {
    expect(laedt(stand({ plaetze: Array(anzahl).fill(sitzt) }))).toBe(true);
  });

  test('wer da ist, steht immer fest, und jedes Feld ist nötig', () => {
    for (const [name, platz] of staende) {
      for (const feld of Object.keys(platz)) expect(laedt(mitPlatz({ ...platz, [feld]: undefined })), `${name}, ohne ${feld}`).toBe(false);
      if (platz.zustand !== 'leer') expect(laedt(mitPlatz({ ...platz, gast: 'Die Katze' })), name).toBe(false);
    }
  });

  test('benutzt ist ein Teller nur, wenn der Gast schon gezahlt hat', () => {
    for (const [name, platz] of staende) {
      const erwartet = platz.zustand === 'leer' || platz.zustand === 'geht';
      expect(laedt(mitPlatz({ ...platz, teller: 'benutzt' })), name).toBe(erwartet);
    }
    expect(laedt(mitPlatz({ zustand: 'zahlt', gast, teller: null, preis: 60, trinkgeld: 15 }))).toBe(false);
  });

  test('die alten Zustände und Felder gibt es nicht mehr', () => {
    expect(laedt(mitPlatz({ zustand: 'wartet', rezept: 'lachs-nigiri', gast }))).toBe(false);
    for (const alt of ['tellerzaehler', 'zuletztServiert']) expect(laedt({ ...stand(), [alt]: null }), alt).toBe(false);
  });

  const abgelehnt: [string, Partial<Sitzt>][] = [
    ['mehr als bestellt ohne Anteil', { stuecke: [nigiri, nigiri] }],
    ['Unbestelltes ohne Anteil', { stuecke: [{ ...maki, rezept: 'gurken-maki' }] }],
    ['gegessen, bevor es da ist', { stuecke: [{ ...gleitet, gegessen: true }] }],
    ['zwei Falsche zugleich', { stuecke: [falsch, falsch] }],
    ['ein Falsches ohne Preis', { stuecke: [{ ...falsch, anteil: 0 }] }],
    ['isst, was es nicht gibt', { stuecke: [nigiri], isst: { stueck: 1, seit: 0 } }],
    ['isst, was noch gleitet', { stuecke: [gleitet], isst: { stueck: 0, seit: 0 } }],
    ['isst, was schon weg ist', { stuecke: [gegessen], isst: { stueck: 0, seit: 0 } }],
    ['blockiert ohne falsches Stück', { stuecke: [gegessen], pause: { art: 'blockiert', seit: 0 } }],
    ['blockiert, bevor das Falsche gegessen ist', { stuecke: [falsch], pause: { art: 'blockiert', seit: 0 } }],
    ['blockiert und isst', { stuecke: [{ ...falsch, gegessen: true }, maki], isst: { stueck: 1, seit: 0 }, pause: { art: 'blockiert', seit: 0 } }],
    ['freut sich, obwohl etwas fehlt', { stuecke: [nigiri, maki], pause: { art: 'freut', blueten: 2, seit: 0 } }],
    ['freut sich, obwohl etwas gleitet', { stuecke: [nigiri, maki, gleitet], pause: { art: 'freut', blueten: 2, seit: 0 } }],
    ['keine Bestellung', { bestellung: [] }],
    ['ohne Teller schon etwas bekommen', { teller: null, stuecke: [gleitet] }],
  ];
  test.each(abgelehnt)('abgelehnt: %s', (_, aenderung) => {
    // Genau ein Grund, sonst belegt der Fall eine andere Regel als seine eigene.
    expect(gespeichertUndGeladen(mitPlatz({ ...sitzt, ...aenderung })).error?.issues).toHaveLength(1);
  });

  test('zwei Falsche nacheinander sind erlaubt', () => {
    expect(laedt(mitPlatz({ ...sitzt, stuecke: [{ ...falsch, gegessen: true }, falsch] }))).toBe(true);
  });

  test('Geld und Beträge sind ganze Pfötchen, nie unter 0', () => {
    for (const geld of [-1, 0.5]) {
      expect(laedt(stand({ geld })), `${geld}`).toBe(false);
      for (const feld of ['preis', 'trinkgeld']) {
        expect(laedt(mitPlatz({ zustand: 'zahlt', gast, teller: 'frisch', preis: 60, trinkgeld: 15, [feld]: geld })), `${feld} ${geld}`).toBe(false);
      }
    }
  });

  test('die letzte Bestellung steht fest, sobald es eine gab', () => {
    const letzteBestellung = sitzt.bestellung;
    expect(laedt(stand({ bisherBestellt: 3, letzteBestellung }))).toBe(true);
    expect(laedt(stand({ bisherBestellt: 3 }))).toBe(false);
    expect(laedt(stand({ letzteBestellung }))).toBe(false);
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

  test('beim Ausstreichen die bedeckten Kästchen, auch wenn der Finger noch keines bedeckt hat', () => {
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
  test('vor dem Chef liegt mindestens ein Stück, mit allem, was Bild, Gast und Ablage brauchen', () => {
    expect(laedt(mitFertigem({}))).toBe(true);
    expect(laedt(mitFertigem({ stuecke: 8 }))).toBe(true);
    expect(laedt(mitFertigem({ stuecke: 0 }))).toBe(false);
    for (const alt of ['stufe', 'blueten']) expect(laedt(mitFertigem({ [alt]: 2 })), alt).toBe(false);
    for (const feld of ['rezept', 'stuecke', 'handgriffe', 'qualitaet']) {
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
