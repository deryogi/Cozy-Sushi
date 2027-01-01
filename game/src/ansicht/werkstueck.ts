/**
 * Ein Werkstück auf der Theke ist eine `Group`, darin je Teil ein Netz. Ort, Fuß und Streckung stehen an der
 * Gruppe. Gedreht, gekippt und gestaucht wird nur das Netz in ihr, sonst dreht sich die Streckung mit.
 */
import { Box3, type Object3D, type PerspectiveCamera, Raycaster, Vector3 } from 'three';
import type { Ort } from '../schema/index.ts';
import { inDieWelt, streckung } from './umrechnung.ts';

const strahl = new Raycaster();
const UNTEN = new Vector3(0, -1, 0);
/** Höher als alles, was auf der Theke liegt. */
const VON_OBEN = 1000;

/**
 * Auf welcher Höhe etwas mit dem Grundriss von `ding` aufliegt: auf dem obersten Voxel unter seiner Mitte.
 * Was es nur am Rand überdeckt, trägt es mit seinem höchsten Voxel. Sonst liegt es auf dem Lack bei 0.
 */
function auflage(ding: Object3D, unterlagen: readonly Object3D[]): number {
  ding.updateMatrixWorld(true);
  const grundriss = new Box3().setFromObject(ding);
  const { x, z } = grundriss.getCenter(new Vector3());
  strahl.set(new Vector3(x, VON_OBEN, z), UNTEN);
  let hoehe = 0;
  for (const unterlage of unterlagen) {
    const treffer = strahl.intersectObject(unterlage)[0];
    if (treffer) {
      hoehe = Math.max(hoehe, treffer.point.y);
      continue;
    }
    const { min, max } = new Box3().setFromObject(unterlage);
    const ueberdeckt =
      min.x < grundriss.max.x && max.x > grundriss.min.x && min.z < grundriss.max.z && max.z > grundriss.min.z;
    if (ueberdeckt) hoehe = Math.max(hoehe, max.y);
  }
  return hoehe;
}

/** Legt die Teile aufeinander, je Teil um seinen Versatz in %B neben die Mitte des untersten. */
export function staple(werkstueck: Object3D, versaetze: readonly Ort[]): void {
  werkstueck.position.set(0, 0, 0);
  werkstueck.scale.set(1, 1, 1);
  // Vom letzten Bild steht in der Weltmatrix noch die alte Lage, gegen die sonst gemessen würde.
  werkstueck.updateMatrixWorld(true);
  werkstueck.children.forEach((teil, nummer) => {
    const [x, y] = versaetze[nummer]!;
    // Nach hinten ist im Raum −z.
    teil.position.set(x, 0, -y);
    teil.position.y = auflage(teil, werkstueck.children.slice(0, nummer));
    teil.updateMatrixWorld(true);
  });
}

/**
 * Legt ein gestapeltes Werkstück so hin, dass die Mitte seiner Oberseite über `ort` erscheint. Sein Fuß steht auf
 * dem, was in `unterlagen` darunterliegt, oder, wenn es schwebt, auf der Höhe `fuss`. Mit `breite` (%B) wird es
 * dabei verkleinert.
 */
export function lege(
  werkstueck: Object3D,
  kamera: PerspectiveCamera,
  unterlagen: readonly Object3D[],
  { ort, breite, fuss: schwebt }: { ort: Ort; breite?: number; fuss?: number | undefined },
): void {
  werkstueck.position.set(0, 0, 0);
  werkstueck.scale.set(1, 1, 1);
  werkstueck.updateMatrixWorld(true);
  const eigen = new Box3().setFromObject(werkstueck);
  const faktor = breite === undefined ? 1 : breite / (eigen.max.x - eigen.min.x);
  const hoehe = eigen.max.y * faktor;

  const stelle = (fuss: number) => {
    const oben = fuss + hoehe;
    const { x, z } = inDieWelt(kamera, ort, oben);
    const [quer, hoch, tief] = streckung(kamera, oben);
    werkstueck.position.set(x, fuss, z);
    werkstueck.scale.set(quer * faktor, hoch * faktor, tief * faktor);
  };
  // Der Fuß hängt davon ab, was darunterliegt, und wo darunter ist, von der Höhe des Fußes. Zweimal genügt.
  let fuss = schwebt ?? 0;
  for (let runde = 0; schwebt === undefined && runde < 2; runde++) {
    stelle(fuss);
    fuss = auflage(werkstueck, unterlagen);
  }
  stelle(fuss);
  werkstueck.updateMatrixWorld(true);
}
