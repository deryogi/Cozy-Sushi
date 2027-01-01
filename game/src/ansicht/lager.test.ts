import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import type { Gezogen, Spielstand } from '../schema/index.ts';
import { aufstellung } from './aufstellung.ts';
import { fuellmodell, rechtsDa, zutatVon } from './lager.ts';
import { ALLE_STAENDE, amFinger, ausPlatz, geholtesBei, inDenMuell, STAENDE, uebergang } from './proben.probe.ts';
import { schnittBis } from './schnitt.ts';

const lege = (stand: Spielstand, gezogen: Gezogen | null = null) => aufstellung(stand, inhalte, gezogen);
const stueck = (stand: Spielstand, name: string, gezogen: Gezogen | null = null) =>
  lege(stand, gezogen).find((eintrag) => eintrag.name === name);
const modelle = (stand: Spielstand, name: string) => stueck(stand, name)?.teile.map((teil) => teil.modell);

const { lager, zutatenreihe } = inhalte.balancing;

describe('die drei Schüsseln', () => {
  test('stehen in jeder Lage an ihrem Platz, fest auf dem Lack', () => {
    for (const [lage, stand] of ALLE_STAENDE) {
      zutatenreihe.plaetze.forEach(({ ort }, platz) => {
        expect(stueck(stand, `platz-${platz}`), `${lage}, Platz ${platz}`).toMatchObject({ ort, auf: null, fest: true });
      });
    }
  });

  test('zeigen, was laut Stand darin liegt, eine leere nur die Schüssel', () => {
    expect([0, 1, 2].map((platz) => modelle(STAENDE.anfang(), `platz-${platz}`))).toEqual([['schuessel'], ['schuessel'], ['schuessel']]);
    expect([0, 1, 2].map((platz) => modelle(STAENDE.frei(), `platz-${platz}`))).toEqual([
      ['schuessel', 'schuessel-lachs-3'],
      ['schuessel', 'schuessel-reis-4'],
      ['schuessel'],
    ]);
  });

  test.each([
    ['reis', 1, 1],
    ['reis', 4, 1],
    ['reis', 5, 2],
    ['reis', 10, 2],
    ['reis', 11, 3],
    ['reis', 15, 3],
    ['reis', 16, 4],
    ['reis', 20, 4],
    ['lachs', 1, 1],
    ['lachs', 2, 1],
    ['lachs', 3, 2],
    ['lachs', 5, 2],
    ['lachs', 6, 3],
    ['lachs', 8, 3],
    ['lachs', 9, 4],
    ['lachs', 16, 4],
  ])('mit %s in der Menge %i ist die %i. Füllstufe zu sehen, der Inhalt wird sichtbar weniger', (zutat, menge, stufe) => {
    expect(fuellmodell(zutatVon(inhalte, zutat)!, menge)).toBe(`schuessel-${zutat}-${stufe}`);
  });
});

