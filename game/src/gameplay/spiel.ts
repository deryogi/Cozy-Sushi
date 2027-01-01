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
  nimmtAuf,
  type Note,
  type Ort,
  passendePlaetze,
  rezeptDesDurchgangs,
  schnitteOffen,
  type Spielstand,
  type Zutat,
} from '../schema/index.ts';
import { nachDemAblegen, passendeStuecke, sushiVon } from './ablage.ts';
import { vergangen } from './ablauf.ts';
import { abstand, aufLaenge, begrenzeAufArbeitsflaeche, imRechteck } from './geometrie.ts';
import { greift, losgelassen, schwebeOrt } from './gesten/ablegen.ts';
import { kreisstueck } from './gesten/kreisen.ts';
import { greiftLinie, istUeberstrichen, mittlererAbstand, ueberstreiche } from './gesten/linie.ts';
import { getippt } from './gesten/tippen.ts';
import { neuerSpielstand } from './neuer-spielstand.ts';
import { noteFuer } from './noten.ts';
import { fertiges } from './qualitaet.ts';
import { TOLERANZ } from './toleranz.ts';
import { entnommen, nachDemEinraeumen, nachDemOeffnen, nachDemRegal, nachDemSchnitt } from './zutaten.ts';

type Durchgang = NonNullable<Spielstand['durchgang']>;
type Zwischenstand = NonNullable<Durchgang['zwischenstand']>;
type Art<G extends Handgriff['geste']> = Extract<Handgriff, { geste: G }>;

/**
 * Was der aufliegende Finger beim Aufsetzen ergriffen hat, sonst null: etwas, das er trägt (was, sagt `gezogen`), den
 * Kreis oder den Schnitt. Endet der Handgriff oder der Schnitt, ist es weg: Dann bewirkt der Finger bis zum nächsten
 * Aufsetzen nichts mehr.
 */
type Griff = { geste: 'tragen'; aufsetzOrt: Ort } | { geste: 'kreisen' | 'linie'; zuletzt: Ort };

