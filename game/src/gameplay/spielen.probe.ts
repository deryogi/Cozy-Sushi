/** Hilfen für die Tests der Regeln: sie spielen wie ein Finger. Nicht Teil des Spiels. */
import { type Ereignis, type Inhalte, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';

export const NIGIRI = 'lachs-nigiri';

/** Ein neues Spiel, in dem der erste Handgriff schon offen ist. */
export function begonnen(inhalte: Inhalte): Spiel {
  const spiel = erzeugeSpiel(inhalte, null, 1);
  spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI });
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
  'fisch-auflegen': (inhalte, spiel) => legeAb(inhalte, spiel, [0, -30], [0, 10]),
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

/** Aus der Lage `frei`: ein ganzes Nigiri, alles sauber, bis der Teller am Ruheplatz steht. */
export function macheNigiri(inhalte: Inhalte, spiel: Spiel): void {
  const { ablauf } = inhalte.balancing;
  spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI });
  for (const mache of Object.values(HANDGRIFFE)) {
    spiel.vergehen(ablauf.uebergang);
    mache(inhalte, spiel);
  }
  // Mehr als Blüten und Gleiten je dauern: Danach läuft nichts mehr.
  spiel.vergehen(1000);
}

/** Ein neues Spiel, in dem das erste Nigiri fertig vor dem Chef liegt. */
export function bereit(inhalte: Inhalte): Spiel {
  const spiel = erzeugeSpiel(inhalte, null, 1);
  macheNigiri(inhalte, spiel);
  return spiel;
}

/** Wie beim Laden: Der Stand geht durch JSON und muss das Schema bestehen. Wirft sonst. */
export function geladen(spiel: Spiel): Spielstand {
  return Spielstand.parse(JSON.parse(JSON.stringify(spiel.stand)));
}
