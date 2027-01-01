/**
 * Die Hilfe-Hand (Design 2.2, 2.7 und 2.9): Sie macht vor, was jetzt zu tun ist. Was zu zeigen ist, kommt allein aus
 * dem Stand. Selbst gezählt wird nur die Bildzeit, in der kein Finger aufliegt.
 */
import { Group, type PerspectiveCamera, type Scene } from 'three';
import { erzeugeHilfeHand } from '../grafik/index.ts';
import {
  type Ereignis,
  type Inhalte,
  lage,
  nimmtAuf,
  type Ort,
  passendePlaetze,
  schnitteOffen,
  type Spielstand,
  type Zutat,
} from '../schema/index.ts';
import { offen, type Stueck } from './aufstellung.ts';
import { GEHOLTES, platzName, REGAL, TUER, zutatVon } from './lager.ts';
import { schnittBis } from './schnitt.ts';
import { inDieWelt, streckung } from './umrechnung.ts';
import { TOLERANZ, UEBER } from './werte.ts';
import { weich, zwischen } from './weg.ts';

/** So lange braucht die Hand, bis sie ganz zu sehen ist. */
const EINBLENDEN = 0.2;
/** Eine Runde beim Kreisen. */
const RUNDE = 2;
/** Beim Ziehen: am Anfang aufsetzen, hinüberfahren, am Ziel ausblenden, Pause. */
const ZUG = { aufsetzen: 0.35, fahren: 0.9, ausblenden: 0.35, pause: 0.25 };
/** Beim Tippen: hin, kurz drücken, zurück. `hub` ist der Weg in %B. */
const TIPP = { hin: 0.35, druecken: 0.2, zurueck: 0.45, hub: 5 };

export type Geste =
  | { art: 'kreisen'; mitte: Ort; breite: number; hoehe: number }
  /** Wege der Fingerkuppe, nicht des Gezogenen. */
  | { art: 'ziehen'; von: Ort; nach: Ort }
  | { art: 'tippen'; orte: Ort[] };

/**
 * `anlass` wechselt, sobald etwas anderes zu tun ist. `sofort`: Der Spieler tut es zum ersten Mal. `stueck` ist der
 * Name des Stücks in der Aufstellung, auf dessen Höhe die Hand liegt, null auf dem Lack.
 */
export type Vormachen = { anlass: string; sofort: boolean; stueck: string | null; geste: Geste };

/**
 * Die erste Zutat, von der für ein Sushi zu wenig daliegt und die sich holen lässt, in der Reihenfolge von
 * `zutaten.json`: erst Reis, dann Lachs.
 */
function fehlt(stand: Readonly<Spielstand>, { rezepte, zutaten }: Inhalte): Zutat | undefined {
  const da = (id: string) => stand.zutatenreihe.find((inhalt) => inhalt?.zutat === id)?.menge ?? 0;
  return zutaten.zutaten.find(
    (zutat) =>
      rezepte.some((rezept) => rezept.zutaten.some((bedarf) => bedarf.zutat === zutat.id && da(zutat.id) < bedarf.menge)) &&
      nimmtAuf(stand.zutatenreihe, zutat).length > 0,
  );
}