describe('die Lagertür', () => {
  const tuer = (stand: Spielstand) => stueck(stand, 'tuer');
  const { ort, breite } = lager.tuer;
  /** Ganz rechts draußen: ihre linke Kante jenseits des Bildrands. */
  const draussen = (x: number) => x - breite / 2 > 50;

  test('steht rechts, solange sich holen lässt', () => {
    for (const stand of [STAENDE.anfang(), STAENDE.frei(), STAENDE.bereit()]) {
      expect(tuer(stand)!.ort).toEqual(ort);
    }
  });

  test('fehlt beim Schneiden, im offenen Regal und während eines Sushi', () => {
    const ohne = [STAENDE.regal(), STAENDE.geholt('lachs'), STAENDE.nachruecken(1), STAENDE.faechern()];
    for (const stand of [...ohne, STAENDE.formen(), STAENDE.auflegen(), STAENDE.andruecken()]) {
      expect(tuer(stand)).toBeUndefined();
    }
  });

  test('gleitet beim ersten Übergang hinaus, danach ist sie weg', () => {
    expect(tuer(uebergang(STAENDE.formen(), 0))!.ort).toEqual(ort);
    expect(draussen(tuer(uebergang(STAENDE.formen(), 0.4))!.ort[0])).toBe(true);
    expect(tuer(uebergang(STAENDE.auflegen(), 0.1))).toBeUndefined();
  });

  test.each([
    ['beim Öffnen des Regals hinaus', (seit: number) => STAENDE.regalAuf(seit), 0.4, false],
    ['beim Schließen ohne Griff wieder herein', (seit: number) => STAENDE.regalZu(null, seit), 0.4, true],
    ['nach dem Einräumen herein', (seit: number) => STAENDE.eingeraeumt(seit), 0.4, true],
  ])('gleitet %s, allein nach der Zeit im Stand', (_, stand, dauer, herein) => {
    const [anfang, mitte, ende] = [0, dauer / 2, dauer].map((seit) => tuer(stand(seit))!.ort[0]);
    expect(herein ? draussen(anfang!) : draussen(ende!)).toBe(true);
    expect(herein ? ende : anfang).toBeCloseTo(ort[0]);
    expect(mitte).toBeGreaterThan(Math.min(anfang!, ende!));
    expect(mitte).toBeLessThan(Math.max(anfang!, ende!));
  });

  test('nach dem fertigen Sushi gleiten Tür und Zutatenreihe in Bildzeit herein', () => {
    const bei = (da: number, name: string) =>
      aufstellung(STAENDE.bereit(), inhalte, null, undefined, { rechts: da, reihe: da, gekippt: 1 }).find((eintrag) => eintrag.name === name)!.ort[0];
    expect(draussen(bei(0, 'tuer'))).toBe(true);
    expect(bei(1, 'tuer')).toBeCloseTo(ort[0]);
    expect(bei(0.5, 'tuer')).toBeGreaterThan(ort[0]);
    // Die Reihe kommt von links.
    expect(bei(0, 'platz-0')).toBeLessThan(-50);
    expect(bei(1, 'platz-0')).toBeCloseTo(zutatenreihe.plaetze[0]!.ort[0]);
  });

  test('kommt nicht, wenn etwas geholt wurde', () => {
    expect(rechtsDa(STAENDE.regalZu('lachs', 0.2), inhalte)).toBeNull();
    expect(tuer(STAENDE.regalZu('lachs', 0.2))).toBeUndefined();
  });
});

describe('das Regal', () => {
  const regal = (stand: Spielstand) => stueck(stand, 'regal');

  test('ist nur offen und beim Gleiten zu sehen', () => {
    for (const [lage, stand] of ALLE_STAENDE) {
      expect(regal(stand) !== undefined, lage).toBe(lage.startsWith('regal'));
    }
  });

  test('trägt je Zutat ihren Vorrat in seinem Fach', () => {
    expect(regal(STAENDE.regal())).toMatchObject({ ort: lager.regal.ort, auf: null, fest: true });
    expect(regal(STAENDE.regal())!.teile.map(({ modell, versatz }) => [modell, versatz])).toEqual([
      ['regal', [0, 0]],
      ['regal-reis', [0, 0]],
      ['regal-lachs', [0, -25]],
      ['regal-nori', [0, 25]],
    ]);
  });

  test('gleitet von rechts herein und dorthin wieder hinaus', () => {
    const x = (stand: Spielstand) => regal(stand)!.ort[0];
    const draussen = 50 + lager.regal.breite / 2;
    expect(x(STAENDE.regalAuf(0))).toBeGreaterThanOrEqual(draussen);
    expect(x(STAENDE.regalAuf(0.4))).toBeCloseTo(lager.regal.ort[0]);
    expect(x(STAENDE.regalZu(null, 0))).toBeCloseTo(lager.regal.ort[0]);
    expect(x(STAENDE.regalZu('lachs', 0.4))).toBeGreaterThanOrEqual(draussen);
  });
});

