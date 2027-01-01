import { Group, type Mesh, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Gezogen, Ort, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { aufDemBild, kameraFuer, kasten, oberseite, STAENDE, uebergang } from './proben.probe.ts';

const { bewegung: zeiten, ablauf } = inhalte.balancing;
const U = ablauf.uebergang;

type Bild = { gezogen?: Ort; ereignisse?: Ereignis[]; sekunden?: number };

/** Das Teil, das ein Netz zeigt: Reis und Ballen jeder Stufe und Fassung heißen gleich. */
const teilVon = (modell: string) => (modell.startsWith('reis') ? 'reisballen' : modell);
/** Höhe des Nigiri: der Ballen samt der Scheibe darauf. */
const NIGIRI = 14;

/** Ein Arbeitsplatz mit den echten Modellen. `zeige` ist ein Bild und gibt je Teil sein Netz. */
function baue() {
  const buehne = { szene: new Scene(), kamera: kameraFuer() };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, ladeModell);
  const zeige = (stand: Spielstand, { gezogen, ereignisse = [], sekunden = 0 }: Bild = {}): Map<string, Mesh> => {
    const amFinger: Gezogen | null = gezogen ? { was: 'gegenstand', ort: gezogen } : null;
    arbeitsplatz.aktualisiere({ stand, finger: null, gezogen: amFinger }, ereignisse, sekunden);
    const tisch = buehne.szene.getObjectByName('arbeitsplatz')!;
    tisch.updateMatrixWorld(true);
    const netze = (tisch.children as Group[]).flatMap((gruppe) => gruppe.children as Mesh[]);
    return new Map(netze.map((netz) => [teilVon(netz.name), netz]));
  };

  /** Wo die Mitte der Oberseite eines Teils erscheint, in %B, und wo sein Fuß steht. */
  const wo = (netze: Map<string, Mesh>, name: string) => {
    const netz = netze.get(name)!;
    expect(netz, name).toBeDefined();
    const fuss = netz.getWorldPosition(new Vector3());
    const groesse = netz.getWorldScale(new Vector3());
    const ort = aufDemBild(new Vector3(fuss.x, kasten(netz).max.y, fuss.z), buehne.kamera);
    return { ort, fuss: fuss.y, groesse, drehung: (netz.rotation.y * 180) / Math.PI, netz };
  };
  /** Wo das Nigiri als Ganzes liegt: die Stelle über seinem Ballen in seiner vollen Höhe. */
  const nigiri = (netze: Map<string, Mesh>): Ort => {
    const fuss = netze.get('reisballen')!.getWorldPosition(new Vector3());
    return aufDemBild(fuss.setY(fuss.y + NIGIRI), buehne.kamera);
  };
  return { ...buehne, zeige, wo, nigiri };
}

const nah = (ist: Ort, soll: Ort, toleranz = 0.6) => {
  expect(Math.abs(ist[0] - soll[0]), `x: ${ist} statt ${soll}`).toBeLessThan(toleranz);
  expect(Math.abs(ist[1] - soll[1]), `y: ${ist} statt ${soll}`).toBeLessThan(toleranz);
};
/** Auf dem Weg von `von` nach `nach`, an keinem der beiden Enden. */
const dazwischen = (ist: Ort, von: Ort, nach: Ort) => {
  const weg = Math.hypot(nach[0] - von[0], nach[1] - von[1]);
  const zurueck = Math.hypot(ist[0] - von[0], ist[1] - von[1]);
  const voraus = Math.hypot(ist[0] - nach[0], ist[1] - nach[1]);
  expect(zurueck, `${ist} ist noch am Anfang ${von}`).toBeGreaterThan(weg * 0.1);
  expect(voraus, `${ist} ist schon am Ende ${nach}`).toBeGreaterThan(weg * 0.1);
  expect(zurueck + voraus, `${ist} liegt neben dem Weg`).toBeLessThan(weg * 1.15);
};

