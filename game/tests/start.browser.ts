import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { type Browser, chromium, type Page } from 'playwright-core';
import { createServer as createWerkstatt, type ViteDevServer } from 'vite';
import { afterAll, beforeAll, describe, expect, test } from 'vitest';
import { starteBrowser } from '../tools/browser.ts';

/** Der fertige Build, so wie ihn das Handy bekommt. Zuerst: npm run build */
const wurzel = join(import.meta.dirname, '..');
const bau = join(wurzel, 'dist');
const { version } = JSON.parse(readFileSync(join(wurzel, 'package.json'), 'utf8')) as { version: string };
const ordner = join(tmpdir(), 'cozy-sushi');

/** GitHub Pages liefert das Spiel aus einem Unterordner aus, darum tut das auch der Test. */
const UNTERORDNER = '/Cozy-Sushi/';
const TYPEN: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};
const HANDY = { deviceScaleFactor: 2, hasTouch: true, isMobile: true };
const HOCH = { width: 390, height: 844 };
/** Höchster Anteil Bildpunkte, die zwischen zwei Bildern abweichen dürfen, die denselben Moment zeigen sollen. */
const GLEICH = 0.002;

let server: Server;
let adresse: string;
let werkstatt: ViteDevServer;
let browser: Browser;

beforeAll(async () => {
  if (!existsSync(join(bau, 'index.html'))) throw new Error('Kein Build vorhanden. Zuerst: npm run build');
  mkdirSync(ordner, { recursive: true });
  server = createServer((anfrage, antwort) => {
    const pfad = new URL(anfrage.url!, 'http://x').pathname;
    const datei = normalize(join(bau, pfad === UNTERORDNER ? 'index.html' : pfad.slice(UNTERORDNER.length)));
    if (!pfad.startsWith(UNTERORDNER) || !datei.startsWith(bau) || !existsSync(datei)) {
      antwort.writeHead(404).end();
      return;
    }
    antwort.writeHead(200, { 'content-type': TYPEN[extname(datei)] ?? 'application/octet-stream' }).end(readFileSync(datei));
  });
  await new Promise<void>((fertig) => server.listen(0, '127.0.0.1', fertig));
  adresse = `http://127.0.0.1:${(server.address() as AddressInfo).port}${UNTERORDNER}`;
  werkstatt = await createWerkstatt({ root: wurzel, logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } });
  await werkstatt.listen();
  browser = await starteBrowser();
});

afterAll(async () => {
  await browser?.close();
  await werkstatt?.close();
  server?.close();
});

/** Öffnet den Build wie ein Handy und sammelt dabei Fehler und Anfragen an fremde Server. */
async function oeffneSpiel(format: { width: number; height: number }, pixeldichte = HANDY.deviceScaleFactor) {
  const seite = await browser.newPage({ viewport: format, ...HANDY, deviceScaleFactor: pixeldichte });
  const fehler: string[] = [];
  const fremd: string[] = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  seite.on('request', (r) => {
    if (!r.url().startsWith(adresse) && !/^(data|blob):/.test(r.url())) fremd.push(r.url());
  });
  await seite.goto(adresse);
  await seite.waitForSelector('.version');
  await seite.waitForTimeout(1500);
  return { seite, fehler, fremd };
}

/** Anzahl verschiedener Farben, und der Anteil Bildpunkte, die vom zweiten Bild abweichen, im Ganzen und je Bildhälfte. */
function vergleiche(seite: Page, bild: Buffer, vorlage: Buffer) {
  return seite.evaluate(
    async ([a, b]) => {
      const punkte = async (daten: string) => {
        const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
        const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
        flaeche.drawImage(foto, 0, 0);
        return flaeche.getImageData(0, 0, foto.width, foto.height);
      };
      const [eins, zwei] = [await punkte(a!), await punkte(b!)];
      if (eins.width !== zwei.width || eins.height !== zwei.height) throw new Error('Bilder sind verschieden groß');
      // Die untersten 5 % bleiben außen vor: Dort steht im Spiel die Versionsangabe.
      const ende = eins.width * Math.floor(eins.height * 0.95) * 4;
      const farben = new Set<number>();
      let abweichend = 0;
      const haelften = [0, 0];
      for (let i = 0; i < ende; i += 4) {
        farben.add((eins.data[i]! << 16) | (eins.data[i + 1]! << 8) | eins.data[i + 2]!);
        if ([0, 1, 2].some((k) => Math.abs(eins.data[i + k]! - zwei.data[i + k]!) > 16)) {
          abweichend += 1;
          haelften[(i / 4) % eins.width < eins.width / 2 ? 0 : 1]! += 1;
        }
      }
      const [links, rechts] = haelften.map((zahl) => zahl / (ende / 8));
      return { farben: farben.size, anteil: abweichend / (ende / 4), links: links!, rechts: rechts! };
    },
    [bild.toString('base64'), vorlage.toString('base64')],
  );
}

