import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { inhalte, texte } from '../src/engine/index.ts';
import type { Ort } from '../src/schema/index.ts';
import { starteBrowser } from '../tools/browser.ts';
import { ausschnitt, lachsIn, liefereBuildAus, umFertiges, vergleiche } from './gebauter-stand.ts';
import { amFertigen, beginnVon, type Finger, fingerFuer, halb, platzVon, setzeDichHin, zutatenFuer } from './spieler.ts';

/** Vom leeren Lager zum Nigiri am fertigen Build, mit echten Berührungen (B-009, B-150). */
const { ablauf, bewegung, zutatenreihe, ablage, qualitaetsstufen } = inhalte.balancing;
const rezept = inhalte.rezepte.find(({ id }) => id === 'lachs-nigiri')!;
const zutaten = zutatenFuer(rezept);
const hoechste = qualitaetsstufen.at(-1)!;
/** Software-Rendering zeichnet langsam, und die Browsertests laufen nebeneinander. */
const GEDULD = { timeout: 300_000 };

/** (-47.9, 60) in %B: am linken Rand über der Arbeitsfläche, wo ein Daumen das Handy hält. */
const DAUMEN: Finger = { nummer: 9, x: 8, y: 371 };

/** Das Fertige vor dem Chef. */
const VORN = umFertiges(rezept);
const [platz] = ablage.plaetze.find((eintrag) => eintrag.sushi === rezept.sushi)!.stuecke;
const AUF_DEM_BRETTCHEN = ausschnitt(platz!, rezept.ergibt.breite, rezept.ergibt.breite);
const LACHSSCHUESSEL = ausschnitt(platzVon('lachs'), zutatenreihe.breite, zutatenreihe.breite);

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

type Spieler = Awaited<ReturnType<typeof setzeDichHin>>;
const alles = (s: Spieler) => [...zutaten.flatMap(s.holen), ...s.durchgang(rezept)];

const PRACHTSTUECK = { blueten: hoechste.blueten, name: [texte[`stufe.${hoechste.id}`]!] };

