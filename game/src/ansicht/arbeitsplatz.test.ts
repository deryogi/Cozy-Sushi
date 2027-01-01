import { Group, type Mesh, MeshBasicMaterial, Raycaster, Scene, Vector3 } from 'three';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { baueModell, inhalte, ladeModell, palette } from '../engine/index.ts';
import type { Modell, Ort, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { auftritt } from './auftritt.ts';
import { aufDemBild, designModell, kameraFuer, kasten, mitteImBild, oberseite, quader, STAENDE, szene } from './proben.probe.ts';
import { lege, staple } from './werkstueck.ts';

const FORMATE = [
  [390, 844],
  [360, 640],
  [412, 915],
  [844, 390],
] as const;

function baue(holeModell?: (id: string) => Modell, breite = 390, hoehe = 844) {
  const buehne = { szene: new Scene(), kamera: kameraFuer(breite, hoehe) };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, holeModell);
  const zeige = (stand: Spielstand): Group[] => {
    arbeitsplatz.aktualisiere({ stand, finger: null, gezogen: null }, [], 1 / 60);
    const tisch = buehne.szene.getObjectByName('arbeitsplatz')!;
    tisch.updateMatrixWorld(true);
    return tisch.children as Group[];
  };
  return { ...buehne, zeige };
}

const netze = (werkstuecke: Group[]) => werkstuecke.flatMap((gruppe) => gruppe.children as Mesh[]);

const nah = (ist: Ort, soll: Ort, toleranz = 0.5) => {
  expect(Math.abs(ist[0] - soll[0]), `x: ${ist} statt ${soll}`).toBeLessThan(toleranz);
  expect(Math.abs(ist[1] - soll[1]), `y: ${ist} statt ${soll}`).toBeLessThan(toleranz);
};

afterEach(() => vi.restoreAllMocks());

describe('Orte auf dem Bildschirm', () => {
  const RAENDER: Ort[] = [
    [0, 0],
    [-33, 36],
    [33, 36],
    [-33, -36],
    [33, -36],
    [0, -44],
    [0, 44],
    [-50, 0],
    [50, 0],
  ];

  test.each(FORMATE)('bei %i × %i liegt die Oberseite jedes Werkstücks mitten über seinem Ort', (breite, hoehe) => {
    const { kamera, zeige } = baue(designModell, breite, hoehe);
    for (const ort of RAENDER) {
      const [ballen, scheibe] = zeige(STAENDE.auflegen(ort));
      nah(mitteImBild(ballen!, kamera), [0, 10]);
      nah(mitteImBild(scheibe!, kamera), ort);
    }
  });

  test('folgt einer neuen Bildgröße beim nächsten Bild', () => {
    const { kamera, zeige } = baue(designModell);
    zeige(STAENDE.bereit());
    kamera.aspect = 844 / 390;
    kamera.updateProjectionMatrix();
    const [teller, nigiri] = zeige(STAENDE.bereit());
    nah(mitteImBild(teller!, kamera), [-14, -14]);
    nah(mitteImBild(nigiri!, kamera), [-14, -14]);
  });
});

