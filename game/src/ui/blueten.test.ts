import { expect, test } from 'vitest';
import { Spielstand } from '../schema/index.ts';
import { bluetenBild } from './blueten.ts';

const stand = (art: 'blueten' | 'ablageHerein', seit: number): Spielstand =>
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
    vorDemChef: {
      rezept: 'lachs-nigiri',
      stuecke: 1,
      handgriffe: [{ von: 'spieler', note: 'sauber', versatz: [0, 0] }],
      qualitaet: 100,
      stufe: 'prachtstueck',
      blueten: 3,
    },
    ablauf: { art, seit },
    ablage: [],
    bekannteRezepte: [],
    bekannteZutaten: [],
    kenntAblage: false,
    kenntServieren: false,
    kenntAbkassieren: false,
  });

test('die Zahl der Blüten folgt der Zeit im Stand, auch mit Rundungsfehlern', () => {
  const zahl = (seit: number) => bluetenBild(stand('blueten', seit))?.sichtbar ?? 0;
  expect([0, 0.2999, 0.3, 0.5999, 0.6, 0.9, 1.9].map(zahl)).toEqual([0, 0, 1, 1, 2, 3, 3]);
  // Beim Zusammenzählen Bild für Bild kann die Summe um eine Winzigkeit unter der Marke bleiben.
  expect([0.3, 0.6, 0.9].map((marke) => zahl(marke - 1e-9))).toEqual([1, 2, 3]);
});

test('verblasst gleichmäßig in der Zeit, in der die Ablage hereingleitet', () => {
  expect([0, 0.15, 0.6].map((seit) => bluetenBild(stand('ablageHerein', seit)))).toEqual([
    { sichtbar: 3, deckkraft: 1 },
    { sichtbar: 3, deckkraft: 0.75 },
    { sichtbar: 3, deckkraft: 0 },
  ]);
});
