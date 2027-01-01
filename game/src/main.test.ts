import { beforeEach, describe, expect, test, vi } from 'vitest';
import { inhalte, zuBildschirm } from './engine/index.ts';
import type { Anzeige, Ereignis, Gezogen, MeldeEingabe, Ort, Spielstand } from './schema/index.ts';

/**
 * Verbindet `main.ts` alles richtig? Regeln, Bildschleife und Fingerleser sind die echten, Ansicht und Oberfläche
 * schreiben nur auf, was sie bekommen.
 */
type Bild = { stand: Spielstand; finger: Ort | null; gezogen: Gezogen | null; ereignisse: readonly Ereignis[]; sekunden: number };

/** Was `main.ts` der Reihe nach von der Bühne verlangt: die Zeit des Auftritts oder „zeichne". */
const verlauf: (number | 'zeichne')[] = [];
/** Was Ansicht und Oberfläche je Bild bekommen haben. */
const gezeigt: { ansicht: Bild[]; ui: Bild[] } = { ansicht: [], ui: [] };
let knopf: MeldeEingabe;

const schreibeAuf = (wohin: Bild[]): Anzeige => ({
  // `ereignisse` bleibt dieselbe Liste: Wer sie danach noch verändert, fällt hier auf.
  aktualisiere: ({ stand, finger, gezogen }, ereignisse, sekunden) => void wohin.push({ stand, finger, gezogen, ereignisse, sekunden }),
});

vi.mock('./ansicht/index.ts', () => ({
  stelleSzeneAuf: () => ({
    setzeGroesse() {},
    zeigeAuftritt: (sekunden: number) => verlauf.push(sekunden),
    zeichne: () => verlauf.push('zeichne'),
  }),
  erzeugeArbeitsplatz: () => schreibeAuf(gezeigt.ansicht),
}));
vi.mock('./ui/index.ts', () => ({
  zeigeVersion() {},
  erzeugeOberflaeche: (_: HTMLElement, melde: MeldeEingabe) => {
    knopf = melde;
    return schreibeAuf(gezeigt.ui);
  },
}));

const SCHIRM = { breite: 390, hoehe: 844 };
const element = () =>
  Object.assign(new EventTarget(), {
    getBoundingClientRect: () => ({ left: 0, top: 0, width: SCHIRM.breite, height: SCHIRM.hoehe }),
    setPointerCapture() {},
  });
let bild: EventTarget;
let oberflaeche: EventTarget;
let fenster: EventTarget;

/** Ein Browser, der nur dann ein Bild zeichnet, wenn der Test es sagt. */
let naechstesBild: ((jetzt: number) => void) | undefined;
let uhr: number;
function zeichneBei(millisekunden: number) {
  uhr = millisekunden;
  const zeichne = naechstesBild!;
  naechstesBild = undefined;
  zeichne(millisekunden);
}
const zeichneNach = (millisekunden: number) => zeichneBei(uhr + millisekunden);

beforeEach(async () => {
  for (const liste of [verlauf, gezeigt.ansicht, gezeigt.ui]) liste.length = 0;
  naechstesBild = undefined;
  uhr = 1000;
  [bild, oberflaeche] = [element(), element()];
  fenster = Object.assign(new EventTarget(), { innerWidth: SCHIRM.breite, innerHeight: SCHIRM.hoehe, devicePixelRatio: 2 });
  const elemente: Record<string, EventTarget> = { '#bild': bild, '#oberflaeche': oberflaeche };
  vi.resetModules();
  vi.stubGlobal('document', Object.assign(new EventTarget(), { hidden: false, querySelector: (wer: string) => elemente[wer] }));
  vi.stubGlobal('window', fenster);
  vi.stubGlobal('performance', { now: () => 1000 });
  vi.stubGlobal('requestAnimationFrame', (zeichne: (jetzt: number) => void) => {
    naechstesBild = zeichne;
    return 1;
  });
  await import('./main.ts');
  return () => vi.unstubAllGlobals();
});

