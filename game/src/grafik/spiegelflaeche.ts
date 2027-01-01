import { Box3, LinearMipmapLinearFilter, Mesh, type Object3D, PlaneGeometry, type ShaderMaterial } from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';

/** Höhe, auf der die Lackschicht bei tiefem Spiegel liegt: knapp über der Oberfläche der Theke. */
const OBERFLAECHE = 0.05;
/** Über diese Strecke hinter der Fläche wächst das Anheben von nichts auf den vollen Wert, damit nichts springt. */
const UEBERGANG = 20;
/** Netze mit diesem Namensanfang sind Gäste. `baueModell` benennt jedes Netz nach seinem Modell. */
export const GAST = 'gast-';
/**
 * So weit wird ein Gast fürs Spiegelbild angehoben, egal wo er steht. Hinge das wie bei allem anderen vom Abstand
 * zur Theke ab, rutschte sein Spiegelbild beim Hoppeln und Hüpfen gegen ihn. Am Tresen ergibt der Wert das
 * bestätigte Bild. Weit hinten liegt das Spiegelbild hinter dem Lack und ist nicht zu sehen.
 */
const GAST_HUB = 12;

/**
 * Durchsichtige Schicht, die über einer normal beleuchteten Oberfläche liegt und die Umgebung spiegelt.
 * Flach betrachtet spiegelt sie stärker als von oben. Das Spiegelbild ist leicht weichgezeichnet,
 * damit es nach Lack aussieht und nicht wie eine zweite Kopie der Gegenstände.
 *
 * Bei tiefem Spiegel (`tief` = 1) kommt dazu: Das Spiegelbild wird nach vorn weicher und schwächer,
 * unter warmen Lichtern läuft eine Lichtbahn zum Spieler, und zwei leise Lampenflecken mit einem
 * Glanzstreifen geben dem freien Lack Tiefe. Alles davon rechnet der Shader, ohne ein weiteres Netz.
 * `color` verlangt der Reflector, der Shader nutzt es nicht.
 */
