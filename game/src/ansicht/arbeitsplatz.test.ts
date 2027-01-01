import { BufferGeometry, Group, Mesh, MeshBasicMaterial, Raycaster, Scene, Vector3 } from 'three';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { baueModell, inhalte, ladeModell, palette } from '../engine/index.ts';
import { type Ereignis, type Gezogen, type Modell, Note, type Ort, type Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { auftritt } from './auftritt.ts';
import {
  ALLE_STAENDE,
  amFinger,
  aufDemBild,
  ausPlatz,
  designModell,
  geholtesBei,
  istMoebel,
  kameraFuer,
  kasten,
  LACHSPLATZ,
  mitteImBild,
  oberseite,
  quader,
  REISPLATZ,
  STAENDE,
  szene,
  uebergang,
  OHNE_GAESTE,
} from './proben.probe.ts';
import { lege, staple } from './werkstueck.ts';

const FORMATE = [
  [390, 844],
  [360, 640],
  [412, 915],
  [844, 390],
] as const;

function baue(holeModell?: (id: string) => Modell, breite = 390, hoehe = 844) {
  const buehne = { szene: new Scene(), kamera: kameraFuer(breite, hoehe), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, holeModell);
  /** Was außer Schüsseln und Lagertür daliegt. */
  const zeige = (stand: Spielstand, gezogen: Gezogen | null = null): Group[] => {
    arbeitsplatz.aktualisiere({ stand, finger: null, gezogen }, [], 1 / 60);
    const tisch = buehne.szene.getObjectByName('arbeitsplatz')!;
    tisch.updateMatrixWorld(true);
    return (tisch.children as Group[]).filter((gruppe) => !istMoebel(gruppe));
  };
  return { ...buehne, arbeitsplatz, zeige };
}

const netze = (werkstuecke: Group[]) => werkstuecke.flatMap((gruppe) => gruppe.children as Mesh[]);

const nah = (ist: Ort, soll: Ort, toleranz = 0.5) => {
  expect(Math.abs(ist[0] - soll[0]), `x: ${ist} statt ${soll}`).toBeLessThan(toleranz);
  expect(Math.abs(ist[1] - soll[1]), `y: ${ist} statt ${soll}`).toBeLessThan(toleranz);
};

/** Alles, was auf der Theke vorkommen kann. */
const ALLE_MODELLE = [
  'ablage',
  'bambusmatte',
  'holzzuber',
  'lachs-geschnitten',
  'lachs-maki',
  'lachs-maki-haelfte',
  'lachs-maki-rolle',
  'lachs-maki-viertel',
  'lachs-nigiri',
  'lachsblock-scheibe',
  'lachsscheibe',
  'lachsstreifen-hinten',
  'lachsstreifen-vorn',
  'lagertuer',
  'mattenrolle',
  'nori-platz',
  'nori-stapel-1',
  'nori-stapel-10',
  'nori-stapel-2',
  'nori-stapel-3',
  'nori-stapel-4',
  'nori-stapel-5',
  'nori-stapel-6',
  'nori-stapel-7',
  'nori-stapel-8',
  'nori-stapel-9',
  'noriblatt',
  'regal',
  'regal-lachs',
  'regal-nori',
  'regal-reis',
  'reis-fast-fertig',
  'reis-halb-geformt',
  'reisballen-eigenwillig',
  'reisballen-ordentlich',
  'reisballen-sauber',
  'reisfeld',
  'reishaeufchen',
  'schneidebrett',
  'schuessel',
  'schuessel-lachs-1',
  'schuessel-lachs-2',
  'schuessel-lachs-3',
  'schuessel-lachs-4',
  'schuessel-reis-1',
  'schuessel-reis-2',
  'schuessel-reis-3',
  'schuessel-reis-4',
  'servierbrett',
  'teller',
  'zahlschale',
  'zuberreis',
];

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
      const [ballen, scheibe] = zeige(STAENDE.auflegen(), ausPlatz(LACHSPLATZ, ort));
      nah(mitteImBild(ballen!, kamera), [0, 10]);
      nah(mitteImBild(scheibe!, kamera), ort);
    }
  });

  test('folgt einer neuen Bildgröße beim nächsten Bild', () => {
    const { kamera, zeige } = baue(designModell);
    zeige(STAENDE.blueten());
    kamera.aspect = 844 / 390;
    kamera.updateProjectionMatrix();
    const [teller, nigiri] = zeige(STAENDE.blueten());
    nah(mitteImBild(teller!, kamera), [0, 16]);
    // Von Hand: angerichtet ordentlich, 1 %B nach unten.
    nah(mitteImBild(nigiri!, kamera), [0, 15]);
  });
});

