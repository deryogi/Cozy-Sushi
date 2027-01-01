import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { Color } from 'three';
import { build, type Rolldown } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import { inhalte, ladeModell, palette, zuBildschirm } from '../engine/index.ts';
import type { Modell, Ort, Rezept } from '../schema/index.ts';
import type { Ding, Unterschied, Zustand } from './hinweise.probe.ts';
import { erzeugeFuehrungsellipse, erzeugeHilfeHand, erzeugeMarkierung, erzeugeZielumriss, type Hinweis } from './hinweise.ts';

/** B-135: Führungsellipse, Zielumriss, Markierungen und Hilfe-Hand. */

const rezept = inhalte.rezepte.find(({ id }) => id === 'lachs-nigiri')!;
type Handgriff = Rezept['handgriffe'][number];
const handgriff = <G extends Handgriff['geste']>(geste: G) =>
  rezept.handgriffe.find((h): h is Extract<Handgriff, { geste: G }> => h.geste === geste)!;
const kreisen = handgriff('kreisen');
const { markierungen } = handgriff('tippen');
const anrichten = rezept.handgriffe.at(-1) as Extract<Handgriff, { geste: 'ablegen' }>;
const { ablage } = inhalte.balancing;
const ablageOrt = ablage.plaetze.find((platz) => platz.sushi === rezept.sushi)!.stuecke[0]!;

/**
 * Arbeitshöhen aus der Architektur, Tabelle „Arbeitshöhen und Orte für N2 bis N5". Der Umriss auf der Ablage ist die
 * Ausnahme: Er liegt auf dem Boden der Mulde, mit den 0,2 darüber also bei 2,2.
 */
const H = { reis: 10, nigiri: 14, aufDemTeller: 16, muldenboden: 2 };

const srgb = (farbname: string) => new Color(palette.farben[farbname]!.farbe).toArray().map((wert) => wert.toFixed(3));
const HELL = String(srgb('porzellan-rand'));
const DUNKEL = String(srgb('nacht'));

type Flaeche = { art: 'strich' | 'saum'; x: [number, number]; z: [number, number]; deckung: number };

/** Die Rechtecke eines Hinweises, je vier Ecken. */
function flaechen(hinweis: Hinweis): Flaeche[] {
  const ort = hinweis.geometry.getAttribute('position');
  const farbe = hinweis.geometry.getAttribute('color');
  return Array.from({ length: ort.count / 4 }, (_, n) => {
    const ecken = [0, 1, 2, 3].map((k) => 4 * n + k);
    const x = ecken.map((i) => ort.getX(i));
    const z = ecken.map((i) => ort.getZ(i));
    const rgb = String([farbe.getX(4 * n), farbe.getY(4 * n), farbe.getZ(4 * n)].map((wert) => wert.toFixed(3)));
    expect([HELL, DUNKEL]).toContain(rgb);
    return {
      art: rgb === HELL ? 'strich' : 'saum',
      x: [Math.min(...x), Math.max(...x)],
      z: [Math.min(...z), Math.max(...z)],
      deckung: farbe.getW(4 * n),
    };
  });
}

/** Mitten aller Quadrate (0,5 × 0,5 %B) einer Art. */
const zellen = (hinweis: Hinweis, art: Flaeche['art']): [number, number][] =>
  flaechen(hinweis)
    .filter((f) => f.art === art)
    .flatMap((f) =>
      Array.from({ length: Math.round((f.x[1] - f.x[0]) / 0.5) }, (_, n): [number, number] => [f.x[0] + 0.25 + n * 0.5, f.z[0] + 0.25]),
    );

/** Messpunkte mitten im Strich: die Ecke zwischen vier Quadraten derselben Art. */
function innen(hinweis: Hinweis, art: Flaeche['art']): [number, number][] {
  const alle = new Set(zellen(hinweis, art).map(String));
  return zellen(hinweis, art).flatMap(([x, z]): [number, number][] =>
    [[0.5, 0], [0, 0.5], [0.5, 0.5]].every(([dx, dz]) => alle.has(String([x + dx!, z + dz!]))) ? [[x + 0.25, z + 0.25]] : [],
  );
}

