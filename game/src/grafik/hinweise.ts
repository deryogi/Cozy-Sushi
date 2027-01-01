/**
 * Führungen, Zielumriss, Markierungen und Hilfe-Hand (B-135): flache Bilder aus kleinen Quadraten, die über der
 * Arbeitsfläche liegen. Sie sind Hinweise und kein Teil der Szene: Sie sind unbeleuchtet, werfen keinen Schatten,
 * leuchten nicht (die Farben bleiben unter der Schwelle des Glow) und spiegeln sich nicht im Lack. Dafür genügt,
 * dass ihre Flächen nur nach oben zeigen: Die Kamera des Spiegelbilds schaut von unten und sieht nichts davon.
 * Als Spiegelbild läge eine zweite, versetzte Linie im Lack, denn die Hinweise schweben in Höhe des Werkstücks.
 *
 * Jeder Baustein ist ein Netz in der waagerechten Ebene y = 0, seine Maße sind %B. `ansicht` legt es in eine
 * `Group`, stellt diese auf die Arbeitshöhe und streckt sie wie ein Werkstück (Entscheidung 0011).
 */
import { BufferGeometry, Color, Float32BufferAttribute, Mesh, MeshBasicMaterial } from 'three';
import { ladeModell, palette } from '../engine/index.ts';
import type { Modell } from '../schema/index.ts';

/** `material.opacity` ist die Sichtbarkeit von 0 bis 1. Jedes Netz hat sein eigenes Material. */
export type Hinweis = Mesh<BufferGeometry, MeshBasicMaterial>;

/** Feinheit der Quadrate in %B. Der dunkle Saum ist eines breit. */
const FEIN = 0.5;
const HELL = 'porzellan-rand';
const DUNKEL = 'nacht';
/** Wie deckend die Farben sind. Die Hand ist durchscheinend, damit man das Ziel unter ihr erkennt. */
const DECKUNG = { strich: 0.9, saum: 0.7 };
const DECKUNG_HAND = { strich: 0.6, saum: 0.75 };
/** Nach der Lackschicht (0), sonst läge sie über den Hinweisen. Die Hand liegt über allem. */
const REIHENFOLGE = { fuehrung: 10, hand: 20 };
/** Das Modell, dessen eine Lage das Bild der Hand ist. */
const HAND = 'hilfe-hand';

type Art = 'strich' | 'saum';
/** Was an der Stelle (x, z) liegt, in %B. z wächst zum Spieler. */
type Bild = (x: number, z: number) => Art | null;
/** Gilt etwas an der Stelle (x, z)? Gefragt wird nur an Mitten von Quadraten. */
type Frage = (x: number, z: number) => boolean;

/** Eine Zahl je Quadratmitte, eindeutig für jedes Maß, das in %B vorkommt. */
const stelle = (x: number, z: number) => x * 1e6 + z;

/** Merkt sich je Quadrat die Antwort, damit jedes nur einmal rechnet. */
function gemerkt(frage: Frage): Frage {
  const antworten = new Map<number, boolean>();
  return (x, z) => {
    let antwort = antworten.get(stelle(x, z));
    if (antwort === undefined) antworten.set(stelle(x, z), (antwort = frage(x, z)));
    return antwort;
  };
}

/**
 * Macht aus einem Bild im Rechteck ±halbeBreite × ±halbeTiefe ein flaches Netz. Gleiche Quadrate einer Zeile
 * werden zu einem Rechteck.
 */
function netz(
  name: string,
  bild: Bild,
  halbeBreite: number,
  halbeTiefe: number,
  deckung: Record<Art, number>,
  reihenfolge: number,
): Hinweis {
  const farben: Record<Art, number[]> = {
    strich: [...new Color(palette.farben[HELL]!.farbe).toArray(), deckung.strich],
    saum: [...new Color(palette.farben[DUNKEL]!.farbe).toArray(), deckung.saum],
  };
  const orte: number[] = [];
  const farbe: number[] = [];
  const index: number[] = [];
  const spalten = Math.ceil(halbeBreite / FEIN);
  const zeilen = Math.ceil(halbeTiefe / FEIN);
  for (let zeile = -zeilen; zeile < zeilen; zeile++) {
    const reihe = Array.from({ length: 2 * spalten }, (_, n) => bild((n - spalten + 0.5) * FEIN, (zeile + 0.5) * FEIN));
    for (let spalte = -spalten; spalte < spalten; ) {
      const art = reihe[spalte + spalten];
      let ende = spalte + 1;
      while (ende < spalten && reihe[ende + spalten] === art) ende++;
      if (art) {
        const start = orte.length / 3;
        const [links, rechts, hinten, vorn] = [spalte * FEIN, ende * FEIN, zeile * FEIN, (zeile + 1) * FEIN];
        orte.push(links, 0, hinten, links, 0, vorn, rechts, 0, vorn, rechts, 0, hinten);
        for (let ecke = 0; ecke < 4; ecke++) farbe.push(...farben[art]);
        index.push(start, start + 1, start + 2, start, start + 2, start + 3);
      }
      spalte = ende;
    }
  }
  const geometrie = new BufferGeometry();
  geometrie.setAttribute('position', new Float32BufferAttribute(orte, 3));
  geometrie.setAttribute('color', new Float32BufferAttribute(farbe, 4));
  geometrie.setIndex(index);
  // Einseitig (`FrontSide`), siehe oben.
  const material = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  const ergebnis = new Mesh(geometrie, material);
  ergebnis.name = name;
  ergebnis.renderOrder = reihenfolge;
  return ergebnis;
}

