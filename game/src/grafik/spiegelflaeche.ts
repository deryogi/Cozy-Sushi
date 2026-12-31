import { PlaneGeometry, type ShaderMaterial } from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

/**
 * Durchsichtige Schicht, die über einer normal beleuchteten Oberfläche liegt und die Umgebung spiegelt.
 * Flach betrachtet spiegelt sie stärker als von oben. Das Spiegelbild ist leicht weichgezeichnet,
 * damit es nach Lack aussieht und nicht wie eine zweite Kopie der Gegenstände.
 * `color` verlangt der Reflector, der Shader nutzt es nicht.
 */
const LACKSCHICHT = {
  name: 'Lackschicht',
  uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null }, staerke: { value: 1 } },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vSpiegel;
    varying vec3 vWelt;
    void main() {
      vSpiegel = textureMatrix * vec4(position, 1.0);
      vWelt = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float staerke;
    varying vec4 vSpiegel;
    varying vec3 vWelt;
    // Radius der Weichzeichnung im Spiegelbild, als Anteil der Bildbreite und -höhe.
    const vec2 WEICH = vec2(0.008, 0.0045);
    void main() {
      vec2 ort = vSpiegel.xy / vSpiegel.w;
      vec3 bild = texture2D(tDiffuse, ort).rgb * 2.0;
      for (int i = 0; i < 8; i++) {
        float winkel = float(i) * 0.7853982;
        float weite = mod(float(i), 2.0) < 0.5 ? 1.0 : 0.55;
        bild += texture2D(tDiffuse, ort + vec2(cos(winkel), sin(winkel)) * WEICH * weite).rgb;
      }
      float steil = clamp(normalize(cameraPosition - vWelt).y, 0.0, 1.0);
      float anteil = staerke * mix(0.35, 1.0, pow(1.0 - steil, 3.0));
      gl_FragColor = vec4(bild / 10.0, anteil);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

/** Waagerechte Spiegelfläche. Zeichnet die ganze Szene ein zweites Mal in ein Bild fester Größe. */
export function erzeugeSpiegelflaeche(breite: number, tiefe: number, staerke: number): Reflector {
  const flaeche = new Reflector(new PlaneGeometry(breite, tiefe), {
    textureWidth: 512,
    textureHeight: 1024,
    clipBias: 0.003,
    multisample: 4,
    shader: LACKSCHICHT,
  });
  const material = flaeche.material as ShaderMaterial;
  material.transparent = true;
  material.depthWrite = false;
  material.uniforms['staerke']!.value = staerke;
  flaeche.rotation.x = -Math.PI / 2;
  return flaeche;
}
