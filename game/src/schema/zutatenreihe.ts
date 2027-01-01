/** Fragen an Stand und Daten, auf die Regeln und Ansicht dieselbe Antwort brauchen: was noch zu schneiden ist, was wohin passt. */
import { type Balancing, type Inhalte, nimmtZutat, type Rezept, type Zutat } from './inhalte.ts';
import { lage, type Spielstand } from './spielstand.ts';

type Reihe = Spielstand['zutatenreihe'];
type Bedarf = Rezept['zutaten'][number];
type Plaetze = Balancing['zutatenreihe']['plaetze'];

/** So viele Schnitte fehlen der geholten Zutat noch. Bei 0 lässt sie sich einräumen. */
export function schnitteOffen({ schnitte }: NonNullable<Spielstand['geholt']>, { holen, schneiden }: Zutat): number {
  return schneiden ? holen - 1 - schnitte : 0;
}

/**
 * In welche Plätze sich die Zutat einräumen lässt. Liegt schon etwas von ihr in der Reihe, kommt nur dieser Platz in
 * Frage, sonst der, der ihr allein gehört, und ohne einen solchen jede leere Schüssel. Geschnittenes muss ganz hineinpassen, alles andere füllt auf. Ohne Platz lässt sie sich nicht holen.
 */
export function nimmtAuf(reihe: Reihe, { id, holen, fasst, schneiden }: Zutat, plaetze: Plaetze): number[] {
  const belegter = reihe.findIndex((inhalt) => inhalt?.zutat === id);
  if (belegter < 0) {
    const gehoert = plaetze.some(({ nur }) => nur === id) ? id : undefined;
    return reihe.flatMap((inhalt, platz) => (!inhalt && plaetze[platz]?.nur === gehoert ? [platz] : []));
  }
  const { menge } = reihe[belegter]!;
  return (schneiden ? menge + holen <= fasst : menge < fasst) ? [belegter] : [];
}

/**
 * Das Rezept, dessen Handgriffe für den Durchgang gelten. Solange die Sorte offen ist, ist es das erste seiner Art: Bis
 * dahin sind die Handgriffe aller Sorten einer Art gleich.
 */
export function rezeptDesDurchgangs(
  { sushi, rezept }: Pick<NonNullable<Spielstand['durchgang']>, 'sushi' | 'rezept'>,
  rezepte: readonly Rezept[],
): Rezept {
  return rezepte.find((eintrag) => (rezept === null ? eintrag.sushi === sushi : eintrag.id === rezept))!;
}

/**
 * Welche Plätze der Zutatenreihe jetzt dran sind:
 * - `geholt`, sobald nichts mehr zu schneiden ist: wohin die Zutat darf.
 * - `handgriff`: woraus der Spieler nehmen darf, was dieser Handgriff braucht. Liegt es schon da, keiner mehr.
 * - `frei`: womit ein Sushi beginnt, für das alles daliegt.
 */
export function passendePlaetze(
  stand: Pick<Spielstand, 'zutatenreihe' | 'regalOffen' | 'geholt' | 'durchgang' | 'vorDemChef' | 'ablauf'>,
  { rezepte, zutaten, balancing }: Pick<Inhalte, 'rezepte' | 'zutaten'> & { balancing: Pick<Balancing, 'zutatenreihe'> },
): number[] {
  const { zutatenreihe, geholt, durchgang } = stand;
  const reicht = ({ zutat, menge }: Bedarf) => zutatenreihe.some((inhalt) => inhalt?.zutat === zutat && inhalt.menge >= menge);
  const plaetzeMit = (gesucht: Bedarf[]) =>
    zutatenreihe.flatMap((inhalt, platz) => (gesucht.some((bedarf) => bedarf.zutat === inhalt?.zutat && reicht(bedarf)) ? [platz] : []));

  switch (lage(stand)) {
    case 'geholt': {
      const zutat = zutaten.zutaten.find(({ id }) => id === geholt!.zutat)!;
      return schnitteOffen(geholt!, zutat) > 0 ? [] : nimmtAuf(zutatenreihe, zutat, balancing.zutatenreihe.plaetze);
    }
    case 'handgriff': {
      const { sushi, rezept: sorte, handgriffe, zwischenstand } = durchgang!;
      // Was aus der Reihe kommt, liegt entweder noch darin oder der Handgriff hat damit begonnen.
      if (zwischenstand) return [];
      const moeglich = rezepte.filter((rezept) => (sorte === null ? rezept.sushi === sushi : rezept.id === sorte));
      return plaetzeMit(
        moeglich.flatMap((rezept) => {
          const handgriff = rezept.handgriffe[handgriffe.length];
          const zutat = handgriff ? nimmtZutat(handgriff) : null;
          return rezept.zutaten.filter((bedarf) => bedarf.zutat === zutat);
        }),
      );
    }
    case 'frei':
      return plaetzeMit(rezepte.filter((rezept) => rezept.zutaten.every(reicht)).map((rezept) => rezept.zutaten[0]!));
    default:
      return [];
  }
}
