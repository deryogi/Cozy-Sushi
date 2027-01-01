/**
 * Die Hilfe-Hand (Design 2.2, 2.7 und 2.9): Sie macht vor, was jetzt zu tun ist. Zwischen zwei Durchgängen kommt
 * zuerst das Abkassieren, dann das Hinüberschieben, das Ablegen und zuletzt der nächste Schritt mit den Zutaten.
 * Was zu zeigen ist, kommt allein aus dem Stand. Selbst gezählt wird nur die Bildzeit, in der kein Finger aufliegt.
 */
import { Group, type PerspectiveCamera, type Scene } from 'three';
import { erzeugeHilfeHand } from '../grafik/index.ts';
import {
  ARBEITSFLAECHE,
  type Ereignis,
  fehltNoch,
  type Inhalte,
  istHungrig,
  lage,
  type Linie,
  type Linienstand,
  nimmtAuf,
  nimmtNichtsAn,
  type Ort,
  passendePlaetze,
  type Rezept,
  schnitteOffen,
  sitztFest,
  type Spielstand,
  type Zutat,
} from '../schema/index.ts';
import { feldMitte, offen, type Stueck } from './aufstellung.ts';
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
/** Beim Streichen hin und her ist der Weg lang. */
const STREICHEN = { ...ZUG, fahren: 2.4 };
/** So weit vom Rand des Felds wendet die Hand beim Streichen, in %B. */
const WENDE = 5;
/** Beim Tippen: hin, kurz drücken, zurück. `hub` ist der Weg in %B. */
const TIPP = { hin: 0.35, druecken: 0.2, zurueck: 0.45, hub: 5 };

export type Geste =
  | { art: 'kreisen'; mitte: Ort; breite: number; hoehe: number }
  /** Wege der Fingerkuppe, nicht des Gezogenen. */
  | { art: 'ziehen'; von: Ort; nach: Ort }
  | { art: 'tippen'; orte: Ort[] }
  /** Ohne abzusetzen von Punkt zu Punkt. */
  | { art: 'streichen'; punkte: Ort[] };

/**
 * `anlass` wechselt, sobald etwas anderes zu tun ist. `sofort`: Der Spieler tut es zum ersten Mal. `stueck` ist der
 * Name des Stücks in der Aufstellung, auf dessen Höhe die Hand liegt, null auf dem Lack.
 */
export type Vormachen = { anlass: string; sofort: boolean; stueck: string | null; geste: Geste };

/**
 * Die erste Zutat, von der für ein Sushi zu wenig daliegt und die sich holen lässt, in der Reihenfolge von
 * `zutaten.json`: erst Reis, dann Lachs, dann Nori.
 */
function fehlt(stand: Readonly<Spielstand>, { rezepte, zutaten, balancing }: Inhalte): Zutat | undefined {
  const da = (id: string) => stand.zutatenreihe.find((inhalt) => inhalt?.zutat === id)?.menge ?? 0;
  return zutaten.zutaten.find(
    (zutat) =>
      rezepte.some((rezept) => rezept.zutaten.some((bedarf) => bedarf.zutat === zutat.id && da(zutat.id) < bedarf.menge)) &&
      nimmtAuf(stand.zutatenreihe, zutat, balancing.zutatenreihe.plaetze).length > 0,
  );
}

/** Die nächste Stelle des Schnitts entlang der Linie. Ein angefangener geht am erreichten Ende weiter, zuerst nach unten. */
function schnittGeste(linie: Linie, angeschnitten: Linienstand | null): Geste {
  const ende = angeschnitten ? schnittBis(linie, angeschnitten).offen[0] : undefined;
  if (ende === undefined) return { art: 'ziehen', von: linie.von, nach: linie.bis };
  const nach = ende === angeschnitten!.bis ? linie.bis : linie.von;
  return { art: 'ziehen', von: zwischen(linie.messVon, linie.messBis, ende), nach };
}

