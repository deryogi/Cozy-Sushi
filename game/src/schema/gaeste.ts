/** Fragen zu den Gästen, auf die Regeln, Ansicht und Eingabe dieselbe Antwort brauchen. */
import { ARBEITSFLAECHE, type Balancing, type Inhalte, type Ort } from './inhalte.ts';
import { type Platz, type Spielstand, type VorDemSpieler, zwischenDurchgaengen } from './spielstand.ts';

/** So stört es nicht, wenn sich zwei Plätze genau berühren. */
const RUNDUNG = 1e-6;
/** Darüber beginnt die Reihe der Gäste. */
const OBERKANTE = ARBEITSFLAECHE.hoehe / 2;

/**
 * `wartet`: Er sitzt und hat gerade nichts zu essen. Sonst wie der Zustand des Platzes, beim Sitzen genauer: Er isst,
 * freut sich oder ist blockiert.
 */
export type Gastlage = Exclude<Platz['zustand'], 'sitzt'> | 'wartet' | 'isst' | 'freut' | 'blockiert';

export function gastlage(platz: Platz): Gastlage {
  if (platz.zustand !== 'sitzt') return platz.zustand;
  return platz.pause?.art ?? (platz.isst ? 'isst' : 'wartet');
}

/**
 * Die Zeilen seiner Bestellung, die noch nicht ganz angekommen sind. `fehlt` braucht er noch, `unterwegs` gleitet schon
 * zu ihm. Die Sprechblase zeigt die Summe. Wer nicht sitzt, hat keine.
 */
export function offeneWuensche(platz: Platz): { rezept: string; fehlt: number; unterwegs: number }[] {
  if (platz.zustand !== 'sitzt') return [];
  return platz.bestellung.flatMap(({ rezept, stuecke }) => {
    const gegeben = platz.stuecke.filter((stueck) => stueck.rezept === rezept && stueck.anteil === null);
    const unterwegs = gegeben.filter(({ ankunftIn }) => ankunftIn > 0).length;
    const fehlt = stuecke - gegeben.length;
    return fehlt + unterwegs > 0 ? [{ rezept, fehlt, unterwegs }] : [];
  });
}

/** So viele Stücke dieser Sorte möchte er noch haben. */
export function fehltNoch(platz: Platz, rezept: string): number {
  return offeneWuensche(platz).find((wunsch) => wunsch.rezept === rezept)?.fehlt ?? 0;
}

/** Nur ein hungriger Gast nimmt etwas an, auch Falsches, und nur mit Teller. */
export function istHungrig(platz: Platz): boolean {
  return offeneWuensche(platz).some(({ fehlt }) => fehlt > 0);
}

/** Vom Loslassen eines falschen Stücks bis zum Ende der Blockade nimmt er nichts an, und seine Sprechblase ist blasser. */
export function nimmtNichtsAn(platz: Platz): boolean {
  if (platz.zustand !== 'sitzt') return false;
  return platz.pause?.art === 'blockiert' || platz.stuecke.some(({ anteil, gegessen }) => anteil !== null && !gegessen);
}

/**
 * Wo Stücke auf dem Teller eines Gasts liegen, ab seiner Mitte. `liegend` nennt das Rezept jedes Stücks, das noch nicht
 * gegessen ist, auch der gleitenden, in der Reihenfolge von `stuecke`. Jedes nimmt den ersten Platz seiner Art, den kein
 * früheres überdeckt. null heißt: Dafür ist kein Platz.
 */
export function tellerorte(
  liegend: readonly string[],
  { rezepte, balancing }: Pick<Inhalte, 'rezepte'> & { balancing: { gaeste: { teller: Pick<Balancing['gaeste']['teller'], 'plaetze'> } } },
): (Ort | null)[] {
  const belegt: { ort: Ort; breite: number; hoehe: number }[] = [];
  return liegend.map((id) => {
    const { sushi, ergibt, fertig } = rezepte.find((rezept) => rezept.id === id)!;
    const { breite } = ergibt;
    const hoehe = (breite * fertig.hoehe) / fertig.breite;
    const frei = ([x, y]: Ort) =>
      belegt.every(({ ort, ...anderes }) => {
        const nebeneinander = Math.abs(x - ort[0]) >= (breite + anderes.breite) / 2 - RUNDUNG;
        return nebeneinander || Math.abs(y - ort[1]) >= (hoehe + anderes.hoehe) / 2 - RUNDUNG;
      });
    const ort = balancing.gaeste.teller.plaetze.find((platz) => platz.sushi === sushi)?.stuecke.find(frei);
    if (!ort) return null;
    belegt.push({ ort, breite, hoehe });
    return ort;
  });
}

/** Was ein Finger bei den Gästen ergreift. `hinstellen` nimmt einen frischen Teller vom Stapel, `abraeumen` den benutzten von `platz`. */
export type Tresengriff = { art: 'kassieren' | 'abraeumen'; platz: number } | { art: 'hinstellen' };

/**
 * Was ein Finger ergreift, der bei `ort` aufsetzt, null wenn bei den Gästen nichts. Kommt mehreres in Frage, gilt das,
 * dessen Mitte in x am nächsten ist. Stapel und Teller reichen in die Arbeitsfläche hinein, dort zählen sie nur zwischen
 * zwei Durchgängen. `engine` lässt mit dieser Frage den Finger zählen, die Regeln handeln danach.
 */
export function griffAmTresen(
  stand: VorDemSpieler & Pick<Spielstand, 'plaetze'>,
  { gaeste }: { gaeste: Pick<Balancing['gaeste'], 'hocker' | 'teller' | 'stapel' | 'abkassieren'> },
  [x, y]: Ort,
): Tresengriff | null {
  const darueber = y > OBERKANTE;
  if (!darueber && !zwischenDurchgaengen(stand)) return null;
  const { hocker, teller, stapel, abkassieren } = gaeste;
  const trifft = ({ breite, von, bis }: { breite: number; von: number; bis: number }, mitte: number) =>
    Math.abs(x - mitte) <= breite / 2 && y >= von && y <= bis;

  const treffer: { griff: Tresengriff; mitte: number }[] = [];
  stand.plaetze.forEach((gast, platz) => {
    const mitte = hocker[platz]!.teller[0];
    if (gast.zustand === 'zahlt' && darueber && trifft({ ...abkassieren, von: OBERKANTE }, mitte)) {
      treffer.push({ griff: { art: 'kassieren', platz }, mitte });
    }
    if (gast.teller === 'benutzt' && trifft(teller.greifen, mitte)) treffer.push({ griff: { art: 'abraeumen', platz }, mitte });
  });
  if (trifft(stapel.greifen, stapel.ort[0])) treffer.push({ griff: { art: 'hinstellen' }, mitte: stapel.ort[0] });
  return treffer.sort((a, b) => Math.abs(x - a.mitte) - Math.abs(x - b.mitte))[0]?.griff ?? null;
}
