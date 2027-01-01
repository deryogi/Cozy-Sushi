import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { ARBEITSFLAECHE, inArbeitsflaeche, type Ort } from '../schema/index.ts';
import { type Fingereingabe, leseFinger } from './eingabe.ts';

/**
 * Prüft Reihenfolge, Finger, Abbrüche und Umrechnung mit nachgestellten Ereignissen.
 * Was Chrome aus echten Berührungen macht, prüft `eingabe-chrome.test.ts`.
 */
class Flaeche extends EventTarget {
  rahmen = { left: 0, top: 0, width: 400, height: 800 };
  gehalten: number[] = [];
  getBoundingClientRect() {
    return { ...this.rahmen };
  }
  setPointerCapture(zeiger: number) {
    this.gehalten.push(zeiger);
  }
}

let flaeche: Flaeche;
let fenster: EventTarget;
let dokument: EventTarget & { hidden: boolean };
let gemeldet: Fingereingabe[];
let meldeAb: () => void;

beforeEach(() => {
  flaeche = new Flaeche();
  fenster = new EventTarget();
  dokument = Object.assign(new EventTarget(), { hidden: false });
  vi.stubGlobal('window', fenster);
  vi.stubGlobal('document', dokument);
  gemeldet = [];
  meldeAb = leseFinger(flaeche as unknown as HTMLElement, (eingabe) => gemeldet.push(eingabe));
});
afterEach(() => vi.unstubAllGlobals());

type Angaben = Partial<Pick<PointerEvent, 'pointerId' | 'pointerType' | 'isPrimary' | 'button' | 'getCoalescedEvents'>>;
const ERSTER: Angaben = { pointerId: 1, isPrimary: true };
const ZWEITER: Angaben = { pointerId: 2, isPrimary: false };

function punkt(px: number, py: number): PointerEvent {
  return { clientX: px, clientY: py } as PointerEvent;
}

function zeiger(art: string, px: number, py: number, angaben = ERSTER): Event {
  const ereignis = new Event(art, { cancelable: true });
  Object.assign(ereignis, { pointerType: 'touch', button: 0, clientX: px, clientY: py }, angaben);
  flaeche.dispatchEvent(ereignis);
  return ereignis;
}

const arten = () => gemeldet.map(({ art }) => art);
const orte = () => gemeldet.flatMap((eingabe) => ('ort' in eingabe ? [eingabe.ort.map((wert) => Math.round(wert * 100) / 100)] : []));

test('meldet Aufsetzen, Ziehen und Absetzen sofort, in dieser Reihenfolge und in %B', () => {
  // Bei 400 x 800 ist 1 %B = 4 Pixel. Die Mitte der Arbeitsfläche liegt bei 800 - 64 - 176 = 560.
  zeiger('pointerdown', 200, 560);
  expect(gemeldet).toHaveLength(1);
  zeiger('pointermove', 240, 520);
  expect(gemeldet).toHaveLength(2);
  zeiger('pointerup', 240, 520);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
  expect(orte()).toEqual([[0, 0], [10, 10]]);
});

test('ein Tipp ohne Bewegung und ein ruhender Finger melden kein Ziehen', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointermove', 200, 560);
  zeiger('pointermove', 200, 560);
  zeiger('pointerup', 200, 560);
  expect(arten()).toEqual(['aufsetzen', 'absetzen']);
});

test('ohne aufgesetzten Finger melden Bewegung und Abheben nichts', () => {
  zeiger('pointermove', 200, 560);
  zeiger('pointerup', 200, 560);
  zeiger('pointercancel', 200, 560);
  fenster.dispatchEvent(new Event('resize'));
  expect(gemeldet).toEqual([]);
});

test('zusammengefasste Punkte einer schnellen Bewegung kommen alle an, der Reihe nach', () => {
  zeiger('pointerdown', 200, 560);
  const punkte = [punkt(210, 560), punkt(220, 560), punkt(240, 560)];
  zeiger('pointermove', 240, 560, { ...ERSTER, getCoalescedEvents: () => punkte });
  expect(orte()).toEqual([[0, 0], [2.5, 0], [5, 0], [10, 0]]);
});

test('liefert der Browser eine leere Liste zusammengefasster Punkte, zählt die Bewegung selbst', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointermove', 240, 560, { ...ERSTER, getCoalescedEvents: () => [] });
  expect(orte()).toEqual([[0, 0], [10, 0]]);
});

test('hebt der Finger woanders ab als zuletzt gemeldet, kommt der Weg dorthin vor dem Absetzen', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointerup', 204, 560);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
  expect(orte()).toEqual([[0, 0], [1, 0]]);
});

