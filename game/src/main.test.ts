import { beforeEach, expect, test, vi } from 'vitest';

/** Was `main.ts` der Reihe nach von der Bühne verlangt: die Zeit des Auftritts oder „zeichne". */
const verlauf: (number | 'zeichne')[] = [];

vi.mock('./ansicht/index.ts', () => ({
  stelleSzeneAuf: () => ({
    setzeGroesse() {},
    zeigeAuftritt: (sekunden: number) => verlauf.push(sekunden),
    zeichne: () => verlauf.push('zeichne'),
  }),
}));
vi.mock('./ui/index.ts', () => ({ zeigeVersion() {} }));

/** Das Lesen selbst prüfen `eingabe.test.ts` und `eingabe-chrome.test.ts`. */
const leseFinger = vi.fn();
vi.mock('./engine/eingabe.ts', () => ({ leseFinger }));

/** Ein Browser, der nur dann ein Bild zeichnet, wenn der Test es sagt. Die Bildschleife ist die echte. */
let naechstesBild: ((jetzt: number) => void) | undefined;
function zeichneBei(millisekunden: number) {
  const bild = naechstesBild!;
  naechstesBild = undefined;
  bild(millisekunden);
}

beforeEach(async () => {
  verlauf.length = 0;
  naechstesBild = undefined;
  vi.resetModules();
  leseFinger.mockClear();
  vi.stubGlobal('document', { querySelector: (auswahl: string) => ({ auswahl }) });
  vi.stubGlobal('window', { addEventListener() {}, innerWidth: 390, innerHeight: 844, devicePixelRatio: 2 });
  vi.stubGlobal('performance', { now: () => 1000 });
  vi.stubGlobal('requestAnimationFrame', (bild: (jetzt: number) => void) => {
    naechstesBild = bild;
    return 1;
  });
  await import('./main.ts');
  return () => vi.unstubAllGlobals();
});

/** Die Zeiten des Auftritts. Belegt nebenbei, dass jedes Bild erst gestellt und dann gezeichnet wird. */
function zeiten(): number[] {
  return Array.from({ length: verlauf.length / 2 }, (_, bild) => {
    expect(verlauf[2 * bild + 1]).toBe('zeichne');
    return verlauf[2 * bild] as number;
  });
}

test('vor dem ersten Bild steht der Auftritt am Anfang, danach wächst seine Zeit mit jedem Bild', () => {
  // Vor der Bildschleife wird nicht gezeichnet, sonst blitzten sitzende Gäste auf.
  expect(verlauf).toEqual([]);
  for (const jetzt of [1000, 1016, 1050, 1100]) zeichneBei(jetzt);
  const erwartet = [0, 0.016, 0.05, 0.1];
  expect(zeiten()).toHaveLength(erwartet.length);
  zeiten().forEach((zeit, bild) => expect(zeit).toBeCloseTo(erwartet[bild]!, 9));
});

test('nach einer Minute in einer anderen App geht der Auftritt an derselben Stelle weiter', () => {
  for (const jetzt of [1000, 1050, 61_050, 61_100]) zeichneBei(jetzt);
  const [, vorher, zurueck, danach] = zeiten();
  expect(vorher).toBeCloseTo(0.05, 9);
  expect(zurueck! - vorher!).toBeCloseTo(0.1, 9);
  expect(danach! - zurueck!).toBeCloseTo(0.05, 9);
});

test('die Schleife ruht nicht, auch wenn längst alle sitzen', () => {
  for (let bild = 0; bild < 200; bild++) zeichneBei(1000 + bild * 100);
  expect(zeiten().at(-1)).toBeCloseTo(19.9, 6);
  expect(naechstesBild).toBeDefined();
});

test('der Finger wird genau einmal gelesen, auf der Zeichenfläche', () => {
  expect(leseFinger.mock.calls.map(([flaeche]) => flaeche)).toEqual([{ auswahl: '#bild' }]);
});
