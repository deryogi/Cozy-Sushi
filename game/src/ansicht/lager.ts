/**
 * Was vom Lager auf der Theke liegt (Design 2.9 und 5): die Schüsseln links, rechts die Lagertür, das offene Regal
 * und die geholte Zutat auf ihrer Unterlage. Alles folgt aus Stand, `gezogen` und `ablauf`. Nur wie weit etwas nach einem
 * Sushi oder dem Müll wieder hereingeglitten ist, läuft in Bildzeit und kommt von außen (`herein`).
 */
import { type Gezogen, type Inhalte, lage, type Ort, rezeptDesDurchgangs, type Spielstand, type Zutat } from '../schema/index.ts';
import type { Stueck, Teil } from './stueck.ts';
import { hinterDemRand, weich, zwischen } from './weg.ts';

/** Wie die Dinge in der Aufstellung heißen, wo andere Teile der Ansicht sie suchen. */
export const platzName = (platz: number): string => `platz-${platz}`;
export const inhaltId = (platz: number): string => `inhalt-${platz}`;
const regalId = (zutat: string): string => `regal-${zutat}`;
export const REGAL = 'regal';
export const TUER = 'tuer';
export const GEHOLTES = 'geholtes';
const UNTERLAGE = 'unterlage';

/** So groß, als längste Seite in %B, ist eine Zutat, die in ihre Schüssel gleitet. */
export const IN_DER_SCHUESSEL = 12;
/** So groß ist, was über dem Müll am Finger hängt: Es passt hinein. */
export const IM_MUELL = 14;

/** Wie weit Ablage und Lagertür (`rechts`) und die Zutatenreihe (`reihe`) in Bildzeit hereingeglitten sind, 0 bis 1. */
export type Herein = { rechts: number; reihe: number };
export const GANZ_DA: Herein = { rechts: 1, reihe: 1 };

/** Der Finger ist über dem Müll: Was von derselben Stelle kommt, hängt mit daran. */
export const ueberDemMuell = (gezogen: Gezogen | null): boolean =>
  gezogen !== null && 'ziel' in gezogen && gezogen.ziel?.art === 'muell';
/** So weit kippt eine abgeschnittene Scheibe auf dem Weg zu den anderen, in Grad, und so hoch hebt sie dabei ab. */
const KIPPEN = 55;
const HUB = 4;

export const zutatVon = ({ zutaten }: Inhalte, id: string): Zutat | undefined => zutaten.zutaten.find((zutat) => zutat.id === id);

/** Das Aussehen einer Schüssel mit so viel darin: die letzte Stufe, die erreicht ist. */
export const fuellmodell = ({ fuellstaende }: Zutat, menge: number): string =>
  fuellstaende.findLast(({ ab }) => ab <= menge)!.modell;

const einzeln = (id: string, modell: string): Teil[] => [{ id, modell, versatz: [0, 0] }];

/**
 * So weit sind Ablage und Lagertür an ihrem Platz: 1 ganz da, darunter auf dem Weg herein oder hinaus. null, solange
 * sie nicht zu sehen sind.
 */
export function rechtsDa(stand: Readonly<Spielstand>, { rezepte, balancing }: Inhalte): number | null {
  const { ablauf } = balancing;
  const seit = stand.ablauf?.seit ?? 0;
  switch (lage(stand)) {
    case 'frei':
    case 'bereit':
      return 1;
    case 'uebergang': {
      // Nur beim ersten Übergang gleiten sie hinaus, danach sind sie weg. Wer mit dem Ablegen der ersten Zutat
      // beginnt, hat dann schon einen Handgriff fertig.
      const erster = rezeptDesDurchgangs(stand.durchgang!, rezepte)?.handgriffe[0];
      return stand.durchgang!.handgriffe.length > (erster?.geste === 'ablegen' ? 1 : 0) ? null : 1 - weich(seit / ablauf.uebergang);
    }
    case 'regalAuf':
      return 1 - weich(seit / ablauf.regalAuf);
    case 'regalZu':
      return stand.geholt ? null : weich(seit / ablauf.regalZu);
    case 'eingeraeumt':
      return weich(seit / ablauf.eingeraeumt);
    default:
      return null;
  }
}

/**
 * So weit ist die Zutatenreihe an ihrem Platz, wie `rechtsDa`. Sie ist fast immer ganz da, nur Handgriffe mit
 * `reiheWeg` brauchen den ganzen Platz.
 */
export function reiheDa(stand: Readonly<Spielstand>, { rezepte, balancing }: Inhalte): number | null {
  const { durchgang } = stand;
  if (!durchgang) return 1;
  const { handgriffe } = rezeptDesDurchgangs(durchgang, rezepte) ?? { handgriffe: [] };
  const nummer = durchgang.handgriffe.length;
  if (!handgriffe[nummer]?.reiheWeg) return 1;
  const gleitet = lage(stand) === 'uebergang' && !handgriffe[nummer - 1]?.reiheWeg;
  return gleitet ? 1 - weich(stand.ablauf!.seit / balancing.ablauf.uebergang) : null;
}

