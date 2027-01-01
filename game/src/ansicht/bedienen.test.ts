/** B-018: Was die Ansicht zum Bedienen zeigt, gegen von Hand geschriebene Spielstände. */
import { Color, FrontSide, type InstancedMesh, type Mesh, type MeshBasicMaterial, type Object3D, Raycaster, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte, ladeModell, palette } from '../engine/index.ts';
import { ARBEITSFLAECHE, type Ereignis, type Gezogen, type Ort, type Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { aufstellung } from './aufstellung.ts';
import { vormachen } from './hilfe.ts';
import { aufDemBild, buehneMitGaesten, GAST, gegeben, kasten, MAKI, MAKI_REIHE, MAKI_WUNSCH, mitGaesten, NIGIRI_WUNSCH, STAENDE, szene } from './proben.probe.ts';

const { gaeste, bewegung, ablauf } = inhalte.balancing;
const FROSCH = 'gast-frosch';
const KATZE = 'gast-katze';
const MAKI_ROLLE = { rezept: 'lachs-maki', qualitaet: 80 };
const NIGIRI = { rezept: 'lachs-nigiri', qualitaet: 88 };
const frosch = (teile: Parameters<typeof GAST.sitzt>[0] = {}) => GAST.sitzt({ gast: FROSCH, bestellung: [MAKI_WUNSCH(2)], ...teile });

function baue(breite = 390, hoehe = 844) {
  const buehne = buehneMitGaesten(breite, hoehe);
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, ladeModell);
  const zeige = (
    stand: Spielstand,
    { gezogen = null, ereignisse = [], sekunden = 0, finger = null }: { gezogen?: Gezogen | null; ereignisse?: Ereignis[]; sekunden?: number; finger?: Ort | null } = {},
  ) => {
    arbeitsplatz.aktualisiere({ stand, finger, gezogen }, ereignisse, sekunden);
    buehne.szene.updateMatrixWorld(true);
  };
  const gruppe = (name: string) => buehne.szene.getObjectByName(name);
  const blase = (platz: number) => gruppe(`sprechblase-${platz}`) as (Mesh & { material: MeshBasicMaterial }) | undefined;
  /** Wie viele Herzen oder Münzen gerade zu sehen sind. */
  const anzahl = (name: 'bild-herz' | 'bild-pfoetchen') => (gruppe(name) as InstancedMesh | undefined)?.count ?? 0;
  /** Was auf dem Brett vor dem Hocker liegt, ohne das Brett selbst. */
  const aufDemBrett = (platz: number) => (gruppe(`brett-${platz}`)?.children.slice(1) ?? []) as Mesh[];
  /** Die sichtbaren Netze eines Namens in einer Gruppe. */
  const sichtbar = (wo: string, name: string) => {
    const da: Object3D[] = [];
    gruppe(wo)!.traverseVisible((ding) => ding.name === name && (ding as Mesh).isMesh && da.push(ding));
    return da as Mesh[];
  };
  const welt = (ding: Object3D) => ding.getWorldPosition(new Vector3());
  /** Alle Ecken eines Netzes, wie sie im Bild erscheinen, in %B. */
  const imBild = (netz: Mesh): Ort[] => {
    const ecken = netz.geometry.getAttribute('position');
    return Array.from({ length: ecken.count }, (_, i) => aufDemBild(new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld), buehne.kamera));
  };
  return { ...buehne, zeige, gruppe, blase, anzahl, aufDemBrett, sichtbar, welt, imBild };
}

const namen = (netze: Mesh[]) => netze.map((netz) => netz.name);

