/** Hilfen für die Tests der Regeln: sie spielen wie ein Finger. Nicht Teil des Spiels. */
import {
  type Ereignis,
  type Handgriff,
  type Inhalte,
  kaestchen,
  lage,
  type Note,
  type Ort,
  schnitteOffen,
  type Spiel,
  Spielstand,
  type Zutat,
} from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';

export const NIGIRI = 'lachs-nigiri';
export const MAKI = 'lachs-maki';

/** Die Schüsseln, in die die Tests einräumen. */
export const REIS_PLATZ = 0;
export const LACHS_PLATZ = 1;
/** Der Platz, der in den Daten nur Nori gehört. */
export const NORI_PLATZ = 3;

export const schuessel = (inhalte: Inhalte, platz: number): Ort => inhalte.balancing.zutatenreihe.plaetze[platz]!.ort;
export const zutatVon = (inhalte: Inhalte, id: string): Zutat => inhalte.zutaten.zutaten.find((zutat) => zutat.id === id)!;

/**
 * Reis und Lachs je einmal geholt und schon in den Schüsseln. An die Hocker kommt niemand: Wer nur die Küche prüft,
 * braucht keine Gäste. Mit Gästen spielt `mitGaesten`.
 */
export function vorrat(inhalte: Inhalte): Spielstand {
  const stand = neuerSpielstand(inhalte, 1);
  stand.plaetze = stand.plaetze.map(() => ({ zustand: 'leer', teller: null, gastIn: null }));
  stand.zutatenreihe[REIS_PLATZ] = { zutat: 'reis', menge: zutatVon(inhalte, 'reis').holen };
  stand.zutatenreihe[LACHS_PLATZ] = { zutat: 'lachs', menge: zutatVon(inhalte, 'lachs').holen };
  stand.bekannteZutaten = ['reis', 'lachs'];
  return stand;
}

/** Ein Spiel mit vollem Vorrat, in dem vor dem Chef nichts liegt. */
export function mitVorrat(inhalte: Inhalte): Spiel {
  return erzeugeSpiel(inhalte, vorrat(inhalte), 1);
}

/** Zieht den Reis aus der Schüssel vor den Chef. */
export function nimmReis(inhalte: Inhalte, spiel: Spiel): Ereignis[] {
  return legeAb(inhalte, spiel, schuessel(inhalte, REIS_PLATZ), [0, 0]);
}

/** Ein Spiel, in dem der erste Handgriff schon offen ist. */
export function begonnen(inhalte: Inhalte): Spiel {
  const spiel = mitVorrat(inhalte);
  nimmReis(inhalte, spiel);
  spiel.vergehen(inhalte.balancing.ablauf.uebergang);
  return spiel;
}

export function tippe(spiel: Spiel, ort: Ort): Ereignis[] {
  return [...spiel.eingabe({ art: 'aufsetzen', ort }), ...spiel.eingabe({ art: 'absetzen' })];
}

/** Aufsetzen beim ersten Ort, dann über alle weiteren ziehen. Der Finger bleibt liegen. */
export function fahre(spiel: Spiel, [erster, ...weitere]: Ort[]): Ereignis[] {
  return [
    ...spiel.eingabe({ art: 'aufsetzen', ort: erster! }),
    ...weitere.flatMap((ort) => spiel.eingabe({ art: 'ziehen', ort })),
  ];
}

export function zug(spiel: Spiel, von: Ort, nach: Ort): Ereignis[] {
  return [...fahre(spiel, [von, nach]), ...spiel.eingabe({ art: 'absetzen' })];
}

/** Greift bei `von` und lässt so los, dass die Mitte des Gegenstands bei `mitte` liegt. */
export function legeAb(inhalte: Inhalte, spiel: Spiel, von: Ort, [x, y]: Ort): Ereignis[] {
  return zug(spiel, von, [x, y - inhalte.balancing.gesten.ablegenSchwebehoehe]);
}

