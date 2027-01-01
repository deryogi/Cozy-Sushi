/**
 * Sprechblase, fliegendes Pfötchen und Herz (B-140): flache Bilder wie die Hinweise, unbeleuchtet, ohne Schatten
 * und nur von einer Seite zu sehen, so spiegeln sie sich nicht im Lack.
 *
 * Jedes Netz liegt in der Ebene z = 0, x nach rechts, y nach oben, Maße in %B, Vorderseite nach +z. `ansicht` stellt
 * es mit `quaternion.copy(kamera.quaternion)` genau zur Kamera und skaliert es auf %B in seiner Entfernung.
 * Es liegt immer über der Szene (ohne Tiefenprüfung), nur die Hilfe-Hand liegt noch darüber.
 */
import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshBasicMaterial } from 'three';
import { ladeModell, palette } from '../engine/index.ts';
import type { Hinweis } from './hinweise.ts';

/** Eine Zeile der Sprechblase. `bild` ist ein Modell aus einer Lage, `zahl` eine ganze Zahl ab 0. */
export type Blasenzeile = { bild: string; zahl?: number };

const REIHENFOLGE = { blase: 15, bild: 16 };
const PFOETCHEN = 'bild-pfoetchen';
/** Vor diesen Bildern steht das Zeichen, dahinter die Zahl (Beträge). Bei allen anderen zuerst die Zahl (Stücke). */
const ZEICHEN_ZUERST = [PFOETCHEN, 'bild-herz'];

const HELL = 'porzellan-rand';
const DUNKEL = 'nacht';
const LEUCHTEN = 'laterne';

/** Ziffern 3 breit und 5 hoch, Zeilen von oben nach unten. */
const ZIFFERN = [
  ['###', '#.#', '#.#', '#.#', '###'],
  ['.#.', '##.', '.#.', '.#.', '###'],
  ['###', '..#', '###', '#..', '###'],
  ['###', '..#', '.##', '..#', '###'],
  ['#.#', '#.#', '###', '..#', '..#'],
  ['###', '#..', '###', '..#', '###'],
  ['###', '#..', '###', '#.#', '###'],
  ['###', '..#', '..#', '.#.', '.#.'],
  ['###', '#.#', '###', '#.#', '###'],
  ['###', '#.#', '###', '..#', '###'],
];

/** Ein einfarbiges Rechteck in %B. Was später in der Liste steht, liegt oben. */
type Flaeche = { links: number; rechts: number; unten: number; oben: number; farbe: string };

const flaeche = (links: number, unten: number, breite: number, hoehe: number, farbe: string): Flaeche => ({
  links,
  rechts: links + breite,
  unten,
  oben: unten + hoehe,
  farbe,
});

/**
 * Macht aus übereinanderliegenden Rechtecken ein Netz, in dem sich nichts überdeckt: Sonst schiene beim
 * Ausblenden (`material.opacity`) das Untere durch das Obere.
 */
function netz(name: string, flaechen: readonly Flaeche[], reihenfolge: number): Hinweis {
  const kanten = (werte: number[]) => [...new Set(werte.map((wert) => Math.round(wert * 1000) / 1000))].sort((a, b) => a - b);
  const xs = kanten(flaechen.flatMap((f) => [f.links, f.rechts]));
  const ys = kanten(flaechen.flatMap((f) => [f.unten, f.oben]));
  const orte: number[] = [];
  const farben: number[] = [];
  const index: number[] = [];
  const werte = new Map<string, number[]>();
  const wert = (farbname: string) => {
    let rgb = werte.get(farbname);
    if (!rgb) werte.set(farbname, (rgb = [...new Color(palette.farben[farbname]!.farbe).toArray(), 1]));
    return rgb;
  };
  for (let zeile = 0; zeile + 1 < ys.length; zeile++) {
    const [unten, oben] = [ys[zeile]!, ys[zeile + 1]!];
    const y = (unten + oben) / 2;
    const quer = flaechen.filter((f) => y > f.unten && y < f.oben);
    const reihe = xs.slice(0, -1).map((links, i) => {
      const x = (links + xs[i + 1]!) / 2;
      return quer.findLast((f) => x > f.links && x < f.rechts)?.farbe;
    });
    for (let spalte = 0; spalte < reihe.length; ) {
      const farbe = reihe[spalte];
      let ende = spalte + 1;
      while (ende < reihe.length && reihe[ende] === farbe) ende++;
      if (farbe) {
        const start = orte.length / 3;
        const [links, rechts] = [xs[spalte]!, xs[ende]!];
        orte.push(links, unten, 0, rechts, unten, 0, rechts, oben, 0, links, oben, 0);
        for (let ecke = 0; ecke < 4; ecke++) farben.push(...wert(farbe));
        index.push(start, start + 1, start + 2, start, start + 2, start + 3);
      }
      spalte = ende;
    }
  }
  const geometrie = new BufferGeometry();
  geometrie.setAttribute('position', new Float32BufferAttribute(orte, 3));
  geometrie.setAttribute('color', new Float32BufferAttribute(farben, 4));
  geometrie.setIndex(index);
  const material = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, depthTest: false });
  const ergebnis = new Mesh(geometrie, material);
  ergebnis.name = name;
  ergebnis.renderOrder = reihenfolge;
  return ergebnis;
}