describe('jede Lage eines Gasts', () => {
  test('leer: kein Gast, keine Blase, kein Brett', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.leer, GAST.leer]));
    expect(b.netze.map((netz) => netz.visible)).toEqual([false, false]);
    expect([b.blase(0), b.blase(1), b.gruppe('brett-0'), b.gruppe('brett-1')]).toEqual([undefined, undefined, undefined, undefined]);
  });

  test('kommt: er ist unterwegs zum Hocker, noch ohne Blase und Brett', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.kommt(0.2), GAST.leer]));
    const katze = b.netze[0]!;
    expect([katze.visible, katze.name]).toEqual([true, KATZE]);
    expect(katze.position.distanceTo(new Vector3(...szene.plaetze[0]!.ort))).toBeGreaterThan(20);
    expect([b.blase(0), b.gruppe('brett-0')]).toEqual([undefined, undefined]);
  });

  test('schon im ersten Bild sitzt, wer laut Stand sitzt, mit Blase und leerem Brett', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.sitzt(), GAST.leer]));
    expect(b.netze[0]!.position.toArray()).toEqual(szene.plaetze[0]!.ort);
    expect(b.blase(0)!.visible).toBe(true);
    expect(b.blase(0)!.material.opacity).toBe(1);
    expect(b.gruppe('brett-0')).toBeDefined();
    expect(b.aufDemBrett(0)).toEqual([]);
  });

  test.each([
    [[KATZE, FROSCH]],
    [[FROSCH, KATZE]],
    [[FROSCH, FROSCH]],
  ])('an jedem Hocker sitzt das Tier aus dem Spielstand: %s', (arten) => {
    const b = baue();
    b.zeige(mitGaesten(arten.map((gast) => GAST.sitzt({ gast }))));
    expect(namen(b.netze)).toEqual(arten);
  });

  test('isst: er nickt, und was er noch hat, liegt auf dem Brett', () => {
    const b = baue();
    const stuecke = [gegeben('lachs-maki'), gegeben('lachs-maki', { gegessen: true })];
    b.zeige(mitGaesten([frosch({ stuecke, isst: { stueck: 0, seit: 0.375 } }), GAST.leer]));
    expect(b.netze[0]!.rotation.x).toBeGreaterThan(0.05);
    expect(namen(b.aufDemBrett(0))).toEqual(['lachs-maki']);
  });

  test.each([
    [1, 0],
    [2, 0],
    [3, 5],
  ])('freut sich über %i Blüten: Er regt sich, und %i Herzen steigen auf', (blueten, herzen) => {
    const b = baue();
    const ruhe = b.netze[0]!.position.clone();
    let regung = 0;
    let meiste = 0;
    for (let seit = 0.1; seit < gaeste.freuen; seit += 0.1) {
      b.zeige(mitGaesten([GAST.sitzt({ stuecke: [gegeben('lachs-nigiri'), gegeben('lachs-nigiri')], pause: { art: 'freut', blueten, seit } }), GAST.leer]));
      const { position, rotation } = b.netze[0]!;
      regung = Math.max(regung, Math.abs(rotation.x) + Math.abs(position.y - ruhe.y));
      meiste = Math.max(meiste, b.anzahl('bild-herz'));
    }
    expect(regung).toBeGreaterThan(0.05);
    expect(meiste).toBe(herzen);
  });

  test('blockiert: Er hält sich den Bauch, die Blase ist blasser', () => {
    const b = baue();
    const stuecke = [gegeben('lachs-maki', { anteil: 20, gegessen: true })];
    b.zeige(mitGaesten([GAST.sitzt({ stuecke, pause: { art: 'blockiert', seit: 2 } }), GAST.leer]));
    expect(b.netze[0]!.name).toBe(`${KATZE}-satt`);
    expect(b.blase(0)!.material.opacity).toBeLessThan(1);
  });

  test('winkt ab: Er winkt so lange wie abwinken und sitzt dann wieder wie zuvor', () => {
    const b = baue();
    const stand = mitGaesten([GAST.sitzt(), GAST.leer]);
    b.zeige(stand);
    b.zeige(stand, { ereignisse: [{ art: 'winktAb', platz: 0 }] });
    expect(b.netze[0]!.name).toBe(`${KATZE}-winkt`);
    b.zeige(stand, { sekunden: bewegung.abwinken - 0.05 });
    expect(b.netze[0]!.name).toBe(`${KATZE}-winkt`);
    b.zeige(stand, { sekunden: 0.05 });
    expect([b.netze[0]!.name, b.netze[0]!.rotation.z]).toEqual([KATZE, 0]);
  });

  test('möchte zahlen: Auf seinem Brett steht die Zahlschale, die Blase zeigt nur das Pfötchen', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.zahlt(), GAST.leer]));
    expect(namen(b.aufDemBrett(0))).toEqual(['zahlschale']);
    expect(b.blase(0)!.visible).toBe(true);
  });

  test('geht: winkt, steht auf, hoppelt hinaus, und das Brett ist mit dem Aufstehen fort', () => {
    const b = baue();
    const geht = (seit: number) => mitGaesten([GAST.geht(seit), GAST.leer]);
    b.zeige(geht(0.1));
    expect([b.netze[0]!.name, b.gruppe('brett-0') !== undefined]).toEqual([`${KATZE}-winkt`, true]);
    b.zeige(geht(1.5));
    expect([b.netze[0]!.name, b.netze[0]!.visible, b.gruppe('brett-0')]).toEqual([KATZE, true, undefined]);
    expect(b.netze[0]!.position.distanceTo(new Vector3(...szene.plaetze[0]!.ort))).toBeGreaterThan(10);
    b.zeige(geht(0.5 + gaeste.hinausgehen));
    expect(b.netze[0]!.visible).toBe(false);
  });

  test('nach dem Tipp stehen Preis und Trinkgeld da, und Münzen fliegen zur Geldanzeige', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.zahlt(), GAST.leer]));
    const zahlen = b.blase(0)!.geometry;
    const geht = mitGaesten([GAST.geht(0, KATZE, 2), GAST.leer]);
    b.zeige(geht, { ereignisse: [{ art: 'abkassiert', platz: 0, preis: 124, trinkgeld: 30 }] });
    expect(b.blase(0)!.geometry).not.toBe(zahlen);
    let hoch = -Infinity;
    for (let t = 0; t < bewegung.geldFlug; t += 0.05) {
      b.zeige(geht, { sekunden: 0.05 });
      const muenzen = b.gruppe('bild-pfoetchen') as InstancedMesh | undefined;
      if (muenzen?.count) hoch = Math.max(hoch, aufDemBild(new Vector3().setFromMatrixPosition(matrix(muenzen)), b.kamera)[1]);
    }
    // Weit über jeder Blase, oben in der Leiste.
    expect(hoch).toBeGreaterThan(gaeste.abkassieren.bis + 20);
    expect(b.anzahl('bild-pfoetchen')).toBe(0);
    b.zeige(geht, { sekunden: bewegung.betragStehen });
    expect(b.blase(0)).toBeUndefined();
  });
});

