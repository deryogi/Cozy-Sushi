import { MeshStandardMaterial, type WebGLProgramParametersWithUniforms } from 'three';

/**
 * Als Klasse, damit auch eine Kopie (`clone`) die Werte aus den Eckpunkten liest.
 * Ein nur zugewiesenes `onBeforeCompile` ginge beim Kopieren verloren.
 */
class Voxelmaterial extends MeshStandardMaterial {
  constructor() {
    super({ name: 'voxel', vertexColors: true });
  }

  override onBeforeCompile(shader: WebGLProgramParametersWithUniforms): void {
    // Die gewölbte Normale bleibt länger als 1: Nur so rechnet die Grafikkarte zwischen weit entfernten Ecken richtig,
    // und ein großes verschmolzenes Rechteck glänzt wie viele einzelne Voxelflächen.
    shader.vertexShader = `attribute vec4 eigen;\nvarying vec4 vEigen;\n${shader.vertexShader}`
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        vEigen = eigen;
        vec3 gewoelbt = objectNormal + vec3(position.x, 0.0, position.z) * eigen.w;
        objectNormal = normalize(gewoelbt);`,
      )
      .replace('#include <normal_vertex>', '#include <normal_vertex>\nvNormal = transformedNormal * length(gewoelbt);');
    shader.fragmentShader = `varying vec4 vEigen;\n${shader.fragmentShader}`
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vEigen.x;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vEigen.y;')
      // Dazugezählt, damit eine Kopie über `emissive` zusätzlich aufleuchten kann.
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * vEigen.z;');
  }
}

/**
 * Das eine Material für alle Voxelmodelle. Farbe und Oberfläche stehen je Eckpunkt in der Geometrie:
 * - `color`, 3 Werte: Farbe im linearen Farbraum, also `new Color(farbe)`
 * - `eigen`, 4 Werte: Rauheit, Metall, Leuchten, Wölbung
 *
 * Die Wölbung kippt die Flächennormale vom Ursprung des Modells weg (je Welteinheit), damit der Glanz
 * nicht flächig wirkt. `position` muss deshalb in Welteinheiten ab der Mitte der Unterseite stehen.
 */
export function erzeugeVoxelmaterial(): MeshStandardMaterial {
  return new Voxelmaterial();
}