/** In drei Bahnen hin und her über das ganze Feld. */
function bahnen([links, vorn]: Ort, [rechts, hinten]: Ort): Ort[] {
  return [0, 1, 2].flatMap((bahn): Ort[] => {
    const y = vorn + ((hinten - vorn) * (bahn + 0.5)) / 3;
    const enden: Ort[] = [
      [links + WENDE, y],
      [rechts - WENDE, y],
    ];
    return bahn % 2 ? enden.reverse() : enden;
  });
}

/**
 * Womit sie beginnen lässt, wenn vor dem Chef nichts liegt (Design 2.9): mit Reis für ein Nigiri, solange dessen Platz
 * auf der Ablage frei ist, sonst mit Nori für ein Maki. Geht keines von beiden, fehlt vielleicht etwas aus dem Lager.
 */
function anfang(stand: Readonly<Spielstand>, inhalte: Inhalte): { platz: number; rezept: Rezept; ziel: Ort } | { zutat: Zutat } | null {
  const { rezepte, balancing } = inhalte;
  const moeglich = passendePlaetze(stand, inhalte).map((platz) => {
    const rezept = rezepte.find((eintrag) => eintrag.zutaten[0]!.zutat === stand.zutatenreihe[platz]!.zutat)!;
    const erster = rezept.handgriffe[0]!;
    const ziel = erster.geste === 'kreisen' ? erster.mitte : erster.geste === 'ablegen' ? erster.ziel : ([0, 0] as Ort);
    return { platz, rezept, ziel };
  });
  const nigiri = moeglich.find(({ rezept }) => rezept.sushi === 'nigiri');
  const maki = moeglich.find(({ rezept }) => rezept.sushi === 'maki');
  const plaetze = balancing.ablage.plaetze.find(({ sushi }) => sushi === 'nigiri')?.stuecke.length ?? 0;
  const belegt = stand.ablage.filter(({ rezept }) => rezepte.find(({ id }) => id === rezept)?.sushi === 'nigiri').length;
  const wahl = nigiri && belegt < plaetze ? nigiri : maki;
  if (wahl) return wahl;
  const zutat = fehlt(stand, inhalte);
  return zutat ? { zutat } : (nigiri ?? null);
}

/** Er isst gerade nichts Falsches und ist nicht blockiert, und auf seinem Brett ist noch Platz für die Sorte. */
function nimmtAn(stand: Readonly<Spielstand>, { rezepte, balancing }: Inhalte, platz: number, rezept: string): boolean {
  const gast = stand.plaetze[platz]!;
  if (gast.zustand !== 'sitzt' || nimmtNichtsAn(gast)) return false;
  const artVon = (id: string) => rezepte.find((eintrag) => eintrag.id === id)?.sushi;
  const orte = balancing.gaeste.servierbrett.plaetze.find(({ sushi }) => sushi === artVon(rezept))?.stuecke.length ?? 0;
  return gast.stuecke.filter((stueck) => !stueck.gegessen && artVon(stueck.rezept) === artVon(rezept)).length < orte;
}

/** Vom Teller oder von der Ablage zum Gast: Der Finger endet so weit unter seinem Brett, wie das Geschobene schwebt. */
function schub({ balancing }: Inhalte, platz: number, von: Ort): Geste {
  const [x, y] = balancing.gaeste.hocker[platz]!.brett;
  return { art: 'ziehen', von, nach: [x, y - balancing.gesten.ablegenSchwebehoehe] };
}

/** Wo auf der Ablage das Stück mit der Nummer `nummer` liegt. */
function ortAufDerAblage(stand: Readonly<Spielstand>, { rezepte, balancing }: Inhalte, nummer: number): Ort | undefined {
  const artVon = (id: string) => rezepte.find((eintrag) => eintrag.id === id)?.sushi;
  const art = artVon(stand.ablage[nummer]!.rezept);
  const davor = stand.ablage.slice(0, nummer).filter(({ rezept }) => artVon(rezept) === art).length;
  return balancing.ablage.plaetze.find(({ sushi }) => sushi === art)?.stuecke[davor];
}