/** Wo die erste Kopie steht. */
function matrix(viele: InstancedMesh) {
  const lage = viele.matrixWorld.clone();
  viele.getMatrixAt(0, lage);
  return lage;
}

describe('die Sprechblase', () => {
  const FAELLE = [
    [390, 844],
    [360, 640],
    [430, 932],
  ].flatMap(([breite, hoehe]) => [KATZE, FROSCH].map((gast) => [breite!, hoehe!, gast] as const));

  test.each(FAELLE)('bei %i × %i liegt sie über %s ganz im Tippbereich und über seinem Kopf', (breite, hoehe, gast) => {
    const b = baue(breite, hoehe);
    const bestellung = [NIGIRI_WUNSCH(2), MAKI_WUNSCH(4)];
    b.zeige(mitGaesten([GAST.sitzt({ gast, bestellung }), GAST.sitzt({ gast, bestellung })]));
    gaeste.hocker.forEach(({ brett }, platz) => {
      const ecken = b.imBild(b.blase(platz)!);
      const x = ecken.map(([wert]) => wert);
      const y = ecken.map(([, wert]) => wert);
      expect(Math.max(...y)).toBeLessThanOrEqual(gaeste.abkassieren.bis + 0.01);
      expect(Math.min(...x)).toBeGreaterThanOrEqual(brett[0] - gaeste.abkassieren.breite / 2 - 0.01);
      expect(Math.max(...x)).toBeLessThanOrEqual(brett[0] + gaeste.abkassieren.breite / 2 + 0.01);
      const mitte = (Math.min(...x) + Math.max(...x)) / 2;
      const kopf = Math.max(...b.imBild(b.netze[platz]!).filter(([wert]) => Math.abs(wert - mitte) <= 4).map(([, wert]) => wert));
      expect(Math.min(...y)).toBeGreaterThanOrEqual(kopf - 0.5);
    });
  });

  test('fehlt im Spiegelbild: Von der gespiegelten Kamera aus zeigt sie die Rückseite', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.sitzt(), GAST.zahlt(FROSCH)]));
    const spiegelHoehe = szene.spiegelflaechen[0]!.ort[1];
    const gespiegelt = b.kamera.position.clone().setY(2 * spiegelHoehe - b.kamera.position.y);
    for (const platz of [0, 1]) {
      const blase = b.blase(platz)!;
      expect(blase.material.side).toBe(FrontSide);
      const vorn = new Vector3(0, 0, 1).applyQuaternion(blase.quaternion);
      expect(vorn.dot(gespiegelt.clone().sub(blase.position))).toBeLessThan(0);
      expect(vorn.dot(b.kamera.position.clone().sub(blase.position))).toBeGreaterThan(0);
    }
  });

  test('leuchtet, solange das Geschobene ihn meint oder etwas zu ihm gleitet, bei Falschem nicht', () => {
    const b = baue();
    const stand = mitGaesten([GAST.sitzt(), GAST.leer], { vorDemChef: STAENDE.bereit().vorDemChef });
    const farben = () => Array.from(b.blase(0)!.geometry.getAttribute('color').array).join();
    const schiebt = (falsch: boolean): Gezogen => ({ was: 'fertiges', ort: [-6, 20], stuecke: 1, ziel: { art: 'gast', platz: 0, falsch } });
    b.zeige(stand);
    const matt = farben();
    b.zeige(stand, { gezogen: schiebt(false), finger: [-6, 10] });
    const hell = farben();
    expect(hell).not.toBe(matt);
    b.zeige(stand, { gezogen: schiebt(true), finger: [-6, 10] });
    expect(farben()).toBe(matt);
    b.zeige(mitGaesten([GAST.sitzt({ stuecke: [gegeben('lachs-nigiri', { ankunftIn: 0.3 })] }), GAST.leer]));
    expect(farben()).toBe(hell);
  });

  test('ploppt beim Bestellen auf und gibt die alte Form frei', () => {
    const b = baue();
    b.zeige(mitGaesten([GAST.leer, GAST.leer]));
    const sitzt = mitGaesten([GAST.sitzt(), GAST.leer]);
    b.zeige(sitzt);
    const klein = b.blase(0)!.scale.x;
    b.zeige(sitzt, { sekunden: bewegung.federn });
    expect(b.blase(0)!.scale.x).toBeGreaterThan(klein * 1.3);
    const alte = b.blase(0)!.geometry;
    let frei = false;
    alte.addEventListener('dispose', () => (frei = true));
    b.zeige(mitGaesten([GAST.sitzt({ stuecke: [gegeben('lachs-nigiri')] }), GAST.leer]));
    expect(frei).toBe(true);
    expect(b.blase(0)!.geometry).not.toBe(alte);
  });
});

