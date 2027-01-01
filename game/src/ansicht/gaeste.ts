/**
 * Die Gäste als Netze: je Hocker genau eines (Architektur „Wer wo steht"). Andere Körperhaltung ist ein anderes
 * Modell, darum wird nur die Geometrie getauscht, so bleibt das Spiegelbild richtig. Alles folgt aus dem Stand,
 * allein das Abwinken kommt von außen, denn es steht in keinem Stand.
 */
import { type BufferGeometry, type Material, MathUtils, Mesh } from 'three';
import { baueModell, inhalte, ladeModell, palette } from '../engine/index.ts';
import { type Balancing, gastlage, type Modell, type Platz, type Szene } from '../schema/index.ts';
import { auftritt, gehen, type Haltung, kommen } from './auftritt.ts';

/** So heißen die anderen Körperhaltungen eines Gasts: sein Modell mit diesem Anhang. */
const SATT = '-satt';
const WINKT = '-winkt';

/** Gangart aus der Stilvorgabe, „Animation". Winkel in Grad, Höhen in Welteinheiten. */
const WIEGEN = 8;
/** Ein Bissen beim Kauen, in Sekunden, und wie tief der Gast dabei nickt und sich duckt. */
const BISSEN = { dauer: 0.75, neigung: 7, stauchung: 0.03 };
/** Freude nach Blüten: einmal sanft nicken, zweimal nicken und wiegen, dreimal hüpfen. */
const FREUDE = { sanft: 7, nicken: 10, wiegen: 5, huepfer: 3, hoehe: 6, streckung: 0.06 };

/** Was zur Haltung dazukommt: Nicken nach vorn, Wiegen zur Seite, ein Hüpfer. */
type Regung = { neigung?: number; wiegen?: number; hub?: number; streckung?: number };

/** 0 bis 1 und zurück, `mal` mal in der Dauer. */
const schwingt = (seit: number, dauer: number, mal = 1): number =>
  seit > 0 && seit < dauer ? Math.sin((Math.PI * mal * seit) / dauer) ** 2 : 0;

/** Einmal hin und her. */
const wiegt = (seit: number, dauer: number): number =>
  seit > 0 && seit < dauer ? WIEGEN * Math.sin((2 * Math.PI * seit) / dauer) : 0;

function kaut(seit: number): Regung {
  const anteil = Math.sin((Math.PI * seit) / BISSEN.dauer) ** 2;
  return { neigung: BISSEN.neigung * anteil, streckung: 1 - BISSEN.stauchung * anteil };
}

/** Bei 1 Blüte lächelt er, bei 2 nickt er und strahlt, bei 3 hüpft er (Design 2.7). */
function freutSich(blueten: number, seit: number, dauer: number): Regung {
  if (blueten <= 1) return { neigung: FREUDE.sanft * schwingt(seit, dauer) };
  if (blueten === 2) {
    const richtung = seit < dauer / 2 ? 1 : -1;
    return { neigung: FREUDE.nicken * schwingt(seit, dauer, 2), wiegen: richtung * FREUDE.wiegen * schwingt(seit, dauer, 2) };
  }
  if (seit <= 0 || seit >= dauer) return {};
  const hoch = Math.abs(Math.sin((Math.PI * FREUDE.huepfer * seit) / dauer));
  return { hub: FREUDE.hoehe * hoch, streckung: 1 - FREUDE.streckung + 2 * FREUDE.streckung * hoch };
}

/** Wie ein Gast in diesem Moment zu sehen ist: welches Modell, wo, und was er dabei tut. */
type Bild = { modell: string; haltung: Haltung; regung?: Regung };

/** Was `erzeugeArbeitsplatz` von den Gästen braucht. Die Bühne aus `stelleSzeneAuf` bringt es mit. */
export type Gaestebuehne = {
  /**
   * Stellt die Gäste so hin, wie die Plätze des Spielstands es sagen. `winktAb` nennt je Platz, vor wie vielen
   * Sekunden der Gast angefangen hat abzuwinken.
   */
  zeigeGaeste(plaetze: readonly Platz[], winktAb?: ReadonlyMap<number, number>): void;
  /**
   * Der Gast `gast` so, wie er auf dem Hocker `platz` sitzt, nur zum Messen. null, wenn es den Hocker nicht gibt.
   * Bis zum nächsten Aufruf gültig.
   */
  sitzprobe(platz: number, gast: string): Mesh | null;
};

/**
 * Baut je Hocker das Netz seines Gasts und alle Haltungen aller Arten. `zeige` stellt alle in die Haltung des
 * Auftritts beim Start (Bild-Befehl), ohne Zeitangabe sitzen sie. `zeigeGaeste` folgt dem Spielstand.
 */
