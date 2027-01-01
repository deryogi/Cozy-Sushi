import { describe, expect, test } from 'vitest';
import type { Linie, Linienstand, Ort } from '../../schema/index.ts';
import { greiftLinie, istUeberstrichen, mittlererAbstand, ueberstreiche } from './linie.ts';

// Sichtbar von 20 bis −20, gemessen von 15 bis −15, wie beim Lachs.
const senkrecht: Linie = { von: [23, 20], bis: [23, -20], messVon: [23, 15], messBis: [23, -15] };
const waagerecht: Linie = { von: [-20, 5], bis: [20, 5], messVon: [-10, 5], messBis: [10, 5] };

/** Ein Finger, der beim ersten Ort aufsetzt und über alle weiteren zieht, auf dem Stand `stand`. */
function wische(punkte: Ort[], stand: Linienstand | null = null, linie = senkrecht, hoechstabstand = 15): Linienstand | null {
  let jetzt = ueberstreiche(punkte[0]!, punkte[0]!, linie, stand, hoechstabstand);
  for (let i = 1; i < punkte.length; i++) jetzt = ueberstreiche(punkte[i - 1]!, punkte[i]!, linie, jetzt, hoechstabstand);
  return jetzt;
}

describe('Linie folgen', () => {
  test.each([
    ['nach unten', [23, 15], [23, -15]],
    ['nach oben', [23, -15], [23, 15]],
    ['über die Messstrecke hinaus', [23, 30], [23, -30]],
  ] as [string, Ort, Ort][])('%s: die ganze Messstrecke, Abstand 0', (_, von, nach) => {
    const stand = wische([von, nach])!;

    expect(istUeberstrichen(stand)).toBe(true);
    expect(mittlererAbstand(stand)).toBe(0);
  });

  test('bloßes Aufsetzen und ein Weg neben der Messstrecke überstreichen nichts', () => {
    expect(wische([[23, 0]])).toBeNull();
    expect(wische([[20, 0], [30, 0]])).toBeNull();
    expect(wische([[23, 30], [23, 16]])).toBeNull();
  });

  test('der Abstand zählt quer zur Linie, ungerundet, und höchstens der Höchstabstand', () => {
    expect(mittlererAbstand(wische([[27.25, 15], [27.25, -15]])!)).toBeCloseTo(4.25, 10);
    expect(mittlererAbstand(wische([[60, 15], [60, -15]])!)).toBe(15);
    expect(mittlererAbstand(wische([[60, 15], [60, -15]], null, senkrecht, 7)!)).toBe(7);
  });

  test('gemittelt wird über die Strecke, nicht über die Zahl der Meldungen', () => {
    // Ein Drittel genau auf der Linie in vielen Meldungen, zwei Drittel 6 daneben in zweien.
    const oben = Array.from({ length: 11 }, (_, i): Ort => [23, 15 - i]);
    const stand = wische([...oben, [29, 5], [29, -15]])!;

    expect(istUeberstrichen(stand)).toBe(true);
    expect(mittlererAbstand(stand)).toBeCloseTo(4, 10);
  });

  test('läuft der Finger zurück, zählt für jede Stelle nur der erste Durchlauf', () => {
    const stand = wische([[23, 15], [23, 0], [33, 0], [33, 15], [23, 0], [23, -15]])!;

    expect(mittlererAbstand(stand)).toBe(0);
  });

  test('in der Mitte begonnen fehlt die andere Hälfte, bis sie auch überstrichen ist', () => {
    const halb = wische([[23, 0], [23, -15]])!;
    expect(halb).toMatchObject({ von: 0.5, bis: 1 });
    expect(istUeberstrichen(halb)).toBe(false);

    const ganz = wische([[23, 0], [23, -15], [23, 15]])!;
    expect(istUeberstrichen(ganz)).toBe(true);
  });

  test('eine Lücke nach dem Absetzen wird mit dem Abstand des neuen Ansatzpunkts gewertet', () => {
    const halb = wische([[23, 15], [23, 0]])!;
    // Neu angesetzt 10 tiefer und 6 daneben, dann auf der Linie zu Ende. Die Lücke ist ein Drittel der Strecke.
    const ganz = wische([[29, -10], [23, -10], [23, -15]], halb)!;

    expect(istUeberstrichen(ganz)).toBe(true);
    // 1/3 Lücke mit 6, 1/6 von 0 auf der Linie.
    expect(mittlererAbstand(ganz)).toBeCloseTo(2, 10);
  });

  test('ein neuer Schnitt setzt höchstens 15 %B neben der sichtbaren Linie an', () => {
    expect(greiftLinie([8, 0], senkrecht, null, 15)).toBe(true);
    expect(greiftLinie([38, 20], senkrecht, null, 15)).toBe(true);
    expect(greiftLinie([7.9, 0], senkrecht, null, 15)).toBe(false);
    expect(greiftLinie([23, 35.1], senkrecht, null, 15)).toBe(false);
  });

  test('ein angefangener nur neben dem erreichten Ende', () => {
    // Von oben bis zur Mitte: Das Ende liegt bei (23, 0), oben ist schon alles getan.
    const halb = wische([[23, 15], [23, 0]])!;
    expect(greiftLinie([23, -15], senkrecht, halb, 15)).toBe(true);
    expect(greiftLinie([23, -15.1], senkrecht, halb, 15)).toBe(false);
    expect(greiftLinie([23, 20], senkrecht, halb, 15)).toBe(false);

    // Aus der Mitte heraus: Beide Enden sind offen.
    const mitte = wische([[23, 5], [23, -5]])!;
    expect(greiftLinie([23, 20], senkrecht, mitte, 15)).toBe(true);
    expect(greiftLinie([23, -20], senkrecht, mitte, 15)).toBe(true);
  });

  test('eine waagerechte Linie geht genauso', () => {
    const stand = wische([[10, 8], [-10, 8]], null, waagerecht)!;

    expect(istUeberstrichen(stand)).toBe(true);
    expect(mittlererAbstand(stand)).toBe(3);
  });
});
