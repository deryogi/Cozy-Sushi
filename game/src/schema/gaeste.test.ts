import { describe, expect, test } from 'vitest';
import { GAESTE, MAKI, NIGIRI } from './beispiele.probe.ts';
import { Balancing, fehltNoch, gastlage, griffAmTresen, istHungrig, nimmtNichtsAn, offeneWuensche, type Ort, type Platz, Rezept, tellerorte } from './index.ts';

type Sitzt = Extract<Platz, { zustand: 'sitzt' }>;
const gast = 'gast-katze';
const nigiri = { rezept: 'lachs-nigiri', qualitaet: 94, anteil: null, ankunftIn: 0, gegessen: false };
const maki = { ...nigiri, rezept: 'lachs-maki' };
const falsch = { ...nigiri, anteil: 20 };
/** Möchte 1 Nigiri und 2 Maki. */
const sitzt = (aenderung: Partial<Sitzt> = {}): Sitzt => ({
  zustand: 'sitzt',
  gast,
  teller: 'frisch',
  bestellung: [{ rezept: 'lachs-nigiri', stuecke: 1 }, { rezept: 'lachs-maki', stuecke: 2 }],
  stuecke: [],
  isst: null,
  pause: null,
  ...aenderung,
});
const leer: Platz = { zustand: 'leer', teller: null, gastIn: 3 };
const zahlt: Platz = { zustand: 'zahlt', gast, teller: 'frisch', preis: 60, trinkgeld: 15 };
const geht: Platz = { zustand: 'geht', gast, teller: 'benutzt', seit: 0, aufstehenNach: 0.5 };
const bedient = sitzt({ stuecke: [nigiri, maki, maki] });

