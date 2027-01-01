/** B-119 und B-147: der feste Teller und die Ablage, gegen von Hand geschriebene Spielstände (Design 2.7 und 5). */
import { Box3, Group, type Mesh, Scene, Vector3 } from 'three';
import { describe, expect, test, vi } from 'vitest';
import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Gezogen, Ort, Spielstand } from '../schema/index.ts';
import { brettOrt } from './ablage.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { aufDemBild, istMoebel, kameraFuer, kasten, mitteImBild, oberseite, STAENDE, uebergang, OHNE_GAESTE } from './proben.probe.ts';

const { ablauf, bewegung: zeiten, teller: TELLER, ablage } = inhalte.balancing;
const NIGIRI = { rezept: 'lachs-nigiri', qualitaet: 88 };
const MAKI = { rezept: 'probe-maki', qualitaet: 60 };

/**
 * Solange es kein Maki im Spiel gibt: für die Dauer des Tests ein Rezept der zweiten Art mit ihren acht Plätzen auf
 * der Ablage, mit den Handgriffen und dem Modell des Nigiri.
 */
function mitProbeMaki(pruefe: () => void): void {
  const nigiri = inhalte.rezepte.find((rezept) => rezept.id === 'lachs-nigiri')!;
  inhalte.rezepte.push({ ...nigiri, id: MAKI.rezept, sushi: 'maki', ergibt: { ...nigiri.ergibt, breite: 6 } });
  try {
    pruefe();
  } finally {
    inhalte.rezepte.pop();
  }
}

const mitAblage = (stand: Spielstand, anzahl = 1): Spielstand => ({ ...stand, ablage: Array(anzahl).fill(NIGIRI) });
const herein = (seit: number): Spielstand => STAENDE.ablageHerein(seit);
const hinaus = (seit: number): Spielstand => mitAblage(STAENDE.tellerHinaus(seit));
const amFinger = (ort: Ort, frei = true): Gezogen => ({ was: 'fertiges', ort, stuecke: 8, ziel: frei ? { art: 'ablage', stuecke: 1 } : null });
const wippt: Ereignis[] = [{ art: 'ablageWippt', sushi: 'nigiri' }];

type Bild = { gezogen?: Gezogen; ereignisse?: Ereignis[]; sekunden?: number };

function baue() {
  const buehne = { szene: new Scene(), kamera: kameraFuer(), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, ladeModell);
  const zeige = (stand: Spielstand, { gezogen, ereignisse = [], sekunden = 0 }: Bild = {}) => {
    // Mit Finger auf dem Glas: Um die Hilfe-Hand geht es hier nicht.
    arbeitsplatz.aktualisiere({ stand, finger: [0, 0], gezogen: gezogen ?? null }, ereignisse, sekunden);
    buehne.szene.updateMatrixWorld(true);
    // Ohne Schüsseln und Lagertür: Um sie geht es hier nicht.
    const tisch = (buehne.szene.getObjectByName('arbeitsplatz')!.children as Group[]).filter((gruppe) => !istMoebel(gruppe));
    const brett = buehne.szene.getObjectByName('ablage') as Group;
    const netze = tisch.flatMap((gruppe) => gruppe.children as Mesh[]);
    const auf = brett.children as Mesh[];
    return {
      tisch,
      brett,
      netz: (name: string) => netze.find((netz) => netz.name === name),
      namen: netze.map((netz) => netz.name),
      /** Das Brettchen selbst, die Stücke darauf und die Umrisse. */
      board: auf.find((netz) => netz.name === 'ablage'),
      stuecke: auf.filter((netz) => netz.name === 'lachs-nigiri'),
      umrisse: auf.filter((netz) => netz.name === 'zielumriss'),
    };
  };
  return { ...buehne, zeige };
}

/** Wo die Mitte der Oberseite eines Netzes erscheint. */
function oben(netz: Mesh, kamera: ReturnType<typeof kameraFuer>): Ort {
  const fuss = netz.getWorldPosition(new Vector3());
  return aufDemBild(fuss.setY(kasten(netz).max.y), kamera);
}
/** So breit erscheint ein Netz, gemessen auf der Höhe seiner Oberseite. */
function aufDemSchirm(netz: Mesh, kamera: ReturnType<typeof kameraFuer>): number {
  const { min, max } = kasten(netz);
  const z = netz.getWorldPosition(new Vector3()).z;
  return aufDemBild(new Vector3(max.x, max.y, z), kamera)[0] - aufDemBild(new Vector3(min.x, max.y, z), kamera)[0];
}
const fussVon = (netz: Mesh) => netz.getWorldPosition(new Vector3()).y;
const breiteVon = (netz: Mesh) => kasten(netz).getSize(new Vector3()).x;

