/**
 * Was laut Spielstand auf der Arbeitsfläche liegt (Architektur „Was die Ansicht zeigt"). Nur gelesen und
 * zusammengestellt, gerechnet wird keine Regel. Was vom Lager kommt, steht in `lager`, die Teller der Gäste und was
 * darauf liegt in `tresen`.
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
  zwischenDurchgaengen,
} from '../schema/index.ts';
import { fuellmodell, GANZ_DA, type Herein, IM_MUELL, inhaltId, lager, ueberDemMuell, zutatVon } from './lager.ts';
import { auseinander, geschnittene, rollend, streifen, stueckId, vomBrett } from './maki.ts';
import type { Stueck, Teil } from './stueck.ts';
import { weich, zwischen } from './weg.ts';

export type { Stueck, Teil } from './stueck.ts';

/** So heißt das fertige Sushi, das vor dem Chef liegt. */
export const FERTIGES = 'fertiges';
/** So heißt, was der Spieler von Fertigem in der Hand hat: Aus ihm wird, was danach auf Teller oder Ablage liegt. */
export const AM_FINGER = 'am-finger';
/** Der Reis am Finger, mit dem ausgestrichen wird. */
export const KLUMPEN = 'klumpen';

type Ausstreichen = Extract<Handgriff, { geste: 'ausstreichen' }>;
type Klumpen = Ausstreichen['klumpen'];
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
    return { name, ort, teile: teile.map(({ modell, neben }) => ({ id: modell, modell, versatz: neben! })), flach: true };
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

const klumpen = ({ modell, breite }: Klumpen, ort: Ort): Stueck => ({
  name: KLUMPEN,
  ort,
  teile: [{ id: KLUMPEN, modell, versatz: [0, 0] }],
  breite,
});

/**
 * So sieht diese Zutat aus, wenn sie zwischen zwei Durchgängen gezogen wird: wie am Anfang eines Rezepts, das mit ihr
 * beginnt, sonst wie dort, wo ein Rezept sie braucht. Denn greifen lässt sich jede, sie könnte in den Müll sollen.
 */
function zwischendurch(inhalte: Inhalte, zutat: string, ort: Ort): Stueck | null {
  const erster = inhalte.rezepte.find((eintrag) => eintrag.zutaten[0]!.zutat === zutat)?.handgriffe[0];
  if (erster?.geste === 'kreisen') {
    return { name: erster.wird, ort, teile: [{ id: erster.wird, modell: erster.stufen[0]!.modell, versatz: [0, 0], drehung: 0 }] };
  }
  const ablage = ersteAblage(inhalte, zutat);
  if (ablage) return { ...ablage.stueck, ort };
  for (const rezept of inhalte.rezepte) {
    for (const handgriff of rezept.handgriffe) {
      if (nimmtZutat(handgriff) !== zutat) continue;
      if (handgriff.geste === 'ablegen') return benannt(rezept, [], handgriff.gegenstand, ort);
      if (handgriff.geste === 'ausstreichen') return klumpen(handgriff.klumpen, ort);
    }
  }
  return null;
}

/**
 * Was der Spieler aus dieser Schüssel zieht, an diesem Ort: im Handgriff sein Gegenstand, beim Ausstreichen der
 * Klumpen Reis. Es ist schon dasselbe Teil wie danach.
 */
export function ausSchuessel(stand: Readonly<Spielstand>, inhalte: Inhalte, platz: number, ort: Ort): Stueck | null {
  const zutat = stand.zutatenreihe[platz]?.zutat;
  if (zutat === undefined) return null;
  let stueck: Stueck | null = null;
  if (zwischenDurchgaengen(stand)) {
    stueck = zwischendurch(inhalte, zutat, ort);
  } else if (lage(stand) === 'handgriff') {
    const handgriff = offen(stand, inhalte)?.handgriff;
    if (handgriff && nimmtZutat(handgriff) === zutat) {
      if (handgriff.geste === 'ablegen') stueck = gegenstand(stand, inhalte, ort);
      if (handgriff.geste === 'ausstreichen') stueck = klumpen(handgriff.klumpen, ort);
    }
  }
  return stueck && { ...stueck, teile: stueck.teile.map((teil) => ({ ...teil, aus: inhaltId(platz), wachsend: true })) };
}

/**
 * Welches Teil unter einem Tipp nachgibt: das oberste des angetippten Werkstücks. Das gilt auch nach dem letzten
 * Tipp, mit dem der Stand schon beim nächsten Handgriff oder beim Fertigen ist. null, wenn gerade nicht getippt wird.
 */
