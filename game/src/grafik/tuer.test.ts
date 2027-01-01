import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { Box3, MathUtils, MeshStandardMaterial, Vector3 } from 'three';
import { build, type Rolldown } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../../tools/browser.ts';
import { kommen } from '../ansicht/index.ts';
import { baueModell, inhalte, ladeModell, ladeSzene, palette } from '../engine/index.ts';
import type { Lage, Messung } from './tuer.probe.ts';
import { OEFFNUNG, TUER } from './voxelmaterial.ts';

/** B-126: Die Gäste treten als ganze Figur aus dem Dunkel der Tür, statt mit Gesicht und Bauch durch sie zu stoßen. */

const szene = ladeSzene('theke');
const { gaeste } = inhalte.balancing;
/** So dicht wie in B-126 verlangt und feiner. */
const SCHRITT = 0.02;
/** Vom Eintritt an so lange wird gemessen. Danach steht der Gast weit vor der Tür. */
const DAUER = 1.2;
const ZEITEN = Array.from({ length: Math.round(DAUER / SCHRITT) + 1 }, (_, n) => n * SCHRITT);
/** So lange nach dem Eintritt endet der erste Schritt: Dort steht der Gast genau auf dem Boden. */
const AUFKOMMEN = gaeste.hereinkommen / Math.round(gaeste.hereinkommen / gaeste.schritt);
/** So viele Stufen darf ein Bildpunkt heller sein, als der Umriss kurz danach ist. Gemessen bis 7, mit hellen Resten ab 36. */
const RESTE = 20;
/** So hell darf ein Bildpunkt höchstens sein, solange nur der Umriss gilt. Gemessen bis 59, in voller Farbe über 150. */
const UMRISS_HOECHSTENS = 80;

const eintrag = szene.modelle.find(({ modell }) => modell === TUER)!;
const [x, y, z] = eintrag.ort;
/** Wer höchstens so hell steht wie `farbeAb`, zeigt nur den Umriss. */
const nurUmriss = ({ ort }: Lage) => MathUtils.smoothstep(ort[2] - z, OEFFNUNG.schwarz, OEFFNUNG.hell) <= OEFFNUNG.farbeAb;

/** Genau dort, wo die Tür steht, und knapp daneben, aber anders als sie: gestaucht, umgedreht, zur Seite. */
const AN_DER_TUER: Lage[] = [
  { ort: [x, y, z], drehung: 0, streckung: 0.92 },
  { ort: [x, y, z], drehung: 180, streckung: 1 },
  { ort: [x + 0.4, y, z], drehung: 0, streckung: 1 },
];

let browser: Browser;
const messungen = new Map<string, Messung[]>();
const wege = new Map<string, Lage[]>();
const beiDerTuer = new Map<string, Messung[]>();
const fehler: string[] = [];

beforeAll(async () => {
  const [gebaut] = (await build({
    configFile: false,
    logLevel: 'error',
    build: {
      write: false,
      lib: { entry: join(import.meta.dirname, 'tuer.probe.ts'), formats: ['iife'], name: 'probe' },
    },
  })) as Rolldown.RolldownOutput[];

  browser = await starteBrowser();
  for (const [nummer, art] of gaeste.arten.entries()) {
    const seite = await browser.newPage();
    seite.on('pageerror', (e) => fehler.push(e.message));
    seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
    await seite.setContent('<canvas></canvas>');
    await seite.addScriptTag({ content: gebaut!.output[0].code });
    // Jede Art geht den Weg zu ihrem Platz, so wie `ansicht` ihn rechnet.
    const platz = szene.plaetze[nummer % szene.plaetze.length]!;
    const lagen = ZEITEN.map((seit) => kommen(szene.eingang!, platz, gaeste, seit));
    wege.set(art, lagen);
    const miss = (was: Lage[]) => seite.evaluate<Messung[]>(`probe.miss(${JSON.stringify(art)}, ${JSON.stringify(was)})`);
    messungen.set(art, await miss(lagen));
    beiDerTuer.set(art, await miss(AN_DER_TUER));
    await seite.close();
  }
}, 240_000);

afterAll(async () => {
  await browser?.close();
});

