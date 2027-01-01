import { ARBEITSFLAECHE, type Ort } from '../schema/index.ts';

/** Größe des Bildschirms in CSS-Pixeln. */
export type Bildschirm = { breite: number; hoehe: number };

/** So weit liegt die Arbeitsfläche über dem unteren Bildschirmrand (Design-Dokument 2.1). */
const ABSTAND_UNTEN_IN_H = 8;

function mitte({ breite, hoehe }: Bildschirm): [number, number] {
  return [breite / 2, hoehe - (ABSTAND_UNTEN_IN_H / 100) * hoehe - (ARBEITSFLAECHE.hoehe / 200) * breite];
}

/** CSS-Pixel (Ursprung oben links) -> %B ab der Mitte der Arbeitsfläche. */
export function zuFlaeche(px: number, py: number, bildschirm: Bildschirm): Ort {
  const [mx, my] = mitte(bildschirm);
  return [((px - mx) / bildschirm.breite) * 100, ((my - py) / bildschirm.breite) * 100];
}

/** Umkehrung von `zuFlaeche`. */
export function zuBildschirm([x, y]: Ort, bildschirm: Bildschirm): [number, number] {
  const [mx, my] = mitte(bildschirm);
  return [mx + (x / 100) * bildschirm.breite, my - (y / 100) * bildschirm.breite];
}
