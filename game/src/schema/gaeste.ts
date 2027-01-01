/** Fragen zu den Gästen, auf die Regeln, Ansicht und Eingabe dieselbe Antwort brauchen. */
import { ARBEITSFLAECHE, type Balancing, type Inhalte, type Ort } from './inhalte.ts';
import type { Platz, Spielstand } from './spielstand.ts';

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

/** Nur ein hungriger Gast nimmt etwas an, auch Falsches. */
export function istHungrig(platz: Platz): boolean {
  return offeneWuensche(platz).some(({ fehlt }) => fehlt > 0);
}

/** Vom Loslassen eines falschen Stücks bis zum Ende der Blockade nimmt er nichts an, und seine Sprechblase ist blasser. */
export function nimmtNichtsAn(platz: Platz): boolean {
  if (platz.zustand !== 'sitzt') return false;
  return platz.pause?.art === 'blockiert' || platz.stuecke.some(({ anteil, gegessen }) => anteil !== null && !gegessen);
}

/**
 * Der Spieler käme nur mit falschem Essen weiter: Vor ihm liegt etwas, davon passt nichts auf die Ablage, und keinem Gast
 * fehlt etwas, das vor ihm oder auf der Ablage liegt. Dann winkt kein Gast ab.
 */
export function sitztFest(
  { vorDemChef, ablage, plaetze }: Pick<Spielstand, 'vorDemChef' | 'ablage' | 'plaetze'>,
  { rezepte, balancing }: Pick<Inhalte, 'rezepte'> & { balancing: Pick<Balancing, 'ablage'> },
): boolean {
  if (!vorDemChef) return false;
  const artVon = (id: string) => rezepte.find((rezept) => rezept.id === id)?.sushi;
  const art = artVon(vorDemChef.rezept);
  const passen = balancing.ablage.plaetze.find(({ sushi }) => sushi === art)?.stuecke.length ?? 0;
  if (ablage.filter(({ rezept }) => artVon(rezept) === art).length < passen) return false;
  return ![vorDemChef, ...ablage].some(({ rezept }) => plaetze.some((platz) => fehltNoch(platz, rezept) > 0));
}

/**
 * Der Platz, an dem ein Tipp auf `ort` abkassiert, null wenn keiner. Er liegt immer über der Arbeitsfläche und nur auf
 * einem Gast, der zahlen möchte. `engine` lässt mit dieser Frage den Finger zählen, die Regeln kassieren damit ab.
 */
export function kassierplatz(
  { plaetze }: Pick<Spielstand, 'plaetze'>,
  { gaeste }: { gaeste: Pick<Balancing['gaeste'], 'hocker' | 'abkassieren'> },
  [x, y]: Ort,
): number | null {
  const { breite, bis } = gaeste.abkassieren;
  if (y <= ARBEITSFLAECHE.hoehe / 2 || y > bis) return null;
  const daneben = (platz: number) => Math.abs(x - gaeste.hocker[platz]!.brett[0]);
  const treffer = plaetze.flatMap(({ zustand }, platz) => (zustand === 'zahlt' && daneben(platz) <= breite / 2 ? [platz] : []));
  return treffer.sort((a, b) => daneben(a) - daneben(b))[0] ?? null;
}