/** `szene` darf weitere Angaben der Werkstattseite mitbringen, etwa `theke&zeit=0`. */
async function renderInDerWerkstatt(szene: string, pixeldichte = HANDY.deviceScaleFactor) {
  const seite = await browser.newPage({ viewport: HOCH, deviceScaleFactor: pixeldichte });
  await seite.goto(`${werkstatt.resolvedUrls!.local[0]}tools/werkstatt/index.html?szene=${szene}`);
  await seite.waitForSelector('body[data-fertig]', { timeout: 60_000 });
  const bild = await seite.screenshot();
  const messwerte = JSON.parse((await seite.getAttribute('body', 'data-fertig'))!) as { zeichenaufrufe: number; dreiecke: number };
  await seite.close();
  return { bild, messwerte };
}

/**
 * Öffnet den Build mit gestellter Uhr: Sie steht, bis der Test sie vorstellt, und jedes Vorstellen um 0,1 s zeichnet
 * genau ein Bild. Mehr Bildzeit zählt die Bildschleife je Bild nicht. So hängt nichts davon ab, wie schnell Chrome ist.
 */
async function oeffneMitGestellterUhr(pixeldichte: number) {
  const seite = await browser.newPage({ viewport: HOCH, ...HANDY, deviceScaleFactor: pixeldichte });
  const fehler: string[] = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.clock.install({ time: 0 });
  await seite.clock.pauseAt(1000);
  await seite.goto(adresse);
  await seite.waitForSelector('.version');
  let zehntel = 0;
  /** Zeichnet Bild für Bild weiter bis `sekunden` Bildzeit und fotografiert. */
  const bildBei = async (sekunden: number) => {
    for (; zehntel < Math.round(sekunden * 10); zehntel++) await seite.clock.fastForward(100);
    return seite.screenshot();
  };
  return { seite, fehler, bildBei };
}

/**
 * Lässt Bildzeit vergehen, bis das Spiel wie die Vorlage aussieht und so stehen bleibt. Ein einzelner Treffer genügt
 * nicht: Kurz vor dem Ende gleicht die Haltung eines Gasts für einen Moment der sitzenden.
 */
async function warteAufBild({ seite, bildBei }: Awaited<ReturnType<typeof oeffneMitGestellterUhr>>, vorlage: Buffer) {
  let vorher: Buffer | undefined;
  let anteil = 1;
  for (let sekunden = 0.5; sekunden <= 8; sekunden += 0.5) {
    const bild = await bildBei(sekunden);
    ({ anteil } = await vergleiche(seite, bild, vorlage));
    if (anteil > 0.01) vorher = undefined;
    else if (vorher && (await vergleiche(seite, bild, vorher)).anteil <= GLEICH) return bild;
    else vorher = bild;
  }
  throw new Error(`Nach 8 s Bildzeit sieht das Spiel nicht dauerhaft wie die Vorlage aus, zuletzt wichen ${(anteil * 100).toFixed(1)} % ab.`);
}

