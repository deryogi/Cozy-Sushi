import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { createServer } from 'vite';
import { starteBrowser } from './browser.ts';

const HILFE = `Rendert ein Modell oder eine Szene als PNG.
  npm run bild -- --modell <id> [--drehung 35] [--neigung 30]
  npm run bild -- --szene <id> [--zeit <sekunden>]
  Gemeinsam: [--aus <datei.png>] [--breite <px>] [--hoehe <px>]
  --zeit zeigt den Auftritt der Gäste so viele Sekunden nach dem ersten Bild, etwa 0 oder 1.5.
  Ohne --zeit und in Szenen ohne "eingang" sitzen die Gäste.`;

const { values: wahl } = parseArgs({
  options: {
    modell: { type: 'string' },
    szene: { type: 'string' },
    zeit: { type: 'string' },
    drehung: { type: 'string', default: '35' },
    neigung: { type: 'string', default: '30' },
    aus: { type: 'string' },
    breite: { type: 'string' },
    hoehe: { type: 'string' },
  },
});
const id = wahl.modell ?? wahl.szene;
if (!id || (wahl.modell && wahl.szene)) {
  console.error(HILFE);
  process.exit(1);
}
if (wahl.zeit !== undefined && (!wahl.szene || !/^\d+(\.\d+)?$/.test(wahl.zeit))) {
  console.error(`--zeit braucht eine Szene und Sekunden ab 0, mit Punkt statt Komma.\n${HILFE}`);
  process.exit(1);
}

const breite = Number(wahl.breite ?? (wahl.szene ? 390 : 700));
const hoehe = Number(wahl.hoehe ?? (wahl.szene ? 844 : 700));
// npm wechselt in den Ordner game/. Relative Pfade gelten ab dem Ordner, in dem der Befehl eingegeben wurde.
const ziel = wahl.aus
  ? resolve(process.env['INIT_CWD'] ?? process.cwd(), wahl.aus)
  : join(tmpdir(), 'cozy-sushi', `${id}.png`);

const server = await createServer({
  root: join(import.meta.dirname, '..'),
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
});
await server.listen();
const browser = await starteBrowser();
try {
  const seite = await browser.newPage({ viewport: { width: breite, height: hoehe }, deviceScaleFactor: 2 });
  const fehler = new Promise<never>((_, ablehnen) => seite.on('pageerror', ablehnen));
  // Der Fehler kann schon beim Laden der Seite kommen, bevor unten jemand auf ihn wartet.
  fehler.catch(() => undefined);
  const auftrag = wahl.szene
    ? new URLSearchParams({ szene: id, ...(wahl.zeit !== undefined && { zeit: wahl.zeit }) })
    : new URLSearchParams({ modell: id, drehung: wahl.drehung, neigung: wahl.neigung });
  await seite.goto(`${server.resolvedUrls!.local[0]}tools/werkstatt/index.html?${auftrag}`);
  await Promise.race([seite.waitForSelector('body[data-fertig]', { timeout: 60_000 }), fehler]);
  mkdirSync(dirname(ziel), { recursive: true });
  await seite.screenshot({ path: ziel });
  const { zeichenaufrufe, dreiecke } = JSON.parse((await seite.getAttribute('body', 'data-fertig'))!);
  console.log(`${ziel}\n${zeichenaufrufe} Zeichenaufrufe, ${dreiecke} Dreiecke je Bild (alle Durchläufe)`);
} catch (fehler) {
  console.error(`Rendern fehlgeschlagen: ${(fehler as Error).message}`);
  process.exitCode = 1;
} finally {
  await browser.close();
  await server.close();
}
