/**
 * Was nur das Maki braucht (Design 2.5): das Aufrollen, die Teile beim Schneiden und ihr Weg vom Brett. Alles folgt
 * allein aus Stand und Rezept.
 */
import type { Handgriff, Ort, Rezept } from '../schema/index.ts';
import type { Stueck } from './stueck.ts';
import { weich, zwischen } from './weg.ts';

type Rollen = Extract<Handgriff, { geste: 'rollen' }>;
type Schneiden = Extract<Handgriff, { geste: 'linie' }>;

/** So heißen die Teile, die beim Schneiden daliegen. */
export const TEILE = 'teile';
/** So weit rückt jede Seite eines Schnitts ab: zusammen eine Fuge von 3 %B. */
const LUECKE = 1.5;
/** In diesem Anteil der Bewegung nach einem Schnitt geht die Fuge auf. */
const OEFFNEN = 0.25;
/** So dick ist die Rolle am Anfang, als Anteil der fertigen. */
const ROLLE_ANFANG = 0.35;

/**
 * An dieser Nummer ist ein fertiges Stück vom ersten Handgriff bis auf die Ablage wiederzuerkennen. Die Rolle ist
 * Stück 0, jedes Teil heißt wie sein linkes Stück.
 */
export const stueckId = ({ ergibt }: Rezept, nummer: number): string => `${ergibt.modell}-${nummer}`;

/** Was flach daliegt, endet vorn an der Rolle. Sie wandert mit dem Fingerweg nach hinten und wächst dabei. */
export function rollend(rezept: Rezept, { kante, weg, rolle }: Rollen, flach: Stueck[], gerollt: number): Stueck[] {
  if (!(gerollt > 0)) return flach;
  const vorn = kante[1] + Math.min(gerollt, weg);
  const dick = ROLLE_ANFANG + (1 - ROLLE_ANFANG) * Math.min(1, gerollt / weg);
  // Wie hoch etwas liegt, steht fest: Gestaucht träfe die Suche darunter auf die Rillen der Matte, und es flimmerte.
  const hoehe = (anzahl: number) => ({ fussAuf: { modelle: flach.slice(0, anzahl).map((stueck) => stueck.teile[0]!.modell), anteil: 1 } });
  return [
    ...flach.map((stueck, i) => ({ ...stueck, ab: vorn, ...(i > 0 && hoehe(i)) })),
    {
      name: rolle,
      ort: [kante[0], vorn],
      teile: [{ id: stueckId(rezept, 0), modell: rolle, versatz: [0, 0], masse: [1, dick, dick] }],
      // Auf der Matte, nicht auf dem Reis, der unter ihr verschwindet.
      ...hoehe(1),
      fest: true,
    },
  ];
}

/** Wo die Teile nach dem Umlegen liegen: wie im Rezept, nur zwischen je zwei Reihen mit einer Fuge. */
function mitFugen(orte: readonly Ort[]): Ort[] {
  const reihen = [...new Set(orte.map(([, y]) => y))].sort((a, b) => a - b);
  return orte.map(([x, y]) => [x, y + (reihen.indexOf(y) - (reihen.length - 1) / 2) * 2 * LUECKE]);
}

/**
 * Die Teile nach `fertig` Schnitten. `umlegen` (0 bis 1) sagt, wie weit sie sich zurechtgelegt haben: Von dort, wo
 * der Schnitt sie getrennt hat, erst nach hinten oder vorn, dann zur Mitte. null heißt: Sie liegen.
 */
export function geschnittene(rezept: Rezept, { aufbau, schnitte }: Schneiden, fertig: number, umlegen: number | null): Stueck {
  const s = Math.min(fertig, schnitte.length - 1);
  const { modell, orte } = schnitte[s]!;
  const mitte = schnitte[0]!.orte[0]!;
  const teile = mitFugen(orte).map((ziel, nummer) => {
    let [x, y] = ziel;
    let [mal, dazu] = [0, 0];
    if (umlegen !== null && s > 0) {
      const seite = nummer % 2 ? 1 : -1;
      const [vx, vy] = mitFugen(schnitte[s - 1]!.orte)[nummer >> 1]!;
      const quer = weich(2 * umlegen - 1);
      [x, y] = [vx + (ziel[0] - vx) * quer, vy + (ziel[1] - vy) * weich(2 * umlegen)];
      // Noch steht jedes neben der Mitte seines Ganzen, um seine halbe Breite und die Lücke.
      [mal, dazu] = [0.5 * seite * (1 - quer), LUECKE * seite * weich(umlegen / OEFFNEN) * (1 - quer)];
    }
    const versatz: Ort = [x - mitte[0], y - mitte[1]];
    return { id: stueckId(rezept, nummer << (schnitte.length - s)), modell, versatz, rueckt: { modell, mal, dazu } };
  });
  return { name: TEILE, ort: mitte, teile, flach: true, ...(aufbau[0] && { auf: aufbau[0].modell }) };
}

/** Von vorn nach hinten, auf gleicher Höhe von links nach rechts. */
const nachLage = ([ax, ay]: Ort, [bx, by]: Ort): number => ay - by || ax - bx;

/**
 * Nach dem letzten Schnitt: Die 8 Stücke rücken auseinander, gleiten dann vom Brett an ihren Platz in `ziel` und
 * kippen dabei auf die Schnittfläche. `anteil` läuft von 0 bis 1.
 */
export function vomBrett({ aufbau, schnitte }: Schneiden, ziel: Stueck, anteil: number): Stueck {
  const letzter = schnitte.at(-1)!;
  const mitte = schnitte[0]!.orte[0]!;
  const t = weich((anteil - OEFFNEN) / (1 - OEFFNEN));
  const fuge = LUECKE * weich(anteil / OEFFNEN);
  const aufDemBrett = mitFugen(letzter.orte)
    .flatMap((ort) => [-1, 1].map((seite) => ({ ort, seite })))
    .sort((a, b) => nachLage(a.ort, b.ort) || a.seite - b.seite);
  /** Wer vorn liegt, bekommt einen Platz vorn: So kreuzen sich wenige Wege. */
  const reihenfolge = ziel.teile.map((_, i) => i).sort((a, b) => nachLage(ziel.teile[a]!.versatz, ziel.teile[b]!.versatz));
  const teile = ziel.teile.map((teil, i) => {
    const von = aufDemBrett[reihenfolge.indexOf(i)];
    if (!von) return teil;
    const { ort, seite } = von;
    return {
      ...teil,
      versatz: zwischen([ort[0] - mitte[0], ort[1] - mitte[1]], teil.versatz, t),
      // Ein Stück ist ein halbes Viertel, seine Mitte liegt eine Viertelbreite neben dessen Mitte.
      rueckt: { modell: letzter.modell, mal: 0.25 * seite * (1 - t), dazu: fuge * seite * (1 - t) },
      kipp: 90 * seite * (1 - t),
      stuerzt: true,
    };
  });
  const brett = aufbau[0]?.modell;
  return {
    ...ziel,
    ort: zwischen(mitte, ziel.ort, t),
    teile,
    fest: true,
    ...(brett !== undefined && { fussAuf: { modelle: [brett], anteil: 1 - t } }),
  };
}