export function angetippt(stand: Readonly<Spielstand>, inhalte: Inhalte): string | null {
  const jetzt = offen(stand, inhalte);
  const rezept = jetzt?.rezept ?? inhalte.rezepte.find((eintrag) => eintrag.id === stand.vorDemChef?.rezept);
  if (!rezept) return null;
  const davor = jetzt ? rezept.handgriffe[stand.durchgang!.handgriffe.length - 1] : rezept.handgriffe.at(-1);
  const tippen = jetzt?.handgriff.geste === 'tippen' ? jetzt.handgriff : davor?.geste === 'tippen' ? davor : null;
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
    const stueck = { ...benannt(rezept, handgriffe, modell, [x + dx, y + dy]), von, hinaus: von };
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
      // Streifen haben ihre Fuge, solange sie unberührt daliegen. Am Finger sind sie so, wie ihr Umriss sie zeigt.
      const geschnitten = davor?.geste === 'linie' && streifen(rezept, davor) ? davor : null;
      liegt.push(geschnitten && !amFinger && !zwischenstand ? auseinander(geschnitten, ruht, uebergang) : ruht);
      break;
    }
    case 'ausstreichen': {
      if (zwischenstand?.geste !== 'ausstreichen') break;
      const unten = liegt.at(-1);
      liegt.push({ ...einfach(handgriff.wird, feldMitte(handgriff)), ...(unten && { auf: unten.name }), fest: true });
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

/** Mehrere Stücke am Finger, jedes `breite` breit. Über dem Müll schrumpft der ganze Haufen, damit er hineinpasst. */
function gruppeAmFinger(gezogen: Extract<Gezogen, { ort: Ort; ziel: unknown }>, teile: readonly Teil[], breite: number): Stueck {
  const groesse = ueberDemMuell(gezogen) && teile.length > 1 ? { hoechstens: IM_MUELL } : { jeStueck: breite };
  return { name: AM_FINGER, ort: gezogen.ort, teile: mittig(teile), ...groesse, flach: true, schwebt: true };
}

/** Was von der Ablage am Finger schwebt: die ältesten Stücke dieser Sorte, über dem Müll alles von ihrem Platz. */
function vomBrettchen(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Extract<Gezogen, { was: 'vorrat' }>): Stueck | null {
  const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === gezogen.rezept);
  if (!rezept) return null;
  const { modell, breite, stuecke } = rezept.ergibt;
  const artVon = (id: string) => inhalte.rezepte.find((eintrag) => eintrag.id === id)?.sushi;
  /** Alle Stücke dieser Art auf der Ablage mit ihrer Nummer dort, das älteste zuerst. */
  const derArt = stand.ablage.flatMap((stueck, nummer) => (artVon(stueck.rezept) === rezept.sushi ? [{ ...stueck, nummer }] : []));
  const muell = ueberDemMuell(gezogen);
  const teile = derArt
    .flatMap((stueck, davor) => (muell || stueck.rezept === rezept.id ? [davor] : []))
    .slice(0, gezogen.stuecke)
    .map((davor, i): Teil => {
      // Derselbe Name, unter dem die Ablage das Stück zurücknimmt, und von dort kommt es.
      const id = stuecke > 1 ? `${AM_FINGER}-${derArt.length - 1 - davor}` : AM_FINGER;
      // Mehrere einzelne schweben so angeordnet, wie sie vor dem Chef liegen.
      const versatz: Ort = (stuecke > 1 ? rezept.fertig.orte[i] : undefined) ?? [0, 0];
      return { id, modell, versatz, aus: `ablage-${derArt[davor]!.nummer}`, eigen: true };
    });
  if (teile.length === 0) return null;
  return gruppeAmFinger(gezogen, teile, breite);
}

/** Die Stücke vor dem Chef, wie sie liegen: die ersten `stuecke` an den Orten aus `fertig`. */
function liegend(rezept: Rezept, handgriffe: Fertige, stuecke: number): Stueck {
  const { stueck, orte } = rezept.fertig;
  // Ein einzelnes Werkstück behält Fassung und Versatz, solange es vor dem Chef liegt.
  if (orte.length === 1) return { ...benannt(rezept, handgriffe, stueck, orte[0]!), name: FERTIGES, auf: null };
  // Die Mitte aller Orte bleibt, auch wenn schon Stücke fort sind.
  const mitte = ([0, 1] as const).map((achse) => {
    const werte = orte.map((ort) => ort[achse]);
    return (Math.min(...werte) + Math.max(...werte)) / 2;
  });
  const teile = orte.slice(0, stuecke).map(
    ([x, y], i): Teil => ({ id: stueckId(rezept, i), modell: stueck, versatz: [x - mitte[0]!, y - mitte[1]!] }),
  );
  return { name: FERTIGES, ort: [mitte[0]!, mitte[1]!], teile, flach: true, auf: null };
}

/**
 * Das Fertige vor dem Chef. `gekippt` (0 bis 1) sagt, wie weit sich die Stücke nach dem letzten Schnitt von dort, wo
 * sie geschnitten wurden, an ihre Orte gelegt haben.
 */