/** Wo etwas steht, das von rechts kommt und dorthin verschwindet. `da` wie bei `rechtsDa`. */
export const vonRechts = (ort: Ort, breite: number, da: number): Ort => zwischen([hinterDemRand(1, breite), ort[1]], ort, da);

/** Die Schüsseln mit ihrem Inhalt und der Platz für Nori. Wenn sie gehen, dann nach links. */
function schuesseln(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Gezogen | null, herein: number): Stueck[] {
  const steht = reiheDa(stand, inhalte);
  if (steht === null) return [];
  const da = Math.min(steht, herein);
  /** Über dem Müll hängt der ganze Inhalt am Finger, die Schüssel steht leer da. */
  const leert = gezogen?.was === 'zutat' && ueberDemMuell(gezogen) ? gezogen.platz : -1;
  const { plaetze, breite } = inhalte.balancing.zutatenreihe;
  return plaetze.map(({ modell, ort }, platz) => {
    const inhalt = stand.zutatenreihe[platz];
    const zutat = inhalt ? zutatVon(inhalte, inhalt.zutat) : undefined;
    const teile = einzeln(platzName(platz), modell);
    if (zutat && platz !== leert) teile.push(...einzeln(inhaltId(platz), fuellmodell(zutat, inhalt!.menge)));
    const dort = zwischen([hinterDemRand(-1, breite), ort[1]], ort, da);
    return { name: platzName(platz), ort: dort, teile, auf: null, fest: true };
  });
}

function tuer(stand: Readonly<Spielstand>, inhalte: Inhalte, herein: number): Stueck[] {
  const steht = rechtsDa(stand, inhalte);
  if (steht === null) return [];
  const da = Math.min(steht, herein);
  const { modell, ort, breite } = inhalte.balancing.lager.tuer;
  return [{ name: TUER, ort: vonRechts(ort, breite, da), teile: einzeln(TUER, modell), auf: null, fest: true }];
}

/** Das offene Regal und darauf je Zutat ihr Vorrat, als ein Werkstück: So sitzt alles in seinem Fach. */
function regal(stand: Readonly<Spielstand>, inhalte: Inhalte): Stueck[] {
  const wo = lage(stand);
  if (wo !== 'regal' && wo !== 'regalAuf' && wo !== 'regalZu') return [];
  const { ablauf, lager } = inhalte.balancing;
  const seit = stand.ablauf?.seit ?? 0;
  const da = wo === 'regal' ? 1 : wo === 'regalAuf' ? weich(seit / ablauf.regalAuf) : 1 - weich(seit / ablauf.regalZu);
  const { modell, ort, breite } = lager.regal;
  const vorrat = inhalte.zutaten.zutaten.map(({ id, regal: fach }): Teil => {
    const versatz: Ort = [fach.ort[0] - ort[0], fach.ort[1] - ort[1]];
    return { id: regalId(id), modell: fach.modell, versatz };
  });
  return [{ name: REGAL, ort: vonRechts(ort, breite, da), teile: [...einzeln(REGAL, modell), ...vorrat], auf: null, fest: true }];
}

/** Eine Scheibe auf dem Weg: wo sie ist (%B), als welches Modell und wie schräg. */
type Scheibe = { ort: Ort; modell: string; kipp?: number; hub?: number };

/**
 * Die Scheiben einer geschnittenen Zutat, Nummer 0 zuerst abgeschnitten. Noch im Block liegen sie dicht an dicht,
 * die rechte Kante immer an derselben Stelle. Jede hat im Fächer ihren festen Platz, so schiebt sich beim Schneiden
 * keine, die schon liegt. `art` und `t` (0 bis 1) sagen, was gerade von selbst geschieht.
 */
export function scheiben(
  { holen, unterlage, schneiden }: Zutat,
  schnitte: number,
  art: 'nachruecken' | 'faechern' | null = null,
  t = 1,
): Scheibe[] {
  const { block, faecher } = schneiden!;
  const breite = block.breite / holen;
  const kante = block.ort[0] + block.breite / 2;
  const fertig = schnitte >= holen - 1;
  const imBlock = (nummer: number, ab: number): Ort => [kante - breite * (nummer - ab + 0.5), block.ort[1]];
  const imFaecher = (nummer: number, [x, y]: Ort): Ort => {
    const stelle = nummer - (holen - 1) / 2;
    return [x + faecher.abstand[0] * stelle, y + faecher.abstand[1] * stelle];
  };
  /** Die gerade abgeschnittene kippt in hohem Bogen hinüber und wird dabei zur flachen Scheibe. */
  const kippt = (von: Ort, nach: Ort): Scheibe => ({
    ort: zwischen(von, nach, t),
    modell: t < 0.5 ? block.modell : faecher.modell,
    kipp: -KIPPEN * Math.sin(Math.PI * t),
    hub: HUB * Math.sin(Math.PI * t),
  });

  return Array.from({ length: holen }, (_, nummer): Scheibe => {
    if (art === 'faechern') {
      const ziel = imFaecher(nummer, unterlage.ort);
      if (nummer < schnitte - 1) return { ort: zwischen(imFaecher(nummer, faecher.ort), ziel, t), modell: faecher.modell };
      // Die letzten beiden kommen erst jetzt aus dem Block.
      return kippt(imBlock(nummer, Math.max(0, schnitte - 1)), ziel);
    }
    if (art === 'nachruecken' && schnitte > 0) {
      if (nummer === schnitte - 1) return kippt(imBlock(nummer, schnitte - 1), imFaecher(nummer, faecher.ort));
      if (nummer >= schnitte) return { ort: zwischen(imBlock(nummer, schnitte - 1), imBlock(nummer, schnitte), t), modell: block.modell };
    }
    if (fertig) return { ort: imFaecher(nummer, unterlage.ort), modell: faecher.modell };
    return nummer < schnitte
      ? { ort: imFaecher(nummer, faecher.ort), modell: faecher.modell }
      : { ort: imBlock(nummer, schnitte), modell: block.modell };
  });
}