/** Punkte auf einer Ellipse um (0, 0) von `vonGrad` bis `bisGrad`, links herum zählt dazu. */
export function bogen(vonGrad: number, bisGrad: number, rx = 22, ry = 17, schrittGrad = 10): Ort[] {
  const anzahl = Math.ceil(Math.abs(bisGrad - vonGrad) / schrittGrad);
  return Array.from({ length: anzahl + 1 }, (_, i): Ort => {
    const winkel = ((vonGrad + ((bisGrad - vonGrad) * i) / anzahl) * Math.PI) / 180;
    // Die Richtung vom Mittelpunkt ist genau `winkel`, der Punkt liegt auf der Ellipse.
    const radius = 1 / Math.hypot(Math.cos(winkel) / rx, Math.sin(winkel) / ry);
    return [radius * Math.cos(winkel), radius * Math.sin(winkel)];
  });
}

const HANDGRIFFE: Record<string, (inhalte: Inhalte, spiel: Spiel) => Ereignis[]> = {
  'reis-formen': (_, spiel) => [...fahre(spiel, bogen(0, 725)), ...spiel.eingabe({ art: 'absetzen' })],
  'fisch-auflegen': (inhalte, spiel) => legeAb(inhalte, spiel, schuessel(inhalte, LACHS_PLATZ), [0, 10]),
  andruecken: (_, spiel) => [...tippe(spiel, [-10, 10]), ...tippe(spiel, [10, 10])],
};

/** Ein begonnener Durchgang, in dem alle Handgriffe vor `handgriff` sauber gemacht sind. */
export function beiHandgriff(inhalte: Inhalte, handgriff: string): Spiel {
  const spiel = begonnen(inhalte);
  for (const [id, mache] of Object.entries(HANDGRIFFE)) {
    if (id === handgriff) return spiel;
    mache(inhalte, spiel);
    spiel.vergehen(inhalte.balancing.ablauf.uebergang);
  }
  throw new Error(`Handgriff "${handgriff}" gibt es nicht`);
}

/** Aus der Lage `frei` mit Vorrat: ein ganzes Nigiri, alles sauber. Nach dem letzten Tipp vergeht keine Zeit. */
export function macheNigiri(inhalte: Inhalte, spiel: Spiel): void {
  const { ablauf } = inhalte.balancing;
  nimmReis(inhalte, spiel);
  for (const mache of Object.values(HANDGRIFFE)) {
    spiel.vergehen(ablauf.uebergang);
    mache(inhalte, spiel);
  }
}

/** Ein Spiel, in dem das erste Nigiri fertig vor dem Chef liegt. */
export function bereit(inhalte: Inhalte): Spiel {
  const spiel = mitVorrat(inhalte);
  macheNigiri(inhalte, spiel);
  return spiel;
}

/** Tippt auf die Lagertür und wartet, bis das Regal da ist. */
export function oeffne(inhalte: Inhalte, spiel: Spiel): Ereignis[] {
  const ereignisse = tippe(spiel, inhalte.balancing.lager.tuer.ort);
  spiel.vergehen(inhalte.balancing.ablauf.regalAuf);
  return ereignisse;
}

/** Holt die Zutat aus dem Lager, bis sie vor dem Chef liegt. */
export function hole(inhalte: Inhalte, spiel: Spiel, zutat: string): Ereignis[] {
  const ereignisse = [...oeffne(inhalte, spiel), ...tippe(spiel, zutatVon(inhalte, zutat).regal.ort)];
  spiel.vergehen(inhalte.balancing.ablauf.regalZu);
  return ereignisse;
}

/** Ein Schnitt, genau auf der Messstrecke, `daneben` nach rechts verschoben. */
export function schnitt(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const { linie } = zutatVon(inhalte, spiel.stand.geholt!.zutat).schneiden!;
  const { messVon, messBis } = linie;
  const ereignisse = zug(spiel, [messVon[0] + daneben, messVon[1]], [messBis[0] + daneben, messBis[1]]);
  spiel.vergehen(inhalte.balancing.ablauf[lage(spiel.stand) === 'faechern' ? 'faechern' : 'nachruecken']);
  return ereignisse;
}

/** Alle Schnitte, die der geholten Zutat noch fehlen. */
export function schneideFertig(inhalte: Inhalte, spiel: Spiel): Ereignis[] {
  const ereignisse: Ereignis[] = [];
  const zutat = zutatVon(inhalte, spiel.stand.geholt!.zutat);
  while (schnitteOffen(spiel.stand.geholt!, zutat) > 0) ereignisse.push(...schnitt(inhalte, spiel));
  return ereignisse;
}

