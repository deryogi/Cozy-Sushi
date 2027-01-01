import { type Bildschirm, inhalte, texte } from '../engine/index.ts';
import type { Ereignis, Spielstand } from '../schema/index.ts';
import { aufDemSchirm } from './lage-auf-dem-schirm.ts';

/** So stört kein Rundungsfehler beim Zusammenzählen der Zeit. */
const ZEIT_TOLERANZ = 0.000001;

/** Größe einer Blüte, wie in `stil.css`, und Abstand der Anzeige zum Sushi (Design 2.6), alles in %B. */
const BLUETE = 8;
const UEBER_DEM_SUSHI = 6;
const UNTER_DEM_SUSHI = 4;

/** Eine Blüte als Würfelbild, passend zu den Voxeln: `#` ist Blatt, `o` die Mitte. */
const MUSTER = [
  '...#.#...',
  '...###...',
  '##.###.##',
  '####o####',
  '###ooo###',
  '.###o###.',
  '..##.##..',
  '.###.###.',
  '.##...##.',
];

/** Eine laufende Anzeige. Sie lebt nur in der Bildzeit, im Spielstand steht davon nichts. */
export interface Lauf {
  rezept: string;
  stufe: string;
  blueten: number;
  /** Sekunden seit dem Ereignis. */
  seit: number;
  /** Sekunden, seit der Spieler weitermacht. null, solange er das nicht tut. */
  abbruch: number | null;
}

/** Was im Moment zu sehen ist: so viele Blüten, so deckend. null, wenn nichts mehr. */
export function bluetenBild(lauf: Readonly<Lauf> | null): { sichtbar: number; deckkraft: number } | null {
  if (!lauf) return null;
  const { bluetenAbstand, bluetenStehen, bluetenVerblassen, bluetenAbbruch } = inhalte.balancing.bewegung;
  const verblasst = (lauf.seit - (lauf.blueten - 1) * bluetenAbstand - bluetenStehen) / bluetenVerblassen;
  const abgebrochen = (lauf.abbruch ?? 0) / bluetenAbbruch;
  const deckkraft = (1 - Math.max(0, verblasst)) * (1 - abgebrochen);
  if (deckkraft <= ZEIT_TOLERANZ) return null;
  const sichtbar = Math.min(lauf.blueten, 1 + Math.floor((lauf.seit + ZEIT_TOLERANZ) / bluetenAbstand));
  return { sichtbar, deckkraft: Math.min(1, deckkraft) };
}

/**
 * Ein Bild weiter. `durchgangFertig` beginnt von vorn, im selben Bild steht die erste Blüte. Nimmt der Spieler das
 * Sushi weg, läuft alles zu Ende. Beginnt er Neues oder öffnet das Regal, bleiben nur noch `bluetenAbbruch` Sekunden.
 */
export function naechsterLauf(
  lauf: Readonly<Lauf> | null,
  stand: Readonly<Spielstand>,
  ereignisse: readonly Ereignis[],
  sekunden: number,
): Lauf | null {
  let neu = lauf && {
    ...lauf,
    seit: lauf.seit + sekunden,
    abbruch: lauf.abbruch === null ? null : lauf.abbruch + sekunden,
  };
  for (const ereignis of ereignisse) {
    if (ereignis.art !== 'durchgangFertig') continue;
    const { rezept, stufe, blueten } = ereignis;
    neu = { rezept, stufe, blueten, seit: 0, abbruch: null };
  }
  if (neu && neu.abbruch === null && (stand.durchgang || stand.geholt || stand.regalOffen)) neu.abbruch = 0;
  return bluetenBild(neu) ? neu : null;
}

/** Mitte, Oberkante und Unterkante aller Stücke, die ein Rezept ergibt, in %B der Arbeitsfläche. */
function umriss(rezept: string): { mitte: number; oben: number; unten: number } {
  const fertig = inhalte.rezepte.find(({ id }) => id === rezept)?.fertig;
  if (!fertig) throw new Error(`Rezept "${rezept}" fehlt in content/rezepte`);
  const x = fertig.orte.map(([links]) => links);
  const y = fertig.orte.map(([, hoch]) => hoch);
  return {
    mitte: (Math.min(...x) + Math.max(...x)) / 2,
    oben: Math.max(...y) + fertig.hoehe / 2,
    unten: Math.min(...y) - fertig.hoehe / 2,
  };
}

function zeichneBluete(): SVGSVGElement {
  const svg = (name: string, attribute: Record<string, string | number>) => {
    const element = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [attribut, wert] of Object.entries(attribute)) element.setAttribute(attribut, String(wert));
    return element;
  };
  const bild = svg('svg', { class: 'bluete', viewBox: `0 0 ${MUSTER[0]!.length} ${MUSTER.length}`, 'shape-rendering': 'crispEdges' });
  MUSTER.forEach((zeile, y) =>
    [...zeile].forEach((zeichen, x) => {
      if (zeichen !== '.') bild.append(svg('rect', { x, y, width: 1, height: 1, class: zeichen === 'o' ? 'mitte' : 'blatt' }));
    }),
  );
  return bild as SVGSVGElement;
}

/**
 * Nach dem letzten Handgriff: die Blüten nacheinander über dem Sushi, der Name der Stufe darunter. So bleiben das Sushi
 * und die Teller der Gäste frei.
 */
export function erzeugeBlueten(ziel: HTMLElement) {
  const stufen = inhalte.balancing.qualitaetsstufen;
  const namen = new Map(
    stufen.map(({ id }) => {
      const name = texte[`stufe.${id}`];
      if (!name) throw new Error(`Text "stufe.${id}" fehlt in content/texte/de.json`);
      return [id, name];
    }),
  );

  const anzeige = document.createElement('div');
  anzeige.className = 'blueten';
  anzeige.hidden = true;
  const reihe = document.createElement('div');
  reihe.className = 'blueten-reihe';
  const blueten = Array.from({ length: Math.max(...stufen.map((stufe) => stufe.blueten)) }, zeichneBluete);
  reihe.append(...blueten);
  const name = document.createElement('div');
  name.className = 'stufenname';
  anzeige.append(reihe, name);
  ziel.append(anzeige);

  let lauf: Lauf | null = null;
  return (stand: Readonly<Spielstand>, ereignisse: readonly Ereignis[], sekunden: number, bildschirm: Bildschirm) => {
    lauf = naechsterLauf(lauf, stand, ereignisse, sekunden);
    const bild = bluetenBild(lauf);
    anzeige.hidden = !bild;
    if (!bild || !lauf) return;

    const { mitte, oben, unten } = umriss(lauf.rezept);
    for (const [element, kante] of [
      [reihe, oben + UEBER_DEM_SUSHI + BLUETE],
      [name, unten - UNTER_DEM_SUSHI],
    ] as const) {
      const ort = aufDemSchirm(mitte, kante, bildschirm);
      element.style.left = `${ort.links}px`;
      element.style.top = `${ort.oben}px`;
    }
    anzeige.style.opacity = String(bild.deckkraft);
    const { blueten: anzahl, stufe } = lauf;
    // Wer noch nicht dran ist, hält seinen Platz schon frei: So rückt keine Blüte zur Seite.
    blueten.forEach((bluete, nummer) => {
      bluete.style.display = nummer < anzahl ? '' : 'none';
      bluete.style.visibility = nummer < bild.sichtbar ? '' : 'hidden';
    });
    name.textContent = namen.get(stufe) ?? '';
  };
}