/** null, wenn es nichts vorzumachen gibt. */
export function vormachen(stand: Readonly<Spielstand>, inhalte: Inhalte, stuecke: readonly Stueck[]): Vormachen | null {
  const { gesten, ablage, lager, zutatenreihe } = inhalte.balancing;
  // Das Gezogene schwebt über dem Finger, darum endet der Finger so weit unter dem Ziel.
  const darunter = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];
  const neu = (zutat: Zutat) => !stand.bekannteZutaten.includes(zutat.id);
  const ausSchuessel = (platz: number, ziel: Ort, anlass: string, sofort: boolean): Vormachen | null => {
    const wo = zutatenreihe.plaetze[platz];
    return wo ? { anlass, sofort, stueck: platzName(platz), geste: { art: 'ziehen', von: wo.ort, nach: darunter(ziel) } } : null;
  };

  switch (lage(stand)) {
    case 'frei': {
      const [platz] = passendePlaetze(stand, inhalte);
      if (platz !== undefined) {
        const zutat = stand.zutatenreihe[platz]!.zutat;
        const erster = inhalte.rezepte.find((rezept) => rezept.zutaten[0]!.zutat === zutat)!.handgriffe[0]!;
        const ziel = erster.geste === 'kreisen' ? erster.mitte : erster.geste === 'ablegen' ? erster.ziel : ([0, 0] as Ort);
        return ausSchuessel(platz, ziel, 'nehmen', stand.bekannteRezepte.length === 0);
      }
      const zutat = fehlt(stand, inhalte);
      return zutat ? { anlass: 'lager', sofort: neu(zutat), stueck: TUER, geste: { art: 'tippen', orte: [lager.tuer.ort] } } : null;
    }
    case 'regal': {
      const zutat = fehlt(stand, inhalte);
      if (!zutat) return null;
      const geste: Geste = { art: 'tippen', orte: [zutat.regal.ort] };
      return { anlass: `regal ${zutat.id}`, sofort: neu(zutat), stueck: REGAL, geste };
    }
    case 'geholt': {
      const zutat = zutatVon(inhalte, stand.geholt!.zutat);
      if (!zutat) return null;
      const { linie } = zutat.schneiden ?? {};
      if (linie && schnitteOffen(stand.geholt!, zutat) > 0) {
        // Ein angefangener Schnitt geht am erreichten Ende weiter, zuerst nach unten.
        const { angeschnitten } = stand.geholt!;
        const ende = angeschnitten ? schnittBis(linie, angeschnitten).offen[0] : undefined;
        const geste: Geste =
          ende === undefined
            ? { art: 'ziehen', von: linie.von, nach: linie.bis }
            : { art: 'ziehen', von: zwischen(linie.messVon, linie.messBis, ende), nach: ende === angeschnitten!.bis ? linie.bis : linie.von };
        return { anlass: `schneiden ${zutat.id}`, sofort: neu(zutat), stueck: GEHOLTES, geste };
      }
      // In die unterste passende Schüssel.
      const [unterste] = passendePlaetze(stand, inhalte)
        .flatMap((platz) => (zutatenreihe.plaetze[platz] ? [{ platz, ort: zutatenreihe.plaetze[platz].ort }] : []))
        .sort((a, b) => a.ort[1] - b.ort[1]);
      if (!unterste) return null;
      const geste: Geste = { art: 'ziehen', von: zutat.unterlage.ort, nach: darunter(unterste.ort) };
      return { anlass: `einraeumen ${zutat.id}`, sofort: neu(zutat), stueck: GEHOLTES, geste };
    }
    case 'bereit': {
      const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === stand.vorDemChef!.rezept);
      const platz = ablage.plaetze.find((eintrag) => eintrag.sushi === rezept?.sushi);
      const belegt = stand.ablage.filter((stueck) => inhalte.rezepte.find(({ id }) => id === stueck.rezept)?.sushi === rezept?.sushi);
      if (!platz || belegt.length >= platz.stuecke.length) return null;
      // Vom Fertigen auf dem Teller, so weit, bis das über dem Finger Schwebende mitten über der Ablage ist.
      const fertiges = stuecke.at(-1)!;
      const geste: Geste = { art: 'ziehen', von: fertiges.ort, nach: darunter(ablage.ort) };
      return { anlass: 'bereit', sofort: !stand.kenntAblage, stueck: fertiges.name, geste };
    }
    case 'handgriff': {
      const jetzt = offen(stand, inhalte);
      if (!jetzt) return null;
      const { rezept, handgriff } = jetzt;
      const anlass = `${rezept.id} ${handgriff.id}`;
      const sofort = !stand.bekannteRezepte.includes(rezept.id);
      const zuletzt = stuecke.at(-1)!;
      const zeige = (geste: Geste): Vormachen => ({ anlass, sofort, stueck: zuletzt.name, geste });
      if (handgriff.geste === 'kreisen') {
        const { mitte, breite, hoehe } = handgriff;
        return zeige({ art: 'kreisen', mitte, breite, hoehe });
      }
      if (handgriff.geste === 'ablegen') {
        if (!('zutat' in handgriff.start)) return zeige({ art: 'ziehen', von: zuletzt.ort, nach: darunter(handgriff.ziel) });
        const [platz] = passendePlaetze(stand, inhalte);
        return platz === undefined ? null : ausSchuessel(platz, handgriff.ziel, anlass, sofort);
      }
      if (handgriff.geste === 'tippen') {
        const { zwischenstand } = stand.durchgang!;
        const gedrueckt = zwischenstand?.geste === 'tippen' ? zwischenstand.abstaende : [];
        const orte = handgriff.markierungen.filter((_, i) => (gedrueckt[i] ?? null) === null);
        return orte.length > 0 ? zeige({ art: 'tippen', orte }) : null;
      }
      // Ausstreichen und Rollen kommen mit dem Maki.
      return null;
    }
    default:
      return null;
  }
}

