import { BoxGeometry, Group, Mesh, PerspectiveCamera, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { beimSpiegelbild } from './spiegelflaeche.probe.ts';
import { erzeugeSpiegelflaeche } from './spiegelflaeche.ts';

function kameraWieInDerTheke(): PerspectiveCamera {
  const kamera = new PerspectiveCamera(30, 390 / 844);
  kamera.position.set(0, 348, 212);
  kamera.lookAt(new Vector3(0, 0, -60));
  return kamera;
}

/** Stellt eine Fläche in Höhe `y` zwischen zwei Dinge und hält fest, wo beide beim Spiegeln und danach stehen. */
function spiegle(y: number) {
  const flaeche = erzeugeSpiegelflaeche(128, 130, 0.9);
  flaeche.position.set(0, y, 8);
  const dahinter = new Mesh(new BoxGeometry(10, 10, 10));
  dahinter.position.set(0, 0, -110);
  const darauf = new Mesh(new BoxGeometry(10, 10, 10));
  darauf.position.set(0, 5, 0);
  const szene = new Scene().add(flaeche, new Group().add(dahinter, darauf));
  const kamera = kameraWieInDerTheke();

  const imSpiegelbild: number[] = [];
  beimSpiegelbild(flaeche, szene, kamera, () => imSpiegelbild.push(dahinter.position.y, darauf.position.y));

  return {
    schicht: flaeche.matrixWorld.elements[13],
    imSpiegelbild,
    danach: [dahinter.position.y, darauf.position.y],
  };
}

describe('Spiegelfläche', () => {
  test('spiegelt an der Oberfläche alles dort, wo es steht', () => {
    expect(spiegle(0.05)).toEqual({ schicht: 0.05, imSpiegelbild: [0, 5], danach: [0, 5] });
  });

  test('als tiefer Spiegel: Schicht bleibt oben, nur was dahinter steht, wird für das Spiegelbild gehoben', () => {
    expect(spiegle(-42)).toEqual({ schicht: 0.05, imSpiegelbild: [84, 5], danach: [0, 5] });
  });

  /** Höhen je Netz, während das Spiegelbild gezeichnet wird, und danach. Alle stehen vorher auf Höhe 0. */
  function hoehen(y: number, netze: { name: string; z: number }[]) {
    const flaeche = erzeugeSpiegelflaeche(128, 130, 0.9);
    flaeche.position.set(0, y, 8);
    const dinge = netze.map(({ name, z }) => {
      const netz = new Mesh(new BoxGeometry(10, 10, 10));
      netz.name = name;
      netz.position.z = z;
      return netz;
    });
    const szene = new Scene().add(flaeche, ...dinge);
    let imSpiegelbild: number[] = [];
    beimSpiegelbild(flaeche, szene, kameraWieInDerTheke(), () => (imSpiegelbild = dinge.map((ding) => ding.position.y)));
    return { imSpiegelbild, danach: dinge.map((ding) => ding.position.y) };
  }

  // Weit hinten, am Tresen (reicht bis kurz vor die hintere Kante bei -57) und auf der Theke.
  const GAESTE = [-180, -67, 0].map((z) => ({ name: 'gast-probe', z }));

  test('als tiefer Spiegel: Gäste werden überall gleich weit gehoben, alles andere nach seinem Abstand', () => {
    const laterne = [-180, -72].map((z) => ({ name: 'laternen', z }));
    expect(hoehen(-42, [...GAESTE, ...laterne])).toEqual({
      imSpiegelbild: [12, 12, 12, 84, 42],
      danach: [0, 0, 0, 0, 0],
    });
  });

  test('hebt Gäste nie weiter als alles andere: nicht am gewöhnlichen Spiegel, kaum an einem fast flachen', () => {
    expect(hoehen(0.05, GAESTE).imSpiegelbild).toEqual([0, 0, 0]);
    expect(hoehen(-0.01, GAESTE).imSpiegelbild).toEqual([0.02, 0.02, 0.02]);
  });
});
