/**
 * Die Regeln als Spiel: Eingaben und Zeit hinein, Stand und Ereignisse hinaus.
 * Der Stand wird nie verändert, sondern ersetzt. Daneben steht nur, was zur laufenden Berührung gehört.
 */
import {
  type Eingabe,
  type Ereignis,
  type ErzeugeSpiel,
  type Gezogen,
  type Handgriff,
  type Inhalte,
  lage,
  type Note,
  type Ort,
  type Spielstand,
} from '../schema/index.ts';
import { nachDemAblegen, passendeStuecke, trifftBrettchen } from './ablage.ts';
import { vergangen } from './ablauf.ts';
import { abstand, aufLaenge, begrenzeAufArbeitsflaeche } from './geometrie.ts';
import { greift, losgelassen, schwebeOrt } from './gesten/ablegen.ts';
import { kreisstueck } from './gesten/kreisen.ts';
import { getippt } from './gesten/tippen.ts';
import { neuerSpielstand } from './neuer-spielstand.ts';
import { noteFuer } from './noten.ts';
import { fertiges } from './qualitaet.ts';
import { TOLERANZ } from './toleranz.ts';

type Durchgang = NonNullable<Spielstand['durchgang']>;
type Zwischenstand = NonNullable<Durchgang['zwischenstand']>;
type Art<G extends Handgriff['geste']> = Extract<Handgriff, { geste: G }>;

/**
 * Was der aufliegende Finger beim Aufsetzen ergriffen hat, sonst null: den Gegenstand des Handgriffs `ablegen`,
 * das `fertige` auf dem Teller oder den Kreis. Endet der Handgriff, ist es weg: Dann bewirkt der Finger bis zum
 * nächsten Aufsetzen nichts mehr.
 */
type Griff = { geste: 'ablegen' | 'fertiges'; aufsetzOrt: Ort } | { geste: 'kreisen'; zuletzt: Ort };