function ausdehnung(punkte: [number, number][]) {
  const x = punkte.map((p) => p[0]);
  const z = punkte.map((p) => p[1]);
  return { links: Math.min(...x) - 0.25, rechts: Math.max(...x) + 0.25, hinten: Math.min(...z) - 0.25, vorn: Math.max(...z) + 0.25 };
}

const quader = (breite: number, tiefe: number): Modell => ({
  id: 'probe',
  voxel: 1,
  farben: { a: 'reis' },
  schichten: [Array.from({ length: tiefe }, () => 'a'.repeat(breite))],
});

const alleHinweise = () => [
  erzeugeFuehrungsellipse(kreisen.breite, kreisen.hoehe),
  erzeugeZielumriss([ladeModell('lachs-nigiri')]),
  erzeugeMarkierung(),
  erzeugeHilfeHand(),
];

describe('Bausteine', () => {
  test('sind eben, unbeleuchtet, durchsichtig, ohne Schatten und werden nach der Lackschicht gezeichnet', () => {
    for (const hinweis of alleHinweise()) {
      const y = hinweis.geometry.getAttribute('position');
      for (let i = 0; i < y.count; i++) expect(y.getY(i), hinweis.name).toBe(0);
      expect(hinweis.material.type, hinweis.name).toBe('MeshBasicMaterial');
      expect([hinweis.material.transparent, hinweis.material.depthWrite, hinweis.castShadow]).toEqual([true, false, false]);
      expect(hinweis.material.opacity).toBe(1);
      expect(hinweis.renderOrder).toBeGreaterThan(0);
    }
  });

  test('haben je ihr eigenes Material, damit die Ansicht jedes für sich ein- und ausblenden kann', () => {
    const materialien = [...alleHinweise(), erzeugeMarkierung()].map((hinweis) => hinweis.material);
    expect(new Set(materialien).size).toBe(materialien.length);
  });

  test('sind schnell gebaut, damit das Spiel beim Erzeugen nicht stockt', () => {
    const bauten = {
      ellipse: () => erzeugeFuehrungsellipse(kreisen.breite, kreisen.hoehe),
      'Zielumriss Nigiri': () => erzeugeZielumriss([ladeModell('lachs-nigiri')]),
      'Zielumriss Teller': () => erzeugeZielumriss([ladeModell('teller')]),
      markierung: erzeugeMarkierung,
      hand: erzeugeHilfeHand,
    };
    for (const [name, baue] of Object.entries(bauten)) {
      const dauern = [0, 1, 2].map(() => {
        const start = performance.now();
        baue();
        return performance.now() - start;
      });
      // In Node wenige ms, die Ellipse brauchte vorher über 300. Die weite Grenze verträgt eine ausgelastete Maschine.
      expect(Math.min(...dauern), name).toBeLessThan(150);
    }
  });

  test('Ellipse: gestrichelt rundum, die Mitte des Strichs liegt auf der Ellipse aus dem Rezept', () => {
    expect([kreisen.breite, kreisen.hoehe]).toEqual([44, 34]);
    for (const [breite, hoehe] of [[kreisen.breite, kreisen.hoehe], [60, 20]] as const) {
      const linie = Array.from({ length: 2000 }, (_, n) => {
        const winkel = (2 * Math.PI * n) / 2000;
        return [(breite / 2) * Math.cos(winkel), (hoehe / 2) * Math.sin(winkel)] as const;
      });
      const hell = zellen(erzeugeFuehrungsellipse(breite, hoehe), 'strich');
      for (const [x, z] of hell) expect(Math.min(...linie.map(([a, b]) => Math.hypot(x - a, z - b)))).toBeLessThan(0.8);
      const masse = ausdehnung(hell);
      for (const [ist, soll] of [[masse.rechts, breite / 2], [-masse.links, breite / 2], [masse.vorn, hoehe / 2], [-masse.hinten, hoehe / 2]]) {
        expect(Math.abs(ist! - soll! - 0.75)).toBeLessThan(0.3);
      }
      // Gestrichelt: gut die Hälfte der Linie ist belegt, und in jedem Zwanzigstel des Umlaufs liegt ein Stück.
      const belegt = linie.map(([a, b]) => hell.some(([x, z]) => Math.hypot(x - a, z - b) < 0.5));
      const anteil = belegt.filter(Boolean).length / belegt.length;
      expect(anteil).toBeGreaterThan(0.45);
      expect(anteil).toBeLessThan(0.75);
      for (let n = 0; n < 20; n++) expect(belegt.slice(n * 100, (n + 1) * 100), `Abschnitt ${n}`).toContain(true);
    }
  });

  test('Markierung: 8 breit und 10 hoch um den Ursprung, mit Punkt in der Mitte', () => {
    const hell = zellen(erzeugeMarkierung(), 'strich');
    expect(ausdehnung(hell)).toEqual({ links: -4, rechts: 4, hinten: -5, vorn: 5 });
    expect(hell).toContainEqual([0.25, 0.25]);
    // Zwischen Punkt und Ring ist Luft.
    expect(hell).not.toContainEqual([2.25, 0.25]);
  });

  test('Zielumriss: ein Strich rings um die Grundfläche, nie auf ihr', () => {
    // Zwei gekreuzte Quader wie zwei Teile eines Werkstücks.
    const imKreuz = (x: number, z: number) => (Math.abs(x) < 5 && Math.abs(z) < 2) || (Math.abs(x) < 2 && Math.abs(z) < 5);
    const hell = zellen(erzeugeZielumriss([quader(10, 4), quader(4, 10)]), 'strich');
    expect(ausdehnung(hell)).toEqual({ links: -6, rechts: 6, hinten: -6, vorn: 6 });
    for (const [x, z] of hell) {
      expect(imKreuz(x, z), `${x}, ${z}`).toBe(false);
      const abstand = Math.min(
        Math.hypot(Math.max(0, Math.abs(x) - 5), Math.max(0, Math.abs(z) - 2)),
        Math.hypot(Math.max(0, Math.abs(x) - 2), Math.max(0, Math.abs(z) - 5)),
      );
      expect(abstand, `${x}, ${z}`).toBeLessThan(1);
    }
    // Rundum geschlossen: In jeder Richtung von der Mitte aus kommt ein Strich.
    for (let grad = 0; grad < 360; grad += 3) {
      const [dx, dz] = [Math.cos((grad * Math.PI) / 180), Math.sin((grad * Math.PI) / 180)];
      expect(hell.some(([x, z]) => x * dx + z * dz > 0 && Math.abs(x * dz - z * dx) < 0.5), `${grad} Grad`).toBe(true);
    }
  });

  test('Zielumriss: seitenrichtig, links bleibt links und vorn bleibt vorn', () => {
    // Ein L, in beiden Richtungen unsymmetrisch: ein Balken links und einer vorn, also in den letzten Zeilen.
    const winkel: Modell = { ...quader(10, 8), schichten: [[...Array<string>(6).fill('aa........'), 'aaaaaaaaaa', 'aaaaaaaaaa']] };
    const abstand = (x: number, z: number) =>
      Math.min(
        Math.hypot(Math.max(0, -5 - x, x + 3), Math.max(0, -4 - z, z - 4)),
        Math.hypot(Math.max(0, -5 - x, x - 5), Math.max(0, 2 - z, z - 4)),
      );
    const hell = zellen(erzeugeZielumriss([winkel]), 'strich');
    for (const [x, z] of hell) {
      expect(abstand(x, z), `${x}, ${z}`).toBeGreaterThan(0);
      expect(abstand(x, z), `${x}, ${z}`).toBeLessThan(1);
    }
    // Er folgt dem L auch innen: rechts neben dem linken Balken und hinter dem vorderen.
    expect(hell).toContainEqual([-2.75, -1.75]);
    expect(hell).toContainEqual([1.75, 1.75]);
  });

  test('Zielumriss: mit `breite` um das verkleinerte Stück, der Strich bleibt gleich dick', () => {
    const { breite } = rezept.ergibt;
    expect(breite).toBe(14);
    const masse = ausdehnung(zellen(erzeugeZielumriss([ladeModell(rezept.ergibt.modell)], breite), 'strich'));
    expect([masse.links, masse.rechts]).toEqual([-breite / 2 - 1, breite / 2 + 1]);
    // Das Modell ist 34 × 16, verkleinert also 6,6 tief.
    expect(Math.abs(masse.vorn - ((16 * breite) / 34 / 2 + 1))).toBeLessThan(0.5);
    // Mit dem Strich bleibt er in der Mulde des Brettchens, 16 breit und 10 hoch (Design 5).
    expect(masse.rechts - masse.links).toBeLessThanOrEqual(16);
    expect(masse.vorn - masse.hinten).toBeLessThanOrEqual(10);
  });

  test('Hand: Der Ursprung ist die Fingerkuppe, sie ist durchscheinend und verschwindet hinter nichts', () => {
    const hand = erzeugeHilfeHand();
    const alle = [...zellen(hand, 'strich'), ...zellen(hand, 'saum')];
    const masse = ausdehnung(alle);
    expect(masse.hinten).toBe(-2);
    const kuppe = ausdehnung(alle.filter(([, z]) => z < 0));
    expect([kuppe.links, kuppe.rechts]).toEqual([-2.5, 2.5]);
    // Nach vorn hängt die Hand, so liegt über der Kuppe alles frei.
    expect(masse.vorn).toBeGreaterThan(15);
    for (const { deckung } of flaechen(hand)) expect(deckung).toBeLessThan(0.8);
    expect(hand.material.depthTest).toBe(false);
    expect(hand.renderOrder).toBeGreaterThan(erzeugeMarkierung().renderOrder);
  });
});

