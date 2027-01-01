import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { inhalte, texte, zuBildschirm } from '../src/engine/index.ts';
import type { Handgriff, Ort } from '../src/schema/index.ts';
import { starteBrowser } from '../tools/browser.ts';
import { HOCH, liefereBuildAus, oeffneMitGestellterUhr, vergleiche } from './gebauter-stand.ts';

/**
 * Ein ganzes Nigiri am fertigen Build, mit echten Berührungen (B-009). Alle Orte, Zeiten und Texte kommen aus den
 * Daten. Gespielt wird genau, darum ist das Ergebnis immer die höchste Stufe.
 */
const { ablauf, gesten, vorDemChef, ablage, qualitaetsstufen } = inhalte.balancing;
const rezept = inhalte.rezepte.find(({ id }) => id === vorDemChef.knoepfe[0]!.rezept)!;
const hoechste = qualitaetsstufen.at(-1)!;
const AUFTRITT = 5;
/** Software-Rendering zeichnet langsam, und die Browsertests laufen nebeneinander. */
const GEDULD = { timeout: 300_000 };

type Finger = { nummer: number; x: number; y: number };
/** (-47.9, 60) in %B: am linken Rand über der Arbeitsfläche, wo ein Daumen das Handy hält. */
const DAUMEN: Finger = { nummer: 9, x: 8, y: 371 };

const ordner = join(tmpdir(), 'cozy-sushi');
let build: Awaited<ReturnType<typeof liefereBuildAus>>;
let browser: Browser;

beforeAll(async () => {
  mkdirSync(ordner, { recursive: true });
  build = await liefereBuildAus();
  browser = await starteBrowser();
});
afterAll(async () => {
  await browser?.close();
  build?.beende();
});

/** Ein Spieler am Handy. Nach dem Öffnen sitzen die Gäste schon. Finger in `liegen` ruhen die ganze Zeit. */
async function setzeDichHin(liegen: Finger[] = []) {
  const { seite, fehler, lassVergehen } = await oeffneMitGestellterUhr(browser, build.adresse, 1);
  const sitzung = await seite.context().newCDPSession(seite);
  await seite.evaluate(() => {
    const zaehler = window as unknown as { uebernommen: number };
    zaehler.uebernommen = 0;
    // Der Browser hat eine Geste selbst übernommen (Scrollen, Zoomen).
    addEventListener('pointercancel', () => zaehler.uebernommen++, true);
  });
  let geladen = 0;
  seite.on('load', () => geladen++);

  /** Bei `touchEnd` heben die genannten Finger ab, die übrigen bleiben liegen. */
  const beruehre = (type: 'touchStart' | 'touchMove' | 'touchEnd', ...finger: Finger[]) =>
    sitzung.send('Input.dispatchTouchEvent', { type, touchPoints: finger.map(({ nummer: id, x, y }) => ({ id, x, y })) });
  const bei = (ort: Ort): Finger => {
    const [x, y] = zuBildschirm(ort, { breite: HOCH.width, hoehe: HOCH.height });
    return { nummer: 0, x, y };
  };
  const setzeAuf = (finger: Finger) => beruehre('touchStart', ...liegen, finger);
  const bewege = (finger: Finger) => beruehre('touchMove', ...liegen, finger);
  const hebeAb = (finger: Finger) => beruehre('touchEnd', finger);

  /** Setzt am ersten Ort auf, zieht gerade durch alle übrigen und lässt am letzten los. Unterwegs wird gezeichnet. */
  const ziehe = async (...orte: Ort[]) => {
    await setzeAuf(bei(orte[0]!));
    for (const [nummer, ort] of orte.slice(1).entries()) {
      await bewege(bei(ort));
      if (nummer % 4 === 3) await lassVergehen(0.1);
    }
    await hebeAb(bei(orte.at(-1)!));
  };
  const gerade = ([ax, ay]: Ort, [bx, by]: Ort): Ort[] =>
    Array.from({ length: 9 }, (_, i) => [ax + ((bx - ax) * i) / 8, ay + ((by - ay) * i) / 8]);
  /** Gezogenes schwebt über dem Finger. */
  const fingerFuer = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];

  /** Ein Handgriff und der Übergang danach. */
  const mache = async (handgriff: Handgriff) => {
    switch (handgriff.geste) {
      case 'kreisen': {
        const { mitte, breite, hoehe, runden } = handgriff;
        const ort = (i: number): Ort => [
          mitte[0] + (breite / 2) * Math.cos((i * Math.PI) / 12),
          mitte[1] + (hoehe / 2) * Math.sin((i * Math.PI) / 12),
        ];
        await ziehe(...Array.from({ length: 24 * runden + 2 }, (_, i) => ort(i)));
        break;
      }
      case 'ablegen':
        await ziehe(...gerade(handgriff.start, fingerFuer(handgriff.ziel)));
        break;
      case 'tippen':
        for (const ort of handgriff.markierungen) await ziehe(ort);
        break;
      default:
        throw new Error(`Die Geste "${handgriff.geste}" kann dieser Test noch nicht`);
    }
    await lassVergehen(ablauf.uebergang + 0.1);
  };

  const knopf = seite.getByRole('button', { name: texte[`knopf.${rezept.id}`]!, exact: true });
  const tippeKnopf = async () => {
    const { x, y, width, height } = (await knopf.boundingBox())!;
    const finger = { nummer: 0, x: x + width / 2, y: y + height / 2 };
    await setzeAuf(finger);
    await hebeAb(finger);
    expect(await knopf.isVisible(), 'nach dem Tipp ist der Knopf weg').toBe(false);
    await lassVergehen(ablauf.uebergang + 0.1);
  };

  /** Blüten und Stufenname, wie sie gerade zu sehen sind. Lässt vorher die Blüten nacheinander erscheinen. */
  const ergebnis = async () => {
    await lassVergehen(hoechste.blueten * ablauf.bluetenAbstand - ablauf.uebergang);
    return { blueten: await seite.locator('.bluete:visible').count(), name: await seite.locator('.stufenname:visible').allInnerTexts() };
  };

  if (liegen.length > 0) await beruehre('touchStart', ...liegen);
  await lassVergehen(AUFTRITT);
  return { seite, fehler, geladen: () => geladen, lassVergehen, bei, setzeAuf, bewege, hebeAb, ziehe, gerade, fingerFuer, mache, knopf, tippeKnopf, ergebnis };
}

