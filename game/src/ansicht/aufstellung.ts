/**
 * Was laut Spielstand auf der Arbeitsfläche liegt (Architektur „Was die Ansicht zeigt"). Nur gelesen und
 * zusammengestellt, gerechnet wird keine Regel.
 */
import { type Inhalte, lage, type Ort, type Rezept, type Spielstand } from '../schema/index.ts';

/** Ein Modell in einem Werkstück, mit seinem Versatz zur Mitte des untersten in %B. */
export type Teil = { modell: string; versatz: Ort };

/** Etwas, das an einem Ort liegt: ein Werkstück des Rezepts oder ein einzelnes Modell. `teile` von unten nach oben. */
export type Stueck = { name: string; ort: Ort; teile: Teil[] };

type Ablegen = Extract<Rezept['handgriffe'][number], { geste: 'ablegen' }>;

const einfach = (name: string, ort: Ort, modell = name): Stueck => ({ name, ort, teile: [{ modell, versatz: [0, 0] }] });

/** Alles, was daliegt, in der Reihenfolge, in der eines auf dem anderen liegen kann. */
export function aufstellung(stand: Readonly<Spielstand>, { rezepte, balancing }: Inhalte): Stueck[] {
  const { teller } = balancing.vorDemChef;
  const wo = lage(stand);
  if (wo === 'tellerHinaus') return [einfach(teller.modell, teller.ruheplatz)];
  const arbeit = stand.durchgang ?? stand.vorDemChef;
  if (!arbeit) return [];

  const rezept = rezepte.find(({ id }) => id === arbeit.rezept)!;
  const nummerVon = (id: string) => rezept.handgriffe.findIndex((handgriff) => handgriff.id === id);
  /** Ein Name aus dem Rezept: mit Teilen, wenn er unter `werkstuecke` steht, sonst ein Modell. */
  const benannt = (name: string, ort: Ort): Stueck => {
    const teile = rezept.werkstuecke[name];
    if (!teile) return einfach(name, ort);
    return {
      name,
      ort,
      teile: teile.map(({ modell, fassungNach, versatzNach }) => ({
        modell: fassungNach ? `${modell}-${arbeit.handgriffe[nummerVon(fassungNach)]!.note}` : modell,
        versatz: versatzNach ? arbeit.handgriffe[nummerVon(versatzNach)]!.versatz : [0, 0],
      })),
    };
  };

  if (stand.durchgang) {
    const { handgriffe, zwischenstand } = stand.durchgang;
    const handgriff = rezept.handgriffe[handgriffe.length]!;
    const liegt = handgriff.aufbau.map(({ modell, ort }) => benannt(modell, ort));
    // Das Gekreiste heißt schon wie danach (`wird`): So ist es im nächsten Handgriff als dasselbe Teil zu erkennen.
    if (handgriff.geste === 'kreisen') liegt.push(einfach(handgriff.wird, handgriff.mitte, handgriff.stufen[0]!.modell));
    if (handgriff.geste === 'ablegen') {
      liegt.push(benannt(handgriff.gegenstand, zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start));
    }
    return liegt;
  }

  // Fertiges. Das Schema verlangt: Der letzte Handgriff ist immer `ablegen`.
  const anrichten = rezept.handgriffe.at(-1) as Ablegen;
  const [x, y] = wo === 'bereit' ? teller.ruheplatz : anrichten.ziel;
  const [vx, vy] = arbeit.handgriffe.at(-1)!.versatz;
  return [einfach(teller.modell, [x, y]), benannt(anrichten.gegenstand, [x + vx, y + vy])];
}