test('Zutaten holen, zwei Nigiri machen, eines aufs Brettchen legen, am Ende sind beide zu sehen', GEDULD, async () => {
  const s = await setzeDichHin(browser, build.adresse);
  const { seite, lassVergehen } = s;
  let nummer = 0;
  const fotografiere = (name: string) => seite.screenshot({ path: join(ordner, `nigiri-${String(++nummer).padStart(2, '0')}-${name}.png`) });
  const legeAufsBrettchen = () => s.lege(amFertigen(rezept), ablage.ort);
  const lachs = async () => ({ brettchen: (await lachsIn(seite, AUF_DEM_BRETTCHEN)).anteil, vorn: (await lachsIn(seite, VORN)).anteil });

  // Beim ersten Mal macht die Hilfe-Hand alles vor, auch jeden Schnitt.
  let vorher = await fotografiere('anfang');
  expect((await lachsIn(seite, LACHSSCHUESSEL)).anteil, 'die Schüsseln sind leer').toBeLessThan(0.01);
  const teller = {
    name: 'teller',
    tue: async () => {
      await s.stelleHin(0);
      await lassVergehen(0.5);
    },
  };
  for (const { name, tue } of [teller, ...alles(s)]) {
    expect(await s.handWinkt(), `Hand vor ${name}`).toBe(true);
    await tue();
    const nachher = await fotografiere(name);
    // Die Ansicht zeigt dasselbe Spiel: Mit jedem Zug liegt etwas anderes vor dem Spieler.
    const { anteil } = await vergleiche(seite, nachher, vorher);
    expect(anteil, name).toBeGreaterThan(0.01);
    vorher = nachher;
    if (name === 'einraeumen-lachs') expect((await lachsIn(seite, LACHSSCHUESSEL)).anteil, 'der Lachs liegt in der Schüssel').toBeGreaterThan(0.1);
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await fotografiere('blueten');

  // Danach beginnt nichts von selbst.
  await s.warteBisVerblueht();
  expect(await seite.locator('.blueten').isVisible()).toBe(false);
  expect(await s.handWinkt(), 'Hand zeigt, wohin damit').toBe(true);
  await fotografiere('bereit');
  await s.ohneHand();
  const erstes = await lachs();
  expect(erstes.vorn, 'das Nigiri liegt vor ihm').toBeGreaterThan(0.1);
  expect(erstes.brettchen, 'das Brettchen ist noch leer').toBeLessThan(0.01);

  await legeAufsBrettchen();
  await lassVergehen(bewegung.hereingleiten + 0.2);
  await fotografiere('brettchen');
  const abgelegt = await lachs();
  expect(abgelegt.brettchen, 'das kleine Nigiri liegt auf dem Brettchen').toBeGreaterThan(0.15);
  expect(abgelegt.vorn, 'vor ihm liegt nichts mehr').toBeLessThan(0.01);

  // Für das zweite reicht, was in den Schüsseln liegt. Er kennt alles: Die Hand käme erst, wenn er eine Weile nichts tut.
  for (const { name, tue } of s.durchgang(rezept)) {
    // Nur vor dem ersten Zug zeigt sie, dass die Katze das Nigiri vom Brettchen möchte: Das hat er noch nie gemacht.
    expect(await s.handWinkt(), `Hand vor ${name}`).toBe(name === 'nehmen');
    await tue();
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await s.warteBisVerblueht();

  // Das Brettchen ist voll: Das zweite bleibt vor ihm liegen, ohne Text, und er sieht beide.
  await legeAufsBrettchen();
  await lassVergehen(0.5);
  await fotografiere('beide');
  const beide = await lachs();
  expect(beide.brettchen, 'das erste liegt auf dem Brettchen').toBeGreaterThan(0.15);
  expect(beide.vorn, 'das zweite liegt vor ihm').toBeGreaterThan(0.1);
  // Später zeigt die Hand wieder, dass die Katze es möchte. Gemessen wird davor, denn sie liegt über dem Nigiri.
  await lassVergehen(ablauf.hilfeNach);
  expect(await s.handWinkt(), 'Hand zur Katze').toBe(true);
  expect(await seite.evaluate(() => document.body.innerText.trim())).toMatch(/^v[\d.]+(-[\w.]+)?\s+0$/);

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
  const s = await setzeDichHin(browser, build.adresse, { liegen: [DAUMEN] });
  for (const { tue } of alles(s)) await tue();
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  expect(s.fehler).toEqual([]);
  await s.seite.close();
});

test('App-Wechsel mitten im Ziehen und mitten im Schnitt: Nichts geht verloren, und es geht weiter', GEDULD, async () => {
  const s = await setzeDichHin(browser, build.adresse);
  const { seite } = s;
  /** Zählte der alte Finger noch, wäre der Zug hier schon fertig, und der wiederholte griffe ins Leere. */
  const unterbrichZug = (von: Ort, ziel: Ort) => s.unterbrich(von, halb(von, fingerFuer(ziel)), fingerFuer(ziel));

  for (const zutat of zutaten) {
    for (const { name, tue } of s.holen(zutat)) {
      if (name.startsWith('einraeumen')) await unterbrichZug(zutat.unterlage.ort, platzVon(zutat.id));
      if (name !== 'schnitt-1') {
        await tue();
        continue;
      }
      // Der halbe Schnitt bleibt: Die untere Hälfte genügt. Wäre er verloren, fehlte am Ende ein Schnitt.
      const { von, bis } = zutat.schneiden!.linie;
      await s.unterbrich(von, halb(von, bis), [-38, 30]);
      await s.schneide(halb(von, bis), bis);
    }
  }
  const [nehmen, ...handgriffe] = s.durchgang(rezept);
  await unterbrichZug(platzVon(rezept.zutaten[0]!.zutat), beginnVon(rezept));
  await nehmen!.tue();
  for (const [nummer, { tue }] of handgriffe.entries()) {
    const handgriff = rezept.handgriffe[nummer]!;
    if (handgriff.geste === 'ablegen') {
      await unterbrichZug('zutat' in handgriff.start ? platzVon(handgriff.start.zutat) : handgriff.start, handgriff.ziel);
    }
    await tue();
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  expect(s.fehler).toEqual([]);
  await seite.close();
});
