/** B-024: die Hilfe-Hand (Design 2.2 und 2.7), gegen von Hand geschriebene Spielstände. */
import { Group, type Mesh, type MeshBasicMaterial, Scene, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { inhalte, ladeModell } from '../engine/index.ts';
import type { Ereignis, Ort, Spielstand } from '../schema/index.ts';
import { erzeugeArbeitsplatz } from './arbeitsplatz.ts';
import { aufstellung } from './aufstellung.ts';
import { handBei, vormachen } from './hilfe.ts';
import { aufDemBild, kameraFuer, STAENDE, uebergang } from './proben.probe.ts';
import { streckung } from './umrechnung.ts';

const { ablauf, vorDemChef, ablage, gesten, qualitaetsstufen } = inhalte.balancing;
const NACH = ablauf.hilfeNach;
const NIGIRI = { rezept: 'lachs-nigiri', qualitaet: 88 };
const bekannt = (stand: Spielstand): Spielstand => ({ ...stand, bekannteRezepte: ['lachs-nigiri'] });
const vor = (stand: Spielstand) => vormachen(stand, inhalte, aufstellung(stand, inhalte));
const HOCH = gesten.ablegenSchwebehoehe;

const nah = (ist: Ort, soll: Ort, toleranz = 0.1) => {
  expect(Math.abs(ist[0] - soll[0]), `x: ${ist} statt ${soll}`).toBeLessThan(toleranz);
  expect(Math.abs(ist[1] - soll[1]), `y: ${ist} statt ${soll}`).toBeLessThan(toleranz);
};

describe('was die Hand vormacht', () => {
  test('N2: um den Reis kreisen, auf der Ellipse des Rezepts', () => {
    expect(vor(STAENDE.formen())).toMatchObject({ sofort: true, geste: { art: 'kreisen', mitte: [0, 0], breite: 44, hoehe: 34 } });
  });

  test('N3: von der Scheibe so weit, dass das Schwebende am Ziel ist, auch wenn sie daneben liegt', () => {
    expect(vor(STAENDE.auflegen())!.geste).toEqual({ art: 'ziehen', von: [0, -30], nach: [0, 10 - HOCH] });
    expect(vor(STAENDE.auflegen([35, -5]))!.geste).toEqual({ art: 'ziehen', von: [35, -5], nach: [0, 10 - HOCH] });
  });

  test('N4: auf die offenen Markierungen tippen', () => {
    expect(vor(STAENDE.andruecken())!.geste).toEqual({ art: 'tippen', orte: [[-10, 0], [10, 0]] });
    expect(vor(STAENDE.andruecken([0, 0], [2, null]))!.geste).toEqual({ art: 'tippen', orte: [[10, 0]] });
  });

  test('N5: vom Nigiri auf den Teller', () => {
    expect(vor(STAENDE.anrichten())!.geste).toEqual({ art: 'ziehen', von: [0, -26], nach: [0, 16 - HOCH] });
  });

  test('sofort nur beim ersten Durchgang der Sorte', () => {
    for (const stand of [STAENDE.formen(), STAENDE.auflegen(), STAENDE.andruecken(), STAENDE.anrichten()]) {
      expect(vor(stand)!.sofort).toBe(true);
      expect(vor(bekannt(stand))!.sofort).toBe(false);
    }
  });

  test('vor dem allerersten Durchgang tippt sie an die Unterkante des Knopfs, danach nie mehr', () => {
    const [x, y] = vorDemChef.knoepfe[0]!.ort;
    expect(vor(STAENDE.frei())).toMatchObject({ sofort: true, stueck: null, geste: { art: 'tippen' } });
    expect(vor(STAENDE.frei())!.geste).toEqual({ art: 'tippen', orte: [[x, y - vorDemChef.knopf.hoehe / 2]] });
    expect(vor(bekannt(STAENDE.frei()))).toBeNull();
  });

  test('am Ruheplatz das Ablegen: vom Fertigen zur Ablage, sofort nur beim ersten Mal', () => {
    const geste = { art: 'ziehen', von: [-14, -14], nach: [ablage.ort[0], ablage.ort[1] - HOCH] };
    expect(vor(bekannt(STAENDE.bereit()))).toMatchObject({ sofort: true, geste });
    expect(vor({ ...STAENDE.bereit(), kenntAblage: true })).toMatchObject({ sofort: false, geste });
  });

  test('ist der Platz belegt, macht sie nichts vor', () => {
    expect(vor({ ...STAENDE.bereit(), ablage: [NIGIRI] })).toBeNull();
  });

  test('während etwas von selbst abläuft, macht sie nichts vor', () => {
    const laeuft = [uebergang(STAENDE.formen(), 0.1), STAENDE.blueten(), STAENDE.zumRuheplatz(), STAENDE.tellerHinaus()];
    for (const stand of laeuft) expect(vor(stand)).toBeNull();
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
  const buehne = { szene: new Scene(), kamera: kameraFuer() };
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
    ['ablageWippt', { ...STAENDE.bereit(), kenntAblage: false }, { art: 'ablageWippt', rezept: 'lachs-nigiri' }],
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

  test('am Knopf vor dem ersten Durchgang und am Brettchen, danach wieder nach 4 Sekunden', () => {
    const { zeige } = baue();
    expect(zeige(STAENDE.frei())).not.toBeNull();
    expect(zeige(STAENDE.bereit())).not.toBeNull();
    const erfahren = { ...STAENDE.bereit(), kenntAblage: true };
    const neu = baue().zeige;
    expect(neu(erfahren)).toBeNull();
    expect(neu(erfahren, NACH)).not.toBeNull();
    expect(neu({ ...erfahren, ablage: [NIGIRI] }, 100)).toBeNull();
  });

  test('mit Zeitschritten von 0 und sehr groß bleibt alles heil', () => {
    const { zeige } = baue();
    for (const stand of Object.values(STAENDE).map((erzeuge) => erzeuge())) {
      for (const sekunden of [0, 0, 1e6, 0]) expect(() => zeige(stand, sekunden)).not.toThrow();
    }
  });
});

describe('wo sie liegt', () => {
  test('die Fingerkuppe über ihrem Ort, 0,2 über der Arbeitshöhe, gestreckt und nicht gedreht', () => {
    const faelle: [Spielstand, number, Ort][] = [
      [STAENDE.formen(), 10, [0, -17]],
      [STAENDE.auflegen(), 14, [0, -30]],
      [STAENDE.andruecken(), 14, [-10, -5]],
      [STAENDE.anrichten(), 16, [0, -26]],
      // Auf dem Teller: 2 hoch, darauf das Nigiri mit 14.
      [STAENDE.bereit(), 16, [-14, -14]],
      [STAENDE.frei(), 0, [-14, -17]],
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