describe('die Stücke auf dem Weg zum Gast', () => {
  const vorDemChef = STAENDE.bereit().vorDemChef;

  test('vom Teller gleitet es von dort, wo es schwebte, auf sein Brett', () => {
    const b = baue();
    const stand = mitGaesten([GAST.sitzt(), GAST.leer], { vorDemChef });
    b.zeige(stand);
    const gezogen: Gezogen = { was: 'fertiges', ort: [-6, 20], stuecke: 1, ziel: { art: 'gast', platz: 0, falsch: false } };
    for (let i = 0; i < 2; i++) b.zeige(stand, { gezogen, finger: [-6, 10], sekunden: 1 });
    const schwebte = b.welt(b.gruppe('am-finger')!.children[0]!);
    const nach = (ankunftIn: number) => mitGaesten([GAST.sitzt({ stuecke: [gegeben('lachs-nigiri', { ankunftIn })] }), GAST.leer]);
    b.zeige(nach(gaeste.hinuebergleiten), { ereignisse: [{ art: 'gegeben', platz: 0, rezept: 'lachs-nigiri', stuecke: 1, von: 'teller', falsch: false }] });
    const stueck = () => b.welt(b.aufDemBrett(0)[0]!);
    const start = stueck();
    expect(start.distanceTo(schwebte)).toBeLessThan(3);
    b.zeige(nach(gaeste.hinuebergleiten / 2), { sekunden: gaeste.hinuebergleiten / 2 });
    const mitte = stueck();
    b.zeige(nach(0), { sekunden: gaeste.hinuebergleiten / 2 });
    const liegt = stueck();
    expect(liegt.distanceTo(start)).toBeGreaterThan(10);
    expect(mitte.distanceTo(start)).toBeGreaterThan(3);
    expect(mitte.distanceTo(liegt)).toBeGreaterThan(3);
    // Neu aufgebaut liegt es an derselben Stelle.
    const neu = baue();
    neu.zeige(nach(0));
    expect(neu.welt(neu.aufDemBrett(0)[0]!).distanceTo(liegt)).toBeLessThan(0.01);
  });

  test.each([
    // Nigiri sind länger als tief: Das Ende zur Brettmitte fehlt. Maki sind rund: Die Seite beim Gast fehlt.
    ['lachs-nigiri', 'x', 'min'],
    ['lachs-maki', 'z', 'max'],
  ] as const)('%s wird beim Essen in drei Bissen kleiner, die andere Kante bleibt', (rezept, achse, kante) => {
    const b = baue();
    const bestellung = [{ rezept, stuecke: 2 }];
    const isst = (seit: number) =>
      mitGaesten([GAST.sitzt({ bestellung, stuecke: [gegeben(rezept), gegeben(rezept)], isst: { stueck: 0, seit } }), GAST.leer]);
    const masse = (nummer: number) => {
      const box = kasten(b.aufDemBrett(0)[nummer]!);
      return { laenge: box.max[achse] - box.min[achse], kante: box[kante][achse] };
    };
    b.zeige(isst(0));
    const ganz = masse(0);
    // Vor dem ersten Bissen, nach dem ersten und nach dem zweiten. Dazwischen springt nichts.
    for (const [anteil, bleibt] of [[0.3, 1], [0.35, 2 / 3], [0.65, 2 / 3], [0.7, 1 / 3], [0.99, 1 / 3]] as const) {
      b.zeige(isst(anteil * gaeste.essen));
      expect(masse(0).laenge / ganz.laenge).toBeCloseTo(bleibt, 1);
      expect(masse(0).kante).toBeCloseTo(ganz.kante);
      expect(masse(1).laenge).toBeCloseTo(ganz.laenge);
    }
    // Aufgegessen ist nur noch das andere da, und es ist ganz. Das Netz des ersten wird dafür wieder ganz.
    b.zeige(mitGaesten([GAST.sitzt({ bestellung, stuecke: [gegeben(rezept, { gegessen: true }), gegeben(rezept)] }), GAST.leer]));
    expect(b.aufDemBrett(0)).toHaveLength(1);
    expect(masse(0).laenge).toBeCloseTo(ganz.laenge);
  });

  test('isst er eines, rückt das nächste auf seinen Platz nach', () => {
    const b = baue();
    const stand = (gegessen: boolean) => mitGaesten([frosch({ stuecke: [gegeben('lachs-maki', { gegessen }), gegeben('lachs-maki')] }), GAST.leer]);
    b.zeige(stand(false));
    const [erster, zweiter] = b.aufDemBrett(0).map((netz) => b.welt(netz));
    b.zeige(stand(true));
    expect(b.aufDemBrett(0)).toHaveLength(1);
    expect(b.welt(b.aufDemBrett(0)[0]!).distanceTo(zweiter!)).toBeLessThan(0.01);
    b.zeige(stand(true), { sekunden: bewegung.absinken });
    expect(b.welt(b.aufDemBrett(0)[0]!).distanceTo(erster!)).toBeLessThan(0.01);
  });

  test('vom Teller schweben nur so viele, wie er bekäme, der Rest bleibt liegen', () => {
    const b = baue();
    const stand = mitGaesten([frosch(), GAST.leer], { vorDemChef: MAKI.bereit().vorDemChef, zutatenreihe: MAKI_REIHE });
    b.zeige(stand);
    b.zeige(stand, { gezogen: { was: 'fertiges', ort: [-6, 20], stuecke: 2, ziel: { art: 'gast', platz: 0, falsch: false } }, finger: [-6, 10] });
    const teile = (name: string) => b.gruppe('arbeitsplatz')!.getObjectByName(name)?.children.filter((teil) => teil.name === 'lachs-maki').length;
    expect(teile('am-finger')).toBe(2);
    expect(b.sichtbar('arbeitsplatz', 'lachs-maki')).toHaveLength(8);
  });

  test('von der Ablage schweben die ältesten, und nach dem Loslassen rücken die übrigen auf', () => {
    const b = baue();
    const ablage = Array.from({ length: 5 }, () => MAKI_ROLLE);
    const stand = mitGaesten([frosch({ bestellung: [MAKI_WUNSCH(2)] }), GAST.leer], { ablage });
    b.zeige(stand);
    const orte = b.sichtbar('ablage', 'lachs-maki').map((netz) => b.welt(netz));
    b.zeige(stand, { gezogen: { was: 'vorrat', ort: [-6, 20], rezept: 'lachs-maki', stuecke: 2, ziel: { art: 'gast', platz: 0, falsch: false } }, finger: [-6, 10] });
    expect(b.sichtbar('ablage', 'lachs-maki')).toHaveLength(3);
    expect(b.sichtbar('arbeitsplatz', 'lachs-maki')).toHaveLength(2);
    const nach = mitGaesten([frosch({ stuecke: [1, 2].map(() => gegeben('lachs-maki', { ankunftIn: gaeste.hinuebergleiten })) }), GAST.leer], { ablage: ablage.slice(2) });
    b.zeige(nach, { ereignisse: [{ art: 'gegeben', platz: 0, rezept: 'lachs-maki', stuecke: 2, von: 'ablage', falsch: false }] });
    expect(b.aufDemBrett(0)).toHaveLength(2);
    b.zeige(nach, { sekunden: bewegung.absinken });
    b.sichtbar('ablage', 'lachs-maki').forEach((netz, i) => expect(b.welt(netz).distanceTo(orte[i]!)).toBeLessThan(0.01));
  });
});