describe.each(gaeste.arten)('%s tritt aus dem Dunkel der Tür', (art) => {
  const werte = () => messungen.get(art)!;
  const voll = () => Math.max(...werte().map((m) => m.deutlichkeit));

  test('ist beim Eintritt nicht zu sehen und am Ende deutlich', () => {
    expect(fehler).toEqual([]);
    expect(werte()[0]!.flaeche).toBe(0);
    expect(Math.max(...werte().map((m) => m.flaeche))).toBeGreaterThan(5000);
  });

  test('erscheint nicht schlagartig', () => {
    werte().slice(1).forEach(({ deutlichkeit }, n) => {
      expect(deutlichkeit - werte()[n]!.deutlichkeit, `bei ${ZEITEN[n + 1]!.toFixed(2)} s nach dem Eintritt`).toBeLessThan(0.15 * voll());
    });
  });

  test('zeigt neben dem Umriss keine hellen Reste in voller Farbe, weder an den Füßen noch an Kanten', () => {
    const umriss = werte()
      .map((messung, n) => ({ ...messung, lage: wege.get(art)![n]!, seit: ZEITEN[n]! }))
      .filter(({ lage }) => nurUmriss(lage));
    // Der Moment, in dem der Gast nach dem ersten Schritt aufkommt, gehört dazu.
    const gelandet = umriss.find(({ seit }) => Math.abs(seit - AUFKOMMEN) < 1e-9);
    expect(gelandet?.lage.ort[1]).toBeCloseTo(y, 9);
    // Der Umriss wird nach vorn hin bloß heller. Was heller leuchtet als alles später, ist ein Rest.
    umriss.forEach(({ hellste, seit }, n) => {
      const wo = `bei ${seit.toFixed(2)} s nach dem Eintritt`;
      expect(hellste, wo).toBeLessThan(UMRISS_HOECHSTENS);
      expect(hellste - Math.min(...umriss.slice(n).map((spaeter) => spaeter.hellste)), wo).toBeLessThan(RESTE);
    });
  });

  test('bleibt auch dort im Dunkel, wo die Tür selbst steht', () => {
    beiDerTuer.get(art)!.forEach(({ hellste, flaeche }, n) => {
      const wo = JSON.stringify(AN_DER_TUER[n]);
      expect(flaeche, wo).toBeGreaterThan(0);
      expect(hellste, wo).toBeLessThan(UMRISS_HOECHSTENS);
    });
  });

  test('ist in jedem Moment eine zusammenhängende Figur', () => {
    werte().forEach(({ flaeche, zusammen }, n) => {
      // Unter einem Zehntel der Figur sind es erst einzelne Bildpunkte, die gerade über die Schwelle kommen.
      if (flaeche > 1000) expect(zusammen, `bei ${ZEITEN[n]!.toFixed(2)} s nach dem Eintritt`).toBeGreaterThan(0.95);
    });
  });
});

describe('das Dunkel passt zur Tür und zu den Gästen', () => {
  const { schichten, farben, voxel } = ladeModell(TUER);

  test('die Öffnung ist so breit und hoch wie im Modell, und ihre Rückseite ist `nacht`', () => {
    // Unten ist die Öffnung offen: In der vordersten Lage stehen dort nur die beiden Pfosten.
    const vorn = schichten[0]!.at(-1)!;
    const pfosten = [...vorn].flatMap((zeichen, i) => (zeichen === '.' ? [] : [i]));
    expect((pfosten[1]! - pfosten[0]! - 1) * voxel).toBe(2 * OEFFNUNG.halbeBreite);
    // Der Vorhang ist in der mittleren Lage das Erste, was über dem Boden in der Öffnung hängt.
    const innen = (zeile: string) => zeile.slice(pfosten[0]! + 1, pfosten[1]!);
    const vorhang = schichten.findIndex((schicht) => /[^.]/.test(innen(schicht[1]!)));
    expect(vorhang * voxel).toBe(OEFFNUNG.hoehe);
    expect(new Set([...innen(schichten[0]![0]!)].map((zeichen) => farben[zeichen]))).toEqual(new Set(['nacht']));
  });

  test('beim Eintritt ist es ganz dunkel und hinter dem Hocker ganz hell', () => {
    expect([eintrag.drehung, eintrag.groesse]).toEqual([0, 1]);
    expect(szene.eingang![2]).toBeLessThanOrEqual(z + OEFFNUNG.schwarz);
    for (const { absprung } of szene.plaetze) expect(absprung![2]).toBeGreaterThanOrEqual(z + OEFFNUNG.hell);
  });

  test('jeder Gast passt auf dem Weg durch die Öffnung: Nichts von ihm ragt aus dem Dunkel heraus', () => {
    for (const [nummer, art] of gaeste.arten.entries()) {
      const netz = baueModell(ladeModell(art), palette, new MeshStandardMaterial());
      const platz = szene.plaetze[nummer % szene.plaetze.length]!;
      for (let seit = 0; seit <= gaeste.hereinkommen; seit += 1 / 100) {
        const { ort, drehung, streckung } = kommen(szene.eingang!, platz, gaeste, seit);
        if (ort[2] >= z + OEFFNUNG.hell) break;
        netz.position.set(...ort);
        netz.rotation.y = (drehung * Math.PI) / 180;
        netz.scale.set(1 - (streckung - 1) / 2, streckung, 1 - (streckung - 1) / 2);
        netz.updateMatrixWorld();
        const kasten = new Box3().setFromObject(netz, true);
        const raum = kasten.getSize(new Vector3());
        const wo = `${art} bei ${seit.toFixed(2)} s`;
        expect(Math.max(x - kasten.min.x, kasten.max.x - x), wo).toBeLessThan(OEFFNUNG.halbeBreite - 0.1);
        expect(kasten.min.y + raum.y - y, wo).toBeLessThan(OEFFNUNG.hoehe - 0.1);
      }
    }
  });
});