test('der Finger zählt außerhalb der Fläche weiter, auch die Maus wird festgehalten', () => {
  zeiger('pointerdown', 200, 560, { ...ERSTER, pointerType: 'mouse' });
  zeiger('pointermove', -40, 840);
  zeiger('pointerup', -40, 840);
  expect(flaeche.gehalten).toEqual([1]);
  expect(orte()).toEqual([[0, 0], [-60, -70]]);
  expect(arten().at(-1)).toBe('absetzen');
});

test('weitere Finger ändern nichts', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointerdown', 100, 400, ZWEITER);
  zeiger('pointerdown', 300, 400, { pointerId: 3, isPrimary: false });
  zeiger('pointermove', 120, 400, ZWEITER);
  zeiger('pointercancel', 120, 400, ZWEITER);
  zeiger('pointerup', 300, 400, { pointerId: 3, isPrimary: false });
  zeiger('pointermove', 240, 560);
  zeiger('pointerup', 240, 560);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
  expect(orte()).toEqual([[0, 0], [10, 0]]);
});

test('hebt der erste Finger ab, übernimmt der liegende zweite nicht, ein neu aufgesetzter zählt', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointerdown', 100, 400, ZWEITER);
  zeiger('pointerup', 200, 560);
  zeiger('pointermove', 120, 400, ZWEITER);
  expect(arten()).toEqual(['aufsetzen', 'absetzen']);

  // Der neue ist für den Browser nicht „primär", solange der zweite liegt.
  zeiger('pointerdown', 240, 560, { pointerId: 3, isPrimary: false });
  zeiger('pointerup', 120, 400, ZWEITER);
  zeiger('pointerup', 240, 560, { pointerId: 3, isPrimary: false });
  expect(arten()).toEqual(['aufsetzen', 'absetzen', 'aufsetzen', 'absetzen']);
});

test('ging das Abheben verloren, bricht der nächste erste Finger die alte Geste ab und zählt selbst', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointerdown', 240, 560, { pointerId: 7, isPrimary: true });
  zeiger('pointerup', 240, 560, { pointerId: 7, isPrimary: true });
  expect(arten()).toEqual(['aufsetzen', 'abbrechen', 'aufsetzen', 'absetzen']);
});

test('wer außerhalb der Arbeitsfläche aufsetzt, zählt nicht und sperrt den nächsten Finger nicht', () => {
  zeiger('pointerdown', 8, 320); // (-48, 60), der haltende Daumen
  zeiger('pointerdown', 200, 680, ZWEITER);
  zeiger('pointermove', 12, 320);
  zeiger('pointermove', 240, 680, ZWEITER);
  zeiger('pointerup', 240, 680, ZWEITER);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
  expect(orte()).toEqual([[0, -30], [10, -30]]);
  expect(flaeche.gehalten).toEqual([2]);
});

test('hebt der Daumen außerhalb ab und setzt dort neu auf, läuft die Geste des zählenden weiter', () => {
  zeiger('pointerdown', 8, 320);
  zeiger('pointerdown', 200, 680, ZWEITER);
  zeiger('pointerup', 8, 320);
  // Nicht „primär", denn der zählende Finger liegt noch auf.
  zeiger('pointerdown', 8, 320, { pointerId: 3, isPrimary: false });
  zeiger('pointermove', 240, 680, ZWEITER);
  zeiger('pointerup', 240, 680, ZWEITER);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
});

test.each(['touch', 'mouse'])('außerhalb aufgesetzt und hineingezogen meldet nichts (%s)', (pointerType) => {
  const angaben = { ...ERSTER, pointerType };
  zeiger('pointerdown', 200, 320, angaben);
  zeiger('pointermove', 200, 560, angaben);
  zeiger('pointerup', 200, 560, angaben);
  expect(gemeldet).toEqual([]);
  expect(flaeche.gehalten).toEqual([]);

  zeiger('pointerdown', 200, 560, angaben);
  expect(arten()).toEqual(['aufsetzen']);
});

test('ist ein draußen aufgesetzter Finger hineingerutscht, zählt trotzdem der nächste, der drinnen aufsetzt', () => {
  zeiger('pointerdown', 8, 320);
  zeiger('pointermove', 200, 560);
  zeiger('pointerdown', 200, 680, ZWEITER);
  zeiger('pointermove', 240, 560);
  zeiger('pointerup', 240, 560);
  expect(arten()).toEqual(['aufsetzen']);
  expect(orte()).toEqual([[0, -30]]);
});

test.each<[number, number, number[][]]>([
  [400, 384, [[50, 44]]],
  [0, 736, [[-50, -44]]],
  [200, 383, []],
  [200, 737, []],
])('der Rand der Arbeitsfläche gehört dazu, knapp daneben zählt nicht: Pixel (%i, %i)', (px, py, erwartet) => {
  zeiger('pointerdown', px, py);
  expect(orte()).toEqual(erwartet);
});