describe('das Servierbrett auf jedem Hochformat', () => {
  const FORMATE = [
    [360, 640],
    [390, 750],
    [390, 797],
    [390, 844],
    [412, 915],
    [430, 932],
  ] as const;
  const voll = (gast: string) =>
    GAST.sitzt({
      gast,
      bestellung: [NIGIRI_WUNSCH(3), MAKI_WUNSCH(6)],
      stuecke: ['lachs-nigiri', 'lachs-nigiri', 'lachs-maki', 'lachs-maki', 'lachs-maki', 'lachs-maki'].map((rezept) => gegeben(rezept)),
    });
  /** Auch der Teller vor dem Chef liegt voll. */
  const TELLER = { vorDemChef: MAKI.bereit().vorDemChef, zutatenreihe: MAKI_REIHE };

  /** Jede Ecke eines Dings einmal, in der Welt. Mit `farben` nur die in diesen Farben der Palette. */
  function ecken(ding: Object3D, farben?: readonly string[]): Vector3[] {
    const gesucht = farben?.map((name) => new Color(palette.farben[name]!.farbe).toArray());
    const alle = new Map<string, Vector3>();
    ding.traverse((teil) => {
      const { geometry, matrixWorld } = teil as Mesh;
      const orte = geometry?.getAttribute('position');
      if (!orte) return;
      const farbe = geometry.getAttribute('color');
      for (let i = 0; i < orte.count; i++) {
        if (gesucht && !gesucht.some((rgb) => rgb.every((wert, k) => Math.abs(wert - farbe.getComponent(i, k)) < 1e-3))) continue;
        const ecke = new Vector3().fromBufferAttribute(orte, i).applyMatrix4(matrixWorld);
        alle.set(ecke.toArray().map((wert) => wert.toFixed(2)).join(), ecke);
      }
    });
    return [...alle.values()];
  }

  test.each(FORMATE)('bei %i × %i liegt es mit allem darauf unter Augen und Mund seines Gasts', (breite, hoehe) => {
    const b = baue(breite, hoehe);
    for (const rechts of [voll(FROSCH), GAST.zahlt(FROSCH)]) {
      b.zeige(mitGaesten([voll(KATZE), rechts], TELLER));
      for (const platz of [0, 1]) {
        const gesicht = ecken(b.netze[platz]!, ['nacht', 'wange']).map((ecke) => aufDemBild(ecke, b.kamera)[1]);
        const brett = ecken(b.gruppe(`brett-${platz}`)!).map((ecke) => aufDemBild(ecke, b.kamera)[1]);
        expect(gesicht.length).toBeGreaterThan(8);
        expect(Math.max(...brett)).toBeLessThan(Math.min(...gesicht));
      }
    }
  });

  test.each(FORMATE)('bei %i × %i verdeckt nichts von der Arbeitsfläche, was darauf liegt', (breite, hoehe) => {
    const b = baue(breite, hoehe);
    b.zeige(mitGaesten([voll(KATZE), GAST.zahlt(FROSCH)], TELLER));
    const strahl = new Raycaster();
    const verdeckt = (ecke: Vector3) => {
      const weit = ecke.distanceTo(b.kamera.position);
      strahl.set(b.kamera.position, ecke.clone().sub(b.kamera.position).normalize());
      const treffer = strahl.intersectObject(b.gruppe('arbeitsplatz')!)[0];
      return treffer !== undefined && treffer.distance < weit - 0.1;
    };
    for (const platz of [0, 1]) {
      for (const ding of b.aufDemBrett(platz)) expect(ecken(ding).filter(verdeckt), ding.name).toEqual([]);
    }
  }, 30_000);

  test('auf 390 × 844 liegt es, wo die Daten es nennen, und auf jedem Format vor demselben Hocker', () => {
    const lagen = FORMATE.map(([breite, hoehe]) => {
      const b = baue(breite, hoehe);
      b.zeige(mitGaesten([GAST.sitzt(), GAST.sitzt()]));
      return [0, 1].map((platz) => b.welt(b.gruppe(`brett-${platz}`)!));
    });
    const muster = lagen[3]!;
    for (const lage of lagen) {
      lage.forEach(({ x, z }, platz) => {
        expect(x).toBeCloseTo(muster[platz]!.x);
        expect(z).toBeCloseTo(muster[platz]!.z);
        expect(Math.abs(x - szene.plaetze[platz]!.ort[0])).toBeLessThan(3);
      });
    }
    const b = baue();
    b.zeige(mitGaesten([GAST.sitzt(), GAST.leer]));
    const oben = b.welt(b.gruppe('brett-0')!).add(new Vector3(0, 2, 0));
    aufDemBild(oben, b.kamera).forEach((wert, i) => expect(wert).toBeCloseTo(gaeste.hocker[0]!.brett[i]!, 0));
  });

  test.each(FORMATE)('bei %i × %i fliegen die Münzen von der Schale los, und die Hand tippt über der Arbeitsfläche', (breite, hoehe) => {
    const b = baue(breite, hoehe);
    const zahlt = mitGaesten([GAST.zahlt(), GAST.leer]);
    b.zeige(zahlt);
    // Nach 0,35 Sekunden ist die Fingerkuppe am Ziel.
    b.zeige(zahlt, { sekunden: 0.35 });
    const schale = b.aufDemBrett(0)[0]!;
    const oben = aufDemBild(b.welt(schale).setY(kasten(schale).max.y), b.kamera);
    const kuppe = aufDemBild(b.welt(b.gruppe('hilfe')!.children[0]!), b.kamera);
    expect(kuppe[0]).toBeCloseTo(oben[0], 0);
    expect(kuppe[1]).toBeCloseTo(Math.max(oben[1], ARBEITSFLAECHE.hoehe / 2 + 1), 0);

    b.zeige(mitGaesten([GAST.geht(0), GAST.leer]), { ereignisse: [{ art: 'abkassiert', platz: 0, preis: 1, trinkgeld: 1 }] });
    const muenze = aufDemBild(new Vector3().setFromMatrixPosition(matrix(b.gruppe('bild-pfoetchen') as InstancedMesh)), b.kamera);
    expect(Math.hypot(muenze[0] - oben[0], muenze[1] - oben[1])).toBeLessThan(1);
  });
});

