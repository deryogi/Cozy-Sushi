/**
 * Führung, Zielumriss und Markierungen (Design 2.4): was dem Spieler beim offenen Handgriff zeigt, was zu tun ist.
 * Die Bilder kommen aus `grafik`. Hier steht, welche wo und in welcher Höhe liegen (Entscheidung 0011).
 */
import { Group, type PerspectiveCamera, type Scene } from 'three';
import { erzeugeFuehrungsellipse, erzeugeMarkierung, erzeugeZielumriss, type Hinweis } from '../grafik/index.ts';
import { type Inhalte, lage, type Modell, Note, type Ort, type Spielstand } from '../schema/index.ts';
import { offen, type Stueck } from './aufstellung.ts';
import { inDieWelt, streckung } from './umrechnung.ts';

/** So weit schwebt ein Hinweis über der Arbeitshöhe, damit nichts flimmert (Architektur, Regel 3). */
const UEBER = 0.2;

type Form =
  | { art: 'ellipse'; breite: number; hoehe: number }
  | { art: 'umriss'; modelle: string[] }
  /** `nummer` zählt die Markierungen des Rezepts ab 0. */
  | { art: 'markierung'; nummer: number };

/** Ein Hinweis und wo er liegt. */
export type Bild = Form & { ort: Ort };

/**
 * Die Hinweise zum Stand. Alle liegen auf der Arbeitshöhe eines Werkstücks: `stueck` ist seine Stelle in der
 * Aufstellung, und die Höhe ist die seiner Oberseite, wenn es bei `dort` liegt.
 */
export type Fuehrung = { stueck: number; dort: Ort; bilder: Bild[] };

/** null, solange der Spieler nichts tun kann. */
export function fuehrung(stand: Readonly<Spielstand>, inhalte: Inhalte, stuecke: readonly Stueck[]): Fuehrung | null {
  if (lage(stand) !== 'handgriff') return null;
  const { handgriff } = offen(stand, inhalte)!;
  // Was bearbeitet wird, steht zuletzt in der Aufstellung.
  const stueck = stuecke.length - 1;
  const { ort, teile } = stuecke[stueck]!;
  switch (handgriff.geste) {
    case 'kreisen': {
      const { mitte, breite, hoehe } = handgriff;
      return { stueck, dort: ort, bilder: [{ art: 'ellipse', ort: mitte, breite, hoehe }] };
    }
    case 'ablegen': {
      // Der Umriss hat die Höhe, die der Gegenstand nach dem Absinken hat.
      const { ziel } = handgriff;
      return { stueck, dort: ziel, bilder: [{ art: 'umriss', ort: ziel, modelle: teile.map((teil) => teil.modell) }] };
    }
    case 'tippen': {
      const { zwischenstand } = stand.durchgang!;
      const gedrueckt = zwischenstand?.geste === 'tippen' ? zwischenstand.abstaende : [];
      const bilder = handgriff.markierungen.flatMap((markierung, nummer): Bild[] =>
        (gedrueckt[nummer] ?? null) === null ? [{ art: 'markierung', ort: markierung, nummer }] : [],
      );
      return { stueck, dort: ort, bilder };
    }
    default:
      // Linie folgen, Ausstreichen und Rollen kommen mit dem Maki.
      return null;
  }
}

/** Alle Hinweise, die beim Machen dessen vorkommen können, was einen Knopf hat. */
function alleFormen({ rezepte, balancing }: Inhalte): Form[] {
  const machbar = balancing.vorDemChef.knoepfe.map(({ rezept }) => rezepte.find(({ id }) => id === rezept)!);
  return machbar.flatMap((rezept) =>
    rezept.handgriffe.flatMap((handgriff): Form[] => {
      if (handgriff.geste === 'kreisen') return [{ art: 'ellipse', breite: handgriff.breite, hoehe: handgriff.hoehe }];
      if (handgriff.geste === 'tippen') return handgriff.markierungen.map((_, nummer) => ({ art: 'markierung', nummer }));
      if (handgriff.geste !== 'ablegen') return [];
      // Ein Werkstück mit Fassungen gibt es je Note einmal, mit jeweils eigenem Umriss.
      const teile = rezept.werkstuecke[handgriff.gegenstand] ?? [{ modell: handgriff.gegenstand, fassungNach: undefined }];
      const fassungen = teile.reduce<string[][]>(
        (listen, { modell, fassungNach }) =>
          listen.flatMap((liste) =>
            (fassungNach ? Note.options.map((note) => `${modell}-${note}`) : [modell]).map((name) => [...liste, name]),
          ),
        [[]],
      );
      return fassungen.map((modelle) => ({ art: 'umriss', modelle }));
    }),
  );
}

const kennung = (form: Form): string => {
  if (form.art === 'ellipse') return `ellipse ${form.breite} ${form.hoehe}`;
  return form.art === 'umriss' ? `umriss ${form.modelle.join(' ')}` : `markierung ${form.nummer}`;
};

/**
 * Legt die Hinweise in die Szene, in eine eigene Gruppe: Was beim Arbeitsplatz liegt, trägt Werkstücke. Erzeugt
 * wird alles schon hier, denn das dauert spürbar und darf nicht mit dem Finger auf dem Glas passieren. In der
 * Szene liegt nur, was gerade gilt.
 */
export function erzeugeFuehrungen(szene: Scene, kamera: PerspectiveCamera, inhalte: Inhalte, bauplan: (id: string) => Modell) {
  const lager = new Group();
  lager.name = 'hinweise';
  szene.add(lager);
  const vorrat = new Map<string, Group>();

  function erzeuge(form: Form): Hinweis {
    if (form.art === 'ellipse') return erzeugeFuehrungsellipse(form.breite, form.hoehe);
    if (form.art === 'umriss') return erzeugeZielumriss(form.modelle.map(bauplan));
    return erzeugeMarkierung();
  }

  function hole(form: Form): Group {
    let gruppe = vorrat.get(kennung(form));
    if (!gruppe) vorrat.set(kennung(form), (gruppe = new Group().add(erzeuge(form))));
    return gruppe;
  }
  alleFormen(inhalte).forEach(hole);

  return (bilder: readonly Bild[], arbeitshoehe: number): void => {
    lager.clear();
    for (const bild of bilder) {
      const gruppe = hole(bild);
      const hoehe = arbeitshoehe + UEBER;
      const { x, z } = inDieWelt(kamera, bild.ort, hoehe);
      gruppe.position.set(x, hoehe, z);
      gruppe.scale.set(...streckung(kamera, hoehe));
      lager.add(gruppe);
    }
  };
}