test('setzt der Daumen zuerst drinnen auf, zählt er, der zweite auch nach dem Abheben des Daumens nicht', () => {
  zeiger('pointerdown', 8, 480);
  zeiger('pointerdown', 200, 680, ZWEITER);
  zeiger('pointermove', 240, 680, ZWEITER);
  zeiger('pointerup', 8, 480);
  zeiger('pointermove', 200, 680, ZWEITER);
  zeiger('pointerup', 200, 680, ZWEITER);
  expect(arten()).toEqual(['aufsetzen', 'absetzen']);
  expect(orte()).toEqual([[-48, 20]]);
});

test('drinnen aufgesetzt zählt der Finger bis zum Abheben, auch außerhalb der Arbeitsfläche', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointermove', 200, 320);
  zeiger('pointermove', 200, 280);
  zeiger('pointerup', 200, 280);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'ziehen', 'absetzen']);
  expect(orte()).toEqual([[0, 0], [0, 60], [0, 70]]);
});

test('unter der Arbeitsfläche, am Müll, kommt der Zug mit seinem wahren Ort an, aber kein Aufsetzen', () => {
  const muell: [number, number] = [176, 760]; // (-6, -50)
  zeiger('pointerdown', ...muell);
  zeiger('pointerup', ...muell);
  expect(gemeldet).toEqual([]);
  zeiger('pointerdown', 200, 560);
  zeiger('pointermove', ...muell);
  zeiger('pointerup', ...muell);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
  expect(orte()).toEqual([[0, 0], [-6, -50]]);
});

describe('eine eigene Frage, welcher Ort zählt', () => {
  /** Wie in `main.ts`: über der Arbeitsfläche nur, solange dort ein Gast zahlen möchte. */
  let moechteZahlen: boolean;
  let gefragt: Ort[];
  const GAST: [number, number] = [120, 280]; // (-20, 70)
  beforeEach(() => {
    meldeAb();
    moechteZahlen = false;
    gefragt = [];
    leseFinger(
      flaeche as unknown as HTMLElement,
      (eingabe) => gemeldet.push(eingabe),
      (ort) => {
        gefragt.push(ort);
        return inArbeitsflaeche(ort) || (moechteZahlen && ort[1] > ARBEITSFLAECHE.hoehe / 2);
      },
    );
  });

  test('wo sie ja sagt, zählt ein Tipp über der Arbeitsfläche', () => {
    moechteZahlen = true;
    zeiger('pointerdown', ...GAST);
    zeiger('pointerup', ...GAST);
    expect(arten()).toEqual(['aufsetzen', 'absetzen']);
    expect(orte()).toEqual([[-20, 70]]);
  });

  test('wo sie nein sagt, zählt ein ruhender Daumen nicht und sperrt niemanden, auch wenn sie ihre Meinung ändert', () => {
    zeiger('pointerdown', ...GAST);
    moechteZahlen = true;
    zeiger('pointermove', GAST[0] + 4, GAST[1]);
    expect(gemeldet).toEqual([]);
    zeiger('pointerdown', 200, 560, ZWEITER);
    zeiger('pointermove', 240, 560, ZWEITER);
    zeiger('pointerup', GAST[0] + 4, GAST[1]);
    zeiger('pointerup', 240, 560, ZWEITER);
    expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
    expect(orte()).toEqual([[0, 0], [10, 0]]);
  });

  test('wer zählt, zählt bis zum Abheben, auch wenn sie ihre Meinung ändert', () => {
    moechteZahlen = true;
    zeiger('pointerdown', ...GAST);
    moechteZahlen = false;
    zeiger('pointermove', GAST[0] + 4, GAST[1]);
    zeiger('pointerup', GAST[0] + 4, GAST[1]);
    expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
  });

  test('während ein Finger zieht, wird ein zweiter gar nicht erst gefragt, und der Zug läuft weiter', () => {
    moechteZahlen = true;
    zeiger('pointerdown', 200, 560);
    zeiger('pointerdown', ...GAST, ZWEITER);
    zeiger('pointerup', ...GAST, ZWEITER);
    zeiger('pointermove', 240, 560);
    zeiger('pointerup', 240, 560);
    expect(arten()).toEqual(['aufsetzen', 'ziehen', 'absetzen']);
    expect(orte()).toEqual([[0, 0], [10, 0]]);
    expect(gefragt).toHaveLength(1);
    // Danach geht der Tipp auf denselben Gast.
    zeiger('pointerdown', ...GAST);
    expect(orte().at(-1)).toEqual([-20, 70]);
  });
});