/* Ab hier am gerenderten Bild. */

const BREITE = 390;
const HOEHE = 844;
const PROZENT = BREITE / 100;

const ellipse: Ding = { art: 'ellipse', breite: kreisen.breite, hoehe: kreisen.hoehe, ort: kreisen.mitte, h: H.reis };
const marken: Ding[] = markierungen.map((ort) => ({ art: 'markierung', ort, h: H.nigiri }));
const nigiri: Ding = { art: 'stueck', modell: 'lachs-nigiri', ort: [0, 0], fuss: 0, h: H.nigiri };
const teller: Ding = { art: 'stueck', modell: 'teller', ort: anrichten.ziel, fuss: 0, h: 3 };
const zielAufDemTeller: Ding = { art: 'umriss', modelle: ['lachs-nigiri'], ort: anrichten.ziel, h: H.aufDemTeller };
/**
 * Das Brettchen gibt es in diesem Stand noch nicht. Das Schneidebrett hat dasselbe helle Holz und ist 4 hoch, so weit
 * eingesenkt, dass seine Oberseite auf der Höhe des Muldenbodens liegt.
 */
const brett: Ding = { art: 'stueck', modell: 'schneidebrett', ort: ablage.ort, fuss: H.muldenboden - 4, h: H.muldenboden };
const zielAufDerAblage: Ding = { art: 'umriss', modelle: [rezept.ergibt.modell], breite: rezept.ergibt.breite, ort: ablageOrt, h: H.muldenboden };
const hand = (ort: Ort, h: number): Ding => ({ art: 'hand', ort, h });