const nah = (ist: Ort, soll: Ort, toleranz = 0.6) => {
  expect(Math.abs(ist[0] - soll[0]), `x: ${ist} statt ${soll}`).toBeLessThan(toleranz);
  expect(Math.abs(ist[1] - soll[1]), `y: ${ist} statt ${soll}`).toBeLessThan(toleranz);
};

describe('wann das Brettchen wo ist', () => {
  const ort = (stand: Spielstand) => brettOrt(stand, inhalte);
  const draussen = (x: number) => x - ablage.breite / 2 > 50;

  test('zwischen zwei Durchgängen rechts an seinem Platz', () => {
    for (const stand of [STAENDE.frei(), STAENDE.bereit(), STAENDE.tellerHinaus()]) expect(ort(stand)).toEqual(ablage.ort);
  });

  test('während eines Durchgangs, der Blüten, im Regal und beim Schneiden ist es weg', () => {
    const ohne = [STAENDE.formen(), STAENDE.auflegen(), uebergang(STAENDE.auflegen(), 0.1), STAENDE.anrichten(), STAENDE.blueten()];
    for (const stand of [...ohne, STAENDE.regal(), STAENDE.geholt('lachs'), STAENDE.nachruecken(2), STAENDE.faechern()]) {
      expect(ort(stand)).toBeNull();
    }
  });

  test('beginnt ein Durchgang, gleitet es nach rechts hinaus', () => {
    const bei = (seit: number) => ort(uebergang(STAENDE.formen(), seit))!;
    expect(bei(0)).toEqual(ablage.ort);
    expect(bei(ablauf.uebergang / 2)[0]).toBeGreaterThan(ablage.ort[0] + 10);
    expect(bei(ablauf.uebergang / 2)[1]).toBe(ablage.ort[1]);
    expect(draussen(bei(ablauf.uebergang)[0])).toBe(true);
  });

  test('nach den Blüten gleitet es von rechts herein, in seiner eigenen Zeit', () => {
    const bei = (seit: number) => ort(herein(seit))!;
    expect(draussen(bei(0)[0])).toBe(true);
    expect(bei(ablauf.ablageHerein / 2)[0]).toBeCloseTo((bei(0)[0] + ablage.ort[0]) / 2);
    expect(bei(ablauf.ablageHerein)).toEqual(ablage.ort);
  });
});

describe('der Teller bleibt an seiner Stelle und geht nach unten', () => {
  test('von den Blüten bis zum Ablegen bewegen sich Teller und Nigiri nicht', () => {
    const { zeige, kamera } = baue();
    for (const stand of [STAENDE.blueten(), herein(0.1), herein(0.5), STAENDE.bereit([0, -1])]) {
      const [teller, nigiri] = zeige(stand, { sekunden: 0.1 }).tisch.map((gruppe) => mitteImBild(gruppe, kamera));
      nah(teller!, [0, 16]);
      nah(nigiri!, [0, 15]);
    }
  });

  test('der leere Teller gleitet nach unten ganz aus dem Bild, nach der Spielzeit', () => {
    const { zeige, kamera } = baue();
    const teller = (seit: number, sekunden = 0) => zeige(hinaus(seit), { sekunden }).tisch[0]!;
    expect(zeige(hinaus(0)).namen).toEqual(['teller']);
    nah(mitteImBild(teller(0), kamera), TELLER.ort);
    const mitte = mitteImBild(teller(ablauf.tellerHinaus / 2), kamera);
    expect(mitte[1]).toBeLessThan(TELLER.ort[1] - 20);
    expect(Math.abs(mitte[0])).toBeLessThan(0.6);
    // Die Bildzeit allein bewegt nichts.
    expect(mitteImBild(teller(ablauf.tellerHinaus / 2, 5), kamera)).toEqual(mitte);
    expect(oberseite(teller(ablauf.tellerHinaus * 0.999), kamera).hinten).toBeLessThan(-60);
  });
});