test('ging das Abheben verloren, beendet auch ein erster Finger außerhalb die alte Geste, ohne selbst zu zählen', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointerdown', 8, 320, { pointerId: 7, isPrimary: true });
  expect(arten()).toEqual(['aufsetzen', 'abbrechen']);
  zeiger('pointerdown', 200, 680, { pointerId: 8, isPrimary: false });
  expect(arten()).toEqual(['aufsetzen', 'abbrechen', 'aufsetzen']);
});

test('die Maus stört eine Geste mit dem Finger nicht, und nur ihre linke Taste zählt', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointerdown', 100, 400, { pointerId: 9, isPrimary: true, pointerType: 'mouse' });
  zeiger('pointerup', 200, 560);
  zeiger('pointerdown', 100, 400, { pointerId: 9, isPrimary: true, pointerType: 'mouse', button: 2 });
  expect(arten()).toEqual(['aufsetzen', 'absetzen']);
});

test.each<[string, () => void]>([
  ['das System nimmt den Finger weg (pointercancel)', () => zeiger('pointercancel', 0, 0)],
  ['der Browser hält den Finger nicht mehr fest', () => zeiger('lostpointercapture', 0, 0)],
  ['das Fenster verliert den Fokus', () => fenster.dispatchEvent(new Event('blur'))],
  ['die Seite wird verlassen', () => fenster.dispatchEvent(new Event('pagehide'))],
  ['die Bildgröße ändert sich', () => fenster.dispatchEvent(new Event('resize'))],
  ['der Grafikkontext geht verloren', () => flaeche.dispatchEvent(new Event('webglcontextlost'))],
  [
    'die Seite wird unsichtbar',
    () => {
      dokument.hidden = true;
      dokument.dispatchEvent(new Event('visibilitychange'));
    },
  ],
])('%s: die Geste ist genau einmal abgebrochen, weiter geht es erst mit neuem Aufsetzen', (_, unterbrich) => {
  zeiger('pointerdown', 200, 560);
  zeiger('pointermove', 240, 560);
  unterbrich();
  unterbrich();
  zeiger('pointermove', 280, 560);
  zeiger('pointerup', 280, 560);
  expect(arten()).toEqual(['aufsetzen', 'ziehen', 'abbrechen']);

  zeiger('pointerdown', 200, 560, { pointerId: 4, isPrimary: true });
  expect(arten().slice(3)).toEqual(['aufsetzen']);
});

test('wird die Seite wieder sichtbar, bricht das keine neue Geste ab', () => {
  zeiger('pointerdown', 200, 560);
  dokument.dispatchEvent(new Event('visibilitychange'));
  expect(arten()).toEqual(['aufsetzen']);
});

test('lostpointercapture nach gewöhnlichem Absetzen und von einem weiteren Finger meldet nichts', () => {
  zeiger('pointerdown', 200, 560);
  zeiger('lostpointercapture', 0, 0, ZWEITER);
  zeiger('pointerup', 200, 560);
  zeiger('lostpointercapture', 200, 560);
  expect(arten()).toEqual(['aufsetzen', 'absetzen']);
});

test('nach einer Größenänderung gilt das neue Maß', () => {
  flaeche.rahmen = { left: 0, top: 0, width: 800, height: 1600 };
  zeiger('pointerdown', 400, 1120);
  zeiger('pointermove', 480, 1120);
  expect(orte()).toEqual([[0, 0], [10, 0]]);
});

test('liegt die Fläche versetzt im Fenster, zählt der Ort in der Fläche', () => {
  flaeche.rahmen = { left: 50, top: 20, width: 400, height: 800 };
  zeiger('pointerdown', 250, 580);
  expect(orte()).toEqual([[0, 0]]);
});

test('langes Drücken öffnet kein Menü', () => {
  expect(zeiger('contextmenu', 200, 560).defaultPrevented).toBe(true);
});

test('nach dem Abmelden kommt nichts mehr', () => {
  zeiger('pointerdown', 200, 560);
  meldeAb();
  // Für den Leser ist die Geste noch offen: Jeder vergessene Zuhörer würde hier etwas melden.
  zeiger('pointermove', 240, 560);
  zeiger('pointerup', 240, 560);
  zeiger('pointercancel', 240, 560);
  zeiger('lostpointercapture', 240, 560);
  flaeche.dispatchEvent(new Event('webglcontextlost'));
  fenster.dispatchEvent(new Event('blur'));
  fenster.dispatchEvent(new Event('pagehide'));
  fenster.dispatchEvent(new Event('resize'));
  dokument.hidden = true;
  dokument.dispatchEvent(new Event('visibilitychange'));
  expect(zeiger('contextmenu', 200, 560).defaultPrevented).toBe(false);
  zeiger('pointerdown', 200, 560);
  expect(arten()).toEqual(['aufsetzen']);
});