describe('Füße und Lage in der Welt (Tabelle der Architektur)', () => {
  /** [Welt x, Fuß, Welt z, Arbeitshöhe] */
  const steht = (werkstueck: Group, soll: [number, number, number, number]) => {
    const ist = [werkstueck.position.x, werkstueck.position.y, werkstueck.position.z, kasten(werkstueck).max.y];
    ist.forEach((wert, i) => expect(Math.abs(wert - soll[i]!), `${ist.map((x) => x.toFixed(2))} statt ${soll}`).toBeLessThan(0.5));
  };

  test('N2: Reis und wartende Scheibe', () => {
    const [scheibe, reis] = baue(designModell).zeige(STAENDE.formen());
    steht(scheibe!, [0, 0, 35.2, 4]);
    steht(reis!, [0, 0, 6.1, 10]);
  });

  test('N3: Ballen, die Scheibe daneben auf seinem Rand und neben ihm auf dem Lack', () => {
    const { zeige } = baue(designModell);
    const [ballen, wartet] = zeige(STAENDE.auflegen());
    steht(ballen!, [0, 0, -5.4, 10]);
    steht(wartet!, [0, 0, 35.2, 4]);
    // 22 %B neben dem Ziel: Ihre Mitte ist nicht mehr über dem Ballen, ihr Rand schon.
    expect(zeige(STAENDE.auflegen([22, 10]))[1]!.position.y).toBe(10);
    expect(zeige(STAENDE.auflegen([40, 10]))[1]!.position.y).toBe(0);
  });

  test('knapp neben dem Ballen liegt die Scheibe auf dem Lack, dafür wird ihr Fuß zweimal gesucht', () => {
    // Auf dem Lack hingestellt reicht ihr Rand noch an den Ballen, oben auf seiner Höhe nicht mehr.
    expect(baue(designModell).zeige(STAENDE.auflegen([-32, -9]))[1]!.position.y).toBe(0);
  });

  test('gedrehter Reis bleibt auf dem Lack, obwohl sein Kasten bis über die Scheibe reicht', () => {
    const { zeige } = baue();
    for (let drehung = 0; drehung < 360; drehung += 15) {
      const [, reis] = zeige(STAENDE.formen(100, drehung));
      expect(reis!.position.y, `bei ${drehung} Grad`).toBe(0);
      expect((reis!.children[0]!.rotation.y * 180) / Math.PI).toBeCloseTo(drehung);
    }
  });

  test('N4: Der Fisch liegt auf dem Ballen und teilt sich mit ihm eine Gruppe', () => {
    const { zeige } = baue(designModell);
    const [nigiri] = zeige(STAENDE.andruecken());
    steht(nigiri!, [0, 0, 8.5, 14]);
    const [ballen, fisch] = nigiri!.children;
    expect(ballen!.position.length()).toBe(0);
    expect(fisch!.position.distanceTo(new Vector3(0, 10, 0))).toBeLessThan(1e-6);
  });

  test('N5: Teller, wartendes Nigiri und Nigiri auf dem Teller', () => {
    const { zeige } = baue(designModell);
    const [teller, wartet] = zeige(STAENDE.anrichten());
    steht(teller!, [0, 0, -17.2, 3]);
    steht(wartet!, [0, 0, 36.3, 14]);
    // Auf dem Teller steht es auf dessen Boden bei 2, nicht auf dem Rand bei 3.
    steht(zeige(STAENDE.blueten())[1]!, [0, 2, -7.6, 16]);
  });

  test('am Ruheplatz', () => {
    const [teller, nigiri] = baue(designModell).zeige(STAENDE.bereit());
    steht(teller!, [-13.5, 0, 17.6, 3]);
    steht(nigiri!, [-13.0, 2, 24.9, 16]);
  });
});

describe('Maße auf dem Bildschirm (Design 2.4, Oberseite)', () => {
  /** [von y, bis y] aus der Architektur, „So weit reicht es im Bild". */
  const reicht = (werkstueck: Group, kamera: ReturnType<typeof kameraFuer>, hinten: number, unten: number) => {
    const bild = oberseite(werkstueck, kamera);
    expect(Math.abs(bild.hinten - hinten), `hinten ${bild.hinten}`).toBeLessThan(0.6);
    expect(Math.abs(bild.unten - unten), `unten ${bild.unten}`).toBeLessThan(0.6);
    return bild;
  };
  const breite = (ist: number, soll: number) => {
    // Am Rand weichen Breiten durch die Perspektive um bis zu 8 % ab (Entscheidung 0011).
    expect(ist).toBeGreaterThan(soll * 0.97);
    expect(ist).toBeLessThan(soll * 1.08);
  };

  test('Reis 34 × 30, wartende Scheibe 34 × 16', () => {
    const { kamera, zeige } = baue(designModell);
    const [scheibe, reis] = zeige(STAENDE.formen());
    expect(Math.abs(reicht(reis!, kamera, 15, -15).breite - 34)).toBeLessThan(1);
    breite(reicht(scheibe!, kamera, -21, -39).breite, 34);
  });

  test('Teller 44, beim Anrichten und am Ruheplatz', () => {
    const { kamera, zeige } = baue(designModell);
    breite(reicht(zeige(STAENDE.anrichten())[0]!, kamera, 36, -6).breite, 44);
    breite(reicht(zeige(STAENDE.bereit())[0]!, kamera, 8, -38).breite, 44);
  });

  test('ein versetzter Fisch liegt um so viele %B nach rechts und nach oben daneben', () => {
    const { kamera, zeige } = baue(designModell);
    const mitten = (versatz: Ort) => {
      const [ballen, fisch] = zeige(STAENDE.andruecken(versatz))[0]!.children;
      return [ballen!, fisch!].map((netz) => oberseite(netz, kamera));
    };
    const x = (bild: { links: number; rechts: number }) => (bild.links + bild.rechts) / 2;
    const y = (bild: { hinten: number; unten: number }) => (bild.hinten + bild.unten) / 2;
    const [, gerade] = mitten([0, 0]);
    const [, versetzt] = mitten([4, 2]);
    expect(Math.abs(x(versetzt!) - x(gerade!) - 4)).toBeLessThan(0.3);
    expect(Math.abs(y(versetzt!) - y(gerade!) - 2)).toBeLessThan(0.3);
  });
});

