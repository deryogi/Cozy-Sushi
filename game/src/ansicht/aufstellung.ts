/**
 * Was laut Spielstand auf der Arbeitsfläche liegt (Architektur „Was die Ansicht zeigt"). Nur gelesen und
 * zusammengestellt, gerechnet wird keine Regel. Was vom Lager kommt, steht in `lager`.
 */
import {
  type Gezogen,
  type Handgriff,
  type Inhalte,
  lage,
  nimmtZutat,
  type Ort,
  type Rezept,
  rezeptDesDurchgangs,
  type Spielstand,
} from '../schema/index.ts';
import { inhaltId, lager } from './lager.ts';
import { auseinander, geschnittene, rollend, streifen, teilId, vomBrett } from './maki.ts';
import type { Stueck, Teil } from './stueck.ts';
import { unterDemRand, weich, zwischen } from './weg.ts';

export type { Stueck, Teil } from './stueck.ts';

/** So heißt das fertige Sushi, das der Spieler in der Hand hat: Aus ihm wird, was danach auf Teller oder Ablage liegt. */
export const AM_FINGER = 'am-finger';
/** Der Reishaufen, am Finger und danach auf dem Feld. */
export const HAUFEN = 'haufen';
/** So viel kleiner ist der Haufen, wenn fast alles verteilt ist. */
const HAUFEN_SCHWINDET = 0.7;

type Ausstreichen = Extract<Handgriff, { geste: 'ausstreichen' }>;
type Ablegen = Extract<Handgriff, { geste: 'ablegen' }>;
type Fertige = NonNullable<Spielstand['durchgang']>['handgriffe'];

const einfach = (name: string, ort: Ort, modell = name): Stueck => ({
  name,
  ort,
  teile: [{ id: name, modell, versatz: [0, 0] }],
});

/** Ein Name aus dem Rezept: mit Teilen, wenn er unter `werkstuecke` steht, sonst ein Modell. */
function benannt(rezept: Rezept, fertige: Fertige, name: string, ort: Ort): Stueck {
  const teile = rezept.werkstuecke[name];
  if (!teile) return einfach(name, ort);
  if (teile[0]!.neben) {
    const einzelne = teile.map(({ modell, neben }, i) => ({ id: teilId(rezept, modell, i), modell, versatz: neben! }));
    return { name, ort, teile: einzelne, flach: true };
  }
  const handgriff = (id: string) => fertige[rezept.handgriffe.findIndex((eintrag) => eintrag.id === id)];
  return {
    name,
    ort,
    teile: teile.map(({ modell, fassungNach, versatzNach }) => ({
      id: modell,
      modell: fassungNach ? `${modell}-${handgriff(fassungNach)?.note ?? 'sauber'}` : modell,
      versatz: (versatzNach ? handgriff(versatzNach)?.versatz : undefined) ?? [0, 0],
    })),
  };
}

/** Der offene Handgriff, auch schon im Übergang zu ihm, und sein Rezept. null ohne Durchgang oder ohne passendes Rezept. */
export function offen(stand: Readonly<Spielstand>, inhalte: Inhalte): { rezept: Rezept; handgriff: Handgriff } | null {
  const { durchgang } = stand;
  if (!durchgang) return null;
  const rezept = rezeptDesDurchgangs(durchgang, inhalte.rezepte);
  const handgriff = rezept?.handgriffe[durchgang.handgriffe.length];
  return handgriff ? { rezept, handgriff } : null;
}

/** Die Mitte des Felds, das der Handgriff ausstreichen lässt. */
export const feldMitte = ({ feldVon, feldBis }: Ausstreichen): Ort => zwischen(feldVon, feldBis, 0.5);

