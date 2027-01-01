/** B-153: das Lachs-Maki (Design 2.5 und 2.9), gegen von Hand geschriebene Spielstände. */
import { BufferGeometry, type Group, Mesh, MeshBasicMaterial, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Gezogen, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { AM_FINGER, aufstellung, FERTIGES, KLUMPEN, type Stueck } from './aufstellung.ts';
import { fuehrung } from './fuehrungen.ts';
import { vormachen } from './hilfe.ts';
import { rechtsDa } from './lager.ts';
import { amFinger, ausPlatz, inDenMuell, kameraFuer, kasten, LACHSPLATZ, MAKI, MAKI_REIHE, MAKI_STAENDE, NORIPLATZ, REISPLATZ, STAENDE, OHNE_GAESTE } from './proben.probe.ts';

const { ablauf, bewegung, gesten, ablage, lager, zutatenreihe } = inhalte.balancing;
const { hereingleiten } = bewegung;
const FERTIG_EREIGNIS: Ereignis = { art: 'durchgangFertig', rezept: 'lachs-maki', qualitaet: 92, stufe: 'fein', blueten: 2 };
const U = ablauf.uebergang;
const NORISCHUESSEL = zutatenreihe.plaetze[NORIPLATZ]!.ort;

const liegt = (stand: Spielstand, gezogen: Gezogen | null = null) => aufstellung(stand, inhalte, gezogen);
const stueck = (stand: Spielstand, name: string, gezogen: Gezogen | null = null) =>
  liegt(stand, gezogen).find((eintrag) => eintrag.name === name);
const namen = (stand: Spielstand) => liegt(stand).map((eintrag) => eintrag.name);
const vor = (stand: Spielstand) => vormachen(stand, inhalte, liegt(stand));
const nah = (ist: readonly number[], soll: readonly number[]) => soll.forEach((wert, i) => expect(ist[i], `${ist} statt ${soll}`).toBeCloseTo(wert, 6));

describe('was laut Stand daliegt', () => {
  test('auf dem Nori-Platz liegt der Stapel so hoch, wie Blätter da sind', () => {
    const platz = (menge: number) => stueck(MAKI.frei([null, null, null, { zutat: 'nori', menge }]), 'platz-3')!;
    expect(platz(1).teile.map((teil) => teil.modell)).toEqual(['nori-platz', 'nori-stapel-1']);
    expect(platz(10).teile.map((teil) => teil.modell)).toEqual(['nori-platz', 'nori-stapel-10']);
    expect(platz(1).ort).toEqual(NORISCHUESSEL);
  });

  test('das Blatt am Finger ist schon dasselbe Teil wie danach, und sein Ziel erscheint', () => {
    const gezogen = ausPlatz(NORIPLATZ, [0, 0]);
    expect(stueck(MAKI.frei(), 'noriblatt', gezogen)).toMatchObject({ ort: [0, 0], schwebt: true, teile: [{ id: 'noriblatt' }] });
    expect(fuehrung(MAKI.frei(), inhalte, liegt(MAKI.frei(), gezogen), gezogen)!.bilder).toEqual([
      { art: 'umriss', ort: [11, 6], modelle: ['noriblatt'] },
    ]);
    // Reis am Finger zeigt kein Ziel: Er wird erst gekreist.
    expect(fuehrung(MAKI.frei(), inhalte, [], ausPlatz(REISPLATZ, [0, 0]))).toBeNull();
    expect(fuehrung(MAKI.frei(), inhalte, [])).toBeNull();
  });

  test('beim ersten Übergang kommt die Matte von rechts unter das Blatt, Tür und Ablage gehen', () => {
    const stand = (seit: number) => MAKI.uebergang(MAKI.verteilen(), seit);
    expect(rechtsDa(stand(0), inhalte)).toBe(1);
    expect(rechtsDa(stand(U / 2), inhalte)).toBeCloseTo(0.5);
    expect(rechtsDa(stand(U), inhalte)).toBe(0);
    expect(rechtsDa(MAKI.uebergang(MAKI.einlegen(), 0), inhalte)).toBeNull();
    expect(stueck(stand(0), 'bambusmatte')).toMatchObject({ von: [90, 6], auf: null });
    expect(namen(MAKI.verteilen())).toEqual(['platz-0', 'platz-1', 'platz-2', 'platz-3', 'bambusmatte', 'noriblatt']);
  });

  test('der Klumpen Reis sitzt unter dem Finger, statt darüber zu schweben, und keiner bleibt liegen', () => {
    for (const stand of [MAKI.verteilen(), MAKI.verteilen([0, 1])]) {
      const klumpen = stueck(stand, KLUMPEN, ausPlatz(REISPLATZ, [3, 3]))!;
      expect(klumpen).toMatchObject({ ort: [3, 3], breite: 12, teile: [{ id: KLUMPEN, modell: 'reishaeufchen' }] });
      expect(klumpen.schwebt).toBeUndefined();
      expect(stueck(stand, KLUMPEN)).toBeUndefined();
    }
    expect(stueck(MAKI.verteilen([]), 'reisfeld')).toMatchObject({ ort: [11, 1], auf: 'noriblatt' });
  });

  test('zum Rollen geht die Zutatenreihe nach links und fehlt, bis das Maki fertig ist, dann gleitet sie herein', () => {
    const x = (stand: Spielstand) => stueck(stand, 'platz-0')?.ort[0];
    expect(x(MAKI.einlegen())).toBe(zutatenreihe.plaetze[0]!.ort[0]);
    expect(x(MAKI.uebergang(MAKI.rollen(), U))).toBeLessThan(-50 - zutatenreihe.breite / 2);
    for (const stand of [MAKI.rollen(), MAKI.uebergang(MAKI.schneiden(), 0), MAKI.umlegen(1, 0)]) {
      expect(x(stand)).toBeUndefined();
    }
    expect(x(MAKI.bereit())).toBe(zutatenreihe.plaetze[0]!.ort[0]);
    const unterwegs = aufstellung(MAKI.bereit(), inhalte, null, undefined, { rechts: 1, reihe: 0, gekippt: 1 });
    expect(unterwegs.find((eintrag) => eintrag.name === 'platz-0')!.ort[0]).toBeLessThan(-50);
  });

  test('die Scheibe aus der Schüssel ist schon dasselbe Teil wie beim Schneiden, und sie liegt auf dem Lack', () => {
    const inDerHand = liegt(MAKI.hinlegen(), ausPlatz(LACHSPLATZ, [3, 3])).at(-1)!;
    expect(inDerHand).toMatchObject({ ort: [3, 3], schwebt: true, teile: [{ id: 'lachsscheibe', modell: 'lachsscheibe' }] });
    for (const stand of [MAKI.uebergang(MAKI.streifenSchneiden(), 0), MAKI.streifenSchneiden({ von: 0, bis: 0.5, abstandssumme: 0 })]) {
      expect(stueck(stand, 'teile')).toMatchObject({ ort: [11, -34], auf: null, teile: [{ id: 'lachsscheibe', versatz: [0, 0] }] });
    }
  });

  /** Je Streifen sein Name und wo er neben der gemeinsamen Mitte liegt. */
  const streifenLage = (eintrag: Stueck) => eintrag.teile.map(({ id, versatz: [x, y] }) => [id, x + 0, y + 0]);

  test('nach dem Schnitt rücken die Hälften auseinander und gleiten dann quer an ihre versetzten Plätze', () => {
    const bei = (seit: number) => stueck(MAKI.uebergang(MAKI.einlegen(), seit), 'lachsstreifen-paar')!;
    expect(bei(0)).toMatchObject({ ort: [11, -34], fest: true, auf: null });
    expect(streifenLage(bei(0))).toEqual([
      ['lachsstreifen-vorn', 0, -4],
      ['lachsstreifen-hinten', 0, 4],
    ]);
    expect(streifenLage(bei(U / 4))).toEqual([
      ['lachsstreifen-vorn', 0, -7],
      ['lachsstreifen-hinten', 0, 4],
    ]);
    // Die Fuge entsteht nach vorn: Hinten ist bis zur Matte kein Platz.
    const ruht = [
      ['lachsstreifen-vorn', 11, -7],
      ['lachsstreifen-hinten', -11, 4],
    ];
    expect(streifenLage(bei(U))).toEqual(ruht);
    expect(streifenLage(stueck(MAKI.einlegen(), 'lachsstreifen-paar')!)).toEqual(ruht);
  });

  test('beide Streifen hängen zusammen am Finger und bleiben zusammen liegen, wo man sie loslässt', () => {
    const inDerHand = stueck(MAKI.einlegen(), 'lachsstreifen-paar', amFinger([20, -10]))!;
    expect(inDerHand).toMatchObject({ ort: [20, -10], schwebt: true });
    // Wie ihr Umriss am Ziel, ohne die Fuge.
    const zusammen = [
      ['lachsstreifen-vorn', 11, -4],
      ['lachsstreifen-hinten', -11, 4],
    ];
    expect(streifenLage(inDerHand)).toEqual(zusammen);
    const daneben = stueck(MAKI.einlegen([30, -10]), 'lachsstreifen-paar')!;
    expect(daneben).toMatchObject({ ort: [30, -10] });
    expect(streifenLage(daneben)).toEqual(zusammen);
  });

  test('beim Rollen liegt die Füllung noch, wo sie hingelegt wurde, und die Rolle wandert mit dem Weg', () => {
    expect(stueck(MAKI.rollen(), 'lachsstreifen-paar')!.ort).toEqual([2, -2]);
    expect(namen(MAKI.rollen())).toEqual(['bambusmatte', 'noriblatt', 'reisfeld', 'lachsstreifen-paar']);
    const rolle = (weg: number) => stueck(MAKI.rollen(weg), 'mattenrolle')!;
    expect(rolle(12).ort).toEqual([0, -6]);
    expect(rolle(48).ort).toEqual([0, 30]);
    expect(rolle(12).teile[0]!.masse![1]).toBeLessThan(rolle(36).teile[0]!.masse![1]);
    expect(rolle(48).teile[0]!.masse).toEqual([1, 1, 1]);
    expect(stueck(MAKI.rollen(12), 'noriblatt')!.ab).toBe(-6);
    // Nach dem Rollen rutscht die Matte nach rechts hinaus, die Rolle kommt aufs Brett.
    const danach = (seit: number) => MAKI.uebergang(MAKI.schneiden(), seit);
    expect(stueck(danach(0), 'bambusmatte')).toMatchObject({ ort: [0, 6], ab: 30, fest: true });
    expect(stueck(danach(U / 2), 'bambusmatte')!.ort[0]).toBeCloseTo(90);
    expect(stueck(danach(0.1), 'schneidebrett')).toMatchObject({ von: [90, -6] });
    expect(stueck(danach(0.1), 'teile')!.teile.map((teil) => [teil.id, teil.modell])).toEqual([['lachs-maki-0', 'lachs-maki-rolle']]);
  });

  /** Je Teil der Name und wo er nach Stand liegt, der Zuschlag aus seiner Breite getrennt. */
  const teile = (stand: Spielstand) =>
    stueck(stand, 'teile')!.teile.map(({ id, versatz, rueckt }) => ({ id, versatz, mal: rueckt!.mal, dazu: rueckt!.dazu }));

  test('schneiden: 1, 2 und 4 Teile an den Orten aus dem Rezept, jedes heißt wie sein linkes Stück', () => {
    expect(teile(MAKI.schneiden()).map((teil) => teil.id)).toEqual(['lachs-maki-0']);
    expect(teile(MAKI.schneiden(1)).map((teil) => [teil.id, teil.versatz])).toEqual([
      ['lachs-maki-0', [0, -7]],
      ['lachs-maki-4', [0, 7]],
    ]);
    expect(teile(MAKI.schneiden(2)).map((teil) => teil.id)).toEqual(['lachs-maki-0', 'lachs-maki-2', 'lachs-maki-4', 'lachs-maki-6']);
    for (const teil of teile(MAKI.schneiden(2))) expect([Math.abs(teil.mal), Math.abs(teil.dazu)]).toEqual([0, 0]);
  });

  test('umlegen: getrennt, wo geschnitten wurde, dann nach hinten oder vorn, dann zur Mitte', () => {
    // Die Reihen liegen mit ihren Fugen von 3 %B bei ±7 und bei ±7 und ±21.
    const bei = (seit: number) => teile(MAKI.umlegen(1, seit));
    // Im Moment des Schnitts noch ein Ganzes, ein Viertel der Zeit später steht die Fuge offen.
    expect(bei(0)).toMatchObject([
      { versatz: [0, 0], mal: -0.5 },
      { versatz: [0, 0], mal: 0.5 },
    ]);
    nah(bei(0).map((teil) => teil.dazu), [0, 0]);
    nah(bei(ablauf.umlegen / 4).map((teil) => teil.dazu), [-1.5, 1.5]);
    expect(bei(ablauf.umlegen / 2)).toMatchObject([
      { versatz: [0, -7], mal: -0.5, dazu: -1.5 },
      { versatz: [0, 7], mal: 0.5, dazu: 1.5 },
    ]);
    nah(bei(ablauf.umlegen).map((teil) => teil.mal), [0, 0]);
    // Nach dem zweiten Schnitt warten die linken Viertel, die rechten gehen nach außen.
    expect(teile(MAKI.umlegen(2, ablauf.umlegen / 2)).map((teil) => teil.versatz[1])).toEqual([-7, -21, 7, 21]);
    expect(teile(MAKI.umlegen(2, 0)).map((teil) => teil.versatz[1])).toEqual([-7, -7, 7, 7]);
  });

  test('nach dem dritten Schnitt gleiten 8 Stücke vom Brett an ihre Orte und kippen auf die Schnittfläche', () => {
    const bei = (gekippt: number) =>
      aufstellung(MAKI.bereit(), inhalte, null, undefined, { rechts: 1, reihe: 1, gekippt }).find((eintrag) => eintrag.name === FERTIGES)!;
    const anfang = bei(0);
    expect(anfang).toMatchObject({ ort: [0, 0], fest: true, flach: true });
    expect(anfang.teile).toHaveLength(8);
    expect(anfang.teile.map((teil) => teil.kipp).sort()).toEqual([-90, -90, -90, -90, 90, 90, 90, 90].sort());
    // Je zwei beginnen auf einem Viertel.
    expect(anfang.teile.map((teil) => teil.versatz[1]).sort((a, b) => a - b)).toEqual([-21, -21, -7, -7, 7, 7, 21, 21]);
    const ruhe = stueck(MAKI.bereit(), FERTIGES)!;
    expect(ruhe.teile.map((teil) => teil.versatz)).toEqual([
      [-5.75, -5.75], [5.75, -5.75], [-5.75, -17.25], [5.75, -17.25], [-5.75, 5.75], [5.75, 5.75], [-5.75, 17.25], [5.75, 17.25],
    ]);
    for (const teil of ruhe.teile) expect(teil.kipp).toBeUndefined();
    bei(0.999).teile.forEach((teil, i) => {
      expect(teil.versatz[0]).toBeCloseTo(ruhe.teile[i]!.versatz[0], 1);
      expect(Math.abs(teil.kipp!)).toBeLessThan(1);
    });
  });

  test('vor dem Chef liegen so viele Stücke, wie noch da sind, in der Hand alle mit, über dem Müll passen sie hinein', () => {
    const auf = (stand: Spielstand, gezogen: Gezogen | null = null) => liegt(stand, gezogen).at(-1)!;
    expect(auf(MAKI.bereit()).teile).toHaveLength(8);
    expect(auf(MAKI.bereit(3)).teile.map((teil) => [teil.id, teil.aus])).toEqual([
      ['lachs-maki-0', `${AM_FINGER}-0`],
      ['lachs-maki-1', `${AM_FINGER}-1`],
      ['lachs-maki-2', `${AM_FINGER}-2`],
    ]);
    const gezogen: Gezogen = { was: 'fertiges', ort: [20, -5], stuecke: 3, ziel: { art: 'ablage', stuecke: 3 } };
    const inDerHand = auf(MAKI.bereit(3), gezogen);
    expect(inDerHand).toMatchObject({ name: AM_FINGER, ort: [20, -5], jeStueck: 6, schwebt: true, flach: true });
    expect(inDerHand.teile.map((teil) => teil.aus)).toEqual(['lachs-maki-0', 'lachs-maki-1', 'lachs-maki-2']);
    const ueber = auf(MAKI.bereit(3), inDenMuell(gezogen as Extract<Gezogen, { was: 'fertiges' }>));
    expect(ueber.jeStueck).toBeUndefined();
    expect(ueber.hoechstens).toBe(14);
    expect(ueber.teile).toHaveLength(3);
  });
});

describe('Hinweise und Hilfe-Hand', () => {
  test('die Hand macht jeden Zug einzeln vor, auch das Holen des Reises und jeden der drei Schnitte', () => {
    // Aus der Schüssel aufs Blatt und ohne abzusetzen weiter: ein einziger Zug, auch beim Weitermachen.
    const streichen = vor(MAKI.verteilen())!;
    expect(streichen).toMatchObject({ sofort: true, stueck: 'platz-1', geste: { art: 'streichen' } });
    expect((streichen.geste as { punkte: number[][] }).punkte[0]).toEqual(zutatenreihe.plaetze[REISPLATZ]!.ort);
    expect(vor(MAKI.verteilen([]))).toEqual(streichen);
    expect(vor(MAKI.hinlegen())).toMatchObject({ geste: { art: 'ziehen', nach: [11, -34 - gesten.ablegenSchwebehoehe] } });
    // Durch die Scheibe von links nach rechts, dann beide Streifen in einem Zug auf den Reis.
    expect(vor(MAKI.streifenSchneiden())!.geste).toEqual({ art: 'ziehen', von: [-14, -34], nach: [36, -34] });
    expect(vor(MAKI.einlegen())!.geste).toEqual({ art: 'ziehen', von: [11, -34], nach: [11, -2 - gesten.ablegenSchwebehoehe] });
    expect(vor(MAKI.rollen())!.geste).toEqual({ art: 'ziehen', von: [0, -18], nach: [0, 30] });
    expect(vor(MAKI.rollen(20))!.geste).toEqual({ art: 'ziehen', von: [0, 2], nach: [0, 30] });
    const schnitte = [0, 1, 2].map((fertig) => vor(MAKI.schneiden(fertig))!);
    expect(schnitte.map((schnitt) => schnitt.geste)).toEqual(
      [16, 21, 32].map((y) => ({ art: 'ziehen', von: [0, y], nach: [0, -y] })),
    );
    expect(new Set(schnitte.map((schnitt) => schnitt.anlass)).size).toBe(3);
    // Fertig sind sie gleich greifbar, aus der Mitte der Gruppe.
    expect(vor(MAKI.bereit())!.geste).toMatchObject({ von: [0, 0], nach: [ablage.ort[0], ablage.ort[1] - gesten.ablegenSchwebehoehe] });
  });

  test('vor dem Chef liegt nichts: erst Reis, bei belegtem Nigiri-Platz oder ohne Reis für ein Nigiri das Nori', () => {
    const nori = { geste: { art: 'ziehen', von: NORISCHUESSEL, nach: [11, 6 - gesten.ablegenSchwebehoehe] }, sofort: true };
    expect(vor(MAKI.frei())).toMatchObject({ stueck: 'platz-1' });
    const belegt: Spielstand = { ...MAKI.frei(), ablage: [{ rezept: 'lachs-nigiri', qualitaet: 88 }], bekannteRezepte: ['lachs-nigiri'] };
    expect(vor(belegt)).toMatchObject(nori);
    // Fehlt dann das Nori, geht es zur Tür.
    expect(vor({ ...STAENDE.frei(), ablage: belegt.ablage })).toMatchObject({ geste: { art: 'tippen', orte: [lager.tuer.ort] } });
  });

  test('im Regal fehlt nach Reis und Lachs das Nori', () => {
    expect(vor({ ...STAENDE.regal(), zutatenreihe: [MAKI_REIHE[0]!, MAKI_REIHE[1]!, null, null] })!.geste).toEqual({
      art: 'tippen',
      orte: [[13, 25]],
    });
  });

  test('Feld, Füllung und Linien, um die fertigen Stücke nichts', () => {
    const bilder = (stand: Spielstand) => fuehrung(stand, inhalte, liegt(stand))?.bilder ?? [];
    expect(bilder(MAKI.verteilen()).map((bild) => bild.art)).toEqual(['umriss', 'schein']);
    expect(bilder(MAKI.verteilen([])).map((bild) => bild.art)).toEqual(['umriss', 'schein']);
    expect(bilder(MAKI.hinlegen())).toMatchObject([{ art: 'umriss', ort: [11, -34], modelle: ['lachsscheibe'] }, { art: 'schein' }]);
    // Waagerecht über der Scheibe.
    expect(bilder(MAKI.streifenSchneiden()).map((bild) => [bild.art, bild.ort[1]])).toEqual(Array(5).fill(['strich', -34]));
    // Jeder Streifen bekommt seinen Umriss, keine Ellipse.
    expect(bilder(MAKI.einlegen())).toEqual([
      { art: 'umriss', ort: [22, -6], modelle: ['lachsstreifen-vorn'] },
      { art: 'umriss', ort: [0, 2], modelle: ['lachsstreifen-hinten'] },
    ]);
    expect(bilder(MAKI.rollen())).toEqual([]);
    expect(bilder(MAKI.schneiden(2)).map((bild) => bild.ort[0])).toEqual([0, 0, 0, 0, 0]);
    expect(bilder(MAKI.umlegen(1, 0.1))).toEqual([]);
    expect(bilder(MAKI.bereit())).toEqual([]);
  });
});

/** Ein Arbeitsplatz mit den echten Modellen. `zeige` ist ein Bild. */
function baue() {
  const buehne = { szene: new Scene(), kamera: kameraFuer(), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, ladeModell);
  const zeige = (stand: Spielstand, sekunden = 0, gezogen: Gezogen | null = null, ereignisse: Ereignis[] = []) => {
    arbeitsplatz.aktualisiere({ stand, finger: null, gezogen }, ereignisse, sekunden);
    buehne.szene.updateMatrixWorld(true);
    return buehne.szene.getObjectByName('arbeitsplatz')!.children as Group[];
  };
  const netze = (name: string) => (buehne.szene.getObjectByName('arbeitsplatz')!.getObjectByName(name)?.children ?? []) as Mesh[];
  return { ...buehne, zeige, netze };
}

describe('in der Szene', () => {
  test('das Reisfeld ist ein einziges Netz, gezeichnet werden nur die bedeckten Kästchen', () => {
    const { zeige, netze } = baue();
    const gezeichnet = (bedeckt: number[], sekunden = 1) => {
      zeige(MAKI.verteilen(bedeckt), sekunden);
      const [feld, ...mehr] = netze('reisfeld');
      expect(mehr).toHaveLength(0);
      return feld!.geometry.drawRange.count;
    };
    expect(gezeichnet([])).toBe(0);
    const eins = gezeichnet([0]);
    expect(eins).toBeGreaterThan(0);
    const halb = gezeichnet(Array.from({ length: 30 }, (_, i) => i));
    const ganz = gezeichnet(Array.from({ length: 60 }, (_, i) => i));
    expect(halb).toBeGreaterThan(eins);
    expect(ganz).toBeGreaterThan(halb);
    // Beim Einlegen danach liegt das ganze Feld.
    zeige(MAKI.einlegen(), 1);
    expect(netze('reisfeld')[0]!.geometry.drawRange.count).toBe(ganz);
    // Unbekannte Nummern stören nicht.
    expect(gezeichnet([-1, 60, 0])).toBe(eins);
  });

  test('das erste Kästchen liegt vorn links, und ein neues wächst aus dem Blatt', () => {
    const { zeige, netze } = baue();
    zeige(MAKI.verteilen([]), 1);
    const ecken = (bedeckt: number[], sekunden: number) => {
      zeige(MAKI.verteilen(bedeckt), sekunden);
      const { geometry } = netze('reisfeld')[0]!;
      const index = geometry.getIndex()!;
      const orte = geometry.getAttribute('position');
      return Array.from({ length: geometry.drawRange.count }, (_, i) => new Vector3().fromBufferAttribute(orte, index.getX(i)));
    };
    const erst = ecken([0], 0.01);
    expect(Math.max(...erst.map((ecke) => ecke.x))).toBe(-24);
    expect(Math.min(...erst.map((ecke) => ecke.z))).toBeGreaterThan(12);
    const hoch = (punkte: Vector3[]) => Math.max(...punkte.map((ecke) => ecke.y));
    expect(hoch(erst)).toBeLessThan(2);
    expect(hoch(ecken([0], 1))).toBe(3);
  });

  test('beim Rollen endet alles Flache vorn unter der Rolle, ohne in die Matte zu tauchen', () => {
    const { zeige, netze, kamera } = baue();
    zeige(MAKI.rollen(24));
    // Verglichen wird auf dem Bild: Wie hoch etwas liegt, verschiebt seinen Ort im Raum.
    const auf = (y: number, z: number) => new Vector3(0, y, z).project(kamera).y;
    const rolle = kasten(netze('mattenrolle')[0]!);
    for (const name of ['bambusmatte', 'noriblatt', 'reisfeld']) {
      const flach = kasten(netze(name)[0]!);
      expect(auf(flach.max.y, flach.max.z), name).toBeLessThan(auf(rolle.max.y, rolle.min.z));
      expect(auf(flach.max.y, flach.max.z), name).toBeGreaterThan(auf(rolle.min.y, rolle.max.z));
    }
    expect(kasten(netze('noriblatt')[0]!).min.y).toBeCloseTo(kasten(netze('bambusmatte')[0]!).max.y);
    // Die Füllung ist schon eingerollt.
    const streifen = () => ['lachsstreifen-vorn', 'lachsstreifen-hinten'].map((name) => netze(name)[0]!);
    expect(streifen().map((netz) => netz.visible)).toEqual([false, false]);
  });

  test('jeder Streifen wird für sich eingerollt, beide liegen gleich hoch auf dem Reis', () => {
    const { zeige, netze } = baue();
    const beide = ['lachsstreifen-vorn', 'lachsstreifen-hinten'] as const;
    const da = () => beide.map((name) => netze(name)[0]!);
    zeige(MAKI.rollen());
    const liegt = netze('lachsstreifen-paar').map((netz) => kasten(netz));
    const reis = kasten(netze('reisfeld')[0]!).max.y;

    // Die Kante liegt bei y = −18: Beim Weg 10 sind beide noch ganz, beim Weg 14 ist vorn schon die Hälfte fort.
    for (const [weg, vorn, hinten] of [[7, 1, 1], [12, 0.5, 1], [16, 0, 1], [20, 0, 0.5], [26, 0, 0]] as const) {
      zeige(MAKI.rollen(weg), 1);
      da().forEach((netz, i) => {
        const anteil = [vorn, hinten][i]!;
        expect(netz.visible, `${beide[i]} bei Weg ${weg}`).toBe(anteil > 0);
        if (anteil === 0) return;
        const k = kasten(netz);
        expect((k.max.z - k.min.z) / (liegt[i]!.max.z - liegt[i]!.min.z), `${beide[i]} bei Weg ${weg}`).toBeCloseTo(anteil, 1);
        expect(k.min.y, beide[i]).toBeCloseTo(reis, 1);
      });
    }
  });

  test('die Scheibe liegt auf dem Lack, ihre Hälften sind genau sie, und jede gleitet dann an ihren Platz', () => {
    const { zeige, netze } = baue();
    zeige(MAKI.streifenSchneiden(), 1);
    const [scheibe, ...mehr] = netze('teile');
    expect([scheibe!.name, mehr.length]).toEqual(['lachsscheibe', 0]);
    const ganz = kasten(scheibe!);
    expect(ganz.min.y).toBeCloseTo(0);
    // Die Matte davor berührt sie nicht.
    expect(ganz.min.z).toBeGreaterThan(kasten(netze('bambusmatte')[0]!).max.z);

    const streifen = (seit: number) => {
      zeige(MAKI.uebergang(MAKI.einlegen(), seit), 1);
      return netze('lachsstreifen-paar').map((netz) => kasten(netz));
    };
    // Im Augenblick des Schnitts springt nichts: Beide zusammen sind die Scheibe.
    const [vorn, hinten] = streifen(0);
    const zusammen = vorn!.clone().union(hinten!);
    for (const ecke of ['min', 'max'] as const) {
      zusammen[ecke].toArray().forEach((wert, i) => expect(wert).toBeCloseTo(ganz[ecke].toArray()[i]!, 0));
    }
    // Vorn ist im Raum das größere z.
    const fuge = ([v, h]: ReturnType<typeof streifen>) => v!.min.z - h!.max.z;
    const mitte = ([v, h]: ReturnType<typeof streifen>) => [v!, h!].map((k) => (k.min.x + k.max.x) / 2);
    expect(fuge(streifen(0))).toBeCloseTo(0, 0);
    const offen = streifen(U / 4);
    expect(fuge(offen)).toBeGreaterThan(2);
    nah(mitte(offen), mitte([vorn!, hinten!]));
    const [rechts, links] = mitte(streifen(U));
    expect(rechts! - links!).toBeGreaterThan(20);
    // Danach liegen sie so, wie sie angekommen sind.
    const ende = streifen(U);
    zeige(MAKI.einlegen(), 1);
    netze('lachsstreifen-paar').forEach((netz, i) => {
      nah(kasten(netz).min.toArray(), ende[i]!.min.toArray());
      nah(kasten(netz).max.toArray(), ende[i]!.max.toArray());
    });
    // Auch mit der Fuge bleiben sie vor der Matte und auf der Arbeitsfläche.
    expect(fuge(ende)).toBeGreaterThan(2);
    for (const k of ende) expect(k.min.z).toBeGreaterThan(kasten(netze('bambusmatte')[0]!).max.z);
  });

  /** Was zwischen Nachbarn entlang einer Achse frei bleibt, in %B. `mass` ist die Länge eines Netzes dort. */
  const fugen = (netze: Mesh[], achse: 'x' | 'z', mass: number) => {
    const kaesten = netze.map((netz) => kasten(netz)).sort((a, b) => a.min[achse] - b.min[achse]);
    return kaesten.slice(1).map((k, i) => (k.min[achse] - kaesten[i]!.max[achse]) / ((k.max[achse] - k.min[achse]) / mass));
  };

  test('nach jedem Schnitt liegt zwischen den Teilen eine Fuge, auch frisch aus dem Stand aufgebaut', () => {
    const alt = baue();
    alt.zeige(MAKI.schneiden());
    for (const [schnitte, anzahl] of [[1, 2], [2, 4]] as const) {
      const frisch = baue();
      for (const { zeige, netze } of [alt, frisch]) {
        zeige(MAKI.schneiden(schnitte), 1);
        const luecken = fugen(netze('teile'), 'z', 11);
        expect(luecken, `nach Schnitt ${schnitte}`).toHaveLength(anzahl - 1);
        for (const luecke of luecken) {
          expect(luecke, `nach Schnitt ${schnitte}`).toBeGreaterThan(2);
          expect(luecke, `nach Schnitt ${schnitte}`).toBeLessThan(3.5);
        }
      }
    }
    // Nach dem dritten Schnitt rücken die 8 im ersten Viertel ihres Wegs auseinander, ehe sie losgleiten.
    alt.zeige(MAKI.bereit(), 0, null, [FERTIG_EREIGNIS]);
    alt.zeige(MAKI.bereit(), hereingleiten / 4);
    const reihen = new Map<string, Mesh[]>();
    for (const netz of alt.netze(FERTIGES)) {
      const reihe = netz.getWorldPosition(new Vector3()).z.toFixed(0);
      reihen.set(reihe, [...(reihen.get(reihe) ?? []), netz]);
    }
    expect([...reihen.values()].map((netze) => netze.length)).toEqual([2, 2, 2, 2]);
    // Auf der Seite liegt ein Stück: 7 breit, 11 tief.
    for (const netze of reihen.values()) expect(fugen(netze, 'x', 7)[0]).toBeGreaterThan(2);
    for (const luecke of fugen([...reihen.values()].map((netze) => netze[0]!), 'z', 11)) expect(luecke).toBeGreaterThan(2);
  });

  test('die Note zeigt sich an der Scheibe, nach dem Schnitt und nach dem Einlegen an beiden Streifen', () => {
    const { zeige, szene } = baue();
    const glaenzt = (stand: Spielstand, handgriff: string) => {
      zeige(stand, 0, null, [{ art: 'handgriffFertig', handgriff, note: 'sauber', abweichung: 0, dauer: 1 }]);
      return szene.getObjectByName('rueckmeldung')!.children.length;
    };
    expect(glaenzt(MAKI.uebergang(MAKI.streifenSchneiden(), 0), 'lachs-hinlegen')).toBe(1);
    expect(glaenzt(MAKI.uebergang(MAKI.einlegen(), 0), 'lachs-schneiden')).toBe(2);
    expect(glaenzt(MAKI.uebergang(MAKI.rollen(), 0), 'lachs-einlegen')).toBe(2);
  });

  test('die Teile liegen auf dem Brett, die fertigen Stücke auf dem Lack und in der Mulde', () => {
    const { zeige, netze, szene } = baue();
    zeige(MAKI.schneiden(2), 1);
    for (const netz of netze('teile')) expect(kasten(netz).min.y).toBeCloseTo(4);
    zeige(MAKI.bereit(), 0, null, [FERTIG_EREIGNIS]);
    expect(netze(FERTIGES)).toHaveLength(8);
    for (const netz of netze(FERTIGES)) expect(kasten(netz).min.y).toBeCloseTo(4);
    zeige(MAKI.bereit(), 1);
    for (const netz of netze(FERTIGES)) expect(kasten(netz).min.y).toBeCloseTo(0);
    const voll = Array.from({ length: 8 }, () => ({ rezept: 'lachs-maki', qualitaet: 90 }));
    zeige({ ...MAKI.frei(), ablage: [{ rezept: 'lachs-nigiri', qualitaet: 90 }, ...voll] }, 1);
    const darauf = szene.getObjectByName('ablage')!.children as Mesh[];
    expect(darauf.map((netz) => netz.name)).toEqual(['ablage', 'lachs-nigiri', ...voll.map(() => 'lachs-maki')]);
  });

  /** Alles, was in der Szene liegt, mit Ort und Maß, ohne die Hand: Sie hängt an der Zeit. */
  const alles = (szene: Scene) => {
    const dinge: string[] = [];
    szene.updateMatrixWorld(true);
    szene.traverse((ding) => {
      const netz = ding as Mesh;
      if (!netz.isMesh || netz.name === 'hilfe-hand' || !netz.visible) return;
      const werte = [...netz.getWorldPosition(new Vector3()).toArray(), ...netz.getWorldScale(new Vector3()).toArray()];
      dinge.push([netz.name, ...werte.map((wert) => wert.toFixed(1)), netz.rotation.z.toFixed(2), Math.min(netz.geometry.drawRange.count, netz.geometry.index?.count ?? 0)].join(' '));
    });
    return dinge.sort();
  };

  test('aus jedem Stand in jeden anderen, auch mit Zeitschritt 0 oder sehr groß: danach liegt das Richtige da', () => {
    const staende = [...MAKI_STAENDE, ['Nigiri formen', STAENDE.formen(300)] as const, ['Nigiri bereit', STAENDE.bereit()] as const];
    const frisch = staende.map(([, stand]) => {
      const platz = baue();
      platz.zeige(stand);
      return alles(platz.szene);
    });
    const platz = baue();
    for (const zeit of [0, 1 / 60, 100]) {
      for (const [vonName, von] of staende) {
        staende.forEach(([nachName, nach], i) => {
          platz.zeige(von, 100);
          platz.zeige(nach, zeit);
          platz.zeige(nach, 100);
          const ist = alles(platz.szene);
          const fall = `${vonName} → ${nachName} mit ${zeit} s`;
          // Im Übergang hängt der Ort am Weg dorthin.
          if (nach.ablauf?.art === 'uebergang') expect(ist.length, fall).toBe(frisch[i]!.length);
          else expect(ist, fall).toEqual(frisch[i]);
        });
      }
    }
  }, 60_000);

  test('nach dem Aufbau entsteht beim Maki kein Netz, keine Geometrie und kein Material mehr', () => {
    const { zeige, szene } = baue();
    const [netz, geometrie, material] = [new Mesh().id, new BufferGeometry().id, new MeshBasicMaterial().id];
    const neu = new Set<string>();
    const pruefe = (stand: Spielstand, gezogen: Gezogen | null = null, ereignisse: Ereignis[] = []) => {
      for (const sekunden of [0, 0.05, 0.25, 5]) {
        zeige(stand, sekunden, gezogen, sekunden === 0 ? ereignisse : []);
        szene.traverse((ding) => {
          if ((ding as Mesh).isMesh && ding.id > netz) neu.add(ding.name);
        });
      }
    };
    pruefe(MAKI.frei(), ausPlatz(NORIPLATZ, [11, 6]));
    for (const note of ['sauber', 'ordentlich', 'eigenwillig'] as const) {
      for (const [, stand] of MAKI_STAENDE) {
        const handgriffe = inhalte.rezepte.find((rezept) => rezept.id === 'lachs-maki')!.handgriffe.map((handgriff) => handgriff.id);
        pruefe(stand, null, handgriffe.map((handgriff) => ({ art: 'handgriffFertig', handgriff, note, abweichung: 0, dauer: 1 })));
      }
    }
    pruefe(MAKI.verteilen(), ausPlatz(REISPLATZ, [0, 0]));
    pruefe(MAKI.hinlegen(), ausPlatz(LACHSPLATZ, [11, -34]));
    pruefe(MAKI.einlegen(), amFinger([11, -2]));
    pruefe(MAKI.bereit(), { was: 'fertiges', ort: [20, -5], stuecke: 8, ziel: { art: 'ablage', stuecke: 8 } });
    pruefe(MAKI.bereit(), null, [{ art: 'fertigesWippt' }]);
    expect([...neu]).toEqual([]);
    expect([new BufferGeometry().id, new MeshBasicMaterial().id]).toEqual([geometrie + 1, material + 1]);
  });
});
