import { describe, expect, expectTypeOf, test } from 'vitest';
import { type Ereignis, Spielstand } from './index.ts';

type Platz = Spielstand['plaetze'][number];
type Teller = NonNullable<Spielstand['teller']>;

const leer: Platz = { zustand: 'leer', gastIn: null };
const wartet: Platz = { zustand: 'wartet', rezept: 'lachs-nigiri', gast: 'katze' };
const bedient: Platz = { zustand: 'bedient', rezept: 'gurken-maki', gast: 'frosch', qualitaet: 88, blueten: 2, seit: 0.5 };
const teller: Teller = { platz: 0, handgriffe: [{ von: 'spieler', note: 'sauber' }], zwischenstand: null };

function stand(aenderung: Partial<Spielstand> = {}): Spielstand {
  return {
    version: 1,
    zufall: 1,
    tellerzaehler: 0,
    zuletztServiert: null,
    plaetze: [wartet, leer],
    teller: null,
    bekannteRezepte: [],
    ...aenderung,
  };
}

/** Prüft wie beim Laden: aus dem gespeicherten JSON, auch mit Daten, die der Typ nicht zulässt. */
const laedt = (daten: unknown) => Spielstand.safeParse(JSON.parse(JSON.stringify(daten))).success;

const mitPlatz = (platz: object) => ({ ...stand(), plaetze: [platz] });
const mitTeller = (aenderung: object) => ({ ...stand(), teller: { ...teller, ...aenderung } });
const mitZwischenstand = (zwischenstand: object) => mitTeller({ zwischenstand });

describe('Plätze', () => {
  test.each([2, 3, 4, 12])('ein Stand mit %i Hockern ist gültig und bleibt beim Speichern gleich', (anzahl) => {
    const plaetze = Array.from({ length: anzahl }, (_, i) => [wartet, leer, bedient][i % 3]!);
    const gespeichert = stand({ plaetze, teller: { ...teller, platz: anzahl - 1 } });

    expect(Spielstand.parse(JSON.parse(JSON.stringify(gespeichert)))).toEqual(gespeichert);
  });

  test('der Platz des Tellers ist eine ganze Zahl ab 0', () => {
    expect(laedt(mitTeller({ platz: 40 }))).toBe(true);
    expect(laedt(mitTeller({ platz: -1 }))).toBe(false);
    expect(laedt(mitTeller({ platz: 0.5 }))).toBe(false);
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

describe('Teller', () => {
  test('je fertigem Handgriff steht fest, wer ihn gemacht hat', () => {
    expect(laedt(mitTeller({}))).toBe(true);
    expect(laedt(mitTeller({ handgriffe: [{ note: 'sauber' }] }))).toBe(false);
    expect(laedt(mitTeller({ handgriffe: [{ von: 'spieler' }] }))).toBe(false);
  });

  test('in Phase 1 macht jeden Handgriff der Spieler', () => {
    expect(laedt(mitTeller({ handgriffe: [{ von: 'chef', note: 'sauber' }] }))).toBe(false);
  });

  test('Noten ohne Urheber werden nicht angenommen', () => {
    expect(laedt(mitTeller({ noten: ['sauber'] }))).toBe(false);
  });
});

describe('Zwischenstand', () => {
  test('beim Reisformen der gekreiste Winkel mit den Messwerten', () => {
    const kreisen = { geste: 'kreisen', winkel: 450.5, abstandssumme: 120, strecke: 90 };

    expect(laedt(mitZwischenstand(kreisen))).toBe(true);
    expect(laedt(mitZwischenstand({ ...kreisen, winkel: undefined }))).toBe(false);
    expect(laedt(mitZwischenstand({ ...kreisen, volleRunden: 1 }))).toBe(false);
    expect(laedt(mitZwischenstand({ ...kreisen, beruehrt: [0] }))).toBe(false);
  });

  test('beim Rollen der Weg und eine Summe der seitlichen Bewegung, links negativ', () => {
    const rollen = { geste: 'rollen', weg: 20, seitlich: -7.5 };

    expect(laedt(mitZwischenstand(rollen))).toBe(true);
    expect(laedt(mitZwischenstand({ ...rollen, seitlich: undefined }))).toBe(false);
    expect(laedt(mitZwischenstand({ ...rollen, seitlichJeAbschnitt: [-7.5] }))).toBe(false);
  });
});

test('tellerFertig nennt die Blüten', () => {
  // Geprüft von "typen", nicht zur Laufzeit.
  expectTypeOf<Extract<Ereignis, { art: 'tellerFertig' }>['blueten']>().toEqualTypeOf<number>();
});
