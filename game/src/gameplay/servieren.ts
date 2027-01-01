/**
 * Servieren (Design-Dokument 2.7): wer das Gezogene bekommt, wie viele Stücke davon und was das Loslassen ändert.
 * Die Stücke kommen vom Teller vor dem Chef oder von der Ablage.
 */
import { type Ereignis, fehltNoch, type Inhalte, istHungrig, nimmtNichtsAn, type Platz, type Spielstand } from '../schema/index.ts';
import { sushiVon, vomTeller } from './ablage.ts';
import type { Schritt } from './gaeste.ts';

export type Von = Extract<Ereignis, { art: 'gegeben' }>['von'];
type Sitzt = Extract<Platz, { zustand: 'sitzt' }>;

/** Wen der Finger gerade meint, und so viele Stücke gingen an ihn. */
export type Angebot = { platz: number; falsch: boolean; stuecke: number };

const hockerX = (platz: number, { balancing }: Inhalte) => balancing.gaeste.hocker[platz]!.brett[0];

/**
 * Der Hocker, dessen Gast dem Finger bei `x` am nächsten sitzt. Bei gleichem Abstand bleibt es bei `bisher`, ohne
 * das gilt der linke.
 */
export function seiteVon(x: number, bisher: number | null, { plaetze }: Spielstand, inhalte: Inhalte): number {
  const weit = (platz: number) => Math.abs(x - hockerX(platz, inhalte));
  const nah = Math.min(...plaetze.map((_, platz) => weit(platz)));
  const gleiche = plaetze.flatMap((_, platz) => (weit(platz) === nah ? [platz] : []));
  if (bisher !== null && gleiche.includes(bisher)) return bisher;
  return gleiche.sort((a, b) => hockerX(a, inhalte) - hockerX(b, inhalte))[0]!;
}

/** Wem die Sorte gilt, ohne zu fragen, ob er gerade etwas annimmt. `seite` kommt aus `seiteVon`. */
function gemeint(stand: Spielstand, x: number, rezept: string, seite: number, inhalte: Inhalte): number | null {
  const { plaetze } = stand;
  if (!plaetze.some(istHungrig)) return null;
  const fehlt = plaetze.flatMap((platz, nummer) => (fehltNoch(platz, rezept) > 0 ? [nummer] : []));
  if (Math.abs(x) <= inhalte.balancing.gesten.servierenMitte && fehlt.length === 1) return fehlt[0]!;
  if (istHungrig(plaetze[seite]!)) return seite;
  const weit = (platz: number) => Math.abs(x - hockerX(platz, inhalte));
  return fehlt.sort((a, b) => weit(a) - weit(b))[0] ?? null;
}

/** So viele Stücke dieser Art liegen auf seinem Brett noch nicht und passen dazu. */
function freieOrte({ stuecke }: Sitzt, rezept: string, { rezepte, balancing }: Inhalte): number {
  const art = sushiVon(rezept, rezepte);
  const orte = balancing.gaeste.servierbrett.plaetze.find(({ sushi }) => sushi === art)?.stuecke.length ?? 0;
  return orte - stuecke.filter((stueck) => !stueck.gegessen && sushiVon(stueck.rezept, rezepte) === art).length;
}

/**
 * An wen `da` Stücke der Sorte gehen, wenn der Finger bei `x` loslässt, null wenn an niemanden. So viele, wie ihm fehlen.
 */
export function angebot(stand: Spielstand, x: number, rezept: string, da: number, seite: number, inhalte: Inhalte): Angebot | null {
  const nummer = gemeint(stand, x, rezept, seite, inhalte);
  if (nummer === null) return null;
  const platz = stand.plaetze[nummer] as Sitzt;
  const frei = freieOrte(platz, rezept, inhalte);
  const fehlt = fehltNoch(platz, rezept);
  if (nimmtNichtsAn(platz) || frei < 1 || fehlt === 0) return null;
  return { platz: nummer, falsch: false, stuecke: Math.min(fehlt, da, frei) };
}

/** Die Stücke verlassen Teller oder Ablage und gehören ab jetzt dem Gast. Von der Ablage gehen die ältesten. */
export function gib(stand: Spielstand, { platz: nummer, falsch, stuecke: anzahl }: Angebot, rezept: string, von: Von, inhalte: Inhalte): Schritt {
  const { hinuebergleiten } = inhalte.balancing.gaeste;
  const platz = stand.plaetze[nummer] as Sitzt;
  const genommen =
    von === 'teller'
      ? Array.from({ length: anzahl }, () => ({ rezept, qualitaet: stand.vorDemChef!.qualitaet }))
      : stand.ablage.filter((stueck) => stueck.rezept === rezept).slice(0, anzahl);
  const ohne = von === 'teller' ? vomTeller(stand, anzahl) : { ...stand, ablage: stand.ablage.filter((stueck) => !genommen.includes(stueck)) };
  const neue = genommen.map((stueck) => ({ ...stueck, anteil: null, ankunftIn: hinuebergleiten, gegessen: false }));
  return {
    stand: { ...ohne, plaetze: stand.plaetze.map((alt, i) => (i === nummer ? { ...platz, stuecke: [...platz.stuecke, ...neue] } : alt)) },
    ereignisse: [{ art: 'gegeben', platz: nummer, rezept, stuecke: neue.length, von, falsch }],
  };
}