const LACKSCHICHT = {
  name: 'Lackschicht',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    staerke: { value: 1 },
    tief: { value: 0 },
  },
  vertexShader: /* glsl */ `
    uniform mat4 textureMatrix;
    varying vec4 vSpiegel;
    varying vec3 vWelt;
    varying vec2 vLage;
    void main() {
      vSpiegel = textureMatrix * vec4(position, 1.0);
      vWelt = (modelMatrix * vec4(position, 1.0)).xyz;
      // Links nach rechts und hinten (0) nach vorn (1).
      vLage = vec2(uv.x, 1.0 - uv.y);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float staerke;
    uniform float tief;
    varying vec4 vSpiegel;
    varying vec3 vWelt;
    varying vec2 vLage;
    // Radius der Weichzeichnung im Spiegelbild, als Anteil der Bildbreite und -höhe.
    const vec2 WEICH = vec2(0.008, 0.0045);
    // Lichtbahn: so viele Proben aus dieser Verkleinerungsstufe des Spiegelbilds. Der Abstand ist genau
    // ein Bildpunkt dieser Stufe (16 von 1024 Zeilen), sonst wird die Bahn streifig.
    const int PROBEN = 14;
    const float STUFE = 4.0;
    const float SCHRITT = 16.0 / 1024.0;
    // Erst was heller ist als eine beleuchtete Fläche, wirft eine Bahn und einen Schimmer.
    const float HELL = 0.75;
    // Größte Helligkeit, die das Spiegelbild zeigt. Kappt einzelne grelle Glanzpunkte, Laternen bleiben darunter.
    const float HOECHSTENS = 1.0;
    const vec3 LAMPE = vec3(1.0, 0.48, 0.16);

    vec3 gekappt(vec3 farbe) {
      return farbe * min(1.0, HOECHSTENS / max(dot(farbe, vec3(0.2126, 0.7152, 0.0722)), 0.001));
    }

    /** Der Teil eines warmen Lichts über der Schwelle, im selben Farbton. Weißlicher Glanz zählt nicht. */
    vec3 ueber(vec3 farbe, float schwelle) {
      farbe = gekappt(farbe);
      float hell = max(farbe.r, max(farbe.g, farbe.b));
      float warm = smoothstep(0.55, 0.85, 1.0 - farbe.b / max(farbe.r, 0.001));
      return farbe * warm * (max(hell - schwelle, 0.0) / max(hell, 0.001));
    }

    float fleck(vec2 mitte, vec2 radius) {
      vec2 weg = (vLage - mitte) / radius;
      return exp(-dot(weg, weg));
    }

    void main() {
      vec2 ort = vSpiegel.xy / vSpiegel.w;
      vec2 weich = WEICH * mix(1.0, 0.8 + 1.6 * vLage.y, tief);
      // Vorn aus vorgeweichten Stufen lesen, sonst werden aus dem größeren Radius Doppelbilder.
      float stufe = tief * 2.0 * vLage.y;
      vec3 bild = textureLod(tDiffuse, ort, stufe).rgb * 2.0;
      for (int i = 0; i < 8; i++) {
        float winkel = float(i) * 0.7853982;
        float weite = mod(float(i), 2.0) < 0.5 ? 1.0 : 0.55;
        bild += textureLod(tDiffuse, ort + vec2(cos(winkel), sin(winkel)) * weich * weite, stufe).rgb;
      }
      bild /= 10.0;
      float steil = clamp(normalize(cameraPosition - vWelt).y, 0.0, 1.0);
      float anteil = staerke * mix(0.35, 1.0, pow(1.0 - steil, 3.0));

      if (tief > 0.5) {
        bild = gekappt(bild);
        // Unter der Holzleiste erst dunkel, damit dort nichts hart ansetzt, dann klar und nach vorn schwächer.
        anteil = staerke * mix(0.62, 0.36, smoothstep(0.15, 0.8, vLage.y)) * mix(0.45, 1.0, smoothstep(0.0, 0.14, vLage.y));
        // Was leuchtet, zieht der Lack zum Spieler hin in die Länge und lässt es schimmern.
        vec3 bahn = vec3(0.0);
        for (int i = 1; i <= PROBEN; i++) {
          float nah = 1.0 - float(i) / float(PROBEN + 1);
          bahn += ueber(textureLod(tDiffuse, ort + vec2(0.0, float(i) * SCHRITT), STUFE).rgb, HELL) * nah * nah;
        }
        vec3 glanz = bahn * 0.045;
        glanz += ueber(textureLod(tDiffuse, ort, STUFE + 0.3).rgb, 0.45) * 0.26;
        glanz += ueber(textureLod(tDiffuse, ort, STUFE + 1.5).rgb, 0.3) * 0.2;
        // Lampen über dem Platz des Kochs, nur als Widerschein und abseits der Mitte.
        glanz += LAMPE * 0.042 * fleck(vec2(0.07, 0.74), vec2(0.22, 0.16));
        glanz += LAMPE * 0.028 * fleck(vec2(0.93, 0.89), vec2(0.28, 0.11));
        // Ein schmaler Glanzstreifen quer über den freien Lack.
        float quer = (vLage.y - 0.8 + 0.16 * (vLage.x - 0.5)) / 0.035;
        glanz += LAMPE * 0.015 * exp(-quer * quer) * (1.0 - 0.6 * vLage.x);
        bild += glanz * staerke / max(anteil, 0.001);
      }
      gl_FragColor = vec4(bild, anteil);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

/**
 * Spiegelfläche, deren Ort unter der Oberfläche liegen darf (y < 0). Dann heißt das: Die Schicht liegt
 * trotzdem auf der Oberfläche, und was ganz hinter ihr steht, spiegelt sich, als läge der Spiegel so tief.
 * Was auf der Fläche steht, spiegelt sich weiter richtig, direkt an seiner Unterseite.
 * Gäste spiegeln sich überall, als läge der Spiegel gleich wenig tief (`GAST_HUB`).
 */
class Spiegelflaeche extends Reflector {
  override updateMatrixWorld(erzwingen?: boolean): void {
    super.updateMatrixWorld(erzwingen);
    if (this.position.y < 0) this.matrixWorld.elements[13] = OBERFLAECHE;
  }
}

/**
 * Hebt für die Dauer des Spiegelbilds an, was ganz hinter `kante` steht (um `hub`) und die Gäste (immer um
 * `GAST_HUB`), und gibt das Zurücksetzen zurück.
 * Ein um das Doppelte gehobener Gegenstand sieht im Spiegel aus wie an einem entsprechend tieferen Spiegel.
 */
function hebeHintergrund(szene: Object3D, kante: number, hub: number): () => void {
  const vorher: [Object3D, number][] = [];
  const kasten = new Box3();
  szene.traverse((ding) => {
    if (!(ding instanceof Mesh) || ding instanceof Reflector) return;
    const um = ding.name.startsWith(GAST)
      ? Math.min(GAST_HUB, hub)
      : hub * Math.min(1, (kante - kasten.setFromObject(ding).max.z) / UEBERGANG);
    if (um <= 0) return;
    vorher.push([ding, ding.position.y]);
    ding.position.y += um;
  });
  return () => {
    for (const [ding, y] of vorher) {
      ding.position.y = y;
      ding.updateMatrixWorld();
    }
  };
}

/** Waagerechte Spiegelfläche. Zeichnet die ganze Szene ein zweites Mal in ein Bild fester Größe. */
export function erzeugeSpiegelflaeche(breite: number, tiefe: number, staerke: number): Reflector {
  const flaeche = new Spiegelflaeche(new PlaneGeometry(breite, tiefe), {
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

  const spiegle = flaeche.onBeforeRender;
  flaeche.onBeforeRender = (...angaben) => {
    const tief = flaeche.position.y < 0;
    material.uniforms['tief']!.value = tief ? 1 : 0;
    const ziel = flaeche.getRenderTarget();
    if (tief && !ziel.texture.generateMipmaps) {
      // Lichtbahn und Schimmer lesen verkleinerte Fassungen des Spiegelbilds. Neu anlegen lassen.
      ziel.texture.generateMipmaps = true;
      ziel.texture.minFilter = LinearMipmapLinearFilter;
      ziel.dispose();
    }
    const zurueck = tief
      ? hebeHintergrund(angaben[1], flaeche.position.z - tiefe / 2, -2 * flaeche.position.y)
      : undefined;
    spiegle.apply(flaeche, angaben);
    zurueck?.();
  };
  return flaeche;
}