/** Womit diese Zutat ein Sushi beginnt, wenn schon das Hinlegen ein Handgriff ist: das Rezept und sein Werkstück am Ziel. */
export function ersteAblage(inhalte: Inhalte, zutat: string): { ziel: Ort; stueck: Stueck } | null {
  const rezept = inhalte.rezepte.find((eintrag) => eintrag.zutaten[0]!.zutat === zutat);
  const erster = rezept?.handgriffe[0];
  if (erster?.geste !== 'ablegen') return null;
  return { ziel: erster.ziel, stueck: benannt(rezept!, [], erster.gegenstand, erster.ziel) };
}

/** Das Werkstück, das der offene Handgriff ablegen lässt, an diesem Ort. */
export function gegenstand(stand: Readonly<Spielstand>, inhalte: Inhalte, ort: Ort): Stueck | null {
  const jetzt = offen(stand, inhalte);
  if (jetzt?.handgriff.geste !== 'ablegen') return null;
  return benannt(jetzt.rezept, stand.durchgang!.handgriffe, jetzt.handgriff.gegenstand, ort);
}

/**
 * Was der Spieler aus dieser Schüssel zieht, an diesem Ort: ohne Durchgang die erste Zutat, so wie sie im ersten
 * Handgriff ihres Rezepts aussieht, sonst der Gegenstand des Handgriffs. Es ist schon dasselbe Teil wie danach.
 */
export function ausSchuessel(stand: Readonly<Spielstand>, inhalte: Inhalte, platz: number, ort: Ort): Stueck | null {
  const zutat = stand.zutatenreihe[platz]?.zutat;
  if (zutat === undefined) return null;
  let stueck: Stueck | null = null;
  if (lage(stand) === 'frei') {
    const rezept = inhalte.rezepte.find((eintrag) => eintrag.zutaten[0]!.zutat === zutat);
    const erster = rezept?.handgriffe[0];
    if (erster?.geste === 'kreisen') {
      const teile: Teil[] = [{ id: erster.wird, modell: erster.stufen[0]!.modell, versatz: [0, 0], drehung: 0 }];
      stueck = { name: erster.wird, ort, teile };
    } else {
      const ablage = ersteAblage(inhalte, zutat);
      stueck = ablage && { ...ablage.stueck, ort };
    }
  } else if (lage(stand) === 'handgriff') {
    const handgriff = offen(stand, inhalte)?.handgriff;
    if (handgriff && nimmtZutat(handgriff) === zutat) {
      if (handgriff.geste === 'ablegen') stueck = gegenstand(stand, inhalte, ort);
      if (handgriff.geste === 'ausstreichen' && !stand.durchgang!.zwischenstand) stueck = einfach(HAUFEN, ort, handgriff.haufen);
    }
  }
  return stueck && { ...stueck, teile: stueck.teile.map((teil) => ({ ...teil, aus: inhaltId(platz), wachsend: true })) };
}

/**
 * Welches Teil unter einem Tipp nachgibt: das oberste des angetippten Werkstücks. Das gilt auch nach dem letzten
 * Tipp, mit dem der Stand schon beim nächsten Handgriff ist. null, wenn gerade nicht getippt wird.
 */
export function angetippt(stand: Readonly<Spielstand>, inhalte: Inhalte): string | null {
  const jetzt = offen(stand, inhalte);
  if (!jetzt) return null;
  const { rezept, handgriff } = jetzt;
  const davor = rezept.handgriffe[stand.durchgang!.handgriffe.length - 1];
  const tippen = handgriff.geste === 'tippen' ? handgriff : davor?.geste === 'tippen' ? davor : null;
  if (!tippen) return null;
  const name = tippen.aufbau[0]!.modell;
  return rezept.werkstuecke[name]?.at(-1)!.modell ?? name;
}

