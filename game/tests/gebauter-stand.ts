import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize } from 'node:path';
import type { Browser, Page } from 'playwright-core';

/** Der fertige Build in Chrome, so wie ihn das Handy bekommt. Für alle Browsertests. */
const bau = join(import.meta.dirname, '../dist');
/** GitHub Pages liefert das Spiel aus einem Unterordner aus, darum tut das auch der Test. */
const UNTERORDNER = '/Cozy-Sushi/';
const TYPEN: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.webmanifest': 'application/manifest+json',
};
export const HANDY = { deviceScaleFactor: 2, hasTouch: true, isMobile: true };
export const HOCH = { width: 390, height: 844 };

/** Liefert den Build aus. Zuerst: npm run build */
export async function liefereBuildAus(): Promise<{ adresse: string; beende(): void }> {
  if (!existsSync(join(bau, 'index.html'))) throw new Error('Kein Build vorhanden. Zuerst: npm run build');
  const server = createServer((anfrage, antwort) => {
    const pfad = new URL(anfrage.url!, 'http://x').pathname;
    const datei = normalize(join(bau, pfad === UNTERORDNER ? 'index.html' : pfad.slice(UNTERORDNER.length)));
    if (!pfad.startsWith(UNTERORDNER) || !datei.startsWith(bau) || !existsSync(datei)) {
      antwort.writeHead(404).end();
      return;
    }
    antwort.writeHead(200, { 'content-type': TYPEN[extname(datei)] ?? 'application/octet-stream' }).end(readFileSync(datei));
  });
  await new Promise<void>((fertig) => server.listen(0, '127.0.0.1', fertig));
  const adresse = `http://127.0.0.1:${(server.address() as AddressInfo).port}${UNTERORDNER}`;
  return { adresse, beende: () => void server.close() };
}

/**
 * Öffnet den Build mit gestellter Uhr: Sie steht, bis der Test sie vorstellt, und jedes Vorstellen um 0,1 s zeichnet
 * genau ein Bild. Mehr Bildzeit zählt die Bildschleife je Bild nicht. So hängt nichts davon ab, wie schnell Chrome ist.
 */
export async function oeffneMitGestellterUhr(browser: Browser, adresse: string, pixeldichte: number) {
  const seite = await browser.newPage({ viewport: HOCH, ...HANDY, deviceScaleFactor: pixeldichte });
  const fehler: string[] = [];
  seite.on('pageerror', (e) => fehler.push(e.message));
  seite.on('console', (m) => m.type() === 'error' && fehler.push(m.text()));
  await seite.clock.install({ time: 0 });
  await seite.clock.pauseAt(1000);
  await seite.goto(adresse);
  await seite.waitForSelector('.version');
  /** Zeichnet Bild für Bild weiter, `sekunden` Bildzeit lang. */
  const lassVergehen = async (sekunden: number) => {
    for (let zehntel = 0; zehntel < Math.round(sekunden * 10); zehntel++) await seite.clock.fastForward(100);
  };
  return { seite, fehler, lassVergehen };
}

/** Anzahl verschiedener Farben, und der Anteil Bildpunkte, die vom zweiten Bild abweichen, im Ganzen und je Bildhälfte. */
export function vergleiche(seite: Page, bild: Buffer, vorlage: Buffer) {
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
