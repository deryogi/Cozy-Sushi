import { Box3, MeshStandardMaterial, PerspectiveCamera, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { baueModell, inhalte, ladeModell, ladeSzene, palette } from '../engine/index.ts';

/** Was Design (2.4, 2.7, 5) und Architektur von der Theke verlangen. Wie sie aussieht, zeigt nur das Referenzbild. */
const szene = ladeSzene('theke');
const { hocker, arten } = inhalte.balancing.gaeste;
const stehtFest = szene.modelle.map((eintrag) => eintrag.modell);

function masse(id: string): Vector3 {
  const netz = baueModell(ladeModell(id), palette, new MeshStandardMaterial());
  return new Box3().setFromObject(netz).getSize(new Vector3());
}

describe('Szene theke', () => {
  test('nennt je Hocker einen Platz, von links nach rechts, und dort steht ein Hocker', () => {
    expect(szene.plaetze.length).toBeGreaterThanOrEqual(hocker.length);
    const x = szene.plaetze.map((platz) => platz.ort[0]);
    expect(x).toEqual([...x].sort((a, b) => a - b));
    const hoehe = masse('hocker').y;
    for (const { ort } of szene.plaetze) {
      expect(szene.modelle).toContainEqual(
        expect.objectContaining({ modell: 'hocker', ort: [ort[0], ort[1] - hoehe, ort[2]] }),
      );
    }
  });

  test('setzt jedes fest aufgestellte Tier auf den Hocker seiner Art', () => {
    for (const tier of szene.modelle.filter((eintrag) => eintrag.modell.startsWith('gast-'))) {
      expect({ ort: tier.ort, drehung: tier.drehung }).toEqual(szene.plaetze[arten.indexOf(tier.modell)]);
    }
  });

  test('hat die Rückwand als eigenes Modell und lässt die Arbeitsfläche frei', () => {
    expect(stehtFest).toContain('rueckwand');
    for (const id of ['lachsblock', 'messer', 'schneidebrett']) expect(stehtFest).not.toContain(id);
  });
});

describe('Szene theke: Bild auf dem Handy', () => {
  const kamera = new PerspectiveCamera(szene.kamera.bildwinkel, 390 / 844);
  kamera.position.set(...szene.kamera.ort);
  kamera.lookAt(new Vector3(...szene.kamera.ziel));
  kamera.updateMatrixWorld();

  test('zeigt jeden Gast über seiner Bestellkarte', () => {
    for (const [nummer, { karte }] of hocker.entries()) {
      const x = 50 * new Vector3(...szene.plaetze[nummer]!.ort).project(kamera).x;
      expect(Math.abs(x - karte[0])).toBeLessThan(2);
    }
  });

  test('spiegelt jeden Gast samt Gesicht auf der Lackfläche', () => {
    const spiegel = szene.spiegelflaechen[0]!;
    const [hinten, vorn] = [spiegel.ort[2] - spiegel.tiefe / 2, spiegel.ort[2] + spiegel.tiefe / 2];
    // Der Spiegel liegt tiefer als der Lack: Was hinter der Theke steht, spiegelt sich nach vorn gezogen.
    const hub = -2 * spiegel.ort[1];
    expect(hub).toBeGreaterThan(0);
    const [, augeY, augeZ] = szene.kamera.ort;
    for (const [nummer, { ort }] of szene.plaetze.entries()) {
      const hoehe = masse(arten[nummer % arten.length]!).y;
      const spiegelZ = augeZ - ((augeZ - ort[2]) * augeY) / (augeY + ort[1] + hoehe + hub);
      expect(spiegelZ).toBeGreaterThan(hinten + 15);
      expect(spiegelZ).toBeLessThan(vorn);
    }
  });
});

describe('Modelle für den Lachsschnitt', () => {
  test('Schneidebrett: 72 breit, 4 dick, 48 tief', () => {
    expect(masse('schneidebrett').toArray()).toEqual([72, 4, 48]);
  });

  test('Lachsblock: 60 breit, 30 tief', () => {
    const { x, z } = masse('lachsblock');
    expect([x, z]).toEqual([60, 30]);
  });

  test('Messer: liegt flach und bleibt unter der Größe für Werkzeug', () => {
    const { x, y, z } = masse('messer');
    expect(y).toBeLessThan(x);
    expect(z).toBeLessThanOrEqual(72);
  });
});
