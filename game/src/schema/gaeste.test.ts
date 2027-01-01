import { describe, expect, test } from 'vitest';
import { GAESTE, MAKI, NIGIRI } from './beispiele.probe.ts';
import { Balancing, fehltNoch, gastlage, istHungrig, kassierplatz, nimmtNichtsAn, offeneWuensche, type Ort, type Platz, Rezept, sitztFest, type Spielstand } from './index.ts';

type Sitzt = Extract<Platz, { zustand: 'sitzt' }>;
const gast = 'gast-katze';
const nigiri = { rezept: 'lachs-nigiri', qualitaet: 94, anteil: null, ankunftIn: 0, gegessen: false };
const maki = { ...nigiri, rezept: 'lachs-maki' };
const falsch = { ...nigiri, anteil: 20 };
/** Möchte 1 Nigiri und 2 Maki. */
const sitzt = (aenderung: Partial<Sitzt> = {}): Sitzt => ({
  zustand: 'sitzt',
  gast,
  bestellung: [{ rezept: 'lachs-nigiri', stuecke: 1 }, { rezept: 'lachs-maki', stuecke: 2 }],
  stuecke: [],
  isst: null,
  pause: null,
  ...aenderung,
});
const leer: Platz = { zustand: 'leer', gastIn: 3 };
const zahlt: Platz = { zustand: 'zahlt', gast, preis: 60, trinkgeld: 15 };
const geht: Platz = { zustand: 'geht', gast, seit: 0, aufstehenNach: 0.5 };
const bedient = sitzt({ stuecke: [nigiri, maki, maki] });

test('die Lage eines Gasts: Die Pause geht dem Essen vor', () => {
  const isst = { stueck: 0, seit: 1 };
  expect([leer, { zustand: 'kommt' as const, gast, seit: 0 }, zahlt, geht].map(gastlage)).toEqual(['leer', 'kommt', 'zahlt', 'geht']);
  expect(gastlage(sitzt())).toBe('wartet');
  expect(gastlage(sitzt({ stuecke: [nigiri], isst }))).toBe('isst');
  expect(gastlage({ ...bedient, isst, pause: { art: 'freut', blueten: 2, seit: 0 } })).toBe('freut');
  expect(gastlage(sitzt({ stuecke: [{ ...falsch, gegessen: true }], pause: { art: 'blockiert', seit: 0 } }))).toBe('blockiert');
});

describe('Was noch fehlt', () => {
  test('zählt ab dem Loslassen, die Zeile entfällt erst mit der Ankunft', () => {
    const halb = sitzt({ stuecke: [nigiri, { ...maki, ankunftIn: 0.3 }] });
    expect(offeneWuensche(sitzt())).toEqual([{ rezept: 'lachs-nigiri', fehlt: 1, unterwegs: 0 }, { rezept: 'lachs-maki', fehlt: 2, unterwegs: 0 }]);
    expect(offeneWuensche(halb)).toEqual([{ rezept: 'lachs-maki', fehlt: 1, unterwegs: 1 }]);
    expect(offeneWuensche(bedient)).toEqual([]);
    expect([fehltNoch(halb, 'lachs-maki'), fehltNoch(halb, 'lachs-nigiri'), fehltNoch(halb, 'gurken-maki')]).toEqual([1, 0, 0]);
  });

  test('Falsches erfüllt keinen Wunsch, auch nicht von einer bestellten Sorte', () => {
    expect(offeneWuensche(sitzt({ stuecke: [nigiri, falsch] }))).toEqual([{ rezept: 'lachs-maki', fehlt: 2, unterwegs: 0 }]);
  });

  test('hungrig ist, wem etwas fehlt, das nicht schon unterwegs ist', () => {
    expect(istHungrig(sitzt({ stuecke: [nigiri, maki] }))).toBe(true);
    expect(istHungrig(sitzt({ stuecke: [nigiri, maki, { ...maki, ankunftIn: 0.1 }] }))).toBe(false);
    for (const platz of [leer, zahlt, geht]) expect([istHungrig(platz), nimmtNichtsAn(platz)]).toEqual([false, false]);
  });

  test('vom Loslassen des falschen Stücks bis zum Ende der Blockade nimmt er nichts an', () => {
    const gegessen = { ...falsch, gegessen: true };
    expect(nimmtNichtsAn(sitzt({ stuecke: [nigiri] }))).toBe(false);
    expect(nimmtNichtsAn(sitzt({ stuecke: [{ ...falsch, ankunftIn: 0.6 }] }))).toBe(true);
    expect(nimmtNichtsAn(sitzt({ stuecke: [gegessen], pause: { art: 'blockiert', seit: 9 } }))).toBe(true);
    expect(nimmtNichtsAn(sitzt({ stuecke: [gegessen] }))).toBe(false);
  });
});

