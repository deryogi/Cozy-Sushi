import { Group, type Mesh, type MeshBasicMaterial, Scene, Vector3 } from 'three';
import { describe, expect, test, vi } from 'vitest';
import { erzeugeFuehrungsellipse, erzeugeMarkierung, erzeugeZielumriss } from '../grafik/index.ts';
import type { Gezogen, Ort, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { aufDemBild, ausPlatz, designModell, kameraFuer, LACHSPLATZ, MAKI_STAENDE, REIHE, STAENDE, uebergang, OHNE_GAESTE } from './proben.probe.ts';
import { streckung } from './umrechnung.ts';

// Mitzählen, wann `grafik` ein Bild erzeugt.
vi.mock('../grafik/index.ts', async (holeEcht) => {
  const echt = await holeEcht<typeof import('../grafik/index.ts')>();
  return {
    ...echt,
    erzeugeFuehrungsellipse: vi.fn(echt.erzeugeFuehrungsellipse),
    erzeugeZielumriss: vi.fn(echt.erzeugeZielumriss),
    erzeugeMarkierung: vi.fn(echt.erzeugeMarkierung),
  };
});

function baue() {
  const buehne = { szene: new Scene(), kamera: kameraFuer(), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, designModell);
  /** Die Hinweise, die in diesem Bild in der Szene liegen. */
  const zeige = (stand: Spielstand, gezogen: Gezogen | null = null): Group[] => {
    arbeitsplatz.aktualisiere({ stand, finger: null, gezogen }, [], 1);
    return buehne.szene.getObjectByName('hinweise')!.children as Group[];
  };
  /** Was vom Schnitt in diesem Bild in der Szene liegt: der Spalt und die Punkte, an denen es weitergeht. */
  const schnitt = (stand: Spielstand) => {
    zeige(stand);
    return buehne.szene.getObjectByName('schnitt')!.children as Group[];
  };
  return { ...buehne, zeige, schnitt };
}

/** Der Durchgang beim Anrichten, mit dieser Note beim Reisformen. */
const mitFassung = (note: 'sauber' | 'ordentlich' | 'eigenwillig') => {
  const { durchgang } = STAENDE.anrichten();
  const [reis, ...rest] = durchgang!.handgriffe;
  return { ...durchgang!, handgriffe: [{ ...reis!, note }, ...rest] };
};

const bild = (gruppe: Group) => gruppe.children[0] as Mesh<Mesh['geometry'], MeshBasicMaterial>;

/** Wie weit das Bild eines Hinweises in %B reicht, und in welcher Höhe es liegt. */
function misst(gruppe: Group, kamera: ReturnType<typeof kameraFuer>) {
  gruppe.updateMatrixWorld(true);
  const netz = bild(gruppe);
  const ecken = netz.geometry.getAttribute('position');
  const orte = Array.from({ length: ecken.count }, (_, i) =>
    aufDemBild(new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld), kamera),
  );
  const x = orte.map((ort) => ort[0]);
  const y = orte.map((ort) => ort[1]);
  return {
    name: netz.name,
    mitte: aufDemBild(gruppe.position, kamera),
    breite: Math.max(...x) - Math.min(...x),
    tiefe: Math.max(...y) - Math.min(...y),
    hoehe: gruppe.position.y,
  };
}

/** Die Höhe schwebt 0,2 über der Arbeitshöhe, und von dort aus gesehen liegt die Mitte über dem Ort. */
function liegtBei(ist: ReturnType<typeof misst>, name: string, ort: Ort, arbeitshoehe: number, breite: number, tiefe: number) {
  expect(ist.name).toBe(name);
  expect(ist.hoehe).toBeCloseTo(arbeitshoehe + 0.2, 6);
  expect(Math.abs(ist.mitte[0] - ort[0]), `x ${ist.mitte}`).toBeLessThan(0.1);
  expect(Math.abs(ist.mitte[1] - ort[1]), `y ${ist.mitte}`).toBeLessThan(0.1);
  // Am Rand weicht die Perspektive etwas ab (Entscheidung 0011).
  expect(Math.abs(ist.breite - breite), `breit ${ist.breite}`).toBeLessThan(breite * 0.08);
  expect(Math.abs(ist.tiefe - tiefe), `tief ${ist.tiefe}`).toBeLessThan(tiefe * 0.16);
}

