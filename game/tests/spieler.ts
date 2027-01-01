import type { Browser } from 'playwright-core';
import { inhalte, zuBildschirm } from '../src/engine/index.ts';
import { ARBEITSFLAECHE, type Handgriff, nimmtZutat, type Ort, type Rezept, type Zutat } from '../src/schema/index.ts';
import { ausschnitt, HOCH, oeffneMitGestellterUhr, vergleiche } from './gebauter-stand.ts';

/**
 * Ein Spieler am Handy: Er spielt am fertigen Build mit echten Berührungen. Alle Orte und Zeiten kommen aus den Daten.
 * Er spielt genau, darum ist das Ergebnis immer die höchste Stufe.
 */
const { ablauf, bewegung, gaeste, gesten, lager, muell, zutatenreihe, qualitaetsstufen } = inhalte.balancing;
const { zutaten } = inhalte.zutaten;
/** Nach dem Öffnen: Bis dahin sitzt der erste Gast und hat bestellt. */
const AUFTRITT = 5;
/** Was nach einem Handgriff von selbst läuft. Alles beginnt zugleich. */
const DANACH = Math.max(ablauf.uebergang, ablauf.umlegen, bewegung.glanzstreifen) + 0.1;

export type Finger = { nummer: number; x: number; y: number };
/** Ein Zug des Spielers. `tue` wartet am Ende ab, was danach von selbst läuft. */
export type Zug = { name: string; tue(): Promise<void> };

/** Die Zutaten eines Rezepts, in der Reihenfolge aus dem Lager. */
export const zutatenFuer = (rezept: Rezept): Zutat[] => zutaten.filter(({ id }) => rezept.zutaten.some(({ zutat }) => zutat === id));

/** Wohin der Spieler eine Zutat räumt: auf ihren eigenen Platz, sonst in die Schüsseln in der Reihenfolge von `zutaten.json`. */
export function platzVon(id: string): Ort {
  const { plaetze } = zutatenreihe;
  const eigener = plaetze.find(({ nur }) => nur === id);
  if (eigener) return eigener.ort;
  const geteilt = zutaten.filter((zutat) => !plaetze.some(({ nur }) => nur === zutat.id));
  return plaetze.filter(({ nur }) => !nur)[geteilt.findIndex((zutat) => zutat.id === id)]!.ort;
}

/** Hierhin gehört die erste Zutat eines Rezepts. */
export function beginnVon({ handgriffe: [erster] }: Rezept): Ort {
  if (erster?.geste === 'kreisen') return erster.mitte;
  if (erster?.geste === 'ablegen') return erster.ziel;
  throw new Error('So beginnt kein Rezept');
}

/** Hier fasst er das Fertige an: am ersten Stück, das liegen bleibt, solange noch eines da ist. */
export const amFertigen = ({ fertig }: Rezept): Ort => fertig.orte[0]!;

export const halb = ([ax, ay]: Ort, [bx, by]: Ort): Ort => [(ax + bx) / 2, (ay + by) / 2];
export const gerade = ([ax, ay]: Ort, [bx, by]: Ort): Ort[] =>
  Array.from({ length: 9 }, (_, i) => [ax + ((bx - ax) * i) / 8, ay + ((by - ay) * i) / 8]);
/** Gezogenes schwebt über dem Finger. */
export const fingerFuer = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];

type Von<G extends Handgriff['geste']> = Extract<Handgriff, { geste: G }>;

/** Ein Strich von vorn nach hinten über die ganze Rolle. */
export function rollstrich({ kante: [x, y], weg }: Von<'rollen'>): [Ort, Ort] {
  const beginn = y - gesten.ablegenSchwebehoehe;
  return [[x, beginn], [x, beginn + weg + 1]];
}

/** In drei Bahnen hin und her über das Feld, so wie es die Hilfe-Hand vormacht. Je Bahn sind es neun Orte. */
export function bahnen({ feldVon: [links, vorn], feldBis: [rechts, hinten] }: Von<'ausstreichen'>): Ort[] {
  return [0, 1, 2].flatMap((bahn) => {
    const y = vorn + ((hinten - vorn) * (bahn + 0.5)) / 3;
    const weg = gerade([links + 3, y], [rechts - 3, y]);
    return bahn % 2 ? weg.reverse() : weg;
  });
}