describe('Festsitzen', () => {
  const plaetze = [{ sushi: 'nigiri', stuecke: [[30, -16]] }, { sushi: 'maki', stuecke: Array(8).fill([30, -30]) }];
  const ablage = Balancing.shape.ablage.parse({ modell: 'ablage', ort: [30, -24], breite: 32, hoehe: 30, fangbereich: 20, plaetze });
  const inhalte = { rezepte: [Rezept.parse(NIGIRI), Rezept.parse(MAKI)], balancing: { ablage } };
  const liegt = (rezept: string, anzahl: number) => Array.from({ length: anzahl }, () => ({ rezept, qualitaet: 88 }));
  const teller = (rezept: string, stuecke = 1) => ({ rezept, stuecke, handgriffe: [], qualitaet: 88, stufe: 'schoener-teller', blueten: 2 });
  const nurMaki = sitzt({ stuecke: [nigiri] });
  const fest = (stand: Partial<Spielstand>) => sitztFest({ vorDemChef: teller('lachs-nigiri'), ablage: liegt('lachs-nigiri', 1), plaetze: [nurMaki, leer], ...stand }, inhalte);

  test('ein Nigiri vor dem Chef, eines auf der Ablage, und alle möchten nur Maki', () => {
    expect(fest({})).toBe(true);
    expect(fest({ plaetze: [] })).toBe(true);
  });

  test('nicht, solange eine der drei Bedingungen fehlt', () => {
    expect(fest({ vorDemChef: null })).toBe(false);
    expect(fest({ ablage: liegt('lachs-maki', 8) })).toBe(false);
    expect(fest({ plaetze: [nurMaki, sitzt()] })).toBe(false);
    expect(fest({ ablage: [...liegt('lachs-nigiri', 1), ...liegt('lachs-maki', 1)] })).toBe(false);
  });

  test('beim Maki erst, wenn kein einziges Stück mehr passt', () => {
    const nurNigiri = sitzt({ stuecke: [maki, maki] });
    const mit = (anzahl: number) => fest({ vorDemChef: teller('lachs-maki', 8), ablage: liegt('lachs-maki', anzahl), plaetze: [nurNigiri] });
    expect([mit(7), mit(8)]).toEqual([false, true]);
  });
});

describe('Abkassieren', () => {
  const gaeste = Balancing.shape.gaeste.parse(GAESTE);
  const wo = (ort: Ort, ...plaetze: Platz[]) => kassierplatz({ plaetze }, { gaeste }, ort);

  test('auf dem Gast, der zahlen möchte, von der Arbeitsfläche bis über die Sprechblase', () => {
    for (const ort of [[-20, 44.1], [-36, 60], [-4, 97]] as Ort[]) expect(wo(ort, zahlt, zahlt), `${ort}`).toBe(0);
    expect(wo([20, 70], zahlt, zahlt)).toBe(1);
  });

  test('daneben, darüber und in der Arbeitsfläche nie', () => {
    for (const ort of [[-20, 44], [-20, 0], [-36.1, 60], [-3.9, 60], [-20, 97.1], [0, 70]] as Ort[]) expect(wo(ort, zahlt, zahlt), `${ort}`).toBeNull();
  });

  test('wer nicht zahlen möchte, lässt dort keinen Finger zählen', () => {
    for (const platz of [leer, sitzt(), bedient, geht]) expect(wo([-20, 60], platz, zahlt), platz.zustand).toBeNull();
  });

  test('überlappen sich zwei Gäste, gilt der nähere', () => {
    const eng = { ...gaeste, hocker: [{ brett: [-10, 46] as Ort }, { brett: [10, 46] as Ort }] };
    expect(kassierplatz({ plaetze: [zahlt, zahlt] }, { gaeste: eng }, [2, 60])).toBe(1);
    expect(kassierplatz({ plaetze: [zahlt, leer] }, { gaeste: eng }, [2, 60])).toBe(0);
  });
});
