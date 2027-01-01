import { beforeEach, describe, expect, test, vi } from 'vitest';
import { inhalte, zuBildschirm } from './engine/index.ts';
import type { Anzeige, Ereignis, Gezogen, Ort, Platz, Spielstand } from './schema/index.ts';

/**
 * Verbindet `main.ts` alles richtig? Regeln, Bildschleife und Fingerleser sind die echten, Ansicht und Oberfläche
 * schreiben nur auf, was sie bekommen.
 */
type Bild = { stand: Spielstand; finger: Ort | null; gezogen: Gezogen | null; ereignisse: readonly Ereignis[]; sekunden: number };

/** In welcher Reihenfolge `main.ts` zeigen und zeichnen lässt. */
const verlauf: (keyof typeof gezeigt | 'zeichne')[] = [];
/** Was Ansicht und Oberfläche je Bild bekommen haben. */
const gezeigt: { ansicht: Bild[]; ui: Bild[] } = { ansicht: [], ui: [] };

const schreibeAuf = (wer: keyof typeof gezeigt): Anzeige => ({
  aktualisiere({ stand, finger, gezogen }, ereignisse, sekunden) {
    verlauf.push(wer);
    // `ereignisse` bleibt dieselbe Liste: Wer sie danach noch verändert, fällt hier auf.
    gezeigt[wer].push({ stand, finger, gezogen, ereignisse, sekunden });
  },
});

