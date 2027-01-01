/** Die Netze der Werkstücke. Fehlt ein Modell, steht ein Platzhalter da, und das Spiel läuft weiter. */
import type { Material, Mesh } from 'three';
import { baueModell, palette } from '../engine/index.ts';
import type { Modell } from '../schema/index.ts';

/** Grundfläche eines Platzhalters, dessen Maße in keiner Datendatei stehen, und die angenommene Höhe. */
const PLATZHALTER = { breite: 20, hoehe: 10, tiefe: 20 };
const PLATZHALTER_FARBE = 'stoff-creme';

export type Grundflaeche = { breite: number; tiefe: number };

/**
 * Gibt je Aufruf ein neues Netz mit dem Namen des Modells. Gebaut wird jedes Modell nur einmal, alle Netze
 * davon teilen sich Geometrie und Material. `bekannt` nennt Maße, die schon in den Daten stehen.
 */
export function erzeugeNetze(holeModell: (id: string) => Modell, material: Material, bekannt: Record<string, Grundflaeche>) {
  const vorlagen = new Map<string, Mesh>();

  function platzhalter(id: string): Mesh {
    const { breite, tiefe } = bekannt[id] ?? PLATZHALTER;
    const wuerfel: Modell = { id, voxel: 1, farben: { p: PLATZHALTER_FARBE }, schichten: [['p']] };
    const netz = baueModell(wuerfel, palette, material);
    // Die Maße stecken in der Geometrie: `scale` des Netzes bleibt für Bewegungen frei.
    netz.geometry.scale(breite, PLATZHALTER.hoehe, tiefe);
    return netz;
  }

  function baue(id: string): Mesh {
    let modell: Modell;
    try {
      modell = holeModell(id);
    } catch (fehler) {
      console.warn(`Platzhalter für "${id}": ${(fehler as Error).message}`);
      return platzhalter(id);
    }
    return baueModell(modell, palette, material);
  }

  return (id: string): Mesh => {
    let vorlage = vorlagen.get(id);
    if (!vorlage) vorlagen.set(id, (vorlage = baue(id)));
    return vorlage.clone();
  };
}