describe('Anfang eines Durchgangs (frei → N2)', () => {
  test('Reis kommt von links, die Scheibe von rechts, beide von außerhalb des Bilds', () => {
    const { zeige, kamera } = baue();
    zeige(STAENDE.frei());
    const beginn = zeige(uebergang(STAENDE.formen(), 0));
    expect(oberseite(beginn.get('reisballen')!, kamera).rechts).toBeLessThan(-50);
    expect(oberseite(beginn.get('lachsscheibe')!, kamera).links).toBeGreaterThan(50);
  });

  test('beide gleiten im Takt des Übergangs an ihren Ort', () => {
    const { zeige, wo } = baue();
    zeige(STAENDE.frei());
    const anfang = zeige(uebergang(STAENDE.formen(), 0));
    const [reisVon, scheibeVon] = [wo(anfang, 'reisballen').ort, wo(anfang, 'lachsscheibe').ort];
    // Die Bildzeit allein bewegt nichts: Der Übergang hängt an der Spielzeit.
    nah(wo(zeige(uebergang(STAENDE.formen(), 0), { sekunden: 5 }), 'reisballen').ort, reisVon);
    const mitte = zeige(uebergang(STAENDE.formen(), U / 2));
    nah(wo(mitte, 'reisballen').ort, [(reisVon[0] + 0) / 2, 0], 1.5);
    nah(wo(mitte, 'lachsscheibe').ort, [(scheibeVon[0] + 0) / 2, -30], 1.5);
    const ende = zeige(STAENDE.formen());
    nah(wo(ende, 'reisballen').ort, [0, 0]);
    nah(wo(ende, 'lachsscheibe').ort, [0, -30]);
  });

  test('ohne Bild davor, etwa nach dem Laden, steht alles gleich am Ort', () => {
    const { zeige, wo } = baue();
    const netze = zeige(uebergang(STAENDE.formen(), 0.05));
    nah(wo(netze, 'reisballen').ort, [0, 0]);
    nah(wo(netze, 'lachsscheibe').ort, [0, -30]);
  });
});

describe('Reis formen (N2)', () => {
  test('der Reis dreht sich sofort mit, in derselben Richtung', () => {
    const { zeige, wo } = baue();
    expect(wo(zeige(STAENDE.formen(100, 100)), 'reisballen').drehung).toBeCloseTo(100);
    expect(wo(zeige(STAENDE.formen(130, 70)), 'reisballen').drehung).toBeCloseTo(70);
    expect(wo(zeige(STAENDE.formen(230, -30)), 'reisballen').drehung).toBeCloseTo(-30);
  });

  test('beim Wechsel der Stufe zieht er sich kurz zusammen und ist dann die nächste', () => {
    const { zeige } = baue();
    const reis = (winkel: number, sekunden: number) => zeige(STAENDE.formen(winkel, 0), { sekunden }).get('reisballen')!;
    const vorher = reis(230, 1);
    expect(vorher.name).toBe('reishaeufchen');
    const beginn = reis(250, 0.016);
    expect([beginn.name, beginn.scale.x]).toEqual(['reishaeufchen', 1]);
    const eng = reis(250, zeiten.stufenwechsel * 0.4);
    expect(eng.name).toBe('reishaeufchen');
    expect(eng.scale.x).toBeLessThan(0.95);
    expect(eng.scale.x).toBeGreaterThanOrEqual(0.9);
    expect([eng.scale.z, eng.scale.y]).toEqual([eng.scale.x, 1]);
    const neu = reis(250, zeiten.stufenwechsel * 0.2);
    expect(neu.name).toBe('reis-halb-geformt');
    expect(neu.scale.x).toBeLessThan(1);
    const fertig = reis(250, zeiten.stufenwechsel);
    expect([fertig.name, fertig.scale.x]).toEqual(['reis-halb-geformt', 1]);
    // Die dritte Stufe genauso.
    expect(reis(490, 0.016).name).toBe('reis-halb-geformt');
    expect(reis(490, 1).name).toBe('reis-fast-fertig');
  });

  test.each([
    [500, 540],
    [400, 360],
    [-130, -180],
    [60, 0],
  ])('fertig bei %i Grad dreht der Ballen auf dem kürzesten Weg quer, nach %i', (von, nach) => {
    const { zeige, wo } = baue();
    zeige(STAENDE.formen(700, von), { sekunden: 1 });
    const danach = (seit: number) => wo(zeige(uebergang(STAENDE.auflegen(), seit), { sekunden: 1 }), 'reisballen');
    expect(danach(0).drehung).toBeCloseTo(von);
    expect(danach(U / 2).drehung).toBeCloseTo((von + nach) / 2);
    expect(danach(U * 0.999).drehung).toBeCloseTo(nach, 1);
    // Danach bleibt er so liegen, auch im nächsten Handgriff.
    expect(wo(zeige(STAENDE.auflegen()), 'reisballen').drehung).toBeCloseTo(nach);
    expect(wo(zeige(STAENDE.andruecken()), 'reisballen').drehung).toBeCloseTo(nach);
  });

  test('der Ballen gleitet nach oben, die Scheibe bleibt liegen', () => {
    const { zeige, wo } = baue();
    zeige(STAENDE.formen(700));
    const mitte = zeige(uebergang(STAENDE.auflegen(), U / 2));
    nah(wo(mitte, 'reisballen').ort, [0, 5]);
    nah(wo(mitte, 'lachsscheibe').ort, [0, -30]);
    nah(wo(zeige(STAENDE.auflegen()), 'reisballen').ort, [0, 10]);
  });

  test('geladen liegt der Ballen gleich quer', () => {
    const { zeige, wo } = baue();
    expect(wo(zeige(STAENDE.auflegen()), 'reisballen').drehung).toBe(0);
  });
});

