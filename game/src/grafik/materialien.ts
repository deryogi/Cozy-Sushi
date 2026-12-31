import { type Material, MeshStandardMaterial } from 'three';
import type { Materialquelle } from '../engine/index.ts';
import type { Palette } from '../schema/index.ts';

/**
 * Wölbung je Farbe: kippt die Flächennormale vom Modellmittelpunkt weg (je Welteinheit).
 * Voxelflächen sind sonst gleichmäßig hell. So läuft ein weicher Glanz über Fisch und Glasur.
 */
const WOELBUNG: Record<string, number> = {
  lachs: 0.035,
  'lachs-hell': 0.035,
  'lachs-fett': 0.035,
  porzellan: 0.012,
  'porzellan-hell': 0.012,
  'porzellan-rand': 0.012,
  nori: 0.02,
  'nori-glanz': 0.02,
  gurke: 0.02,
  sojasauce: 0.08,
};

function woelbe(material: MeshStandardMaterial, staerke: number): void {
  material.onBeforeCompile = (shader) => {
    shader.uniforms['woelbung'] = { value: staerke };
    shader.vertexShader = `uniform float woelbung;\n${shader.vertexShader}`.replace(
      '#include <beginnormal_vertex>',
      '#include <beginnormal_vertex>\nobjectNormal = normalize(objectNormal + vec3(position.x, 0.0, position.z) * woelbung);',
    );
  };
}

/** Ein gemeinsames Material je Palettenfarbe. Spiegelungen kommen aus der Umgebung der Szene. */
export function erzeugeMaterialien(palette: Palette): Materialquelle {
  const materialien = new Map<string, Material>();
  for (const [name, wert] of Object.entries(palette.farben)) {
    const material = new MeshStandardMaterial({
      name,
      color: wert.farbe,
      roughness: wert.rauheit,
      metalness: wert.metall,
      emissive: wert.farbe,
      emissiveIntensity: wert.leuchten,
    });
    const woelbung = WOELBUNG[name];
    if (woelbung) woelbe(material, woelbung);
    materialien.set(name, material);
  }
  return (name) => {
    const material = materialien.get(name);
    if (!material) throw new Error(`Farbe "${name}" fehlt in assets/palette.json`);
    return material;
  };
}
