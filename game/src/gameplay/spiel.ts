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
  istHungrig,
  kassierplatz,
  lage,
  nimmtAuf,
  type Note,
  type Ort,
  passendePlaetze,
  type Rezept,
  rezeptDesDurchgangs,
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
import { anteilDaneben, verteile } from './gesten/ausstreichen.ts';
import { kreisstueck } from './gesten/kreisen.ts';
import { greiftLinie, istUeberstrichen, mittlererAbstand, ueberstreiche } from './gesten/linie.ts';
import { rollstueck, schraege } from './gesten/rollen.ts';
import { getippt } from './gesten/tippen.ts';
import { neuerSpielstand } from './neuer-spielstand.ts';
import { noteFuer } from './noten.ts';
import { fertiges } from './qualitaet.ts';
import { angebot, gib, seiteVon } from './servieren.ts';
import { TOLERANZ } from './toleranz.ts';
import { entnommen, nachDemEinraeumen, nachDemOeffnen, nachDemRegal, nachDemSchnitt } from './zutaten.ts';

type Durchgang = NonNullable<Spielstand['durchgang']>;
type Zwischenstand = NonNullable<Durchgang['zwischenstand']>;
type Art<G extends Handgriff['geste']> = Extract<Handgriff, { geste: G }>;

/**
 * Was der aufliegende Finger beim Aufsetzen ergriffen hat, sonst null: etwas, das er trägt (was, sagt `gezogen`), den
 * Kreis, den Schnitt, den Reis zum Verteilen, die Matte zum Rollen oder einen Gast, der zahlen möchte. Endet der
 * Handgriff oder der Schnitt, ist es weg: Dann bewirkt der Finger bis zum nächsten Aufsetzen nichts mehr.
 */