/** Zieht die fertige geholte Zutat in die Schüssel, bis die Unterlage draußen ist. */
export function raeumeEin(inhalte: Inhalte, spiel: Spiel, platz: number): Ereignis[] {
  const { unterlage } = zutatVon(inhalte, spiel.stand.geholt!.zutat);
  const ereignisse = legeAb(inhalte, spiel, unterlage.ort, schuessel(inhalte, platz));
  spiel.vergehen(inhalte.balancing.ablauf.eingeraeumt);
  return ereignisse;
}

/** Wie beim Laden: Der Stand geht durch JSON und muss das Schema bestehen. Wirft sonst. */
export function geladen(spiel: Spiel): Spielstand {
  return Spielstand.parse(JSON.parse(JSON.stringify(spiel.stand)));
}

/** Reis, Lachs und Nori liegen da. */
export function makiVorrat(inhalte: Inhalte): Spielstand {
  const stand = vorrat(inhalte);
  stand.zutatenreihe[NORI_PLATZ] = { zutat: 'nori', menge: zutatVon(inhalte, 'nori').holen };
  stand.bekannteZutaten.push('nori');
  return stand;
}

export function mitMakiVorrat(inhalte: Inhalte): Spiel {
  return erzeugeSpiel(inhalte, makiVorrat(inhalte), 1);
}

/** Der Handgriff des Maki mit dieser Geste, beim Ablegen auch mit diesem Namen. */
export function makiHandgriff<G extends Handgriff['geste']>(inhalte: Inhalte, geste: G, id?: string): Extract<Handgriff, { geste: G }> {
  const { handgriffe } = inhalte.rezepte.find((rezept) => rezept.id === MAKI)!;
  return handgriffe.find((h): h is Extract<Handgriff, { geste: G }> => h.geste === geste && (id === undefined || h.id === id))!;
}

export function feldmitte(inhalte: Inhalte): Ort {
  const { feldVon, feldBis } = makiHandgriff(inhalte, 'ausstreichen');
  return [(feldVon[0] + feldBis[0]) / 2, (feldVon[1] + feldBis[1]) / 2];
}

export function absetzen(spiel: Spiel): Ereignis[] {
  return spiel.eingabe({ art: 'absetzen' });
}

/** Zieht das Noriblatt vor den Chef, `daneben` rechts neben das Ziel. */
export function legeNori(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const [x, y] = makiHandgriff(inhalte, 'ablegen', 'noriblatt-legen').ziel;
  return legeAb(inhalte, spiel, schuessel(inhalte, NORI_PLATZ), [x + daneben, y]);
}

/** Ein Fingerweg in Schlangenlinien über alle Reihen der Kästchen. */
export function schlange(inhalte: Inhalte): Ort[] {
  const handgriff = makiHandgriff(inhalte, 'ausstreichen');
  const mitten = kaestchen(handgriff);
  return Array.from({ length: handgriff.zeilen }, (_, zeile) => {
    const reihe = mitten.slice(zeile * handgriff.spalten, (zeile + 1) * handgriff.spalten);
    const enden = [reihe[0]!, reihe.at(-1)!];
    return zeile % 2 ? enden.reverse() : enden;
  }).flat();
}

/**
 * Greift den Reis in seiner Schüssel und verteilt ihn ganz, in einem Zug. Vorher geht er `daneben` %B Weg weit links
 * neben den Rand des Felds.
 */
export function verstreiche(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const [erstes, ...weitere] = schlange(inhalte) as [Ort, ...Ort[]];
  const rand = makiHandgriff(inhalte, 'ausstreichen').feldVon[0] - inhalte.balancing.gesten.ausstreichenRand;
  const umweg: Ort[] = daneben ? [[rand, erstes[1]], [rand - daneben / 2, erstes[1]], [rand, erstes[1]], erstes] : [];
  return [...fahre(spiel, [schuessel(inhalte, REIS_PLATZ), erstes, ...umweg, ...weitere]), ...absetzen(spiel)];
}

/** Zieht eine Scheibe Lachs aus der Schüssel vor die Matte, `daneben` rechts neben das Ziel. */
export function legeScheibe(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const [x, y] = makiHandgriff(inhalte, 'ablegen', 'lachs-hinlegen').ziel;
  return legeAb(inhalte, spiel, schuessel(inhalte, LACHS_PLATZ), [x + daneben, y]);
}