export const erzeugeSpiel: ErzeugeSpiel = (inhalte: Inhalte, geladen, zufallsstart) => {
  const { rezepte, balancing } = inhalte;
  const { gesten, grenzwerte, versatz } = balancing;
  let stand: Spielstand = geladen ?? neuerSpielstand(inhalte, zufallsstart);
  let finger: Ort | null = null;
  let griff: Griff | null = null;
  let gezogen: Gezogen | null = null;

  const rezeptVon = (id: string) => rezepte.find((rezept) => rezept.id === id);

  /** Der Durchgang, sein Rezept und der offene Handgriff, oder null, wenn gerade keiner offen ist. */
  function offen() {
    const { durchgang } = stand;
    if (lage(stand) !== 'handgriff' || !durchgang) return null;
    const rezept = rezeptVon(durchgang.rezept)!;
    return { durchgang, rezept, handgriff: rezept.handgriffe[durchgang.handgriffe.length]! };
  }

  function merke(zwischenstand: Zwischenstand): void {
    stand = { ...stand, durchgang: { ...stand.durchgang!, zwischenstand } };
  }

  /** Der offene Handgriff ist erledigt: benoten und zum nächsten übergehen, nach dem letzten zu den Blüten. */
  function beende(abweichung: number, note: Note, liegtDaneben: Ort = [0, 0]): Ereignis[] {
    const { durchgang, rezept, handgriff } = offen()!;
    const handgriffe = [...durchgang.handgriffe, { von: 'spieler' as const, note, versatz: liegtDaneben }];
    const ereignisse: Ereignis[] = [
      { art: 'handgriffFertig', handgriff: handgriff.id, note, abweichung, dauer: durchgang.seit },
    ];
    griff = null;
    gezogen = null;
    if (handgriffe.length < rezept.handgriffe.length) {
      stand = {
        ...stand,
        durchgang: { ...durchgang, handgriffe, zwischenstand: null, seit: 0 },
        ablauf: { art: 'uebergang', seit: 0 },
      };
      return ereignisse;
    }
    const vorDemChef = fertiges(rezept, handgriffe, balancing);
    const { qualitaet, stufe, blueten } = vorDemChef;
    const bekannt = stand.bekannteRezepte;
    stand = {
      ...stand,
      durchgang: null,
      vorDemChef,
      ablauf: { art: 'blueten', seit: 0 },
      bekannteRezepte: bekannt.includes(rezept.id) ? bekannt : [...bekannt, rezept.id],
    };
    return [...ereignisse, { art: 'durchgangFertig', rezept: rezept.id, qualitaet, stufe, blueten }];
  }

  function kreise(handgriff: Art<'kreisen'>, von: Ort, nach: Ort): Ereignis[] {
    const stueck = kreisstueck(von, nach, handgriff, gesten);
    if (!stueck) return [];
    const bisher = stand.durchgang!.zwischenstand;
    const alt = bisher?.geste === 'kreisen' ? bisher : { winkel: 0, drehung: 0, abstandssumme: 0, strecke: 0 };
    const noetig = handgriff.runden * 360;
    const winkel = alt.winkel + Math.abs(stueck.grad);
    const abstandssumme = alt.abstandssumme + stueck.abstand * stueck.strecke;
    const strecke = alt.strecke + stueck.strecke;
    if (winkel >= noetig - TOLERANZ) {
      const mittel = abstandssumme / strecke;
      return beende(mittel, noteFuer(mittel, grenzwerte.kreisen));
    }
    merke({ geste: 'kreisen', winkel, drehung: alt.drehung + stueck.grad, abstandssumme, strecke });
    return [];
  }

  /** Nach dem Loslassen von Gezogenem: fertig, wenn es nah genug am Ziel ist, sonst bleibt es dort liegen. */
  function legeAb(handgriff: Art<'ablegen'>, ort: Ort): Ereignis[] {
    const daneben = abstand(handgriff.ziel, ort);
    if (daneben > gesten.ablegenZielradius) {
      merke({ geste: 'ablegen', ort: begrenzeAufArbeitsflaeche(ort) });
      return [];
    }
    const note = noteFuer(daneben, grenzwerte.ablegen);
    const richtung: Ort = [ort[0] - handgriff.ziel[0], ort[1] - handgriff.ziel[1]];
    return beende(daneben, note, aufLaenge(richtung, note === 'sauber' ? 0 : versatz[handgriff.versatz][note]));
  }

  /**
   * Nach dem `anzahl`-ten gezählten Tipp: Der Versatz des Handgriffs `id` ist noch seine Länge aus den Daten
   * mal (1 − anzahl · jeTipp), nie unter 0, in derselben Richtung.
   */
  function ruecke(id: string, anzahl: number): void {
    const { durchgang, rezept } = offen()!;
    const nummer = rezept.handgriffe.findIndex((handgriff) => handgriff.id === id);
    const abgelegt = rezept.handgriffe[nummer] as Art<'ablegen'>;
    const handgriffe = durchgang.handgriffe.map((fertig, i) => {
      if (i !== nummer || fertig.note === 'sauber') return fertig;
      const laenge = versatz[abgelegt.versatz][fertig.note] * Math.max(0, 1 - anzahl * versatz.jeTipp);
      return { ...fertig, versatz: aufLaenge(fertig.versatz, laenge) };
    });
    stand = { ...stand, durchgang: { ...durchgang, handgriffe } };
  }

  function tippe(handgriff: Art<'tippen'>, ort: Ort): Ereignis[] {
    const bisher = stand.durchgang!.zwischenstand;
    const abstaende = bisher?.geste === 'tippen' ? bisher.abstaende : handgriff.markierungen.map(() => null);
    const tipp = getippt(ort, handgriff.markierungen, abstaende, gesten.tippenRadius);
    if (!tipp) return [];
    if (!tipp.offen) return [{ art: 'federt', nummer: tipp.nummer }];

    const neu = abstaende.map((wert, i) => (i === tipp.nummer ? tipp.abstand : wert));
    merke({ geste: 'tippen', abstaende: neu });
    const gezaehlt = neu.filter((wert) => wert !== null);
    if (handgriff.rueckt) ruecke(handgriff.rueckt, gezaehlt.length);
    const teilschritt: Ereignis = { art: 'teilschritt', nummer: tipp.nummer };
    if (gezaehlt.length < neu.length) return [teilschritt];
    const mittel = gezaehlt.reduce((summe, wert) => summe + wert, 0) / gezaehlt.length;
    return [teilschritt, ...beende(mittel, noteFuer(mittel, grenzwerte.tippen))];
  }

  /** Nach dem Loslassen des Fertigen: Über der Ablage kommt es hinüber, soweit Platz ist, sonst bleibt alles. */
  function legeAufDieAblage(mitte: Ort): Ereignis[] {
    const { ablage } = balancing;
    if (abstand(ablage.ort, mitte) > ablage.fangbereich) return [];
    const { rezept } = stand.vorDemChef!;
    const anzahl = passendeStuecke(stand, ablage);
    if (!anzahl) return [{ art: 'ablageWippt', rezept }];
    stand = nachDemAblegen(stand, anzahl);
    return [{ art: 'abgelegt', rezept, stuecke: anzahl }];
  }

  /**
   * Aufsetzen ohne offenen Handgriff: den Teller mit dem Fertigen aufnehmen oder an die Ablage stoßen.
   * Während eines Übergangs, der Blüten und des Gleitens zum Ruheplatz zählt der Finger nicht.
   */
  function fasseZwischenDurchgaengen(ort: Ort): Ereignis[] {
    const jetzt = lage(stand);
    const { teller } = balancing.vorDemChef;
    if (jetzt === 'bereit' && greift(ort, teller.ruheplatz, teller.durchmesser / 2)) {
      const passend = passendeStuecke(stand, balancing.ablage);
      griff = { geste: 'fertiges', aufsetzOrt: ort };
      gezogen = {
        was: 'fertiges',
        ort: schwebeOrt(ort, gesten.ablegenSchwebehoehe),
        ziel: passend ? { art: 'ablage', stuecke: passend } : null,
      };
      return [];
    }
    const anfassbar = jetzt === 'frei' || jetzt === 'bereit' || jetzt === 'tellerHinaus';
    const [vorderstes] = stand.ablage;
    if (!anfassbar || !vorderstes || !trifftBrettchen(ort, balancing.ablage)) return [];
    return [{ art: 'ablageWippt', rezept: vorderstes.rezept }];
  }

  /** Die Berührung ist vorbei, nichts hängt mehr am Finger. */
  function loseFinger(): void {
    finger = null;
    griff = null;
    gezogen = null;
  }

  function setzeAuf(ort: Ort): Ereignis[] {
    loseFinger();
    finger = ort;
    const jetzt = offen();
    if (!jetzt) return fasseZwischenDurchgaengen(ort);
    const { durchgang, handgriff } = jetzt;
    switch (handgriff.geste) {
      case 'kreisen':
        griff = { geste: 'kreisen', zuletzt: ort };
        return [];
      case 'ablegen': {
        const liegt = durchgang.zwischenstand?.geste === 'ablegen' ? durchgang.zwischenstand.ort : handgriff.start;
        if (greift(ort, liegt, gesten.ablegenGreifradius)) {
          griff = { geste: 'ablegen', aufsetzOrt: ort };
          gezogen = { was: 'gegenstand', ort: schwebeOrt(ort, gesten.ablegenSchwebehoehe) };
        }
        return [];
      }
      case 'tippen':
        return tippe(handgriff, ort);
      default:
        // Linie folgen, Ausstreichen und Rollen kommen mit dem Maki. Bis dahin hat kein Rezept mit ihnen einen Knopf.
        return [];
    }
  }

  function ziehe(ort: Ort): Ereignis[] {
    // Ohne Aufsetzen davor, etwa nach `abbrechen`, gibt es keinen zählenden Finger.
    if (!finger) return [];
    finger = ort;
    if (griff?.geste === 'kreisen') {
      const von = griff.zuletzt;
      griff = { geste: 'kreisen', zuletzt: ort };
      return kreise(offen()!.handgriff as Art<'kreisen'>, von, ort);
    }
    if (gezogen) gezogen = { ...gezogen, ort: schwebeOrt(ort, gesten.ablegenSchwebehoehe) };
    return [];
  }

  function setzeAb(): Ereignis[] {
    const traegt = griff && griff.geste !== 'kreisen' ? griff : null;
    const mitte = traegt ? losgelassen(traegt.aufsetzOrt, finger!, gesten) : null;
    loseFinger();
    if (!mitte) return [];
    return traegt!.geste === 'fertiges' ? legeAufDieAblage(mitte) : legeAb(offen()!.handgriff as Art<'ablegen'>, mitte);
  }

  function beginne(id: string): Ereignis[] {
    const hatKnopf = balancing.vorDemChef.knoepfe.some((knopf) => knopf.rezept === id);
    if (lage(stand) !== 'frei' || !hatKnopf || !rezeptVon(id)) return [];
    stand = {
      ...stand,
      durchgang: { rezept: id, handgriffe: [], zwischenstand: null, seit: 0 },
      ablauf: { art: 'uebergang', seit: 0 },
    };
    return [{ art: 'durchgangBegonnen', rezept: id }];
  }

  return {
    get stand() {
      return stand;
    },
    get finger() {
      return finger;
    },
    get gezogen() {
      return gezogen;
    },
    eingabe(eingabe: Eingabe): Ereignis[] {
      switch (eingabe.art) {
        case 'aufsetzen':
          return setzeAuf(eingabe.ort);
        case 'ziehen':
          return ziehe(eingabe.ort);
        case 'absetzen':
          return setzeAb();
        case 'abbrechen':
          loseFinger();
          return [];
        case 'durchgangBeginnen':
          return beginne(eingabe.rezept);
      }
    },
    vergehen(sekunden: number): Ereignis[] {
      stand = vergangen(stand, sekunden, balancing);
      return [];
    },
  };
};