describe('Startbild', () => {
  // Eigene Zeitgrenze: Bei doppelter Pixeldichte zeichnet Software-Rendering rund 40 Bilder je eine halbe Sekunde und mehr.
  test('ist nach dem Auftritt die Szene theke mit sitzenden Gästen', { timeout: 300_000 }, async () => {
    const theke = await renderInDerWerkstatt('theke');
    const spiel = await oeffneMitGestellterUhr(HANDY.deviceScaleFactor);
    const { seite } = spiel;
    const start = await warteAufBild(spiel, theke.bild);
    writeFileSync(join(ordner, 'start.png'), start);
    const { farben, anteil } = await vergleiche(seite, start, theke.bild);
    await seite.close();

    expect(farben).toBeGreaterThan(1000);
    expect(anteil).toBeLessThanOrEqual(0.01);
    // Grenzen für das Handy aus docs/architektur.md
    expect(theke.messwerte.zeichenaufrufe).toBeLessThanOrEqual(150);
    expect(theke.messwerte.dreiecke).toBeLessThanOrEqual(150_000);
  });

  test('die Referenzszene bleibt sparsam (B-003)', async () => {
    const { messwerte } = await renderInDerWerkstatt('stil-referenz');
    expect(messwerte.zeichenaufrufe).toBeLessThanOrEqual(60);
    expect(messwerte.dreiecke).toBeLessThanOrEqual(45_000);
  });

  test.each([
    [360, 640],
    [360, 800],
    [390, 844],
    [412, 915],
    [844, 390],
  ])('füllt den Schirm bei %i x %i, ohne Fehler, ohne fremde Server, nur mit der Version als Text', async (width, height) => {
    // Einfache Pixeldichte, um Zeit zu sparen. Die doppelte prüfen der Szenenvergleich und der Größenwechsel.
    const { seite, fehler, fremd } = await oeffneSpiel({ width, height }, 1);
    const bild = await seite.screenshot({ path: join(ordner, `start-${width}x${height}.png`) });
    const { farben } = await vergleiche(seite, bild, bild);
    const stand = await seite.evaluate(() => {
      const canvas = document.querySelector<HTMLCanvasElement>('#bild')!;
      const { x, y, width, height } = canvas.getBoundingClientRect();
      const angabe = document.querySelector('.version')!.getBoundingClientRect();
      return {
        flaeche: [x, y, width, height],
        puffer: [canvas.width, canvas.height],
        text: document.body.innerText.trim(),
        abstandRechts: innerWidth - angabe.right,
        abstandUnten: innerHeight - angabe.bottom,
      };
    });
    await seite.close();

    expect(fehler).toEqual([]);
    expect(fremd).toEqual([]);
    expect(farben).toBeGreaterThan(1000);
    expect(stand.flaeche).toEqual([0, 0, width, height]);
    expect(stand.puffer).toEqual([width, height]);
    expect(stand.text).toBe(`v${version}`);
    for (const abstand of [stand.abstandRechts, stand.abstandUnten]) {
      expect(abstand).toBeGreaterThanOrEqual(0);
      expect(abstand).toBeLessThanOrEqual(24);
    }
  });

  test('passt sich an, wenn sich die Fenstergröße ändert', async () => {
    const { seite, fehler } = await oeffneSpiel(HOCH);
    for (const format of [{ width: 844, height: 390 }, HOCH]) {
      await seite.setViewportSize(format);
      await expect
        .poll(() => seite.evaluate(() => [document.querySelector('canvas')!.width, document.querySelector('canvas')!.height]))
        .toEqual([format.width * 2, format.height * 2]);
    }
    await seite.close();
    expect(fehler).toEqual([]);
  });
});