/** Legt um die hellen Stellen den dunklen Saum. So heben sie sich auch von Reis, Lachs und hellem Holz ab. */
function gesaeumt(frage: Frage): Bild {
  const hell = gemerkt(frage);
  const nachbarn = [-FEIN, 0, FEIN];
  return (x, z) => {
    if (hell(x, z)) return 'strich';
    return nachbarn.some((dx) => nachbarn.some((dz) => hell(x + dx, z + dz))) ? 'saum' : null;
  };
}

/** Striche auf der Ellipse. Durch 4 teilbar, damit an jedem Scheitel die Mitte eines Strichs liegt. */
const STRICHE = 20;
/** Anteil eines Strichs samt Lücke, den der Strich füllt. */
const STRICHANTEIL = 0.42;
/** Dicke des hellen Strichs in %B. */
const BAHN = 1.5;

/** Punkte der Ellipse mit den Halbachsen a und b, dicht an dicht, dazu je Punkt der Weg ab (a, 0). */
function aufEllipse(a: number, b: number): { x: number; z: number; weg: number }[] {
  const TEILE = 720;
  const punkte = [{ x: a, z: 0, weg: 0 }];
  for (let i = 1; i <= TEILE; i++) {
    const winkel = (2 * Math.PI * i) / TEILE;
    const [x, z] = [a * Math.cos(winkel), b * Math.sin(winkel)];
    const vorher = punkte[i - 1]!;
    punkte.push({ x, z, weg: vorher.weg + Math.hypot(x - vorher.x, z - vorher.z) });
  }
  return punkte;
}

/**
 * Wo die Mitte eines Quadrats höchstens `radius` von einem der Punkte entfernt ist. Jeder Punkt trägt die Quadrate
 * um sich ein, so muss nicht jedes Quadrat alle Punkte absuchen.
 */
function umPunkte(punkte: readonly { x: number; z: number }[], radius: number): Frage {
  const nah = new Set<number>();
  // Die Mitten im Bereich wert ± radius, je eine mehr auf beiden Seiten. Es entscheidet der Abstand.
  const mitten = (wert: number) => {
    const erste = Math.floor((wert - radius) / FEIN) - 1;
    const letzte = Math.ceil((wert + radius) / FEIN);
    return Array.from({ length: letzte - erste + 1 }, (_, n) => (erste + n + 0.5) * FEIN);
  };
  for (const p of punkte) {
    for (const x of mitten(p.x)) {
      for (const z of mitten(p.z)) if (Math.hypot(x - p.x, z - p.z) <= radius) nah.add(stelle(x, z));
    }
  }
  return (x, z) => nah.has(stelle(x, z));
}

/**
 * Gestrichelte Bahn zum Kreisen, Mitte im Ursprung. `breite` und `hoehe` in %B gelten für die Mitte des Strichs,
 * also für die Linie, an der die Regeln messen.
 */
export function erzeugeFuehrungsellipse(breite: number, hoehe: number): Hinweis {
  const punkte = aufEllipse(breite / 2, hoehe / 2);
  const laenge = punkte.at(-1)!.weg;
  const striche = punkte.filter(({ weg }) => {
    const imStrich = ((weg / laenge) * STRICHE + STRICHANTEIL / 2) % 1;
    return imStrich < STRICHANTEIL;
  });
  const hell = umPunkte(striche, BAHN / 2);
  return netz('fuehrungsellipse', gesaeumt(hell), breite / 2 + BAHN, hoehe / 2 + BAHN, DECKUNG, REIHENFOLGE.fuehrung);
}

/** Maße der Markierung in %B, wie eine Fingerkuppe höher als breit. */
const KUPPE = { breite: 8, hoehe: 10, strich: 1.25, kern: 1.25 };

/** Eine Stelle zum Antippen, Mitte im Ursprung: ein ovaler Ring mit einem Punkt. */
export function erzeugeMarkierung(): Hinweis {
  const oval = (x: number, z: number, a: number, b: number) => (x / a) ** 2 + (z / b) ** 2 <= 1;
  const [a, b] = [KUPPE.breite / 2, KUPPE.hoehe / 2];
  const hell = (x: number, z: number) =>
    (oval(x, z, a, b) && !oval(x, z, a - KUPPE.strich, b - KUPPE.strich)) || Math.hypot(x, z) <= KUPPE.kern;
  return netz('markierung', gesaeumt(hell), a + 1, b + 1, DECKUNG, REIHENFOLGE.fuehrung);
}