describe('Stücke auf der Ablage (Architektur, Regel 3)', () => {
  test('in der Mulde: Fuß 2, oben 7,8, 14 breit, hinten in der Mitte des Brettchens', () => {
    const { zeige, kamera } = baue();
    const { brett, stuecke } = zeige(mitAblage(STAENDE.frei()));
    expect(stuecke).toHaveLength(1);
    const [nigiri] = stuecke;
    expect(nigiri!.position.toArray()).toEqual([0, 2, -8]);
    // 34 gefärbte Voxel breit, 14 hoch: auf allen drei Achsen derselbe Faktor.
    expect(nigiri!.scale.toArray()).toEqual([14 / 34, 14 / 34, 14 / 34]);
    expect(kasten(nigiri!).max.y).toBeCloseTo(2 + 14 * (14 / 34), 5);
    expect(Math.abs(breiteVon(nigiri!) - 14)).toBeLessThan(0.3);
    nah(oben(nigiri!, kamera), [29.8, -13], 0.5);
    // Die Gruppe steht dort und so gestreckt, wie das leere Brettchen mit 3 Höhe es verlangt.
    expect(brett.position.y).toBe(0);
    expect(brett.scale.x).toBeCloseTo((348 - 3) / 348, 5);
  });

  test('das Brettchen steht leer und belegt an derselben Stelle, auch im folgenden Bild', () => {
    const { zeige } = baue();
    const lage = (stand: Spielstand) => {
      const { brett } = zeige(stand);
      return [...brett.position.toArray(), ...brett.scale.toArray()];
    };
    const leer = lage(STAENDE.frei());
    for (let bild = 0; bild < 3; bild++) expect(lage(mitAblage(STAENDE.frei()))).toEqual(leer);
    expect(lage(STAENDE.frei())).toEqual(leer);
    nah(mitteImBild(zeige(STAENDE.frei()).brett, kameraFuer()), ablage.ort);
  });

  test('es zeigt genau, was im Stand steht, auch gleich nach dem Neuaufbau', () => {
    expect(baue().zeige(STAENDE.bereit()).stuecke).toHaveLength(0);
    expect(baue().zeige(mitAblage(STAENDE.bereit())).stuecke).toHaveLength(1);
    const { zeige } = baue();
    expect(zeige(mitAblage(STAENDE.frei())).stuecke).toHaveLength(1);
    expect(zeige(STAENDE.frei()).stuecke).toHaveLength(0);
    expect(zeige(STAENDE.blueten()).brett.children).toHaveLength(0);
  });

  test('mehr Stücke als Plätze und unbekannte Rezepte: kein Absturz, jedes höchstens an seinem Platz', () => {
    const { zeige } = baue();
    const stand: Spielstand = { ...STAENDE.frei(), ablage: [NIGIRI, NIGIRI, { rezept: 'gibt-es-nicht', qualitaet: 1 }, MAKI] };
    for (const sekunden of [0, 1000]) expect(zeige(stand, { sekunden }).stuecke).toHaveLength(1);
    expect(zeige(stand).brett.children).toHaveLength(2);
    zeige(stand, { ereignisse: [{ art: 'ablageWippt', sushi: 'maki' }] });
    const doppelt = { ...STAENDE.bereit().vorDemChef!, stuecke: 5 };
    expect(() => zeige({ ...stand, vorDemChef: doppelt }, { gezogen: amFinger([0, 0]), sekunden: 0 })).not.toThrow();
  });

  test('mehrere Stücke einer Sorte liegen je auf ihrem Platz, die Umrisse auf den nächsten freien', () => {
    mitProbeMaki(() => {
      const { zeige } = baue();
      const stand: Spielstand = {
        ...STAENDE.bereit(),
        vorDemChef: { ...STAENDE.bereit().vorDemChef!, rezept: MAKI.rezept },
        ablage: [MAKI, MAKI],
      };
      const ziel: Gezogen = { was: 'fertiges', ort: [0, 0], stuecke: 8, ziel: { art: 'ablage', stuecke: 2 } };
      const { stuecke, umrisse } = zeige(stand, { gezogen: ziel });
      expect([stuecke.length, umrisse.length]).toEqual([2, 2]);
      // Die ersten vier Plätze der Daten liegen in einer Reihe, von links nach rechts.
      const quer = [...stuecke, ...umrisse].map((netz) => netz.getWorldPosition(new Vector3()).x);
      for (let i = 1; i < quer.length; i++) expect(quer[i]! - quer[i - 1]!).toBeGreaterThan(5);
    });
  });

  test('Brettchen und Stück verdecken kein Werkstück und liegen nicht unter dem Teller', () => {
    const { zeige } = baue();
    const { tisch, brett } = zeige(mitAblage(STAENDE.bereit()));
    for (const gruppe of tisch) expect(new Box3().setFromObject(gruppe).intersectsBox(new Box3().setFromObject(brett))).toBe(false);
  });
});

