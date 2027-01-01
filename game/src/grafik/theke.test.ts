import { Box3, MeshStandardMaterial, type Object3D, PerspectiveCamera, Raycaster, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { baueModell, baueSzene, inhalte, ladeModell, ladeSzene, palette } from '../engine/index.ts';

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

  // Die Gäste stellt `ansicht` auf: Gast n kommt auf Platz n, je Hocker aus den Daten einer.
  test('stellt keinen Gast fest auf und hat unter jedem Hocker der Daten genau einen Platz', () => {
    expect(stehtFest.filter((id) => id.startsWith('gast-'))).toEqual([]);
    const stehen = szene.modelle.filter((eintrag) => eintrag.modell === 'hocker');
    expect(stehen).toHaveLength(hocker.length);
    const hoehe = masse('hocker').y;
    for (const { ort } of stehen) {
      const sitze = szene.plaetze.filter((platz) => String(platz.ort) === String([ort[0], ort[1] + hoehe, ort[2]]));
      expect(sitze).toHaveLength(1);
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

/** Ein Modell so aufgestellt, wie es eine Szene täte. */
function stelle(id: string, ort: [number, number, number], drehung = 0) {
  const netz = baueModell(ladeModell(id), palette, new MeshStandardMaterial());
  netz.position.set(...ort);
  netz.rotation.y = (drehung * Math.PI) / 180;
  netz.updateMatrixWorld();
  return netz;
}

const kasten = (ding: Object3D) => new Box3().setFromObject(ding, true);

/** Die feststehende Einrichtung, also alles aus `modelle`. `name` ist das Modell. */
const einrichtung = (() => {
  const gruppe = baueSzene(szene, ladeModell, palette, new MeshStandardMaterial());
  gruppe.children.forEach((netz, i) => (netz.name = stehtFest[i]!));
  gruppe.updateMatrixWorld(true);
  return gruppe;
})();
const teile = (name: string) => einrichtung.children.filter((netz) => netz.name === name);
const auge = new Vector3(...szene.kamera.ort);

/** Was die Kamera auf dem Weg zu `punkt` zuerst trifft, falls etwas aus der Einrichtung davor liegt. */
function davor(punkt: Vector3) {
  const richtung = punkt.clone().sub(auge);
  const strahl = new Raycaster(auge, richtung.clone().normalize(), 0, richtung.length() - 0.01);
  return strahl.intersectObject(einrichtung)[0];
}

/** Vordere Seite der vordersten Würfel eines Gasts in den genannten Farben, in Welteinheiten. */
function vorneSichtbar(id: string, ort: [number, number, number], drehung: number, farben: string[]): Vector3[] {
  const { schichten, farben: zeichen, voxel } = ladeModell(id);
  const netz = stelle(id, ort, drehung);
  const punkte: Vector3[] = [];
  schichten.forEach((schicht, y) => {
    for (let x = 0; x < schicht[0]!.length; x++) {
      const k = schicht.findLastIndex((zeile) => zeile[x] !== '.');
      if (k < 0 || !farben.includes(zeichen[schicht[k]![x]!]!)) continue;
      const lokal = new Vector3(x - schicht[0]!.length / 2 + 0.5, y + 0.5, k - schicht.length / 2 + 1);
      punkte.push(lokal.multiplyScalar(voxel).applyMatrix4(netz.matrixWorld));
    }
  });
  return punkte;
}

describe('Szene theke: am Tresen', () => {
  test('zwischen Gast und Theke ist kein Boden', () => {
    const hinten = kasten(teile('arbeitstheke')[0]!).min.z;
    for (const [nummer, { ort, drehung }] of szene.plaetze.entries()) {
      expect(kasten(stelle(arten[nummer % arten.length]!, ort, drehung)).max.z).toBeGreaterThanOrEqual(hinten);
    }
  });

  test('weder Theke noch Laternen noch Vorhang verdecken Gesicht und Halstuch', () => {
    const farben = ['nacht', 'wange', 'lack-rot', 'stoff-indigo'];
    for (const [nummer, { ort, drehung }] of szene.plaetze.entries()) {
      const punkte = vorneSichtbar(arten[nummer % arten.length]!, ort, drehung, farben);
      expect(punkte.length).toBeGreaterThan(10);
      for (const punkt of punkte) expect(davor(punkt)?.object.name).toBeUndefined();
    }
  });
});

describe('Szene theke: Weg der Gäste', () => {
  const eingang = szene.eingang!;
  const boden = kasten(teile('boden')[0]!);

  test('Eingang und Absprungpunkte liegen auf dem Boden, auf dem auch die Hocker stehen', () => {
    for (const punkt of [eingang, ...szene.plaetze.map((platz) => platz.absprung!)]) {
      expect(punkt[1]).toBe(boden.max.y);
      expect(boden.containsPoint(new Vector3(...punkt))).toBe(true);
    }
    for (const hocker of teile('hocker')) expect(hocker.position.y).toBe(boden.max.y);
  });

  test('am Eingang verdeckt die Tür jeden Gast ganz, auch leicht gedreht', () => {
    for (const art of arten) {
      for (const drehung of [-20, 0, 20]) {
        const netz = stelle(art, eingang, drehung);
        const vorn = kasten(netz).max.z;
        const ecken = netz.geometry.getAttribute('position');
        const sichtbar = [];
        for (let i = 0; i < ecken.count; i++) {
          const punkt = new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld);
          const treffer = davor(punkt);
          // Verdeckt heißt: Die Tür liegt im Weg, und zwar vor dem ganzen Gast, nicht in ihm.
          if (treffer?.object.name !== 'tuer' || treffer.point.z <= vorn) sichtbar.push(punkt.toArray());
        }
        expect(sichtbar).toEqual([]);
      }
    }
  });

  test('die Türöffnung ist deutlich breiter als jeder Gast', () => {
    const { schichten, voxel } = ladeModell('tuer');
    const oeffnung = [...schichten[0]!.at(-1)!].filter((zeichen) => zeichen === '.').length * voxel;
    for (const art of arten) expect(oeffnung).toBeGreaterThanOrEqual(masse(art).x + 8);
  });

  test('der Absprung liegt hinter dem Hocker: Niemand läuft zwischen Theke und Gast hindurch', () => {
    for (const [nummer, { absprung }] of szene.plaetze.entries()) {
      const hinten = kasten(teile('hocker')[nummer]!).min.z;
      for (const art of arten) expect(kasten(stelle(art, absprung!)).max.z).toBeLessThan(hinten);
      // Der Eingang liegt noch weiter hinten, der gerade Weg dorthin also auch.
      expect(eingang[2]).toBeLessThan(absprung![2]);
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