/** Was vom Durchgang daliegt. */
function werkstuecke(
  stand: Readonly<Spielstand>,
  inhalte: Inhalte,
  gezogen: Gezogen | null,
  vorhanden: (modell: string) => boolean,
): Stueck[] {
  const jetzt = offen(stand, inhalte);
  if (!jetzt) return [];
  const { rezept, handgriff } = jetzt;
  const { handgriffe, zwischenstand } = stand.durchgang!;
  const davor = rezept.handgriffe[handgriffe.length - 1];
  const wo = lage(stand);
  /** So weit ist der Übergang zu diesem Handgriff, 0 bis 1. */
  const uebergang = wo === 'uebergang' ? stand.ablauf!.seit / inhalte.balancing.ablauf.uebergang : 1;

  let liegt: Stueck[] = handgriff.aufbau.map(({ modell, ort: [x, y], von }, nummer) => {
    // Beim Rollen liegt die Füllung noch da, wo der Spieler sie hingelegt hat. Erst die Rolle macht sie gerade.
    const gelegt = handgriff.geste === 'rollen' && davor?.geste === 'ablegen' && davor.gegenstand === modell;
    const [dx, dy] = gelegt ? handgriffe.at(-1)!.versatz : [0, 0];
    const stueck = { ...benannt(rezept, handgriffe, modell, [x + dx, y + dy]), von };
    return nummer === 0 ? { ...stueck, auf: null } : stueck;
  });
  // Was nicht mehr gebraucht wird und ein `von` hat, geht dorthin zurück, in der ersten Hälfte: So ist es fort,
  // bevor das Neue da ist.
  const geht = (wo === 'uebergang' ? (davor?.aufbau ?? []) : []).flatMap(({ modell, ort, von }): Stueck[] => {
    if (!von || handgriff.aufbau.some((eintrag) => eintrag.modell === modell)) return [];
    const stueck: Stueck = { ...einfach(modell, zwischen(ort, von, weich(2 * uebergang))), auf: null, fest: true };
    // Die Matte bleibt so weit aufgerollt, wie sie am Ende war.
    return [davor!.geste === 'rollen' ? { ...stueck, ab: davor!.kante[1] + davor!.weg } : stueck];
  });

  switch (handgriff.geste) {
    case 'kreisen': {
      const kreis = zwischenstand?.geste === 'kreisen' ? zwischenstand : { winkel: 0, drehung: 0 };
      // Die letzte erreichte Stufe, deren Modell es gibt. Fehlt eine spätere, bleibt die vorige stehen.
      const stufe = handgriff.stufen.findLast(({ ab, modell }) => ab <= kreis.winkel && vorhanden(modell)) ?? handgriff.stufen[0]!;
      // Das Gekreiste heißt schon wie danach (`wird`): So ist es im nächsten Handgriff als dasselbe Teil zu erkennen.
      const reis: Teil = { id: handgriff.wird, modell: stufe.modell, versatz: [0, 0], drehung: kreis.drehung };
      liegt.push({ name: handgriff.wird, ort: handgriff.mitte, teile: [reis], von: handgriff.von });
      break;
    }
    case 'ablegen': {
      // Was aus einer Schüssel kommt, liegt nirgends: Es ist nur am Finger zu sehen.
      if ('zutat' in handgriff.start) break;
      const amFinger = gezogen?.was === 'gegenstand' && wo === 'handgriff' ? gezogen.ort : null;
      const liegenGeblieben = zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start;
      const stueck = benannt(rezept, handgriffe, handgriff.gegenstand, amFinger ?? liegenGeblieben);
      const ruht: Stueck = { ...stueck, von: undefined, ...(amFinger && { schwebt: true }) };
      // Nach einem Schnitt kommt das Abzulegende von dort, wo geschnitten wurde.
      if (davor?.geste !== 'linie') liegt.push(ruht);
      // Streifen haben ihre Fuge, solange sie unberührt daliegen. Am Finger sind sie so, wie ihr Umriss sie zeigt.
      else if (streifen(rezept, davor)) liegt.push(amFinger || zwischenstand ? ruht : auseinander(davor, ruht, uebergang));
      else liegt.push(wo === 'uebergang' ? vomBrett(davor, ruht, uebergang) : ruht);
      break;
    }
    case 'ausstreichen': {
      if (zwischenstand?.geste !== 'ausstreichen') break;
      const ort = feldMitte(handgriff);
      const unten = liegt.at(-1);
      const auf = unten && { auf: unten.name };
      const verteilt = Math.min(1, zwischenstand.bedeckt.length / handgriff.noetig);
      const rest = 1 - HAUFEN_SCHWINDET * verteilt;
      const haufen: Teil = { id: HAUFEN, modell: handgriff.haufen, versatz: [0, 0], masse: [rest, rest, rest] };
      liegt.push({ ...einfach(handgriff.wird, ort), ...auf, fest: true }, { name: HAUFEN, ort, teile: [haufen], ...auf });
      break;
    }
    case 'rollen':
      liegt = rollend(rezept, handgriff, liegt, zwischenstand?.geste === 'rollen' ? zwischenstand.weg : 0);
      break;
    case 'linie': {
      const fertig = zwischenstand?.geste === 'linie' ? zwischenstand.abstaende.length : 0;
      const umlegen = wo === 'umlegen' ? stand.ablauf!.seit / inhalte.balancing.ablauf.umlegen : null;
      // Im Übergang kommt die Rolle von dort, wo sie zu sehen war, danach folgen die Teile allein dem Stand.
      liegt.push({ ...geschnittene(rezept, handgriff, fertig, umlegen), fest: wo !== 'uebergang' });
      break;
    }
  }
  return [...geht, ...liegt];
}

