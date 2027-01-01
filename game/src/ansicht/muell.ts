/**
 * Der Mülleimer unten (Design 2.7): immer zu sehen, mit offenem Deckel, solange der Finger darüber ist. Was beim
 * Loslassen dort am Finger hing, fällt hinein. Das ist nur Bild: Im Spielstand ist es da schon fort.
 */
import { Group, Mesh, type PerspectiveCamera, type Scene, Vector3 } from 'three';
import type { Inhalte } from '../schema/index.ts';
import { type erzeugeNetze, masseVon } from './netze.ts';
import { inDieWelt, streckung } from './umrechnung.ts';
import { weich } from './weg.ts';

/** So klein ist etwas, wenn es im Eimer verschwindet. */
const IM_EIMER = 0.2;
/** So viele Netze fallen höchstens zugleich hinein: die Stücke eines Maki oder einer Ablage samt Reserve. */
const VORRAT = 24;

export function erzeugeMuell(szene: Scene, kamera: PerspectiveCamera, inhalte: Inhalte, netze: ReturnType<typeof erzeugeNetze>) {
  const { ort, modell, offen } = inhalte.balancing.muell;
  const { absinken } = inhalte.balancing.bewegung;
  const gruppe = new Group();
  gruppe.name = 'muell';
  const faellt = new Group();
  faellt.name = 'faellt';
  szene.add(gruppe, faellt);
  const zu = netze.netz(modell);
  const auf = netze.netz(offen);
  /** Was fällt, übernimmt Aussehen und Lage der Netze vom Finger: So entsteht beim Spielen kein neues. */
  const vorrat = Array.from({ length: VORRAT }, () => new Mesh(zu.geometry, zu.material));

  type Sturz = { netz: Mesh; von: Vector3; groesse: Vector3; seit: number };
  let stuerze: Sturz[] = [];
  /** Gemessen wird immer der geschlossene Eimer: So bleibt er beim Öffnen stehen. */
  const [, hoehe] = masseVon(netze.bauplan(modell));
  /** Die Mitte des Eimers, dort verschwindet alles. */
  const mitte = new Vector3();

  return {
    gruppe,
    /** Vor dem Neustellen der Werkstücke: Diese Netze hingen im letzten Bild am Finger und fallen jetzt hinein. */
    wirfWeg(amFinger: readonly Mesh[]): void {
      stuerze = amFinger.slice(0, VORRAT).map((netz, i) => {
        const eltern = netz.parent!;
        const kopie = vorrat[i]!;
        kopie.name = netz.name;
        kopie.geometry = netz.geometry;
        kopie.material = netz.material;
        kopie.rotation.copy(netz.rotation);
        kopie.position.copy(netz.position).multiply(eltern.scale).add(eltern.position);
        kopie.scale.copy(netz.scale).multiply(eltern.scale);
        return { netz: kopie, von: kopie.position.clone(), groesse: kopie.scale.clone(), seit: 0 };
      });
    },
    /** `geoeffnet`: Der Finger ist mit etwas darüber. */
    stelle(geoeffnet: boolean, sekunden: number): void {
      // Auf halber Höhe erscheint er bei `ort`: So rutscht er nicht an den unteren Bildrand.
      mitte.copy(inDieWelt(kamera, ort, hoehe / 2));
      gruppe.position.set(mitte.x, 0, mitte.z);
      gruppe.scale.set(...streckung(kamera, hoehe / 2));
      faellt.clear();
      stuerze = stuerze.filter((sturz) => {
        sturz.seit += sekunden;
        const t = weich(sturz.seit / absinken);
        sturz.netz.position.lerpVectors(sturz.von, mitte, t);
        sturz.netz.scale.copy(sturz.groesse).multiplyScalar(1 - (1 - IM_EIMER) * t);
        if (sturz.seit >= absinken) return false;
        faellt.add(sturz.netz);
        return true;
      });
      // Solange noch etwas fällt, bleibt der Deckel offen.
      gruppe.clear().add(geoeffnet || stuerze.length > 0 ? auf : zu);
      gruppe.updateMatrixWorld(true);
    },
  };
}