/** Die Zeiten des Auftritts. Belegt nebenbei, dass jedes Bild erst gestellt und dann gezeichnet wird. */
function zeiten(): number[] {
  return Array.from({ length: verlauf.length / 2 }, (_, nummer) => {
    expect(verlauf[2 * nummer + 1]).toBe('zeichne');
    return verlauf[2 * nummer] as number;
  });
}

describe('Auftritt der Gäste', () => {
  test('vor dem ersten Bild steht der Auftritt am Anfang, danach wächst seine Zeit mit jedem Bild', () => {
    // Vor der Bildschleife wird nicht gezeichnet, sonst blitzten sitzende Gäste auf.
    expect(verlauf).toEqual([]);
    for (const jetzt of [1000, 1016, 1050, 1100]) zeichneBei(jetzt);
    const erwartet = [0, 0.016, 0.05, 0.1];
    expect(zeiten()).toHaveLength(erwartet.length);
    zeiten().forEach((zeit, nummer) => expect(zeit).toBeCloseTo(erwartet[nummer]!, 9));
  });

  test('nach einer Minute in einer anderen App geht der Auftritt an derselben Stelle weiter', () => {
    for (const jetzt of [1000, 1050, 61_050, 61_100]) zeichneBei(jetzt);
    const [, vorher, zurueck, danach] = zeiten();
    expect(vorher).toBeCloseTo(0.05, 9);
    expect(zurueck! - vorher!).toBeCloseTo(0.1, 9);
    expect(danach! - zurueck!).toBeCloseTo(0.05, 9);
  });

  test('die Schleife ruht nicht, auch wenn längst alle sitzen', () => {
    for (let nummer = 0; nummer < 200; nummer++) zeichneBei(1000 + nummer * 100);
    expect(zeiten().at(-1)).toBeCloseTo(19.9, 6);
    expect(naechstesBild).toBeDefined();
  });
});