describe('Führung, Ziel und Markierungen (Design 2.4)', () => {
  test('N2: die Ellipse des Rezepts um den Reis, auf seiner Oberseite, auch mitten im Kreisen', () => {
    const { kamera, zeige } = baue();
    for (const stand of [STAENDE.formen(), STAENDE.formen(500, 30)]) {
      const hinweise = zeige(stand);
      expect(hinweise).toHaveLength(1);
      // 44 × 34 bis zur Mitte des Strichs, dazu Strich und Saum.
      liegtBei(misst(hinweise[0]!, kamera), 'fuehrungsellipse', [0, 0], 10, 46, 36);
    }
  });

  test('N3: der Umriss der Scheibe dort, wo sie hingehört, in der Höhe, die sie dort haben wird', () => {
    const { kamera, zeige } = baue();
    for (const gezogen of [null, ausPlatz(LACHSPLATZ, [20, -10]), ausPlatz(LACHSPLATZ, [35, -5])]) {
      const hinweise = zeige(STAENDE.auflegen(), gezogen);
      // Dazu der Schein um die Schüssel mit dem Lachs.
      expect(hinweise.map((gruppe) => bild(gruppe).name)).toEqual(['zielumriss', 'schein']);
      liegtBei(misst(hinweise[0]!, kamera), 'zielumriss', [0, 10], 14, 37, 19);
      expect(hinweise[0]!.scale.toArray()).toEqual(streckung(kamera, 14.2));
    }
  });

  test('N4: je offener Stelle eine Markierung, eine gedrückte verschwindet', () => {
    const { kamera, zeige } = baue();
    const orte = (stand: Spielstand) => zeige(stand).map((gruppe) => misst(gruppe, kamera));
    const beide = orte(STAENDE.andruecken([2, 0]));
    liegtBei(beide[0]!, 'markierung', [-10, 0], 14, 9, 11);
    liegtBei(beide[1]!, 'markierung', [10, 0], 14, 9, 11);
    expect(beide).toHaveLength(2);
    const links = orte(STAENDE.andruecken([2, 0], [null, 3]));
    expect(links).toHaveLength(1);
    liegtBei(links[0]!, 'markierung', [-10, 0], 14, 9, 11);
    const rechts = orte(STAENDE.andruecken([2, 0], [3, null]));
    expect(rechts).toHaveLength(1);
    liegtBei(rechts[0]!, 'markierung', [10, 0], 14, 9, 11);
  });

  test('N5: der Umriss des Nigiri auf dem Teller', () => {
    const { kamera, zeige } = baue();
    for (const stand of [STAENDE.anrichten(), STAENDE.anrichten([-30, -10])]) {
      const hinweise = zeige(stand);
      expect(hinweise).toHaveLength(1);
      liegtBei(misst(hinweise[0]!, kamera), 'zielumriss', [0, 16], 16, 37, 19);
    }
  });

  test('wenn der Spieler nichts tun kann, liegt kein Hinweis da', () => {
    const { zeige } = baue();
    const ohne = {
      frei: STAENDE.frei(),
      uebergang: uebergang(STAENDE.auflegen(), 0.1),
      blueten: STAENDE.blueten(),
      ablageHerein: STAENDE.ablageHerein(0.1),
      bereit: STAENDE.bereit(),
      tellerHinaus: STAENDE.tellerHinaus(),
      regalAuf: STAENDE.regalAuf(0.1),
      regal: STAENDE.regal(),
      regalZu: STAENDE.regalZu('lachs', 0.1),
      nachruecken: STAENDE.nachruecken(3, 0.1),
      faechern: STAENDE.faechern(0.1),
      eingeraeumt: STAENDE.eingeraeumt(0.1),
    };
    for (const [name, stand] of Object.entries(ohne)) {
      expect(zeige(STAENDE.formen())).toHaveLength(1);
      expect(zeige(stand), name).toHaveLength(0);
    }
  });

  test('alles wird beim Aufbau erzeugt, beim Spielen nichts mehr', () => {
    const erzeuger = [erzeugeFuehrungsellipse, erzeugeZielumriss, erzeugeMarkierung].map((funktion) => vi.mocked(funktion));
    const anzahl = () => erzeuger.map((funktion) => funktion.mock.calls.length);
    erzeuger.forEach((funktion) => funktion.mockClear());
    const { zeige } = baue();
    // Die Ellipse und die fünf Striche zum Schneiden, der Umriss der Scheibe, je Fassung des Ballens einer für das
    // Nigiri und einer für den Platz auf der Ablage, dazu zwei Markierungen.
    // Beim Maki: die Ellipse um die 8 Stücke, die fünf Striche durch die Lachsscheibe, die Umrisse von Blatt, Reisfeld
    // und den beiden Streifen und je Maki-Platz einer. Den Umriss der Scheibe gibt es schon vom Nigiri.
    const vorhanden = [12, 17, 2];
    expect(anzahl()).toEqual(vorhanden);
    for (const note of ['sauber', 'ordentlich', 'eigenwillig'] as const) {
      zeige(STAENDE.formen(300));
      zeige(STAENDE.auflegen(undefined, note));
      zeige(STAENDE.andruecken());
      expect(zeige({ ...STAENDE.anrichten(), durchgang: mitFassung(note) })).toHaveLength(1);
      zeige(STAENDE.geholt('lachs', 2, { von: 0, bis: 0.4, abstandssumme: 0 }));
      zeige(STAENDE.geholt('lachs', 7));
      for (const [, stand] of MAKI_STAENDE) zeige(stand);
    }
    expect(anzahl()).toEqual(vorhanden);
  });

  test('jedes Bild wird nur einmal erzeugt, liegt nie unter den Werkstücken und ist deckend zu sehen', () => {
    const { zeige, szene } = baue();
    const schneiden = [STAENDE.geholt('lachs'), STAENDE.geholt('lachs', 7)];
    const stufen = [STAENDE.formen(), STAENDE.auflegen(), STAENDE.andruecken(), STAENDE.anrichten(), ...schneiden];
    const runde = () => stufen.flatMap((stand) => zeige(stand).map(bild));
    const erste = runde();
    expect(runde()).toEqual(erste);
    runde().forEach((netz, i) => expect(netz).toBe(erste[i]));
    for (const netz of erste) {
      // Nie an einer Gruppe: three.js sortiert zuerst nach ihr, und Lack, Führung oder Hand gingen verloren.
      expect([netz.visible, netz.material.opacity, netz.parent!.renderOrder, netz.parent!.parent?.renderOrder ?? 0]).toEqual([
        true,
        1,
        0,
        0,
      ]);
      // Die Bilder sind einseitig, gespiegelt wären sie weg.
      for (const streckung of netz.parent!.scale.toArray()) expect(streckung).toBeGreaterThan(0);
    }
    // Läge ein Hinweis bei den Werkstücken, auch ein unsichtbarer, würden diese darauf gestapelt.
    const namen = new Set(erste.map((netz) => netz.name));
    for (const stand of stufen) {
      zeige(stand);
      szene.getObjectByName('arbeitsplatz')!.traverse((ding) => expect(namen).not.toContain(ding.name));
    }
  });
});

