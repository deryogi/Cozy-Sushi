import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { createServer, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { auftritt, type Haltung } from '../src/ansicht/index.ts';
import { inhalte, ladeSzene } from '../src/engine/index.ts';
import { starteBrowser } from '../tools/browser.ts';

/**
 * Die Gäste stehen nicht mehr fest in der Szene `theke`, `ansicht` stellt je Hocker einen auf (B-105, B-110).
 * Was wirklich auf der Bühne steht, zeigt nur `stelleSzeneAuf`, und das braucht einen Grafikkontext, also Chrome.
 * Ab B-018 kommen die Gäste aus dem Spielstand (B-087).
 */
const szene = ladeSzene('theke');
const { gaeste } = inhalte.balancing;
/** Design 2.7: die Katze links, der Frosch rechts. Fest im Test, damit ein Vertauschen in den Daten auffällt. */
const SITZORDNUNG = ['gast-katze', 'gast-frosch'];

test('die Szene theke stellt selbst keinen Gast mehr auf', () => {
  expect(szene.modelle.map((eintrag) => eintrag.modell).filter((id) => id.startsWith('gast-'))).toEqual([]);
});

test('die Daten nennen je Hocker einen Platz und die Arten in der Sitzordnung aus dem Design', () => {
  expect(szene.plaetze).toHaveLength(gaeste.hocker.length);
  expect(gaeste.hocker.map((_, nummer) => gaeste.arten[nummer % gaeste.arten.length])).toEqual(SITZORDNUNG);
});

type Netz = { art: string; sichtbar: boolean; ort: number[]; drehung: number; masse: number[] };

/** Wie die Netze für diese Haltungen dastehen müssen, Breite und Tiefe halb so viel gegen die Höhe. */
const soll = (haltungen: Haltung[]): Netz[] =>
  haltungen.map(({ sichtbar, ort, drehung, streckung }, nummer) => {
    const quer = 1 - (streckung - 1) / 2;
    return { art: SITZORDNUNG[nummer]!, sichtbar, ort, drehung: (drehung * Math.PI) / 180, masse: [quer, streckung, quer] };
  });

describe('Bühne der Szene theke in Chrome', () => {
  let server: ViteDevServer;
  let browser: Browser;
  let seite: Page;
  const fehler: string[] = [];

  beforeAll(async () => {
    server = await createServer({
      root: join(import.meta.dirname, '..'),
      logLevel: 'error',
      server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
    });
    await server.listen();
    browser = await starteBrowser();
    seite = await browser.newPage();
    seite.on('pageerror', (e) => fehler.push(e.message));
    seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
    // Eine leere Seite statt des Spiels: Dessen Bildschleife würde die Gäste zwischen zwei Abfragen weiterschieben.
    await seite.route('**/pruefstand.html', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<!doctype html><link rel="icon" href="data:,"><canvas></canvas>' }),
    );
    await seite.goto(`${server.resolvedUrls!.local[0]!}pruefstand.html`);
    await seite.addScriptTag({
      type: 'module',
      content: `
        import { stelleSzeneAuf } from '/src/ansicht/index.ts';
        const buehne = stelleSzeneAuf(document.querySelector('canvas'), 'theke');
        // Alles auf der Bühne, was nach einem Gast heißt, auch wenn es fest in der Szene stünde.
        window.stand = (sekunden) => {
          if (sekunden !== null) buehne.zeigeAuftritt(sekunden);
          const netze = [];
          buehne.szene.traverse((n) => {
            if (n.name.startsWith('gast-'))
              netze.push({ art: n.name, sichtbar: n.visible, ort: n.position.toArray(), drehung: n.rotation.y, masse: n.scale.toArray() });
          });
          return netze;
        };`,
    });
    await seite.waitForFunction(() => 'stand' in window);
  }, 120_000);

  afterAll(async () => {
    await browser?.close();
    await server?.close();
  });

  /** Die Gäste auf der Bühne, nach `zeigeAuftritt(sekunden)`. Ohne Zeitangabe, wie sie gerade stehen. */
  const stand = (sekunden?: number) =>
    seite.evaluate((s) => (window as unknown as { stand(sekunden: number | null): Netz[] }).stand(s), sekunden ?? null);

  // Läuft zuerst: Vor dem ersten `zeigeAuftritt` muss die Theke fertig sein, so rendert sie der Bild-Befehl.
  test('je Hocker steht ein Gast seiner Art da und sitzt auf seinem Platz', async () => {
    const sitzen = szene.plaetze.map(({ ort, drehung }) => ({ sichtbar: true, ort, drehung, streckung: 1 }));
    expect(await stand()).toEqual(soll(sitzen));
    expect(fehler).toEqual([]);
  }, 120_000);

  test('zeigeAuftritt stellt dieselben Netze in die Haltungen des Auftritts', async () => {
    expect((await stand(0)).map((netz) => netz.sichtbar)).toEqual([false, false]);
    // Im Gang, mitten im Hüpfer der Katze, am Ende.
    for (const sekunden of [1.75, 2.75, 4]) {
      expect(await stand(sekunden), `bei ${sekunden} s`).toEqual(soll(auftritt(szene, gaeste, sekunden)));
    }
    expect(fehler).toEqual([]);
  }, 120_000);
});