export const erzeugeSpiel: ErzeugeSpiel = (inhalte: Inhalte, geladen, zufallsstart) => {
  const { rezepte, zutaten, balancing } = inhalte;
  const { gesten, grenzwerte, versatz, lager } = balancing;
  let stand: Spielstand = geladen ?? neuerSpielstand(inhalte, zufallsstart);
  let finger: Ort | null = null;
  let griff: Griff | null = null;
  let gezogen: Gezogen | null = null;

  const zutatVon = (id: string) => zutaten.zutaten.find((zutat) => zutat.id === id)!;

  /** Wo die Mitte dessen schwebt, was der Finger bei `ort` trägt. */
  const ueber = (ort: Ort) => schwebeOrt(ort, gesten.ablegenSchwebehoehe);

  /** Der Durchgang, sein Rezept und der offene Handgriff, oder null, wenn gerade keiner offen ist. */
  function offen() {
    const { durchgang } = stand;
    if (lage(stand) !== 'handgriff' || !durchgang) return null;
    const rezept = rezeptDesDurchgangs(durchgang, rezepte);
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

  /** Der Gegenstand ist im Zielradius bei `ort` losgelassen. */
  function trifftZiel(handgriff: Art<'ablegen'>, ort: Ort): Ereignis[] {
    const daneben = abstand(handgriff.ziel, ort);
    const note = noteFuer(daneben, grenzwerte.ablegen);
    const richtung: Ort = [ort[0] - handgriff.ziel[0], ort[1] - handgriff.ziel[1]];
    return beende(daneben, note, aufLaenge(richtung, note === 'sauber' ? 0 : versatz[handgriff.versatz][note]));
  }

  /** Nach dem Loslassen des Gegenstands: fertig, wenn es nah genug am Ziel ist, sonst bleibt er dort liegen. */
  function legeAb(handgriff: Art<'ablegen'>, ort: Ort): Ereignis[] {
    if (abstand(handgriff.ziel, ort) <= gesten.ablegenZielradius) return trifftZiel(handgriff, ort);
    merke({ geste: 'ablegen', ort: begrenzeAufArbeitsflaeche(ort) });
    return [];
  }

  /**
   * Das Rezept, für das die Zutat auf `platz` jetzt dran ist und reicht: in `frei` als erste Zutat, beim Handgriff als
   * sein Gegenstand. Welche Plätze das sind, sagt `passendePlaetze`, hier je Rezept gefragt.
   */
  const sorteFuer = (platz: number) =>
    rezepte.find((rezept) => passendePlaetze(stand, { rezepte: [rezept], zutaten }).includes(platz));

  /** Die erste Zutat ist losgelassen. Nah genug am ersten Handgriff beginnt sie ihn, wenn sich das Sushi fertig machen lässt. */
  function beginne(platz: number, mitte: Ort): Ereignis[] {
    const { zutat } = stand.zutatenreihe[platz]!;
    // Bisher beginnt nur das Nigiri, und sein erster Handgriff ist das Kreisen.
    const erster = rezepte.find((rezept) => rezept.zutaten[0]!.zutat === zutat)!.handgriffe[0] as Art<'kreisen'>;
    if (abstand(erster.mitte, mitte) > gesten.beginnenZielradius) return [];
    const rezept = sorteFuer(platz);
    if (!rezept) return [{ art: 'tuerWippt' }];
    stand = {
      ...stand,
      zutatenreihe: entnommen(stand.zutatenreihe, platz, rezept.zutaten[0]!.menge),
      durchgang: { sushi: rezept.sushi, rezept: null, handgriffe: [], zwischenstand: null, seit: 0 },
      ablauf: { art: 'uebergang', seit: 0 },
    };
    return [{ art: 'durchgangBegonnen', sushi: rezept.sushi }];
  }

  /** Belag oder Füllung aus der Schüssel ist losgelassen. Am Ziel bestimmt sie die Sorte, daneben gleitet sie zurück. */
  function belege(handgriff: Art<'ablegen'>, platz: number, mitte: Ort): Ereignis[] {
    if (abstand(handgriff.ziel, mitte) > gesten.ablegenZielradius) return [];
    const rezept = sorteFuer(platz)!;
    const { zutat } = stand.zutatenreihe[platz]!;
    const { menge } = rezept.zutaten.find((bedarf) => bedarf.zutat === zutat)!;
    stand = {
      ...stand,
      zutatenreihe: entnommen(stand.zutatenreihe, platz, menge),
      durchgang: { ...stand.durchgang!, rezept: rezept.id },
    };
    return trifftZiel(handgriff, mitte);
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
    const anzahl = passendeStuecke(stand, inhalte);
    if (!anzahl) return [{ art: 'ablageWippt', sushi: sushiVon(rezept, rezepte) }];
    stand = nachDemAblegen(stand, anzahl);
    return [{ art: 'abgelegt', rezept, stuecke: anzahl }];
  }

  /** Von diesen Plätzen der Zutatenreihe der nächste, höchstens `radius` neben `ort`. */
  function naechsterPlatz(ort: Ort, plaetze: number[], radius: number): number | undefined {
    const entfernung = (platz: number) => abstand(ort, balancing.zutatenreihe.plaetze[platz]!.ort);
    return plaetze.filter((platz) => entfernung(platz) <= radius).sort((a, b) => entfernung(a) - entfernung(b))[0];
  }

  /** Der gefüllte Platz, den ein Finger bei `ort` trifft. */
  const gefuellterPlatz = (ort: Ort) =>
    naechsterPlatz(ort, stand.zutatenreihe.flatMap((inhalt, platz) => (inhalt ? [platz] : [])), gesten.reiheGreifradius);

  function trage(aufsetzOrt: Ort, last: Gezogen): void {
    griff = { geste: 'tragen', aufsetzOrt };
    gezogen = last;
  }

  /** Aufsetzen auf eine gefüllte Schüssel: Was dran ist, hebt sich, alles andere wippt. */
  function nimmAusDerReihe(ort: Ort, platz: number, dran: boolean): Ereignis[] {
    if (!dran) return [{ art: 'platzWippt', platz }];
    trage(ort, { was: 'zutat', platz, ort: ueber(ort) });
    return [];
  }

  /** An die Ablage stoßen: Liegt etwas darauf, wippt es. */
  function stosseAn(ort: Ort): Ereignis[] {
    const [vorderstes] = stand.ablage;
    if (!vorderstes || !imRechteck(ort, balancing.ablage)) return [];
    return [{ art: 'ablageWippt', sushi: sushiVon(vorderstes.rezept, rezepte) }];
  }

  /** Nichts liegt vor dem Chef: die erste Zutat nehmen, das Lager öffnen oder an die Ablage stoßen. */
  function fasseImFreien(ort: Ort): Ereignis[] {
    const platz = gefuellterPlatz(ort);
    if (platz !== undefined) {
      const { zutat } = stand.zutatenreihe[platz]!;
      return nimmAusDerReihe(ort, platz, rezepte.some((rezept) => rezept.zutaten[0]!.zutat === zutat));
    }
    if (!imRechteck(ort, lager.tuer)) return stosseAn(ort);
    stand = nachDemOeffnen(stand);
    return [{ art: 'regalGeoeffnet' }];
  }

  /** Ein Tipp auf das Brett einer Zutat holt sie, ein Tipp neben das Regal schließt es. */
  function waehleImRegal(ort: Ort): Ereignis[] {
    const zutat = zutaten.zutaten.find(({ regal }) => imRechteck(ort, { ort: regal.ort, ...lager.brett }));
    if (zutat) return hole(zutat);
    if (imRechteck(ort, lager.regal)) return [];
    stand = nachDemRegal(stand, null);
    return [{ art: 'regalGeschlossen' }];
  }

  function hole(zutat: Zutat): Ereignis[] {
    if (!nimmtAuf(stand.zutatenreihe, zutat).length) {
      const platz = stand.zutatenreihe.findIndex((inhalt) => inhalt?.zutat === zutat.id);
      // Ohne eigene Schüssel wären alle mit anderem belegt. Dafür sieht das Design noch nichts vor.
      return platz < 0 ? [] : [{ art: 'platzWippt', platz }];
    }
    stand = nachDemRegal(stand, zutat.id);
    return [{ art: 'geholt', zutat: zutat.id }];
  }

  /** Die geholte Zutat liegt vor dem Chef: erst schneiden, dann als Ganzes nehmen. */
  function fasseGeholtes(ort: Ort): Ereignis[] {
    const geholt = stand.geholt!;
    const zutat = zutatVon(geholt.zutat);
    if (schnitteOffen(geholt, zutat) > 0) {
      if (!greiftLinie(ort, zutat.schneiden!.linie, geholt.angeschnitten, gesten.linieGreifabstand)) return [];
      griff = { geste: 'linie', zuletzt: ort };
      return schneide(ort, ort);
    }
    if (greift(ort, zutat.unterlage.ort, zutat.durchmesser / 2)) trage(ort, { was: 'geholtes', ort: ueber(ort) });
    return [];
  }

  /** Der Finger zieht den laufenden Schnitt von `von` nach `nach`. Seine Note zählt nicht für die Blüten. */
  function schneide(von: Ort, nach: Ort): Ereignis[] {
    const geholt = stand.geholt!;
    const zutat = zutatVon(geholt.zutat);
    const { linie } = zutat.schneiden!;
    const angeschnitten = ueberstreiche(von, nach, linie, geholt.angeschnitten, gesten.linieGreifabstand);
    if (!angeschnitten) return [];
    if (!istUeberstrichen(angeschnitten)) {
      stand = { ...stand, geholt: { ...geholt, angeschnitten } };
      return [];
    }
    const abweichung = mittlererAbstand(angeschnitten);
    stand = nachDemSchnitt(stand, zutat);
    griff = null;
    const note = noteFuer(abweichung, grenzwerte.schnitt);
    return [{ art: 'geschnitten', zutat: zutat.id, nummer: geholt.schnitte, note, abweichung }];
  }

  /** Die geholte Zutat ist losgelassen: Über einer passenden Schüssel kommt sie hinein, sonst gleitet sie zurück. */
  function raeumeEin(mitte: Ort): Ereignis[] {
    const platz = naechsterPlatz(mitte, passendePlaetze(stand, inhalte), gesten.ablegenZielradius);
    if (platz === undefined) return [];
    const zutat = zutatVon(stand.geholt!.zutat);
    stand = nachDemEinraeumen(stand, zutat, platz);
    return [{ art: 'eingeraeumt', zutat: zutat.id, platz }];
  }

  function fasseHandgriff(ort: Ort): Ereignis[] {
    const { durchgang, handgriff } = offen()!;
    switch (handgriff.geste) {
      case 'kreisen':
        griff = { geste: 'kreisen', zuletzt: ort };
        return [];
      case 'ablegen': {
        if ('zutat' in handgriff.start) {
          const platz = gefuellterPlatz(ort);
          return platz === undefined ? [] : nimmAusDerReihe(ort, platz, passendePlaetze(stand, inhalte).includes(platz));
        }
        const liegt = durchgang.zwischenstand?.geste === 'ablegen' ? durchgang.zwischenstand.ort : handgriff.start;
        if (greift(ort, liegt, gesten.ablegenGreifradius)) trage(ort, { was: 'gegenstand', ort: ueber(ort) });
        return [];
      }
      case 'tippen':
        return tippe(handgriff, ort);
      default:
        // Linie folgen, Ausstreichen und Rollen als Handgriff kommen mit dem Maki, kein Rezept hat sie.
        return [];
    }
  }

  /** Fertiges liegt auf dem Teller: ihn aufnehmen. Wer stattdessen Neues anfangen will, sieht es wippen. */
  function fasseFertiges(ort: Ort): Ereignis[] {
    const { teller } = balancing;
    if (greift(ort, teller.ort, teller.durchmesser / 2)) {
      const passend = passendeStuecke(stand, inhalte);
      const ziel = passend ? { art: 'ablage' as const, stuecke: passend } : null;
      trage(ort, { was: 'fertiges', ort: ueber(ort), ziel });
      return [];
    }
    if (gefuellterPlatz(ort) !== undefined || imRechteck(ort, lager.tuer)) return [{ art: 'fertigesWippt' }];
    return stosseAn(ort);
  }

  /** Die Berührung ist vorbei, nichts hängt mehr am Finger. */
  function loseFinger(): void {
    finger = null;
    griff = null;
    gezogen = null;
  }

  /** In den nicht genannten Lagen läuft etwas ab, der Finger zählt solange nicht. */
  function setzeAuf(ort: Ort): Ereignis[] {
    loseFinger();
    finger = ort;
    switch (lage(stand)) {
      case 'frei':
        return fasseImFreien(ort);
      case 'regal':
        return waehleImRegal(ort);
      case 'geholt':
        return fasseGeholtes(ort);
      case 'handgriff':
        return fasseHandgriff(ort);
      case 'bereit':
        return fasseFertiges(ort);
      case 'tellerHinaus':
        return stosseAn(ort);
      default:
        return [];
    }
  }

  function ziehe(ort: Ort): Ereignis[] {
    // Ohne Aufsetzen davor, etwa nach `abbrechen`, gibt es keinen zählenden Finger.
    if (!finger) return [];
    finger = ort;
    if (griff && griff.geste !== 'tragen') {
      const { geste, zuletzt } = griff;
      griff = { geste, zuletzt: ort };
      return geste === 'linie' ? schneide(zuletzt, ort) : kreise(offen()!.handgriff as Art<'kreisen'>, zuletzt, ort);
    }
    if (gezogen) gezogen = { ...gezogen, ort: ueber(ort) };
    return [];
  }

  function setzeAb(): Ereignis[] {
    const traegt = griff?.geste === 'tragen' ? griff : null;
    const mitte = traegt ? losgelassen(traegt.aufsetzOrt, finger!, gesten) : null;
    const last = gezogen;
    loseFinger();
    if (!mitte) return [];
    switch (last!.was) {
      case 'gegenstand':
        return legeAb(offen()!.handgriff as Art<'ablegen'>, mitte);
      case 'zutat': {
        const jetzt = offen();
        return jetzt ? belege(jetzt.handgriff as Art<'ablegen'>, last!.platz, mitte) : beginne(last!.platz, mitte);
      }
      case 'geholtes':
        return raeumeEin(mitte);
      case 'fertiges':
        return legeAufDieAblage(mitte);
    }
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
      }
    },
    vergehen(sekunden: number): Ereignis[] {
      stand = vergangen(stand, sekunden, balancing);
      return [];
    },
  };
};