describe('die geholte Zutat', () => {
  const geholtes = (stand: Spielstand, gezogen: Gezogen | null = null) => stueck(stand, 'geholtes', gezogen);
  /** [x, y, Modell] je Scheibe, in %B auf der Theke, Nummer 0 zuerst abgeschnitten. */
  const scheiben = (stand: Spielstand) =>
    geholtes(stand)!.teile.map(({ versatz, modell }) => {
      const [x, y] = geholtes(stand)!.ort;
      return [Math.round((x + versatz[0]) * 100) / 100, Math.round((y + versatz[1]) * 100) / 100, modell];
    });
  const block = (x: number) => [x, 0, 'lachsblock-scheibe'];
  const geschnitten = (x: number, y: number) => [x, y, 'lachs-geschnitten'];
  /** Alle acht aufgefächert, in der Mitte des Bretts. */
  const FAECHER = [7, 5, 3, 1, -1, -3, -5, -7].map((y) => geschnitten(11, y));

  test('kommt mit ihrer Unterlage von rechts vor den Chef', () => {
    const brett = (seit: number) => stueck(STAENDE.regalZu('lachs', seit), 'unterlage')!;
    expect(brett(0).ort[0]).toBeGreaterThan(50);
    expect(brett(0.4).ort[0]).toBeCloseTo(11);
    expect(geholtes(STAENDE.regalZu('lachs', 0.4))!.ort[0]).toBeCloseTo(11);
    expect(brett(0.4).teile.map((teil) => teil.modell)).toEqual(['schneidebrett']);
  });

  test('Reis liegt im Zuber', () => {
    expect(modelle(STAENDE.geholt('reis'), 'unterlage')).toEqual(['holzzuber']);
    expect(geholtes(STAENDE.geholt('reis'))).toMatchObject({ ort: [0, 0], auf: 'unterlage' });
    expect(modelle(STAENDE.geholt('reis'), 'geholtes')).toEqual(['zuberreis']);
  });

  test('der Lachs liegt als Block aus acht Scheiben, je 6 %B breit, die rechte Kante bei 29', () => {
    expect(scheiben(STAENDE.geholt('lachs'))).toEqual([26, 20, 14, 8, 2, -4, -10, -16].map(block));
    expect(geholtes(STAENDE.geholt('lachs'))!.teile.map((teil) => teil.id)).toEqual(
      Array.from({ length: 8 }, (_, i) => `scheibe-${i}`),
    );
  });

  test('nach drei Schnitten liegen drei rechts beim Fächer, der Block ist nachgerückt', () => {
    expect(scheiben(STAENDE.geholt('lachs', 3))).toEqual([
      ...[7, 5, 3].map((y) => geschnitten(38, y)),
      ...[26, 20, 14, 8, 2].map(block),
    ]);
  });

  test('beim Nachrücken kippt die dritte hinüber und der Block schiebt nach, allein nach der Zeit im Stand', () => {
    const bei = (seit: number) => geholtes(STAENDE.nachruecken(3, seit))!.teile;
    // Am Anfang liegt noch alles wie vor dem Schnitt.
    expect(scheiben(STAENDE.nachruecken(3, 0)).slice(2)).toEqual(scheiben(STAENDE.geholt('lachs', 2)).slice(2));
    expect(bei(0.1)[2]!.kipp).toBeCloseTo(-55);
    expect(bei(0.1)[2]!.hub).toBeCloseTo(4);
    expect(scheiben(STAENDE.nachruecken(3, 0.2))).toEqual(scheiben(STAENDE.geholt('lachs', 3)));
    // Was schon im Fächer liegt, rührt sich nicht.
    expect(scheiben(STAENDE.nachruecken(3, 0.1)).slice(0, 2)).toEqual([geschnitten(38, 7), geschnitten(38, 5)]);
  });

  test('nach dem siebten Schnitt fächern sich alle acht in die Mitte', () => {
    expect(scheiben(STAENDE.faechern(0)).slice(6)).toEqual([block(26), block(20)]);
    expect(scheiben(STAENDE.faechern(0.4))).toEqual(FAECHER);
    expect(scheiben(STAENDE.geholt('lachs', 7))).toEqual(FAECHER);
  });

  test('am Finger schwebt sie als Ganzes, ihre Unterlage bleibt', () => {
    const gezogen = geholtesBei([-30, 5]);
    expect(geholtes(STAENDE.geholt('lachs', 7), gezogen)).toMatchObject({ ort: [-30, 5], schwebt: true, flach: true });
    expect(geholtes(STAENDE.geholt('lachs', 7), gezogen)!.teile).toHaveLength(8);
    expect(stueck(STAENDE.geholt('lachs', 7), 'unterlage', gezogen)!.ort).toEqual([11, 0]);
  });

  test('über dem Müll ist sie klein genug, um hineinzupassen, und ihre Unterlage gleitet danach hinaus', () => {
    const gezogen = inDenMuell({ was: 'geholtes', ort: [-6, -40], ziel: null });
    expect(geholtes(STAENDE.geholt('lachs', 7), gezogen)).toMatchObject({ ort: [-6, -40], hoechstens: 14, schwebt: true });
    expect(stueck(STAENDE.geholt('lachs', 7), 'unterlage', gezogen)!.hinaus).toBeDefined();
  });

  test('eingeräumt gleitet sie klein in ihre Schüssel, dann ist sie nur noch deren Inhalt, und die Unterlage geht', () => {
    expect(geholtes(STAENDE.eingeraeumt(0))).toMatchObject({ ort: zutatenreihe.plaetze[0]!.ort, auf: 'platz-0', hoechstens: 12 });
    expect(geholtes(STAENDE.eingeraeumt(0.2))).toBeUndefined();
    expect(modelle(STAENDE.eingeraeumt(0), 'platz-0')).toEqual(['schuessel', 'schuessel-lachs-3']);
    expect(stueck(STAENDE.eingeraeumt(0.4), 'unterlage')!.ort[0]).toBeGreaterThan(50);
  });
});