/** Ein Bild aus einem Modell mit einer Lage: je Zeichen die Farbe aus der Palette. */
function raster(modell: string): (string | undefined)[][] {
  const { schichten, farben } = ladeModell(modell);
  return schichten[0]!.map((zeile) => [...zeile].map((zeichen) => farben[zeichen]));
}

/** Ein Raster mit der linken unteren Ecke bei (x, y) und Quadraten der Kante `feld`. */
function male(bild: (string | undefined)[][], x: number, y: number, feld: number, farbe?: string): Flaeche[] {
  return bild.flatMap((zeile, k) =>
    zeile.flatMap((eigen, i) => (eigen ? [flaeche(x + i * feld, y + (bild.length - 1 - k) * feld, feld, feld, farbe ?? eigen)] : [])),
  );
}

/** Dunkler Rand um alles, was gemalt ist. So hebt sich auch der Reis vom hellen Grund ab. */
const saum = (flaechen: readonly Flaeche[], dick: number): Flaeche[] =>
  flaechen.map((f) => ({
    links: f.links - dick,
    rechts: f.rechts + dick,
    unten: f.unten - dick,
    oben: f.oben + dick,
    farbe: DUNKEL,
  }));

/** Eine runde Münze um (0, y) aus Streifen, in Stufen wie die Würfel. */
function scheibe(y: number, radius: number, stufe: number, farbe: string): Flaeche[] {
  const reihen = Math.round(radius / stufe);
  return Array.from({ length: 2 * reihen }, (_, n) => {
    const unten = (n - reihen) * stufe;
    const halb = Math.round(Math.sqrt(radius ** 2 - (unten + stufe / 2) ** 2) / stufe) * stufe;
    return flaeche(-halb, y + unten, 2 * halb, stufe, farbe);
  });
}

/** Die Münze mit dem Pfötchen-Zeichen um (0, y), `durchmesser` in %B. */
function muenze(y: number, durchmesser: number): Flaeche[] {
  const radius = durchmesser / 2;
  const stufe = durchmesser / 16;
  const zeichen = raster(PFOETCHEN);
  const feld = (durchmesser * 0.74) / zeichen.length;
  return [
    ...scheibe(y, radius, stufe, DUNKEL),
    ...scheibe(y, radius - stufe / 2, stufe / 2, 'muenze'),
    ...male(zeichen, (-zeichen[0]!.length * feld) / 2, y - (zeichen.length * feld) / 2, feld, DUNKEL),
  ];
}

/** Maße der Blase in %B, samt Zipfel. */
const BLASE = { breite: 16, hoehe: 14, zipfel: 2 };
/** Platz im Inneren: die Breite, die Höhe einer Zeile allein und die von zweien, dazu ihr Abstand. */
const INNEN = { breite: 13.2, einzeln: 6, doppelt: 4.7, abstand: 0.7 };

/** Der Umriss der Blase, um `rand` nach innen gezogen, mit Ecken in Stufen. Ihre Spitze liegt im Ursprung. */
function umriss(rand: number, farbe: string): Flaeche[] {
  const { breite, hoehe, zipfel } = BLASE;
  const koerper = hoehe - zipfel;
  // Zwei Stufen je Ecke, dazwischen das volle Maß.
  const stufen = [2, 1].map((einzug, n) => ({ einzug, ab: n }));
  const ecken = stufen.flatMap(({ einzug, ab }) => [
    flaeche(-breite / 2 + einzug + rand, zipfel + ab + rand, breite - 2 * (einzug + rand), 1, farbe),
    flaeche(-breite / 2 + einzug + rand, hoehe - ab - 1 - rand, breite - 2 * (einzug + rand), 1, farbe),
  ]);
  return [
    flaeche(-breite / 2 + rand, zipfel + 2 + rand, breite - 2 * rand, koerper - 4 - 2 * rand, farbe),
    ...ecken,
    // Der Zipfel, zwei Stufen.
    flaeche(-2 + rand, 1 + rand, 4 - 2 * rand, 1 + 2 * rand, farbe),
    flaeche(-1 + rand, rand, 2 - 2 * rand, 1 + rand, farbe),
  ];
}

type Teil = { bild: (string | undefined)[][]; breite: number; hoehe: number; feld: number };

const teil = (bild: (string | undefined)[][], hoehe: number): Teil => {
  const feld = hoehe / bild.length;
  return { bild, breite: bild[0]!.length * feld, hoehe, feld };
};

/** Die Zahl als Bild, eine Spalte Abstand zwischen den Ziffern. */
const ziffern = (zahl: number): (string | undefined)[][] =>
  Array.from({ length: 5 }, (_, k) =>
    [...String(zahl)]
      .map((ziffer) => ZIFFERN[Number(ziffer)]![k]!)
      .join('.')
      .split('')
      .map((zeichen) => (zeichen === '#' ? DUNKEL : undefined)),
  );

