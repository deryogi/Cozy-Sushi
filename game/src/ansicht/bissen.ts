/**
 * Das angebissene Sushi (E-063): dasselbe Modell, dem zum Gast hin Voxel fehlen. Das Raster bleibt gleich groß, darum
 * bleibt die Kante, die stehen bleibt, genau an ihrem Ort.
 */
import type { Modell } from '../schema/index.ts';

/** So viele Bissen braucht ein Stück, in gleichen Abständen über die Essdauer (E-063). */
export const BISSE = 3;

/** Von wo bis wo in `belegt` etwas liegt: erste Stelle und Länge. */
function strecke(belegt: readonly boolean[]): [number, number] {
  const erste = belegt.indexOf(true);
  return [erste, belegt.lastIndexOf(true) - erste + 1];
}

/**
 * `modell` nach `bisse` Bissen. Gekürzt wird entlang seiner Länge: Was länger in x ist, verliert sein rechtes Ende,
 * das auf dem Servierbrett zur Mitte des Gasts zeigt, Rundes und Längliches in z die Seite beim Gast (hinten).
 */
export function angebissen(modell: Modell, bisse: number): Modell {
  const { schichten } = modell;
  const spalten = Array.from(schichten[0]![0]!, (_, x) => schichten.some((schicht) => schicht.some((reihe) => reihe[x] !== '.')));
  const reihen = schichten[0]!.map((_, z) => schichten.some((schicht) => /[^.]/.test(schicht[z]!)));
  const [links, breite] = strecke(spalten);
  const [hinten, tiefe] = strecke(reihen);
  const bleibt = (laenge: number) => Math.round((laenge * (BISSE - bisse)) / BISSE);
  const quer = breite > tiefe;
  const fehlt = (x: number, z: number) => (quer ? x >= links + bleibt(breite) : z < hinten + tiefe - bleibt(tiefe));
  return {
    ...modell,
    schichten: schichten.map((schicht) =>
      schicht.map((reihe, z) => Array.from(reihe, (zeichen, x) => (fehlt(x, z) ? '.' : zeichen)).join('')),
    ),
  };
}