export function kreise({ mitte, breite, hoehe, runden }: Von<'kreisen'>): Ort[] {
  return Array.from({ length: 24 * runden + 2 }, (_, i) => [
    mitte[0] + (breite / 2) * Math.cos((i * Math.PI) / 12),
    mitte[1] + (hoehe / 2) * Math.sin((i * Math.PI) / 12),
  ]);
}

/**
 * Ein Spieler am Handy. Er fängt an, wenn `warten` Sekunden vergangen sind, ohne Angabe sitzt dann der erste Gast.
 * Finger in `liegen` ruhen die ganze Zeit.
 */
export async function setzeDichHin(browser: Browser, adresse: string, { liegen = [], warten = AUFTRITT }: { liegen?: Finger[]; warten?: number } = {}) {
  const { seite, fehler, lassVergehen, last } = await oeffneMitGestellterUhr(browser, adresse, 1);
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
  const setzeAuf = (ort: Ort) => beruehre('touchStart', ...liegen, bei(ort));
  const bewege = (ort: Ort) => beruehre('touchMove', ...liegen, bei(ort));
  const hebeAb = (ort: Ort) => beruehre('touchEnd', bei(ort));

  /**
   * Setzt am ersten Ort auf und zieht gerade durch alle übrigen. Unterwegs wird gezeichnet. Losgelassen wird erst mit
   * dem, was es ergibt.
   */
  const halte = async (...orte: Ort[]) => {
    await setzeAuf(orte[0]!);
    for (const [nummer, ort] of orte.slice(1).entries()) {
      await bewege(ort);
      if (nummer % 4 === 3) await lassVergehen(0.1);
    }
    return async () => void (await hebeAb(orte.at(-1)!));
  };
  const ziehe = async (...orte: Ort[]) => (await halte(...orte))();
  /** Greift bei `von` und lässt so los, dass das Gezogene mit der Mitte auf `ziel` liegt. */
  const lege = (von: Ort, ziel: Ort) => ziehe(...gerade(von, fingerFuer(ziel)));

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
        await lege(unterlage.ort, platzVon(id));
        await lassVergehen(ablauf.eingeraeumt + 0.1);
      },
    },
  ];

  const zug = (name: string, tue: () => Promise<void>): Zug => ({
    name,
    tue: async () => {
      await tue();
      await lassVergehen(DANACH);
    },
  });
  const mache = (handgriff: Handgriff): Zug[] => {
    const { id } = handgriff;
    const zutat = nimmtZutat(handgriff);
    switch (handgriff.geste) {
      case 'kreisen':
        return [zug(id, () => ziehe(...kreise(handgriff)))];
      case 'ablegen':
        return [zug(id, () => lege(zutat ? platzVon(zutat) : (handgriff.start as Ort), handgriff.ziel))];
      case 'tippen':
        return [
          zug(id, async () => {
            for (const ort of handgriff.markierungen) await ziehe(ort);
          }),
        ];
      case 'ausstreichen':
        return [zug(id, () => ziehe(platzVon(zutat!), ...bahnen(handgriff)))];
      case 'rollen':
        return [zug(id, () => ziehe(...gerade(...rollstrich(handgriff))))];
      case 'linie':
        return handgriff.schnitte.map(({ linie }, nummer) => zug(`${id}-${nummer + 1}`, () => ziehe(...gerade(linie.von, linie.bis))));
    }
  };
  /** Ein Sushi aus dem, was links liegt, bis es fertig vor ihm liegt. */
  const durchgang = (rezept: Rezept): Zug[] => [
    ...(rezept.handgriffe[0]!.geste === 'kreisen' ? [zug('nehmen', () => lege(platzVon(rezept.zutaten[0]!.zutat), beginnVon(rezept)))] : []),
    ...rezept.handgriffe.flatMap(mache),
  ];

  /** Direkt nach dem letzten Handgriff: Blüten und Stufenname, wenn alle Blüten da sind. */
  const ergebnis = async () => {
    await lassVergehen(Math.max(0, qualitaetsstufen.at(-1)!.blueten * bewegung.bluetenAbstand - DANACH));
    return { blueten: await seite.locator('.bluete:visible').count(), name: await seite.locator('.stufenname:visible').allInnerTexts() };
  };
  /** Nach `ergebnis`, nur für den Blick auf die Theke: Der Spieler könnte gleich weitermachen. */
  const warteBisVerblueht = () => lassVergehen(bewegung.bluetenStehen + bewegung.bluetenVerblassen + 0.1);

  /**
   * Macht die Hilfe-Hand gerade etwas vor? Dann bewegt sich auf der Arbeitsfläche etwas, ohne dass ein Finger aufliegt.
   * Sonst steht dort alles still. Zwischendurch ist die Hand kurz nicht zu sehen, darum mehrere Blicke.
   */
  const handWinkt = async () => {
    const vorher = await seite.screenshot();
    const nur = ausschnitt([0, 0], ARBEITSFLAECHE.breite, ARBEITSFLAECHE.hoehe);
    for (let blick = 0; blick < 3; blick++) {
      await lassVergehen(0.5);
      if ((await vergleiche(seite, await seite.screenshot(), vorher, { nur })).anteil > 0.005) return true;
    }
    return false;
  };

  /**
   * Ohne Hilfe-Hand, die sonst über dem Fertigen läge: Auf der freien Theke ruht kurz ein Finger, danach bleibt sie eine
   * Weile weg. Ein bloßer Tipp zwischen zwei Bildern vertreibt sie nicht.
   */
  const ohneHand = async () => {
    const frei: Ort = [5, -40];
    await setzeAuf(frei);
    await lassVergehen(0.5);
    const bild = await seite.screenshot();
    await hebeAb(frei);
    return bild;
  };
  /** Schiebt, was bei `von` liegt, nach oben zum Gast auf diesem Hocker. */
  const gib = (platz: number, von: Ort) => ziehe(...gerade(von, gaeste.hocker[platz]!.teller));
  /** Zieht einen Teller vom Stapel vor diesen Hocker. */
  const stelleHin = (platz: number) => lege(gaeste.stapel.ort, gaeste.hocker[platz]!.teller);
  /** Zieht den benutzten Teller von diesem Hocker zurück auf den Stapel. */
  const raeumeAb = (platz: number) => lege(gaeste.hocker[platz]!.teller, gaeste.stapel.ort);
  /** Der Weg des Fingers von `von` in den Müll. Hier zählt der Finger, nicht das Gezogene. */
  const inDenMuell = (von: Ort) => gerade(von, muell.ort);
  /** Tippt auf den Gast, auf seine Brust. */
  const kassiere = (platz: number) => ziehe([gaeste.hocker[platz]!.teller[0], 62]);

  const schalte = (hidden: boolean) =>
    seite.evaluate((wert) => {
      Object.defineProperty(document, 'hidden', { value: wert, configurable: true });
      document.dispatchEvent(new Event('visibilitychange'));
    }, hidden);
  /** Eine Minute in einer anderen App. */
  const verlasseDieApp = async () => {
    await schalte(true);
    await seite.clock.fastForward(60_000);
    await schalte(false);
  };
  /**
   * Setzt bei `von` auf und verlässt bei `bis` die App. Danach geht der alte Finger noch nach `ziel` und hebt dort ab.
   * Ergibt das Bild kurz vor dem Verlassen und das danach.
   */
  const unterbrich = async (von: Ort, bis: Ort, ziel: Ort) => {
    await setzeAuf(von);
    for (const ort of gerade(von, bis).slice(1)) await bewege(ort);
    // Die letzte Bewegung liefert Chrome erst mit einem echten Bild ab. Die gestellte Uhr allein ergibt keines.
    await seite.screenshot();
    await lassVergehen(0.3);
    const vorher = await seite.screenshot();
    await verlasseDieApp();
    await bewege(ziel);
    await hebeAb(ziel);
    await lassVergehen(0.3);
    return { vorher, nachher: await seite.screenshot() };
  };

  if (liegen.length > 0) await beruehre('touchStart', ...liegen);
  await lassVergehen(warten);
  return { seite, fehler, geladen: () => geladen, last, lassVergehen, lege, schneide, halte, ziehe, holen, durchgang, ergebnis, warteBisVerblueht, handWinkt, ohneHand, gib, stelleHin, raeumeAb, inDenMuell, kassiere, verlasseDieApp, unterbrich };
}
