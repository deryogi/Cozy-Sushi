import { expect, test } from 'vitest';
import { type Ereignis, Spielstand } from '../schema/index.ts';
import { bluetenBild, type Lauf, naechsterLauf } from './blueten.ts';

const stand = (teil: Partial<Spielstand> = {}): Spielstand =>
  Spielstand.parse({
    version: 1,
    zufall: 1,
    geld: 0,
    eingangFreiIn: 0,
    bisherBestellt: 0,
    letzteBestellung: null,
    plaetze: [],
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
    ...teil,
  });
const FERTIG: Ereignis = { art: 'durchgangFertig', rezept: 'lachs-nigiri', qualitaet: 100, stufe: 'prachtstueck', blueten: 3 };
const beginn = () => naechsterLauf(null, stand(), [FERTIG], 5)!;
const nach = (lauf: Lauf | null, sekunden: number, s = stand()) => naechsterLauf(lauf, s, [], sekunden);

test('ohne Ereignis ist nichts zu sehen, mit ihm im selben Bild die erste Blüte', () => {
  expect(nach(null, 1)).toBeNull();
  expect(bluetenBild(beginn())).toEqual({ sichtbar: 1, deckkraft: 1 });
});

test('alle 0,3 Sekunden eine Blüte, 1 Sekunde nach der letzten verblassen sie in 0,6 Sekunden', () => {
  const bild = (seit: number) => bluetenBild({ ...beginn(), seit });
  expect([0.29, 0.3, 0.6 - 1e-9, 1.6].map((t) => bild(t)?.sichtbar)).toEqual([1, 2, 3, 3]);
  expect(bild(1.6)?.deckkraft).toBe(1);
  expect(bild(1.9)?.deckkraft).toBeCloseTo(0.5);
  expect(bild(2.2)).toBeNull();
});

test('ist das Sushi weg, laufen sie zu Ende', () => {
  expect(bluetenBild(nach(beginn(), 1, stand()))).toEqual({ sichtbar: 3, deckkraft: 1 });
});

test.each<[string, Partial<Spielstand>]>([
  ['beginnt Neues', { durchgang: { sushi: 'nigiri', rezept: 'lachs-nigiri', handgriffe: [], zwischenstand: null, seit: 0 } }],
  ['öffnet das Regal', { regalOffen: true }],
])('wer %s, sieht sie nach 0,2 Sekunden nicht mehr, auch wenn er gleich wieder aufhört', (_, teil) => {
  const lauf = nach(beginn(), 0.1, stand(teil));
  expect(bluetenBild(lauf)?.deckkraft).toBe(1);
  expect(bluetenBild(nach(lauf, 0.1))?.deckkraft).toBeCloseTo(0.5);
  expect(nach(lauf, 0.2)).toBeNull();
});