describe('Verkleinern (Architektur, „Kleine Stücke")', () => {
  test('ein Stück auf Breite 14 steht mit dem Faktor in allen drei Richtungen auf seinem Platz', () => {
    const kamera = kameraFuer();
    const material = new MeshBasicMaterial();
    const stueck = (modell: Modell) => baueModell(modell, palette, material);
    const mulde = new Scene().add(stueck(quader('unterlage', 16, 3, 10)));
    mulde.children[0]!.position.set(29, 0, 10);
    mulde.updateMatrixWorld(true);
    const nigiri = new Scene().add(stueck(ladeModell('lachs-nigiri')));

    lege(nigiri, kamera, [mulde], { ort: [30, -4], breite: 14 });

    // 34 gefärbte Voxel breit, 14 hoch.
    expect(nigiri.scale.y).toBeCloseTo(14 / 34, 6);
    expect(nigiri.position.y).toBe(3);
    expect(Math.abs(kasten(nigiri).max.y - 8.8)).toBeLessThan(0.1);
    expect(Math.abs(nigiri.position.x - 29)).toBeLessThan(0.5);
    expect(Math.abs(nigiri.position.z - 9.9)).toBeLessThan(0.5);
    nah(mitteImBild(nigiri, kamera), [30, -4]);
    // Design 2.7: 14 breit und 7 hoch auf dem Bildschirm, gemessen auf der Arbeitshöhe.
    const { min, max } = kasten(nigiri);
    const links = aufDemBild(new Vector3(min.x, max.y, nigiri.position.z), kamera);
    const rechts = aufDemBild(new Vector3(max.x, max.y, nigiri.position.z), kamera);
    const hinten = aufDemBild(new Vector3(nigiri.position.x, max.y, min.z), kamera);
    const vorn = aufDemBild(new Vector3(nigiri.position.x, max.y, max.z), kamera);
    expect(Math.abs(rechts[0] - links[0] - 14)).toBeLessThan(0.5);
    expect(Math.abs(hinten[1] - vorn[1] - 7)).toBeLessThan(0.5);
  });
});

