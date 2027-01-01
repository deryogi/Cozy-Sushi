/**
 * Die Regeln als Spiel: Eingaben und Zeit hinein, Stand und Ereignisse hinaus.
 * Der Stand wird nie verändert, sondern ersetzt. Daneben steht nur, was zur laufenden Berührung gehört.
 */
import {
  type Eingabe,
  type Ereignis,
  type ErzeugeSpiel,
  type Gezogen,
  griffAmTresen,
  type Handgriff,
  type Inhalte,
  lage,
  nimmtAuf,
  nimmtZutat,
  type Note,
  type Ort,
  passendePlaetze,
  type Rezept,
  rezeptDesDurchgangs,
  type Tresengriff,
  schnitteOffen,
  sortenhandgriff,
  type Spielstand,
  type Zutat,
} from '../schema/index.ts';
import { naechsteSorte, nachDemAblegen, passendeStuecke, sushiVon } from './ablage.ts';
import { vergangen } from './ablauf.ts';
import { kassiere, type Schritt } from './gaeste.ts';
import { abstand, aufLaenge, begrenzeAufArbeitsflaeche, imRechteck } from './geometrie.ts';
import { greift, losgelassen, schwebeOrt } from './gesten/ablegen.ts';
import { anteilDaneben, eintritt, verteile } from './gesten/ausstreichen.ts';
import { kreisstueck } from './gesten/kreisen.ts';
import { greiftLinie, istUeberstrichen, mittlererAbstand, ueberstreiche } from './gesten/linie.ts';
import { rollstueck, schraege } from './gesten/rollen.ts';
import { getippt } from './gesten/tippen.ts';
import { type Abfall, aufDemselbenPlatz, greiftAngefangenes, greiftFilet, ohne, ueberMuell } from './muell.ts';
import { neuerSpielstand } from './neuer-spielstand.ts';
import { noteFuer } from './noten.ts';
import { fertiges } from './qualitaet.ts';
import { angebot, gib, seiteVon } from './servieren.ts';
import { raeumeAb, stelleHin } from './teller.ts';
import { TOLERANZ } from './toleranz.ts';
import { entnommen, nachDemEinraeumen, nachDemOeffnen, nachDemRegal, nachDemSchnitt } from './zutaten.ts';

type Durchgang = NonNullable<Spielstand['durchgang']>;
type Zwischenstand = NonNullable<Durchgang['zwischenstand']>;
type Art<G extends Handgriff['geste']> = Extract<Handgriff, { geste: G }>;

/** Was der Finger trägt. Was davon zu sehen ist und wohin es gerade ginge, sagt `gezogen`. */
type Last =
  | { was: 'gegenstand' | 'geholtes' | 'angefangenes' }
  | { was: 'fertiges' }
  | { was: 'zutat'; platz: number }
  | { was: 'vorrat'; rezept: string }
  | { was: 'teller'; platz: number | null };

/**
 * Was der aufliegende Finger beim Aufsetzen ergriffen hat, sonst null. Endet der Handgriff oder der Schnitt, ist es weg:
 * Dann bewirkt der Finger bis zum nächsten Aufsetzen nichts mehr.
 * - `tragen`: `gehoben` ist falsch, solange Angefangenes oder Geholtes erst nach dem Mindestweg mitschwebt. `seite` ist
 *   der Hocker, auf dessen Seite der Finger zuletzt war, `tellerFehlt` der Gast, dem dafür nur der Teller fehlt.
 * - `arbeiten`: der Kreis, der Schnitt, die Matte zum Rollen oder der Tipp. `hoechste` ist die höchste Stelle (y) dieses
 *   Zugs: Erst darüber zählt der Rollweg wieder. Mit `wirft` kann derselbe Zug in den Müll führen.
 * - `streichen`: der Reis am Finger. `erreicht` heißt, er war schon beim Feld.
 */