/** Breite des hellen Strichs um das Ziel in %B. */
const UMRISS = 1;

/** Grundfläche eines Modells von oben: Ist bei (x, z) in %B ab seiner Mitte in irgendeiner Lage ein Voxel? */
function grundflaeche({ schichten, voxel }: Modell): (x: number, z: number) => boolean {
  const [spalten, zeilen] = [schichten[0]![0]!.length, schichten[0]!.length];
  return (x, z) => {
    const i = Math.floor(x / voxel + spalten / 2);
    const k = Math.floor(z / voxel + zeilen / 2);
    return schichten.some((schicht) => (schicht[k]?.[i] ?? '.') !== '.');
  };
}

/** Größte Abstände der belegten Voxel von der Mitte in x und z, und die belegte Breite. */
function ausmass({ schichten, voxel }: Modell): { x: number; z: number; links: number; rechts: number } {
  const [spalten, zeilen] = [schichten[0]![0]!.length, schichten[0]!.length];
  let [links, rechts, tief] = [0, 0, 0];
  for (const schicht of schichten) {
    schicht.forEach((zeile, k) => {
      for (let i = 0; i < spalten; i++) {
        if (zeile[i] === '.') continue;
        links = Math.min(links, (i - spalten / 2) * voxel);
        rechts = Math.max(rechts, (i + 1 - spalten / 2) * voxel);
        tief = Math.max(tief, Math.abs(k - zeilen / 2) * voxel, Math.abs(k + 1 - zeilen / 2) * voxel);
      }
    });
  }
  return { x: Math.max(-links, rechts), z: tief, links, rechts };
}

/**
 * Heller Umriss dort, wohin etwas gehört: rings um die Grundfläche der Modelle, die mit ihren Mitten
 * übereinanderliegen, so wie die Teile eines Werkstücks am Ziel. Mit `breite` (%B) ist es der Umriss des
 * verkleinerten Stücks, etwa auf der Ablage. Der Strich bleibt dabei gleich dick.
 */
export function erzeugeZielumriss(modelle: readonly Modell[], breite?: number): Hinweis {
  const flaechen = modelle.map(grundflaeche);
  const masse = modelle.map(ausmass);
  const eigen = Math.max(...masse.map((m) => m.rechts)) - Math.min(...masse.map((m) => m.links));
  const faktor = breite === undefined ? 1 : breite / eigen;
  // Auch die versetzten Stellen sind Mitten von Quadraten, jede wird von vielen Nachbarn gefragt.
  const belegt = gemerkt((x, z) => flaechen.some((flaeche) => flaeche(x / faktor, z / faktor)));
  // Außerhalb der Fläche und höchstens einen Strich von ihr entfernt.
  const schritte = Array.from({ length: (2 * UMRISS) / FEIN + 1 }, (_, n) => n * FEIN - UMRISS);
  const hell = (x: number, z: number) =>
    !belegt(x, z) && schritte.some((dx) => schritte.some((dz) => Math.hypot(dx, dz) <= UMRISS && belegt(x + dx, z + dz)));
  const halb = (achse: 'x' | 'z') => Math.max(...masse.map((m) => m[achse])) * faktor + UMRISS + 1;
  return netz('zielumriss', gesaeumt(hell), halb('x'), halb('z'), DECKUNG, REIHENFOLGE.fuehrung);
}

/** So weit unter der Oberkante des Bilds liegt die Fingerkuppe der Hand. */
const KUPPE_UNTER_RAND = 2;

/**
 * Die durchscheinende Hilfe-Hand, Zeigefinger nach hinten (auf dem Bildschirm nach oben). Ihr Ursprung ist die
 * Fingerkuppe: Wo `ansicht` sie hinstellt, da tippt sie, und gedreht wird sie um diesen Punkt.
 */
export function erzeugeHilfeHand(): Hinweis {
  const { schichten, farben, voxel } = ladeModell(HAND);
  const zeilen = schichten[0]!;
  const [spalten, tiefe] = [zeilen[0]!.length, zeilen.length];
  // Die Mitte der obersten Zeile ist die Mitte des Zeigefingers.
  const oben = [...zeilen[0]!].flatMap((zeichen, i) => (zeichen === '.' ? [] : [i]));
  const spitzeX = ((oben[0]! + oben.at(-1)! + 1) / 2) * voxel;
  const bild: Bild = (x, z) => {
    const zeichen = zeilen[Math.floor((z + KUPPE_UNTER_RAND) / voxel)]?.[Math.floor((x + spitzeX) / voxel)];
    if (!zeichen || zeichen === '.') return null;
    return farben[zeichen] === DUNKEL ? 'saum' : 'strich';
  };
  const hand = netz('hilfe-hand', bild, spalten * voxel, tiefe * voxel, DECKUNG_HAND, REIHENFOLGE.hand);
  // Nie hinter etwas verschwinden. Das Netz ist eben, es überdeckt sich selbst nicht.
  hand.material.depthTest = false;
  return hand;
}