/** Die ganze geholte Zutat mit der Mitte ihres Fertigen bei `unterlage.ort`, noch ungeschnitten als Block. */
function zutatStueck(stand: Readonly<Spielstand>, inhalte: Inhalte, zutat: Zutat): Stueck {
  const { ablauf } = inhalte.balancing;
  const wo = lage(stand);
  const mitte = zutat.unterlage.ort;
  const stueck = { name: GEHOLTES, ort: mitte, auf: UNTERLAGE };
  if (!zutat.schneiden) return { ...stueck, teile: einzeln(GEHOLTES, zutat.modell!) };

  const art = wo === 'nachruecken' || wo === 'faechern' ? wo : null;
  const t = art ? weich(stand.ablauf!.seit / ablauf[art]) : 1;
  const teile = scheiben(zutat, stand.geholt!.schnitte, art, t).map(
    ({ ort: [x, y], ...scheibe }, nummer): Teil => ({ ...scheibe, id: `scheibe-${nummer}`, versatz: [x - mitte[0], y - mitte[1]] }),
  );
  return { ...stueck, teile, flach: true };
}

/** Die Unterlage mit der geholten Zutat, vom Holen bis sie in ihrer Schüssel ist. */
function geholtes(stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Gezogen | null): Stueck[] {
  const { geholt } = stand;
  const zutat = geholt ? zutatVon(inhalte, geholt.zutat) : undefined;
  if (!zutat) return [];
  const { ablauf, bewegung, zutatenreihe, lager } = inhalte.balancing;
  const wo = lage(stand);
  const seit = stand.ablauf?.seit ?? 0;
  const da = wo === 'regalZu' ? weich(seit / ablauf.regalZu) : wo === 'eingeraeumt' ? 1 - weich(seit / ablauf.eingeraeumt) : 1;
  const { modell, ort } = zutat.unterlage;
  // Das Regal ist so breit wie kein Brett, damit ist auch jede Unterlage ganz draußen.
  const unter = vonRechts(ort, lager.regal.breite, da);
  const hinaus = vonRechts(ort, lager.regal.breite, 0);
  const brett: Stueck = { name: UNTERLAGE, ort: unter, teile: einzeln(UNTERLAGE, modell), auf: null, fest: true, hinaus };
  const liegt = zutatStueck(stand, inhalte, zutat);

  if (wo === 'eingeraeumt') {
    // Sie gleitet noch vom Finger in ihre Schüssel, dann ist sie nur noch deren Inhalt.
    const platz = stand.zutatenreihe.findIndex((inhalt) => inhalt?.zutat === zutat.id);
    if (platz < 0 || seit >= bewegung.absinken) return [brett];
    const { ort: dort, nur } = zutatenreihe.plaetze[platz]!;
    // Nur in eine runde Schüssel muss es kleiner werden, auf seinem eigenen Platz ist genug Raum.
    const drin = { ...liegt, ort: dort, auf: platzName(platz), ...(nur === undefined && { hoechstens: IN_DER_SCHUESSEL }) };
    return [brett, drin];
  }
  if (gezogen?.was === 'geholtes') {
    const { auf: _, ...frei } = liegt;
    return [brett, { ...frei, ort: gezogen.ort, schwebt: true, fest: false, ...(ueberDemMuell(gezogen) && { hoechstens: IM_MUELL }) }];
  }
  return [brett, { ...liegt, ort: [liegt.ort[0] + unter[0] - ort[0], liegt.ort[1]], fest: wo !== 'geholt' }];
}

/** Alles vom Lager, was laut Stand daliegt, in der Reihenfolge, in der eines auf dem anderen liegt. */
export const lager = (stand: Readonly<Spielstand>, inhalte: Inhalte, gezogen: Gezogen | null, herein = GANZ_DA): Stueck[] => [
  ...schuesseln(stand, inhalte, gezogen, herein.reihe),
  ...tuer(stand, inhalte, herein.rechts),
  ...regal(stand, inhalte),
  ...geholtes(stand, inhalte, gezogen),
];