/** Abkassieren und Hinüberschieben, null, wenn beides nicht ansteht. */
function beimGast(
  stand: Readonly<Spielstand>,
  inhalte: Inhalte,
  stuecke: readonly Stueck[],
  schaleImBild: ((platz: number) => Ort) | undefined,
): Vormachen | null {
  const { hocker, servierbrett } = inhalte.balancing.gaeste;
  const gaeste = stand.plaetze.slice(0, hocker.length);

  const zahlt = gaeste.findIndex((gast) => gast.zustand === 'zahlt');
  if (zahlt >= 0) {
    const [bx, by] = hocker[zahlt]!.brett;
    const [x, y] = schaleImBild?.(zahlt) ?? [bx + servierbrett.schale.ort[0], by + servierbrett.schale.ort[1]];
    // Ein Tipp zählt nur über der Arbeitsfläche. Liegt die Schale auf kurzen Bildschirmen tiefer, tippt sie darüber.
    const geste: Geste = { art: 'tippen', orte: [[x, Math.max(y, ARBEITSFLAECHE.hoehe / 2 + 1)]] };
    return { anlass: `abkassieren ${zahlt}`, sofort: !stand.kenntAbkassieren, stueck: `brett-${zahlt}`, geste };
  }

  /** Der erste Platz, dem die Sorte fehlt und der sie jetzt annimmt. */
  const wem = (rezept: string) =>
    gaeste.findIndex((gast, platz) => fehltNoch(gast, rezept) > 0 && nimmtAn(stand, inhalte, platz, rezept));
  const sofort = !stand.kenntServieren;
  if (stand.vorDemChef) {
    const platz = wem(stand.vorDemChef.rezept);
    // Auf dem Teller liegt es als Letztes in der Aufstellung.
    const fertiges = stuecke.at(-1)!;
    if (platz >= 0) return { anlass: `servieren ${platz} teller`, sofort, stueck: fertiges.name, geste: schub(inhalte, platz, fertiges.ort) };
  }
  for (const [nummer, { rezept }] of stand.ablage.entries()) {
    const platz = wem(rezept);
    const von = platz >= 0 ? ortAufDerAblage(stand, inhalte, nummer) : undefined;
    if (von) return { anlass: `servieren ${platz} ablage`, sofort, stueck: null, geste: schub(inhalte, platz, von) };
  }
  return null;
}

/**
 * null, wenn es nichts vorzumachen gibt. `schaleImBild` sagt, wo die Zahlschale vor einem Hocker zu sehen ist, ohne
 * diese Angabe gilt ihre Lage aus den Daten.
 */