describe('Ziehen und Loslassen', () => {
  test('beim Aufnehmen gleitet die Scheibe hinauf und folgt dann ohne Verzögerung', () => {
    const { zeige, wo } = baue();
    zeige(STAENDE.auflegen());
    nah(wo(zeige(STAENDE.auflegen(), { gezogen: [0, -20] }), 'lachsscheibe').ort, [0, -30]);
    const halb = wo(zeige(STAENDE.auflegen(), { gezogen: [0, -20], sekunden: zeiten.aufnehmen / 2 }), 'lachsscheibe');
    dazwischen(halb.ort, [0, -30], [0, -20]);
    const oben = wo(zeige(STAENDE.auflegen(), { gezogen: [0, -20], sekunden: zeiten.aufnehmen / 2 }), 'lachsscheibe');
    nah(oben.ort, [0, -20]);
    // Ohne jede Bildzeit schon am neuen Ort: Der Finger zieht sie direkt.
    for (const ort of [[13, -4], [-30, 20], [0, 10], [55, 50]] as Ort[]) {
      nah(wo(zeige(STAENDE.auflegen(), { gezogen: ort }), 'lachsscheibe').ort, ort);
    }
  });

  test('ihr Fuß schwebt 2 über dem Höchsten: dem Ballen bei N3, dem Teller bei N5', () => {
    const { zeige, wo } = baue();
    const scheibe = wo(zeige(STAENDE.auflegen(), { gezogen: [30, -20] }), 'lachsscheibe');
    expect(scheibe.fuss).toBeCloseTo(12);
    expect(kasten(scheibe.netz).max.y).toBeCloseTo(16);
    const nigiri = wo(zeige(STAENDE.anrichten(), { gezogen: [30, -20], sekunden: 1 }), 'reisballen');
    expect(nigiri.fuss).toBeCloseTo(5);
    expect(kasten(wo(zeige(STAENDE.anrichten(), { gezogen: [30, -20] }), 'lachsscheibe').netz).max.y).toBeCloseTo(19);
  });

  test.each([
    ['zu kurz gezogen oder abgebrochen', undefined, [0, -30]],
    ['zu weit weg losgelassen', [30, -5], [30, -5]],
  ] as [string, Ort | undefined, Ort][])('%s: in 0,2 Sekunden dorthin, wo sie laut Stand liegt', (_, liegt, ziel) => {
    const { zeige, wo } = baue();
    zeige(STAENDE.auflegen());
    zeige(STAENDE.auflegen(), { gezogen: [24, -2], sekunden: 1 });
    zeige(STAENDE.auflegen(), { gezogen: [24, -2], sekunden: 1 });
    const danach = (sekunden: number) => wo(zeige(STAENDE.auflegen(liegt), { sekunden }), 'lachsscheibe');
    nah(danach(0).ort, [24, -2]);
    dazwischen(danach(zeiten.absinken / 2).ort, [24, -2], ziel);
    nah(danach(zeiten.absinken / 2).ort, ziel);
    expect(danach(0).fuss).toBeCloseTo(0);
  });

  test('wer mitten im Aufnehmen loslässt, sieht sie von dort zurückgleiten', () => {
    const { zeige, wo } = baue();
    zeige(STAENDE.auflegen());
    zeige(STAENDE.auflegen(), { gezogen: [0, -10] });
    const halb = wo(zeige(STAENDE.auflegen(), { gezogen: [0, -10], sekunden: zeiten.aufnehmen / 2 }), 'lachsscheibe').ort;
    nah(wo(zeige(STAENDE.auflegen()), 'lachsscheibe').ort, halb);
    nah(wo(zeige(STAENDE.auflegen(), { sekunden: zeiten.absinken }), 'lachsscheibe').ort, [0, -30]);
  });
});