/** Dieselben Teile, mit ihrer Mitte im Ursprung. */
function mittig(teile: readonly Teil[]): Teil[] {
  const mitte = ([0, 1] as const).map((achse) => {
    const werte = teile.map(({ versatz }) => versatz[achse]);
    return (Math.min(...werte) + Math.max(...werte)) / 2;
  });
  return teile.map((teil) => ({ ...teil, versatz: [teil.versatz[0] - mitte[0]!, teil.versatz[1] - mitte[1]!] }));
}

/** Was von der Ablage am Finger schwebt: die ältesten Stücke dieser Sorte, angeordnet wie auf dem Teller. */
function vomBrettchen(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Extract<Gezogen, { was: 'vorrat' }>): Stueck | null {
  const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === gezogen.rezept);
  if (!rezept) return null;
  const { modell, breite, stuecke } = rezept.ergibt;
  const artVon = (id: string) => inhalte.rezepte.find((eintrag) => eintrag.id === id)?.sushi;
  /** Alle Stücke dieser Art auf der Ablage mit ihrer Nummer dort, das älteste zuerst. */
  const derArt = stand.ablage.flatMap((stueck, nummer) => (artVon(stueck.rezept) === rezept.sushi ? [{ ...stueck, nummer }] : []));
  // Wie auf dem Teller, wenn dort mehrere einzelne liegen.
  const anrichten = rezept.handgriffe.at(-1) as Ablegen;
  const lagen = rezept.werkstuecke[anrichten.gegenstand];
  const teile = derArt
    .flatMap((stueck, davor) => (stueck.rezept === rezept.id ? [davor] : []))
    .slice(0, gezogen.stuecke)
    .map((davor, i): Teil => {
      // Derselbe Name, unter dem die Ablage das Stück zurücknimmt, und von dort kommt es.
      const id = stuecke > 1 ? `${AM_FINGER}-${derArt.length - 1 - davor}` : AM_FINGER;
      return { id, modell, versatz: lagen?.[i]?.neben ?? [0, 0], aus: `ablage-${derArt[davor]!.nummer}`, eigen: true };
    });
  if (teile.length === 0) return null;
  return { name: AM_FINGER, ort: gezogen.ort, teile: mittig(teile), jeStueck: breite, flach: true, schwebt: true };
}