describe('die Hilfe-Hand beim Bedienen', () => {
  const hand = (b: ReturnType<typeof baue>) => b.gruppe('hilfe')!.children.length > 0;
  const vor = (stand: Spielstand) => vormachen(stand, inhalte, aufstellung(stand, inhalte));
  const vorDemChef = STAENDE.bereit().vorDemChef;
  const ablage = [MAKI_ROLLE];

  test('schiebt Fertiges vom Teller zu dem, dem es fehlt, beim ersten Mal sofort', () => {
    const [x, y] = gaeste.hocker[1]!.brett;
    const stand = mitGaesten([frosch(), GAST.sitzt()], { vorDemChef, ablage });
    const nach = [x, y - inhalte.balancing.gesten.ablegenSchwebehoehe];
    expect(vor(stand)).toMatchObject({ anlass: 'servieren 1 teller', sofort: true, geste: { art: 'ziehen', nach } });
    expect(vor({ ...stand, kenntServieren: true })).toMatchObject({ sofort: false });
  });

  test('sonst von der Ablage, und an keinen, der blockiert ist', () => {
    const blockiert = frosch({ stuecke: [gegeben('lachs-nigiri', { anteil: 20, gegessen: true })], pause: { art: 'blockiert', seit: 1 } });
    expect(vor(mitGaesten([GAST.leer, frosch()], { ablage }))).toMatchObject({ anlass: 'servieren 1 ablage', stueck: null });
    expect(vor(mitGaesten([GAST.leer, blockiert], { ablage }))?.anlass ?? '').not.toMatch(/servieren/);
  });

  test('macht Falsches nur dem vor, der sonst festsäße', () => {
    const voll = Array.from({ length: inhalte.balancing.ablage.plaetze.find(({ sushi }) => sushi === 'nigiri')!.stuecke.length }, () => NIGIRI);
    const stand = mitGaesten([frosch(), GAST.leer], { vorDemChef, ablage: voll });
    expect(vor(stand)).toMatchObject({ anlass: 'falsch 0', sofort: false });
  });

  test('tippt zuerst auf die Zahlschale, beim ersten Mal sofort, danach erst nach einer Weile', () => {
    for (const kennt of [false, true]) {
      const b = baue();
      const stand = mitGaesten([GAST.sitzt(), GAST.zahlt(FROSCH)], { kenntAbkassieren: kennt, vorDemChef: STAENDE.bereit().vorDemChef });
      b.zeige(stand);
      expect(hand(b)).toBe(!kennt);
      b.zeige(stand, { sekunden: ablauf.hilfeNach });
      expect(hand(b)).toBe(true);
      const [x] = aufDemBild(b.welt(b.gruppe('hilfe')!.children[0]!), b.kamera);
      expect(x).toBeGreaterThan(0);
    }
  });
});