/** Der Schnitt durch die Scheibe. Er liegt waagerecht, darum ist `daneben` nach hinten verschoben. */
export function schneideLachs(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const { messVon, messBis } = makiHandgriff(inhalte, 'linie', 'lachs-schneiden').schnitte[0]!.linie;
  return zug(spiel, [messVon[0], messVon[1] + daneben], [messBis[0], messBis[1] + daneben]);
}

/** Schiebt die Streifen auf den Reis, `daneben` rechts neben das Ziel. */
export function legeStreifen(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const handgriff = makiHandgriff(inhalte, 'ablegen', 'lachs-einlegen');
  const [x, y] = handgriff.ziel;
  return legeAb(inhalte, spiel, handgriff.start as Ort, [x + daneben, y]);
}

/** Ein Zug über den ganzen Rollweg, dabei um `grad` schräg nach rechts. */
export function rolle(inhalte: Inhalte, spiel: Spiel, grad = 0): Ereignis[] {
  const { weg } = makiHandgriff(inhalte, 'rollen');
  return [...zug(spiel, [0, -30], [weg * Math.tan((grad * Math.PI) / 180), -30 + weg]), ...absetzen(spiel)];
}

/** Der laufende Schnitt der Rolle, `daneben` nach rechts verschoben, samt Umlegen danach. */
export function halbiere(inhalte: Inhalte, spiel: Spiel, daneben = 0): Ereignis[] {
  const bisher = spiel.stand.durchgang?.zwischenstand;
  const nummer = bisher?.geste === 'linie' ? bisher.abstaende.length : 0;
  const { messVon, messBis } = makiHandgriff(inhalte, 'linie', 'schneiden').schnitte[nummer]!.linie;
  const ereignisse = zug(spiel, [messVon[0] + daneben, messVon[1]], [messBis[0] + daneben, messBis[1]]);
  if (lage(spiel.stand) === 'umlegen') spiel.vergehen(inhalte.balancing.ablauf.umlegen);
  return ereignisse;
}

/** Womit jeder der sieben Handgriffe die Note trifft, mit den Grenzwerten aus den Daten. */
const MAKI_HANDGRIFFE: ((inhalte: Inhalte, spiel: Spiel, note: Note) => Ereignis[])[] = [
  (i, s, note) => legeNori(i, s, { sauber: 0, ordentlich: 7, eigenwillig: 15 }[note]),
  (i, s, note) => verstreiche(i, s, { sauber: 0, ordentlich: 60, eigenwillig: 240 }[note]),
  (i, s, note) => legeScheibe(i, s, { sauber: 0, ordentlich: 7, eigenwillig: 15 }[note]),
  (i, s, note) => schneideLachs(i, s, { sauber: 0, ordentlich: 7, eigenwillig: 12 }[note]),
  (i, s, note) => legeStreifen(i, s, { sauber: 0, ordentlich: 7, eigenwillig: 15 }[note]),
  (i, s, note) => rolle(i, s, { sauber: 0, ordentlich: 20, eigenwillig: 35 }[note]),
  (i, s, note) => {
    const daneben = { sauber: 0, ordentlich: 7, eigenwillig: 12 }[note];
    return makiHandgriff(i, 'linie', 'schneiden').schnitte.flatMap(() => halbiere(i, s, daneben));
  },
];

/** Aus `frei` mit Vorrat die ersten `anzahl` Handgriffe eines Maki, jeder sauber oder mit der genannten Note. */
export function macheMakiBis(inhalte: Inhalte, spiel: Spiel, anzahl: number, noten: Note[] = []): Ereignis[] {
  return MAKI_HANDGRIFFE.slice(0, anzahl).flatMap((mache, nummer) => {
    const ereignisse = mache(inhalte, spiel, noten[nummer] ?? 'sauber');
    // Nach dem letzten läuft nichts mehr ab.
    if (nummer < MAKI_HANDGRIFFE.length - 1) spiel.vergehen(inhalte.balancing.ablauf.uebergang);
    return ereignisse;
  });
}