describe('der angefangene Schnitt', () => {
  const linie = zutatVon(inhalte, 'lachs')!.schneiden!.linie;

  test('reicht an einem erreichten Ende der Messstrecke bis ans Ende der sichtbaren Linie, am anderen geht es weiter', () => {
    const schnitt = schnittBis(linie, { von: 0, bis: 0.6, abstandssumme: 0 });
    // Die sichtbare Linie ist auf beiden Seiten 5 %B länger als die Messstrecke von 30 %B.
    expect(schnitt.von).toBeCloseTo(-1 / 6);
    expect(schnitt.bis).toBe(0.6);
    expect(schnitt.offen).toEqual([0.6]);
  });

  test('mitten begonnen ist es an beiden Enden offen, zuerst nach unten', () => {
    expect(schnittBis(linie, { von: 0.3, bis: 0.5, abstandssumme: 0 }).offen).toEqual([0.5, 0.3]);
    const vonUnten = schnittBis(linie, { von: 0.4, bis: 1, abstandssumme: 0 });
    expect(vonUnten.bis).toBeCloseTo(7 / 6);
    expect(vonUnten.offen).toEqual([0.4]);
  });
});

test('aus jedem Stand, mit allem am Finger und zu jeder Zeit im Ablauf kommt etwas Endliches', () => {
  const fertiges: Extract<Gezogen, { was: 'fertiges' }> = { was: 'fertiges', ort: [3, 3], stuecke: 8, ziel: null };
  const griffe = [null, amFinger([1, 2]), ausPlatz(0, [1, 2]), ausPlatz(1, [1, 2]), ausPlatz(7, [1, 2]), geholtesBei([1, 2]), fertiges, inDenMuell(fertiges), inDenMuell({ was: 'zutat', platz: 1, ort: [1, 2], ziel: null })];
  for (const [lage, stand] of ALLE_STAENDE) {
    for (const seit of stand.ablauf ? [0, 0.01, 1e6] : [null]) {
      const jetzt = seit === null ? stand : { ...stand, ablauf: { ...stand.ablauf!, seit } };
      for (const gezogen of griffe) {
        for (const { name, ort, teile } of lege(jetzt, gezogen)) {
          const zahlen = [...ort, ...teile.flatMap((teil) => [...teil.versatz, teil.kipp ?? 0, teil.hub ?? 0])];
          expect(zahlen.every(Number.isFinite), `${lage}, ${seit} s, ${name}`).toBe(true);
        }
      }
    }
  }
});