describe('fehlende Modelle', () => {
  const keins = (id: string): Modell => {
    throw new Error(`Modell "${id}" fehlt in assets/modelle/`);
  };
  const masse = (netz: Mesh) => {
    netz.geometry.computeBoundingBox();
    return netz.geometry.boundingBox!.getSize(new Vector3()).toArray();
  };

  test('werden zu Platzhaltern von 20 × 10 × 20, der Teller in seinem Durchmesser aus den Daten', () => {
    const warnung = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { zeige, kamera } = baue(keins);
    const [teller, nigiri] = zeige(STAENDE.bereit());
    const { durchmesser } = inhalte.balancing.vorDemChef.teller;
    const gemeldet = () => warnung.mock.calls.map(([text]) => /"([^"]+)"/.exec(text as string)![1]).sort();
    expect(masse(netze([teller!])[0]!)).toEqual([durchmesser, 10, durchmesser]);
    expect(netze([nigiri!]).map(masse)).toEqual([
      [20, 10, 20],
      [20, 10, 20],
    ]);
    // Sie heißen wie das Modell und stehen richtig aufeinander und am Ort.
    expect(netze([teller!, nigiri!]).map((netz) => netz.name)).toEqual(['teller', 'reisballen-sauber', 'lachsscheibe']);
    expect(nigiri!.position.y).toBeCloseTo(10, 6);
    nah(mitteImBild(nigiri!, kamera), [-14, -14]);
    // Für die Umrisse sind beim Aufbau schon Scheibe und alle Fassungen des Ballens gefragt.
    const alle = ['lachsscheibe', 'reisballen-eigenwillig', 'reisballen-ordentlich', 'reisballen-sauber', 'teller'];
    expect(gemeldet()).toEqual(alle);
    zeige(STAENDE.bereit());
    zeige(STAENDE.andruecken());
    expect(gemeldet(), 'je Modell nur einmal gemeldet').toEqual(alle);
  });

  test('mit den Modellen von heute läuft jede Lage durch', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { zeige } = baue();
    for (const stand of Object.values(STAENDE)) expect(() => zeige(stand())).not.toThrow();
    const [scheibe, reis] = netze(zeige(STAENDE.formen()));
    expect([scheibe!.name, reis!.name]).toEqual(['lachsscheibe', 'reishaeufchen']);
  });
});

describe('Aufbau der Werkstücke', () => {
  test('je Werkstück eine Gruppe, gedreht wird nichts an ihr, die Netze werfen und empfangen Schatten', () => {
    const werkstuecke = baue(designModell).zeige(STAENDE.anrichten());
    expect(werkstuecke.map((gruppe) => gruppe.name)).toEqual(['teller', 'nigiri']);
    for (const gruppe of werkstuecke) expect(gruppe.rotation.toArray().slice(0, 3)).toEqual([0, 0, 0]);
    for (const netz of netze(werkstuecke)) expect([netz.castShadow, netz.receiveShadow, netz.children.length]).toEqual([true, true, 0]);
    // Ein Material für alle Werkstücke.
    expect(new Set(netze(werkstuecke).map((netz) => netz.material)).size).toBe(1);
  });

  test('legt in keinem weiteren Bild etwas neu an und baut jedes Modell nur einmal', () => {
    const holeModell = vi.fn(designModell);
    const { zeige, szene: buehne } = baue(holeModell);
    const dinge = () => {
      const alle: string[] = [];
      buehne.traverse((ding) => void alle.push(ding.uuid));
      return alle;
    };
    zeige(STAENDE.anrichten());
    const erstes = dinge();
    for (let bild = 0; bild < 3; bild++) zeige(STAENDE.anrichten([bild, 0]));
    expect(dinge()).toEqual(erstes);
    const geometrien = () => netze(zeige(STAENDE.anrichten())).map((netz) => netz.geometry);
    const vorher = geometrien();
    zeige(STAENDE.frei());
    expect(geometrien()).toEqual(vorher);
    geometrien().forEach((geometrie, i) => expect(geometrie).toBe(vorher[i]));
    // Auch die Fassungen für die Umrisse: jedes Modell genau einmal.
    expect(holeModell.mock.calls.map(([id]) => id).sort()).toEqual([
      'lachsscheibe',
      'reisballen-eigenwillig',
      'reisballen-ordentlich',
      'reisballen-sauber',
      'teller',
    ]);
  });

  test('derselbe Spielstand sieht auch nach einem anderen genau gleich aus', () => {
    const { zeige } = baue(designModell);
    const lagen = (stand: Spielstand) =>
      zeige(stand).flatMap((gruppe) =>
        [gruppe, ...gruppe.children].flatMap((ding) => [...ding.position.toArray(), ...ding.scale.toArray()].map((wert) => wert.toFixed(6))),
      );
    const zuerst = lagen(STAENDE.andruecken([4, 2]));
    expect(lagen(STAENDE.andruecken([4, 2]))).toEqual(zuerst);
    lagen(STAENDE.bereit());
    expect(lagen(STAENDE.andruecken([4, 2]))).toEqual(zuerst);
  });

  test('stapelt auch drei Teile lückenlos aufeinander, auch wenn sie schon einmal irgendwo lagen', () => {
    const material = new MeshBasicMaterial();
    const turm = new Group().add(...[3, 2, 1].map((hoehe) => baueModell(quader(`klotz-${hoehe}`, 10, hoehe, 10), palette, material)));
    const versaetze: Ort[] = [
      [0, 0],
      [1, 1],
      [2, 2],
    ];
    turm.position.set(100, 7, 100);
    turm.scale.set(2, 1, 2);
    turm.updateMatrixWorld(true);
    staple(turm, versaetze);
    expect(turm.children.map((teil) => teil.position.y)).toEqual([0, 3, 5]);
    expect(turm.children[2]!.position.toArray()).toEqual([2, 5, -2]);
  });

  test('räumt ab, was nicht mehr daliegt', () => {
    const { zeige } = baue(designModell);
    expect(zeige(STAENDE.anrichten())).toHaveLength(2);
    expect(zeige(STAENDE.tellerHinaus())).toHaveLength(1);
    expect(zeige(STAENDE.frei())).toHaveLength(0);
  });
});

