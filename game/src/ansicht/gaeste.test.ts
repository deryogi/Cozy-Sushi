import { Mesh, MeshBasicMaterial } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import { Szene } from '../schema/index.ts';
import { auftritt } from './auftritt.ts';
import { stelleGaesteAuf } from './gaeste.ts';

const gaeste = {
  ...inhalte.balancing.gaeste,
  arten: ['gast-katze', 'gast-frosch'],
  ersterGastNach: 0.5,
  eingangAbstand: 1,
  hereinkommen: 2,
  hinsetzen: 0.5,
  schritt: 0.5,
};
const szene = Szene.parse({
  id: 'probe',
  hintergrund: 'nacht',
  kamera: { ort: [0, 348, 212], ziel: [0, 0, -60], bildwinkel: 30 },
  modelle: [],
  eingang: [0, -40, -170],
  plaetze: [
    { ort: [-22, -8, -72], drehung: 90, absprung: [-44, -40, -110] },
    { ort: [22, -8, -72], drehung: -10, absprung: [44, -40, -110] },
  ],
  spiegelflaechen: [],
});
const material = new MeshBasicMaterial();

/** Was an den Netzen zu sehen ist. */
const stand = (netze: Mesh[]) =>
  netze.map((netz) => ({ sichtbar: netz.visible, ort: netz.position.toArray(), drehung: netz.rotation.y, masse: netz.scale.toArray() }));

describe('Gäste als Netze', () => {
  test('je Hocker ein Netz mit der Art aus den Daten, in deren Reihenfolge', () => {
    const namen = (arten: string[]) => stelleGaesteAuf(szene, { ...gaeste, arten }, material).netze.map((netz) => netz.name);
    expect(namen(['gast-katze', 'gast-frosch'])).toEqual(['gast-katze', 'gast-frosch']);
    expect(namen(['gast-frosch', 'gast-katze'])).toEqual(['gast-frosch', 'gast-katze']);
    expect(namen(['gast-frosch'])).toEqual(['gast-frosch', 'gast-frosch']);
  });

  test('sitzen vor dem ersten Zeigen und ohne Zeitangabe auf ihren Plätzen', () => {
    const { netze, zeige } = stelleGaesteAuf(szene, gaeste, material);
    const sitzen = [
      { sichtbar: true, ort: [-22, -8, -72], drehung: Math.PI / 2, masse: [1, 1, 1] },
      { sichtbar: true, ort: [22, -8, -72], drehung: (-10 * Math.PI) / 180, masse: [1, 1, 1] },
    ];
    expect(stand(netze)).toEqual(sitzen);
    // Mitten im Schritt und im Hüpfer sind die Netze verschoben, gedreht und gestreckt. Nichts davon darf bleiben.
    for (const sekunden of [0, 0.75, 2.75]) {
      zeige(sekunden);
      expect(stand(netze)).not.toEqual(sitzen);
      zeige();
      expect(stand(netze)).toEqual(sitzen);
    }
  });

  test('merken sich nichts: derselbe Moment sieht auch nach einem späteren gleich aus', () => {
    const { netze, zeige } = stelleGaesteAuf(szene, gaeste, material);
    zeige(0.75);
    const vorher = stand(netze);
    zeige(9);
    expect(stand(netze)).not.toEqual(vorher);
    zeige(0.75);
    expect(stand(netze)).toEqual(vorher);
  });

  test('sind bei Zeit 0 unsichtbar und erscheinen nacheinander', () => {
    const { netze, zeige } = stelleGaesteAuf(szene, gaeste, material);
    const sichtbar = (sekunden: number) => (zeige(sekunden), netze.map((netz) => netz.visible));
    expect(sichtbar(0)).toEqual([false, false]);
    expect(sichtbar(1)).toEqual([true, false]);
    expect(sichtbar(2)).toEqual([true, true]);
  });

  test('strecken das Netz selbst, Breite und Tiefe halb so viel dagegen', () => {
    const { netze, zeige } = stelleGaesteAuf(szene, gaeste, material);
    zeige(0.75);
    const haltung = auftritt(szene, gaeste, 0.75)[0]!;
    expect(haltung.streckung).toBeCloseTo(1.08, 6);
    expect(netze[0]!.position.toArray()).toEqual(haltung.ort);
    const [x, y, z] = netze[0]!.scale.toArray();
    expect(y).toBeCloseTo(1.08, 6);
    expect(x).toBeCloseTo(0.96, 6);
    expect(z).toBeCloseTo(0.96, 6);
    // Eine Gruppe um das Netz würde das Spiegelbild mitstrecken.
    for (const netz of netze) {
      expect(netz.parent).toBeNull();
      expect(netz.children).toEqual([]);
    }
  });

  test('eine Szene ohne Plätze bekommt keine Gäste', () => {
    expect(stelleGaesteAuf(Szene.parse({ ...szene, plaetze: [] }), gaeste, material).netze).toEqual([]);
  });
});
