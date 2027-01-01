import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser, Page } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { inhalte, texte, zuBildschirm } from '../src/engine/index.ts';
import { ARBEITSFLAECHE, type Handgriff, type Ort, type Zutat } from '../src/schema/index.ts';
import { starteBrowser } from '../tools/browser.ts';
import { type Ausschnitt, ausschnitt, HOCH, liefereBuildAus, oeffneMitGestellterUhr, vergleiche } from './gebauter-stand.ts';

/**
 * Vom leeren Lager zum Nigiri am fertigen Build, mit echten Berührungen (B-009, B-150). Alle Orte, Zeiten und Texte kommen aus den
 * Daten. Gespielt wird genau, darum ist das Ergebnis immer die höchste Stufe.
 */
const { ablauf, bewegung, gesten, teller, zutatenreihe, lager, ablage, qualitaetsstufen } = inhalte.balancing;
const { zutaten } = inhalte.zutaten;
const rezept = inhalte.rezepte.find(({ id }) => id === 'lachs-nigiri')!;
const hoechste = qualitaetsstufen.at(-1)!;
const [beginn] = rezept.handgriffe;
/** Hierhin gehört die erste Zutat. */
const MITTE: Ort = beginn?.geste === 'kreisen' ? beginn.mitte : [0, 0];
const AUFTRITT = 5;
/** Software-Rendering zeichnet langsam, und die Browsertests laufen nebeneinander. */
const GEDULD = { timeout: 300_000 };

type Finger = { nummer: number; x: number; y: number };
/** (-47.9, 60) in %B: am linken Rand über der Arbeitsfläche, wo ein Daumen das Handy hält. */
const DAUMEN: Finger = { nummer: 9, x: 8, y: 371 };

const ARBEITSFLAECHE_BILD = ausschnitt([0, 0], ARBEITSFLAECHE.breite, ARBEITSFLAECHE.hoehe);
const TELLER = ausschnitt(teller.ort, teller.durchmesser, teller.durchmesser);
const [platz] = ablage.plaetze.find((eintrag) => eintrag.sushi === rezept.sushi)!.stuecke;
const AUF_DEM_BRETTCHEN = ausschnitt(platz!, rezept.ergibt.breite, rezept.ergibt.breite);

/** In welche Schüssel der Test eine Zutat räumt: in der Reihenfolge von `zutaten.json` von hinten nach vorn. */
const schuessel = (id: string): Ort => zutatenreihe.plaetze[zutaten.findIndex((zutat) => zutat.id === id)]!.ort;
const LACHSSCHUESSEL = ausschnitt(schuessel('lachs'), zutatenreihe.breite, zutatenreihe.breite);

/** Ein Zug des Spielers. `tue` wartet am Ende ab, was danach von selbst läuft. */
type Zug = { name: string; tue(): Promise<void> };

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

