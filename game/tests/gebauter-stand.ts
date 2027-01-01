import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { extname, join, normalize } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { zuBildschirm } from '../src/engine/index.ts';
import type { Ort, Rezept } from '../src/schema/index.ts';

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
  await seite.addInitScript(zaehleLast);
  await seite.goto(adresse);
  await seite.waitForSelector('.version');
  /** Zeichnet Bild für Bild weiter, `sekunden` Bildzeit lang. */
  const lassVergehen = async (sekunden: number) => {
    for (let zehntel = 0; zehntel < Math.round(sekunden * 10); zehntel++) await seite.clock.fastForward(100);
  };
  /** Die höchsten Werte eines einzelnen Bilds bisher, über alle Durchläufe des Zeichners. */
  const last = () => seite.evaluate(() => (window as unknown as { last: Last }).last);
  return { seite, fehler, lassVergehen, last };
}

type Last = { zeichenaufrufe: number; dreiecke: number };

/** Läuft in der Seite vor dem Spiel und zählt mit. Ein neues Bild beginnt, wenn die gestellte Uhr weitergegangen ist. */
function zaehleLast() {
  const last: Last = { zeichenaufrufe: 0, dreiecke: 0 };
  Object.assign(window, { last });
  let bild = -1;
  let jetzt = { ...last };
  const zaehle = (art: number, ecken: number, mal = 1) => {
    if (performance.now() !== bild) [bild, jetzt] = [performance.now(), { zeichenaufrufe: 0, dreiecke: 0 }];
    jetzt.zeichenaufrufe += 1;
    if (art === WebGL2RenderingContext.TRIANGLES) jetzt.dreiecke += (ecken / 3) * mal;
    last.zeichenaufrufe = Math.max(last.zeichenaufrufe, jetzt.zeichenaufrufe);
    last.dreiecke = Math.max(last.dreiecke, jetzt.dreiecke);
  };
  const zeichner = WebGL2RenderingContext.prototype;
  const { drawArrays, drawElements, drawArraysInstanced, drawElementsInstanced } = zeichner;
  zeichner.drawArrays = function (...a) {
    zaehle(a[0], a[2]);
    return drawArrays.apply(this, a);
  };
  zeichner.drawElements = function (...a) {
    zaehle(a[0], a[1]);
    return drawElements.apply(this, a);
  };
  zeichner.drawArraysInstanced = function (...a) {
    zaehle(a[0], a[2], a[3]);
    return drawArraysInstanced.apply(this, a);
  };
  zeichner.drawElementsInstanced = function (...a) {
    zaehle(a[0], a[1], a[4]);
    return drawElementsInstanced.apply(this, a);
  };
}

/** Ein Teil des Bilds bei `HOCH`, in CSS-Pixeln. */
export type Ausschnitt = { links: number; oben: number; rechts: number; unten: number };

/** Der Ausschnitt um `mitte`, alles in %B wie in den Daten. */
export function ausschnitt(mitte: Ort, breite: number, hoehe: number): Ausschnitt {
  const schirm = { breite: HOCH.width, hoehe: HOCH.height };
  const [links, oben] = zuBildschirm([mitte[0] - breite / 2, mitte[1] + hoehe / 2], schirm);
  const [rechts, unten] = zuBildschirm([mitte[0] + breite / 2, mitte[1] - hoehe / 2], schirm);
  return { links, oben, rechts, unten };
}

/** Der Ausschnitt um alle Stücke, die nach dem letzten Handgriff vor dem Chef liegen. */
export function umFertiges({ fertig: { orte, breite, hoehe } }: Rezept): Ausschnitt {
  const teile = orte.map((ort) => ausschnitt(ort, breite, hoehe));
  return {
    links: Math.min(...teile.map(({ links }) => links)),
    oben: Math.min(...teile.map(({ oben }) => oben)),
    rechts: Math.max(...teile.map(({ rechts }) => rechts)),
    unten: Math.max(...teile.map(({ unten }) => unten)),
  };
}

/**
 * Anzahl verschiedener Farben, und der Anteil Bildpunkte, die vom zweiten Bild abweichen, im Ganzen und je Bildhälfte.
 * Mit `nur` oder `ohne` zählen allein die Bildpunkte in diesem oder außerhalb dieser Ausschnitte, auch für die Anteile.
 */
