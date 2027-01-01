import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Balancing, type Inhalte, lage, type Ort } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import { begonnen, beiHandgriff, fahre, legeAb, NIGIRI, tippe, zug } from './spielen.probe.ts';

const inhalte = leseInhalte();

function mit(aendere: (balancing: Balancing) => void): Inhalte {
  const daten = structuredClone(inhalte);
  aendere(daten.balancing);
  return daten;
}

// Jeder Wert wird verstellt. Stünde er fest im Code, bliebe das Verhalten gleich.
describe('die Zahlen kommen aus den Daten', () => {
  test('Greifradius und Schwebehöhe', () => {
    const daten = mit(({ gesten }) => {
      gesten.ablegenGreifradius = 3;
      gesten.ablegenSchwebehoehe = 25;
    });
    const spiel = beiHandgriff(daten, 'fisch-auflegen');

    spiel.eingabe({ art: 'aufsetzen', ort: [0, -26] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'aufsetzen', ort: [0, -27] });
    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [0, -2] });
  });

  test('Zielradius', () => {
    const spiel = beiHandgriff(
      mit(({ gesten }) => (gesten.ablegenZielradius = 5)),
      'fisch-auflegen',
    );

    expect(zug(spiel, [0, -30], [0, -6])).toEqual([]);
    expect(spiel.stand.durchgang?.zwischenstand).toEqual({ geste: 'ablegen', ort: [0, 4] });
  });

  test('Grenzwerte und Versatz beim Ablegen', () => {
    const daten = mit((balancing) => {
      balancing.grenzwerte.ablegen = { sauber: 1, ordentlich: 2 };
      balancing.versatz.auflegen = { ordentlich: 5, eigenwillig: 7 };
    });
    const spiel = beiHandgriff(daten, 'fisch-auflegen');
    legeAb(daten, spiel, [0, -30], [3, 10]);

    expect(spiel.stand.durchgang?.handgriffe[1]).toEqual({ von: 'spieler', note: 'eigenwillig', versatz: [7, 0] });
  });

  test('Tippradius und Grenzwerte beim Tippen', () => {
    const daten = mit((balancing) => {
      balancing.gesten.tippenRadius = 3;
      balancing.grenzwerte.tippen = { sauber: 1, ordentlich: 2 };
    });
    const spiel = beiHandgriff(daten, 'andruecken');

    expect(tippe(spiel, [-10, 3.5])).toEqual([]);
    tippe(spiel, [-10, 3]);
    expect(tippe(spiel, [10, 3])[1]).toMatchObject({ note: 'eigenwillig' });
  });

  test('tote Zone und Höchstabstand beim Kreisen', () => {
    const daten = mit(({ gesten }) => {
      gesten.kreisenToteZone = 10;
      gesten.kreisenHoechstabstand = 2;
    });
    const spiel = begonnen(daten);

    fahre(spiel, [[9, 0], [9, 5]]);
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
    fahre(spiel, [[30, 0], [31, 0]]);
    expect(spiel.stand.durchgang?.zwischenstand).toMatchObject({ abstandssumme: 2, strecke: 1 });
  });

  test('Dauer des Übergangs', () => {
    const spiel = erzeugeSpiel(
      mit(({ ablauf }) => (ablauf.uebergang = 2)),
      null,
      1,
    );
    spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI });
    spiel.vergehen(1.9);
    expect(lage(spiel.stand)).toBe('uebergang');
    spiel.vergehen(0.1);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('Dauern nach dem Anrichten', () => {
    const daten = mit(({ ablauf }) => {
      ablauf.bluetenAbstand = 1;
      ablauf.bluetenStehen = 2;
      ablauf.tellerGleitet = 4;
    });
    const spiel = beiHandgriff(daten, 'anrichten');
    legeAb(daten, spiel, [0, -26] as Ort, [0, 16]);

    spiel.vergehen(4.9);
    expect(lage(spiel.stand)).toBe('blueten');
    spiel.vergehen(0.1);
    expect(lage(spiel.stand)).toBe('zumRuheplatz');
    spiel.vergehen(3.9);
    expect(lage(spiel.stand)).toBe('zumRuheplatz');
    spiel.vergehen(0.1);
    expect(lage(spiel.stand)).toBe('bereit');
  });
});
