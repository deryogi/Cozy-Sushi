import {
  BoxGeometry,
  Group,
  type Material,
  Mesh,
  PerspectiveCamera,
  Scene,
  Vector3,
  type WebGLRenderer,
} from 'three';
import { describe, expect, test } from 'vitest';
import { erzeugeSpiegelflaeche } from './spiegelflaeche.ts';

/** Stellt eine Fläche in Höhe `y` zwischen zwei Dinge und hält fest, wo beide beim Spiegeln und danach stehen. */
function spiegle(y: number) {
  const flaeche = erzeugeSpiegelflaeche(128, 130, 0.9);
  flaeche.position.set(0, y, 8);
  const dahinter = new Mesh(new BoxGeometry(10, 10, 10));
  dahinter.position.set(0, 0, -110);
  const darauf = new Mesh(new BoxGeometry(10, 10, 10));
  darauf.position.set(0, 5, 0);
  const szene = new Scene().add(flaeche, new Group().add(dahinter, darauf));
  szene.updateMatrixWorld();
  const kamera = new PerspectiveCamera(30, 390 / 844);
  kamera.position.set(0, 348, 212);
  kamera.lookAt(new Vector3(0, 0, -60));
  kamera.updateMatrixWorld();

  const imSpiegelbild: number[] = [];
  // Nur was der Reflector vom Zeichner anfasst.
  const zeichner = {
    autoClear: true,
    xr: { enabled: false },
    shadowMap: { autoUpdate: true },
    state: { buffers: { depth: { setMask() {} } }, viewport() {} },
    getRenderTarget: () => null,
    setRenderTarget() {},
    render: () => imSpiegelbild.push(dahinter.position.y, darauf.position.y),
  } as unknown as WebGLRenderer;
  flaeche.onBeforeRender(zeichner, szene, kamera, flaeche.geometry, flaeche.material as Material, new Group());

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
});