describe('Fisch aufgelegt (N3 → N4)', () => {
  function legeAuf(note: 'sauber' | 'ordentlich', versatz: Ort) {
    const platz = baue();
    const vorher = STAENDE.auflegen(undefined, 'sauber');
    platz.zeige(vorher);
    platz.zeige(vorher, { gezogen: [6, 8], sekunden: 1 });
    platz.zeige(vorher, { gezogen: [6, 8], sekunden: 1 });
    const nach = STAENDE.andruecken(versatz, undefined, 'sauber');
    const fertig = note === 'sauber' ? { ...nach, durchgang: { ...nach.durchgang!, handgriffe: [nach.durchgang!.handgriffe[0]!, { ...nach.durchgang!.handgriffe[1]!, note }] } } : nach;
    const danach = (seit: number) => platz.zeige(uebergang(fertig, seit), { sekunden: 0.016 });
    return { ...platz, danach, fertig };
  }

  /** Wie die Scheibe auf dem Ballen sitzt: ihr Abstand zu seinem Fuß in der Welt. */
  const aufDemBallen = (netze: Map<string, Mesh>) =>
    netze.get('lachsscheibe')!.getWorldPosition(new Vector3()).sub(netze.get('reisballen')!.getWorldPosition(new Vector3()));

  test.each([
    ['sauber', zeiten.einrasten, [0, 0]],
    ['ordentlich', zeiten.absinken, [2, 0]],
  ] as const)('%s: erst legt sich die Scheibe in %s s auf den Reis, dann gleiten beide in die Mitte', (note, dauer, versatz) => {
    const { danach, wo, nigiri, fertig, zeige } = legeAuf(note, [...versatz]);
    const beginn = danach(0);
    nah(wo(beginn, 'lachsscheibe').ort, [6, 8]);
    nah(wo(beginn, 'reisballen').ort, [0, 10]);

    const unterwegs = danach(dauer / 2);
    expect(wo(unterwegs, 'lachsscheibe').fuss).toBeLessThan(11.5);
    expect(wo(unterwegs, 'lachsscheibe').fuss).toBeGreaterThan(10.5);
    nah(wo(unterwegs, 'reisballen').ort, [0, 10]);

    // Aufgelegt sitzt sie auf dem Ballen, um den Versatz daneben, und der Ballen hat sich nicht bewegt.
    const liegt = danach(dauer);
    nah(wo(liegt, 'reisballen').ort, [0, 10]);
    expect(wo(liegt, 'lachsscheibe').fuss).toBeCloseTo(10);
    const sitz = aufDemBallen(liegt);
    // Die Netze wandern mit jedem Bild weiter, darum gleich ablesen.
    const aufgelegt = nigiri(liegt);
    expect(sitz.x).toBeCloseTo(versatz[0] * (338 / 348), 0);
    expect(Math.abs(sitz.z)).toBeLessThan(0.3);

    const gleitet = danach((dauer + U) / 2);
    dazwischen(nigiri(gleitet), aufgelegt, [0, 0]);
    expect(aufDemBallen(gleitet).distanceTo(sitz)).toBeLessThan(0.3);

    const da = zeige(fertig);
    nah(nigiri(da), [0, 0]);
    expect(aufDemBallen(da).distanceTo(sitz)).toBeLessThan(0.3);
    expect(wo(da, 'lachsscheibe').fuss).toBeCloseTo(10);
  });
});