export function vergleiche(seite: Page, bild: Buffer, vorlage: Buffer, { nur, ohne = [] }: { nur?: Ausschnitt; ohne?: Ausschnitt[] } = {}) {
  return seite.evaluate(
    async ({ a, b, nur, ohne, breite }) => {
      const punkte = async (daten: string) => {
        const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
        const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
        flaeche.drawImage(foto, 0, 0);
        return flaeche.getImageData(0, 0, foto.width, foto.height);
      };
      const [eins, zwei] = [await punkte(a), await punkte(b)];
      if (eins.width !== zwei.width || eins.height !== zwei.height) throw new Error('Bilder sind verschieden groß');
      const dichte = eins.width / breite;
      const liegtIn = (teil: Ausschnitt, x: number, y: number) =>
        x >= teil.links * dichte && x < teil.rechts * dichte && y >= teil.oben * dichte && y < teil.unten * dichte;
      // Die untersten 5 % bleiben außen vor: Dort steht im Spiel die Versionsangabe.
      const ende = eins.width * Math.floor(eins.height * 0.95) * 4;
      const farben = new Set<number>();
      const gezaehlt = [0, 0];
      const abweichend = [0, 0];
      for (let i = 0; i < ende; i += 4) {
        const x = (i / 4) % eins.width;
        const y = Math.floor(i / 4 / eins.width);
        if ((nur && !liegtIn(nur, x, y)) || ohne.some((teil) => liegtIn(teil, x, y))) continue;
        farben.add((eins.data[i]! << 16) | (eins.data[i + 1]! << 8) | eins.data[i + 2]!);
        const haelfte = x < eins.width / 2 ? 0 : 1;
        gezaehlt[haelfte]! += 1;
        if ([0, 1, 2].some((k) => Math.abs(eins.data[i + k]! - zwei.data[i + k]!) > 16)) abweichend[haelfte]! += 1;
      }
      return {
        farben: farben.size,
        anteil: (abweichend[0]! + abweichend[1]!) / (gezaehlt[0]! + gezaehlt[1]!),
        links: abweichend[0]! / gezaehlt[0]!,
        rechts: abweichend[1]! / gezaehlt[1]!,
      };
    },
    // `breite` ist nur bei `HOCH` richtig, und nur dort gibt es Ausschnitte.
    { a: bild.toString('base64'), b: vorlage.toString('base64'), nur, ohne, breite: HOCH.width },
  );
}

/**
 * Das satte Orange des Lachses in einem Ausschnitt: sein Anteil und die Zahl getrennter Flecken. Laternenschein und
 * Holz sind gelber. Ein Maki hat genau einen Fleck in der Mitte, rundum Reis.
 */
export async function lachsIn(seite: Page, { links: x, oben: y, rechts, unten }: Ausschnitt): Promise<{ anteil: number; flecken: number }> {
  const bild = await seite.screenshot({ clip: { x, y, width: rechts - x, height: unten - y } });
  return seite.evaluate(async (daten) => {
    const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
    const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
    flaeche.drawImage(foto, 0, 0);
    const { data } = flaeche.getImageData(0, 0, foto.width, foto.height);
    const lachs = new Set<number>();
    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b] = [data[i]!, data[i + 1]!, data[i + 2]!];
      if (r > 190 && r - g > 105 && r - b > 90 && g - b < 50) lachs.add(i / 4);
    }
    const anteil = lachs.size / (data.length / 4);
    let flecken = 0;
    for (const beginn of lachs) {
      // Helle Streifen im Lachs sind einen Bildpunkt breit, darum zählt auch der übernächste Nachbar dazu.
      const offen = [beginn];
      lachs.delete(beginn);
      let groesse = 0;
      for (let punkt = offen.pop(); punkt !== undefined; punkt = offen.pop()) {
        groesse += 1;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            const nachbar = punkt + dy * foto.width + dx;
            if (lachs.delete(nachbar)) offen.push(nachbar);
          }
        }
      }
      if (groesse >= 8) flecken += 1;
    }
    return { anteil, flecken };
  }, bild.toString('base64'));
}
