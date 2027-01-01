import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Modell } from '../schema/index.ts';

/** So lange zählt die Anzeige hoch, nachdem die fliegenden Pfötchen angekommen sind, in Sekunden Bildzeit. */
export const ZAEHLEN = 0.6;

/**
 * Welche Zahl gerade dasteht. Ohne `abkassiert` ist es der Geldstand. Nach dem Ereignis bleibt die alte Zahl
 * `warten` Sekunden stehen, so lange fliegen die Pfötchen, und zählt dann hoch. Zeit ist nur, was `sekunden` bringt.
 */
export function geldZaehler(warten: number) {
  let zahl: number | undefined;
  let lauf: { von: number; seit: number } | null = null;

  return (geld: number, ereignisse: readonly Ereignis[], sekunden: number): number => {
    let dazu = 0;
    for (const e of ereignisse) if (e.art === 'abkassiert') dazu += e.preis + e.trinkgeld;
    if (lauf) lauf.seit += sekunden;
    if (dazu > 0) {
      // Zählt sie schon, geht es von der gezeigten Zahl ohne neue Pause weiter. Wartet sie noch, bleibt es dabei.
      if (!lauf) lauf = { von: zahl ?? geld - dazu, seit: 0 };
      else if (lauf.seit > warten) lauf = { von: zahl!, seit: warten };
    }
    const anteil = lauf ? Math.min(1, Math.max(0, (lauf.seit - warten) / ZAEHLEN)) : 1;
    // Läuft weich aus. Ein Geldstand unter der alten Zahl, etwa ein anderer Spielstand, gilt sofort.
    if (anteil >= 1 || geld < lauf!.von) lauf = null;
    zahl = lauf ? Math.round(lauf.von + (geld - lauf.von) * anteil * (2 - anteil)) : geld;
    return zahl;
  };
}

/**
 * Ein flaches Modell mit einer Lage als SVG: Zeilen von oben nach unten, je Voxel ein Quadrat. Die Farbe kommt aus dem
 * CSS und nicht aus dem Modell: Auf dunklem Grund sind Symbole `porzellan-rand` (Stilvorgabe, Oberfläche).
 */
export function zeichneBild(modell: Modell): SVGSVGElement {
  const zeilen = modell.schichten[0]!;
  const element = (name: string, attribute: Record<string, string | number>) => {
    const neu = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [attribut, wert] of Object.entries(attribute)) neu.setAttribute(attribut, String(wert));
    return neu;
  };
  const bild = element('svg', { fill: 'currentColor', viewBox: `0 0 ${zeilen[0]!.length} ${zeilen.length}`, 'shape-rendering': 'crispEdges' });
  zeilen.forEach((zeile, y) =>
    [...zeile].forEach((zeichen, x) => {
      if (modell.farben[zeichen]) bild.append(element('rect', { x, y, width: 1, height: 1 }));
    }),
  );
  return bild as SVGSVGElement;
}

/** Die Geldanzeige oben rechts (Design-Dokument 5): das Pfötchen-Zeichen und der Geldstand, immer zu sehen. */
export function erzeugeGeld(ziel: HTMLElement) {
  const anzeige = document.createElement('div');
  anzeige.className = 'geld';
  const zeichen = zeichneBild(ladeModell('bild-pfoetchen'));
  const zahl = document.createElement('span');
  anzeige.append(zeichen, zahl);
  ziel.append(anzeige);
  const zaehle = geldZaehler(inhalte.balancing.bewegung.geldFlug);

  return (geld: number, ereignisse: readonly Ereignis[], sekunden: number) => {
    const text = String(zaehle(geld, ereignisse, sekunden));
    if (zahl.textContent === text) return;
    zahl.textContent = text;
    // Ab vier Stellen kleiner, damit die Anzeige in ihrer Ecke bleibt.
    anzeige.classList.toggle('lang', text.length > 3);
  };
}
