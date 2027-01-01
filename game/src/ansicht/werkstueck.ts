/**
 * Ein Werkstück auf der Theke ist eine `Group`, darin je Teil ein Netz. Ort, Fuß und Streckung stehen an der
 * Gruppe. Gedreht, gekippt und gestaucht wird nur das Netz in ihr, sonst dreht sich die Streckung mit.
 */
import { Box3, MathUtils, type Mesh, type Object3D, type PerspectiveCamera, Raycaster, Vector3 } from 'three';
import type { Ort } from '../schema/index.ts';
import { inDieWelt, streckung } from './umrechnung.ts';

const strahl = new Raycaster();
const UNTEN = new Vector3(0, -1, 0);
/** Höher als alles, was auf der Theke liegt. */
const VON_OBEN = 1000;
/** Wie weit etwas beim Wackeln und Wippen zu jeder Seite kippt, in Grad. */
const KIPPEN = 9;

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

/**
 * Kippt die Netze eines Werkstücks gemeinsam um die Mitte der Unterseite des untersten, einmal hin und her, und
 * hebt sie so weit, dass keine Ecke in der Unterlage verschwindet. `anteil` läuft von 0 bis 1.
 */
export function kippe(netze: readonly Mesh[], anteil: number): void {
  const winkel = MathUtils.degToRad(KIPPEN) * Math.sin(2 * Math.PI * anteil);
  const unten = netze[0]!;
  const drehpunkt = unten.position.clone();
  unten.geometry.computeBoundingBox();
  const { min, max } = unten.geometry.boundingBox!;
  // So weit reicht das unterste Netz nach jeder Seite in x, so wie es gerade gedreht liegt.
  const quer = (max.x - min.x) * unten.scale.x * Math.abs(Math.cos(unten.rotation.y));
  const laengs = (max.z - min.z) * unten.scale.z * Math.abs(Math.sin(unten.rotation.y));
  const hub = ((quer + laengs) / 2) * Math.abs(Math.sin(winkel));
  for (const netz of netze) {
    netz.position.sub(drehpunkt).applyAxisAngle(new Vector3(0, 0, 1), winkel).add(drehpunkt);
    netz.position.y += hub;
    // Erst die eigene Drehung um y, dann das Kippen: sonst kippt, was halb herum liegt, zur anderen Seite.
    netz.rotation.order = 'ZYX';
    // Dazu, nicht statt dessen: Was gerade auf seine Schnittfläche stürzt, liegt schon schräg.
    netz.rotation.z += winkel;
  }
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
 * dabei verkleinert, mit `hoechstens` so weit, dass seine längste Seite in dieses Maß passt, mit `faktor` um diesen.
 */
export function lege(
  werkstueck: Object3D,
  kamera: PerspectiveCamera,
  unterlagen: readonly Object3D[],
  {
    ort,
    breite,
    hoechstens,
    faktor: gegeben = 1,
    fuss: schwebt,
  }: { ort: Ort; breite?: number; hoechstens?: number; faktor?: number; fuss?: number | undefined },
): void {
  werkstueck.position.set(0, 0, 0);
  werkstueck.scale.set(1, 1, 1);
  werkstueck.updateMatrixWorld(true);
  const eigen = new Box3().setFromObject(werkstueck);
  const quer = eigen.max.x - eigen.min.x;
  const faktor =
    breite !== undefined ? breite / quer : hoechstens !== undefined ? hoechstens / Math.max(quer, eigen.max.z - eigen.min.z) : gegeben;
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
