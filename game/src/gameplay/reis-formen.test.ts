import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { lage, type Ort } from '../schema/index.ts';
import { begonnen, bogen, fahre, geladen, LACHS_PLATZ, schuessel } from './spielen.probe.ts';

const inhalte = leseInhalte();
type Spiel = ReturnType<typeof begonnen>;

const kreisstand = (spiel: Spiel) => {
  const zwischenstand = spiel.stand.durchgang?.zwischenstand;
  return zwischenstand?.geste === 'kreisen' ? zwischenstand : null;
};
const note = (spiel: Spiel) => spiel.stand.durchgang?.handgriffe[0]?.note;

describe('N2 Reis formen', () => {
  test('bloßes Aufsetzen berührt den Handgriff nicht', () => {
    const spiel = begonnen(inhalte);
    spiel.eingabe({ art: 'aufsetzen', ort: [22, 0] });

    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
    expect(spiel.finger).toEqual([22, 0]);
    expect(spiel.gezogen).toBeNull();
  });

  test('der Winkel wächst mit jeder Fingerbewegung, die Drehung folgt der Richtung', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, bogen(0, 90));
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(90);
    expect(kreisstand(spiel)?.drehung).toBeCloseTo(90);

    // Richtungswechsel: Beide Richtungen zählen als Fortschritt, gedreht wird zurück.
    for (const ort of bogen(90, 30).slice(1)) spiel.eingabe({ art: 'ziehen', ort });
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(150);
    expect(kreisstand(spiel)?.drehung).toBeCloseTo(30);
  });

  test('absetzen ist erlaubt, der Stand bleibt stehen, und der Sprung zählt nicht', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, bogen(0, 90));
    spiel.eingabe({ art: 'absetzen' });
    expect(spiel.finger).toBeNull();

    // An anderer Stelle wieder aufsetzen: Der Weg dazwischen ist keiner.
    fahre(spiel, bogen(270, 300));
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(120);
  });

  test('abbrechen behält den Kreisfortschritt, danach kommt von der Berührung nichts mehr', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, bogen(0, 200));
    const vorher = kreisstand(spiel);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.finger).toBeNull();
    spiel.eingabe({ art: 'ziehen', ort: [0, -17] });
    expect(kreisstand(spiel)).toEqual(vorher);
    expect(spiel.finger).toBeNull();
  });

  test('bis 720 Grad ist er offen, dann fertig', () => {
    const spiel = begonnen(inhalte);
    expect(fahre(spiel, bogen(0, 719))).toEqual([]);
    expect(lage(spiel.stand)).toBe('handgriff');

    const ereignisse = spiel.eingabe({ art: 'ziehen', ort: bogen(719, 720)[1]! });
    expect(ereignisse).toMatchObject([{ art: 'handgriffFertig', handgriff: 'reis-formen', note: 'sauber' }]);
    expect(lage(spiel.stand)).toBe('uebergang');
    expect(spiel.stand.durchgang).toMatchObject({ zwischenstand: null, seit: 0 });
    expect(spiel.stand.durchgang?.handgriffe).toEqual([{ von: 'spieler', note: 'sauber', versatz: [0, 0] }]);
  });

  test('zwei Runden in feinen oder groben Schritten reichen trotz Rundungsfehlern', () => {
    for (const schritt of [0.7, 7, 90]) {
      const spiel = begonnen(inhalte);
      const ereignisse = fahre(spiel, bogen(0, 720, 22, 17, schritt));
      expect(ereignisse, `Schritt ${schritt}`).toHaveLength(1);
    }
  });

  test('liegt der Finger danach noch auf, muss er neu aufsetzen', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, bogen(0, 730));
    spiel.vergehen(inhalte.balancing.ablauf.uebergang);
    expect(lage(spiel.stand)).toBe('handgriff');
    const stand = geladen(spiel);

    // Der nächste Handgriff ist das Auflegen. Derselbe Finger fährt über die Schüssel mit dem Lachs.
    const lachs = schuessel(inhalte, LACHS_PLATZ);
    for (const ort of [lachs, [0, 0]] as Ort[]) expect(spiel.eingabe({ art: 'ziehen', ort })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toEqual([0, 0]);
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);

    spiel.eingabe({ art: 'aufsetzen', ort: lachs });
    expect(spiel.gezogen).toEqual({ was: 'zutat', platz: LACHS_PLATZ, ort: [lachs[0], lachs[1] + 10], ziel: null });
  });

  // Der Abstand zur Führung bestimmt nur die Note, nie den Fortschritt.
  test.each([
    ['auf der Führung', 22, 17, 'sauber', 0],
    ['gut 4 %B außerhalb', 26, 21, 'sauber', 4],
    ['8 %B innerhalb', 14, 9, 'ordentlich', 8],
    ['winzig in der Mitte', 5, 5, 'eigenwillig', 13.9],
    ['riesig', 44, 34, 'eigenwillig', 15],
  ] as const)('%s: Note %s', (_, rx, ry, erwartet, abweichung) => {
    const spiel = begonnen(inhalte);
    const [fertig] = fahre(spiel, bogen(0, 725, rx, ry, 5));

    expect(note(spiel)).toBe(erwartet);
    expect(fertig?.art === 'handgriffFertig' && fertig.abweichung).toBeCloseTo(abweichung, 0);
  });

  test('die Grenzen der Noten kommen aus den Daten', () => {
    const streng = structuredClone(inhalte);
    streng.balancing.grenzwerte.kreisen = { sauber: 1, ordentlich: 2 };
    const spiel = begonnen(streng);
    fahre(spiel, bogen(0, 725, 26, 21, 5));

    expect(note(spiel)).toBe('eigenwillig');
  });

  test('der Abstand wird über die Strecke gemittelt, nicht über die Zahl der Meldungen', () => {
    const spiel = begonnen(inhalte);
    // Eine Runde weit draußen in wenigen Meldungen, dann eine auf der Führung mit sehr vielen.
    const draussen = bogen(0, 360, 34, 29, 30);
    const innen = bogen(360, 725, 22, 17, 0.5);
    const [fertig] = fahre(spiel, [...draussen, ...innen]);

    const umfang = (punkte: Ort[]) => punkte.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - punkte[i]![0], p[1] - punkte[i]![1]), 0);
    const erwartet = (12 * umfang(draussen)) / (umfang(draussen) + umfang(innen));
    expect(fertig?.art === 'handgriffFertig' && fertig.abweichung).toBeCloseTo(erwartet, 0);
  });

  test('auch das letzte Stück zählt für die Note, wenn es grob ist', () => {
    const spiel = begonnen(inhalte);
    // Gut 4 %B außerhalb der Führung, bis kurz vor dem Ziel: So wäre es sauber.
    fahre(spiel, bogen(0, 710, 26, 21, 5));
    const bisher = kreisstand(spiel)!;
    expect(bisher.abstandssumme / bisher.strecke).toBeLessThanOrEqual(inhalte.balancing.grenzwerte.kreisen.sauber);

    // Ein einziger weiter Satz nach außen beendet den Kreis.
    const [fertig] = spiel.eingabe({ art: 'ziehen', ort: [-45, 40] });

    expect(fertig).toMatchObject({ art: 'handgriffFertig', note: 'ordentlich' });
    expect(note(spiel)).toBe('ordentlich');
  });

  test('ein Kreis neben der Mitte bringt Fortschritt, nur weniger', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, bogen(0, 360, 10, 10).map(([x, y]): Ort => [x + 30, y]));

    // Um (30, 0) mit Radius 10: Von der Mitte aus pendelt der Finger um 2 × 19,47 Grad hin und zurück.
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(4 * 19.47, 0);
    expect(kreisstand(spiel)?.drehung).toBeCloseTo(0);
  });

  test('in der toten Zone und außerhalb der Arbeitsfläche zählt nichts, danach geht es dort weiter', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, [[22, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]);
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();

    // Aus der Mitte heraus zählt erst der Weg ab dem ersten Ort draußen.
    spiel.eingabe({ art: 'ziehen', ort: [0, -17] });
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
    spiel.eingabe({ art: 'ziehen', ort: [22, 0] });
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(90);

    for (const ort of [[70, 0], [0, 80], [-70, 0], [0, 17]] as Ort[]) spiel.eingabe({ art: 'ziehen', ort });
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(90);
    spiel.eingabe({ art: 'ziehen', ort: [-22, 0] });
    expect(kreisstand(spiel)?.winkel).toBeCloseTo(180);
  });

  test('die Runden kommen aus dem Rezept', () => {
    const eineRunde = structuredClone(inhalte);
    const erster = eineRunde.rezepte.find((r) => r.id === 'lachs-nigiri')!.handgriffe[0]!;
    if (erster.geste === 'kreisen') erster.runden = 1;

    expect(fahre(begonnen(eineRunde), bogen(0, 361))).toHaveLength(1);
  });
});