export function vormachen(
  stand: Readonly<Spielstand>,
  inhalte: Inhalte,
  stuecke: readonly Stueck[],
  schaleImBild?: (platz: number) => Ort,
): Vormachen | null {
  const { gesten, ablage, lager, zutatenreihe } = inhalte.balancing;
  // Das Gezogene schwebt über dem Finger, darum endet der Finger so weit unter dem Ziel.
  const darunter = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];
  const neu = (zutat: Zutat) => !stand.bekannteZutaten.includes(zutat.id);
  const ausSchuessel = (platz: number, ziel: Ort, anlass: string, sofort: boolean): Vormachen | null => {
    const wo = zutatenreihe.plaetze[platz];
    return wo ? { anlass, sofort, stueck: platzName(platz), geste: { art: 'ziehen', von: wo.ort, nach: darunter(ziel) } } : null;
  };

  const wo = lage(stand);
  if (wo === 'frei' || wo === 'bereit') {
    const gast = beimGast(stand, inhalte, stuecke, schaleImBild);
    if (gast) return gast;
  }

  switch (wo) {
    case 'frei': {
      const womit = anfang(stand, inhalte);
      if (!womit) return null;
      if ('zutat' in womit) {
        const geste: Geste = { art: 'tippen', orte: [lager.tuer.ort] };
        return { anlass: 'lager', sofort: neu(womit.zutat), stueck: TUER, geste };
      }
      const { platz, rezept, ziel } = womit;
      return ausSchuessel(platz, ziel, `nehmen ${rezept.sushi}`, !stand.bekannteRezepte.includes(rezept.id));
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
        const geste = schnittGeste(linie, stand.geholt!.angeschnitten);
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
      // Vom Fertigen auf dem Teller, so weit, bis das über dem Finger Schwebende mitten über der Ablage ist.
      const fertiges = stuecke.at(-1)!;
      if (!platz || belegt.length >= platz.stuecke.length) {
        // Nur wer sonst festsäße, bekommt vorgemacht, Falsches hinüberzuschieben.
        if (!sitztFest(stand, inhalte)) return null;
        const vor = stand.vorDemChef!.rezept;
        const gast = stand.plaetze
          .slice(0, inhalte.balancing.gaeste.hocker.length)
          .findIndex((eintrag, nummer) => istHungrig(eintrag) && nimmtAn(stand, inhalte, nummer, vor));
        if (gast < 0) return null;
        return { anlass: `falsch ${gast}`, sofort: false, stueck: fertiges.name, geste: schub(inhalte, gast, fertiges.ort) };
      }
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
      const { zwischenstand } = stand.durchgang!;
      if (handgriff.geste === 'ausstreichen') {
        // Erst den Reis holen, dann verteilen: zwei Züge, jeder wird für sich gezeigt.
        if (!zwischenstand) {
          const [platz] = passendePlaetze(stand, inhalte);
          return platz === undefined ? null : ausSchuessel(platz, feldMitte(handgriff), `${anlass} holen`, sofort);
        }
        const geste: Geste = { art: 'streichen', punkte: bahnen(handgriff.feldVon, handgriff.feldBis) };
        return { anlass, sofort, stueck: handgriff.wird, geste };
      }
      if (handgriff.geste === 'rollen') {
        const [x, y] = handgriff.kante;
        const gerollt = zwischenstand?.geste === 'rollen' ? zwischenstand.weg : 0;
        return zeige({ art: 'ziehen', von: [x, y + gerollt], nach: [x, y + handgriff.weg] });
      }
      if (handgriff.geste === 'linie') {
        const schnitte = zwischenstand?.geste === 'linie' ? zwischenstand : null;
        const nummer = schnitte?.abstaende.length ?? 0;
        const linie = handgriff.schnitte[nummer]?.linie;
        if (!linie) return null;
        // Jeder Schnitt ist ein eigener Anlass: Beim ersten Mal zeigt sie alle drei sofort.
        const geste = schnittGeste(linie, schnitte?.angeschnitten ?? null);
        return { anlass: `${anlass} ${nummer}`, sofort, stueck: zuletzt.name, geste };
      }
      if (handgriff.geste === 'tippen') {
        const gedrueckt = zwischenstand?.geste === 'tippen' ? zwischenstand.abstaende : [];
        const orte = handgriff.markierungen.filter((_, i) => (gedrueckt[i] ?? null) === null);
        return orte.length > 0 ? zeige({ art: 'tippen', orte }) : null;
      }
      return null;
    }
    default:
      return null;
  }
}

/** Der Punkt nach `anteil` (0 bis 1) des Wegs über alle Punkte, mit gleichem Tempo. */
function entlang(punkte: readonly Ort[], anteil: number): Ort {
  const laengen = punkte.slice(1).map(([x, y], i) => Math.hypot(x - punkte[i]![0], y - punkte[i]![1]));
  let rest = Math.min(1, Math.max(0, anteil)) * laengen.reduce((summe, laenge) => summe + laenge, 0);
  for (const [i, laenge] of laengen.entries()) {
    if (rest <= laenge && laenge > 0) return zwischen(punkte[i]!, punkte[i + 1]!, rest / laenge);
    rest -= laenge;
  }
  return punkte.at(-1)!;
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
  if (geste.art === 'ziehen' || geste.art === 'streichen') {
    const { aufsetzen, fahren, ausblenden, pause } = geste.art === 'ziehen' ? ZUG : STREICHEN;
    const t = seit % (aufsetzen + fahren + ausblenden + pause);
    const gefahren = (t - aufsetzen) / fahren;
    const ort = geste.art === 'ziehen' ? zwischen(geste.von, geste.nach, weich(gefahren)) : entlang(geste.punkte, gefahren);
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
const VOM_FINGER: readonly Ereignis['art'][] = [
  'teilschritt',
  'federt',
  'ablageWippt',
  'platzWippt',
  'tuerWippt',
  'fertigesWippt',
  'winktAb',
];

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