export function stelleGaesteAuf(
  szene: Szene,
  gaeste: Balancing['gaeste'],
  material: Material,
  holeModell: (id: string) => Modell = ladeModell,
) {
  const geometrien = new Map<string, BufferGeometry | null>();
  /** null, wenn es das Modell nicht gibt. */
  function geometrie(modell: string): BufferGeometry | null {
    let gebaut = geometrien.get(modell);
    if (gebaut === undefined) {
      try {
        gebaut = baueModell(holeModell(modell), palette, material).geometry;
      } catch (fehler) {
        console.warn(`Gast "${modell}" fehlt: ${(fehler as Error).message}`);
        gebaut = null;
      }
      geometrien.set(modell, gebaut);
    }
    return gebaut;
  }

  const art = (nummer: number): string => gaeste.arten[nummer % gaeste.arten.length]!;
  /** Baut das Netz für den Hocker `nummer` einmal, danach wird nur noch getauscht. */
  const netze: Mesh[] = auftritt(szene, gaeste).map((_, nummer) => baueModell(holeModell(art(nummer)), palette, material));
  netze.forEach((netz, nummer) => geometrien.set(art(nummer), netz.geometry));
  for (const name of gaeste.arten) for (const anhang of ['', SATT, WINKT]) geometrie(name + anhang);
  const probe = netze[0]?.clone() ?? null;

  /** Das Modell, wenn es es gibt, sonst der Gast ohne Anhang, und ohne den die Art des Hockers. */
  function zieheAn(netz: Mesh, nummer: number, gast: string, anhang: string): void {
    const name = [gast + anhang, gast, art(nummer)].find((modell) => geometrie(modell))!;
    netz.geometry = geometrie(name)!;
    netz.name = name;
  }

  function stelle(netz: Mesh, { sichtbar, ort, drehung, streckung }: Haltung, regung: Regung = {}): void {
    const { neigung = 0, wiegen = 0, hub = 0 } = regung;
    netz.visible = sichtbar;
    netz.position.set(ort[0], ort[1] + hub, ort[2]);
    netz.rotation.set(MathUtils.degToRad(neigung), MathUtils.degToRad(drehung), MathUtils.degToRad(wiegen));
    // Das Netz selbst strecken, keine Gruppe darum: Sonst verzieht sich das Spiegelbild.
    const hoch = streckung * (regung.streckung ?? 1);
    const quer = 1 - (hoch - 1) / 2;
    netz.scale.set(quer, hoch, quer);
  }

  const zeige = (sekunden?: number): void => {
    auftritt(szene, gaeste, sekunden).forEach((haltung, nummer) => {
      zieheAn(netze[nummer]!, nummer, art(nummer), '');
      stelle(netze[nummer]!, haltung);
    });
  };

  /** null: Der Hocker ist leer. */
  function bild(platz: Platz, nummer: number, winktAb: number | undefined): Bild | null {
    if (platz.zustand === 'leer') return null;
    const { gast } = platz;
    const wo = szene.plaetze[nummer]!;
    const eingang = szene.eingang;
    const sitzt: Haltung = { sichtbar: true, ort: wo.ort, drehung: wo.drehung, streckung: 1 };
    if (platz.zustand === 'kommt') {
      return { modell: gast, haltung: eingang ? kommen(eingang, wo, gaeste, platz.seit) : sitzt };
    }
    if (platz.zustand === 'geht') {
      const { seit, aufstehenNach } = platz;
      if (seit >= aufstehenNach) {
        return { modell: gast, haltung: eingang ? gehen(eingang, wo, gaeste, seit - aufstehenNach) : { ...sitzt, sichtbar: false } };
      }
      if (seit >= gaeste.winken) return { modell: gast, haltung: sitzt };
      return { modell: gast + WINKT, haltung: sitzt, regung: { wiegen: wiegt(seit, gaeste.winken) } };
    }
    if (winktAb !== undefined) {
      return { modell: gast + WINKT, haltung: sitzt, regung: { wiegen: wiegt(winktAb, inhalte.balancing.bewegung.abwinken) } };
    }
    if (platz.zustand === 'zahlt') return { modell: gast, haltung: sitzt };
    switch (gastlage(platz)) {
      case 'isst':
        return { modell: gast, haltung: sitzt, regung: kaut(platz.isst!.seit) };
      case 'freut': {
        const pause = platz.pause as Extract<NonNullable<typeof platz.pause>, { art: 'freut' }>;
        return { modell: gast, haltung: sitzt, regung: freutSich(pause.blueten, pause.seit, gaeste.freuen) };
      }
      case 'blockiert':
        return { modell: gast + SATT, haltung: sitzt };
      default:
        return { modell: gast, haltung: sitzt };
    }
  }

  const zeigeGaeste = (plaetze: readonly Platz[], winktAb: ReadonlyMap<number, number> = new Map()): void => {
    netze.forEach((netz, nummer) => {
      const platz = plaetze[nummer];
      const zu = platz ? bild(platz, nummer, winktAb.get(nummer)) : null;
      netz.visible = zu !== null;
      if (!zu) return;
      const anhang = [SATT, WINKT].find((ende) => zu.modell.endsWith(ende)) ?? '';
      zieheAn(netz, nummer, zu.modell.slice(0, zu.modell.length - anhang.length), anhang);
      stelle(netz, zu.haltung, zu.regung);
    });
  };

  const sitzprobe = (nummer: number, gast: string): Mesh | null => {
    const wo = nummer < netze.length ? szene.plaetze[nummer] : undefined;
    if (!wo || !probe) return null;
    zieheAn(probe, nummer, gast, '');
    stelle(probe, { sichtbar: true, ort: wo.ort, drehung: wo.drehung, streckung: 1 });
    probe.updateMatrixWorld(true);
    return probe;
  };

  zeige();
  return { netze, zeige, zeigeGaeste, sitzprobe };
}