let browser: Browser;
let seite: Page;
const fehler: string[] = [];

beforeAll(async () => {
  const [gebaut] = (await build({
    configFile: false,
    logLevel: 'error',
    build: { write: false, lib: { entry: join(import.meta.dirname, 'hinweise.probe.ts'), formats: ['iife'], name: 'probe' } },
  })) as Rolldown.RolldownOutput[];
  browser = await starteBrowser();
  seite = await browser.newPage();
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.setContent('<canvas></canvas>');
  await seite.addScriptTag({ content: gebaut!.output[0].code });
  // Das erste Bild einer Bühne kann von den folgenden abweichen.
  await bild([]);
}, 240_000);

afterAll(async () => {
  await browser?.close();
});

const rufe = <T>(funktion: string, ...angaben: unknown[]) =>
  seite.evaluate<T>(`probe.${funktion}(...${JSON.stringify(angaben)})`);
const bild = (dinge: Ding[], zustand: Zustand = 'sichtbar') => rufe<number>('bild', dinge, zustand);
const unterschied = (a: number, b: number, schwelle: number) => rufe<Unterschied>('unterschied', a, b, schwelle);
const farbenBei = (nummer: number, ding: Ding, punkte: [number, number][]) =>
  rufe<[number, number, number][]>('farben', nummer, ding, punkte);