const PRACHTSTUECK = { blueten: hoechste.blueten, name: [texte[`stufe.${hoechste.id}`]!] };

test('zwei Nigiri: machen, aufs Brettchen legen, das nächste machen, dann ist Schluss', GEDULD, async () => {
  const s = await setzeDichHin();
  const { seite, knopf, lassVergehen } = s;
  let nummer = 0;
  const fotografiere = (name: string) => seite.screenshot({ path: join(ordner, `nigiri-${++nummer}-${name}.png`) });

  await fotografiere('knopf');
  await s.tippeKnopf();
  let vorher = await fotografiere('beginn');
  for (const handgriff of rezept.handgriffe) {
    await s.mache(handgriff);
    const nachher = await fotografiere(handgriff.id);
    // Die Ansicht zeigt dasselbe Spiel: Mit jedem Handgriff liegt etwas anderes vor dem Spieler.
    expect((await vergleiche(seite, nachher, vorher)).anteil, handgriff.id).toBeGreaterThan(0.01);
    vorher = nachher;
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await fotografiere('blueten');

  // Danach beginnt nichts von selbst, und solange das Nigiri vor ihm liegt, gibt es keinen Knopf.
  await lassVergehen(ablauf.bluetenStehen + ablauf.tellerGleitet + 1);
  await fotografiere('ruheplatz');
  expect(await seite.locator('.blueten').isVisible()).toBe(false);
  expect(await knopf.isVisible()).toBe(false);

  await s.ziehe(...s.gerade(vorDemChef.teller.ruheplatz, s.fingerFuer(ablage.ort)));
  await lassVergehen(ablauf.tellerHinaus + 0.1);
  await s.tippeKnopf();
  for (const handgriff of rezept.handgriffe) await s.mache(handgriff);
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await lassVergehen(ablauf.bluetenStehen + ablauf.tellerGleitet + 1);

  // Das Brettchen ist voll: Das zweite bleibt vor ihm liegen, ohne Knopf und ohne Text.
  await s.ziehe(...s.gerade(vorDemChef.teller.ruheplatz, s.fingerFuer(ablage.ort)));
  await lassVergehen(1);
  expect(await knopf.isVisible()).toBe(false);
  expect(await seite.evaluate(() => document.body.innerText.trim())).toMatch(/^v[\d.]+$/);

  const browserTat = await seite.evaluate(() => ({
    uebernommen: (window as unknown as { uebernommen: number }).uebernommen,
    gescrollt: [scrollX, scrollY],
    zoom: visualViewport!.scale,
  }));
  expect(browserTat).toEqual({ uebernommen: 0, gescrollt: [0, 0], zoom: 1 });
  expect(s.geladen()).toBe(0);
  expect(s.fehler).toEqual([]);
  await seite.close();
});

test('ein Daumen, der die ganze Zeit am Rand ruht, stört nicht', GEDULD, async () => {
  const s = await setzeDichHin([DAUMEN]);
  await s.tippeKnopf();
  for (const handgriff of rezept.handgriffe) await s.mache(handgriff);
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  expect(s.fehler).toEqual([]);
  await s.seite.close();
});

test('App-Wechsel mitten im Ziehen: Der Gegenstand liegt wieder an seinem Platz, und es geht weiter', GEDULD, async () => {
  const s = await setzeDichHin();
  const { seite } = s;
  const schalte = (hidden: boolean) =>
    seite.evaluate((wert) => {
      Object.defineProperty(document, 'hidden', { value: wert, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);

  await s.tippeKnopf();
  for (const handgriff of rezept.handgriffe) {
    if (handgriff.geste === 'ablegen') {
      await s.setzeAuf(s.bei(handgriff.start));
      await s.bewege(s.bei([-20, 10]));
      await s.lassVergehen(0.1);
      await schalte(true);
      await seite.clock.fastForward(60_000);
      await schalte(false);
      // Zählte der alte Finger noch, läge der Gegenstand danach hier, und `mache` griffe am Startplatz ins Leere.
      await s.bewege(s.bei([-38, 30]));
      await s.hebeAb(s.bei([-38, 30]));
      await s.lassVergehen(0.3);
    }
    await s.mache(handgriff);
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  expect(s.fehler).toEqual([]);
  await seite.close();
});
