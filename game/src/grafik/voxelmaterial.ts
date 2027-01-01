import { Color, MeshStandardMaterial, Matrix4, type Object3D, type Scene, type WebGLProgramParametersWithUniforms, type WebGLRenderer } from 'three';
import { palette } from '../engine/index.ts';

/**
 * Das Dunkel in der Tür (B-126). Das Netz mit diesem Namen ist die Tür, `baueModell` benennt es nach seinem Modell.
 * Was in ihrer Öffnung tief hinten steht, ist so dunkel wie ihre Rückseite und wird nach vorn hin hell.
 * Zuerst taucht dabei ein einfarbiger Umriss auf, dann kommen die eigenen Farben: So erscheint ein Gast als ganze
 * Figur, statt mit Gesicht und Bauch durch eine Fläche zu stoßen oder mit den hellen Teilen voraus.
 */
export const TUER = 'tuer';

/**
 * Maße in Welteinheiten ab dem Ort der Tür (Mitte ihrer Unterseite), passend zum Modell `tuer`.
 * Die Tür schaut nach +z. Dunkel wird nur, was zwischen den Pfosten, über dem Boden und unter dem Vorhang liegt.
 * Wie hell ein Netz ist, bestimmt allein sein Ort in z, darum wechselt eine Figur überall zugleich:
 * bis `schwarz` gar nicht zu sehen, ab `hell` wie überall sonst. Seine eigenen Farben zeigt es erst,
 * wenn es schon den Anteil `farbeAb` der vollen Helligkeit hat.
 */
export const OEFFNUNG = { halbeBreite: 20, hoehe: 56, schwarz: -8, hell: 24, farbeAb: 0.35 };

const DUNKEL = palette.farben['nacht']!;
/** Der Ton des Umrisses, ein warmes Braun, etwa so hell wie ein Fell. */
const UMRISS = palette.farben['holz-hell']!;

const zahl = (wert: number): string => wert.toFixed(2);

/**
 * Als Klasse, damit auch eine Kopie (`clone`) die Werte aus den Eckpunkten liest.
 * Ein nur zugewiesenes `onBeforeCompile` ginge beim Kopieren verloren.
 */
class Voxelmaterial extends MeshStandardMaterial {
  /** Lage der Tür in der Welt. Lauter Nullen, wenn die Szene keine hat. */
  private readonly tuer = { value: new Matrix4() };

  constructor() {
    super({ name: 'voxel', vertexColors: true });
  }

  /** Läuft vor jedem Netz, also auch, bevor der Zeichner die Werte des Materials an die Grafikkarte gibt. */
  override onBeforeRender(_zeichner: WebGLRenderer, szene: Scene): void {
    const tuer: Object3D | undefined = szene.getObjectByName(TUER);
    if (tuer) this.tuer.value.copy(tuer.matrixWorld);
    else this.tuer.value.elements.fill(0);
  }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms): void {
    shader.uniforms['tuer'] = this.tuer;
    shader.uniforms['dunkelfarbe'] = { value: new Color(DUNKEL.farbe) };
    shader.uniforms['umrissfarbe'] = { value: new Color(UMRISS.farbe) };
    // Die gewölbte Normale bleibt länger als 1: Nur so rechnet die Grafikkarte zwischen weit entfernten Ecken richtig,
    // und ein großes verschmolzenes Rechteck glänzt wie viele einzelne Voxelflächen.
    shader.vertexShader = `attribute vec4 eigen;\nvarying vec4 vEigen;\nuniform mat4 tuer;\nvarying float vHell;\ncentroid varying vec3 vZurTuer;\n${shader.vertexShader}`
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vEigen = eigen;
        vec3 gewoelbt = objectNormal + vec3(position.x, 0.0, position.z) * eigen.w;
        objectNormal = normalize(gewoelbt);`,
      )
      .replace('#include <normal_vertex>', '#include <normal_vertex>\nvNormal = transformedNormal * length(gewoelbt);')
      .replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        vZurTuer = (modelMatrix * vec4(position, 1.0)).xyz - tuer[3].xyz;
        // Die Tür selbst bleibt, wie sie ist: An ihr richtet sich alles andere aus. Als Tür gilt nur, was genau
        // wie sie steht, also am selben Ort, gleich gedreht und gleich groß. Nah bei ihr zu stehen reicht nicht.
        vHell = tuer[3].w > 0.5 && modelMatrix != tuer
          ? smoothstep(${zahl(OEFFNUNG.schwarz)}, ${zahl(OEFFNUNG.hell)}, modelMatrix[3].z - tuer[3].z)
          : 1.0;`,
      );
    // `centroid`: Sonst rechnet die Kantenglättung den Ort am Rand schmaler Flächen über die Fläche hinaus, und
    // einzelne Bildpunkte fielen aus der Öffnung. Die untere Grenze liegt unter dem Boden, damit Füße darauf dazugehören.
    // Im Dunkel gleicht alles der Rückseite der Tür: Farbe, matte Oberfläche und die Richtung nach vorn.
    // `dunkel` führt dorthin, `eigenfarbe` vom einfarbigen Umriss zu den Farben des Netzes.
    shader.fragmentShader = `varying vec4 vEigen;\nuniform vec3 dunkelfarbe;\nuniform vec3 umrissfarbe;\nvarying float vHell;\ncentroid varying vec3 vZurTuer;\n${shader.fragmentShader}`
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float dunkel = abs(vZurTuer.x) < ${zahl(OEFFNUNG.halbeBreite - 0.1)}
          && vZurTuer.y > -1.0 && vZurTuer.y < ${zahl(OEFFNUNG.hoehe - 0.1)} ? 1.0 - vHell : 0.0;
        float eigenfarbe = dunkel > 0.0 ? smoothstep(${zahl(OEFFNUNG.farbeAb)}, 1.0, vHell) : 1.0;
        diffuseColor.rgb = mix(dunkelfarbe, mix(umrissfarbe, diffuseColor.rgb, eigenfarbe), 1.0 - dunkel);`,
      )
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = mix(${zahl(DUNKEL.rauheit)}, vEigen.x, eigenfarbe);`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = mix(${zahl(DUNKEL.metall)}, vEigen.y, eigenfarbe);`)
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        if (dunkel > 0.0) normal = normalize(mix(viewMatrix[2].xyz, normal, eigenfarbe));`,
      )
      // Dazugezählt, damit eine Kopie über `emissive` zusätzlich aufleuchten kann.
      .replace(
        '#include <emissivemap_fragment>',
        'totalEmissiveRadiance += diffuseColor.rgb * vEigen.z * eigenfarbe;',
      );
  }
}

/**
 * Das eine Material für alle Voxelmodelle. Farbe und Oberfläche stehen je Eckpunkt in der Geometrie:
 * - `color`, 3 Werte: Farbe im linearen Farbraum, also `new Color(farbe)`
 * - `eigen`, 4 Werte: Rauheit, Metall, Leuchten, Wölbung
 *
 * Die Wölbung kippt die Flächennormale vom Ursprung des Modells weg (je Welteinheit), damit der Glanz
 * nicht flächig wirkt. `position` muss deshalb in Welteinheiten ab der Mitte der Unterseite stehen.
 *
 * Steht in der Szene eine Tür (`TUER`), ist es in ihrer Öffnung hinten dunkel, siehe `OEFFNUNG`.
 */
export function erzeugeVoxelmaterial(): MeshStandardMaterial {
  return new Voxelmaterial();
}
