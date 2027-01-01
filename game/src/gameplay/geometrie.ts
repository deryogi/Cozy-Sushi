/** Rechnen mit Orten auf der Arbeitsfläche, alle Längen in %B. */
import { ARBEITSFLAECHE, type Ort } from '../schema/index.ts';

export function abstand([ax, ay]: Ort, [bx, by]: Ort): number {
  return Math.hypot(bx - ax, by - ay);
}

/** Wie nah die gerade Strecke von `a` nach `b` an `punkt` vorbeikommt. */
export function abstandZurStrecke(punkt: Ort, [ax, ay]: Ort, [bx, by]: Ort): number {
  const [dx, dy] = [bx - ax, by - ay];
  const laengeQuadrat = dx * dx + dy * dy;
  const anteil = laengeQuadrat ? Math.max(0, Math.min(1, ((punkt[0] - ax) * dx + (punkt[1] - ay) * dy) / laengeQuadrat)) : 0;
  return abstand(punkt, [ax + anteil * dx, ay + anteil * dy]);
}

/**
 * Von wo bis wo (0 bis 1) die Strecke von `a` nach `b` im Rechteck von `unten` (links unten) bis `oben` (rechts oben)
 * liegt, null wenn gar nicht.
 */
export function abschnittImRechteck(a: Ort, b: Ort, unten: Ort, oben: Ort): [von: number, bis: number] | null {
  let [von, bis] = [0, 1];
  for (const achse of [0, 1] as const) {
    const weg = b[achse] - a[achse];
    if (!weg) {
      if (a[achse] < unten[achse] || a[achse] > oben[achse]) return null;
      continue;
    }
    const [rein, raus] = [(unten[achse] - a[achse]) / weg, (oben[achse] - a[achse]) / weg];
    von = Math.max(von, Math.min(rein, raus));
    bis = Math.min(bis, Math.max(rein, raus));
  }
  return von <= bis ? [von, bis] : null;
}

/** Welcher Anteil der Strecke von `a` nach `b` im Rechteck liegt, 0 bis 1. */
export function anteilImRechteck(a: Ort, b: Ort, unten: Ort, oben: Ort): number {
  const abschnitt = abschnittImRechteck(a, b, unten, oben);
  return abschnitt ? abschnitt[1] - abschnitt[0] : 0;
}

export function begrenzeAufArbeitsflaeche([x, y]: Ort): Ort {
  const [breite, hoehe] = [ARBEITSFLAECHE.breite / 2, ARBEITSFLAECHE.hoehe / 2];
  return [Math.max(-breite, Math.min(breite, x)), Math.max(-hoehe, Math.min(hoehe, y))];
}

/** Liegt `punkt` im Rechteck um `ort`, Rand eingeschlossen? */
export function imRechteck([x, y]: Ort, { ort, breite, hoehe }: { ort: Ort; breite: number; hoehe: number }): boolean {
  return Math.abs(x - ort[0]) <= breite / 2 && Math.abs(y - ort[1]) <= hoehe / 2;
}

/** Dieselbe Richtung mit der Länge `laenge`. Ohne Richtung oder ohne Länge [0, 0], nie -0. */
export function aufLaenge([x, y]: Ort, laenge: number): Ort {
  const bisher = Math.hypot(x, y);
  if (!bisher || !laenge) return [0, 0];
  return [(x / bisher) * laenge + 0, (y / bisher) * laenge + 0];
}