/** Welcher Anteil eines Ausschnitts das satte Orange der Lachsscheibe hat. Laternenschein und Holz sind gelber. */
async function lachsIn(seite: Page, { links: x, oben: y, rechts, unten }: Ausschnitt): Promise<number> {
  const bild = await seite.screenshot({ clip: { x, y, width: rechts - x, height: unten - y } });
  return seite.evaluate(async (daten) => {
    const foto = await createImageBitmap(await (await fetch(`data:image/png;base64,${daten}`)).blob());
    const flaeche = new OffscreenCanvas(foto.width, foto.height).getContext('2d')!;
    flaeche.drawImage(foto, 0, 0);
    const { data } = flaeche.getImageData(0, 0, foto.width, foto.height);
    let lachs = 0;
    for (let i = 0; i < data.length; i += 4) {
      const [r, g, b] = [data[i]!, data[i + 1]!, data[i + 2]!];
      if (r > 190 && r - g > 105 && r - b > 90 && g - b < 50) lachs += 1;
    }
    return lachs / (data.length / 4);
  }, bild.toString('base64'));
}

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

  const anfang = (start: Ort | { zutat: string }): Ort => ('zutat' in start ? schuessel(start.zutat) : start);

  /** Ein Handgriff, danach der Übergang und der Glanz auf dem sauberen Werkstück. Beides beginnt zugleich. */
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
        await ziehe(...gerade(anfang(handgriff.start), fingerFuer(handgriff.ziel)));
        break;
      case 'tippen':
        for (const ort of handgriff.markierungen) await ziehe(ort);
        break;
      default:
        throw new Error(`Die Geste "${handgriff.geste}" kann dieser Test noch nicht`);
    }
    await lassVergehen(Math.max(ablauf.uebergang, bewegung.glanzstreifen) + 0.1);
  };

  const tippe = async (ort: Ort, dauer: number) => {
    await ziehe(ort);
    await lassVergehen(dauer + 0.1);
  };
  const schneide = async (von: Ort, bis: Ort) => {
    await ziehe(...gerade(von, bis));
    await lassVergehen(Math.max(ablauf.nachruecken, ablauf.faechern, bewegung.glanzstreifen) + 0.1);
  };
  /** Eine Zutat holen, schneiden und einräumen. */
  const holen = ({ id, holen, regal, unterlage, schneiden }: Zutat): Zug[] => [
    { name: `tuer-${id}`, tue: () => tippe(lager.tuer.ort, ablauf.regalAuf) },
    { name: `regal-${id}`, tue: () => tippe(regal.ort, ablauf.regalZu) },
    ...Array.from({ length: schneiden ? holen - 1 : 0 }, (_, nummer) => ({
      name: `schnitt-${nummer + 1}`,
      tue: () => schneide(schneiden!.linie.von, schneiden!.linie.bis),
    })),
    {
      name: `einraeumen-${id}`,
      tue: async () => {
        await ziehe(...gerade(unterlage.ort, fingerFuer(schuessel(id))));
        await lassVergehen(ablauf.eingeraeumt + 0.1);
      },
    },
  ];
  /** Die erste Zutat vor sich hinziehen, danach alle Handgriffe. */
  const nigiri = (): Zug[] => [
    {
      name: 'nehmen',
      tue: async () => {
        await ziehe(...gerade(schuessel(rezept.zutaten[0]!.zutat), fingerFuer(MITTE)));
        await lassVergehen(ablauf.uebergang + 0.1);
      },
    },
    ...rezept.handgriffe.map((handgriff) => ({ name: handgriff.id, tue: () => mache(handgriff) })),
  ];
  const alles = () => [...zutaten.flatMap(holen), ...nigiri()];

  /** Blüten und Stufenname, wie sie gerade zu sehen sind. Lässt vorher die Blüten nacheinander erscheinen. */
  const ergebnis = async () => {
    await lassVergehen(hoechste.blueten * ablauf.bluetenAbstand - ablauf.uebergang);
    return { blueten: await seite.locator('.bluete:visible').count(), name: await seite.locator('.stufenname:visible').allInnerTexts() };
  };

  /**
   * Macht die Hilfe-Hand gerade etwas vor? Dann bewegt sich auf der Arbeitsfläche etwas, ohne dass ein Finger aufliegt.
   * Sonst steht dort alles still.
   */
  const handWinkt = async () => {
    const vorher = await seite.screenshot();
    await lassVergehen(0.5);
    const { anteil } = await vergleiche(seite, await seite.screenshot(), vorher, { nur: ARBEITSFLAECHE_BILD });
    return anteil > 0.005;
  };

  if (liegen.length > 0) await beruehre('touchStart', ...liegen);
  await lassVergehen(AUFTRITT);
  return { seite, fehler, geladen: () => geladen, lassVergehen, bei, setzeAuf, bewege, hebeAb, ziehe, gerade, fingerFuer, schneide, anfang, holen, nigiri, alles, ergebnis, handWinkt };
}

const PRACHTSTUECK = { blueten: hoechste.blueten, name: [texte[`stufe.${hoechste.id}`]!] };

