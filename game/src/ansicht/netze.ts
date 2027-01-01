/** Die Netze der Werkstücke. Fehlt ein Modell, steht ein Platzhalter da, und das Spiel läuft weiter. */
import type { Material, Mesh } from 'three';
import { baueModell, palette } from '../engine/index.ts';
import type { Modell } from '../schema/index.ts';

/** Grundfläche eines Platzhalters, dessen Maße in keiner Datendatei stehen, und die angenommene Höhe. */
const PLATZHALTER = { breite: 20, hoehe: 10, tiefe: 20 };
const PLATZHALTER_FARBE = 'stoff-creme';

export type Grundflaeche = { breite: number; tiefe: number };

/** Breite, Höhe und Tiefe eines Modells in %B. */
export const masseVon = ({ schichten, voxel }: Modell): [number, number, number] => [
  schichten[0]![0]!.length * voxel,
  schichten.length * voxel,
  schichten[0]!.length * voxel,
];

/**
 * `netz` gibt je Aufruf ein neues Netz mit dem Namen des Modells. Gebaut wird jedes Modell nur einmal, alle Netze
 * davon teilen sich Geometrie und Material. `bekannt` nennt Maße, die schon in den Daten stehen.
 * `bauplan` ist das Modell dazu, beim Platzhalter ein Quader, `vorhanden` sagt, ob es das Modell wirklich gibt.
 * `baue` macht aus einem abgewandelten Bauplan ein eigenes Netz mit demselben Material.
 */
export function erzeugeNetze(holeModell: (id: string) => Modell, material: Material, bekannt: Record<string, Grundflaeche>) {
  const geladen = new Map<string, Modell | null>();
  const vorlagen = new Map<string, Mesh>();

  function lade(id: string): Modell | null {
    let modell = geladen.get(id);
    if (modell === undefined) {
      try {
        modell = holeModell(id);
      } catch (fehler) {
        console.warn(`Modell "${id}" fehlt: ${(fehler as Error).message}`);
        modell = null;
      }
      geladen.set(id, modell);
    }
    return modell;
  }

  function platzhalter(id: string): Modell {
    const { breite, tiefe } = bekannt[id] ?? PLATZHALTER;
    const schicht = Array.from({ length: tiefe }, () => 'p'.repeat(breite));
    return {
      id,
      voxel: 1,
      farben: { p: PLATZHALTER_FARBE },
      schichten: Array.from({ length: PLATZHALTER.hoehe }, () => schicht),
    };
  }

  const bauplan = (id: string): Modell => lade(id) ?? platzhalter(id);
  const baue = (modell: Modell): Mesh => baueModell(modell, palette, material);

  return {
    bauplan,
    baue,
    vorhanden: (id: string): boolean => lade(id) !== null,
    /** Alle späteren Netze dieses Modells sind wie `vorlage` und teilen sich deren Geometrie. */
    ersetze: (id: string, vorlage: Mesh): void => void vorlagen.set(id, vorlage),
    netz(id: string): Mesh {
      let vorlage = vorlagen.get(id);
      if (!vorlage) vorlagen.set(id, (vorlage = baue(bauplan(id))));
      return vorlage.clone();
    },
  };
}
