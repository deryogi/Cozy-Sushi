/**
 * Führung, Zielumriss, Markierungen, die Linie zum Schneiden und der Schein um passende Schüsseln (Design 2.4 und
 * 2.9): was dem Spieler zeigt, was zu tun ist. Die Bilder kommen aus `grafik` und `schein`. Hier steht, welche wo und in welcher Höhe
 * liegen (Entscheidung 0011).
 */
import { Group, type PerspectiveCamera, type Scene } from 'three';
import { erzeugeFuehrungsellipse, erzeugeMarkierung, erzeugeZielumriss, type Hinweis } from '../grafik/index.ts';
import {
  type Inhalte,
  lage,
  type Linie,
  type Linienstand,
  type Modell,
  Note,
  type Ort,
  passendePlaetze,
  type Spielstand,
} from '../schema/index.ts';
import { gegenstand, offen, type Stueck } from './aufstellung.ts';
import { GEHOLTES, platzName, zutatVon } from './lager.ts';
import { erzeugeSchein } from './schein.ts';
import { schnittBis } from './schnitt.ts';
import { inDieWelt, streckung } from './umrechnung.ts';
import { UEBER } from './werte.ts';
import { zwischen } from './weg.ts';

/** Die gestrichelte Linie: so viele Striche, jeder so lang in %B (ohne seine runden Enden). */
const STRICHE = { anzahl: 5, laenge: 3 };

type Form =
  | { art: 'ellipse'; breite: number; hoehe: number }
  | { art: 'umriss'; modelle: string[] }
  /** `nummer` zählt die Markierungen des Rezepts ab 0. */
  | { art: 'markierung'; nummer: number }
  /** Ein Strich der Linie zum Schneiden, `drehung` in Grad gegen die Senkrechte. */
  | { art: 'strich'; nummer: number; drehung: number }
  /** Um die Schüssel auf diesem Platz. */
  | { art: 'schein'; platz: number };

/** Ein Hinweis und wo er liegt. Mit `auf` hat er statt der Arbeitshöhe die des ersten Modells dieses Stücks. */
export type Bild = Form & { ort: Ort; auf?: string };

/** `mass` ist das Werkstück, dessen Oberseite die Arbeitshöhe ist, dort wo es für die Hinweise liegt. */
export type Fuehrung = { mass: Stueck | null; bilder: Bild[] };

/** Die passenden Schüsseln leuchten, solange der Spieler eine Zutat einräumt oder beim Handgriff nimmt. */
function leuchtende(stand: Readonly<Spielstand>, inhalte: Inhalte): Bild[] {
  // Ohne bekannte Zutat und ohne Durchgang gibt es nichts zu fragen.
  if (!stand.durchgang && !(stand.geholt && zutatVon(inhalte, stand.geholt.zutat))) return [];
  return passendePlaetze(stand, inhalte).flatMap((platz): Bild[] => {
    const wo = inhalte.balancing.zutatenreihe.plaetze[platz];
    return wo ? [{ art: 'schein', platz, ort: wo.ort, auf: platzName(platz) }] : [];
  });
}

/** Die Striche entlang der Linie. Was schon geschnitten ist, ist nicht mehr gestrichelt. */
function striche({ von, bis, messVon, messBis }: Linie, angeschnitten: Linienstand | null): Bild[] {
  const dy = bis[1] - von[1];
  const dx = bis[0] - von[0];
  const drehung = (Math.atan2(dx, -dy) * 180) / Math.PI;
  const geschnitten = angeschnitten && schnittBis({ von, bis, messVon, messBis }, angeschnitten);
  return Array.from({ length: STRICHE.anzahl }, (_, nummer): Bild => ({
    art: 'strich',
    nummer,
    drehung,
    ort: zwischen(von, bis, (nummer + 0.5) / STRICHE.anzahl),
  })).filter(({ ort }) => !geschnitten || geschnitten.anteil(ort) < geschnitten.von || geschnitten.anteil(ort) > geschnitten.bis);
}

