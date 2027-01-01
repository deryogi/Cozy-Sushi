/**
 * Was laut Spielstand auf der Arbeitsfläche liegt (Architektur „Was die Ansicht zeigt"). Nur gelesen und
 * zusammengestellt, gerechnet wird keine Regel.
 */
import { type Gezogen, type Inhalte, lage, type Ort, type Rezept, type Spielstand } from '../schema/index.ts';

/**
 * Ein Modell in einem Werkstück, mit seinem Versatz zur Mitte des untersten in %B. An `id` ist dasselbe Teil von
 * Bild zu Bild wiederzuerkennen, auch wenn Modell oder Werkstück wechseln. `drehung` in Grad steht nur beim
 * Gekneteten, alles andere liegt quer.
 */
export type Teil = { id: string; modell: string; versatz: Ort; drehung?: number };

/**
 * Etwas, das an einem Ort liegt: ein Werkstück des Rezepts oder ein einzelnes Modell. `teile` von unten nach oben.
 * Von `von` gleitet es herein, wenn es neu dazukommt. `schwebt` heißt: Es hängt am Finger.
 */
export type Stueck = { name: string; ort: Ort; teile: Teil[]; von?: Ort | undefined; schwebt?: boolean };

type Handgriff = Rezept['handgriffe'][number];
type Ablegen = Extract<Handgriff, { geste: 'ablegen' }>;

const einfach = (name: string, ort: Ort, modell = name): Stueck => ({
  name,
  ort,
  teile: [{ id: name, modell, versatz: [0, 0] }],
});

const rezeptVon = ({ rezepte }: Inhalte, id: string): Rezept => rezepte.find((rezept) => rezept.id === id)!;

/** Der offene Handgriff, auch schon im Übergang zu ihm, und sein Rezept. null ohne Durchgang. */
export function offen(stand: Readonly<Spielstand>, inhalte: Inhalte): { rezept: Rezept; handgriff: Handgriff } | null {
  const { durchgang } = stand;
  if (!durchgang) return null;
  const rezept = rezeptVon(inhalte, durchgang.rezept);
  return { rezept, handgriff: rezept.handgriffe[durchgang.handgriffe.length]! };
}

/**
 * Welches Teil unter einem Tipp nachgibt: das oberste des angetippten Werkstücks. Das gilt auch nach dem letzten
 * Tipp, mit dem der Stand schon beim nächsten Handgriff ist. null, wenn gerade nicht getippt wird.
 */
export function angetippt(stand: Readonly<Spielstand>, inhalte: Inhalte): string | null {
  const jetzt = offen(stand, inhalte);
  if (!jetzt) return null;
  const { rezept, handgriff } = jetzt;
  const davor = rezept.handgriffe[stand.durchgang!.handgriffe.length - 1];
  const tippen = handgriff.geste === 'tippen' ? handgriff : davor?.geste === 'tippen' ? davor : null;
  if (!tippen) return null;
  const name = tippen.aufbau[0]!.modell;
  return rezept.werkstuecke[name]?.at(-1)!.modell ?? name;
}

/**
 * Alles, was daliegt, in der Reihenfolge, in der eines auf dem anderen liegen kann. Während eines Handgriffs steht
 * das, was bearbeitet wird, zuletzt. `vorhanden` sagt, welche Modelle es gibt.
 */
export function aufstellung(
  stand: Readonly<Spielstand>,
  inhalte: Inhalte,
  gezogen: Gezogen | null = null,
  vorhanden: (modell: string) => boolean = () => true,
): Stueck[] {
  const { teller } = inhalte.balancing.vorDemChef;
  const wo = lage(stand);
  if (wo === 'tellerHinaus') return [einfach(teller.modell, teller.ruheplatz)];
  const arbeit = stand.durchgang ?? stand.vorDemChef;
  if (!arbeit) return [];

  const rezept = rezeptVon(inhalte, arbeit.rezept);
  const nummerVon = (id: string) => rezept.handgriffe.findIndex((handgriff) => handgriff.id === id);
  /** Ein Name aus dem Rezept: mit Teilen, wenn er unter `werkstuecke` steht, sonst ein Modell. */
  const benannt = (name: string, ort: Ort): Stueck => {
    const teile = rezept.werkstuecke[name];
    if (!teile) return einfach(name, ort);
    return {
      name,
      ort,
      teile: teile.map(({ modell, fassungNach, versatzNach }) => ({
        id: modell,
        modell: fassungNach ? `${modell}-${arbeit.handgriffe[nummerVon(fassungNach)]!.note}` : modell,
        versatz: versatzNach ? arbeit.handgriffe[nummerVon(versatzNach)]!.versatz : [0, 0],
      })),
    };
  };

  if (stand.durchgang) {
    const { handgriffe, zwischenstand } = stand.durchgang;
    const handgriff = rezept.handgriffe[handgriffe.length]!;
    const liegt = handgriff.aufbau.map(({ modell, ort, von }) => ({ ...benannt(modell, ort), von }));
    if (handgriff.geste === 'kreisen') {
      const kreis = zwischenstand?.geste === 'kreisen' ? zwischenstand : { winkel: 0, drehung: 0 };
      // Die letzte erreichte Stufe, deren Modell es gibt. Fehlt eine spätere, bleibt die vorige stehen.
      const stufe =
        handgriff.stufen.findLast(({ ab, modell }) => ab <= kreis.winkel && vorhanden(modell)) ?? handgriff.stufen[0]!;
      // Das Gekreiste heißt schon wie danach (`wird`): So ist es im nächsten Handgriff als dasselbe Teil zu erkennen.
      const reis = { id: handgriff.wird, modell: stufe.modell, versatz: [0, 0] as Ort, drehung: kreis.drehung };
      liegt.push({ name: handgriff.wird, ort: handgriff.mitte, teile: [reis], von: handgriff.von });
    }
    if (handgriff.geste === 'ablegen') {
      const amFinger = gezogen?.was === 'gegenstand' && wo === 'handgriff' ? gezogen.ort : null;
      const liegenGeblieben = zwischenstand?.geste === 'ablegen' ? zwischenstand.ort : handgriff.start;
      const gegenstand = benannt(handgriff.gegenstand, amFinger ?? liegenGeblieben);
      liegt.push({ ...gegenstand, von: undefined, ...(amFinger && { schwebt: true }) });
    }
    return liegt;
  }

  // Fertiges. Das Schema verlangt: Der letzte Handgriff ist immer `ablegen`.
  const anrichten = rezept.handgriffe.at(-1) as Ablegen;
  const [x, y] = wo === 'bereit' ? teller.ruheplatz : anrichten.ziel;
  const [vx, vy] = arbeit.handgriffe.at(-1)!.versatz;
  return [einfach(teller.modell, [x, y]), benannt(anrichten.gegenstand, [x + vx, y + vy])];
}