describe('Finger, Regeln und Anzeigen', () => {
  const rezept = inhalte.rezepte.find(({ id }) => id === inhalte.balancing.vorDemChef.knoepfe[0]!.rezept)!;
  const { ablauf, gesten } = inhalte.balancing;
  const handgriff = <G extends (typeof rezept.handgriffe)[number]['geste']>(geste: G) =>
    rezept.handgriffe.find((h): h is Extract<typeof h, { geste: G }> => h.geste === geste)!;

  function zeiger(art: string, ort: Ort, ziel = bild) {
    const [clientX, clientY] = zuBildschirm(ort, SCHIRM);
    const angaben = { pointerId: 1, isPrimary: true, pointerType: 'touch', button: 0, clientX, clientY };
    ziel.dispatchEvent(Object.assign(new Event(art), angaben));
  }
  function ziehe(...orte: Ort[]) {
    zeiger('pointerdown', orte[0]!);
    for (const ort of orte.slice(1)) zeiger('pointermove', ort);
    zeiger('pointerup', orte.at(-1)!);
  }
  const unterDemFinger = ([x, y]: Ort): Ort => [x, y - gesten.ablegenSchwebehoehe];
  const kreise = () => {
    const { mitte, breite, hoehe, runden } = handgriff('kreisen');
    const ort = (i: number): Ort => [
      mitte[0] + (breite / 2) * Math.cos((i * Math.PI) / 12),
      mitte[1] + (hoehe / 2) * Math.sin((i * Math.PI) / 12),
    ];
    ziehe(...Array.from({ length: 24 * runden + 2 }, (_, i) => ort(i)));
  };
  const warte = (sekunden: number) => {
    for (let i = 0; i <= Math.ceil(sekunden * 10); i++) zeichneNach(100);
  };
  const beginne = () => {
    knopf({ art: 'durchgangBeginnen', rezept: rezept.id });
    warte(ablauf.uebergang);
  };
  const letztes = () => gezeigt.ansicht.at(-1)!;
  const arten = (liste: readonly Ereignis[]) => liste.map(({ art }) => art);

  test('das Spiel beginnt frisch, mit einer ganzen Zahl als Zufallsstart', () => {
    zeichneNach(0);
    expect(letztes().stand).toMatchObject({ durchgang: null, vorDemChef: null, ablage: [], bekannteRezepte: [] });
    expect(letztes().stand.zufall).toSatisfy(Number.isSafeInteger);
  });

  test('ein Finger auf #bild kommt beim Spiel an, einer auf #oberflaeche nicht', () => {
    zeiger('pointerdown', [10, 20], oberflaeche);
    zeichneNach(16);
    expect(letztes().finger).toBeNull();
    zeiger('pointerdown', [10, 20]);
    zeiger('pointermove', [-30, 5]);
    zeichneNach(16);
    expect(letztes().finger!.map(Math.round)).toEqual([-30, 5]);
    expect(gezeigt.ui.at(-1)!.finger).toEqual(letztes().finger);
    zeiger('pointerup', [-30, 5]);
    zeichneNach(16);
    expect(letztes().finger).toBeNull();
  });

  test('der Knopf beginnt den Durchgang im selben Spiel, und die Zeit läuft mit jedem Bild', () => {
    zeichneNach(0);
    knopf({ art: 'durchgangBeginnen', rezept: rezept.id });
    zeichneNach(50);
    for (const { stand, ereignisse, sekunden } of [letztes(), gezeigt.ui.at(-1)!]) {
      expect(ereignisse).toEqual([{ art: 'durchgangBegonnen', rezept: rezept.id }]);
      expect(sekunden).toBeCloseTo(0.05, 9);
      expect(stand.durchgang?.rezept).toBe(rezept.id);
      // Erst vergeht die Zeit, dann wird gezeigt: Das Bild steht nicht eines zurück.
      expect(stand.ablauf).toEqual({ art: 'uebergang', seit: expect.closeTo(0.05, 9) });
    }
  });

  test('mehrere Eingaben zwischen zwei Bildern: jedes Ereignis kommt genau einmal, bei beiden Anzeigen', () => {
    beginne();
    kreise();
    warte(ablauf.uebergang);
    const { start, ziel } = handgriff('ablegen');
    ziehe(start, unterDemFinger(ziel));
    warte(ablauf.uebergang);

    const bilderVorher = gezeigt.ansicht.length;
    for (const ort of handgriff('tippen').markierungen) ziehe(ort);
    zeichneNach(16);
    expect(arten(letztes().ereignisse)).toEqual(['teilschritt', 'teilschritt', 'handgriffFertig']);
    zeichneNach(16);
    expect(letztes().ereignisse).toEqual([]);
    expect(gezeigt.ansicht).toHaveLength(bilderVorher + 2);

    const alle = ['durchgangBegonnen', 'handgriffFertig', 'handgriffFertig', 'teilschritt', 'teilschritt', 'handgriffFertig'];
    for (const bilder of [gezeigt.ansicht, gezeigt.ui]) expect(bilder.flatMap((b) => arten(b.ereignisse))).toEqual(alle);
  });

  test('App-Wechsel mitten im Ziehen: nichts hängt am Finger, keine Zeit ist übersprungen, der nächste Finger greift wieder', () => {
    beginne();
    kreise();
    warte(ablauf.uebergang);
    const { start } = handgriff('ablegen');
    zeiger('pointerdown', start);
    zeiger('pointermove', [start[0] + 30, start[1] + 30]);
    zeichneNach(16);
    expect(letztes().gezogen?.was).toBe('gegenstand');
    const { stand } = letztes();

    fenster.dispatchEvent(new Event('blur'));
    zeiger('pointerup', [start[0] + 30, start[1] + 30]);
    zeichneNach(60_000);
    expect(letztes()).toMatchObject({ finger: null, gezogen: null, ereignisse: [] });
    expect(letztes().stand.durchgang).toEqual({ ...stand.durchgang, seit: expect.closeTo(stand.durchgang!.seit + 0.1, 9) });

    zeiger('pointerdown', start);
    zeichneNach(16);
    expect(letztes().gezogen?.was).toBe('gegenstand');
  });

  test('App-Wechsel während eines Übergangs: Er läuft danach weiter, statt übersprungen zu sein', () => {
    zeichneNach(0);
    knopf({ art: 'durchgangBeginnen', rezept: rezept.id });
    zeichneNach(50);
    zeichneNach(60_000);
    expect(letztes().stand.ablauf).toEqual({ art: 'uebergang', seit: expect.closeTo(0.15, 9) });
  });
});
