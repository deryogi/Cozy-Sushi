import { Box3, MathUtils, Matrix4, type Mesh, MeshStandardMaterial, type Object3D, PerspectiveCamera, Raycaster, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { auftritt, type Haltung } from '../ansicht/index.ts';
import { baueModell, baueSzene, inhalte, ladeModell, ladeSzene, palette } from '../engine/index.ts';
import { beimSpiegelbild } from './spiegelflaeche.probe.ts';
import { erzeugeSpiegelflaeche, GAST } from './spiegelflaeche.ts';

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

  test('zeigt jeden Gast über seinem Servierbrett', () => {
    for (const [nummer, { brett }] of hocker.entries()) {
      const x = 50 * new Vector3(...szene.plaetze[nummer]!.ort).project(kamera).x;
      expect(Math.abs(x - brett[0])).toBeLessThan(2);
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

  // B-127: Sonst liegen helle Bildpunkte auf der Oberkante der Leiste. Höher oben darf der Kopf darüber ragen.
  test('kein Bauch ragt in die Holzleiste', () => {
    const theke = kasten(teile('arbeitstheke')[0]!);
    for (const [nummer, { ort, drehung }] of szene.plaetze.entries()) {
      const netz = stelle(arten[nummer % arten.length]!, ort, drehung);
      const ecken = netz.geometry.getAttribute('position');
      let vorn = -Infinity;
      for (let i = 0; i < ecken.count; i++) {
        const punkt = new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld);
        // Bis eine halbe Gästestufe über der Leiste, so hoch reicht die vorderste Bauchlage.
        if (punkt.y <= theke.max.y + 2) vorn = Math.max(vorn, punkt.z);
      }
      expect(vorn).toBeLessThan(theke.min.z);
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

describe('Szene theke: Spiegelbild der Gäste', () => {
  const daten = szene.spiegelflaechen[0]!;
  const [hinten, vorn] = [daten.ort[2] - daten.tiefe / 2, daten.ort[2] + daten.tiefe / 2];
  const kamera = new PerspectiveCamera(szene.kamera.bildwinkel, 390 / 844);
  kamera.position.copy(auge);
  kamera.lookAt(new Vector3(...szene.kamera.ziel));

  /** Die Spiegelfläche der Szene und je Platz ein Gast, dazu das Aufstellen wie in `ansicht`. */
  function buehne() {
    const flaeche = erzeugeSpiegelflaeche(daten.breite, daten.tiefe, daten.staerke);
    flaeche.position.set(...daten.ort);
    const netze: Mesh[] = szene.plaetze.map((_, nummer) =>
      baueModell(ladeModell(arten[nummer % arten.length]!), palette, new MeshStandardMaterial()),
    );
    const welt = new Scene().add(flaeche, ...netze);
    const stelleAuf = (haltungen: Haltung[]) =>
      haltungen.forEach(({ ort, drehung, streckung }, nummer) => {
        const quer = 1 - (streckung - 1) / 2;
        netze[nummer]!.position.set(...ort);
        netze[nummer]!.rotation.y = MathUtils.degToRad(drehung);
        netze[nummer]!.scale.set(quer, streckung, quer);
      });
    /** Wo jeder Gast steht, während sein Spiegelbild gezeichnet wird. */
    const imSpiegel = (): Matrix4[] => {
      let lagen: Matrix4[] = [];
      beimSpiegelbild(flaeche, welt, kamera, () => (lagen = netze.map((netz) => netz.matrixWorld.clone())));
      return lagen;
    };
    return { netze, stelleAuf, imSpiegel };
  }

  /** Wo auf dem Lack (Höhe 0) die Kamera das Spiegelbild von `punkt` sieht. */
  function aufDemLack(punkt: Vector3): Vector3 {
    const bild = new Vector3(punkt.x, -punkt.y, punkt.z);
    return auge.clone().lerp(bild, auge.y / (auge.y - bild.y));
  }

  test('jede Art aus den Daten heißt so, dass die Lackschicht sie als Gast erkennt', () => {
    for (const art of arten) expect(art.startsWith(GAST)).toBe(true);
  });

  test('am Tresen liegt es direkt unter jedem Gast, samt Gesicht und Halstuch', () => {
    const { netze, stelleAuf, imSpiegel } = buehne();
    stelleAuf(auftritt(szene, inhalte.balancing.gaeste));
    const lagen = imSpiegel();
    // Direkt hinter der hinteren Kante zeigt der Lack nur das Spiegelbild der Holzleiste.
    const leiste = kasten(teile('arbeitstheke')[0]!).max.y;
    const leisteBild = auge.z - ((auge.z - hinten) * auge.y) / (auge.y + leiste);

    for (const [nummer, netz] of netze.entries()) {
      // Vom wirklichen Standort zu dem beim Spiegeln: Das ist das Anheben, das die Spiegelfläche benutzt.
      const hebung = lagen[nummer]!.clone().multiply(netz.matrixWorld.clone().invert());
      const spiegle = (punkt: Vector3) => aufDemLack(punkt.applyMatrix4(hebung));

      const { ort, drehung } = szene.plaetze[nummer]!;
      const farben = ['nacht', 'wange', 'lack-rot', 'stoff-indigo'];
      const gesicht = vorneSichtbar(arten[nummer % arten.length]!, ort, drehung, farben).map(spiegle);
      for (const punkt of gesicht) {
        expect(punkt.z).toBeGreaterThan(leisteBild);
        expect(punkt.z).toBeLessThan(vorn);
      }
      const mitte = new Box3().setFromPoints(gesicht).getCenter(new Vector3());
      expect(Math.abs(50 * mitte.project(kamera).x - hocker[nummer]!.brett[0])).toBeLessThan(3);

      // Wie weit das Spiegelbild nach vorn reicht. Gilt für das bestätigte Bild: wenig weiter oder kürzer,
      // und der Kopf läge sichtbar anders im Lack (ohne Anheben bei -35, bei vollem Anheben bei +9).
      const ecken = netz.geometry.getAttribute('position');
      let spitze = -Infinity;
      for (let i = 0; i < ecken.count; i++) {
        spitze = Math.max(spitze, spiegle(new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld)).z);
      }
      expect(spitze).toBeGreaterThan(-30);
      expect(spitze).toBeLessThan(-25);
    }
  });

  test('läuft mit dem Gast: In jedem Moment des Auftritts ist er gleich weit angehoben', () => {
    const { netze, stelleAuf, imSpiegel } = buehne();
    const weg = { z: [] as number[], y: [] as number[] };
    let erwartet: number[] | undefined;
    // Vom Eintritt bis alle sitzen, in Schritten von 1/50 Sekunde.
    for (let bild = 0; bild <= 225; bild++) {
      const sekunden = bild / 50;
      stelleAuf(auftritt(szene, inhalte.balancing.gaeste, sekunden));
      const lagen = imSpiegel();
      const hebungen = netze.flatMap((netz, nummer) => {
        const hebung = lagen[nummer]!.elements.map((wert, i) => wert - netz.matrixWorld.elements[i]!);
        weg.z.push(netz.position.z);
        weg.y.push(netz.position.y);
        return hebung;
      });
      erwartet ??= hebungen;
      // Nur die Höhe ändert sich, und zwar immer gleich: weder Drehung noch Streckung noch Ort in der Fläche.
      hebungen.forEach((wert, i) => expect(wert, `bei ${sekunden} s`).toBeCloseTo(i % 16 === 13 ? erwartet![13]! : 0, 9));
    }
    expect(erwartet![13]).toBeGreaterThan(0);
    // Der Lauf war wirklich dabei: von der Tür bis zum Platz, mit dem Hüpfer über die Sitzfläche.
    expect(Math.min(...weg.z)).toBe(szene.eingang![2]);
    expect(Math.max(...weg.z)).toBe(szene.plaetze[0]!.ort[2]);
    expect(Math.max(...weg.y)).toBeGreaterThan(szene.plaetze[0]!.ort[1] + 8);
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