test('Zutaten holen, zwei Nigiri machen, eines aufs Brettchen legen, am Ende sind beide zu sehen', GEDULD, async () => {
  const s = await setzeDichHin();
  const { seite, lassVergehen } = s;
  let nummer = 0;
  const fotografiere = (name: string) => seite.screenshot({ path: join(ordner, `nigiri-${String(++nummer).padStart(2, '0')}-${name}.png`) });
  const legeAufsBrettchen = () => s.ziehe(...s.gerade(teller.ort, s.fingerFuer(ablage.ort)));
  const warteBisBereit = () => lassVergehen(ablauf.bluetenStehen + ablauf.ablageHerein + 0.5);
  const lachs = async () => ({ brettchen: await lachsIn(seite, AUF_DEM_BRETTCHEN), teller: await lachsIn(seite, TELLER) });

  // Beim ersten Mal macht die Hilfe-Hand alles vor, auch jeden Schnitt.
  let vorher = await fotografiere('anfang');
  expect(await lachsIn(seite, LACHSSCHUESSEL), 'die Schüsseln sind leer').toBeLessThan(0.01);
  for (const { name, tue } of s.alles()) {
    expect(await s.handWinkt(), `Hand vor ${name}`).toBe(true);
    await tue();
    const nachher = await fotografiere(name);
    // Die Ansicht zeigt dasselbe Spiel: Mit jedem Zug liegt etwas anderes vor dem Spieler.
    const { anteil } = await vergleiche(seite, nachher, vorher);
    expect(anteil, name).toBeGreaterThan(0.01);
    vorher = nachher;
    if (name === 'einraeumen-lachs') expect(await lachsIn(seite, LACHSSCHUESSEL), 'der Lachs liegt in der Schüssel').toBeGreaterThan(0.1);
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await fotografiere('blueten');

  // Danach beginnt nichts von selbst.
  await warteBisBereit();
  expect(await seite.locator('.blueten').isVisible()).toBe(false);
  expect(await s.handWinkt(), 'Hand zum Brettchen').toBe(true);
  await fotografiere('bereit');
  const erstes = await lachs();
  expect(erstes.teller, 'das Nigiri liegt auf dem Teller').toBeGreaterThan(0.1);
  expect(erstes.brettchen, 'das Brettchen ist noch leer').toBeLessThan(0.01);

  await legeAufsBrettchen();
  await lassVergehen(ablauf.tellerHinaus + 0.2);
  await fotografiere('brettchen');
  const abgelegt = await lachs();
  expect(abgelegt.brettchen, 'das kleine Nigiri liegt auf dem Brettchen').toBeGreaterThan(0.15);
  expect(abgelegt.teller, 'vor ihm liegt nichts mehr').toBeLessThan(0.01);

  // Für das zweite reicht, was in den Schüsseln liegt. Er kennt alles: Die Hand käme erst, wenn er eine Weile nichts tut.
  for (const { name, tue } of s.nigiri()) {
    expect(await s.handWinkt(), `keine Hand vor ${name}`).toBe(false);
    await tue();
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await warteBisBereit();

  // Das Brettchen ist voll: Das zweite bleibt vor ihm liegen, ohne Text, und er sieht beide.
  await legeAufsBrettchen();
  await lassVergehen(ablauf.hilfeNach + 1);
  await fotografiere('beide');
  const beide = await lachs();
  expect(beide.brettchen, 'das erste liegt auf dem Brettchen').toBeGreaterThan(0.15);
  expect(beide.teller, 'das zweite liegt auf dem Teller').toBeGreaterThan(0.1);
  expect(await s.handWinkt(), 'keine Hand am Schluss').toBe(false);
  expect(await seite.evaluate(() => document.body.innerText.trim())).toMatch(/^v[\d.]+(-[\w.]+)?$/);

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
  for (const { tue } of s.alles()) await tue();
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  expect(s.fehler).toEqual([]);
  await s.seite.close();
});

test('App-Wechsel mitten im Ziehen und mitten im Schnitt: Nichts geht verloren, und es geht weiter', GEDULD, async () => {
  const s = await setzeDichHin();
  const { seite } = s;
  const schalte = (hidden: boolean) =>
    seite.evaluate((wert) => {
      Object.defineProperty(document, 'hidden', { value: wert, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
  /** Setzt bei `von` auf und verlässt bei `bis` die App. Danach geht der alte Finger noch nach `ziel` und hebt dort ab. */
  const unterbrich = async (von: Ort, bis: Ort, ziel: Ort) => {
    const weg = s.gerade(von, bis);
    await s.setzeAuf(s.bei(von));
    for (const ort of weg.slice(1)) await s.bewege(s.bei(ort));
    await s.lassVergehen(0.1);
    await schalte(true);
    await seite.clock.fastForward(60_000);
    await schalte(false);
    await s.bewege(s.bei(ziel));
    await s.hebeAb(s.bei(ziel));
    await s.lassVergehen(0.3);
  };
  const halb = ([ax, ay]: Ort, [bx, by]: Ort): Ort => [(ax + bx) / 2, (ay + by) / 2];
  /** Zählte der alte Finger noch, wäre der Zug hier schon fertig, und der wiederholte griffe ins Leere. */
  const unterbrichZug = (von: Ort, ziel: Ort) => unterbrich(von, halb(von, s.fingerFuer(ziel)), s.fingerFuer(ziel));

  for (const zutat of zutaten) {
    for (const { name, tue } of s.holen(zutat)) {
      if (name.startsWith('einraeumen')) await unterbrichZug(zutat.unterlage.ort, schuessel(zutat.id));
      if (name !== 'schnitt-1') {
        await tue();
        continue;
      }
      // Der halbe Schnitt bleibt: Die untere Hälfte genügt. Wäre er verloren, fehlte am Ende ein Schnitt.
      const { von, bis } = zutat.schneiden!.linie;
      await unterbrich(von, halb(von, bis), [-38, 30]);
      await s.schneide(halb(von, bis), bis);
    }
  }
  const [nehmen, ...handgriffe] = s.nigiri();
  await unterbrichZug(schuessel(rezept.zutaten[0]!.zutat), MITTE);
  await nehmen!.tue();
  for (const [nummer, { tue }] of handgriffe.entries()) {
    const handgriff = rezept.handgriffe[nummer]!;
    if (handgriff.geste === 'ablegen') await unterbrichZug(s.anfang(handgriff.start), handgriff.ziel);
    await tue();
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  expect(s.fehler).toEqual([]);
  await seite.close();
});