describe('Schneiden und Einräumen (Design 2.9)', () => {
  /** Welche Schüsseln leuchten, von ihrem Platz im Bild abgelesen. */
  const leuchten = (hinweise: Group[], kamera: ReturnType<typeof kameraFuer>) =>
    hinweise
      .filter((gruppe) => bild(gruppe).name === 'schein')
      .map((gruppe) => Math.round(aufDemBild(gruppe.position, kamera)[1]));

  test('die gestrichelte Linie liegt auf dem Block, fünf Striche von 20 %B vorn bis 20 %B hinten', () => {
    const { kamera, zeige } = baue();
    const striche = zeige(STAENDE.geholt('lachs')).map((gruppe) => misst(gruppe, kamera));
    expect(striche.map(({ mitte }) => mitte.map(Math.round))).toEqual([16, 8, 0, -8, -16].map((y) => [23, y]));
    for (const strich of striche) expect(strich.hoehe).toBeGreaterThan(1);
  });

  test('was geschnitten ist, ist nicht mehr gestrichelt, auch nicht jenseits eines erreichten Endes', () => {
    const { kamera, zeige } = baue();
    const uebrig = (von: number, bis: number) =>
      zeige(STAENDE.geholt('lachs', 2, { von, bis, abstandssumme: 0 })).map((gruppe) => Math.round(misst(gruppe, kamera).mitte[1]));
    expect(uebrig(0, 0.6)).toEqual([-8, -16]);
    expect(uebrig(0.4, 1)).toEqual([16, 8]);
    expect(uebrig(0.4, 0.6)).toEqual([16, 8, -8, -16]);
  });

  test('der Spalt reicht so weit wie überstrichen, ein heller Punkt sitzt, wo es weitergeht', () => {
    const { kamera, schnitt } = baue();
    const orte = (gruppen: Group[]) => gruppen.map((gruppe) => aufDemBild(gruppe.position, kamera).map(Math.round));
    // Von oben bis 60 % der Messstrecke (15 bis -15): Spalt von 20 bis -3, Punkt bei -3.
    const angefangen = schnitt(STAENDE.geholt('lachs', 2, { von: 0, bis: 0.6, abstandssumme: 0 }));
    expect(orte(angefangen)).toEqual([
      [23, 9],
      [23, -3],
    ]);
    expect(angefangen[0]!.children[0]!.scale.z).toBeCloseTo(23);
    expect(angefangen[1]!.children.map((netz) => netz.name)).toEqual(['rand', 'punkt']);
    // Mitten begonnen geht es an beiden Enden weiter.
    expect(schnitt(STAENDE.geholt('lachs', 2, { von: 0.3, bis: 0.6, abstandssumme: 0 }))).toHaveLength(3);
  });

  test('ohne angefangenen Schnitt und außerhalb des Schneidens liegt nichts davon da', () => {
    const { schnitt } = baue();
    const angefangen = STAENDE.geholt('lachs', 2, { von: 0, bis: 0.5, abstandssumme: 0 });
    for (const stand of [STAENDE.geholt('lachs'), STAENDE.nachruecken(3), STAENDE.frei(), STAENDE.formen()]) {
      expect(schnitt(angefangen)).not.toHaveLength(0);
      expect(schnitt(stand)).toHaveLength(0);
    }
  });

  test('ist fertig geschnitten, leuchten die Schüsseln, in die es passt', () => {
    const { kamera, zeige } = baue();
    expect(leuchten(zeige(STAENDE.geholt('lachs', 7)), kamera)).toEqual([7, -13, -33]);
    // Liegt schon etwas von der Zutat da, kommt nur diese Schüssel in Frage.
    expect(leuchten(zeige(STAENDE.geholt('lachs', 7, null, null, REIHE)), kamera)).toEqual([7]);
    expect(leuchten(zeige(STAENDE.geholt('reis', 0, null, null, REIHE)), kamera)).toEqual([-13]);
    expect(leuchten(zeige(STAENDE.geholt('lachs', 3)), kamera)).toEqual([]);
  });

  test('beim Belegen leuchtet nur, was sich nehmen lässt', () => {
    const { kamera, zeige } = baue();
    expect(leuchten(zeige(STAENDE.auflegen()), kamera)).toEqual([7]);
    expect(leuchten(zeige(STAENDE.formen()), kamera)).toEqual([]);
    expect(leuchten(zeige(STAENDE.frei()), kamera)).toEqual([]);
  });
});