/** Wo die Fingerkuppe `seit` Sekunden nach dem Erscheinen ist, und wie deckend die Hand dort ist (0 bis 1). */
export function handBei(geste: Geste, seit: number): { ort: Ort; deckung: number } {
  if (geste.art === 'kreisen') {
    // Sie beginnt vorn, dort verdeckt sie das Werkstück nicht.
    const winkel = (2 * Math.PI * seit) / RUNDE - Math.PI / 2;
    const { mitte, breite, hoehe } = geste;
    const ort: Ort = [mitte[0] + (breite / 2) * Math.cos(winkel), mitte[1] + (hoehe / 2) * Math.sin(winkel)];
    return { ort, deckung: Math.min(1, seit / EINBLENDEN) };
  }
  if (geste.art === 'ziehen') {
    const { aufsetzen, fahren, ausblenden, pause } = ZUG;
    const t = seit % (aufsetzen + fahren + ausblenden + pause);
    const ort = zwischen(geste.von, geste.nach, weich((t - aufsetzen) / fahren));
    const weg = (t - aufsetzen - fahren) / ausblenden;
    return { ort, deckung: Math.max(0, Math.min(1, t / EINBLENDEN, 1 - weg)) };
  }
  const { hin, druecken, zurueck, hub } = TIPP;
  const dauer = hin + druecken + zurueck;
  const t = seit % dauer;
  const [x, y] = geste.orte[Math.floor(seit / dauer) % geste.orte.length]!;
  const nah = t < hin + druecken ? weich(t / hin) : 1 - weich((t - hin - druecken) / zurueck);
  return { ort: [x, y - hub * (1 - nah)], deckung: Math.min(1, seit / EINBLENDEN) };
}

/** Was nur ein Finger auslöst. So bleibt auch ein Tipp sichtbar, der zwischen zwei Bildern beginnt und endet. */
const VOM_FINGER: readonly Ereignis['art'][] = ['teilschritt', 'federt', 'ablageWippt', 'platzWippt', 'tuerWippt', 'fertigesWippt'];

/**
 * Hängt die Hand in die Szene, in ihre eigene Gruppe. Zu sehen ist sie, solange sie etwas vorzumachen hat und kein
 * Finger aufliegt: beim ersten Mal sofort, danach erst nach `hilfeNach`.
 */
export function erzeugeHilfe(szene: Scene, kamera: PerspectiveCamera, inhalte: Inhalte) {
  const { hilfeNach } = inhalte.balancing.ablauf;
  const lager = new Group();
  lager.name = 'hilfe';
  szene.add(lager);
  const hand = erzeugeHilfeHand();
  const gruppe = new Group().add(hand);

  let anlass: string | null = null;
  /** So lange liegt bei diesem Anlass schon kein Finger auf. */
  let ohne = 0;
  /** Hat der Spieler bei diesem Anlass selbst aufgesetzt? Ein Finger, der von vorher noch aufliegt, zählt nicht. */
  let angefasst = false;
  let nochVonVorher = false;
  /** So lange ist die Hand schon zu sehen, null solange sie weg ist. */
  let sichtbar: number | null = null;

  return (
    vor: Vormachen | null,
    finger: Ort | null,
    ereignisse: readonly Ereignis[],
    sekunden: number,
    arbeitshoehe: number,
  ): void => {
    lager.clear();
    const getippt = ereignisse.some(({ art }) => VOM_FINGER.includes(art));
    if ((vor?.anlass ?? null) !== anlass) {
      anlass = vor?.anlass ?? null;
      ohne = 0;
      angefasst = getippt;
      nochVonVorher = finger !== null;
      sichtbar = null;
    } else if (finger || getippt) {
      angefasst ||= getippt || !nochVonVorher;
      ohne = 0;
    } else {
      nochVonVorher = false;
      ohne += sekunden;
    }
    if (!vor || finger || !((vor.sofort && !angefasst) || ohne >= hilfeNach - TOLERANZ)) {
      sichtbar = null;
      return;
    }
    sichtbar = sichtbar === null ? 0 : sichtbar + sekunden;
    const { ort, deckung } = handBei(vor.geste, sichtbar);
    const hoehe = arbeitshoehe + UEBER;
    const { x, z } = inDieWelt(kamera, ort, hoehe);
    gruppe.position.set(x, hoehe, z);
    gruppe.scale.set(...streckung(kamera, hoehe));
    hand.material.opacity = deckung;
    lager.add(gruppe);
  };
}
