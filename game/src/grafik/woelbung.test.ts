import { type MeshStandardMaterial, type WebGLProgramParametersWithUniforms } from 'three';
import { expect, test } from 'vitest';
import { palette } from '../engine/index.ts';
import { erzeugeMaterialien } from './materialien.ts';

// Übergang: Solange die Tabelle `WOELBUNG` in `materialien.ts` steht, muss die Palette dieselben Werte nennen.
// Dieser Test darf mit B-065 zusammen mit der Tabelle und `erzeugeMaterialien` verschwinden.

/** Ausdrücklich genannt, damit auch auffällt, wenn eine dieser Farben ganz aus der Palette verschwindet. */
const GEWOELBT = [
  'gurke',
  'lachs',
  'lachs-fett',
  'lachs-hell',
  'nori',
  'nori-glanz',
  'porzellan',
  'porzellan-hell',
  'porzellan-rand',
  'sojasauce',
];

/** Die Wölbung, die das bisherige Material an den Shader gibt. Die Tabelle selbst ist nicht nach außen sichtbar. */
function woelbungImMaterial(material: MeshStandardMaterial): number {
  const shader = { uniforms: {}, vertexShader: '', fragmentShader: '' } as unknown as WebGLProgramParametersWithUniforms;
  material.onBeforeCompile(shader, undefined as never);
  return (shader.uniforms['woelbung']?.value as number | undefined) ?? 0;
}

test('die Palette nennt dieselbe Wölbung je Farbe wie das bisherige Material', () => {
  const material = erzeugeMaterialien(palette);
  const farben = Object.keys(palette.farben);
  const bisher = Object.fromEntries(
    farben.map((name) => [name, woelbungImMaterial(material(name) as MeshStandardMaterial)]),
  );
  const inDerPalette = Object.fromEntries(farben.map((name) => [name, palette.farben[name]!.woelbung]));

  expect(inDerPalette).toEqual(bisher);
  expect(farben.filter((name) => bisher[name]! > 0).sort()).toEqual(GEWOELBT);
});