test('beliebige Stände in beliebiger Folge und mit beliebigen Zeitschritten stören nicht', () => {
  const b = baue();
  const viele = (rezept: string, n: number, teile = {}) => Array.from({ length: n }, () => gegeben(rezept, teile));
  const plaetze: Spielstand['plaetze'][number][] = [
    GAST.leer,
    GAST.kommt(0),
    GAST.kommt(1e6, 'gast-unbekannt'),
    GAST.sitzt({ gast: 'gast-unbekannt', stuecke: viele('lachs-maki', 20, { anteil: 20, gegessen: true }) }),
    GAST.sitzt({ stuecke: viele('gibt-es-nicht', 1, { anteil: 20 }), isst: { stueck: 0, seit: 1e6 } }),
    GAST.sitzt({ stuecke: viele('lachs-nigiri', 2), pause: { art: 'freut', blueten: 3, seit: 1e6 } }),
    GAST.sitzt({ bestellung: [NIGIRI_WUNSCH(3)], stuecke: viele('lachs-nigiri', 3, { ankunftIn: 1e6 }) }),
    GAST.zahlt('gast-unbekannt'),
    GAST.geht(0),
    GAST.geht(1e6),
  ];
  const ereignisse: Ereignis[] = [
    { art: 'winktAb', platz: 5 },
    { art: 'abkassiert', platz: 7, preis: 999999, trinkgeld: 0 },
    { art: 'abkassiert', platz: 0, preis: 0, trinkgeld: 0 },
    { art: 'gegeben', platz: 0, rezept: 'lachs-maki', stuecke: 99, von: 'ablage', falsch: true },
  ];
  expect(() => {
    plaetze.forEach((links, i) => {
      for (const sekunden of [0, 1 / 60, 1e6]) {
        b.zeige(mitGaesten([links, plaetze[(i + 3) % plaetze.length]!]), { sekunden, ereignisse });
      }
    });
    b.zeige(mitGaesten([]));
  }).not.toThrow();
});