/** Fertiges auf dem Teller. Beide bleiben, wo angerichtet wurde. */
function fertiges(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Gezogen | null): Stueck[] {
  const { teller, ablauf } = inhalte.balancing;
  const wo = lage(stand);
  if (wo === 'tellerHinaus') {
    const draussen: Ort = [teller.ort[0], unterDemRand(teller.durchmesser)];
    const ort = zwischen(teller.ort, draussen, weich(stand.ablauf!.seit / ablauf.tellerHinaus));
    return [{ ...einfach(teller.modell, ort), fest: true }];
  }
  const { vorDemChef } = stand;
  const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === vorDemChef?.rezept);
  if (!vorDemChef || !rezept) return [];
  // Das Schema verlangt: Der letzte Handgriff ist immer `ablegen`.
  const anrichten = rezept.handgriffe.at(-1) as Ablegen;
  const [x, y] = anrichten.ziel;
  const [vx, vy] = vorDemChef.handgriffe.at(-1)!.versatz;
  const darunter = einfach(teller.modell, teller.ort);
  const ganz = benannt(rezept, vorDemChef.handgriffe, anrichten.gegenstand, [x + vx, y + vy]);
  // Mehrere einzelne Stücke: So viele, wie noch daliegen, die ersten zuerst.
  const einzelne = rezept.ergibt.stuecke > 1;
  const sushi = einzelne ? { ...ganz, teile: ganz.teile.slice(0, vorDemChef.stuecke) } : ganz;
  if (wo !== 'bereit') return [darunter, sushi];
  /** Wie ein Teil heißt, solange es der Spieler in der Hand hat. */
  const inDerHand = (i: number) => (einzelne ? `${AM_FINGER}-${i}` : AM_FINGER);
  if (gezogen?.was !== 'fertiges') {
    return [darunter, { ...sushi, teile: sushi.teile.map((teil, i) => ({ ...teil, aus: inDerHand(i), eigen: einzelne })) }];
  }
  const { modell, breite } = rezept.ergibt;
  if (einzelne) {
    // Es schweben so viele, wie `gezogen` sagt, die letzten zuerst. Klein, die Abstände schrumpfen mit.
    const bleiben = Math.max(0, sushi.teile.length - gezogen.stuecke);
    const teile = sushi.teile.slice(bleiben).map((teil, i) => ({ ...teil, id: inDerHand(bleiben + i), aus: teil.id, eigen: true }));
    const amFinger: Stueck = { name: AM_FINGER, ort: gezogen.ort, teile, jeStueck: breite, flach: true, schwebt: true };
    if (bleiben === 0) return [darunter, amFinger];
    const rest = sushi.teile.slice(0, bleiben).map((teil, i) => ({ ...teil, aus: inDerHand(i), eigen: true }));
    return [darunter, { ...sushi, teile: rest }, { ...amFinger, teile: mittig(teile) }];
  }
  // Vom Teller genommen ist es das fertige Modell: gerade, ohne Fassung und Versatz, so klein wie auf der Ablage.
  const teile: Teil[] = [{ id: AM_FINGER, modell, versatz: [0, 0], aus: sushi.teile[0]!.id }];
  return [darunter, { name: AM_FINGER, ort: gezogen.ort, teile, breite, schwebt: true }];
}

/**
 * Alles, was daliegt, in der Reihenfolge, in der eines auf dem anderen liegen kann. Während eines Handgriffs und am
 * Teller steht das, was bearbeitet wird, zuletzt. `vorhanden` sagt, welche Modelle es gibt.
 */
export function aufstellung(
  stand: Readonly<Spielstand>,
  inhalte: Inhalte,
  gezogen: Gezogen | null = null,
  vorhanden: (modell: string) => boolean = () => true,
): Stueck[] {
  const liegt = [
    ...lager(stand, inhalte, gezogen),
    ...werkstuecke(stand, inhalte, gezogen, vorhanden),
    ...fertiges(stand, inhalte, gezogen),
  ];
  if (gezogen?.was === 'zutat') {
    const amFinger = ausSchuessel(stand, inhalte, gezogen.platz, gezogen.ort);
    if (amFinger) liegt.push({ ...amFinger, schwebt: true });
  }
  if (gezogen?.was === 'vorrat') {
    const amFinger = vomBrettchen(stand, inhalte, gezogen);
    if (amFinger) liegt.push(amFinger);
  }
  return liegt;
}