describe('Fertiges ziehen', () => {
  test('der Umriss ist so groß wie das Stück, das hineinkommt', () => {
    const { zeige } = baue();
    const { umrisse } = zeige(STAENDE.bereit(), { gezogen: amFinger([0, 0]) });
    const { stuecke } = zeige(mitAblage(STAENDE.bereit()));
    const verhaeltnis = breiteVon(umrisse[0]!) / breiteVon(stuecke[0]!);
    expect(verhaeltnis).toBeGreaterThan(0.85);
    expect(verhaeltnis).toBeLessThan(1.3);
  });

  test('nach dem Ablegen geht der leere Teller nach der Spielzeit hinaus, nicht nach der Bildzeit', () => {
    const { zeige, kamera } = baue();
    zeige(STAENDE.bereit(), { gezogen: amFinger([30, -8]) });
    // Am Netz gemessen: `bewegung` verschiebt das Netz, nicht seine Gruppe.
    const mitte = (bild: ReturnType<typeof zeige>) => oben(bild.netz('teller')!, kamera);
    // Ohne vergangene Bildzeit steht er dort, wo die Spielzeit ihn hat.
    const nachher = mitte(zeige(hinaus(ablauf.tellerHinaus / 2)));
    nah(nachher, mitte(baue().zeige(hinaus(ablauf.tellerHinaus / 2))));
    expect(nachher[1]).toBeLessThan(TELLER.ort[1] - 10);
  });

  test('am Finger: das fertige Modell, gerade, 14 breit, mitten über dem gezogenen Ort, der Teller bleibt', () => {
    const { zeige, kamera } = baue();
    for (const ort of [[-14, -4], [8, 4], [30, -8], [-40, 30], [60, -44]] as Ort[]) {
      const { tisch, netz, namen } = zeige(STAENDE.bereit(), { gezogen: amFinger(ort), sekunden: 1 });
      zeige(STAENDE.bereit(), { gezogen: amFinger(ort), sekunden: 1 });
      expect(namen).toEqual(['teller', 'lachs-nigiri']);
      const nigiri = netz('lachs-nigiri')!;
      nah(oben(nigiri, kamera), ort);
      // Auf dem Bildschirm, am Rand durch die Perspektive bis 8 % daneben.
      expect(Math.abs(aufDemSchirm(nigiri, kamera) - 14)).toBeLessThan(14 * 0.08);
      expect(nigiri.rotation.y).toBe(0);
      nah(mitteImBild(tisch[0]!, kamera), TELLER.ort);
    }
  });

  test('es schwebt 2 über dem Höchsten: den Schüsseln, oder dem Nigiri, das schon auf der Ablage liegt', () => {
    const fuss = (stand: Spielstand) => fussVon(baue().zeige(stand, { gezogen: amFinger([8, 4]) }).netz('lachs-nigiri')!);
    const leer: Spielstand = { ...STAENDE.bereit(), zutatenreihe: [null, null, null] };
    // Die leere Schüssel ist 5 hoch, mit der höchsten Füllung Reis reicht sie bis 11.
    expect(fuss(leer)).toBeCloseTo(5 + 2, 5);
    expect(fuss(mitAblage(leer))).toBeCloseTo(2 + 14 * (14 / 34) + 2, 5);
    expect(fuss(STAENDE.bereit())).toBeCloseTo(11 + 2, 5);
  });

  test('beim Aufnehmen hebt es sich vom Teller und schrumpft in 0,1 Sekunden', () => {
    const { zeige, kamera } = baue();
    zeige(STAENDE.bereit());
    const bei = (sekunden: number) => zeige(STAENDE.bereit(), { gezogen: amFinger([8, 4]), sekunden }).netz('lachs-nigiri')!;
    const start = bei(0);
    nah(oben(start, kamera), TELLER.ort, 1);
    expect(breiteVon(start)).toBeGreaterThan(32);
    const halb = bei(zeiten.aufnehmen / 2);
    expect(breiteVon(halb)).toBeLessThan(28);
    expect(breiteVon(halb)).toBeGreaterThan(18);
    const oberhalb = bei(zeiten.aufnehmen / 2);
    nah(oben(oberhalb, kamera), [8, 4]);
    expect(breiteVon(oberhalb)).toBeLessThan(15);
  });

  test('der Umriss leuchtet nur, solange ein Platz frei ist und gezogen wird, in der Mulde', () => {
    const { zeige } = baue();
    expect(zeige(STAENDE.bereit()).umrisse).toHaveLength(0);
    const { umrisse, stuecke } = zeige(STAENDE.bereit(), { gezogen: amFinger([-14, -4]) });
    expect([umrisse.length, stuecke.length]).toEqual([1, 0]);
    expect(umrisse[0]!.position.toArray()).toEqual([0, 2.2, -8]);
    expect(umrisse[0]!.scale.toArray()).toEqual([1, 1, 1]);
    expect(zeige(mitAblage(STAENDE.bereit()), { gezogen: amFinger([8, 4], false) }).umrisse).toHaveLength(0);
    expect(zeige(STAENDE.bereit()).umrisse).toHaveLength(0);
  });

  test('ohne Ablegen zurück: in 0,2 Sekunden klein vom Finger auf den Teller, wieder in voller Größe und versetzt', () => {
    const { zeige, kamera } = baue();
    const stand = STAENDE.bereit([2, 1]);
    const vorher = zeige(stand);
    const sitz = (bild: typeof vorher) =>
      bild.netz('lachsscheibe')!.getWorldPosition(new Vector3()).sub(bild.netz('reisballen-sauber')!.getWorldPosition(new Vector3()));
    const davor = sitz(vorher);
    zeige(stand, { gezogen: amFinger([8, 4]), sekunden: 1 });
    zeige(stand, { gezogen: amFinger([8, 4]), sekunden: 1 });
    const start = zeige(stand);
    expect(start.namen).toEqual(['teller', 'reisballen-sauber', 'lachsscheibe']);
    const ballen = () => zeige(stand, { sekunden: 0 }).netz('reisballen-sauber')!;
    const fuss = start.netz('reisballen-sauber')!.getWorldPosition(new Vector3());
    nah(aufDemBild(fuss.clone().setY(fuss.y + 14 * (14 / 34)), kamera), [8, 4], 1);
    expect(breiteVon(ballen())).toBeLessThan(15);
    // Beide Teile kommen als Ganzes: Die Scheibe sitzt verkleinert auf dem Ballen.
    expect(sitz(start).length()).toBeLessThan(davor.length() * 0.5);
    const halb = zeige(stand, { sekunden: zeiten.absinken / 2 });
    expect(breiteVon(halb.netz('reisballen-sauber')!)).toBeGreaterThan(17);
    expect(breiteVon(halb.netz('reisballen-sauber')!)).toBeLessThan(28);
    const da = zeige(stand, { sekunden: zeiten.absinken / 2 });
    expect(breiteVon(da.netz('reisballen-sauber')!)).toBeGreaterThan(30);
    expect(sitz(da).distanceTo(davor)).toBeLessThan(1e-6);
  });

  test('ein gedrehter Ballen liegt nach dem Zurückgleiten wieder gleich herum', () => {
    const { zeige } = baue();
    zeige(STAENDE.formen(700, 180), { sekunden: 1 });
    // Nach N2 liegt er so quer, wie er zuletzt gedreht war.
    zeige(uebergang(STAENDE.auflegen(), 0.4), { sekunden: 1 });
    const drehung = () => zeige(STAENDE.bereit(), { sekunden: 1 }).netz('reisballen-sauber')!.rotation.y;
    expect(drehung()).toBeCloseTo(Math.PI);
    zeige(STAENDE.bereit(), { gezogen: amFinger([8, 4]), sekunden: 1 });
    expect(drehung()).toBeCloseTo(Math.PI);
  });

  test('abgelegt: vom Finger in 0,2 Sekunden in die Mulde, während der Teller nach der Uhr hinausgleitet', () => {
    const { zeige, kamera } = baue();
    zeige(STAENDE.bereit());
    zeige(STAENDE.bereit(), { gezogen: amFinger([16, -2]), sekunden: 1 });
    zeige(STAENDE.bereit(), { gezogen: amFinger([16, -2]), sekunden: 1 });
    const abgelegt: Ereignis[] = [{ art: 'abgelegt', rezept: 'lachs-nigiri', stuecke: 1 }];
    const start = zeige(hinaus(0), { ereignisse: abgelegt });
    expect(start.namen).toEqual(['teller']);
    nah(oben(start.stuecke[0]!, kamera), [16, -2]);
    const halb = zeige(hinaus(zeiten.absinken / 2), { sekunden: zeiten.absinken / 2 });
    const unterwegs = oben(halb.stuecke[0]!, kamera);
    expect(unterwegs[0]).toBeGreaterThan(19);
    expect(unterwegs[0]).toBeLessThan(27);
    // Der Teller hängt an der Spielzeit und folgt nicht dem Absinken.
    const teller = mitteImBild(halb.tisch[0]!, kamera);
    nah(mitteImBild(baue().zeige(hinaus(zeiten.absinken / 2)).tisch[0]!, kamera), teller, 0.01);
    const da = zeige(hinaus(zeiten.absinken), { sekunden: zeiten.absinken / 2 });
    expect(da.stuecke[0]!.position.toArray().map((wert) => wert.toFixed(4))).toEqual(['0.0000', '2.0000', '-8.0000']);
    nah(oben(da.stuecke[0]!, kamera), [29.8, -13], 0.5);
  });

  test('beim Gleiten herein und hinaus bleibt das Stück in seiner Mulde', () => {
    const { zeige } = baue();
    for (const stand of [herein(0.1), herein(0.3), uebergang(STAENDE.formen(), 0.2)]) {
      const { stuecke } = zeige(mitAblage(stand), { sekunden: 0.01 });
      expect(stuecke[0]!.position.toArray()).toEqual([0, 2, -8]);
    }
  });
});

