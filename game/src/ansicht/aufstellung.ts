/**
 * Was laut Spielstand auf der Arbeitsfläche liegt (Architektur „Was die Ansicht zeigt"). Nur gelesen und
 * zusammengestellt, gerechnet wird keine Regel. Was vom Lager kommt, steht in `lager`.
 */
import { type Gezogen, type Inhalte, lage, type Ort, type Rezept, rezeptDesDurchgangs, type Spielstand } from '../schema/index.ts';
import { inhaltId, lager } from './lager.ts';
import type { Stueck, Teil } from './stueck.ts';
import { unterDemRand, weich, zwischen } from './weg.ts';

export type { Stueck, Teil } from './stueck.ts';

/** So heißt das fertige Sushi, das der Spieler in der Hand hat: Aus ihm wird, was danach auf Teller oder Ablage liegt. */
export const AM_FINGER = 'am-finger';

type Handgriff = Rezept['handgriffe'][number];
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
    } else if (erster?.geste === 'ablegen') {
      stueck = benannt(rezept!, [], erster.gegenstand, ort);
    }
  } else if (lage(stand) === 'handgriff') {
    const handgriff = offen(stand, inhalte)?.handgriff;
    if (handgriff?.geste === 'ablegen' && 'zutat' in handgriff.start && handgriff.start.zutat === zutat) {
      stueck = gegenstand(stand, inhalte, ort);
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
  const liegt = handgriff.aufbau.map(({ modell, ort, von }) => ({ ...benannt(rezept, handgriffe, modell, ort), von }));
  if (handgriff.geste === 'kreisen') {
    const kreis = zwischenstand?.geste === 'kreisen' ? zwischenstand : { winkel: 0, drehung: 0 };
    // Die letzte erreichte Stufe, deren Modell es gibt. Fehlt eine spätere, bleibt die vorige stehen.
    const stufe = handgriff.stufen.findLast(({ ab, modell }) => ab <= kreis.winkel && vorhanden(modell)) ?? handgriff.stufen[0]!;
    // Das Gekreiste heißt schon wie danach (`wird`): So ist es im nächsten Handgriff als dasselbe Teil zu erkennen.
    const reis: Teil = { id: handgriff.wird, modell: stufe.modell, versatz: [0, 0], drehung: kreis.drehung };
    liegt.push({ name: handgriff.wird, ort: handgriff.mitte, teile: [reis], von: handgriff.von });
  }
  // Was aus einer Schüssel kommt, liegt nirgends: Es ist nur am Finger zu sehen.
  if (handgriff.geste === 'ablegen' && !('zutat' in handgriff.start)) {
    const amFinger = gezogen?.was === 'gegenstand' && lage(stand) === 'handgriff' ? gezogen.ort : null;
    const liegenGeblieben = zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start;
    const stueck = benannt(rezept, handgriffe, handgriff.gegenstand, amFinger ?? liegenGeblieben);
    liegt.push({ ...stueck, von: undefined, ...(amFinger && { schwebt: true }) });
  }
  return liegt;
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
  const sushi = benannt(rezept, vorDemChef.handgriffe, anrichten.gegenstand, [x + vx, y + vy]);
  if (wo !== 'bereit') return [darunter, sushi];
  if (gezogen?.was !== 'fertiges') {
    return [darunter, { ...sushi, teile: sushi.teile.map((teil) => ({ ...teil, aus: AM_FINGER })) }];
  }
  // Vom Teller genommen ist es das fertige Modell: gerade, ohne Fassung und Versatz, so klein wie auf der Ablage.
  const { modell, breite } = rezept.ergibt;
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
  return liegt;
}
