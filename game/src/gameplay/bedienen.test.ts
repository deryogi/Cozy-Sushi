import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import {
  type Bestellung,
  type Ereignis,
  gastlage,
  type Inhalte,
  lage,
  offeneWuensche,
  type Ort,
  type Platz,
  type Spiel,
  Spielstand,
} from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';
import { abrechnung } from './preis.ts';
import { fertiges } from './qualitaet.ts';
import {
  beiHandgriff,
  beimGast,
  bisErSitzt,
  fahre,
  geladen,
  inDenMuell,
  macheNigiri,
  MAKI,
  mitGaesten,
  NIGIRI,
  raeumeTellerAb,
  stelleTeller,
  tippe,
  tippeGast,
  vomChefZu,
  vonDerAblageZu,
  vorrat,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { gaeste, geld, ablage, gesten } = inhalte.balancing;
const { essen, freuen, hinuebergleiten, falsches, winken, hinausgehen, eingangAbstand } = gaeste;

const KATZE = 0;
const FROSCH = 1;
const AM_NIGIRI: Ort = ablage.plaetze.find((p) => p.sushi === 'nigiri')!.stuecke[0]!;
const AM_MAKI: Ort = ablage.plaetze.find((p) => p.sushi === 'maki')!.stuecke[0]!;
/** Wo das erste Stück vor dem Chef liegt. */
const VOR_DEM_CHEF = (rezept: string): Ort => inhalte.rezepte.find((r) => r.id === rezept)!.fertig.orte[0]!;
const NIGIRI_VORN = VOR_DEM_CHEF(NIGIRI);
const MAKI_VORN = VOR_DEM_CHEF(MAKI);

type Sitzt = Extract<Platz, { zustand: 'sitzt' }>;
type Sorte = typeof NIGIRI | typeof MAKI;

const stueck = (rezept: Sorte, qualitaet = 100) => ({ rezept, qualitaet });
const viele = (anzahl: number, rezept: Sorte, qualitaet = 100) => Array.from({ length: anzahl }, () => stueck(rezept, qualitaet));
const bestellung = (nigiri: number, maki: number): Bestellung => [
  ...(nigiri ? [{ rezept: NIGIRI, stuecke: nigiri }] : []),
  ...(maki ? [{ rezept: MAKI, stuecke: maki }] : []),
];
const sitzt = (nigiri: number, maki: number, mehr: Partial<Sitzt> = {}): Sitzt => ({
  zustand: 'sitzt',
  gast: 'gast-katze',
  teller: 'frisch',
  bestellung: bestellung(nigiri, maki),
  stuecke: [],
  isst: null,
  pause: null,
  ...mehr,
});
const leer: Platz = { zustand: 'leer', teller: null, gastIn: null };
const zahlt = (preis = 80, trinkgeld = 12): Platz => ({ zustand: 'zahlt', gast: 'gast-katze', teller: 'frisch', preis, trinkgeld });
/** Ein Stück, das der Gast schon hat. */
const hat = (rezept: Sorte, mehr: Partial<Sitzt['stuecke'][number]> = {}) => ({
  ...stueck(rezept),
  anteil: null,
  ankunftIn: 0,
  gegessen: false,
  ...mehr,
});

function vorDemChef(rezept: Sorte, stuecke: number, daten: Inhalte = inhalte) {
  const eines = daten.rezepte.find((r) => r.id === rezept)!;
  const handgriffe = eines.handgriffe.map(() => ({ von: 'spieler' as const, note: 'sauber' as const, versatz: [0, 0] as Ort }));
  return { ...fertiges(eines, handgriffe, daten.balancing).vorDemChef, stuecke };
}

type Aufbau = {
  katze?: Platz;
  frosch?: Platz;
  chef?: [Sorte, number];
  ablage?: Spielstand['ablage'];
  daten?: Inhalte;
  zufall?: number;
};

/** Ein Spiel mitten am Abend: wer wo sitzt und was wo liegt. */
function spielMit({ katze = leer, frosch = leer, chef, ablage = [], daten = inhalte, zufall = 1 }: Aufbau): Spiel {
  const stand = Spielstand.parse({
    ...vorrat(daten),
    zufall,
    plaetze: [katze, frosch],
    bisherBestellt: 2,
    letzteBestellung: bestellung(0, 2),
    vorDemChef: chef ? vorDemChef(...chef, daten) : null,
    ablage,
    kenntServieren: true,
  });
  return erzeugeSpiel(daten, stand, zufall);
}

const platz = (spiel: Spiel, nummer = KATZE) => spiel.stand.plaetze[nummer]!;
const gast = (spiel: Spiel, nummer = KATZE) => platz(spiel, nummer) as Sitzt;
const arten = (ereignisse: Ereignis[]) => ereignisse.map((e) => e.art);
const ziel = (spiel: Spiel) => {
  const { gezogen } = spiel;
  return gezogen?.was === 'fertiges' || gezogen?.was === 'vorrat' ? gezogen.ziel : undefined;
};
const schwebend = (spiel: Spiel) => (spiel.gezogen?.was === 'fertiges' || spiel.gezogen?.was === 'vorrat' ? spiel.gezogen.stuecke : 0);

function mit(aendere: (balancing: Inhalte['balancing']) => void): Inhalte {
  const daten = structuredClone(inhalte);
  aendere(daten.balancing);
  return daten;
}

describe('kommen und bestellen', () => {
  test('die Katze tritt ein, sitzt und bestellt, an den anderen Hocker kommt erst nach dem ersten Servieren jemand', () => {
    const spiel = erzeugeSpiel(inhalte, null, 1);
    expect(spiel.vergehen(gaeste.ersterGastNach - 0.01)).toEqual([]);
    expect(spiel.vergehen(0.01)).toEqual([{ art: 'gastKommt', platz: KATZE }]);
    expect(spiel.vergehen(gaeste.hereinkommen + gaeste.hinsetzen - 0.01)).toEqual([]);
    expect(spiel.vergehen(0.01)).toEqual([{ art: 'bestellt', platz: KATZE, bestellung: gaeste.ersteBestellungen[0] }]);
    expect(spiel.vergehen(1e6)).toEqual([]);
    expect(platz(spiel, FROSCH)).toEqual(leer);
    expect(geladen(spiel)).toEqual(spiel.stand);
  });

  test('eine Sekunde nach dem allerersten angekommenen Stück tritt der Frosch ein und bekommt die zweite feste Bestellung', () => {
    const spiel = mitGaesten(inhalte);
    bisErSitzt(inhalte, spiel);
    stelleTeller(inhalte, spiel, KATZE);
    const mitTeller = erzeugeSpiel(inhalte, { ...spiel.stand, vorDemChef: vorDemChef(NIGIRI, 1) }, 1);
    vomChefZu(inhalte, mitTeller, KATZE);
    expect(mitTeller.stand.kenntServieren).toBe(false);
    expect(arten(mitTeller.vergehen(hinuebergleiten))).toEqual(['serviert']);
    expect(mitTeller.stand.kenntServieren).toBe(true);
    expect(mitTeller.vergehen(gaeste.ersterNachbarNach)).toEqual([{ art: 'gastKommt', platz: FROSCH }]);
    mitTeller.vergehen(gaeste.hereinkommen + gaeste.hinsetzen);
    expect(gast(mitTeller, FROSCH)).toMatchObject({ gast: gaeste.arten[1], bestellung: gaeste.ersteBestellungen[1] });
  });

  test('danach kommt jede der acht Bestellungen vor, und nie zweimal dieselbe hintereinander', () => {
    let stand = spielMit({}).stand as Spielstand;
    const bestellt: string[] = [];
    for (let besuch = 0; besuch < 200; besuch++) {
      // Derselbe Abend geht weiter: Zufall und letzte Bestellung bleiben, auf den Hocker kommt der nächste.
      const spiel = erzeugeSpiel(inhalte, { ...stand, plaetze: [{ zustand: 'leer', teller: null, gastIn: 1 }, leer], eingangFreiIn: 0 }, 1);
      for (const e of spiel.vergehen(40)) if (e.art === 'bestellt') bestellt.push(JSON.stringify(e.bestellung));
      stand = geladen(spiel);
    }
    expect(bestellt).toHaveLength(200);
    expect(new Set(bestellt)).toEqual(new Set(gaeste.bestellungen.map((eine) => JSON.stringify(eine))));
    expect(bestellt.filter((eine, i) => eine === bestellt[i - 1])).toEqual([]);
  });

  test('Wartezeit wirkt nirgends: Er wartet unbegrenzt, und nichts ändert sich', () => {
    const spiel = spielMit({ katze: sitzt(2, 0), frosch: zahlt() });
    const vorher = geladen(spiel);
    expect(spiel.vergehen(1e7)).toEqual([]);
    expect(spiel.stand).toEqual(vorher);
  });
});

describe('ein Schub vom Platz vor dem Chef oder von der Ablage', () => {
  test('alle fehlenden Maki gehen hinüber, der Rest bleibt vor dem Chef', () => {
    const spiel = spielMit({ frosch: sitzt(0, 4), chef: [MAKI, 8] });
    fahre(spiel, [MAKI_VORN, [MAKI_VORN[0], MAKI_VORN[1] + gesten.servierenWeg - 0.1]]);
    expect(schwebend(spiel)).toBe(8);
    spiel.eingabe({ art: 'ziehen', ort: beimGast(inhalte, FROSCH) });
    expect(schwebend(spiel)).toBe(4);
    expect(ziel(spiel)).toEqual({ art: 'gast', platz: FROSCH, falsch: false });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([
      { art: 'gegeben', platz: FROSCH, rezept: MAKI, stuecke: 4, von: 'vorDemChef', falsch: false },
    ]);
    expect(spiel.stand.vorDemChef?.stuecke).toBe(4);
    expect(gast(spiel, FROSCH).stuecke).toEqual(Array(4).fill(hat(MAKI, { ankunftIn: hinuebergleiten })));
    expect(offeneWuensche(gast(spiel, FROSCH))).toEqual([{ rezept: MAKI, fehlt: 0, unterwegs: 4 }]);
    expect(geladen(spiel)).toEqual(spiel.stand);
  });

  test('war es das letzte, ist der Platz vor dem Chef sofort frei', () => {
    const spiel = spielMit({ katze: sitzt(2, 0), chef: [NIGIRI, 1] });
    vomChefZu(inhalte, spiel, KATZE);
    expect(spiel.stand).toMatchObject({ vorDemChef: null, ablauf: null });
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('von der Ablage schweben nur die fehlenden, und die ältesten gehen zuerst, auch in Teilen', () => {
    const liegt = [stueck(MAKI, 60), stueck(NIGIRI, 70), stueck(MAKI, 80), stueck(MAKI, 90)];
    const spiel = spielMit({ frosch: sitzt(0, 2), ablage: liegt });
    spiel.eingabe({ art: 'aufsetzen', ort: AM_MAKI });
    expect(spiel.gezogen).toMatchObject({ was: 'vorrat', rezept: MAKI, ziel: null });
    spiel.eingabe({ art: 'ziehen', ort: beimGast(inhalte, FROSCH) });
    expect(schwebend(spiel)).toBe(2);
    expect(arten(spiel.eingabe({ art: 'absetzen' }))).toEqual(['gegeben']);
    expect(gast(spiel, FROSCH).stuecke.map((s) => s.qualitaet)).toEqual([60, 80]);
    expect(spiel.stand.ablage).toEqual([stueck(NIGIRI, 70), stueck(MAKI, 90)]);
  });

  test('die Sorte bestimmt das Stück am Finger', () => {
    const spiel = spielMit({ katze: sitzt(1, 2), ablage: [stueck(MAKI), stueck(NIGIRI)] });
    spiel.eingabe({ art: 'aufsetzen', ort: AM_NIGIRI });
    expect(spiel.gezogen).toMatchObject({ was: 'vorrat', rezept: NIGIRI });
  });

  test('Teillieferung: Er isst, was da ist, und wartet dann auf den Rest', () => {
    const spiel = spielMit({ katze: sitzt(2, 0), chef: [NIGIRI, 1] });
    vomChefZu(inhalte, spiel, KATZE);
    expect(arten(spiel.vergehen(hinuebergleiten))).toEqual(['serviert']);
    expect(gastlage(platz(spiel))).toBe('isst');
    expect(spiel.vergehen(essen)).toEqual([{ art: 'aufgegessen', platz: KATZE, rezept: NIGIRI, falsch: false }]);
    expect(gastlage(platz(spiel))).toBe('wartet');
    expect(offeneWuensche(platz(spiel))).toEqual([{ rezept: NIGIRI, fehlt: 1, unterwegs: 0 }]);
  });

  test('zu kurz geschoben geschieht nichts', () => {
    const spiel = spielMit({ katze: sitzt(2, 0), chef: [NIGIRI, 1] });
    const vorher = geladen(spiel);
    expect(zug(spiel, NIGIRI_VORN, [-20, NIGIRI_VORN[1] + gesten.servierenWeg - 0.1])).toEqual([]);
    expect(spiel.stand).toEqual(vorher);
  });

  test('ist niemand hungrig, hebt sich von der Ablage ein Stück, und vor dem Chef schweben alle ohne Ziel', () => {
    const spiel = spielMit({ katze: zahlt(), chef: [MAKI, 8], ablage: viele(2, NIGIRI) });
    const vorher = geladen(spiel);
    fahre(spiel, [AM_NIGIRI, beimGast(inhalte, FROSCH)]);
    expect(spiel.gezogen).toMatchObject({ was: 'vorrat', stuecke: 1, ziel: null });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    fahre(spiel, [MAKI_VORN, beimGast(inhalte, FROSCH)]);
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', stuecke: 8, ziel: null });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(spiel.stand).toEqual(vorher);
  });

  test('über der Ablage gilt das Ablegen, auch wenn weit nach oben geschoben ist', () => {
    // Die Ablage liegt hier höher, damit der Weg zu ihr auch als Schub zu den Gästen zählte.
    const daten = mit((b) => (b.ablage.ort = [30, 20]));
    const { ort, fangbereich } = daten.balancing.ablage;
    const spiel = spielMit({ katze: sitzt(2, 0), frosch: sitzt(2, 0), chef: [NIGIRI, 1], daten });
    const ueberDerAblage: Ort = [ort[0], ort[1] + fangbereich - gesten.ablegenSchwebehoehe - 1];
    fahre(spiel, [NIGIRI_VORN, ueberDerAblage]);
    expect(ueberDerAblage[1] - NIGIRI_VORN[1]).toBeGreaterThanOrEqual(gesten.servierenWeg);
    expect(ziel(spiel)).toEqual({ art: 'ablage', stuecke: 1 });
    expect(arten(spiel.eingabe({ art: 'absetzen' }))).toEqual(['abgelegt']);
  });
});

describe('wer es bekommt', () => {
  const beide = (katze: Platz, frosch: Platz, daten = inhalte) => {
    const spiel = spielMit({ katze, frosch, chef: [NIGIRI, 1], daten });
    spiel.eingabe({ art: 'aufsetzen', ort: NIGIRI_VORN });
    return spiel;
  };
  const bei = (spiel: Spiel, x: number) => {
    spiel.eingabe({ art: 'ziehen', ort: [x, 32] });
    const an = ziel(spiel);
    return an?.art === 'gast' ? an.platz : null;
  };

  test('der Gast auf der Seite des Fingers, bei genau 0 wie zuletzt, zu Beginn der linke', () => {
    const spiel = beide(sitzt(2, 0), sitzt(2, 0));
    expect(bei(spiel, 0)).toBe(KATZE);
    expect(bei(spiel, 0.1)).toBe(FROSCH);
    expect(bei(spiel, 0)).toBe(FROSCH);
    expect(bei(spiel, -30)).toBe(KATZE);
    expect(bei(spiel, 0)).toBe(KATZE);
  });

  test('in der Mitte bekommt es der, dem die Sorte als Einzigem fehlt', () => {
    const spiel = beide(sitzt(0, 2), sitzt(2, 0));
    expect(bei(spiel, -gesten.servierenMitte)).toBe(FROSCH);
    expect(bei(spiel, -gesten.servierenMitte - 0.1)).toBe(KATZE);
    expect(ziel(spiel)).toMatchObject({ falsch: true });
    const schmal = beide(sitzt(0, 2), sitzt(2, 0), mit((b) => (b.gesten.servierenMitte = 2)));
    expect(bei(schmal, -5)).toBe(KATZE);
  });

  test('sitzt auf der Seite kein hungriger Gast, bekommt es der andere, aber nur, wenn es ihm fehlt', () => {
    expect(bei(beide(zahlt(), sitzt(2, 0)), -30)).toBe(FROSCH);
    expect(bei(beide(leer, sitzt(0, 2)), -30)).toBeNull();
  });

  test('nimmt der Gewählte nichts an oder ist auf seinem Teller kein Platz, geht es nicht ersatzweise an den anderen', () => {
    const blockiert = sitzt(2, 0, { stuecke: [hat(MAKI, { anteil: 20, gegessen: true })], pause: { art: 'blockiert', seit: 0 } });
    expect(bei(beide(blockiert, sitzt(2, 0)), -30)).toBeNull();
    const voll = sitzt(2, 2, { stuecke: [hat(NIGIRI), hat(NIGIRI)], isst: { stueck: 0, seit: 0 } });
    expect(bei(beide(voll, sitzt(2, 0)), -30)).toBeNull();
  });

  test('das Ziel richtet sich auch aus, wenn nur die Zeit vergeht', () => {
    const blockiert = sitzt(2, 0, { stuecke: [hat(MAKI, { anteil: 20, gegessen: true })], pause: { art: 'blockiert', seit: 0 } });
    const spiel = beide(blockiert, leer);
    expect(bei(spiel, -20)).toBeNull();
    spiel.vergehen(falsches.blockade);
    expect(ziel(spiel)).toEqual({ art: 'gast', platz: KATZE, falsch: false });
  });
});

describe('essen und freuen', () => {
  test('erst das angefangene, dann gleich das falsche, erst danach der Rest', () => {
    const katze = sitzt(1, 2, { stuecke: [hat(MAKI), hat(MAKI)], isst: { stueck: 0, seit: essen - 1 } });
    const spiel = spielMit({ katze, chef: [NIGIRI, 1], ablage: [stueck(MAKI)] });
    vonDerAblageZu(inhalte, spiel, AM_MAKI, KATZE);
    // Ein zweites Maki fehlte nicht mehr: Es ist das falsche.
    expect(gast(spiel).stuecke.map((s) => s.anteil === null)).toEqual([true, true, false]);
    const gegessen = spiel.vergehen(100).flatMap((e) => (e.art === 'aufgegessen' ? [e.falsch] : []));
    expect(gegessen).toEqual([false, true, false]);
  });

  test('gleitet das falsche noch, fängt er so lange nichts anderes an', () => {
    const katze = sitzt(1, 2, { stuecke: [hat(MAKI), hat(MAKI)], isst: { stueck: 0, seit: essen - 0.1 } });
    const spiel = spielMit({ katze, ablage: [stueck(MAKI)] });
    vonDerAblageZu(inhalte, spiel, AM_MAKI, KATZE);
    expect(arten(spiel.vergehen(0.2))).toEqual(['aufgegessen']);
    expect(gastlage(platz(spiel))).toBe('wartet');
    expect(spiel.vergehen(hinuebergleiten - 0.2)).toEqual([{ art: 'serviert', platz: KATZE }]);
    expect(gast(spiel).isst).toEqual({ stueck: 2, seit: 0 });
  });

  test.each([
    [100, 3],
    [70, 2],
    [50, 1],
  ])('bedient: Er freut sich nach der Qualität %i mit %i Blüten und isst danach weiter', (qualitaet, blueten) => {
    const katze = sitzt(2, 0, { stuecke: [hat(NIGIRI, { qualitaet })], isst: { stueck: 0, seit: 1 } });
    const spiel = spielMit({ katze, ablage: [stueck(NIGIRI, qualitaet)] });
    vonDerAblageZu(inhalte, spiel, AM_NIGIRI, KATZE);
    expect(spiel.vergehen(hinuebergleiten)).toEqual([
      { art: 'serviert', platz: KATZE },
      { art: 'bedient', platz: KATZE, blueten },
    ]);
    expect(gastlage(platz(spiel))).toBe('freut');
    spiel.vergehen(freuen - 0.01);
    expect(gast(spiel).isst?.seit).toBeCloseTo(1 + hinuebergleiten);
    spiel.vergehen(0.01);
    expect(gastlage(platz(spiel))).toBe('isst');
    expect(arten(spiel.vergehen(2 * essen))).toEqual(['aufgegessen', 'aufgegessen', 'moechteZahlen']);
  });

  test('auch in zwei Schritten bedient: Mehrere Stücke kommen im selben Moment als einmal serviert an', () => {
    const spiel = spielMit({ frosch: sitzt(0, 3), chef: [MAKI, 8] });
    vomChefZu(inhalte, spiel, FROSCH);
    expect(spiel.vergehen(hinuebergleiten)).toEqual([
      { art: 'serviert', platz: FROSCH },
      { art: 'bedient', platz: FROSCH, blueten: 3 },
    ]);
  });
});

describe('falsches Essen', () => {
  const beimNigiri = (aufbau: Aufbau = {}) => spielMit({ katze: sitzt(0, 2), chef: [NIGIRI, 1], ...aufbau });

  test('er nimmt es, zahlt einen gezogenen Anteil, ist nach dem Essen blockiert, und die Bestellung bleibt offen', () => {
    const spiel = beimNigiri();
    const zufall = spiel.stand.zufall;
    expect(vomChefZu(inhalte, spiel, KATZE)).toEqual([
      { art: 'gegeben', platz: KATZE, rezept: NIGIRI, stuecke: 1, von: 'vorDemChef', falsch: true },
    ]);
    const { anteil } = gast(spiel).stuecke[0]!;
    expect(anteil).toBeGreaterThanOrEqual(falsches.anteil.von);
    expect(anteil).toBeLessThanOrEqual(falsches.anteil.bis);
    expect(spiel.stand.zufall).not.toBe(zufall);
    expect(spiel.vergehen(hinuebergleiten + essen)).toEqual([
      { art: 'serviert', platz: KATZE },
      { art: 'aufgegessen', platz: KATZE, rezept: NIGIRI, falsch: true },
    ]);
    expect(gastlage(platz(spiel))).toBe('blockiert');
    expect(offeneWuensche(platz(spiel))).toEqual([{ rezept: MAKI, fehlt: 2, unterwegs: 0 }]);
    spiel.vergehen(falsches.blockade - 0.01);
    expect(gastlage(platz(spiel))).toBe('blockiert');
    spiel.vergehen(0.01);
    expect(gastlage(platz(spiel))).toBe('wartet');
  });

  test('der Anteil liegt immer in der Spanne und trifft beide Enden', () => {
    const anteile = new Set<number>();
    for (let zufall = 0; zufall < 400; zufall++) {
      const spiel = beimNigiri({ zufall });
      vomChefZu(inhalte, spiel, KATZE);
      anteile.add(gast(spiel).stuecke[0]!.anteil!);
    }
    const { von, bis } = falsches.anteil;
    expect([...anteile].sort((a, b) => a - b)).toEqual(Array.from({ length: bis - von + 1 }, (_, i) => von + i));
  });

  test('vom Loslassen bis zum Ende der Blockade nimmt er nichts an, auch nichts Bestelltes', () => {
    const spiel = beimNigiri({ ablage: viele(4, MAKI) });
    vomChefZu(inhalte, spiel, KATZE);
    for (const sekunden of [0, hinuebergleiten, essen, falsches.blockade - 0.01]) {
      spiel.vergehen(sekunden);
      expect(vonDerAblageZu(inhalte, spiel, AM_MAKI, KATZE)).toEqual([]);
    }
    spiel.vergehen(0.01);
    expect(arten(vonDerAblageZu(inhalte, spiel, AM_MAKI, KATZE))).toEqual(['gegeben']);
  });

  const zweiFalsche = sitzt(0, 2, {
    stuecke: [hat(NIGIRI, { anteil: 10, gegessen: true }), hat(NIGIRI, { anteil: 30, gegessen: true })],
  });

  test('nach zwei falschen Stücken winkt er ab, der Stand bleibt, und Bestelltes nimmt er weiter', () => {
    const spiel = beimNigiri({ katze: zweiFalsche, ablage: viele(2, MAKI) });
    const vorher = geladen(spiel);
    expect(vomChefZu(inhalte, spiel, KATZE)).toEqual([{ art: 'winktAb', platz: KATZE }]);
    expect(spiel.stand).toEqual(vorher);
    expect(arten(vonDerAblageZu(inhalte, spiel, AM_MAKI, KATZE))).toEqual(['gegeben']);
  });

  test('wie viele er nimmt, steht in den Daten', () => {
    const daten = mit((b) => (b.gaeste.falsches.hoechstens = 3));
    expect(arten(vomChefZu(daten, beimNigiri({ katze: zweiFalsche, daten }), KATZE))).toEqual(['gegeben']);
  });

  test('die Sackgasse aus E-070: Beide winken ab, und ein Zug in den Müll macht Platz für ein Nigiri', () => {
    const satt = sitzt(2, 0, {
      stuecke: [hat(MAKI, { anteil: 10, gegessen: true }), hat(MAKI, { anteil: 30, gegessen: true })],
    });
    const spiel = spielMit({ katze: satt, frosch: satt, chef: [MAKI, 8], ablage: viele(8, MAKI) });
    for (const platz of [KATZE, FROSCH]) {
      expect(vomChefZu(inhalte, spiel, platz)).toEqual([{ art: 'winktAb', platz }]);
      expect(vonDerAblageZu(inhalte, spiel, AM_MAKI, platz)).toEqual([{ art: 'winktAb', platz }]);
    }
    expect(inDenMuell(inhalte, spiel, MAKI_VORN)).toEqual([{ art: 'weggeworfen', was: 'fertiges' }]);
    expect(lage(spiel.stand)).toBe('frei');
    expect(spiel.stand.ablage).toHaveLength(8);
    macheNigiri(inhalte, spiel);
    expect(arten(vomChefZu(inhalte, spiel, KATZE))).toEqual(['gegeben']);
  });
});

describe('Preis und Trinkgeld', () => {
  const gegeben = (rezept: Sorte, qualitaet: number, anteil: number | null = null) => ({ ...hat(rezept), qualitaet, anteil, gegessen: true });

  test.each([
    ['1+2 mit 94 und 88', [gegeben(NIGIRI, 94), gegeben(MAKI, 88), gegeben(MAKI, 88)], 5, 60, 15],
    ['1+2 alles mit 50', [gegeben(NIGIRI, 50), gegeben(MAKI, 50), gegeben(MAKI, 50)], 3, 57, 8],
    // Im Beispiel 3 des Designs sind 88 zwei Blüten (5 %), die 25 % ergeben sich also mit Zufall 10.
    ['0+3 und ein falsches Nigiri zu 20 %', [gegeben(MAKI, 88), gegeben(MAKI, 88), gegeben(MAKI, 88), gegeben(NIGIRI, 94, 20)], 10, 38, 8],
  ])('Rechenbeispiel %s', (_, stuecke, zufall, preis, trinkgeld) => {
    expect(abrechnung(stuecke, zufall, inhalte)).toEqual({ preis, trinkgeld });
  });

  test('genau 4 bleibt 4, und Falsches bringt immer mindestens 1', () => {
    expect(abrechnung([gegeben(NIGIRI, 50)], 0, inhalte).trinkgeld).toBe(4);
    const daten = structuredClone(inhalte);
    daten.rezepte.find((r) => r.id === MAKI)!.ergibt.grundpreis = 1;
    expect(abrechnung([gegeben(NIGIRI, 100), gegeben(MAKI, 50, 1)], 0, daten).preis).toBe(41);
  });

  test('Sockel, Wünsche und Grundpreis kommen aus den Daten', () => {
    const daten = structuredClone(inhalte);
    daten.balancing.geld.sockel = 50;
    daten.balancing.geld.trinkgeld.wuensche = 20;
    daten.rezepte.find((r) => r.id === NIGIRI)!.ergibt.grundpreis = 100;
    expect(abrechnung([gegeben(NIGIRI, 50)], 0, daten)).toEqual({ preis: 75, trinkgeld: 20 });
  });

  test('beim Wechsel zu zahlt steht beides fest, der Zufall einmal gezogen und in seiner Spanne', () => {
    const zufallsteile = new Set<number>();
    for (let zufall = 0; zufall < 300; zufall++) {
      const spiel = spielMit({ katze: sitzt(1, 0, { stuecke: [hat(NIGIRI)], isst: { stueck: 0, seit: essen - 0.5 } }), zufall });
      spiel.vergehen(1);
      const dort = platz(spiel);
      if (dort.zustand !== 'zahlt') throw new Error('er möchte nicht zahlen');
      expect(dort.preis).toBe(40);
      // 40 × (10 Wünsche + 10 für drei Blüten + Zufall) Prozent, aufgerundet
      zufallsteile.add(dort.trinkgeld);
      expect(spiel.stand.zufall).not.toBe(zufall);
      const vorher = geladen(spiel);
      expect(spiel.vergehen(1e6)).toEqual([]);
      expect(spiel.stand).toEqual(vorher);
    }
    const { von, bis } = geld.trinkgeld.zufall;
    const moeglich = Array.from({ length: bis - von + 1 }, (_, i) => Math.ceil((40 * (20 + von + i)) / 100));
    expect([...zufallsteile].sort((a, b) => a - b)).toEqual([...new Set(moeglich)]);
  });
});

describe('abkassieren, gehen, nachkommen', () => {
  test('ein Tipp schreibt Preis und Trinkgeld gut, ein zweiter bringt nichts', () => {
    const spiel = spielMit({ katze: zahlt(80, 12) });
    expect(tippeGast(inhalte, spiel, KATZE)).toEqual([{ art: 'abkassiert', platz: KATZE, preis: 80, trinkgeld: 12 }]);
    expect(spiel.stand).toMatchObject({ geld: 92, kenntAbkassieren: true });
    expect(platz(spiel)).toEqual({ zustand: 'geht', gast: 'gast-katze', teller: 'benutzt', seit: 0, aufstehenNach: winken });
    expect(tippeGast(inhalte, spiel, KATZE)).toEqual([]);
    expect(spiel.stand.geld).toBe(92);
  });

  test.each([
    ['knapp daneben abgehoben', [-20 + gaeste.abkassieren.tippweg - 0.1, 60], 92],
    ['um den Tippweg daneben', [-20 + gaeste.abkassieren.tippweg, 60], 0],
  ] as [string, Ort, number][])('%s', (_, ende, summe) => {
    const spiel = spielMit({ katze: zahlt() });
    zug(spiel, [-20, 60], ende);
    expect(spiel.stand.geld).toBe(summe);
  });

  test('ein Gast, der noch isst, lässt sich nicht abkassieren, auch wenn er inzwischen zahlen möchte', () => {
    const spiel = spielMit({ katze: sitzt(1, 0, { stuecke: [hat(NIGIRI)], isst: { stueck: 0, seit: essen - 0.5 } }) });
    spiel.eingabe({ art: 'aufsetzen', ort: [-20, 60] });
    spiel.vergehen(1);
    expect(platz(spiel).zustand).toBe('zahlt');
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(spiel.stand.geld).toBe(0);
  });

  test.each([
    ['mitten im Handgriff', 'handgriff'],
    ['mitten im Übergang', 'uebergang'],
  ])('%s ändert der Tipp nur Geld und Platz', (_, erwartet) => {
    const kueche = beiHandgriff(inhalte, 'andruecken');
    tippe(kueche, [-10, 0]);
    const art = erwartet === 'uebergang' ? { ablauf: { art: 'uebergang' as const, seit: 0.1 } } : {};
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse({ ...kueche.stand, ...art, plaetze: [zahlt(), leer] }), 1);
    expect(lage(spiel.stand)).toBe(erwartet);
    const { geld: _g, plaetze: _p, kenntAbkassieren: _k, ...vorher } = spiel.stand;
    expect(arten(tippeGast(inhalte, spiel, KATZE))).toEqual(['abkassiert']);
    const { geld: summe, plaetze: _q, kenntAbkassieren: _l, ...nachher } = spiel.stand;
    expect(summe).toBe(92);
    expect(nachher).toEqual(vorher);
  });

  test('er winkt, geht, der Platz ist frei, und nach 5 bis 15 Sekunden kommt ein neuer', () => {
    const spiel = spielMit({ katze: zahlt() });
    tippeGast(inhalte, spiel, KATZE);
    raeumeTellerAb(inhalte, spiel, KATZE);
    expect(spiel.vergehen(winken + hinausgehen)).toEqual([]);
    const dort = platz(spiel);
    if (dort.zustand !== 'leer') throw new Error('er ist noch da');
    const { von, bis } = gaeste.neuerGastNach;
    expect(dort.gastIn).toBeGreaterThanOrEqual(von);
    expect(dort.gastIn).toBeLessThanOrEqual(bis);
    expect(spiel.vergehen(dort.gastIn! - 0.01)).toEqual([]);
    expect(spiel.vergehen(0.01)).toEqual([{ art: 'gastKommt', platz: KATZE }]);
  });

  test('beide gleichzeitig abkassiert: Der zweite bleibt so viel länger sitzen, dass sie im Eingang Abstand halten', () => {
    const spiel = spielMit({ katze: zahlt(), frosch: zahlt(10, 1) });
    tippeGast(inhalte, spiel, FROSCH);
    tippeGast(inhalte, spiel, KATZE);
    expect(platz(spiel, FROSCH)).toMatchObject({ aufstehenNach: winken });
    expect(platz(spiel, KATZE)).toMatchObject({ aufstehenNach: winken + eingangAbstand });
    expect(spiel.stand.geld).toBe(103);
  });

  test('wer eintreten will, während gleich jemand durch den Eingang geht, wartet den Abstand ab', () => {
    const geht: Platz = { zustand: 'geht', gast: 'gast-frosch', teller: 'benutzt', seit: winken + hinausgehen - 0.5, aufstehenNach: winken };
    const spiel = spielMit({ katze: { ...leer, gastIn: 0 } as Platz, frosch: geht });
    expect(spiel.vergehen(0.5 + eingangAbstand - 0.01)).toEqual([]);
    expect(spiel.vergehen(0.01)).toEqual([{ art: 'gastKommt', platz: KATZE }]);
  });

  test('beide Plätze kommen zugleich: zuerst der linke, der rechte eine Sekunde später', () => {
    const spiel = spielMit({ katze: { ...leer, gastIn: 1 } as Platz, frosch: { ...leer, gastIn: 1 } as Platz });
    expect(spiel.vergehen(1)).toEqual([{ art: 'gastKommt', platz: KATZE }]);
    expect(spiel.vergehen(eingangAbstand)).toEqual([{ art: 'gastKommt', platz: FROSCH }]);
  });
});

describe('abbrechen', () => {
  test.each([
    ['über dem Gast von vor dem Chef', NIGIRI_VORN],
    ['über dem Gast von der Ablage', AM_NIGIRI],
  ])('%s gleitet alles zurück', (_, von) => {
    const spiel = spielMit({ katze: sitzt(2, 0), chef: [NIGIRI, 1], ablage: [stueck(NIGIRI)] });
    const vorher = geladen(spiel);
    fahre(spiel, [von, beimGast(inhalte, KATZE)]);
    expect(ziel(spiel)).toMatchObject({ art: 'gast' });
    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(spiel.stand).toEqual(vorher);
  });

  test('auf dem zahlenden Gast wird nicht abkassiert', () => {
    const spiel = spielMit({ katze: zahlt() });
    spiel.eingabe({ art: 'aufsetzen', ort: [-20, 60] });
    spiel.eingabe({ art: 'abbrechen' });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(spiel.stand.geld).toBe(0);
  });
});

describe('Zeit und Zufall', () => {
  /** Auf sechs Stellen: Viele kleine Schritte summieren sich anders als ein großer. */
  const gerundet = (wert: unknown) => JSON.parse(JSON.stringify(wert, (_, v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v)));

  /** Zehn Runden: 20 Sekunden vergehen, dann werden Teller gestellt und geräumt, allen wird hingeschoben und kassiert. */
  function abend(start: number, schritt: number) {
    const spiel = erzeugeSpiel(inhalte, { ...neuerSpielstand(inhalte, start), ablage: viele(8, MAKI) }, start);
    const ereignisse: Ereignis[] = [];
    for (let runde = 0; runde < 10; runde++) {
      for (let i = 0; i < Math.round(20 / schritt); i++) ereignisse.push(...spiel.vergehen(schritt));
      for (const nummer of [KATZE, FROSCH]) {
        ereignisse.push(
          ...raeumeTellerAb(inhalte, spiel, nummer),
          ...stelleTeller(inhalte, spiel, nummer),
          ...vonDerAblageZu(inhalte, spiel, AM_MAKI, nummer),
          ...tippeGast(inhalte, spiel, nummer),
        );
      }
    }
    return { stand: geladen(spiel), ereignisse };
  }

  test('ein großer Schritt ergibt dasselbe wie viele kleine, auch mit Servieren dazwischen', () => {
    const gross = abend(3, 20);
    const klein = abend(3, 0.1);
    expect(arten(gross.ereignisse)).toEqual(expect.arrayContaining(
      ['tellerHingestellt', 'serviert', 'aufgegessen', 'moechteZahlen', 'abkassiert', 'tellerAbgeraeumt', 'gastKommt'],
    ));
    expect(gerundet(klein)).toEqual(gerundet(gross));
  });

  test('gleicher Start und gleiche Eingaben ergeben dasselbe Spiel, ein anderer Start ein anderes', () => {
    expect(abend(5, 0.1)).toEqual(abend(5, 0.1));
    expect(abend(6, 0.1).stand).not.toEqual(abend(5, 0.1).stand);
  });

  test('geladen mitten im Essen und Gehen spielt es genauso weiter', () => {
    const katze = sitzt(2, 0, { stuecke: [hat(NIGIRI), hat(NIGIRI)], isst: { stueck: 0, seit: 1 } });
    const spiel = spielMit({ katze, frosch: zahlt() });
    tippeGast(inhalte, spiel, FROSCH);
    spiel.vergehen(0.7);
    const zweites = erzeugeSpiel(inhalte, geladen(spiel), 99);
    expect(zweites.vergehen(30)).toEqual(spiel.vergehen(30));
    expect(zweites.stand).toEqual(spiel.stand);
  });

  test('die Dauern von Essen, Winken und Hinausgehen kommen aus den Daten', () => {
    const daten = mit((b) => {
      b.gaeste.essen = 7;
      b.gaeste.winken = 2;
      b.gaeste.hinausgehen = 4.5;
    });
    const spiel = spielMit({ katze: sitzt(1, 0, { stuecke: [hat(NIGIRI)], isst: { stueck: 0, seit: 0 } }), frosch: zahlt(), daten });
    tippeGast(daten, spiel, FROSCH);
    spiel.vergehen(6.4);
    expect(platz(spiel, FROSCH).zustand).toBe('geht');
    spiel.vergehen(0.1);
    expect(platz(spiel, FROSCH).zustand).toBe('leer');
    expect(platz(spiel, KATZE).zustand).toBe('sitzt');
    spiel.vergehen(0.5);
    expect(platz(spiel, KATZE).zustand).toBe('zahlt');
  });

  test('die Dauern von Freuen, Blockade und Hinübergleiten kommen aus den Daten', () => {
    const daten = mit((b) => {
      b.gaeste.freuen = 4;
      b.gaeste.falsches.blockade = 20;
      b.gaeste.hinuebergleiten = 2;
    });
    const freudig = spielMit({ katze: sitzt(1, 0), chef: [NIGIRI, 1], daten });
    vomChefZu(daten, freudig, KATZE);
    expect(freudig.vergehen(1.9)).toEqual([]);
    expect(arten(freudig.vergehen(0.1))).toEqual(['serviert', 'bedient']);
    freudig.vergehen(3.9);
    expect(gastlage(platz(freudig))).toBe('freut');
    freudig.vergehen(0.1);
    expect(gastlage(platz(freudig))).toBe('isst');

    const satt = spielMit({ katze: sitzt(0, 2), chef: [NIGIRI, 1], daten });
    vomChefZu(daten, satt, KATZE);
    satt.vergehen(2 + essen + 19.9);
    expect(gastlage(platz(satt))).toBe('blockiert');
    satt.vergehen(0.1);
    expect(gastlage(platz(satt))).toBe('wartet');
  });
});
