/**
 * Von %B in die Welt (Architektur „Vom Bildschirm in die Welt", Entscheidung 0011). Regeln und Daten rechnen in
 * %B, wie der Spieler es sieht. Dass die Kamera schräg schaut, gleicht allein dieses Modul aus.
 */
import { type PerspectiveCamera, Raycaster, Vector2, Vector3 } from 'three';
import { zuBildschirm, zuFlaeche } from '../engine/index.ts';
import type { Ort } from '../schema/index.ts';

const strahl = new Raycaster();

/** Regel 1: der Punkt, an dem der Sehstrahl durch `ort` die waagerechte Ebene in Höhe `hoehe` trifft. */
export function inDieWelt(kamera: PerspectiveCamera, ort: Ort, hoehe: number): Vector3 {
  // Es zählt nur das Seitenverhältnis, darum ist der Bildschirm hier `aspect` breit und 1 hoch.
  const [px, py] = zuBildschirm(ort, { breite: kamera.aspect, hoehe: 1 });
  // Nach dem Stellen der Kamera oder einer neuen Bildgröße ist vielleicht noch nicht gezeichnet worden.
  kamera.updateMatrixWorld();
  strahl.setFromCamera(new Vector2((2 * px) / kamera.aspect - 1, 1 - 2 * py), kamera);
  const { origin, direction } = strahl.ray;
  return strahl.ray.at((hoehe - origin.y) / direction.y, new Vector3());
}

/** Der Rückweg zu Regel 1: wo ein Punkt der Welt im Bild erscheint, in %B. */
export function imBild(kamera: PerspectiveCamera, punkt: Vector3): Ort {
  kamera.updateMatrixWorld();
  const { x, y } = punkt.clone().project(kamera);
  return zuFlaeche(((x + 1) / 2) * kamera.aspect, (1 - y) / 2, { breite: kamera.aspect, hoehe: 1 });
}

/**
 * Regel 2: um so viel wird ein Werkstück mit dieser Arbeitshöhe gestreckt, in Breite, Höhe und Tiefe. In der
 * Breite gleicht das aus, dass Höheres näher an der Kamera liegt, in der Tiefe dazu den schrägen Blick.
 */
export function streckung(kamera: PerspectiveCamera, hoehe: number): [number, number, number] {
  const breite = (kamera.position.y - hoehe) / kamera.position.y;
  // Abstand der Kamera zum Punkt (0, 0, 0) entlang der Blickrichtung, geteilt durch ihre Höhe.
  const schraege = -kamera.position.dot(kamera.getWorldDirection(new Vector3())) / kamera.position.y;
  return [breite, 1, breite * schraege];
}