describe('Auftritt der Gäste (B-113)', () => {
  test('im Build ist die Theke erst leer, dann bewegt sich etwas, am Ende sitzen beide Gäste und bleiben sitzen', async () => {
    // Einfache Pixeldichte, um Zeit zu sparen. Die doppelte prüft der Startbildtest.
    const leer = (await renderInDerWerkstatt('theke&zeit=0', 1)).bild;
    const voll = (await renderInDerWerkstatt('theke', 1)).bild;

    const { seite, fehler, bildBei } = await oeffneMitGestellterUhr(1);
    const abweichung = async (eins: Buffer, zwei: Buffer) => (await vergleiche(seite, eins, zwei)).anteil;

    const anfang = await bildBei(0.1);
    expect(await abweichung(anfang, leer), 'zu Beginn die leere Theke').toBeLessThanOrEqual(GLEICH);
    expect(await abweichung(anfang, voll), 'zu Beginn sitzt noch niemand').toBeGreaterThan(0.01);

    // Katze beim Sprung auf den Hocker, Frosch noch unterwegs.
    const unterwegs = await bildBei(2.7);
    const weiter = await bildBei(3.3);
    for (const bild of [unterwegs, weiter]) {
      expect(await abweichung(bild, leer), 'unterwegs ist jemand zu sehen').toBeGreaterThan(0.01);
      expect(await abweichung(bild, voll), 'unterwegs sitzen noch nicht beide').toBeGreaterThan(0.01);
    }
    expect(await abweichung(unterwegs, weiter), 'dazwischen bewegt sich etwas').toBeGreaterThan(0.01);

    const ende = await bildBei(5);
    // Zum Ansehen, wenn etwas rot wird.
    for (const [name, bild] of Object.entries({ anfang, unterwegs, weiter, ende })) writeFileSync(join(ordner, `auftritt-${name}.png`), bild);
    expect(await abweichung(ende, voll), 'am Ende wie das Werkstattbild der sitzenden Gäste').toBeLessThanOrEqual(GLEICH);
    const gegenLeer = await vergleiche(seite, ende, leer);
    expect(gegenLeer.links, 'links sitzt jemand').toBeGreaterThan(0.01);
    expect(gegenLeer.rechts, 'rechts sitzt jemand').toBeGreaterThan(0.01);

    expect(await abweichung(await bildBei(7), ende), 'danach bleibt es still').toBeLessThanOrEqual(GLEICH);
    expect(fehler).toEqual([]);
    await seite.close();
  });
});

/** Wischen und zwei Finger. Meldet, was der Browser daraus gemacht hat. */
async function fuehreGestenAus(seite: Page) {
  await seite.evaluate(() => {
    const zaehler = window as unknown as { abgebrochen: number };
    zaehler.abgebrochen = 0;
    // pointercancel heißt: Der Browser hat die Geste selbst übernommen (Scrollen, Zoomen).
    addEventListener('pointercancel', () => zaehler.abgebrochen++, true);
  });
  const sitzung = await seite.context().newCDPSession(seite);
  const beruehre = (type: 'touchStart' | 'touchMove' | 'touchEnd', punkte: number[][]) =>
    sitzung.send('Input.dispatchTouchEvent', { type, touchPoints: punkte.map(([x, y], id) => ({ x: x!, y: y!, id })) });
  const gesten: [string, number[][], number[][]][] = [
    ['nach oben', [[180, 500]], [[180, 100]]],
    ['vom oberen Rand nach unten', [[180, 5]], [[180, 600]]],
    ['seitlich', [[20, 300]], [[340, 300]]],
    ['zwei Finger auseinander', [[170, 320], [190, 320]], [[40, 320], [320, 320]]],
    ['zwei Finger zusammen', [[40, 320], [320, 320]], [[170, 320], [190, 320]]],
  ];
  // Der größte Zoom unterwegs zählt: Die letzte Geste nimmt das Zoomen der vorletzten wieder zurück.
  let zoom = 1;
  for (const [, von, nach] of gesten) {
    await beruehre('touchStart', von);
    for (let schritt = 1; schritt <= 6; schritt++) {
      await beruehre('touchMove', von.map((punkt, i) => punkt.map((wert, k) => wert + ((nach[i]![k]! - wert) * schritt) / 6)));
      await seite.waitForTimeout(16);
    }
    await beruehre('touchEnd', []);
    await seite.waitForTimeout(400);
    zoom = Math.max(zoom, await seite.evaluate(() => visualViewport!.scale));
  }
  const stand = await seite.evaluate(() => ({
    abgebrochen: (window as unknown as { abgebrochen: number }).abgebrochen,
    gescrollt: [scrollX, scrollY],
  }));
  return { ...stand, zoom };
}