/** Ein Spiel, in dem der Handgriff mit der Nummer `nummer` (ab 0) des Maki offen ist. */
export function beimMaki(inhalte: Inhalte, nummer: number): Spiel {
  const spiel = mitMakiVorrat(inhalte);
  macheMakiBis(inhalte, spiel, nummer);
  return spiel;
}

export function macheMaki(inhalte: Inhalte, spiel: Spiel, noten: Note[] = []): Ereignis[] {
  return macheMakiBis(inhalte, spiel, MAKI_HANDGRIFFE.length, noten);
}

/** Ein neues Spiel mit Vorrat, in dem auch Gäste kommen. */
export function mitGaesten(inhalte: Inhalte, zufall = 1): Spiel {
  const { plaetze } = neuerSpielstand(inhalte, zufall);
  const stand = { ...vorrat(inhalte), zufall, plaetze };
  return erzeugeSpiel(inhalte, stand, zufall);
}

/** Lässt so viel Zeit vergehen, bis der Gast auf `platz` sitzt. */
export function bisErSitzt(inhalte: Inhalte, spiel: Spiel, platz = 0): Ereignis[] {
  const { ersterGastNach, hereinkommen, hinsetzen } = inhalte.balancing.gaeste;
  const ereignisse: Ereignis[] = [];
  for (let sekunden = 0; spiel.stand.plaetze[platz]!.zustand !== 'sitzt'; sekunden += 0.1) {
    if (sekunden > 60 + ersterGastNach + hereinkommen + hinsetzen) throw new Error(`an Hocker ${platz} kommt niemand`);
    ereignisse.push(...spiel.vergehen(0.1));
  }
  return ereignisse;
}

/** Wohin der Finger schiebt, damit der Gast auf `platz` bekommt, was er trägt. */
export function beimGast(inhalte: Inhalte, platz: number): Ort {
  return [inhalte.balancing.gaeste.hocker[platz]!.teller[0], 30];
}

/** Wo das erste Stück liegt, das fertig vor dem Chef liegt. */
export function amFertigen(inhalte: Inhalte, spiel: Spiel): Ort {
  return inhalte.rezepte.find((rezept) => rezept.id === spiel.stand.vorDemChef!.rezept)!.fertig.orte[0]!;
}

/** Schiebt das Fertige vor dem Chef zum Gast auf `platz`. */
export function vomChefZu(inhalte: Inhalte, spiel: Spiel, platz: number): Ereignis[] {
  return zug(spiel, amFertigen(inhalte, spiel), beimGast(inhalte, platz));
}

/** Legt das Fertige vor dem Chef auf die Ablage. */
export function aufDieAblage(inhalte: Inhalte, spiel: Spiel): Ereignis[] {
  return legeAb(inhalte, spiel, amFertigen(inhalte, spiel), inhalte.balancing.ablage.ort);
}

/** Schiebt von der Ablage die Sorte des Stücks am Ort `von` zum Gast auf `platz`. */
export function vonDerAblageZu(inhalte: Inhalte, spiel: Spiel, von: Ort, platz: number): Ereignis[] {
  return zug(spiel, von, beimGast(inhalte, platz));
}

/** Zieht, was bei `von` liegt, in den Müll. Hier zählt der Finger. */
export function inDenMuell(inhalte: Inhalte, spiel: Spiel, von: Ort): Ereignis[] {
  return zug(spiel, von, inhalte.balancing.muell.ort);
}

/** Zieht einen frischen Teller vom Stapel an den Hocker `platz`. */
export function stelleTeller(inhalte: Inhalte, spiel: Spiel, platz: number): Ereignis[] {
  const { stapel, hocker } = inhalte.balancing.gaeste;
  return legeAb(inhalte, spiel, stapel.ort, hocker[platz]!.teller);
}

/** Zieht den benutzten Teller von Hocker `platz` auf den Stapel. */
export function raeumeTellerAb(inhalte: Inhalte, spiel: Spiel, platz: number): Ereignis[] {
  const { stapel, hocker } = inhalte.balancing.gaeste;
  return legeAb(inhalte, spiel, hocker[platz]!.teller, stapel.ort);
}

/** Der Tipp auf den Gast. */
export function tippeGast(inhalte: Inhalte, spiel: Spiel, platz: number): Ereignis[] {
  return tippe(spiel, [inhalte.balancing.gaeste.hocker[platz]!.teller[0], 70]);
}
