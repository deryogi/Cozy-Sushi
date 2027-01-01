/** B-024: was jede Note sofort zeigt (Design 2.2) und das Leuchten beim Prachtstück (2.6). */
import { Box3, BoxGeometry, Group, MathUtils, Mesh, type MeshStandardMaterial, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Note, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { ALLE_STAENDE, kameraFuer, STAENDE, uebergang, OHNE_GAESTE } from './proben.probe.ts';
import { leuchtet } from './rueckmeldung.ts';
import { kippe } from './werkstueck.ts';

const { bewegung: zeiten, ablauf } = inhalte.balancing;

function baue() {
  const buehne = { szene: new Scene(), kamera: kameraFuer(), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, ladeModell);
  const zeige = (stand: Spielstand, ereignisse: Ereignis[] = [], sekunden = 0) => {
    arbeitsplatz.aktualisiere({ stand, finger: [0, 0], gezogen: null }, ereignisse, sekunden);
    buehne.szene.updateMatrixWorld(true);
    const netze = (buehne.szene.getObjectByName('arbeitsplatz')!.children as Group[]).flatMap((g) => g.children as Mesh[]);
    const zusatz = buehne.szene.getObjectByName('rueckmeldung')!.children as Mesh[];
    return {
      netz: (name: string) => netze.find((netz) => netz.name === name)!,
      netze: (name: string) => netze.filter((netz) => netz.name === name),
      streifen: zusatz.filter((netz) => netz.name === 'glanzstreifen'),
      funken: zusatz.filter((netz) => netz.name === 'funke'),
      wackelt: netze.filter((netz) => Math.abs(netz.rotation.z) > 1e-6).map((netz) => netz.name),
    };
  };
  return { ...buehne, zeige };
}

const fertig = (handgriff: string, note: Note): Ereignis[] => [{ art: 'handgriffFertig', handgriff, note, abweichung: 1, dauer: 1 }];

/** Jeder Handgriff: sein Stand danach und an welchen Teilen die Note zu sehen sein muss. */
const HANDGRIFFE: [string, Spielstand, string[]][] = [
  ['reis-formen', uebergang(STAENDE.auflegen(), 0.05), ['reisballen-sauber']],
  ['fisch-auflegen', uebergang(STAENDE.andruecken(), 0.05), ['reisballen-sauber', 'lachsscheibe']],
  ['andruecken', uebergang(STAENDE.anrichten(), 0.05), ['reisballen-sauber', 'lachsscheibe']],
  ['anrichten', { ...STAENDE.blueten(), ablauf: { art: 'blueten', seit: 0 } }, ['reisballen-sauber', 'lachsscheibe']],
];

describe.each(HANDGRIFFE)('%s', (handgriff, stand, teile) => {
  test('sauber: ein Glanzstreifen läuft 0,5 Sekunden über das Werkstück', () => {
    const { zeige } = baue();
    zeige(stand);
    const start = zeige(stand, fertig(handgriff, 'sauber'));
    expect(start.streifen).toHaveLength(teile.length);
    // Er liegt genau auf seinen Teilen.
    start.streifen.forEach((streifen, i) => {
      expect(streifen.geometry).toBe(start.netz(teile[i]!).geometry);
      expect(streifen.matrixWorld.elements).toEqual(start.netz(teile[i]!).matrixWorld.elements);
    });
    const mitte = (bild: typeof start) => (bild.streifen[0]!.material as unknown as { uniforms: { mitte: { value: number } } }).uniforms.mitte.value;
    const anfang = mitte(start);
    const halb = mitte(zeige(stand, [], zeiten.glanzstreifen / 2));
    expect(halb).toBeGreaterThan(anfang + 5);
    expect(mitte(zeige(stand, [], zeiten.glanzstreifen * 0.4))).toBeGreaterThan(halb + 5);
    expect(zeige(stand, [], zeiten.glanzstreifen * 0.1).streifen).toHaveLength(0);
    expect([start.funken.length, start.wackelt.length]).toEqual([0, 0]);
  });

  test('ordentlich: fünf Funken am Werkstück, die verfliegen', () => {
    const { zeige } = baue();
    zeige(stand);
    zeige(stand, fertig(handgriff, 'ordentlich'));
    const { funken, streifen, netz, wackelt } = zeige(stand, [], zeiten.glanzstreifen / 2);
    expect([funken.length, streifen.length, wackelt.length]).toEqual([5, 0, 0]);
    const ziel = netz(teile.at(-1)!).getWorldPosition(funken[0]!.position.clone());
    for (const funke of funken) {
      expect(Math.hypot(funke.position.x - ziel.x, funke.position.z - ziel.z)).toBeLessThan(30);
      expect(funke.position.y).toBeGreaterThan(ziel.y);
    }
    expect(new Set(funken.map((funke) => funke.position.toArray().map((w) => w.toFixed(1)).join())).size).toBe(5);
    expect(zeige(stand, [], zeiten.glanzstreifen / 2).funken).toHaveLength(0);
  });

  test('eigenwillig: das Werkstück wackelt einmal, 0,3 Sekunden', () => {
    const { zeige } = baue();
    zeige(stand);
    expect(zeige(stand, fertig(handgriff, 'eigenwillig')).wackelt).toEqual([]);
    const hin = zeige(stand, [], zeiten.wackeln / 4);
    expect(hin.wackelt).toEqual(teile);
    const winkel = hin.netz(teile[0]!).rotation.z;
    expect(winkel).toBeGreaterThan(0.1);
    const her = zeige(stand, [], zeiten.wackeln / 2);
    expect(her.netz(teile[0]!).rotation.z).toBeCloseTo(-winkel);
    expect([hin.funken.length, hin.streifen.length]).toEqual([0, 0]);
    expect(zeige(stand, [], zeiten.wackeln / 4).wackelt).toEqual([]);
  });
});

test('beim Wackeln bleiben Ballen und Scheibe aufeinander', () => {
  const { zeige } = baue();
  const stand = STAENDE.andruecken();
  const abstand = () => {
    const { netz } = zeige(stand, [], 0);
    return netz('lachsscheibe').position.distanceTo(netz('reisballen-sauber').position);
  };
  const ruhig = abstand();
  zeige(stand, fertig('fisch-auflegen', 'eigenwillig'));
  zeige(stand, [], zeiten.wackeln / 4);
  expect(abstand()).toBeCloseTo(ruhig, 5);
});

/** Wie weit die Oberseite eines Netzes in x und z geneigt ist. */
const neigung = (netz: Mesh) => {
  const { x, z } = new Vector3(0, 1, 0).applyQuaternion(netz.quaternion);
  return [x, z];
};

test.each([0, 90, 180, -135])('bei %d° gedrehtem Ballen kippen beide Teile gleich, und er bleibt auf dem Boden', (grad) => {
  const unten = new Mesh(new BoxGeometry(32, 10, 16).translate(0, 5, 0));
  const oben = new Mesh(new BoxGeometry(34, 4, 16).translate(0, 2, 0));
  oben.position.y = 10;
  unten.rotation.y = MathUtils.degToRad(grad);
  kippe([unten, oben], 0.25);
  for (const netz of [unten, oben]) {
    expect(neigung(netz)[0]).toBeCloseTo(-Math.sin(MathUtils.degToRad(9)));
    expect(neigung(netz)[1]).toBeCloseTo(0);
  }
  // Die tiefste Ecke berührt die Unterlage: Er taucht nicht ein und schwebt nicht.
  expect(new Box3().setFromObject(unten, true).min.y).toBeCloseTo(0);
});

test('halb herum geknetet, wackelt der Ballen im Spiel mit der Scheibe und nicht gegen sie', () => {
  const { zeige } = baue();
  zeige(STAENDE.formen(180));
  const stand = STAENDE.andruecken();
  zeige(stand, [], 1);
  zeige(stand, fertig('fisch-auflegen', 'eigenwillig'));
  const { netz } = zeige(stand, [], zeiten.wackeln / 4);
  const [reis, fisch] = [netz('reisballen-sauber'), netz('lachsscheibe')];
  expect(Math.abs(reis.rotation.y)).toBeCloseTo(Math.PI);
  expect(neigung(fisch)[0]).toBeLessThan(-0.1);
  expect(neigung(reis)[0]).toBeCloseTo(neigung(fisch)[0]!);
  expect(neigung(reis)[1]).toBeCloseTo(neigung(fisch)[1]!);
});

test('unbekannte Handgriffe, Stände ohne Werkstück und große Zeitschritte stören nicht', () => {
  const { zeige } = baue();
  // Ein zweiter Arbeitsplatz ohne Handgriffe für alle Stände: Je Stand einen zu bauen, sprengt die Testzeit.
  const ruhig = baue();
  for (const [, stand] of ALLE_STAENDE) {
    // Beim Nachrücken und Auffächern steht eine Scheibe schon laut Stand schräg.
    ruhig.zeige(stand);
    const ruhe = ruhig.zeige(stand, [], 1000).wackelt;
    for (const note of ['sauber', 'ordentlich', 'eigenwillig'] as const) {
      zeige(stand, [...fertig('gibt-es-nicht', note), ...fertig('anrichten', note)], 0);
      zeige(stand, [], 0);
      const danach = zeige(stand, [], 1000);
      expect([danach.streifen.length, danach.funken.length, danach.wackelt]).toEqual([0, 0, ruhe]);
    }
  }
});

describe('Wippen, wenn gerade nichts zu holen ist (Design 2.9)', () => {
  test.each([
    ['nur die angetippte Schüssel', STAENDE.frei(), { art: 'platzWippt', platz: 1 }, ['schuessel', 'schuessel-reis-4']],
    ['die Lagertür', STAENDE.bereit(), { art: 'tuerWippt' }, ['lagertuer']],
    ['das Fertige auf dem Teller', STAENDE.bereit(), { art: 'fertigesWippt' }, ['reisballen-sauber', 'lachsscheibe']],
  ] as [string, Spielstand, Ereignis, string[]][])('es wippt %s, einmal und kurz', (_, stand, ereignis, teile) => {
    const { zeige } = baue();
    zeige(stand);
    expect(zeige(stand, [ereignis]).wackelt).toEqual([]);
    expect(zeige(stand, [], zeiten.federn / 4).wackelt).toEqual(teile);
    expect(zeige(stand, [], zeiten.federn).wackelt).toEqual([]);
  });
});

describe('ein Schnitt (Design 2.2)', () => {
  const geschnitten = (note: Note, nummer: number): Ereignis[] => [{ art: 'geschnitten', zutat: 'lachs', nummer, note, abweichung: 1 }];

  test('zeigt seine Note nur an der abgeschnittenen Scheibe', () => {
    const { zeige } = baue();
    const stand = STAENDE.nachruecken(3, 0.2);
    zeige(stand);
    const sauber = zeige(stand, geschnitten('sauber', 2));
    expect(sauber.streifen).toHaveLength(1);
    expect(sauber.streifen[0]!.matrixWorld.elements).toEqual(sauber.netze('lachs-geschnitten')[2]!.matrixWorld.elements);
    zeige(stand, geschnitten('eigenwillig', 2));
    expect(zeige(stand, [], zeiten.wackeln / 4).wackelt).toEqual(['lachs-geschnitten']);
  });

  test('ordentlich sprüht Funken, und danach ist Ruhe', () => {
    const { zeige } = baue();
    const stand = STAENDE.nachruecken(1, 0.2);
    zeige(stand);
    zeige(stand, geschnitten('ordentlich', 0));
    expect(zeige(stand, [], zeiten.glanzstreifen / 2).funken).toHaveLength(5);
    expect(zeige(stand, [], zeiten.glanzstreifen).funken).toHaveLength(0);
  });
});

describe('Leuchten beim Prachtstück', () => {
  const pracht = (seit: number, art: 'blueten' | 'ablageHerein' = 'blueten'): Spielstand => {
    const stand = STAENDE.blueten();
    return { ...stand, vorDemChef: { ...stand.vorDemChef!, qualitaet: 94, stufe: 'prachtstueck', blueten: 3 }, ablauf: { art, seit } };
  };
  const ab = 3 * ablauf.bluetenAbstand;

  test('von der dritten Blüte an, bis die Blüten verblassen', () => {
    const an = (stand: Spielstand) => leuchtet(stand, inhalte);
    expect([an(pracht(0)), an(pracht(ab - 0.01)), an(pracht(ab)), an(pracht(ab + 0.9))]).toEqual([false, false, true, true]);
    expect(an(pracht(0, 'ablageHerein'))).toBe(false);
    expect(an(pracht(5, 'ablageHerein'))).toBe(false);
    // Nur die beste Stufe, auch wenn die Zeit reicht.
    expect(an({ ...STAENDE.blueten(), ablauf: { art: 'blueten', seit: ab + 0.5 } })).toBe(false);
    expect(an({ ...pracht(ab), ablauf: null })).toBe(false);
  });

  test('nur der Teller wechselt auf eine eigene, leuchtende Kopie des Materials', () => {
    const { zeige } = baue();
    const materialien = (stand: Spielstand) => {
      const { netz } = zeige(stand);
      return [netz('teller'), netz('lachsscheibe')].map((ding) => ding.material as MeshStandardMaterial);
    };
    const [dunkel, fisch] = materialien(pracht(0));
    expect(dunkel).toBe(fisch);
    const [hell, fischDanach] = materialien(pracht(ab));
    expect(hell).not.toBe(dunkel);
    expect(fischDanach).toBe(fisch);
    expect(hell!.emissive.r * hell!.emissiveIntensity).toBeGreaterThan(0.1);
    expect(fisch!.emissive.r).toBe(0);
    // Dieselbe Kopie jedes Mal, und danach wieder das gemeinsame Material.
    expect(materialien(pracht(ab + 0.5))[0]).toBe(hell);
    expect(materialien(pracht(0, 'ablageHerein'))[0]).toBe(dunkel);
    expect(materialien(STAENDE.bereit())[0]).toBe(dunkel);
  });
});