/** Die Zeilen mit Zahl, in zwei Spalten untereinander, mittig um (0, mitte). */
function zeilenBild(zeilen: readonly Blasenzeile[], mitte: number): Flaeche[] {
  const hoehe = zeilen.length > 1 ? INNEN.doppelt : INNEN.einzeln;
  const paare = zeilen.map(({ bild, zahl }) => {
    const pixel = raster(bild);
    // Zeichen und Bilder füllen die Zeile, beim Zeichen samt Überstand des Strichs. Stückbilder sind breiter als hoch.
    const bildteil = teil(bild === PFOETCHEN ? pixel.map((zeile) => zeile.map((f) => f && DUNKEL)) : pixel, hoehe);
    const zahlteil = zahl === undefined ? undefined : teil(ziffern(zahl), hoehe * 0.9);
    const zuerstBild = ZEICHEN_ZUERST.includes(bild);
    return { bild, links: zuerstBild ? bildteil : zahlteil, rechts: zuerstBild ? zahlteil : bildteil };
  });
  const spalte = (seite: 'links' | 'rechts') => Math.max(0, ...paare.map((paar) => paar[seite]?.breite ?? 0));
  const [links, rechts] = [spalte('links'), spalte('rechts')];
  const luecke = links && rechts ? hoehe / 5 : 0;
  const gesamt = links + luecke + rechts;
  // Passt es nicht in die Breite (dreistellige Beträge), wird alles gemeinsam kleiner.
  const faktor = Math.min(1, INNEN.breite / gesamt);
  const schritt = hoehe + INNEN.abstand;
  return paare.flatMap((paar, n) => {
    const zeilenmitte = mitte + ((paare.length - 1) / 2 - n) * schritt * faktor;
    const setze = (stueck: Teil | undefined, x: number, breite: number): Flaeche[] => {
      if (!stueck) return [];
      const flaechen = male(
        stueck.bild,
        (x + (breite - stueck.breite) / 2) * faktor,
        zeilenmitte - (stueck.hoehe / 2) * faktor,
        stueck.feld * faktor,
      );
      // Nur bunte Bilder brauchen den Saum, Zeichen und Ziffern sind selbst dunkel.
      const bunt = stueck.bild.some((zeile) => zeile.some((farbe) => farbe && farbe !== DUNKEL));
      return bunt ? [...saum(flaechen, 0.3), ...flaechen] : flaechen;
    };
    const anfang = -gesamt / 2;
    return [...setze(paar.links, anfang, links), ...setze(paar.rechts, anfang + links + luecke, rechts)];
  });
}

/**
 * Die Sprechblase, 16 × 14 samt Zipfel, Ursprung an seiner Spitze. Höchstens zwei Zeilen, von oben nach unten.
 * Eine Zeile nur mit dem Pfötchen ohne Zahl zeigt eine Münze: Der Gast möchte zahlen. `leuchtet` gibt ihr einen
 * breiten hellen Rand. Blass macht sie `ansicht` über `material.opacity`.
 */
export function erzeugeSprechblase(zeilen: readonly Blasenzeile[], leuchtet = false): Hinweis {
  if (zeilen.length < 1 || zeilen.length > 2) throw new Error(`Eine Sprechblase hat 1 oder 2 Zeilen, nicht ${zeilen.length}`);
  const rand = leuchtet ? 1 : 0.5;
  const mitte = BLASE.zipfel + (BLASE.hoehe - BLASE.zipfel) / 2;
  const zahlt = zeilen.length === 1 && zeilen[0]!.bild === PFOETCHEN && zeilen[0]!.zahl === undefined;
  const inhalt = zahlt ? muenze(mitte, 9.5) : zeilenBild(zeilen, mitte);
  return netz('sprechblase', [...umriss(0, leuchtet ? LEUCHTEN : DUNKEL), ...umriss(rand, HELL), ...inhalt], REIHENFOLGE.blase);
}

/** Durchmesser der fliegenden Münze und Kante eines Bildpunkts der übrigen Bilder, in %B. */
const FLIEGT = { muenze: 7, feld: 0.75 };

/**
 * Ein einzelnes flaches Bild, Ursprung in der Mitte: fliegendes Pfötchen, Herz. Das Pfötchen kommt als Münze,
 * das bloße Zeichen wäre vor dem Dunkel nicht zu sehen. Alle anderen haben einen dunklen Saum.
 */
export function erzeugeBild(modell: string): Hinweis {
  if (modell === PFOETCHEN) return netz(modell, muenze(0, FLIEGT.muenze), REIHENFOLGE.bild);
  const bild = raster(modell);
  const { feld } = FLIEGT;
  const flaechen = male(bild, (-bild[0]!.length * feld) / 2, (-bild.length * feld) / 2, feld);
  return netz(modell, [...saum(flaechen, 0.35), ...flaechen], REIHENFOLGE.bild);
}
