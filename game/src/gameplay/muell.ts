/**
 * Der Müll (Design-Dokument 2.7): wann der Finger über ihm ist, woran er Angefangenes und Geholtes greift und was danach
 * fehlt. Was verarbeitet oder geholt war, wird nie erstattet.
 */
import {
  type Handgriff,
  type Inhalte,
  nimmtZutat,
  type Ort,
  rezeptDesDurchgangs,
  type Spielstand,
  type Zutat,
} from '../schema/index.ts';
import { sushiVon } from './ablage.ts';
import { abstand } from './geometrie.ts';
import { entnommen } from './zutaten.ts';

/** Was weggeworfen werden kann, mit dem, woher es kommt. */
export type Abfall =
  | { was: 'fertiges' | 'geholtes' | 'angefangenes' }
  | { was: 'vorrat'; rezept: string }
  | { was: 'zutat'; platz: number };

/** Gemessen wird der Finger, nicht das Schwebende. */
export function ueberMuell(finger: Ort, { balancing }: Pick<Inhalte, 'balancing'>): boolean {
  return abstand(finger, balancing.muell.ort) <= balancing.muell.fangbereich;
}

/** Wo beim offenen Handgriff etwas liegt. Was noch in der Schüssel ist, gehört nicht dazu. */
function teileBeim(handgriff: Handgriff, { zwischenstand }: NonNullable<Spielstand['durchgang']>): Ort[] {
  const aufbau = handgriff.aufbau.map(({ ort }) => ort);
  switch (handgriff.geste) {
    case 'ablegen':
      if ('zutat' in handgriff.start) return aufbau;
      return [...aufbau, zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start];
    case 'kreisen':
      return [...aufbau, handgriff.mitte];
    case 'rollen':
      return [...aufbau, handgriff.kante];
    case 'linie': {
      const fertig = zwischenstand?.geste === 'linie' ? zwischenstand.abstaende.length : 0;
      return [...aufbau, ...handgriff.schnitte[fertig]!.orte];
    }
    default:
      return aufbau;
  }
}

/** Greift ein Finger, der bei `finger` aufsetzt, das angefangene Sushi? */
export function greiftAngefangenes(
  finger: Ort,
  durchgang: NonNullable<Spielstand['durchgang']>,
  handgriff: Handgriff,
  radius: number,
): boolean {
  return teileBeim(handgriff, durchgang).some((teil) => abstand(finger, teil) <= radius);
}

/** Greift er eine geholte Zutat, die noch zu schneiden ist: den Block, die Scheiben oder das Brett darunter? */
export function greiftFilet(finger: Ort, { unterlage, schneiden }: Zutat, radius: number): boolean {
  return [unterlage.ort, schneiden!.block.ort, schneiden!.faecher.ort].some((teil) => abstand(finger, teil) <= radius);
}

/** Liegt schon etwas auf dem Blatt, ist die ganze Menge verbraucht. */
function ohneAngefangenes(stand: Spielstand, { rezepte }: Inhalte): Spielstand {
  const durchgang = stand.durchgang!;
  const weg = { ...stand, durchgang: null };
  const { zwischenstand } = durchgang;
  if (zwischenstand?.geste !== 'ausstreichen' || !zwischenstand.bedeckt.length) return weg;
  const rezept = rezeptDesDurchgangs(durchgang, rezepte);
  const zutat = nimmtZutat(rezept.handgriffe[durchgang.handgriffe.length]!);
  const platz = stand.zutatenreihe.findIndex((inhalt) => inhalt?.zutat === zutat);
  const { menge } = rezept.zutaten.find((bedarf) => bedarf.zutat === zutat)!;
  return { ...weg, zutatenreihe: entnommen(stand.zutatenreihe, platz, menge) };
}

/** Wie viele Stücke auf dem Platz der Ablage liegen, zu dem die Sorte gehört. */
export function aufDemselbenPlatz({ ablage }: Spielstand, rezept: string, { rezepte }: Inhalte): number {
  const art = sushiVon(rezept, rezepte);
  return ablage.filter((stueck) => sushiVon(stueck.rezept, rezepte) === art).length;
}

/** Der Stand, nachdem alles weg ist, was an derselben Stelle lag. */
export function ohne(stand: Spielstand, abfall: Abfall, inhalte: Inhalte): Spielstand {
  const { rezepte } = inhalte;
  switch (abfall.was) {
    case 'fertiges':
      return { ...stand, vorDemChef: null };
    case 'vorrat': {
      const art = sushiVon(abfall.rezept, rezepte);
      return { ...stand, ablage: stand.ablage.filter((stueck) => sushiVon(stueck.rezept, rezepte) !== art) };
    }
    case 'zutat':
      return { ...stand, zutatenreihe: stand.zutatenreihe.map((inhalt, i) => (i === abfall.platz ? null : inhalt)) };
    case 'geholtes':
      return { ...stand, geholt: null };
    case 'angefangenes':
      return ohneAngefangenes(stand, inhalte);
  }
}
