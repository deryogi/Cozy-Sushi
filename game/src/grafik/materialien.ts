import { type Material, MeshStandardMaterial } from 'three';
import type { Materialquelle } from '../engine/index.ts';
import type { Palette } from '../schema/index.ts';

/** Ein gemeinsames Material je Palettenfarbe. Spiegelungen kommen aus der Umgebung der Szene. */
export function erzeugeMaterialien(palette: Palette): Materialquelle {
  const materialien = new Map<string, Material>();
  for (const [name, wert] of Object.entries(palette.farben)) {
    materialien.set(
      name,
      new MeshStandardMaterial({
        name,
        color: wert.farbe,
        roughness: wert.rauheit,
        metalness: wert.metall,
        emissive: wert.farbe,
        emissiveIntensity: wert.leuchten,
      }),
    );
  }
  return (name) => {
    const material = materialien.get(name);
    if (!material) throw new Error(`Farbe "${name}" fehlt in assets/palette.json`);
    return material;
  };
}