/** Helligkeit von 0 bis 1 wie bei der Kontrastrechnung der WCAG. */
function helligkeit([r, g, b]: [number, number, number]): number {
  const [x, y, z] = [r, g, b].map((wert) => (wert / 255 <= 0.04045 ? wert / 255 / 12.92 : ((wert / 255 + 0.055) / 1.055) ** 2.4));
  return 0.2126 * x! + 0.7152 * y! + 0.0722 * z!;
}
const kontrast = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

describe('Am Bild der Theke', () => {
  const stuecke = [nigiri, teller, brett];
  const hinweise = [ellipse, ...marken, zielAufDemTeller, zielAufDerAblage, hand([0, -30], 4)];

  test('ausgeblendet ändern die Bausteine kein einziges Bild, sichtbar schon', async () => {
    const ohne = await bild(stuecke);
    for (const zustand of ['unsichtbar', 'durchsichtig'] as const) {
      expect((await unterschied(ohne, await bild([...stuecke, ...hinweise], zustand), 0)).anzahl, zustand).toBe(0);
    }
    expect((await unterschied(ohne, await bild([...stuecke, ...hinweise]), 10)).anzahl).toBeGreaterThan(2000);
    expect(fehler).toEqual([]);
  });

  /**
   * Was sich durch einen Hinweis ändert, ist so breit und hoch wie verlangt (in %B) und liegt mittig um `mitte`, in
   * %B ab `ding.ort`. Ein Spiegelbild im Lack läge darunter und machte das Rechteck höher.
   * Die gestreckte Gruppe der Architektur trifft abseits ihrer Mitte nur auf knapp 1 %B.
   */
  async function misst(ding: Ding, unterlagen: Ding[], breite: number, hoehe: number, mitte: Ort = [0, 0]) {
    const wo = await unterschied(await bild(unterlagen), await bild([...unterlagen, ding]), 10);
    const [x, y] = zuBildschirm([ding.ort[0] + mitte[0], ding.ort[1] + mitte[1]], { breite: BREITE, hoehe: HOEHE });
    const name = `${ding.art} bei ${ding.ort}: ${JSON.stringify(wo)}`;
    expect(Math.abs((wo.rechts - wo.links) / PROZENT - breite), `Breite, ${name}`).toBeLessThan(1);
    expect(Math.abs((wo.unten - wo.oben) / PROZENT - hoehe), `Höhe, ${name}`).toBeLessThan(1);
    expect(Math.abs((wo.links + wo.rechts) / 2 - x) / PROZENT, `Ort quer, ${name}`).toBeLessThan(1);
    expect(Math.abs((wo.oben + wo.unten) / 2 - y) / PROZENT, `Ort hoch, ${name}`).toBeLessThan(1);
  }

  // Gemessen wird der helle Strich. Der dunkle Saum ist auf dem Lack kaum zu messen.
  test('Ellipse: 44 × 34 um die Mitte aus dem Rezept', async () => {
    await misst(ellipse, [], 44 + 1.5, 34 + 1.5);
  });

  test('Markierungen: dort, wo das Rezept sie nennt', async () => {
    expect(markierungen).toHaveLength(2);
    // Auf dem Fisch zählt auch der Saum.
    for (const marke of marken) await misst(marke, [nigiri], 9, 11);
  });

  test('Zielumriss: um das Nigiri auf dem Teller und auf dem Brettchen', async () => {
    await misst(zielAufDemTeller, [teller], 36 + 0.5, 18 + 0.5);
    // Die Ablage liegt vorn rechts. Dort erscheint das Rechteck (16,5 x 9,1 in der Mitte) nach Regel 1 als Trapez,
    // von Ecke zu Ecke 17,5 breit und 9,6 hoch.
    await misst(zielAufDerAblage, [brett], 17.5, 9.6);
  });

  test('Hand: Die Fingerkuppe steht am genannten Ort, der Rest hängt darunter', async () => {
    // Das Modell ist 18 × 22, die Kuppe liegt bei 5,5 von links und 2 von oben.
    await misst(hand([-10, 0], H.nigiri), [], 17, 21.5, [3.5, -9]);
  });

  test.each([
    ['Ellipse auf dem Lack', ellipse, [] as Ding[]],
    ['linke Markierung auf dem Fisch', marken[0]!, [nigiri]],
    ['rechte Markierung auf dem Fisch', marken[1]!, [nigiri]],
    ['Zielumriss auf dem Teller', zielAufDemTeller, [teller]],
    ['Zielumriss auf dem Brettchen', zielAufDerAblage, [brett]],
  ])('%s: deutlich zu erkennen', async (_, ding, unterlagen) => {
    const netz =
      ding.art === 'ellipse'
        ? erzeugeFuehrungsellipse(ding.breite, ding.hoehe)
        : ding.art === 'umriss'
          ? erzeugeZielumriss(ding.modelle.map(ladeModell), ding.breite)
          : erzeugeMarkierung();
    const ohne = await bild(unterlagen);
    const mit = await bild([...unterlagen, ding]);
    const hell = innen(netz, 'strich');
    expect(hell.length).toBeGreaterThan(20);
    // Jedem hellen Messpunkt gegenüber der nächste Punkt im Saum.
    const saum = zellen(netz, 'saum');
    const rand = hell.map(([x, z]) => saum.reduce((a, b) => (Math.hypot(b[0] - x, b[1] - z) < Math.hypot(a[0] - x, a[1] - z) ? b : a)));
    const innenFarben = (await farbenBei(mit, ding, hell)).map(helligkeit);
    const randFarben = (await farbenBei(mit, ding, rand)).map(helligkeit);
    const grund = (await farbenBei(ohne, ding, hell)).map(helligkeit);
    const mitte = (werte: number[]) => [...werte].sort((a, b) => a - b)[Math.floor(werte.length / 2)]!;

    // Hell: an jeder Stelle, nirgends von etwas verdeckt.
    expect(Math.min(...innenFarben)).toBeGreaterThan(0.5);
    // Gegen den eigenen Saum, auf jedem Grund.
    expect(mitte(innenFarben.map((wert, i) => kontrast(wert, randFarben[i]!)))).toBeGreaterThan(2.5);
    // Gegen den Lack, dort wo Lack darunter ist.
    const lack = innenFarben.flatMap((wert, i) => (grund[i]! < 0.08 ? [kontrast(wert, grund[i]!)] : []));
    if (ding.art === 'ellipse') expect(lack.length).toBeGreaterThan(hell.length / 2);
    for (const wert of lack) expect(wert).toBeGreaterThan(4.5);
  });

  test('Hand: Das Ziel unter ihr bleibt zu erkennen, und die Markierung ragt darüber hinaus', async () => {
    const unterlagen = [nigiri, ...marken];
    const ding = hand(markierungen[0]!, H.nigiri);
    const ohne = await bild(unterlagen);
    const mit = await bild([...unterlagen, ding]);
    const punkte = innen(erzeugeHilfeHand(), 'strich');
    expect(punkte.length).toBeGreaterThan(200);
    // Wie viel von den Unterschieden darunter bleibt: die Steigung der Helligkeit mit Hand über der ohne Hand.
    const a = (await farbenBei(ohne, ding, punkte)).map(helligkeit);
    const b = (await farbenBei(mit, ding, punkte)).map(helligkeit);
    const schnitt = (werte: number[]) => werte.reduce((summe, wert) => summe + wert, 0) / werte.length;
    const [ma, mb] = [schnitt(a), schnitt(b)];
    const streuung = schnitt(a.map((wert) => (wert - ma) ** 2));
    expect(streuung).toBeGreaterThan(0.01);
    const rest = schnitt(a.map((wert, i) => (wert - ma) * (b[i]! - mb))) / streuung;
    expect(rest).toBeGreaterThan(0.25);
    // Und die Hand selbst ist zu sehen.
    expect(rest).toBeLessThan(0.7);
    expect(schnitt(a.map((wert, i) => Math.abs(wert - b[i]!)))).toBeGreaterThan(0.1);

    // Ein guter Teil der Markierung unter der Kuppe liegt gar nicht unter der Hand.
    const marke = innen(erzeugeMarkierung(), 'strich');
    const vorher = await farbenBei(ohne, marken[0]!, marke);
    const nachher = await farbenBei(mit, marken[0]!, marke);
    const frei = vorher.filter((farbe, i) => farbe.every((wert, k) => Math.abs(wert - nachher[i]![k]!) <= 10));
    expect(frei.length / marke.length).toBeGreaterThan(0.3);
  });
});