describe('Wippen', () => {
  test.each([
    ['bereit', mitAblage(STAENDE.bereit())],
    ['frei', mitAblage(STAENDE.frei())],
    ['tellerHinaus', hinaus(0.1)],
  ])('%s: das liegende Nigiri wippt einmal, 0,2 Sekunden lang, das Brettchen nicht', (_, stand) => {
    const { zeige } = baue();
    zeige(stand);
    const kippe = (bild: Bild) => {
      const { stuecke, board, brett } = zeige(stand, bild);
      expect(Math.abs(board!.rotation.z) + Math.abs(brett.rotation.z)).toBe(0);
      return stuecke[0]!;
    };
    expect(Math.abs(kippe({ ereignisse: wippt }).rotation.z)).toBe(0);
    const einmal = kippe({ sekunden: zeiten.federn / 4 });
    expect(einmal.rotation.z).toBeGreaterThan(0.1);
    // Keine Ecke taucht in die Mulde.
    expect(kasten(einmal).min.y).toBeGreaterThan(1.99);
    expect(kippe({ sekunden: zeiten.federn / 2 }).rotation.z).toBeLessThan(-0.1);
    const danach = kippe({ sekunden: zeiten.federn / 4 });
    expect([Math.abs(danach.rotation.z), danach.position.y]).toEqual([0, 2]);
    // Nach einem großen Zeitschritt ist es schon vorbei.
    kippe({ ereignisse: wippt });
    expect(Math.abs(kippe({ sekunden: 100 }).rotation.z)).toBe(0);
  });
});

test('beim Ziehen entsteht nichts Neues: Netz und Umriss gibt es seit dem Aufbau', () => {
  const holeModell = vi.fn(ladeModell);
  const buehne = { szene: new Scene(), kamera: kameraFuer(), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, holeModell);
  const beimAufbau = holeModell.mock.calls.length;
  for (const stand of [STAENDE.bereit(), mitAblage(STAENDE.frei()), STAENDE.formen(500)]) {
    arbeitsplatz.aktualisiere({ stand, finger: null, gezogen: null }, [], 0);
  }
  arbeitsplatz.aktualisiere({ stand: STAENDE.bereit(), finger: [0, 0], gezogen: amFinger([0, 0]) }, [], 0);
  expect(holeModell.mock.calls.length).toBe(beimAufbau);
});