describe('die Gäste bleiben zu sehen (E-032)', () => {
  const { gaeste } = inhalte.balancing;
  /** Augen, Wangen und Halstuch auf der Vorderseite eines Gasts, in seinem eigenen Raum. */
  function gesicht(id: string): Vector3[] {
    const { schichten, farben, voxel } = ladeModell(id);
    const merkmale = ['nacht', 'wange', 'lack-rot', 'stoff-indigo'];
    const punkte: Vector3[] = [];
    schichten.forEach((schicht, y) => {
      for (let x = 0; x < schicht[0]!.length; x++) {
        const k = schicht.findLastIndex((zeile) => zeile[x] !== '.');
        if (k < 0 || !merkmale.includes(farben[schicht[k]![x]!]!)) continue;
        punkte.push(new Vector3(x - schicht[0]!.length / 2 + 0.5, y + 0.5, k - schicht.length / 2 + 1).multiplyScalar(voxel));
      }
    });
    return punkte;
  }

  /** Wie viele dieser Punkte ein Werkstück verdeckt, sitzend und in jedem Zehntel des Auftritts. */
  function verdeckt(werkstuecke: Group[], auge: Vector3): number {
    const momente = [undefined, ...Array.from({ length: 45 }, (_, i) => i / 10)];
    let anzahl = 0;
    for (const sekunden of momente) {
      auftritt(szene, gaeste, sekunden).forEach(({ sichtbar, ort, drehung }, nummer) => {
        if (!sichtbar) return;
        for (const punkt of gesicht(gaeste.arten[nummer]!)) {
          punkt.applyAxisAngle(new Vector3(0, 1, 0), (drehung * Math.PI) / 180).add(new Vector3(...ort));
          const weg = punkt.clone().sub(auge);
          const strahl = new Raycaster(auge, weg.clone().normalize(), 0, weg.length());
          if (strahl.intersectObjects(werkstuecke).length > 0) anzahl++;
        }
      });
    }
    return anzahl;
  }

  test.each(FORMATE)('bei %i × %i verdeckt an den Orten des Designs kein Werkstück Gesicht oder Halstuch', (breite, hoehe) => {
    const { kamera, zeige } = baue(designModell, breite, hoehe);
    for (const [name, stand] of Object.entries(STAENDE)) expect(verdeckt(zeige(stand()), kamera.position), name).toBe(0);
  });

  test('Gegenprobe: Etwas weit über der Arbeitsfläche würde auffallen', () => {
    const { kamera, zeige } = baue(designModell);
    expect(verdeckt(zeige(STAENDE.auflegen([-21, 62])), kamera.position)).toBeGreaterThan(0);
  });

  test('auch nichts, was am hinteren Rand der Arbeitsfläche liegen bleibt', () => {
    const { kamera, zeige } = baue(designModell);
    for (const x of [-21, 21]) {
      expect(verdeckt(zeige(STAENDE.auflegen([x, 44])), kamera.position), `Scheibe bei ${x}`).toBe(0);
      expect(verdeckt(zeige(STAENDE.anrichten([x, 44])), kamera.position), `Nigiri bei ${x}`).toBe(0);
    }
  });
});