type Griff = {
  aufsetzOrt: Ort;
  /** Wer im Fangbereich des Mülls aufsetzt, muss ihn erst verlassen. */
  muellScharf: boolean;
} & (
  | { art: 'kassieren'; platz: number }
  | { art: 'tragen'; last: Last; gehoben: boolean; seite: number | null; tellerFehlt: number | null }
  | { art: 'arbeiten'; geste: 'kreisen' | 'linie' | 'rollen' | 'tippen'; zuletzt: Ort; hoechste: number; wirft: 'angefangenes' | 'geholtes' | null }
  | { art: 'streichen'; platz: number; zuletzt: Ort; erreicht: boolean }
);

export const erzeugeSpiel: ErzeugeSpiel = (inhalte: Inhalte, geladen, zufallsstart) => {
  const { rezepte, zutaten, balancing } = inhalte;
  const { gesten, grenzwerte, versatz, lager, gaeste } = balancing;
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

  /** Der offene Handgriff ist erledigt: benoten und zum nächsten übergehen. Nach dem letzten ist das Sushi fertig. */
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
    const { vorDemChef, stufe, blueten } = fertiges(rezept, handgriffe, balancing);
    const bekannt = stand.bekannteRezepte;
    stand = {
      ...stand,
      durchgang: null,
      vorDemChef,
      bekannteRezepte: bekannt.includes(rezept.id) ? bekannt : [...bekannt, rezept.id],
    };
    return [...ereignisse, { art: 'durchgangFertig', rezept: rezept.id, qualitaet: vorDemChef.qualitaet, stufe, blueten }];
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
    return beende(daneben, note, aufLaenge(richtung, note === 'sauber' ? 0 : versatz[note]));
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
    rezepte.find((rezept) => passendePlaetze(stand, { rezepte: [rezept], zutaten, balancing }).includes(platz));

  /**
   * Die Zutat aus `platz` liegt jetzt beim Sushi: Die Menge aus `rezept` wird abgezogen. Beim `sortenhandgriff`,
   * also mit Belag oder Füllung, steht damit die Sorte fest.
   */
  function verbrauche(platz: number, rezept: Rezept): void {
    const durchgang = stand.durchgang!;
    const { zutat } = stand.zutatenreihe[platz]!;
    const { menge } = rezept.zutaten.find((bedarf) => bedarf.zutat === zutat)!;
    const bestimmt = durchgang.handgriffe.length === sortenhandgriff(rezept);
    stand = {
      ...stand,
      zutatenreihe: entnommen(stand.zutatenreihe, platz, menge),
      durchgang: { ...durchgang, rezept: bestimmt ? rezept.id : durchgang.rezept },
    };
  }

  /**
   * Die erste Zutat ist losgelassen. Nah genug am ersten Handgriff beginnt sie den Durchgang, wenn sich das Sushi fertig
   * machen lässt. Ist dieser erste Handgriff ein Ablegen, wie beim Noriblatt, ist er damit schon erledigt.
   */
  function beginne(platz: number, mitte: Ort): Ereignis[] {
    const { zutat } = stand.zutatenreihe[platz]!;
    // Der erste Handgriff ist laut Schema Kreisen oder das Ablegen der ersten Zutat.
    const erster = rezepte.find((rezept) => rezept.zutaten[0]!.zutat === zutat)!.handgriffe[0] as Art<'kreisen' | 'ablegen'>;
    const daneben =
      erster.geste === 'kreisen'
        ? abstand(erster.mitte, mitte) > gesten.beginnenZielradius
        : abstand(erster.ziel, mitte) > gesten.ablegenZielradius;
    if (daneben) return [];
    const rezept = sorteFuer(platz);
    if (!rezept) return [{ art: 'tuerWippt' }];
    stand = { ...stand, durchgang: { sushi: rezept.sushi, rezept: null, handgriffe: [], zwischenstand: null, seit: 0 } };
    verbrauche(platz, rezept);
    const begonnen: Ereignis = { art: 'durchgangBegonnen', sushi: rezept.sushi };
    if (erster.geste === 'ablegen') return [begonnen, ...trifftZiel(erster, mitte)];
    stand = { ...stand, ablauf: { art: 'uebergang', seit: 0 } };
    return [begonnen];
  }

  /** Belag oder Füllung aus der Schüssel ist losgelassen. Am Ziel liegt sie, daneben gleitet sie zurück. */
  function belege(handgriff: Art<'ablegen'>, platz: number, mitte: Ort): Ereignis[] {
    if (abstand(handgriff.ziel, mitte) > gesten.ablegenZielradius) return [];
    verbrauche(platz, sorteFuer(platz)!);
    return trifftZiel(handgriff, mitte);
  }

  /**
   * Der Finger mit dem Reis fährt von `von` nach `nach`. Der Reis wirkt schon beim Ziehen. Abgezogen wird er erst, wenn
   * das Feld voll ist.
   */
  function streiche(von: Ort, nach: Ort): Ereignis[] {
    const bisher = griff as Extract<Griff, { art: 'streichen' }>;
    const { durchgang, rezept, handgriff } = offen()!;
    const feld = handgriff as Art<'ausstreichen'>;
    const ab = bisher.erreicht ? von : eintritt(von, nach, feld, gesten.ausstreichenRand);
    griff = { ...bisher, zuletzt: nach, erreicht: ab !== null };
    const alt = durchgang.zwischenstand?.geste === 'ausstreichen' ? durchgang.zwischenstand : { bedeckt: [], wegInnen: 0, wegAussen: 0 };
    const verteilt = verteile(von, nach, ab, feld, alt, gesten);
    if (!verteilt) return [];
    if (verteilt.bedeckt.length >= feld.noetig) {
      verbrauche(bisher.platz, rezept);
      const daneben = anteilDaneben(verteilt);
      return beende(daneben, noteFuer(daneben, grenzwerte.ausstreichen));
    }
    merke({ geste: 'ausstreichen', ...verteilt });
    return [];
  }

  /** Der Finger schiebt von `von` nach `nach`. `hoechste` ist die höchste Stelle dieses Zugs davor. */
  function rolle(handgriff: Art<'rollen'>, von: Ort, nach: Ort, hoechste: number): Ereignis[] {
    const bisher = stand.durchgang!.zwischenstand;
    const alt = bisher?.geste === 'rollen' ? bisher : { weg: 0, seitlich: 0 };
    const stueck = rollstueck(von, nach, hoechste, handgriff.weg - alt.weg);
    if (!stueck) return [];
    const weg = alt.weg + stueck.weg;
    const seitlich = alt.seitlich + stueck.seitlich;
    const abschnitte = (gerollt: number) => Math.floor((gerollt + TOLERANZ) / (handgriff.weg / handgriff.abschnitte));
    const knistern: Ereignis[] = Array.from({ length: abschnitte(weg) - abschnitte(alt.weg) }, (_, i) => ({
      art: 'teilschritt',
      nummer: abschnitte(alt.weg) + i,
    }));
    if (weg >= handgriff.weg - TOLERANZ) {
      const grad = schraege(seitlich, handgriff.weg);
      return [...knistern, ...beende(grad, noteFuer(grad, grenzwerte.rollen))];
    }
    merke({ geste: 'rollen', weg, seitlich });
    return knistern;
  }

  /**
   * Der Finger zieht den laufenden Schnitt des Handgriffs. Nach jedem Schnitt außer dem letzten legen sich die Teile um.
   * Die Note gibt es erst am Ende, aus dem einfachen Mittel aller Schnitte.
   */
  function halbiere(handgriff: Art<'linie'>, von: Ort, nach: Ort): Ereignis[] {
    const bisher = stand.durchgang!.zwischenstand;
    const alt = bisher?.geste === 'linie' ? bisher : { abstaende: [], angeschnitten: null };
    const nummer = alt.abstaende.length;
    const { linie } = handgriff.schnitte[nummer]!;
    const angeschnitten = ueberstreiche(von, nach, linie, alt.angeschnitten, gesten.linieGreifabstand);
    if (!angeschnitten) return [];
    if (!istUeberstrichen(angeschnitten)) {
      merke({ geste: 'linie', abstaende: alt.abstaende, angeschnitten });
      return [];
    }
    const abstaende = [...alt.abstaende, mittlererAbstand(angeschnitten)];
    const teilschritt: Ereignis = { art: 'teilschritt', nummer };
    if (abstaende.length < handgriff.schnitte.length) {
      merke({ geste: 'linie', abstaende, angeschnitten: null });
      stand = { ...stand, ablauf: { art: 'umlegen', seit: 0 } };
      griff = null;
      return [teilschritt];
    }
    const mittel = abstaende.reduce((summe, wert) => summe + wert, 0) / abstaende.length;
    return [teilschritt, ...beende(mittel, noteFuer(mittel, grenzwerte.schnitt))];
  }

  /**
   * Nach dem `anzahl`-ten gezählten Tipp: Der Versatz des Handgriffs `id` ist noch seine Länge aus den Daten
   * mal (1 − anzahl · jeTipp), nie unter 0, in derselben Richtung.
   */
  function ruecke(id: string, anzahl: number): void {
    const { durchgang, rezept } = offen()!;
    const nummer = rezept.handgriffe.findIndex((handgriff) => handgriff.id === id);
    const handgriffe = durchgang.handgriffe.map((fertig, i) => {
      if (i !== nummer || fertig.note === 'sauber') return fertig;
      const laenge = versatz[fertig.note] * Math.max(0, 1 - anzahl * versatz.jeTipp);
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

  /** Das Fertige ist über der Ablage losgelassen: Es kommt hinüber, soweit Platz ist, sonst bleibt alles. */
  function legeAufDieAblage(): Ereignis[] {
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

  /** Beginnt die Berührung bei `ort` mit dem, was sie tut. */
  const beruehrung = (ort: Ort) => ({ aufsetzOrt: ort, muellScharf: !ueberMuell(ort, inhalte) });

  /** Mit `gehoben` false schwebt die Last erst nach dem Mindestweg mit. */
  function trage(ort: Ort, last: Last, gehoben = true): void {
    griff = { ...beruehrung(ort), art: 'tragen', last, gehoben, seite: null, tellerFehlt: null };
    richteAus();
  }

  function arbeite(ort: Ort, geste: Extract<Griff, { art: 'arbeiten' }>['geste'], wirft: Extract<Griff, { art: 'arbeiten' }>['wirft']): void {
    griff = { ...beruehrung(ort), art: 'arbeiten', geste, zuletzt: ort, hoechste: ort[1], wirft };
  }

  /** Der Finger ist über dem Müll, und Losgelassenes fiele hinein. */
  const beimMuell = () => !!griff && griff.muellScharf && ueberMuell(finger!, inhalte);

  /**
   * Was gerade am Finger hängt und wohin es ginge. Das kann sich auch ändern, ohne dass der Finger sich bewegt, weil die
   * Gäste weiteressen und gehen.
   */
  function richteAus(): void {
    gezogen = null;
    if (!griff || griff.art === 'kassieren') return;
    const muell = beimMuell() ? { art: 'muell' as const } : null;
    if (griff.art === 'streichen') {
      // Der Spieler streicht mit dem Reis, darum sitzt er unter dem Finger.
      gezogen = { was: 'zutat', platz: griff.platz, ort: finger!, ziel: null };
    } else if (griff.art === 'arbeiten') {
      if (muell && griff.wirft) gezogen = { was: griff.wirft, ort: ueber(finger!), ziel: muell };
    } else {
      if (!griff.gehoben && abstand(griff.aufsetzOrt, finger!) < gesten.ablegenMindestweg) return;
      griff = { ...griff, gehoben: true };
      gezogen = schwebendes(griff, muell);
    }
  }

  function schwebendes(bisher: Extract<Griff, { art: 'tragen' }>, muell: { art: 'muell' } | null): Gezogen {
    const { last } = bisher;
    const ort = ueber(finger!);
    switch (last.was) {
      case 'gegenstand':
        // Über dem Müll hängt nicht nur er am Finger, sondern alles Angefangene.
        return muell ? { was: 'angefangenes', ort, ziel: muell } : { was: 'gegenstand', ort };
      case 'teller':
        return { was: 'teller', platz: last.platz, ort };
      case 'zutat':
        // Mitten im Handgriff braucht das Sushi, was er aus der Schüssel nimmt.
        return { was: 'zutat', platz: last.platz, ort, ziel: stand.durchgang ? null : muell };
      case 'geholtes':
      case 'angefangenes':
        return { was: last.was, ort, ziel: muell };
      case 'fertiges':
      case 'vorrat':
        return sushiAmFinger(bisher, last, muell);
    }
  }

  /** Fertiges von vor dem Chef oder von der Ablage: wer es jetzt bekäme und wie viel davon schwebt. */
  function sushiAmFinger(
    bisher: Extract<Griff, { art: 'tragen' }>,
    last: Extract<Last, { was: 'fertiges' | 'vorrat' }>,
    muell: { art: 'muell' } | null,
  ): Gezogen {
    const [x, y] = finger!;
    const ort = ueber(finger!);
    const seite = seiteVon(x, bisher.seite, stand, inhalte);
    griff = { ...bisher, seite, tellerFehlt: null };
    const weitOben = y - bisher.aufsetzOrt[1] >= gesten.servierenWeg;
    const angebotFuer = (rezept: string, da: number) => {
      const an = angebot(stand, x, rezept, da, seite, inhalte);
      if (an?.art === 'tellerFehlt' && weitOben) griff = { ...bisher, seite, tellerFehlt: an.platz };
      return an?.art === 'nimmt' ? an : null;
    };
    if (last.was === 'vorrat') {
      const { rezept } = last;
      if (muell) return { was: 'vorrat', ort, rezept, stuecke: aufDemselbenPlatz(stand, rezept, inhalte), ziel: muell };
      const an = angebotFuer(rezept, stand.ablage.filter((stueck) => stueck.rezept === rezept).length);
      const ziel = an && weitOben ? { art: 'gast' as const, platz: an.platz, falsch: an.falsch } : null;
      return { was: 'vorrat', ort, rezept, stuecke: an?.stuecke ?? 1, ziel };
    }
    const { rezept, stuecke } = stand.vorDemChef!;
    if (muell) return { was: 'fertiges', ort, stuecke, ziel: muell };
    if (weitOben && abstand(balancing.ablage.ort, ort) > balancing.ablage.fangbereich) {
      const an = angebotFuer(rezept, stuecke);
      const ziel = an && { art: 'gast' as const, platz: an.platz, falsch: an.falsch };
      return { was: 'fertiges', ort, stuecke: an?.stuecke ?? stuecke, ziel };
    }
    const passend = passendeStuecke(stand, inhalte);
    return { was: 'fertiges', ort, stuecke, ziel: passend ? { art: 'ablage', stuecke: passend } : null };
  }

  /** Auf die Ablage fassen: Es hebt sich die Sorte des Stücks, das dem Finger am nächsten liegt. */
  function fasseAblage(ort: Ort): Ereignis[] {
    const rezept = imRechteck(ort, balancing.ablage) ? naechsteSorte(stand, ort, inhalte) : null;
    if (rezept) trage(ort, { was: 'vorrat', rezept });
    return [];
  }

  /** Nichts liegt vor dem Chef: eine Zutat nehmen, das Lager öffnen oder an die Ablage fassen. */
  function fasseImFreien(ort: Ort): Ereignis[] {
    const platz = gefuellterPlatz(ort);
    if (platz !== undefined) {
      trage(ort, { was: 'zutat', platz });
      return [];
    }
    if (!imRechteck(ort, lager.tuer)) return fasseAblage(ort);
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
    if (!nimmtAuf(stand.zutatenreihe, zutat, balancing.zutatenreihe.plaetze).length) {
      const platz = stand.zutatenreihe.findIndex((inhalt) => inhalt?.zutat === zutat.id);
      // Ohne eigene Schüssel wären alle mit anderem belegt. Dafür sieht das Design noch nichts vor.
      return platz < 0 ? [] : [{ art: 'platzWippt', platz }];
    }
    stand = nachDemRegal(stand, zutat.id);
    return [{ art: 'geholt', zutat: zutat.id }];
  }

  /**
   * Die geholte Zutat liegt vor dem Chef: erst schneiden, dann als Ganzes nehmen. Wer beim Filet neben der Linie
   * aufsetzt, trägt es, dann passt es nur in den Müll.
   */
  function fasseGeholtes(ort: Ort): Ereignis[] {
    const geholt = stand.geholt!;
    const zutat = zutatVon(geholt.zutat);
    if (schnitteOffen(geholt, zutat) > 0) {
      const amFilet = greiftFilet(ort, zutat, gesten.ablegenGreifradius);
      if (greiftLinie(ort, zutat.schneiden!.linie, geholt.angeschnitten, gesten.linieGreifabstand)) {
        arbeite(ort, 'linie', amFilet ? 'geholtes' : null);
        return schneide(ort, ort);
      }
      if (amFilet) trage(ort, { was: 'geholtes' }, false);
      return [];
    }
    if (greift(ort, zutat.unterlage.ort, zutat.durchmesser / 2)) trage(ort, { was: 'geholtes' });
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

  /** Aufsetzen auf eine Schüssel mitten im Handgriff: Was er braucht, hebt sich, alles andere wippt. */
  function fasseSchuessel(ort: Ort, platz: number): Ereignis[] {
    if (!passendePlaetze(stand, inhalte).includes(platz)) return [{ art: 'platzWippt', platz }];
    if (offen()!.handgriff.geste !== 'ausstreichen') {
      trage(ort, { was: 'zutat', platz });
      return [];
    }
    griff = { ...beruehrung(ort), art: 'streichen', platz, zuletzt: ort, erreicht: false };
    const ereignisse = streiche(ort, ort);
    richteAus();
    return ereignisse;
  }

  /** Erst kommt der Handgriff. Was er mit diesem Aufsetzen nicht anfängt, trägt der Finger, wenn er es trifft. */
  function fasseHandgriff(ort: Ort): Ereignis[] {
    const { durchgang, handgriff } = offen()!;
    const { zwischenstand } = durchgang;
    // Die Schüsseln gehen vor, sofern die Zutatenreihe für diesen Handgriff da ist.
    const schuessel = nimmtZutat(handgriff) && !handgriff.reiheWeg ? gefuellterPlatz(ort) : undefined;
    if (schuessel !== undefined) return fasseSchuessel(ort, schuessel);
    const amWerk = greiftAngefangenes(ort, durchgang, handgriff, gesten.ablegenGreifradius);
    const wirft = amWerk ? 'angefangenes' : null;
    const nimm = () => {
      if (amWerk) trage(ort, { was: 'angefangenes' }, false);
    };
    switch (handgriff.geste) {
      case 'kreisen':
      case 'rollen':
        arbeite(ort, handgriff.geste, wirft);
        return [];
      case 'tippen':
        arbeite(ort, 'tippen', wirft);
        return tippe(handgriff, ort);
      case 'linie': {
        const alt = zwischenstand?.geste === 'linie' ? zwischenstand : { abstaende: [], angeschnitten: null };
        const { linie } = handgriff.schnitte[alt.abstaende.length]!;
        if (!greiftLinie(ort, linie, alt.angeschnitten, gesten.linieGreifabstand)) {
          nimm();
          return [];
        }
        arbeite(ort, 'linie', wirft);
        return halbiere(handgriff, ort, ort);
      }
      case 'ablegen': {
        if ('zutat' in handgriff.start) {
          nimm();
          return [];
        }
        const liegt = zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start;
        if (greift(ort, liegt, gesten.ablegenGreifradius)) trage(ort, { was: 'gegenstand' });
        else nimm();
        return [];
      }
      case 'ausstreichen': {
        // Auf dem Blatt fehlt der Reis am Finger: Seine Schüssel federt.
        if (!amWerk) return [];
        nimm();
        return passendePlaetze(stand, inhalte).map((platz) => ({ art: 'platzWippt', platz }));
      }
    }
  }

  /** Trifft der Finger ein Stück, das noch vor dem Chef liegt? */
  function greiftFertiges([x, y]: Ort): boolean {
    const { rezept, stuecke } = stand.vorDemChef!;
    const { fertig } = rezepte.find((eines) => eines.id === rezept)!;
    const breite = fertig.breite + 2 * gesten.fertigesGreifrand;
    const hoehe = fertig.hoehe + 2 * gesten.fertigesGreifrand;
    return fertig.orte.slice(0, stuecke).some((ort) => imRechteck([x, y], { ort, breite, hoehe }));
  }

  /** Fertiges liegt vor dem Chef: es aufnehmen, oder eine Zutat oder etwas von der Ablage. */
  function fasseFertiges(ort: Ort): Ereignis[] {
    if (greiftFertiges(ort)) {
      trage(ort, { was: 'fertiges' });
      return [];
    }
    const platz = gefuellterPlatz(ort);
    if (platz !== undefined) {
      trage(ort, { was: 'zutat', platz });
      return [];
    }
    if (imRechteck(ort, lager.tuer)) return [{ art: 'fertigesWippt' }];
    return fasseAblage(ort);
  }

  /**
   * Stapel und Teller reichen bis an den Nori-Platz. Trifft der Finger beides, gilt die nähere Mitte: Dann gehört er der
   * Zutatenreihe.
   */
  function naeherAnDerReihe(bei: Tresengriff, ort: Ort): boolean {
    const platz = gefuellterPlatz(ort);
    if (bei.art === 'kassieren' || platz === undefined) return false;
    const mitte = bei.art === 'abraeumen' ? gaeste.hocker[bei.platz]!.teller : gaeste.stapel.ort;
    return abstand(ort, balancing.zutatenreihe.plaetze[platz]!.ort) < abstand(ort, mitte);
  }

  function fasseTresen(bei: Tresengriff, ort: Ort): void {
    if (bei.art === 'kassieren') griff = { ...beruehrung(ort), art: 'kassieren', platz: bei.platz };
    else trage(ort, { was: 'teller', platz: bei.art === 'abraeumen' ? bei.platz : null });
  }

  /** Die Berührung ist vorbei, nichts hängt mehr am Finger. */
  function loseFinger(): void {
    finger = null;
    griff = null;
    gezogen = null;
  }

  /** In den nicht genannten Lagen läuft etwas ab, der Finger zählt solange nur bei den Gästen. */
  function setzeAuf(ort: Ort): Ereignis[] {
    loseFinger();
    finger = ort;
    // Kassieren, hinstellen und abräumen gehen auch mitten im Handgriff und während eines Ablaufs.
    const amTresen = griffAmTresen(stand, balancing, ort);
    if (amTresen && !naeherAnDerReihe(amTresen, ort)) {
      fasseTresen(amTresen, ort);
      return [];
    }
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
      default:
        return [];
    }
  }

  function ziehe(ort: Ort): Ereignis[] {
    // Ohne Aufsetzen davor, etwa nach `abbrechen`, gibt es keinen zählenden Finger.
    if (!finger) return [];
    finger = ort;
    if (!griff) return [];
    if (!ueberMuell(ort, inhalte)) griff = { ...griff, muellScharf: true };
    const ereignisse =
      griff.art === 'arbeiten' ? fahreWeiter(griff, ort) : griff.art === 'streichen' ? streiche(griff.zuletzt, ort) : [];
    richteAus();
    return ereignisse;
  }

  /** Der Finger arbeitet und fährt nach `ort` weiter. Führt dieser Zug in den Müll, ruht die Arbeit über ihm. */
  function fahreWeiter(bisher: Extract<Griff, { art: 'arbeiten' }>, ort: Ort): Ereignis[] {
    const { geste, zuletzt, hoechste, wirft } = bisher;
    const ruht = wirft !== null && beimMuell();
    griff = { ...griff!, ...bisher, muellScharf: griff!.muellScharf, zuletzt: ort, hoechste: Math.max(hoechste, ort[1]) };
    if (ruht || geste === 'tippen') return [];
    // Der Schnitt gehört zur geholten Zutat, solange eine daliegt, sonst zum Handgriff.
    if (geste === 'linie' && stand.geholt) return schneide(zuletzt, ort);
    const { handgriff } = offen()!;
    switch (geste) {
      case 'kreisen':
        return kreise(handgriff as Art<'kreisen'>, zuletzt, ort);
      case 'linie':
        return halbiere(handgriff as Art<'linie'>, zuletzt, ort);
      case 'rollen':
        return rolle(handgriff as Art<'rollen'>, zuletzt, ort, hoechste);
    }
  }

  /** Übernimmt, was bei den Gästen geschehen ist. */
  function uebernimm(schritt: Schritt): Ereignis[] {
    stand = schritt.stand;
    return schritt.ereignisse;
  }

  /** Ein Gast als Ziel bekommt die Stücke. Ohne Ziel gleiten sie zurück, und er sagt, wenn nur der Teller fehlt. */
  function serviere(last: Extract<Gezogen, { was: 'fertiges' | 'vorrat' }>, tellerFehlt: number | null): Ereignis[] {
    if (last.ziel?.art !== 'gast') return tellerFehlt === null ? [] : [{ art: 'tellerFehlt', platz: tellerFehlt }];
    const rezept = last.was === 'vorrat' ? last.rezept : stand.vorDemChef!.rezept;
    const von = last.was === 'vorrat' ? 'ablage' : 'vorDemChef';
    const { platz, falsch } = last.ziel;
    return uebernimm(gib(stand, { platz, falsch, stuecke: last.stuecke }, rezept, von, inhalte));
  }

  function wirfWeg(abfall: Abfall): Ereignis[] {
    stand = ohne(stand, abfall, inhalte);
    return [{ art: 'weggeworfen', was: abfall.was }];
  }

  /** Eine Zutat aus der Reihe ist losgelassen, nicht über dem Müll. */
  function nachDerReihe(platz: number, mitte: Ort): Ereignis[] {
    const jetzt = offen();
    if (jetzt) return belege(jetzt.handgriff as Art<'ablegen'>, platz, mitte);
    if (stand.vorDemChef) return [{ art: 'fertigesWippt' }];
    const { zutat } = stand.zutatenreihe[platz]!;
    return rezepte.some((rezept) => rezept.zutaten[0]!.zutat === zutat) ? beginne(platz, mitte) : [{ art: 'platzWippt', platz }];
  }

  function setzeAb(): Ereignis[] {
    const bisher = griff;
    const ort = finger;
    const last = gezogen;
    loseFinger();
    if (bisher?.art === 'kassieren') {
      if (abstand(bisher.aufsetzOrt, ort!) >= gaeste.abkassieren.tippweg) return [];
      return uebernimm(kassiere(stand, bisher.platz, inhalte));
    }
    // Der Reis liegt schon, wo er hingestrichen wurde, der Rest gleitet in die Schüssel zurück.
    if (!bisher || !last || bisher.art === 'streichen') return [];
    const mitte = losgelassen(bisher.aufsetzOrt, ort!, gesten);
    if (!mitte) return [];
    if (last.was !== 'teller' && last.was !== 'gegenstand' && last.ziel?.art === 'muell') return wirfWeg(last);
    switch (last.was) {
      case 'gegenstand':
        return legeAb(offen()!.handgriff as Art<'ablegen'>, mitte);
      case 'zutat':
        return nachDerReihe(last.platz, mitte);
      case 'geholtes':
        return raeumeEin(mitte);
      case 'teller':
        return uebernimm(last.platz === null ? stelleHin(stand, mitte, inhalte) : raeumeAb(stand, last.platz, mitte, inhalte));
      case 'vorrat':
        return serviere(last, (bisher as Extract<Griff, { art: 'tragen' }>).tellerFehlt);
      case 'fertiges':
        return abstand(balancing.ablage.ort, mitte) <= balancing.ablage.fangbereich
          ? legeAufDieAblage()
          : serviere(last, (bisher as Extract<Griff, { art: 'tragen' }>).tellerFehlt);
      case 'angefangenes':
        return [];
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
      const ereignisse = uebernimm(vergangen(stand, sekunden, inhalte));
      richteAus();
      return ereignisse;
    },
  };
};
