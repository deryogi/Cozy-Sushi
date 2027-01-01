import { type Material, MathUtils, type Mesh } from 'three';
import { baueModell, ladeModell, palette } from '../engine/index.ts';
import type { Balancing, Szene } from '../schema/index.ts';
import { auftritt } from './auftritt.ts';

/**
 * Baut je Hocker das Netz seines Gasts und setzt ihn auf den Platz. `zeige` stellt alle in die Haltung
 * des Moments, ohne Zeitangabe sitzen sie.
 */
export function stelleGaesteAuf(szene: Szene, gaeste: Balancing['gaeste'], material: Material) {
  const netze: Mesh[] = auftritt(szene, gaeste).map((_, nummer) =>
    baueModell(ladeModell(gaeste.arten[nummer % gaeste.arten.length]!), palette, material),
  );
  const zeige = (sekunden?: number): void => {
    auftritt(szene, gaeste, sekunden).forEach(({ sichtbar, ort, drehung, streckung }, nummer) => {
      const netz = netze[nummer]!;
      netz.visible = sichtbar;
      netz.position.set(...ort);
      netz.rotation.y = MathUtils.degToRad(drehung);
      // Das Netz selbst strecken, keine Gruppe darum: Sonst verzieht sich das Spiegelbild.
      const quer = 1 - (streckung - 1) / 2;
      netz.scale.set(quer, streckung, quer);
    });
  };
  zeige();
  return { netze, zeige };
}