describe('Füße und Lage in der Welt (Tabelle der Architektur)', () => {
  /** [Welt x, Fuß, Welt z, Arbeitshöhe] */
  const steht = (werkstueck: Group, soll: [number, number, number, number]) => {
    const ist = [werkstueck.position.x, werkstueck.position.y, werkstueck.position.z, kasten(werkstueck).max.y];
    ist.forEach((wert, i) => expect(Math.abs(wert - soll[i]!), `${ist.map((x) => x.toFixed(2))} statt ${soll}`).toBeLessThan(0.5));
  };

  test('N2: der Reis', () => {
    const [reis] = baue(designModell).zeige(STAENDE.formen());
    steht(reis!, [0, 0, 6.1, 10]);
  });

  test('N3: der Ballen', () => {
    const [ballen, ...mehr] = baue(designModell).zeige(STAENDE.auflegen());
    steht(ballen!, [0, 0, -5.4, 10]);
    // Der Lachs liegt in seiner Schüssel, nicht mehr als Scheibe auf der Theke.
    expect(mehr).toHaveLength(0);
  });

  test('daneben auf dem Rand liegt etwas oben auf, knapp daneben auf dem Lack, dafür wird der Fuß zweimal gesucht', () => {
    const kamera = kameraFuer();
    const material = new MeshBasicMaterial();
    const stueck = (modell: Modell) => new Group().add(baueModell(modell, palette, material));
    const ballen = stueck(designModell('reisballen-sauber'));
    lege(ballen, kamera, [], { ort: [0, 10] });
    const fuss = (ort: Ort) => {
      const scheibe = stueck(designModell('lachsscheibe'));
      lege(scheibe, kamera, [ballen], { ort });
      return scheibe.position.y;
    };
    // 22 %B neben der Mitte: Ihre Mitte ist nicht mehr über dem Ballen, ihr Rand schon.
    expect(fuss([22, 10])).toBe(10);
    expect(fuss([40, 10])).toBe(0);
    // Auf dem Lack hingestellt reicht ihr Rand noch an den Ballen, oben auf seiner Höhe nicht mehr.
    expect(fuss([-32, -9])).toBe(0);
  });

  test('gedrehter Reis bleibt auf dem Lack', () => {
    const { zeige } = baue();
    for (let drehung = 0; drehung < 360; drehung += 15) {
      const [reis] = zeige(STAENDE.formen(100, drehung));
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
    // Auf dem Teller steht es auf dessen Boden bei 2, nicht auf dem Rand bei 3. Dort bleibt beides liegen.
    for (const stand of [STAENDE.blueten(), STAENDE.ablageHerein(0.1), STAENDE.bereit([0, -1])]) {
      const [darunter, sushi] = zeige(stand);
      steht(darunter!, [0, 0, -17.2, 3]);
      steht(sushi!, [0, 2, -7.6, 16]);
    }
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

  test('Reis 34 × 30, gezogene Scheibe 34 × 16', () => {
    const { kamera, zeige } = baue(designModell);
    expect(Math.abs(reicht(zeige(STAENDE.formen())[0]!, kamera, 15, -15).breite - 34)).toBeLessThan(1);
    const [, scheibe] = baue(designModell).zeige(STAENDE.auflegen(), ausPlatz(LACHSPLATZ, [0, -30]));
    breite(reicht(scheibe!, kamera, -21, -39).breite, 34);
  });

  test('Teller 44, beim Anrichten und danach an derselben Stelle', () => {
    const { kamera, zeige } = baue(designModell);
    breite(reicht(zeige(STAENDE.anrichten())[0]!, kamera, 36, -6).breite, 44);
    breite(reicht(zeige(STAENDE.bereit())[0]!, kamera, 36, -6).breite, 44);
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
  test('ein Stück auf Breite 14 steht mit dem Faktor in allen drei Richtungen auf seiner Unterlage', () => {
    const kamera = kameraFuer();
    const material = new MeshBasicMaterial();
    const stueck = (modell: Modell) => baueModell(modell, palette, material);
    // Der Boden der Mulde liegt 2 über dem Lack.
    const mulde = new Scene().add(stueck(quader('unterlage', 16, 2, 10)));
    mulde.children[0]!.position.set(29, 0, 10);
    mulde.updateMatrixWorld(true);
    const nigiri = new Scene().add(stueck(ladeModell('lachs-nigiri')));

    lege(nigiri, kamera, [mulde], { ort: [30, -4], breite: 14 });

    // 34 gefärbte Voxel breit, 14 hoch.
    expect(nigiri.scale.y).toBeCloseTo(14 / 34, 6);
    expect(nigiri.position.y).toBe(2);
    expect(Math.abs(kasten(nigiri).max.y - 7.8)).toBeLessThan(0.1);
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

  test('werden zu Platzhaltern von 20 × 10 × 20, Teller und Schüsseln in den Maßen aus den Daten', () => {
    const warnung = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { zeige, kamera } = baue(keins);
    const [teller, nigiri] = zeige(STAENDE.blueten());
    const { durchmesser } = inhalte.balancing.teller;
    const gemeldet = () => warnung.mock.calls.map(([text]) => /"([^"]+)"/.exec(text as string)![1]).sort();
    expect(masse(netze([teller!])[0]!)).toEqual([durchmesser, 10, durchmesser]);
    expect(netze([nigiri!]).map(masse)).toEqual([
      [20, 10, 20],
      [20, 10, 20],
    ]);
    // Sie heißen wie das Modell und stehen richtig aufeinander und am Ort.
    expect(netze([teller!, nigiri!]).map((netz) => netz.name)).toEqual(['teller', 'reisballen-sauber', 'lachsscheibe']);
    expect(nigiri!.position.y).toBeCloseTo(10, 6);
    nah(mitteImBild(nigiri!, kamera), [0, 15]);
    // Beim Aufbau ist schon alles gefragt, was vorkommen kann.
    const alle = ALLE_MODELLE;
    expect(gemeldet()).toEqual(alle);
    for (const [name, stand] of ALLE_STAENDE) expect(() => zeige(stand), name).not.toThrow();
    zeige(STAENDE.bereit());
    zeige(STAENDE.andruecken());
    expect(gemeldet(), 'je Modell nur einmal gemeldet').toEqual(alle);
  });

  test('mit den Modellen von heute läuft jede Lage durch', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { zeige } = baue();
    for (const [name, stand] of ALLE_STAENDE) expect(() => zeige(stand), name).not.toThrow();
    expect(netze(zeige(STAENDE.formen())).map((netz) => netz.name)).toEqual(['reishaeufchen']);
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
    // Auch die Stufen, die Fassungen und die Ablage: jedes Modell genau einmal.
    expect(holeModell.mock.calls.map(([id]) => id).sort()).toEqual(ALLE_MODELLE);
  });

  test('nach dem Aufbau entsteht beim Spielen kein Netz, keine Geometrie und kein Material mehr', () => {
    const { arbeitsplatz, szene: buehne } = baue();
    // Alles, was später entsteht, trägt eine höhere Nummer als diese.
    const [netz, geometrie, material] = [new Mesh().id, new BufferGeometry().id, new MeshBasicMaterial().id];
    const neu = new Set<string>();
    const zeige = (stand: Spielstand, gezogen: Gezogen | null = null, ereignisse: Ereignis[] = []) => {
      for (const sekunden of [0, 0.05, 0.25, 5]) {
        arbeitsplatz.aktualisiere({ stand, finger: null, gezogen }, sekunden === 0 ? ereignisse : [], sekunden);
        buehne.traverse((ding) => {
          if ((ding as Mesh).isMesh && ding.id > netz) neu.add(ding.name);
        });
      }
    };
    const fertig = (handgriff: string, note: Note): Ereignis => ({ art: 'handgriffFertig', handgriff, note, abweichung: 0, dauer: 1 });
    const blueten = STAENDE.blueten();
    const prachtstueck: Spielstand = {
      ...blueten,
      vorDemChef: { ...blueten.vorDemChef!, qualitaet: 94, stufe: 'prachtstueck', blueten: 3 },
      ablauf: { art: 'blueten', seit: 1.5 },
    };
    const abgelegt: Spielstand['ablage'] = [{ rezept: 'lachs-nigiri', qualitaet: 88 }];
    const schnitt = (note: Note, nummer: number): Ereignis => ({ art: 'geschnitten', zutat: 'lachs', nummer, note, abweichung: 0 });

    zeige(STAENDE.anfang());
    for (const note of Note.options) {
      zeige(STAENDE.regalAuf(0.2), null, [{ art: 'regalGeoeffnet' }]);
      zeige(STAENDE.regal(), null, [{ art: 'platzWippt', platz: 0 }]);
      zeige(STAENDE.regalZu('lachs', 0.2), null, [{ art: 'geholt', zutat: 'lachs' }]);
      zeige(STAENDE.geholt('lachs', 0, { von: 0, bis: 0.5, abstandssumme: 0 }));
      for (let nummer = 0; nummer < 6; nummer++) {
        zeige(STAENDE.nachruecken(nummer + 1, 0.1), null, [schnitt(note, nummer)]);
        zeige(STAENDE.geholt('lachs', nummer + 1));
      }
      zeige(STAENDE.faechern(0.2), null, [schnitt(note, 6)]);
      zeige(STAENDE.geholt('lachs', 7), geholtesBei([-30, 5]));
      zeige(STAENDE.eingeraeumt(0), null, [{ art: 'eingeraeumt', zutat: 'lachs', platz: 0 }]);
      zeige(STAENDE.geholt('reis'), geholtesBei([-30, 5]));
      zeige(STAENDE.frei(), ausPlatz(REISPLATZ, [0, 0]), [{ art: 'tuerWippt' }]);
      for (const seit of [0, 0.2, 0.4]) zeige(uebergang(STAENDE.formen(), seit));
      for (let winkel = 0; winkel <= 900; winkel += 90) zeige(STAENDE.formen(winkel));
      zeige(uebergang(STAENDE.auflegen(undefined, note), 0), null, [fertig('reis-formen', note)]);
      zeige(STAENDE.auflegen(undefined, note), ausPlatz(LACHSPLATZ, [5, 5]));
      zeige(STAENDE.auflegen(undefined, note));
      zeige(STAENDE.andruecken([4, 2], [null, null, null], note), null, [fertig('fisch-auflegen', note)]);
      zeige(STAENDE.andruecken([4, 2], [1, null, null], note), null, [{ art: 'teilschritt', nummer: 0 }]);
      zeige(STAENDE.anrichten(), amFinger([0, 0]), [fertig('andruecken', note)]);
      zeige(STAENDE.blueten(), null, [fertig('anrichten', note)]);
      zeige(prachtstueck);
      zeige(STAENDE.ablageHerein(0.3));
      zeige(STAENDE.bereit(), null, [{ art: 'fertigesWippt' }]);
      zeige(STAENDE.bereit(), { was: 'fertiges', ort: [20, -5], stuecke: 1, ziel: { art: 'ablage', stuecke: 1 } });
      zeige({ ...STAENDE.tellerHinaus(), ablage: abgelegt }, null, [{ art: 'abgelegt', rezept: 'lachs-nigiri', stuecke: 1 }]);
      zeige({ ...STAENDE.frei(), ablage: abgelegt }, null, [{ art: 'ablageWippt', sushi: 'nigiri' }]);
    }

    expect([...neu]).toEqual([]);
    // Auch nichts, das nie in der Szene lag: Die Zähler stehen noch, wo sie nach dem Aufbau standen.
    expect([new BufferGeometry().id, new MeshBasicMaterial().id]).toEqual([geometrie + 1, material + 1]);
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
    for (const [name, stand] of ALLE_STAENDE) expect(verdeckt(zeige(stand), kamera.position), name).toBe(0);
  });

  test('Gegenprobe: Etwas weit über der Arbeitsfläche würde auffallen', () => {
    const { kamera, zeige } = baue(designModell);
    const weit = zeige(STAENDE.auflegen(), ausPlatz(LACHSPLATZ, [-21, 62]));
    expect(verdeckt(weit, kamera.position)).toBeGreaterThan(0);
  });

  test.each(FORMATE)('bei %i × %i verdeckt auch die Ablage mit ihrem Stück niemanden', (breite, hoehe) => {
    const { kamera, zeige, szene: buehne } = baue(designModell, breite, hoehe);
    zeige({ ...STAENDE.bereit(), ablage: [{ rezept: 'lachs-nigiri', qualitaet: 88 }] });
    const brett = buehne.getObjectByName('ablage') as Group;
    brett.updateMatrixWorld(true);
    expect(brett.children).toHaveLength(2);
    expect(verdeckt([brett], kamera.position)).toBe(0);
  });

  test('auch nichts, was am hinteren Rand der Arbeitsfläche liegen bleibt', () => {
    const { kamera, zeige } = baue(designModell);
    for (const x of [-21, 21]) {
      expect(verdeckt(zeige(STAENDE.auflegen(), ausPlatz(LACHSPLATZ, [x, 44])), kamera.position), `Scheibe bei ${x}`).toBe(0);
      expect(verdeckt(zeige(STAENDE.anrichten([x, 44])), kamera.position), `Nigiri bei ${x}`).toBe(0);
    }
  });
});