test('die Lage eines Gasts: Die Pause geht dem Essen vor', () => {
  const isst = { stueck: 0, seit: 1 };
  expect([leer, { zustand: 'kommt' as const, gast, teller: null, seit: 0 }, zahlt, geht].map(gastlage)).toEqual(['leer', 'kommt', 'zahlt', 'geht']);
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

describe('Der Teller eines Gasts', () => {
  const inhalte = { rezepte: [Rezept.parse(NIGIRI), Rezept.parse(MAKI)], balancing: { gaeste: Balancing.shape.gaeste.parse(GAESTE) } };
  const n = 'lachs-nigiri';
  const m = 'lachs-maki';
  const orte = (...liegend: string[]) => tellerorte(liegend, inhalte);

  test('jedes Stück nimmt den ersten Platz seiner Art, den kein früheres überdeckt', () => {
    expect(orte()).toEqual([]);
    expect(orte(n, m, n, m)).toEqual([[-3, 3.6], [7, 3.5], [-3, -3.6], [7, -3.5]]);
    expect(orte(m, m, m, m, n)).toEqual([[7, 3.5], [7, -3.5], [0.5, -3.5], [-6, -3.5], [-3, 3.6]]);
  });

  test('ist alles überdeckt oder belegt, ist kein Platz, und was danach kommt, findet trotzdem seinen', () => {
    expect(orte(n, m, m, m, m, n).at(-1)).toBeNull();
    expect(orte(n, n, n, m)).toEqual([[-3, 3.6], [-3, -3.6], null, [7, 3.5]]);
    expect(orte(...Array(7).fill(m)).map((ort) => ort !== null)).toEqual([...Array(6).fill(true), false]);
  });

  /** Alle Reihenfolgen, in denen so viele Nigiri und Maki ankommen können. */
  const folgen = (nigiri: number, maki: number): string[][] => [
    ...(nigiri ? folgen(nigiri - 1, maki).map((rest) => [n, ...rest]) : []),
    ...(maki ? folgen(nigiri, maki - 1).map((rest) => [m, ...rest]) : []),
    ...(nigiri + maki ? [] : [[]]),
  ];

  test('jede Bestellung passt ganz darauf, in jeder Reihenfolge und egal, was schon gegessen ist', () => {
    for (const bestellung of GAESTE.bestellungen) {
      const zahl = (id: string) => bestellung.find(({ rezept }) => rezept === id)?.stuecke ?? 0;
      for (const folge of folgen(zahl(n), zahl(m))) {
        for (let gegessen = 0; gegessen < 2 ** folge.length; gegessen++) {
          const liegend = folge.filter((_, i) => !(gegessen & (2 ** i)));
          expect(orte(...liegend), liegend.join()).not.toContain(null);
        }
      }
    }
  });
});

describe('Was ein Finger bei den Gästen ergreift', () => {
  const gaeste = Balancing.shape.gaeste.parse(GAESTE);
  const ruhig = { regalOffen: false, geholt: null, durchgang: null, vorDemChef: null, ablauf: null };
  const wo = (ort: Ort, ...plaetze: Platz[]) => griffAmTresen({ ...ruhig, plaetze }, { gaeste }, ort);
  const kassieren = (platz: number) => ({ art: 'kassieren', platz });
  const abraeumen = (platz: number) => ({ art: 'abraeumen', platz });
  const hinstellen = { art: 'hinstellen' };
  /** Der Gast ist fort, sein Teller steht noch da. */
  const benutzt: Platz = { ...leer, teller: 'benutzt' };

  test('abkassiert wird auf dem Gast, der zahlen möchte, von der Arbeitsfläche bis über die Sprechblase', () => {
    for (const ort of [[-20, 44.1], [-36, 60], [-9, 97], [-20, 101]] as Ort[]) expect(wo(ort, zahlt, zahlt), `${ort}`).toEqual(kassieren(0));
    expect(wo([20, 70], zahlt, zahlt)).toEqual(kassieren(1));
    for (const ort of [[-20, 44], [-20, 0], [-36.1, 60], [-3.9, 60], [-20, 101.1], [0, 70]] as Ort[]) expect(wo(ort, zahlt, zahlt), `${ort}`).toBeNull();
  });

  test('wer nicht zahlen möchte und keinen benutzten Teller vor sich hat, lässt dort keinen Finger zählen', () => {
    for (const platz of [leer, sitzt(), sitzt({ teller: null }), bedient, { ...geht, teller: null }]) {
      expect(wo([-20, 50], platz, zahlt), `${platz.zustand} ${platz.teller}`).toBeNull();
    }
  });

  test('ein benutzter Teller lässt sich nehmen, auch solange der Gast noch geht', () => {
    for (const ort of [[-20, 37], [-34, 50], [-9, 60]] as Ort[]) {
      expect(wo(ort, geht, leer), `${ort}`).toEqual(abraeumen(0));
      expect(wo(ort, benutzt, leer), `${ort}`).toEqual(abraeumen(0));
    }
    for (const ort of [[-20, 36.9], [-34.1, 50], [-20, 60.1]] as Ort[]) expect(wo(ort, benutzt, leer), `${ort}`).toBeNull();
  });

  test('der Stapel ist immer da', () => {
    for (const ort of [[0, 37], [-8, 45], [8, 56]] as Ort[]) expect(wo(ort, leer, sitzt()), `${ort}`).toEqual(hinstellen);
    for (const ort of [[0, 36.9], [-8.1, 45], [0, 56.1]] as Ort[]) expect(wo(ort, leer, sitzt()), `${ort}`).toBeNull();
  });

  test('kommt mehreres in Frage, gilt das nähere', () => {
    expect(wo([-7, 50], benutzt, leer)).toEqual(hinstellen);
    expect(wo([7, 50], leer, zahlt)).toEqual(hinstellen);
    const eng = { ...gaeste, hocker: [{ teller: [-10, 46] as Ort }, { teller: [10, 46] as Ort }] };
    const beiEng = (...plaetze: Platz[]) => griffAmTresen({ ...ruhig, plaetze }, { gaeste: eng }, [2, 60]);
    expect(beiEng(zahlt, zahlt)).toEqual(kassieren(1));
    expect(beiEng(zahlt, leer)).toEqual(kassieren(0));
  });

  test('mitten in der Arbeit zählt nur, wer über der Arbeitsfläche aufsetzt', () => {
    const plaetze = [benutzt, leer];
    const lagen = [
      { ...ruhig, regalOffen: true },
      { ...ruhig, geholt: { zutat: 'lachs', schnitte: 0, angeschnitten: null } },
      { ...ruhig, durchgang: { sushi: 'maki' as const, rezept: null, handgriffe: [], zwischenstand: null, seit: 0 } },
      { ...ruhig, ablauf: { art: 'regalZu' as const, seit: 0 } },
    ];
    for (const lage of lagen) {
      const beim = (ort: Ort) => griffAmTresen({ ...lage, plaetze }, { gaeste }, ort);
      expect([beim([0, 44]), beim([-20, 44]), beim([0, 44.1]), beim([-20, 44.1])]).toEqual([null, null, hinstellen, abraeumen(0)]);
    }
    const fertig = { ...ruhig, vorDemChef: { rezept: 'lachs-nigiri', stuecke: 1, handgriffe: [], qualitaet: 83 } };
    expect(griffAmTresen({ ...fertig, plaetze }, { gaeste }, [0, 44])).toEqual(hinstellen);
  });
});
