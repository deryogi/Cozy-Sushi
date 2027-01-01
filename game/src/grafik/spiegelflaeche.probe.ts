/**
 * Hilfe für die Tests zum Spiegelbild, ohne Grafikkarte: Sie ruft die Spiegelfläche so auf wie der Zeichner
 * und führt `dabei` in dem Moment aus, in dem er das Spiegelbild zeichnen würde. Gehört nicht zum Spiel.
 */
import { type Camera, Group, type Material, type Scene, type WebGLRenderer } from 'three';
import type { Reflector } from 'three/addons/objects/Reflector.js';

export function beimSpiegelbild(flaeche: Reflector, szene: Scene, kamera: Camera, dabei: () => void): void {
  szene.updateMatrixWorld();
  kamera.updateMatrixWorld();
  let gezeichnet = false;
  // Nur was der Reflector vom Zeichner anfasst.
  const zeichner = {
    autoClear: true,
    xr: { enabled: false },
    shadowMap: { autoUpdate: true },
    state: { buffers: { depth: { setMask() {} } }, viewport() {} },
    getRenderTarget: () => null,
    setRenderTarget() {},
    render: () => {
      szene.updateMatrixWorld();
      gezeichnet = true;
      dabei();
    },
  } as unknown as WebGLRenderer;
  flaeche.onBeforeRender(zeichner, szene, kamera, flaeche.geometry, flaeche.material as Material, new Group());
  if (!gezeichnet) throw new Error('Die Spiegelfläche hat kein Spiegelbild gezeichnet');
}