describe('Andrücken (N4)', () => {
  const versetzt = (versatz: Ort, abstaende?: (number | null)[]) => STAENDE.andruecken(versatz, abstaende);
  const tipp: Ereignis[] = [{ art: 'teilschritt', nummer: 0 }];

  test('unter dem Tipp gibt der Fisch nach und federt zurück, der Reis nicht', () => {
    const { zeige } = baue();
    zeige(versetzt([4, 0]));
    zeige(versetzt([4, 0]), { ereignisse: [{ art: 'federt', nummer: 0 }] });
    const mitte = zeige(versetzt([4, 0]), { sekunden: zeiten.federn / 2 });
    expect(mitte.get('lachsscheibe')!.scale.y).toBeCloseTo(0.9);
    expect(mitte.get('lachsscheibe')!.scale.x).toBeCloseTo(1.05);
    expect(mitte.get('reisballen')!.scale.toArray()).toEqual([1, 1, 1]);
    const danach = zeige(versetzt([4, 0]), { sekunden: zeiten.federn });
    expect(danach.get('lachsscheibe')!.scale.toArray()).toEqual([1, 1, 1]);
  });

  test('der gestauchte Fisch verschiebt das Nigiri nicht: Hingelegt wird es ungestaucht', () => {
    const { zeige, szene } = baue();
    const lage = () => {
      const gruppe = szene.getObjectByName('nigiri')!;
      return [...gruppe.position.toArray(), ...gruppe.scale.toArray()];
    };
    zeige(versetzt([4, 0]));
    const ruhig = lage();
    zeige(versetzt([4, 0]), { ereignisse: [{ art: 'federt', nummer: 0 }] });
    zeige(versetzt([4, 0]), { sekunden: zeiten.federn / 2 });
    // Im nächsten Bild steht vom letzten noch die Stauchung am Netz.
    const netze = zeige(versetzt([4, 0]));
    expect(lage()).toEqual(ruhig);
    expect(netze.get('lachsscheibe')!.scale.y).toBeCloseTo(0.9);
  });

  test('mit dem gezählten Tipp rückt er sichtbar zur Mitte', () => {
    const { zeige, wo } = baue();
    const ort = (netze: Map<string, Mesh>) => wo(netze, 'lachsscheibe').ort;
    const vorher = ort(zeige(versetzt([4, 0])));
    const nachher = versetzt([3, 0], [2, null]);
    nah(ort(zeige(nachher, { ereignisse: tipp })), vorher, 0.2);
    const halb = ort(zeige(nachher, { sekunden: zeiten.federn / 2 }));
    expect(halb[0]).toBeLessThan(vorher[0] - 0.2);
    expect(halb[0]).toBeGreaterThan(vorher[0] - 0.8);
    expect(ort(zeige(nachher, { sekunden: zeiten.federn }))[0]).toBeCloseTo(vorher[0] - 0.97, 1);
  });

  test('auch der letzte Tipp federt, während das Nigiri schon weitergleitet', () => {
    const { zeige, wo, nigiri } = baue();
    zeige(versetzt([3, 0], [2, null]));
    const weiter = STAENDE.anrichten();
    zeige(uebergang(weiter, 0), { ereignisse: [{ art: 'teilschritt', nummer: 1 }] });
    const mitte = zeige(uebergang(weiter, zeiten.federn / 2), { sekunden: zeiten.federn / 2 });
    expect(mitte.get('lachsscheibe')!.scale.y).toBeCloseTo(0.9);
    dazwischen(nigiri(mitte), [0, 0], [0, -26]);
    expect(oberseite(mitte.get('teller')!, kameraFuer()).rechts).toBeLessThan(0);
    const da = zeige(weiter, { sekunden: 1 });
    nah(nigiri(da), [0, -26]);
    nah(wo(da, 'teller').ort, [0, 16]);
    expect(da.get('lachsscheibe')!.scale.y).toBe(1);
  });

  test('der Teller kommt von links herein', () => {
    const { zeige, kamera } = baue();
    zeige(versetzt([3, 0], [2, null]));
    expect(oberseite(zeige(uebergang(STAENDE.anrichten(), 0)).get('teller')!, kamera).rechts).toBeLessThan(-50);
  });
});

