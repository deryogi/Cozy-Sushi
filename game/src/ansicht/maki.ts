/**
 * Was nur das Maki braucht (Design 2.5): der Lachs in Streifen, das Aufrollen, die Teile beim Schneiden und ihr Weg
 * vom Brett. Alles folgt allein aus Stand und Rezept.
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

/** Woran ein Teil eines Werkstücks mit `neben` wiederzuerkennen ist: ein fertiges Stück an seiner Nummer, sonst am Modell. */
export const teilId = (rezept: Rezept, modell: string, nummer: number): string =>
  modell === rezept.ergibt.modell ? stueckId(rezept, nummer) : modell;

/**
 * Die Streifen, die dieser Schnitt ergibt: die Teile, die der Handgriff danach ablegen lässt, solange es keine fertigen
 * Stücke sind. null, wenn hier die Rolle geschnitten wird.
 */
export function streifen(rezept: Rezept, schneiden: Schneiden) {
  const danach = rezept.handgriffe[rezept.handgriffe.indexOf(schneiden) + 1];
  const teile = danach?.geste === 'ablegen' ? rezept.werkstuecke[danach.gegenstand] : undefined;
  return teile?.every(({ modell, neben }) => neben && modell !== rezept.ergibt.modell) ? teile : null;
}

/** Wer nebeneinander auf gleicher Höhe liegt, wird einzeln eingerollt: je Teil ein Stück an seinem Ort. */
const einzeln = (stueck: Stueck): Stueck[] =>
  stueck.flach
    ? stueck.teile.map((teil) => ({
        ...stueck,
        name: teil.modell,
        ort: [stueck.ort[0] + teil.versatz[0], stueck.ort[1] + teil.versatz[1]],
        teile: [{ ...teil, versatz: [0, 0] }],
        flach: false,
      }))
    : [stueck];

/** Was flach daliegt, endet vorn an der Rolle. Sie wandert mit dem Fingerweg nach hinten und wächst dabei. */
export function rollend(rezept: Rezept, { kante, weg, rolle }: Rollen, flach: Stueck[], gerollt: number): Stueck[] {
  if (!(gerollt > 0)) return flach;
  const vorn = kante[1] + Math.min(gerollt, weg);
  const dick = ROLLE_ANFANG + (1 - ROLLE_ANFANG) * Math.min(1, gerollt / weg);
  // Wie hoch etwas liegt, steht fest: Gestaucht träfe die Suche darunter auf die Rillen der Matte, und es flimmerte.
  const hoehe = (anzahl: number) => ({ fussAuf: { modelle: flach.slice(0, anzahl).map((stueck) => stueck.teile[0]!.modell), anteil: 1 } });
  return [
    // Die Streifen liegen beide auf dem, was unter ihnen ist, nicht einer auf dem anderen.
    ...flach.flatMap((stueck, i) => einzeln(stueck).map((teil) => ({ ...teil, ab: vorn, ...(i > 0 && hoehe(i)) }))),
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

/** Wo die Teile nach dem Umlegen liegen: wie im Rezept, nur zwischen je zwei Reihen mit einer Fuge, ganz offen bei `luecke`. */
function mitFugen(orte: readonly Ort[], luecke = LUECKE): Ort[] {
  const reihen = [...new Set(orte.map(([, y]) => y))].sort((a, b) => a - b);
  return orte.map(([x, y]) => [x, y + (reihen.indexOf(y) - (reihen.length - 1) / 2) * 2 * luecke]);
}

/**
 * Die Streifen nach ihrem Schnitt. `ziel` ist, wie sie laut Rezept liegen, `anteil` (0 bis 1) der Übergang danach: Erst
 * geht eine Fuge auf, dann gleiten sie quer auf ihre versetzten Plätze. Nur die vorderen rücken dafür nach vorn, hinten
 * ist bis zur Matte kein Platz. Die Fuge bleibt, bis der Spieler sie aufnimmt.
 */
export function auseinander({ schnitte }: Schneiden, ziel: Stueck, anteil: number): Stueck {
  const t = weich((anteil - OEFFNEN) / (1 - OEFFNEN));
  const fuge = LUECKE * weich(anteil / OEFFNEN);
  const orte = mitFugen(ziel.teile.map(({ versatz }) => versatz), fuge);
  const teile = ziel.teile.map((teil, i): Stueck['teile'][number] => ({ ...teil, versatz: [orte[i]![0] * t, orte[i]![1] - fuge] }));
  // Während sie sich trennen, steht ihr Ort in jedem Augenblick fest, auf dem Lack.
  return { ...ziel, ort: zwischen(schnitte[0]!.orte[0]!, ziel.ort, t), teile, ...(anteil < 1 && { fest: true, auf: null }) };
}

/**
 * Die Teile nach `fertig` Schnitten. `umlegen` (0 bis 1) sagt, wie weit sie sich zurechtgelegt haben: Von dort, wo
 * der Schnitt sie getrennt hat, erst nach hinten oder vorn, dann zur Mitte. null heißt: Sie liegen.
 */
export function geschnittene(rezept: Rezept, schneiden: Schneiden, fertig: number, umlegen: number | null): Stueck {
  const { aufbau, schnitte } = schneiden;
  // Die Scheibe, die zu Streifen wird, liegt auf dem Lack, die Rolle auf dem Brett.
  const scheibe = streifen(rezept, schneiden) !== null;
  const unterlage = scheibe ? null : aufbau[0]?.modell;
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
    // Die Scheibe ist schon das Teil, das gerade aus der Schüssel kam.
    const id = scheibe ? modell : stueckId(rezept, nummer << (schnitte.length - s));
    return { id, modell, versatz, rueckt: { modell, mal, dazu } };
  });
  return { name: TEILE, ort: mitte, teile, flach: true, ...(unterlage !== undefined && { auf: unterlage }) };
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