type Griff =
  /** `seite` ist der Hocker, auf dessen Seite der Finger beim Tragen zuletzt war. */
  | { geste: 'tragen'; aufsetzOrt: Ort; seite: number | null }
  | { geste: 'kassieren'; aufsetzOrt: Ort; platz: number }
  | { geste: 'kreisen' | 'linie' | 'ausstreichen'; zuletzt: Ort }
  /** `hoechste` ist die höchste Stelle (y) dieses Zugs: Erst darüber zählt der Weg wieder. */
  | { geste: 'rollen'; zuletzt: Ort; hoechste: number };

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

  /** Der Haufen ist losgelassen. Nah genug an der Mitte des Felds bleibt er liegen, ohne Note, und lässt sich verteilen. */
  function haeufeAuf({ feldVon, feldBis }: Art<'ausstreichen'>, platz: number, mitte: Ort): Ereignis[] {
    const feldmitte: Ort = [(feldVon[0] + feldBis[0]) / 2, (feldVon[1] + feldBis[1]) / 2];
    if (abstand(feldmitte, mitte) > gesten.beginnenZielradius) return [];
    verbrauche(platz, sorteFuer(platz)!);
    merke({ geste: 'ausstreichen', bedeckt: [], wegInnen: 0, wegAussen: 0 });
    return [];
  }

  /** Der Finger streicht von `von` nach `nach` über den Reis. */
  function streiche(handgriff: Art<'ausstreichen'>, von: Ort, nach: Ort): Ereignis[] {
    const bisher = stand.durchgang!.zwischenstand as Extract<Zwischenstand, { geste: 'ausstreichen' }>;
    const verteilt = verteile(von, nach, handgriff, bisher, gesten);
    if (!verteilt) return [];
    if (verteilt.bedeckt.length >= handgriff.noetig) {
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

  function trage(aufsetzOrt: Ort, last: Gezogen): void {
    griff = { geste: 'tragen', aufsetzOrt, seite: null };
    gezogen = last;
    richteAus();
  }

  /**
   * Fertiges vom Teller oder von der Ablage hängt am Finger: wer es jetzt bekäme und wie viel davon schwebt. Das kann
   * sich auch ändern, ohne dass der Finger sich bewegt, weil die Gäste weiteressen und gehen.
   */
  function richteAus(): void {
    if (griff?.geste !== 'tragen' || (gezogen?.was !== 'fertiges' && gezogen?.was !== 'vorrat')) return;
    const [x, y] = finger!;
    const seite = seiteVon(x, griff.seite, stand, inhalte);
    griff = { ...griff, seite };
    const weitOben = y - griff.aufsetzOrt[1] >= gesten.servierenWeg;
    if (gezogen.was === 'vorrat') {
      const { rezept } = gezogen;
      const da = stand.ablage.filter((stueck) => stueck.rezept === rezept).length;
      const an = angebot(stand, x, rezept, da, seite, inhalte);
      const ziel = an && weitOben ? { art: 'gast' as const, platz: an.platz, falsch: an.falsch } : null;
      gezogen = { ...gezogen, stuecke: an?.stuecke ?? 1, ziel };
      return;
    }
    const { rezept, stuecke } = stand.vorDemChef!;
    const ueberDerAblage = abstand(balancing.ablage.ort, gezogen.ort) <= balancing.ablage.fangbereich;
    if (weitOben && !ueberDerAblage) {
      const an = angebot(stand, x, rezept, stuecke, seite, inhalte);
      const ziel = an && { art: 'gast' as const, platz: an.platz, falsch: an.falsch };
      gezogen = { ...gezogen, stuecke: an?.stuecke ?? stuecke, ziel };
      return;
    }
    const passend = passendeStuecke(stand, inhalte);
    gezogen = { ...gezogen, stuecke, ziel: passend ? { art: 'ablage', stuecke: passend } : null };
  }

  /** Aufsetzen auf eine gefüllte Schüssel: Was dran ist, hebt sich, alles andere wippt. */
  function nimmAusDerReihe(ort: Ort, platz: number, dran: boolean): Ereignis[] {
    if (!dran) return [{ art: 'platzWippt', platz }];
    trage(ort, { was: 'zutat', platz, ort: ueber(ort) });
    return [];
  }

  /**
   * Auf die Ablage fassen: Ist jemand hungrig, hebt sich die Sorte des Stücks, das dem Finger am nächsten liegt. Sonst
   * wippt es nur.
   */
  function fasseAblage(ort: Ort): Ereignis[] {
    const rezept = imRechteck(ort, balancing.ablage) ? naechsteSorte(stand, ort, inhalte) : null;
    if (!rezept) return [];
    if (!stand.plaetze.some(istHungrig)) return [{ art: 'ablageWippt', sushi: sushiVon(rezept, rezepte) }];
    trage(ort, { was: 'vorrat', ort: ueber(ort), rezept, stuecke: 1, ziel: null });
    return [];
  }

  /** Nichts liegt vor dem Chef: die erste Zutat nehmen, das Lager öffnen oder an die Ablage stoßen. */
  function fasseImFreien(ort: Ort): Ereignis[] {
    const platz = gefuellterPlatz(ort);
    if (platz !== undefined) {
      const { zutat } = stand.zutatenreihe[platz]!;
      return nimmAusDerReihe(ort, platz, rezepte.some((rezept) => rezept.zutaten[0]!.zutat === zutat));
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

  /** Aufsetzen auf die Schüssel, aus der der offene Handgriff nimmt. */
  function fasseSchuessel(ort: Ort): Ereignis[] {
    const platz = gefuellterPlatz(ort);
    return platz === undefined ? [] : nimmAusDerReihe(ort, platz, passendePlaetze(stand, inhalte).includes(platz));
  }

  function fasseHandgriff(ort: Ort): Ereignis[] {
    const { durchgang, handgriff } = offen()!;
    const { zwischenstand } = durchgang;
    switch (handgriff.geste) {
      case 'kreisen':
        griff = { geste: 'kreisen', zuletzt: ort };
        return [];
      case 'ablegen': {
        if ('zutat' in handgriff.start) return fasseSchuessel(ort);
        const liegt = zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start;
        if (greift(ort, liegt, gesten.ablegenGreifradius)) trage(ort, { was: 'gegenstand', ort: ueber(ort) });
        return [];
      }
      case 'tippen':
        return tippe(handgriff, ort);
      case 'ausstreichen':
        // Solange der Reis noch in der Schüssel ist, gibt es keinen Zwischenstand.
        if (!zwischenstand) return fasseSchuessel(ort);
        griff = { geste: 'ausstreichen', zuletzt: ort };
        return streiche(handgriff, ort, ort);
      case 'rollen':
        griff = { geste: 'rollen', zuletzt: ort, hoechste: ort[1] };
        return [];
      case 'linie': {
        const alt = zwischenstand?.geste === 'linie' ? zwischenstand : { abstaende: [], angeschnitten: null };
        const { linie } = handgriff.schnitte[alt.abstaende.length]!;
        if (!greiftLinie(ort, linie, alt.angeschnitten, gesten.linieGreifabstand)) return [];
        griff = { geste: 'linie', zuletzt: ort };
        return halbiere(handgriff, ort, ort);
      }
    }
  }

  /** Fertiges liegt auf dem Teller: ihn aufnehmen. Wer stattdessen Neues anfangen will, sieht es wippen. */
  function fasseFertiges(ort: Ort): Ereignis[] {
    const { teller } = balancing;
    if (greift(ort, teller.ort, teller.durchmesser / 2)) {
      trage(ort, { was: 'fertiges', ort: ueber(ort), stuecke: stand.vorDemChef!.stuecke, ziel: null });
      return [];
    }
    if (gefuellterPlatz(ort) !== undefined || imRechteck(ort, lager.tuer)) return [{ art: 'fertigesWippt' }];
    return fasseAblage(ort);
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
    // Abkassieren geht in jeder Lage, auch mitten im Handgriff und während eines Ablaufs.
    const platz = kassierplatz(stand, balancing, ort);
    if (platz !== null) {
      griff = { geste: 'kassieren', aufsetzOrt: ort, platz };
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
      case 'tellerHinaus':
        return fasseAblage(ort);
      default:
        return [];
    }
  }

  function ziehe(ort: Ort): Ereignis[] {
    // Ohne Aufsetzen davor, etwa nach `abbrechen`, gibt es keinen zählenden Finger.
    if (!finger) return [];
    finger = ort;
    if (griff && griff.geste !== 'tragen' && griff.geste !== 'kassieren') return fahreWeiter(griff, ort);
    if (gezogen) gezogen = { ...gezogen, ort: ueber(ort) };
    richteAus();
    return [];
  }

  /** Der Finger hat etwas ergriffen, das er nicht trägt, und fährt nach `ort` weiter. */
  function fahreWeiter(bisher: Exclude<Griff, { geste: 'tragen' | 'kassieren' }>, ort: Ort): Ereignis[] {
    const { zuletzt } = bisher;
    griff =
      bisher.geste === 'rollen'
        ? { geste: 'rollen', zuletzt: ort, hoechste: Math.max(bisher.hoechste, ort[1]) }
        : { geste: bisher.geste, zuletzt: ort };
    // Der Schnitt gehört zur geholten Zutat, solange eine daliegt, sonst zum Handgriff.
    if (bisher.geste === 'linie' && stand.geholt) return schneide(zuletzt, ort);
    const { handgriff } = offen()!;
    switch (bisher.geste) {
      case 'kreisen':
        return kreise(handgriff as Art<'kreisen'>, zuletzt, ort);
      case 'linie':
        return halbiere(handgriff as Art<'linie'>, zuletzt, ort);
      case 'ausstreichen':
        return streiche(handgriff as Art<'ausstreichen'>, zuletzt, ort);
      case 'rollen':
        return rolle(handgriff as Art<'rollen'>, zuletzt, ort, bisher.hoechste);
    }
  }

  /** Übernimmt, was bei den Gästen geschehen ist. */
  function uebernimm(schritt: Schritt): Ereignis[] {
    stand = schritt.stand;
    return schritt.ereignisse;
  }

  /** Ein Gast als Ziel bekommt die Stücke. Ohne Ziel gleiten sie zurück. */
  function serviere(last: Extract<Gezogen, { was: 'fertiges' | 'vorrat' }>): Ereignis[] {
    if (last.ziel?.art !== 'gast') return [];
    const rezept = last.was === 'vorrat' ? last.rezept : stand.vorDemChef!.rezept;
    const von = last.was === 'vorrat' ? 'ablage' : 'teller';
    const { platz, falsch } = last.ziel;
    return uebernimm(gib(stand, { platz, falsch, stuecke: last.stuecke }, rezept, von, inhalte));
  }

  function setzeAb(): Ereignis[] {
    const bisher = griff;
    const ort = finger;
    const last = gezogen;
    loseFinger();
    if (bisher?.geste === 'kassieren') {
      if (abstand(bisher.aufsetzOrt, ort!) >= balancing.gaeste.abkassieren.tippweg) return [];
      return uebernimm(kassiere(stand, bisher.platz, inhalte));
    }
    const mitte = bisher?.geste === 'tragen' ? losgelassen(bisher.aufsetzOrt, ort!, gesten) : null;
    if (!mitte) return [];
    switch (last!.was) {
      case 'gegenstand':
        return legeAb(offen()!.handgriff as Art<'ablegen'>, mitte);
      case 'zutat': {
        const jetzt = offen();
        if (!jetzt) return beginne(last!.platz, mitte);
        return jetzt.handgriff.geste === 'ausstreichen'
          ? haeufeAuf(jetzt.handgriff, last!.platz, mitte)
          : belege(jetzt.handgriff as Art<'ablegen'>, last!.platz, mitte);
      }
      case 'geholtes':
        return raeumeEin(mitte);
      case 'vorrat':
        return serviere(last!);
      case 'fertiges':
        return abstand(balancing.ablage.ort, mitte) <= balancing.ablage.fangbereich ? legeAufDieAblage() : serviere(last!);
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
