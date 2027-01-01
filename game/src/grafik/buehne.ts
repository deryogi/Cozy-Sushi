import {
  AmbientLight,
  Color,
  DirectionalLight,
  HalfFloatType,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  Scene,
  Vector2,
  type Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const HOECHSTE_PIXELDICHTE = 2;
const KANTENGLAETTUNG = 4;
/** Nur was heller ist als eine weiße Fläche im Licht, bekommt einen Lichtschein. */
const SCHEIN = { staerke: 0.28, radius: 0.55, schwelle: 1.1 };

export type Messwerte = { zeichenaufrufe: number; dreiecke: number };

export type Buehne = {
  szene: Scene;
  kamera: PerspectiveCamera;
  /** Größe in CSS-Pixeln. Vor dem ersten Bild und nach jeder Größenänderung aufrufen. */
  setzeGroesse(breite: number, hoehe: number, pixeldichte: number): void;
  /** Richtet Hauptlicht und Schatten auf den Bereich um `mitte`. */
  beleuchte(mitte: Vector3, radius: number): void;
  zeichne(): void;
  /** Aufwand des letzten Bilds, alle Durchläufe zusammen. */
  messwerte(): Messwerte;
};

/** Zeichenfläche mit Licht, Umgebungsspiegelung, Schatten und Lichtschein. */
export function erzeugeBuehne(canvas: HTMLCanvasElement, hintergrund: string): Buehne {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.info.autoReset = false;

  const szene = new Scene();
  szene.background = new Color(hintergrund);
  const erzeugeUmgebung = () => {
    const erzeuger = new PMREMGenerator(renderer);
    const raum = new RoomEnvironment();
    szene.environment = erzeuger.fromScene(raum, 0.04).texture;
    raum.dispose();
    erzeuger.dispose();
  };
  erzeugeUmgebung();
  szene.environmentIntensity = 0.45;
  // Nimmt der Browser den Grafikkontext weg (App-Wechsel, knapper Speicher) und gibt ihn wieder, richtet three.js
  // fast alles selbst neu her. Nur das Umgebungsbild ist einmal gerechnet und liegt allein auf der Grafikkarte:
  // Ohne neues bleibt das Bild dunkel. three.js hat sich oben zuerst angemeldet und ist hier schon fertig.
  canvas.addEventListener('webglcontextrestored', erzeugeUmgebung);

  const licht = new DirectionalLight('#ffe2bd', 2.2);
  licht.castShadow = true;
  licht.shadow.mapSize.set(1024, 1024);
  licht.shadow.normalBias = 0.5;
  // Gegenlicht ohne Schatten, schräg von hinten: setzt den Glanz auf Lack, Fisch und Glasur.
  const gegenlicht = new DirectionalLight('#ff9d5c', 0.5);
  szene.add(licht, licht.target, gegenlicht, gegenlicht.target, new AmbientLight('#ffd9b0', 0.25));

  const kamera = new PerspectiveCamera();
  const ziel = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: KANTENGLAETTUNG });
  const kette = new EffectComposer(renderer, ziel);
  kette.addPass(new RenderPass(szene, kamera));
  kette.addPass(new UnrealBloomPass(new Vector2(1, 1), SCHEIN.staerke, SCHEIN.radius, SCHEIN.schwelle));
  kette.addPass(new OutputPass());

  return {
    szene,
    kamera,
    setzeGroesse(breite, hoehe, pixeldichte) {
      const dichte = Math.min(pixeldichte, HOECHSTE_PIXELDICHTE);
      renderer.setPixelRatio(dichte);
      renderer.setSize(breite, hoehe, false);
      kette.setPixelRatio(dichte);
      kette.setSize(breite, hoehe);
      kamera.aspect = breite / hoehe;
      kamera.updateProjectionMatrix();
    },
    beleuchte(mitte, radius) {
      licht.target.position.copy(mitte);
      licht.position.set(mitte.x - radius, mitte.y + 2 * radius, mitte.z + radius);
      gegenlicht.target.position.copy(mitte);
      gegenlicht.position.set(mitte.x + 0.3 * radius, mitte.y + radius, mitte.z - radius);
      const { camera } = licht.shadow;
      camera.left = camera.bottom = -radius * 1.2;
      camera.right = camera.top = radius * 1.2;
      camera.near = radius * 0.2;
      camera.far = radius * 5;
      camera.updateProjectionMatrix();
    },
    zeichne() {
      renderer.info.reset();
      kette.render();
    },
    messwerte: () => ({ zeichenaufrufe: renderer.info.render.calls, dreiecke: renderer.info.render.triangles }),
  };
}
