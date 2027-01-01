/** Hilfen für die Tests der Regeln: sie spielen wie ein Finger. Nicht Teil des Spiels. */
import { type Ereignis, type Inhalte, lage, type Ort, schnitteOffen, type Spiel, Spielstand, type Zutat } from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';

export const NIGIRI = 'lachs-nigiri';

/** Die Schüsseln, in die die Tests einräumen. */
export const REIS_PLATZ = 0;
export const LACHS_PLATZ = 1;

export const schuessel = (inhalte: Inhalte, platz: number): Ort => inhalte.balancing.zutatenreihe.plaetze[platz]!.ort;
export const zutatVon = (inhalte: Inhalte, id: string): Zutat => inhalte.zutaten.zutaten.find((zutat) => zutat.id === id)!;

/** Reis und Lachs je einmal geholt und schon in den Schüsseln. */
export function vorrat(inhalte: Inhalte): Spielstand {
  const stand = neuerSpielstand(inhalte, 1);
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
  andruecken: (_, spiel) => [...tippe(spiel, [-10, 0]), ...tippe(spiel, [10, 0])],
  anrichten: (inhalte, spiel) => legeAb(inhalte, spiel, [0, -26], [0, 16]),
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

/** Aus der Lage `frei` mit Vorrat: ein ganzes Nigiri, alles sauber, bis Ablage und Tür wieder da sind. */
export function macheNigiri(inhalte: Inhalte, spiel: Spiel): void {
  const { ablauf } = inhalte.balancing;
  nimmReis(inhalte, spiel);
  for (const mache of Object.values(HANDGRIFFE)) {
    spiel.vergehen(ablauf.uebergang);
    mache(inhalte, spiel);
  }
  // Mehr als Blüten und Gleiten je dauern: Danach läuft nichts mehr.
  spiel.vergehen(1000);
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