/** null, solange der Spieler nichts tun kann. */
export function fuehrung(stand: Readonly<Spielstand>, inhalte: Inhalte, stuecke: readonly Stueck[]): Fuehrung | null {
  const wo = lage(stand);
  if (wo === 'geholt') {
    const linie = zutatVon(inhalte, stand.geholt!.zutat)?.schneiden?.linie;
    const leuchten = leuchtende(stand, inhalte);
    // Solange noch zu schneiden ist, leuchtet nichts.
    if (!linie || leuchten.length > 0) return { mass: null, bilder: leuchten };
    return { mass: stuecke.find((stueck) => stueck.name === GEHOLTES) ?? null, bilder: striche(linie, stand.geholt!.angeschnitten) };
  }
  if (wo !== 'handgriff') return null;
  const jetzt = offen(stand, inhalte);
  if (!jetzt) return null;
  const { handgriff } = jetzt;
  // Was sonst bearbeitet wird, steht zuletzt in der Aufstellung.
  const zuletzt = stuecke.at(-1)!;
  switch (handgriff.geste) {
    case 'kreisen': {
      const { mitte, breite, hoehe } = handgriff;
      return { mass: zuletzt, bilder: [{ art: 'ellipse', ort: mitte, breite, hoehe }] };
    }
    case 'ablegen': {
      // Der Umriss hat die Höhe, die der Gegenstand nach dem Absinken hat, auch solange er noch in der Schüssel ist.
      const { ziel } = handgriff;
      const dort = gegenstand(stand, inhalte, ziel)!;
      const umriss: Bild = { art: 'umriss', ort: ziel, modelle: dort.teile.map((teil) => teil.modell) };
      return { mass: dort, bilder: [umriss, ...leuchtende(stand, inhalte)] };
    }
    case 'tippen': {
      const { zwischenstand } = stand.durchgang!;
      const gedrueckt = zwischenstand?.geste === 'tippen' ? zwischenstand.abstaende : [];
      const bilder = handgriff.markierungen.flatMap((markierung, nummer): Bild[] =>
        (gedrueckt[nummer] ?? null) === null ? [{ art: 'markierung', ort: markierung, nummer }] : [],
      );
      return { mass: zuletzt, bilder };
    }
    default:
      // Ausstreichen und Rollen kommen mit dem Maki.
      return null;
  }
}

/** Alle Hinweise, die beim Schneiden, Einräumen und bei einem Rezept vorkommen können. */
function alleFormen({ rezepte, zutaten, balancing }: Inhalte): Form[] {
  const vomSchneiden = zutaten.zutaten.flatMap(({ schneiden }) =>
    schneiden ? striche(schneiden.linie, null).map(({ ort: _, ...form }) => form) : [],
  );
  const vomEinraeumen = balancing.zutatenreihe.plaetze.map((_, platz): Form => ({ art: 'schein', platz }));
  const vomSushi = rezepte.flatMap((rezept) =>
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
  return [...vomSchneiden, ...vomEinraeumen, ...vomSushi];
}

const kennung = (form: Form): string => {
  if (form.art === 'ellipse') return `ellipse ${form.breite} ${form.hoehe}`;
  if (form.art === 'umriss') return `umriss ${form.modelle.join(' ')}`;
  if (form.art === 'strich') return `strich ${form.nummer} ${form.drehung}`;
  return form.art === 'schein' ? `schein ${form.platz}` : `markierung ${form.nummer}`;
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
    if (form.art === 'schein') return erzeugeSchein(inhalte.balancing.zutatenreihe.breite);
    // Eine Ellipse ohne Breite ist ein gerader Strich: Für Linien hat `grafik` keinen eigenen Baustein.
    if (form.art === 'strich') return erzeugeFuehrungsellipse(0, STRICHE.laenge);
    return erzeugeMarkierung();
  }

  function hole(form: Form): Group {
    let gruppe = vorrat.get(kennung(form));
    if (!gruppe) {
      vorrat.set(kennung(form), (gruppe = new Group().add(erzeuge(form))));
      if (form.art === 'strich') gruppe.children[0]!.rotation.y = (form.drehung * Math.PI) / 180;
    }
    return gruppe;
  }
  alleFormen(inhalte).forEach(hole);

  return (bilder: readonly Bild[], arbeitshoehe: number, hoeheVon: (stueck: string) => number): void => {
    lager.clear();
    for (const bild of bilder) {
      const gruppe = hole(bild);
      const hoehe = (bild.auf === undefined ? arbeitshoehe : hoeheVon(bild.auf)) + UEBER;
      const { x, z } = inDieWelt(kamera, bild.ort, hoehe);
      gruppe.position.set(x, hoehe, z);
      gruppe.scale.set(...streckung(kamera, hoehe));
      lager.add(gruppe);
    }
  };
}
