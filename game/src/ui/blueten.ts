import { type Bildschirm, inhalte, texte } from '../engine/index.ts';
import { lage, type Spielstand } from '../schema/index.ts';
import { aufDemSchirm } from './lage-auf-dem-schirm.ts';

/** Wie in den Regeln: So stört kein Rundungsfehler beim Zusammenzählen der Zeit. */
const ZEIT_TOLERANZ = 0.000001;

/**
 * Bis hierher, als Anteil der Bildschirmhöhe, reichen Kopf, Halstuch und Brust der Gäste (Szene `theke`, am Bild
 * gemessen). Die Kamera hat einen festen Bildwinkel in der Höhe, darum hängt das nicht an der Breite wie die %B.
 */
const GAESTE_BIS = 0.49;
/** Abstand wie in `stil.css`, in CSS-Pixeln, und die Größe einer Blüte in %B. */
const MASSE = { abstand: 8, bluete: 8 };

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

/** Was im Moment zu sehen ist: so viele Blüten, so deckend. null, wenn nichts. Allein aus dem Spielstand. */
export function bluetenBild(stand: Readonly<Spielstand>): { sichtbar: number; deckkraft: number } | null {
  const { ablauf, vorDemChef } = stand;
  if (!ablauf || !vorDemChef) return null;
  const { bluetenAbstand, ablageHerein } = inhalte.balancing.ablauf;
  switch (lage(stand)) {
    case 'blueten': {
      const sichtbar = Math.min(vorDemChef.blueten, Math.floor((ablauf.seit + ZEIT_TOLERANZ) / bluetenAbstand));
      return sichtbar > 0 ? { sichtbar, deckkraft: 1 } : null;
    }
    case 'ablageHerein':
      return { sichtbar: vorDemChef.blueten, deckkraft: Math.max(0, 1 - ablauf.seit / ablageHerein) };
    default:
      return null;
  }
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
 * Nach dem letzten Handgriff: die Blüten nacheinander über dem Teller, gleich unter den Gästen, und der Name der Stufe
 * unter dem Teller. So verdeckt beides weder die Gäste noch das Sushi, und der Name auch den Tellerrand nicht. Auf
 * kurzen Bildschirmen (360 × 640) reichen die Blüten über den oberen Tellerrand, dort ist nicht mehr Platz.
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

  return (stand: Readonly<Spielstand>, bildschirm: Bildschirm) => {
    const bild = bluetenBild(stand);
    anzeige.hidden = !bild;
    const fertig = stand.vorDemChef;
    if (!bild || !fertig) return;

    const { ort, durchmesser } = inhalte.balancing.teller;
    const pb = bildschirm.breite / 100;
    const oben = GAESTE_BIS * bildschirm.hoehe;
    const unterDemTeller = aufDemSchirm(ort[0], ort[1] - durchmesser / 2, bildschirm);
    // Blüten und Name sind ein Block, damit sie zusammen verblassen. Dazwischen bleibt der Teller frei.
    const luecke = unterDemTeller.oben - oben - MASSE.bluete * pb - MASSE.abstand;
    name.style.marginTop = `${Math.max(0, luecke)}px`;
    anzeige.style.left = `${unterDemTeller.links}px`;
    anzeige.style.top = `${oben}px`;
    anzeige.style.setProperty('--pb', `${pb}px`);
    anzeige.style.opacity = String(bild.deckkraft);
    // Wer noch nicht dran ist, hält seinen Platz schon frei: So rückt keine Blüte zur Seite.
    blueten.forEach((bluete, nummer) => {
      bluete.style.display = nummer < fertig.blueten ? '' : 'none';
      bluete.style.visibility = nummer < bild.sichtbar ? '' : 'hidden';
    });
    name.textContent = namen.get(fertig.stufe) ?? '';
  };
}