vi.mock('./ansicht/index.ts', () => ({
  stelleSzeneAuf: () => ({
    setzeGroesse() {},
    zeichne: () => verlauf.push('zeichne'),
  }),
  erzeugeArbeitsplatz: () => schreibeAuf('ansicht'),
}));
vi.mock('./ui/index.ts', () => ({
  zeigeVersion() {},
  erzeugeOberflaeche: () => schreibeAuf('ui'),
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

describe('Bildschleife', () => {
  test('jedes Bild wird erst gestellt, dann gezeichnet, und vorher keines', () => {
    // Vor dem ersten `aktualisiere` sitzen Gäste auf allen Hockern. Gezeichnet blitzten sie auf.
    expect(verlauf).toEqual([]);
    for (const jetzt of [1000, 1016]) zeichneBei(jetzt);
    expect(verlauf).toEqual(['ansicht', 'ui', 'zeichne', 'ansicht', 'ui', 'zeichne']);
  });

  test('beide Anzeigen bekommen die Zeit seit dem letzten Bild, nach einer Minute in einer anderen App höchstens 0,1 Sekunden', () => {
    for (const jetzt of [1000, 1016, 1050, 61_050, 61_100]) zeichneBei(jetzt);
    for (const bilder of [gezeigt.ansicht, gezeigt.ui]) {
      expect(bilder.map(({ sekunden }) => sekunden)).toEqual([0, 0.016, 0.034, 0.1, 0.05].map((zeit) => expect.closeTo(zeit, 9)));
    }
  });
});

describe('Finger, Regeln und Anzeigen', () => {
  const { ablauf, gesten, lager, zutatenreihe } = inhalte.balancing;
  /** Reis kommt fertig aus dem Lager, und einmal Holen füllt die Schüssel. */
  const reis = inhalte.zutaten.zutaten.find(({ id }) => id === 'reis')!;
  const lachs = inhalte.zutaten.zutaten.find(({ id }) => id === 'lachs')!;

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
  const warte = (sekunden: number) => {
    for (let i = 0; i <= Math.ceil(sekunden * 10); i++) zeichneNach(100);
  };
  const oeffneRegal = () => {
    ziehe(lager.tuer.ort);
    warte(ablauf.regalAuf);
  };
  const holeReis = () => {
    oeffneRegal();
    ziehe(reis.regal.ort);
    warte(ablauf.regalZu);
  };
  const letztes = () => gezeigt.ansicht.at(-1)!;
  /** Ohne das Kommen der Gäste: Es geschieht nebenher, und wann, steht in den Daten. */
  const arten = (liste: readonly Ereignis[]) => liste.map(({ art }) => art).filter((art) => art !== 'gastKommt' && art !== 'bestellt');

  test('das Spiel beginnt frisch, mit einer ganzen Zahl als Zufallsstart', () => {
    zeichneNach(0);
    expect(letztes().stand).toMatchObject({ geholt: null, durchgang: null, vorDemChef: null, ablage: [], bekannteZutaten: [] });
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

  test('über der Arbeitsfläche kommt ein Finger nur an, wenn er dort gerade etwas ergreift', () => {
    zeichneNach(0);
    const aufGast: Ort = [inhalte.balancing.gaeste.hocker[0]!.teller[0], 70];
    const setzeHin = (platz: Platz) => void (letztes().stand.plaetze[0] = platz);
    const fingerNachAufsetzen = () => {
      zeiger('pointerdown', aufGast);
      zeichneNach(0);
      const { finger } = letztes();
      zeiger('pointercancel', aufGast);
      return finger?.map(Math.round) ?? null;
    };
    const bestellung = [{ rezept: 'lachs-nigiri', stuecke: 2 }];
    setzeHin({ zustand: 'sitzt', gast: 'gast-katze', teller: 'frisch', bestellung, stuecke: [], isst: null, pause: null });
    expect(fingerNachAufsetzen()).toBeNull();
    setzeHin({ zustand: 'zahlt', gast: 'gast-katze', teller: 'frisch', preis: 80, trinkgeld: 8 });
    expect(fingerNachAufsetzen()).toEqual(aufGast);
  });

  test('ein Tipp wirkt im selben Spiel, und die Zeit läuft mit jedem Bild', () => {
    zeichneNach(0);
    ziehe(lager.tuer.ort);
    zeichneNach(50);
    for (const { stand, ereignisse, sekunden } of [letztes(), gezeigt.ui.at(-1)!]) {
      expect(ereignisse).toEqual([{ art: 'regalGeoeffnet' }]);
      expect(sekunden).toBeCloseTo(0.05, 9);
      // Erst vergeht die Zeit, dann wird gezeigt: Das Bild steht nicht eines zurück.
      expect(stand).toMatchObject({ regalOffen: true, ablauf: { art: 'regalAuf', seit: expect.closeTo(0.05, 9) } });
    }
  });

  test('mehrere Eingaben zwischen zwei Bildern: jedes Ereignis kommt genau einmal, bei beiden Anzeigen', () => {
    holeReis();
    ziehe(reis.unterlage.ort, unterDemFinger(zutatenreihe.plaetze[0]!.ort));
    warte(ablauf.eingeraeumt);
    oeffneRegal();

    const bilderVorher = gezeigt.ansicht.length;
    // Die Schüssel ist voll: Zweimal wippt sie, das Regal bleibt offen.
    for (const ort of [reis.regal.ort, reis.regal.ort, lachs.regal.ort]) ziehe(ort);
    zeichneNach(16);
    expect(arten(letztes().ereignisse)).toEqual(['platzWippt', 'platzWippt', 'geholt']);
    zeichneNach(16);
    expect(letztes().ereignisse).toEqual([]);
    expect(gezeigt.ansicht).toHaveLength(bilderVorher + 2);

    const alle = ['regalGeoeffnet', 'geholt', 'eingeraeumt', 'regalGeoeffnet', 'platzWippt', 'platzWippt', 'geholt'];
    for (const bilder of [gezeigt.ansicht, gezeigt.ui]) expect(bilder.flatMap((b) => arten(b.ereignisse))).toEqual(alle);
  });

  test('App-Wechsel mitten im Ziehen: nichts hängt am Finger, der Stand ist derselbe, der nächste Finger greift wieder', () => {
    holeReis();
    const start = reis.unterlage.ort;
    const daneben: Ort = [start[0] + 30, start[1] + 30];
    zeiger('pointerdown', start);
    zeiger('pointermove', daneben);
    zeichneNach(16);
    expect(letztes().gezogen?.was).toBe('geholtes');
    /** Die Uhren der Gäste laufen weiter, wie bei jedem Bild. */
    const ohneGaeste = ({ plaetze, eingangFreiIn, ...uebriges }: Spielstand) => uebriges;
    const vorher = ohneGaeste(letztes().stand);

    fenster.dispatchEvent(new Event('blur'));
    zeiger('pointerup', daneben);
    zeichneNach(60_000);
    expect(letztes()).toMatchObject({ finger: null, gezogen: null, ereignisse: [] });
    expect(ohneGaeste(letztes().stand)).toEqual(vorher);

    zeiger('pointerdown', start);
    zeichneNach(16);
    expect(letztes().gezogen?.was).toBe('geholtes');
  });

  test('App-Wechsel, während das Regal aufgeht: Es geht danach weiter auf, statt schon offen zu sein', () => {
    zeichneNach(0);
    ziehe(lager.tuer.ort);
    zeichneNach(50);
    zeichneNach(60_000);
    expect(letztes().stand.ablauf).toEqual({ art: 'regalAuf', seit: expect.closeTo(0.15, 9) });
  });
});