function fertiges(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Gezogen | null, gekippt: number): Stueck[] {
  const { vorDemChef } = stand;
  const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === vorDemChef?.rezept);
  if (!vorDemChef || !rezept) return [];
  const sushi = liegend(rezept, vorDemChef.handgriffe, vorDemChef.stuecke);
  const einzelne = rezept.fertig.orte.length > 1;
  /** Wie ein Teil heißt, solange es der Spieler in der Hand hat. */
  const inDerHand = (i: number) => (einzelne ? `${AM_FINGER}-${i}` : AM_FINGER);
  const greifbar = (teile: readonly Teil[]) => teile.map((teil, i) => ({ ...teil, aus: inDerHand(i), eigen: einzelne }));
  if (gezogen?.was !== 'fertiges') {
    const letzter = rezept.handgriffe.at(-1)!;
    if (gekippt < 1 && letzter.geste === 'linie') return [{ ...vomBrett(letzter, sushi, gekippt), auf: null }];
    return [{ ...sushi, teile: greifbar(sushi.teile) }];
  }
  const { modell, breite } = rezept.ergibt;
  if (einzelne) {
    // Es schweben so viele, wie `gezogen` sagt, die letzten zuerst. Klein, die Abstände schrumpfen mit.
    const bleiben = Math.max(0, sushi.teile.length - gezogen.stuecke);
    const teile = sushi.teile.slice(bleiben).map((teil, i) => ({ ...teil, id: inDerHand(bleiben + i), aus: teil.id, eigen: true }));
    const amFinger = gruppeAmFinger(gezogen, teile, breite);
    if (bleiben === 0) return [amFinger];
    return [{ ...sushi, teile: greifbar(sushi.teile.slice(0, bleiben)) }, amFinger];
  }
  // Vom Lack genommen ist es das fertige Modell: gerade, ohne Fassung und Versatz, so klein wie auf der Ablage.
  const teile: Teil[] = [{ id: AM_FINGER, modell, versatz: [0, 0], aus: sushi.teile[0]!.id }];
  return [{ name: AM_FINGER, ort: gezogen.ort, teile, breite, schwebt: true }];
}

/** Über dem Müll hängt der ganze Inhalt der Schüssel am Finger, so wie er in ihr lag. */
function inhaltAmFinger(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Extract<Gezogen, { was: 'zutat' }>): Stueck | null {
  const inhalt = stand.zutatenreihe[gezogen.platz];
  const zutat = inhalt ? zutatVon(inhalte, inhalt.zutat) : undefined;
  if (!zutat) return null;
  const teile: Teil[] = [{ id: inhaltId(gezogen.platz), modell: fuellmodell(zutat, inhalt!.menge), versatz: [0, 0] }];
  return { name: AM_FINGER, ort: gezogen.ort, teile, hoechstens: IM_MUELL, schwebt: true };
}

/** Was die Ansicht in Bildzeit dazutut: wie weit etwas hereingeglitten ist und sich die Stücke gelegt haben. */
export type Bildzeit = Herein & { gekippt: number };
const RUHIG: Bildzeit = { ...GANZ_DA, gekippt: 1 };

/**
 * Alles, was daliegt, in der Reihenfolge, in der eines auf dem anderen liegen kann. Während eines Handgriffs und beim
 * Fertigen steht das, was bearbeitet wird, zuletzt. `vorhanden` sagt, welche Modelle es gibt.
 */
export function aufstellung(
  stand: Readonly<Spielstand>,
  inhalte: Inhalte,
  gezogen: Gezogen | null = null,
  vorhanden: (modell: string) => boolean = () => true,
  bild: Bildzeit = RUHIG,
): Stueck[] {
  const durchgang = werkstuecke(stand, inhalte, gezogen, vorhanden);
  const liegt = [
    ...lager(stand, inhalte, gezogen, bild),
    // Alles Angefangene hängt zusammen am Finger, nur die Unterlagen bleiben liegen.
    ...(gezogen?.was === 'angefangenes'
      ? durchgang.map((stueck) => (stueck.hinaus ? stueck : { ...stueck, haengt: true, fest: false }))
      : durchgang),
    ...fertiges(stand, inhalte, gezogen, bild.gekippt),
  ];
  if (gezogen?.was === 'zutat') {
    if (ueberDemMuell(gezogen)) {
      const inhalt = inhaltAmFinger(stand, inhalte, gezogen);
      if (inhalt) liegt.push(inhalt);
    } else {
      const amFinger = ausSchuessel(stand, inhalte, gezogen.platz, gezogen.ort);
      // Mit dem Klumpen streicht der Spieler: Er sitzt unter dem Finger, statt darüber zu schweben.
      if (amFinger) liegt.push(amFinger.name === KLUMPEN ? amFinger : { ...amFinger, schwebt: true });
    }
  }
  if (gezogen?.was === 'vorrat') {
    const amFinger = vomBrettchen(stand, inhalte, gezogen);
    if (amFinger) liegt.push(amFinger);
  }
  return liegt;
}
