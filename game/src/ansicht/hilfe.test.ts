/** B-024 und B-147: die Hilfe-Hand (Design 2.2, 2.7 und 2.9), gegen von Hand geschriebene Spielstände. */
import { Group, type Mesh, type MeshBasicMaterial, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Ort, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { aufstellung } from './aufstellung.ts';
import { handBei, vormachen } from './hilfe.ts';
import { ALLE_STAENDE, aufDemBild, GAST, gegeben, kameraFuer, MAKI_REIHE, mitGaesten, NIGIRI_WUNSCH, REIHE, STAENDE, uebergang, OHNE_GAESTE } from './proben.probe.ts';
import { streckung } from './umrechnung.ts';

const { ablauf, ablage, gaeste, gesten, muell, qualitaetsstufen, lager, zutatenreihe } = inhalte.balancing;
const NACH = ablauf.hilfeNach;
const NIGIRI = { rezept: 'lachs-nigiri', qualitaet: 88 };
const bekannt = (stand: Spielstand): Spielstand => ({ ...stand, bekannteRezepte: ['lachs-nigiri'] });
const vor = (stand: Spielstand) => vormachen(stand, inhalte, aufstellung(stand, inhalte));
const HOCH = gesten.ablegenSchwebehoehe;
const SCHUESSEL = zutatenreihe.plaetze.map((platz) => platz.ort);

const nah = (ist: Ort, soll: Ort, toleranz = 0.1) => {
  expect(Math.abs(ist[0] - soll[0]), `x: ${ist} statt ${soll}`).toBeLessThan(toleranz);
  expect(Math.abs(ist[1] - soll[1]), `y: ${ist} statt ${soll}`).toBeLessThan(toleranz);
};

describe('was die Hand vormacht', () => {
  test('N2: um den Reis kreisen, auf der Ellipse des Rezepts', () => {
    expect(vor(STAENDE.formen())).toMatchObject({ sofort: true, geste: { art: 'kreisen', mitte: [0, 0], breite: 44, hoehe: 34 } });
  });

  test('N3: von der Schüssel mit dem Lachs so weit, dass das Schwebende am Ziel ist', () => {
    const geste = { art: 'ziehen', von: SCHUESSEL[0], nach: [0, 10 - HOCH] };
    expect(vor(STAENDE.auflegen())).toMatchObject({ stueck: 'platz-0', geste });
  });

  test('N4: auf die offenen Markierungen tippen', () => {
    expect(vor(STAENDE.andruecken())!.geste).toEqual({ art: 'tippen', orte: [[-10, 10], [10, 10]] });
    expect(vor(STAENDE.andruecken([0, 0], [2, null]))!.geste).toEqual({ art: 'tippen', orte: [[10, 10]] });
  });

  test('sofort nur beim ersten Durchgang der Sorte', () => {
    for (const stand of [STAENDE.formen(), STAENDE.auflegen(), STAENDE.andruecken()]) {
      expect(vor(stand)!.sofort).toBe(true);
      expect(vor(bekannt(stand))!.sofort).toBe(false);
    }
  });

  test('ohne Reis in der Nähe tippt sie beim allerersten Start auf die Lagertür, sofort', () => {
    const geste = { art: 'tippen', orte: [lager.tuer.ort] };
    expect(vor(STAENDE.anfang())).toMatchObject({ sofort: true, stueck: 'tuer', geste });
    expect(vor({ ...STAENDE.anfang(), bekannteZutaten: ['reis'] })).toMatchObject({ sofort: false, geste });
    // Auch wenn nur noch eine Zutat fehlt.
    expect(vor(STAENDE.frei([{ zutat: 'reis', menge: 5 }, null, null]))).toMatchObject({ geste });
  });

  test('liegt alles da, zieht sie Reis vor den Chef, sofort nur vor dem ersten Nigiri', () => {
    const geste = { art: 'ziehen', von: SCHUESSEL[1], nach: [0, -HOCH] };
    expect(vor(STAENDE.frei())).toMatchObject({ sofort: true, stueck: 'platz-1', geste });
    expect(vor(bekannt(STAENDE.frei()))).toMatchObject({ sofort: false, geste });
  });

  test('im offenen Regal tippt sie auf die Zutat, die fehlt, zuerst Reis, dann Lachs, dann Nori', () => {
    const regal = (reihe: Spielstand['zutatenreihe']) => vor({ ...STAENDE.regal(), zutatenreihe: reihe });
    expect(regal([null, null, null])).toMatchObject({ stueck: 'regal', geste: { art: 'tippen', orte: [[13, 0]] } });
    expect(regal([{ zutat: 'reis', menge: 5 }, null, null])).toMatchObject({ geste: { art: 'tippen', orte: [[13, -25]] } });
    expect(regal(REIHE)).toMatchObject({ geste: { art: 'tippen', orte: [[13, 25]] } });
    expect(regal(MAKI_REIHE)).toBeNull();
  });

  test('beim Schneiden macht sie den Schnitt vor, sofort nur beim ersten Lachs', () => {
    const geste = { art: 'ziehen', von: [23, 20], nach: [23, -20] };
    expect(vor(STAENDE.geholt('lachs'))).toMatchObject({ sofort: true, stueck: 'geholtes', geste });
    expect(vor({ ...STAENDE.geholt('lachs', 3), bekannteZutaten: ['lachs'] })).toMatchObject({ sofort: false, geste });
  });

  test('ein angefangener Schnitt geht am erreichten Ende weiter', () => {
    const angefangen = (von: number, bis: number) => {
      const geste = vor(STAENDE.geholt('lachs', 1, { von, bis, abstandssumme: 0 }))!.geste;
      return geste.art === 'ziehen' ? [geste.von, geste.nach].map((ort) => ort.map(Math.round)) : [];
    };
    // Die Messstrecke geht von 15 bis -15, die sichtbare Linie von 20 bis -20.
    expect(angefangen(0, 0.5)).toEqual([
      [23, 0],
      [23, -20],
    ]);
    expect(angefangen(0.5, 1)).toEqual([
      [23, 0],
      [23, 20],
    ]);
  });

  test('ist geschnitten oder Reis geholt, zieht sie in die unterste passende Schüssel', () => {
    const nach = [SCHUESSEL[2]![0], SCHUESSEL[2]![1] - HOCH];
    expect(vor(STAENDE.geholt('lachs', 7))!.geste).toEqual({ art: 'ziehen', von: [11, 0], nach });
    expect(vor(STAENDE.geholt('reis'))!.geste).toEqual({ art: 'ziehen', von: [0, 0], nach });
    // Liegt schon Lachs da, nur zu ihm.
    expect(vor(STAENDE.geholt('lachs', 7, null, null, REIHE))!.geste).toMatchObject({ nach: [SCHUESSEL[0]![0], SCHUESSEL[0]![1] - HOCH] });
  });

  test('liegt Fertiges vor dem Chef, das Ablegen: von ihm zur Ablage, sofort nur beim ersten Mal', () => {
    const geste = { art: 'ziehen', von: [0, 10], nach: [ablage.ort[0], ablage.ort[1] - HOCH] };
    expect(vor(bekannt(STAENDE.bereit()))).toMatchObject({ sofort: true, geste });
    expect(vor({ ...STAENDE.bereit(), kenntAblage: true })).toMatchObject({ sofort: false, geste });
  });

  test('ist der Platz belegt und fehlt es niemandem, zeigt sie den Müll, nie sofort, und der Finger selbst fährt hin', () => {
    const geste = { art: 'ziehen', von: [0, 10], nach: muell.ort };
    expect(vor({ ...STAENDE.bereit(), ablage: [NIGIRI] })).toMatchObject({ anlass: 'muell', sofort: false, geste });
    // Fehlt es noch jemandem, der nur gerade nicht kann, wartet es auf ihn.
    const wartet = mitGaesten([GAST.kommt(), GAST.sitzt({ teller: 'frisch', bestellung: [NIGIRI_WUNSCH()] })], {
      vorDemChef: STAENDE.bereit().vorDemChef,
      ablage: [NIGIRI],
    });
    const blockiert = { ...wartet, plaetze: [GAST.sitzt({ stuecke: [gegeben('lachs-maki')] }), GAST.leer] } as Spielstand;
    expect(vor(blockiert)?.anlass).not.toBe('muell');
  });

  test('während etwas von selbst abläuft, macht sie nichts vor', () => {
    const laeuft = ['regalAuf', 'regalZu', 'regalZu mit Lachs', 'nachruecken', 'faechern', 'eingeraeumt'];
    const staende = ALLE_STAENDE.filter(([name]) => laeuft.includes(name));
    expect(staende).toHaveLength(6);
    for (const [name, stand] of [...staende, ['uebergang', uebergang(STAENDE.formen(), 0.1)] as const]) {
      expect(vor(stand), name).toBeNull();
    }
  });
});

describe('was bei den Gästen ansteht, in dieser Reihenfolge', () => {
  const [links, rechts] = gaeste.hocker.map(({ teller }) => teller);
  const unter = ([x, y]: Ort): Ort => [x, y - HOCH];
  const FERTIGES = STAENDE.bereit().vorDemChef;

  test('erst abkassieren, dann Teller hinstellen, dann servieren, dann abräumen', () => {
    const ohneTeller = GAST.sitzt({ teller: null });
    const mitTeller = GAST.sitzt({ gast: 'gast-frosch' });
    const zahlt = vor(mitGaesten([ohneTeller, GAST.zahlt('gast-frosch')], { vorDemChef: FERTIGES }))!;
    expect(zahlt).toMatchObject({ anlass: 'abkassieren 1', sofort: true, geste: { art: 'tippen' } });

    const hinstellen = vor(mitGaesten([ohneTeller, mitTeller], { vorDemChef: FERTIGES }))!;
    expect(hinstellen).toMatchObject({ anlass: 'hinstellen 0', sofort: true, stueck: 'tellerstapel' });
    expect(hinstellen.geste).toEqual({ art: 'ziehen', von: gaeste.stapel.ort, nach: unter(links!) });

    const servieren = vor(mitGaesten([GAST.benutzt, mitTeller], { vorDemChef: FERTIGES }))!;
    expect(servieren).toMatchObject({ anlass: 'servieren 1 fertiges', sofort: true, stueck: 'fertiges' });
    expect(servieren.geste).toEqual({ art: 'ziehen', von: [0, 10], nach: unter(rechts!) });

    const abraeumen = vor(mitGaesten([GAST.benutzt, GAST.leer]))!;
    expect(abraeumen).toMatchObject({ anlass: 'abraeumen 0', sofort: true, stueck: 'teller-0' });
    expect(abraeumen.geste).toEqual({ art: 'ziehen', von: links, nach: unter(gaeste.stapel.ort) });
  });

  test('von der Ablage schiebt sie das Stück, wo es dort liegt', () => {
    const stand = mitGaesten([GAST.sitzt(), GAST.leer], { ablage: [NIGIRI] });
    const hand = vor(stand)!;
    expect(hand.anlass).toBe('servieren 0 ablage');
    expect(hand.geste).toEqual({ art: 'ziehen', von: ablage.plaetze[0]!.stuecke[0], nach: unter(links!) });
  });

  test('was schon einmal getan wurde, zeigt sie nicht mehr sofort', () => {
    expect(vor(mitGaesten([GAST.sitzt({ teller: null }), GAST.leer], { kenntHinstellen: true }))!.sofort).toBe(false);
    expect(vor(mitGaesten([GAST.benutzt, GAST.leer], { kenntAbraeumen: true }))!.sofort).toBe(false);
  });
});

describe('ihre Schleife', () => {
  test('Kreisen: immer auf der Ellipse, vorn beginnend, und herum', () => {
    const geste = { art: 'kreisen', mitte: [0, 0], breite: 44, hoehe: 34 } as const;
    nah(handBei({ ...geste, mitte: [0, 0] }, 0).ort, [0, -17]);
    const orte = Array.from({ length: 200 }, (_, n) => handBei({ ...geste, mitte: [0, 0] }, n / 100).ort);
    for (const [x, y] of orte) expect((x / 22) ** 2 + (y / 17) ** 2).toBeCloseTo(1);
    expect([Math.min(...orte.map((o) => o[0])), Math.max(...orte.map((o) => o[0]))].map(Math.round)).toEqual([-22, 22]);
  });

  test('Ziehen: vom Start zum Ziel, dort verblasst sie, dann von vorn', () => {
    const geste = { art: 'ziehen', von: [0, -30] as Ort, nach: [0, 0] as Ort } as const;
    const bilder = Array.from({ length: 370 }, (_, n) => handBei(geste, n / 100));
    nah(bilder[0]!.ort, [0, -30]);
    nah(bilder[30]!.ort, [0, -30]);
    expect(bilder[30]!.deckung).toBe(1);
    const ys = bilder.slice(0, 184).map((bild) => bild.ort[1]);
    ys.forEach((y, i) => expect(y).toBeGreaterThanOrEqual(ys[i - 1] ?? -30));
    nah(bilder[150]!.ort, [0, 0]);
    expect(bilder[150]!.deckung).toBeLessThan(0.8);
    expect(bilder[170]!.deckung).toBe(0);
    nah(bilder[200]!.ort, [0, -30]);
    for (const { deckung } of bilder) expect(deckung >= 0 && deckung <= 1).toBe(true);
  });

  test('Tippen: sie berührt jede offene Stelle nacheinander', () => {
    const geste = { art: 'tippen', orte: [[-10, 0], [10, 0]] as Ort[] } as const;
    nah(handBei({ ...geste, orte: [...geste.orte] }, 0.45).ort, [-10, 0]);
    nah(handBei({ ...geste, orte: [...geste.orte] }, 1.45).ort, [10, 0]);
    nah(handBei({ ...geste, orte: [...geste.orte] }, 2.45).ort, [-10, 0]);
    expect(handBei({ ...geste, orte: [...geste.orte] }, 0).ort[1]).toBeLessThan(-3);
  });
});

function baue() {
  const buehne = { szene: new Scene(), kamera: kameraFuer(), ...OHNE_GAESTE };
  const arbeitsplatz = erzeugeArbeitsplatz(buehne, ladeModell);
  /** Ein Bild. Gibt die Hand zurück, wenn sie in der Szene liegt. */
  const zeige = (stand: Spielstand, sekunden = 0, finger: Ort | null = null, ereignisse: Ereignis[] = []) => {
    arbeitsplatz.aktualisiere({ stand, finger, gezogen: null }, ereignisse, sekunden);
    buehne.szene.updateMatrixWorld(true);
    const [gruppe] = buehne.szene.getObjectByName('hilfe')!.children as Group[];
    if (!gruppe) return null;
    const hand = gruppe.children[0] as Mesh<Mesh['geometry'], MeshBasicMaterial>;
    const kuppe = hand.getWorldPosition(new Vector3());
    return { gruppe, hand, ort: aufDemBild(kuppe, buehne.kamera), hoehe: kuppe.y, deckung: hand.material.opacity };
  };
  return { ...buehne, zeige };
}

describe('wann sie zu sehen ist', () => {
  test('beim ersten Mal sofort, ein Finger nimmt sie weg, danach erst nach 4 Sekunden ohne Finger', () => {
    const { zeige } = baue();
    const stand = STAENDE.formen();
    expect(zeige(stand)).not.toBeNull();
    expect(zeige(stand, 1, [0, -20])).toBeNull();
    expect(zeige(stand)).toBeNull();
    expect(zeige(stand, NACH - 0.1)).toBeNull();
    expect(zeige(stand, 0.1)).not.toBeNull();
    // Jeder Finger setzt die Zeit zurück.
    expect(zeige(stand, 0, [1, 1])).toBeNull();
    expect(zeige(stand, NACH - 0.1)).toBeNull();
  });

  // Aufsetzen und Absetzen vor demselben Bild: Vom Finger bleibt nur, was er ausgelöst hat.
  test.each([
    ['teilschritt', STAENDE.andruecken([0, 0], [2, null]), { art: 'teilschritt', nummer: 0 }],
    ['federt', STAENDE.andruecken([0, 0], [2, null]), { art: 'federt', nummer: 0 }],
    ['ablageWippt', { ...STAENDE.bereit(), kenntAblage: false }, { art: 'ablageWippt', sushi: 'nigiri' }],
    ['platzWippt', STAENDE.auflegen(), { art: 'platzWippt', platz: 1 }],
    ['tuerWippt', STAENDE.anfang(), { art: 'tuerWippt' }],
    ['fertigesWippt', STAENDE.bereit(), { art: 'fertigesWippt' }],
    ['tellerFehlt', STAENDE.bereit(), { art: 'tellerFehlt', platz: 0 }],
    ['weggeworfen', STAENDE.formen(), { art: 'weggeworfen', was: 'vorrat' }],
  ] as [string, Spielstand, Ereignis][])('ein Tipp zwischen zwei Bildern nimmt sie auch weg: %s', (_, stand, ereignis) => {
    const { zeige } = baue();
    expect(zeige(stand)).not.toBeNull();
    expect(zeige(stand, 0.02, null, [ereignis])).toBeNull();
    expect(zeige(stand, NACH - 0.1)).toBeNull();
    expect(zeige(stand, 0.1)).not.toBeNull();
    // Auch nach den 4 Sekunden setzt er die Zeit zurück.
    expect(zeige(stand, 0.02, null, [ereignis])).toBeNull();
    expect(zeige(stand, NACH - 0.1)).toBeNull();
  });

  test('mit bekanntem Rezept erst nach 4 Sekunden, und je Handgriff von vorn', () => {
    const { zeige } = baue();
    expect(zeige(bekannt(STAENDE.formen()))).toBeNull();
    for (let i = 0; i < 39; i++) expect(zeige(bekannt(STAENDE.formen()), NACH / 40), `${i}`).toBeNull();
    expect(zeige(bekannt(STAENDE.formen()), NACH / 40)).not.toBeNull();
    expect(zeige(bekannt(STAENDE.auflegen()), 1)).toBeNull();
  });

  test('ein Finger, der vom vorigen Handgriff noch aufliegt, verbraucht das Sofort nicht', () => {
    const { zeige } = baue();
    zeige(STAENDE.formen(), 0, [0, 0]);
    expect(zeige(STAENDE.auflegen(), 0.1, [0, 0])).toBeNull();
    // Auch über mehrere Bilder ist es noch derselbe Finger.
    expect(zeige(STAENDE.auflegen(), 0.1, [0, 0])).toBeNull();
    expect(zeige(STAENDE.auflegen(), 0.1)).not.toBeNull();
  });

  // Seit Entscheidung 0016 liegt kein Ablauf dazwischen: Was den alten Anlass erledigt, kommt im selben Bild wie der neue.
  test.each([
    ['teilschritt', STAENDE.andruecken([0, 0], [2, null]), STAENDE.bereit(), { art: 'teilschritt', nummer: 1 }],
    [
      'tellerHingestellt',
      mitGaesten([GAST.sitzt({ teller: null }), GAST.leer]),
      mitGaesten([GAST.sitzt({ teller: 'frisch' }), GAST.leer], { vorDemChef: STAENDE.bereit().vorDemChef }),
      { art: 'tellerHingestellt', platz: 0 },
    ],
  ] as [string, Spielstand, Spielstand, Ereignis][])('wechselt der Anlass mit %s im selben Bild, ist sie sofort da', (_, alt, neu, ereignis) => {
    expect(vor(neu)!.sofort).toBe(true);
    const { zeige } = baue();
    zeige(alt, 0, [0, 0]);
    expect(zeige(neu, 0.02, null, [ereignis])).not.toBeNull();
    // Ein Finger beim neuen Anlass nimmt sie weiterhin weg.
    expect(zeige(neu, 0.02, [0, 0])).toBeNull();
    expect(zeige(neu, NACH - 0.1)).toBeNull();
  });

  test('an der Tür vor dem ersten Holen und am Teller, danach wieder nach 4 Sekunden', () => {
    const { zeige } = baue();
    expect(zeige(STAENDE.anfang())).not.toBeNull();
    expect(zeige(STAENDE.bereit())).not.toBeNull();
    const erfahren = { ...STAENDE.bereit(), kenntAblage: true };
    const neu = baue().zeige;
    expect(neu(erfahren)).toBeNull();
    expect(neu(erfahren, NACH)).not.toBeNull();
    expect(neu({ ...erfahren, ablage: [NIGIRI] }, 100)).toBeNull();
  });

  test('mit Zeitschritten von 0 und sehr groß bleibt alles heil', () => {
    const { zeige } = baue();
    for (const [, stand] of ALLE_STAENDE) {
      for (const sekunden of [0, 0, 1e6, 0]) expect(() => zeige(stand, sekunden)).not.toThrow();
    }
  });
});

describe('wo sie liegt', () => {
  test('die Fingerkuppe über ihrem Ort, 0,2 über der Arbeitshöhe, gestreckt und nicht gedreht', () => {
    const faelle: [Spielstand, number, Ort][] = [
      [STAENDE.formen(), 10, [0, -17]],
      // In der Schüssel: der Lachs ab 1 hoch, in der dritten Füllstufe 6 hoch.
      [STAENDE.auflegen(), 7, SCHUESSEL[0]!],
      [STAENDE.andruecken(), 14, [-10, 5]],
      // Fertig liegt das Nigiri mit 14 auf dem Lack.
      [STAENDE.bereit(), 14, [0, 10]],
      // Tippen beginnt 5 %B vor dem Ziel, hier auf der Lagertür.
      [STAENDE.anfang(), 3, [lager.tuer.ort[0], lager.tuer.ort[1] - 5]],
    ];
    for (const [stand, hoehe, ort] of faelle) {
      const { zeige, kamera } = baue();
      const hand = zeige(stand)!;
      expect(hand.hoehe).toBeCloseTo(hoehe + 0.2, 5);
      nah(hand.ort, ort);
      expect(hand.gruppe.scale.toArray()).toEqual(streckung(kamera, hand.hoehe));
      expect([hand.hand.rotation.y, hand.gruppe.rotation.y]).toEqual([0, 0]);
      expect([hand.gruppe.renderOrder, hand.gruppe.parent!.renderOrder]).toEqual([0, 0]);
    }
  });

  test('sie fährt und blendet ein, und nie liegt sie bei den Werkstücken', () => {
    const { zeige, szene } = baue();
    const erst = zeige(STAENDE.auflegen())!;
    expect(erst.deckung).toBe(0);
    expect(zeige(STAENDE.auflegen(), 0.1)!.deckung).toBeCloseTo(0.5);
    const spaeter = zeige(STAENDE.auflegen(), 0.7)!;
    expect(spaeter.deckung).toBe(1);
    expect(spaeter.ort[1]).toBeGreaterThan(-25);
    expect(spaeter.hand).toBe(erst.hand);
    szene.getObjectByName('arbeitsplatz')!.traverse((ding) => expect(ding.name).not.toBe('hilfe-hand'));
  });

  test('die beste Stufe ist die letzte, auf die sich das Leuchten verlässt', () => {
    expect(qualitaetsstufen.at(-1)!.id).toBe('prachtstueck');
  });
});
