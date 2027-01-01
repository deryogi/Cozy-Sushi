/**
 * Das Reisfeld beim Ausstreichen (Design 2.5, M2): ein einziges Netz, von dem nur die bedeckten Kästchen zu sehen
 * sind. Beim Aufbau wird das Modell in Kästchen zerlegt und wieder zu einer Geometrie zusammengesetzt. Danach
 * ändert sich nur noch, welche Dreiecke gezeichnet werden.
 */
import { BufferAttribute, BufferGeometry, type Material, Mesh } from 'three';
import { baueModell, palette } from '../engine/index.ts';
import type { Modell } from '../schema/index.ts';

/** So lange braucht ein Kästchen, bis es ganz dasteht, in Sekunden Bildzeit. */
const AUFGEHEN = 0.15;
/** So niedrig beginnt es. */
const ANFANG = 0.3;
const MERKMALE = [
  ['position', 3],
  ['normal', 3],
  ['color', 3],
  ['eigen', 4],
] as const;

type Kasten = { vonIndex: number; bisIndex: number; vonEcke: number; bisEcke: number; hoch: number; da: boolean };

/** Die Voxel einer Achse, die zu Kästchen `nummer` von `anzahl` gehören: Es zählt die Mitte des Voxels. */
const anteil = (voxel: number, anzahl: number, nummer: number): number[] =>
  Array.from({ length: voxel }, (_, i) => i).filter((i) => Math.floor(((i + 0.5) * anzahl) / voxel) === nummer);

export function erzeugeStreufeld(modell: Modell, { spalten, zeilen }: { spalten: number; zeilen: number }, material: Material) {
  const { schichten, voxel } = modell;
  const [nx, nz] = [schichten[0]![0]!.length, schichten[0]!.length];
  const werte: number[][] = MERKMALE.map(() => []);
  const index: number[] = [];
  /** Wie `kaestchen` im Schema: Zeile für Zeile, die vorderste zuerst. Vorn ist im Modell das größte z. */
  const kaesten: Kasten[] = Array.from({ length: spalten * zeilen }, (_, nummer) => {
    const xs = anteil(nx, spalten, nummer % spalten);
    const zs = anteil(nz, zeilen, zeilen - 1 - Math.floor(nummer / spalten));
    const [vonIndex, vonEcke] = [index.length, werte[0]!.length / 3];
    if (xs.length > 0 && zs.length > 0) {
      const ausschnitt: Modell = {
        ...modell,
        schichten: schichten.map((schicht) => zs.map((z) => schicht[z]!.slice(xs[0], xs.at(-1)! + 1))),
      };
      const geometrie = baueModell(ausschnitt, palette, material).geometry;
      // `baueModell` stellt den Ausschnitt um seine eigene Mitte, er gehört an seine Stelle im Feld.
      geometrie.translate((xs[0]! + xs.length / 2 - nx / 2) * voxel, 0, (zs[0]! + zs.length / 2 - nz / 2) * voxel);
      for (const i of geometrie.getIndex()!.array) index.push(vonEcke + i);
      MERKMALE.forEach(([name], m) => {
        for (const wert of geometrie.getAttribute(name).array) werte[m]!.push(wert);
      });
      geometrie.dispose();
    }
    return { vonIndex, bisIndex: index.length, vonEcke, bisEcke: werte[0]!.length / 3, hoch: 1, da: true };
  });

  const geometrie = new BufferGeometry();
  MERKMALE.forEach(([name, breite], m) => geometrie.setAttribute(name, new BufferAttribute(new Float32Array(werte[m]!), breite)));
  const ganz = Uint32Array.from(index);
  geometrie.setIndex(new BufferAttribute(ganz.slice(), 1));
  // Einmal für das volle Feld, danach nie neu: So steht es immer an derselben Stelle.
  geometrie.computeBoundingBox();
  geometrie.computeBoundingSphere();
  const netz = new Mesh(geometrie, material);
  netz.name = modell.id;
  netz.castShadow = true;
  netz.receiveShadow = true;

  const orte = geometrie.getAttribute('position') as BufferAttribute;
  const ruhe = Float32Array.from(orte.array);
  const liste = geometrie.getIndex()!;
  const setzeHoehe = (kasten: Kasten): void => {
    for (let ecke = kasten.vonEcke; ecke < kasten.bisEcke; ecke++) orte.setY(ecke, ruhe[3 * ecke + 1]! * kasten.hoch);
    orte.needsUpdate = true;
  };
  /** War das Feld im Bild davor schon zu sehen? Sonst steht alles gleich fertig da, etwa nach dem Laden. */
  let warDa = false;
  const gewuenscht = new Set<number>();

  return {
    netz,
    /** `bedeckt` nennt die Kästchen mit ihrer Nummer, null heißt das ganze Feld. `sichtbar`: Liegt es gerade da? */
    zeige(bedeckt: readonly number[] | null, sichtbar: boolean, sekunden: number): void {
      gewuenscht.clear();
      for (const nummer of bedeckt ?? []) gewuenscht.add(nummer);
      let geaendert = false;
      kaesten.forEach((kasten, nummer) => {
        const da = bedeckt === null || gewuenscht.has(nummer);
        let hoch = kasten.hoch;
        if (da !== kasten.da) {
          kasten.da = da;
          geaendert = true;
          hoch = da && warDa ? ANFANG : 1;
        } else if (hoch < 1) {
          hoch = warDa ? Math.min(1, hoch + sekunden / AUFGEHEN) : 1;
        }
        if (hoch === kasten.hoch) return;
        kasten.hoch = hoch;
        setzeHoehe(kasten);
      });
      warDa = sichtbar;
      if (!geaendert) return;
      let laenge = 0;
      for (const { da, vonIndex, bisIndex } of kaesten) {
        if (!da) continue;
        (liste.array as Uint32Array).set(ganz.subarray(vonIndex, bisIndex), laenge);
        laenge += bisIndex - vonIndex;
      }
      liste.needsUpdate = true;
      geometrie.setDrawRange(0, laenge);
    },
  };
}