describe('Anrichten (N5 → Blüten)', () => {
  function richteAn() {
    const platz = baue();
    platz.zeige(STAENDE.anrichten());
    platz.zeige(STAENDE.anrichten(), { gezogen: [5, 18], sekunden: 1 });
    platz.zeige(STAENDE.anrichten(), { gezogen: [5, 18], sekunden: 1 });
    return platz;
  }

  test('das Nigiri sinkt ab, wo es losgelassen wurde, mit dem Versatz der Note auf dem Teller', () => {
    const { zeige, wo, nigiri } = richteAn();
    nah(nigiri(zeige(STAENDE.blueten())), [5, 18], 1);
    const halb = zeige(STAENDE.blueten(), { sekunden: zeiten.absinken / 2 });
    dazwischen(nigiri(halb), [5, 18], [0, 15]);
    expect(wo(halb, 'reisballen').fuss).toBeLessThan(5);
    expect(wo(halb, 'reisballen').fuss).toBeGreaterThan(2);
    const liegt = zeige(STAENDE.blueten(), { sekunden: zeiten.absinken / 2 });
    // Der Stand von Hand: anrichten ordentlich, 1 %B nach unten. Höhe auf dem Teller: 2 + 14.
    nah(nigiri(liegt), [0, 15], 1);
    expect(wo(liegt, 'reisballen').fuss).toBeCloseTo(2);
    nah(wo(liegt, 'teller').ort, [0, 16]);
  });

  test('dann schwingt der Teller einmal nach', () => {
    const { zeige } = richteAn();
    zeige(STAENDE.blueten());
    const teller = (sekunden: number) => zeige(STAENDE.blueten(), { sekunden }).get('teller')!.scale;
    expect(teller(zeiten.absinken * 0.9).toArray()).toEqual([1, 1, 1]);
    const schwingt = teller(zeiten.absinken * 0.1 + zeiten.federn / 2);
    expect(schwingt.y).toBeCloseTo(0.9);
    expect(schwingt.x).toBeCloseTo(1.05);
    expect(teller(zeiten.federn).toArray()).toEqual([1, 1, 1]);
  });

  test('Teller und Nigiri bleiben beim Übergang zum Ruheplatz stehen und verschwinden nicht', () => {
    const { zeige, wo, nigiri } = richteAn();
    zeige(STAENDE.blueten());
    for (const stand of [STAENDE.blueten(), STAENDE.zumRuheplatz()]) {
      const netze = zeige(stand, { sekunden: 1 });
      expect([...netze.keys()].sort()).toEqual(['lachsscheibe', 'reisballen', 'teller']);
      nah(wo(netze, 'teller').ort, [0, 16]);
    }
    const bereit = zeige(STAENDE.bereit(), { sekunden: 0.016 });
    nah(wo(bereit, 'teller').ort, [-14, -14]);
    nah(nigiri(bereit), [-14, -14], 1);
  });
});