describe('Gesten', () => {
  const format = { width: 360, height: 640 };

  test('Gegenprobe: eine ungeschützte Seite scrollt und zoomt durch diese Gesten', async () => {
    const seite = await browser.newPage({ viewport: format, ...HANDY });
    await seite.setContent('<meta name="viewport" content="width=device-width, initial-scale=1"><div style="height: 3000px">x</div>');
    const stand = await fuehreGestenAus(seite);
    await seite.close();
    expect(stand.abgebrochen).toBeGreaterThan(0);
    expect(stand.gescrollt[1]).toBeGreaterThan(0);
    expect(stand.zoom).toBeGreaterThan(1);
  });

  test('Wischen und zwei Finger scrollen, zoomen und laden das Spiel nicht neu', async () => {
    // Einfache Pixeldichte: Auf die Gesten hat sie keinen Einfluss, mit Software-Rendering spart sie Zeit.
    const { seite, fehler } = await oeffneSpiel(format, 1);
    let geladen = 0;
    seite.on('load', () => geladen++);
    const stand = await fuehreGestenAus(seite);
    // Doppeltipp-Zoom und Neuladen durch Herunterziehen zeigt Chrome ohne Bildschirm nicht, hier zählen die Regeln dagegen.
    const regeln = await seite.evaluate(() => ({
      finger: getComputedStyle(document.querySelector('#bild')!).touchAction,
      ziehen: [document.documentElement, document.body].map((teil) => getComputedStyle(teil).overscrollBehaviorY),
    }));
    await seite.close();

    expect(stand).toEqual({ abgebrochen: 0, gescrollt: [0, 0], zoom: 1 });
    expect(geladen).toBe(0);
    expect(fehler).toEqual([]);
    expect(regeln).toEqual({ finger: 'none', ziehen: ['none', 'none'] });
  });
});

test('die Seite nennt dem iPhone ein Symbol, das ausgeliefert wird und deckend ist (B-099)', async () => {
  // Ohne Skripte: Es zählt, was in der ausgelieferten Seite selbst steht.
  const seite = await browser.newPage({ javaScriptEnabled: false });
  await seite.goto(adresse);
  const verweise = await seite.$$eval('link[rel="apple-touch-icon"]', (links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(verweise, 'Verweis apple-touch-icon').not.toEqual([]);

  for (const verweis of verweise) {
    // Mit / am Anfang ginge die Adresse am Unterordner vorbei. data: ist ein in die Seite eingebettetes Bild.
    expect(verweis.startsWith('/'), verweis).toBe(false);
    const ziel = new URL(verweis, adresse).href;
    expect(ziel.startsWith(adresse) || ziel.startsWith('data:image/png;'), ziel).toBe(true);
    // Das iPhone füllt durchsichtige Stellen dunkel, darum muss jeder Bildpunkt ganz deckend sein.
    const bild = await seite.evaluate(async (url) => {
      const antwort = await fetch(url);
      if (!antwort.ok) return { status: antwort.status, durchsichtig: null };
      const foto = await createImageBitmap(await antwort.blob());
      const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
      flaeche.drawImage(foto, 0, 0);
      const { data } = flaeche.getImageData(0, 0, foto.width, foto.height);
      let durchsichtig = 0;
      for (let i = 3; i < data.length; i += 4) if (data[i]! < 255) durchsichtig += 1;
      return { status: antwort.status, durchsichtig };
    }, ziel);
    expect(bild, verweis).toEqual({ status: 200, durchsichtig: 0 });
  }
  await seite.close();
});

test('Chrome hält den Build für installierbar, als App im Hochformat', async () => {
  // Im gewöhnlichen Testfenster meldet Chrome immer "in-incognito", darum ein eigenes Profil.
  const profil = mkdtempSync(join(tmpdir(), 'cozy-sushi-profil-'));
  const kontext = await chromium.launchPersistentContext(profil, {
    executablePath: process.env['CHROME_PFAD'] ?? '/usr/bin/google-chrome',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
    viewport: HOCH,
    ...HANDY,
  });
  try {
    const seite = await kontext.newPage();
    await seite.goto(adresse);
    await seite.waitForSelector('.version');
    const sitzung = await kontext.newCDPSession(seite);
    const manifest = await sitzung.send('Page.getAppManifest');
    expect(manifest.url).toBe(`${adresse}manifest.webmanifest`);
    expect(manifest.errors).toEqual([]);
    expect(JSON.parse(manifest.data!)).toMatchObject({ display: 'standalone', orientation: 'portrait' });
    await expect
      .poll(async () => (await sitzung.send('Page.getInstallabilityErrors')).installabilityErrors, { timeout: 15_000 })
      .toEqual([]);
  } finally {
    await kontext.close();
    rmSync(profil, { recursive: true, force: true });
  }
});