describe('Nichts bleibt hängen', () => {
  /** Jede Lage, dazu Gezogenes und Übergänge, wie sie im Spiel und durch Sprünge aufeinanderfolgen können. */
  const BILDER: [string, Spielstand, Bild][] = [
    ['frei', STAENDE.frei(), {}],
    ['Anfang', uebergang(STAENDE.formen(), 0.1), {}],
    ['formen', STAENDE.formen(500, 130), {}],
    ['nach N2', uebergang(STAENDE.auflegen(), 0.2), {}],
    ['auflegen', STAENDE.auflegen([20, -20]), {}],
    ['zieht Fisch', STAENDE.auflegen(), { gezogen: [9, 9] }],
    ['nach N3', uebergang(STAENDE.andruecken([4, 0]), 0.05), {}],
    ['andrücken', STAENDE.andruecken([3, 0], [2, null]), { ereignisse: [{ art: 'teilschritt', nummer: 0 }] }],
    ['nach N4', uebergang(STAENDE.anrichten(), 0.3), {}],
    ['anrichten', STAENDE.anrichten(), {}],
    ['zieht Nigiri', STAENDE.anrichten(), { gezogen: [-9, 30] }],
    ['blueten', STAENDE.blueten(), {}],
    ['zumRuheplatz', STAENDE.zumRuheplatz(), {}],
    ['bereit', STAENDE.bereit(), {}],
    ['tellerHinaus', STAENDE.tellerHinaus(), {}],
  ];

  /** Alles, was in der Szene liegt, mit Ort und Maß. Die Drehung zählt nur bis auf eine halbe. */
  function alles(szene: Scene): string[] {
    const dinge: string[] = [];
    szene.updateMatrixWorld(true);
    szene.traverse((ding) => {
      const netz = ding as Mesh;
      // Die Hand läuft in Schleife, wo sie gerade ist, hängt nur an der Zeit.
      if (!netz.isMesh || netz.name === 'hilfe-hand') return;
      const werte = [...netz.getWorldPosition(new Vector3()).toArray(), ...netz.getWorldScale(new Vector3()).toArray()];
      dinge.push([netz.name, ...werte.map((wert) => wert.toFixed(1)), Math.abs(netz.rotation.y % Math.PI).toFixed(2)].join(' '));
    });
    return dinge.sort();
  }

  /** Nach einem Übergang hängt der Ort am Weg dorthin, dann zählt nur, was daliegt. */
  const namen = (dinge: string[]) => dinge.map((ding) => ding.split(' ')[0]);

  test('aus jedem Bild in jedes andere, auch mit einem Zeitschritt von 0 oder sehr groß: danach liegt genau das Richtige da', () => {
    const frisch = BILDER.map(([, stand, bild]) => {
      const platz = baue();
      platz.zeige(stand, { ...bild, ereignisse: [] });
      return alles(platz.szene);
    });
    const platz = baue();
    for (const zeit of [0, 1 / 60, 100]) {
      for (const [vonName, von, vonBild] of BILDER) {
        BILDER.forEach(([nachName, nach, nachBild], i) => {
          platz.zeige(von, { ...vonBild, sekunden: 100 });
          platz.zeige(nach, { ...nachBild, sekunden: zeit });
          platz.zeige(nach, { ...nachBild, ereignisse: [], sekunden: 100 });
          const ist = alles(platz.szene);
          const fall = `${vonName} → ${nachName} mit ${zeit} s`;
          if (nach.ablauf?.art === 'uebergang') expect(namen(ist), fall).toEqual(namen(frisch[i]!));
          else expect(ist, fall).toEqual(frisch[i]);
        });
      }
    }
  }, 60_000);

  test('ein ganzer Durchgang: Am Ende liegen genau Teller, Nigiri und die Ablage da', () => {
    const { zeige, szene } = baue();
    for (const [, stand, bild] of BILDER.slice(0, -1)) zeige(stand, { ...bild, sekunden: 0.016 });
    const namen = alles(szene).map((ding) => ding.split(' ')[0]);
    expect(namen).toEqual(['ablage', 'lachsscheibe', 'reisballen-sauber', 'teller']);
    expect(szene.getObjectByName('hinweise')!.children).toHaveLength(0);
    expect(szene.getObjectByName('rueckmeldung')!.children).toHaveLength(0);
    expect(szene.children.map((ding) => ding.name)).toEqual(['arbeitsplatz', 'ablage', 'hinweise', 'rueckmeldung', 'hilfe']);
  });
});
