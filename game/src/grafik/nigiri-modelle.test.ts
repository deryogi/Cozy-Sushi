import { Box3, MeshStandardMaterial } from 'three';
import { describe, expect, test } from 'vitest';
import { baueModell, inhalte, ladeModell, palette } from '../engine/index.ts';
import type { Handgriff } from '../schema/index.ts';

/** Was Design 2.4 von den Modellen des Lachs-Nigiri verlangt. Wie sie aussehen, zeigt nur das gerenderte Bild. */
const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === 'lachs-nigiri')!;
const noten = ['sauber', 'ordentlich', 'eigenwillig'];

const ballen = noten.map((note) => `reisballen-${note}`);
const stufen = ['reishaeufchen', 'reis-halb-geformt', 'reis-fast-fertig', 'reisballen-sauber'];
const reis = [...new Set([...stufen, ...ballen])];

/** Alle Modellnamen, die das Rezept nennt, Werkstücke in ihre Teile aufgelöst. */
function modelleImRezept(): string[] {
  const namen = new Set<string>([rezept.ergibt.modell]);
  const nimm = (name: string) => {
    const teile = rezept.werkstuecke[name];
    if (!teile) return void namen.add(name);
    for (const { modell, fassungNach } of teile) {
      for (const fassung of fassungNach ? noten.map((note) => `${modell}-${note}`) : [modell]) namen.add(fassung);
    }
  };
  for (const handgriff of rezept.handgriffe as Handgriff[]) {
    for (const { modell } of handgriff.aufbau) nimm(modell);
    if (handgriff.geste === 'kreisen') {
      for (const { modell } of handgriff.stufen) nimm(modell);
      nimm(handgriff.wird);
    }
    if (handgriff.geste === 'ablegen') nimm(handgriff.gegenstand);
  }
  return [...namen];
}

const netz = (id: string) => baueModell(ladeModell(id), palette, new MeshStandardMaterial());
const kasten = (id: string) => new Box3().setFromObject(netz(id));

type Wuerfel = { x: number; y: number; z: number; farbe: string };

/** Alle Würfel eines Modells mit `voxel` 1. x und z sind die Mitte der Zelle ab der Mitte des Rasters, y die Lage. */
function wuerfel(id: string): Wuerfel[] {
  const { schichten, farben } = ladeModell(id);
  return schichten.flatMap((schicht, y) =>
    schicht.flatMap((zeile, k) =>
      [...zeile].flatMap((zeichen, i) =>
        zeichen === '.' ? [] : [{ x: i - zeile.length / 2 + 0.5, y, z: k - schicht.length / 2 + 0.5, farbe: farben[zeichen]! }],
      ),
    ),
  );
}

const ort = (x: number, y: number, z: number) => `${x} ${y} ${z}`;
const belegt = (id: string) => new Set(wuerfel(id).map(({ x, y, z }) => ort(x, y, z)));

/** In wie viele Teile, die sich an keiner Fläche berühren, ein Modell zerfällt. */
function anzahlTeile(id: string): number {
  const offen = belegt(id);
  let teile = 0;
  for (const start of offen) {
    teile++;
    const stapel = [start];
    offen.delete(start);
    while (stapel.length > 0) {
      const [x, y, z] = stapel.pop()!.split(' ').map(Number) as [number, number, number];
      for (const nachbar of [ort(x - 1, y, z), ort(x + 1, y, z), ort(x, y - 1, z), ort(x, y + 1, z), ort(x, y, z - 1), ort(x, y, z + 1)]) {
        if (offen.delete(nachbar)) stapel.push(nachbar);
      }
    }
  }
  return teile;
}

/** Die oberste Farbe je Säule, von oben gesehen. */
function aufsicht(id: string): Map<string, string> {
  const oben = new Map<string, string>();
  // Die Würfel kommen von unten nach oben, der letzte je Säule bleibt stehen.
  for (const { x, z, farbe } of wuerfel(id)) oben.set(`${x} ${z}`, farbe);
  return oben;
}

describe('Modelle für das Lachs-Nigiri', () => {
  test('jedes Modell aus dem Rezept gibt es, als ein Netz mit dem Namen des Modells', () => {
    const namen = modelleImRezept();
    for (const id of [...reis, 'lachsscheibe', 'lachs-nigiri', 'teller']) expect(namen).toContain(id);
    for (const id of namen) expect(netz(id).name).toBe(id);
  });

  // Der Ort eines Modells meint die Mitte des Rasters: Leere Ränder würden die Form daneben setzen.
  test.each([
    ['reishaeufchen', 34, 10, 30],
    ['reis-halb-geformt', 34, 10, 26],
    ['reis-fast-fertig', 32, 10, 20],
    ['reisballen-sauber', 32, 10, 16],
    ['reisballen-ordentlich', 32, 10, 16],
    ['reisballen-eigenwillig', 32, 10, 16],
    ['lachsscheibe', 34, 4, 16],
  ])('%s: %i breit, %i hoch, %i tief, mittig im Raster', (id, breite, hoehe, tiefe) => {
    const { min, max } = kasten(id);
    expect(min.toArray()).toEqual([-breite / 2, 0, -tiefe / 2]);
    expect(max.toArray()).toEqual([breite / 2, hoehe, tiefe / 2]);
    const { schichten, voxel } = ladeModell(id);
    expect([voxel, schichten[0]![0]!.length, schichten.length, schichten[0]!.length]).toEqual([1, breite, hoehe, tiefe]);
  });

  test('die Stufen werden mit dem Kreisen schmaler und passen gedreht in die Führung', () => {
    const kreisen = (rezept.handgriffe as Handgriff[]).find((h) => h.geste === 'kreisen')!;
    expect(kreisen.stufen.map((stufe) => stufe.modell)).toEqual(stufen.slice(0, 3));
    const tiefen = stufen.map((id) => kasten(id).max.z * 2);
    for (let i = 1; i < tiefen.length; i++) expect(tiefen[i]).toBeLessThan(tiefen[i - 1]!);
    for (const id of stufen) expect(kasten(id).max.x * 2).toBeLessThanOrEqual(Math.min(34, kreisen.hoehe));
    // Gedreht zählt die fernste Würfelecke, nicht die Breite. Ein 34 breites Modell kommt mindestens auf 17,03,
    // `reis-halb-geformt` hat 17,12: Dafür die Toleranz.
    for (const id of reis) {
      const ecken = wuerfel(id).map(({ x, z }) => Math.hypot(Math.abs(x) + 0.5, Math.abs(z) + 0.5));
      expect(Math.max(...ecken), id).toBeLessThanOrEqual(kreisen.hoehe / 2 + 0.15);
    }
  });

  test('derselbe Reis: nur die Körnung des fertigen Nigiri', () => {
    const farben = (id: string) => [...new Set(wuerfel(id).map((w) => w.farbe))].sort();
    for (const id of reis) expect(farben(id)).toEqual(['reis', 'reis-schatten']);
    expect(farben('lachs-nigiri')).toEqual(expect.arrayContaining(['reis', 'reis-schatten']));
  });

  test('lose Körner liegen nur am Häufchen, ab Stufe 2 ist der Reis ein Stück', () => {
    expect(anzahlTeile('reishaeufchen')).toBeGreaterThanOrEqual(8);
    for (const id of reis.filter((name) => name !== 'reishaeufchen')) expect(anzahlTeile(id), id).toBe(1);
  });

  test('der saubere Ballen ist gleichmäßig: längs und quer spiegelgleich', () => {
    const da = belegt('reisballen-sauber');
    for (const { x, y, z } of wuerfel('reisballen-sauber')) {
      expect(da.has(ort(-x, y, z))).toBe(true);
      expect(da.has(ort(x, y, -z))).toBe(true);
    }
  });

  /** Säulen an der Außenkante eines Ballens, also beim vollen Maß von 32 x 16. */
  const kante = (id: string, seite: 'links' | 'rechts' | 'hinten' | 'vorn') => {
    const liegtAn = { links: (x: number) => x === -15.5, rechts: (x: number) => x === 15.5, hinten: (_: number, z: number) => z === -7.5, vorn: (_: number, z: number) => z === 7.5 };
    return [...aufsicht(id).keys()].map((s) => s.split(' ').map(Number) as [number, number]).filter(([x, z]) => liegtAn[seite](x, z));
  };

  test('beim ordentlichen Ballen reichen nur einzelne Körner bis zum vollen Maß, beim sauberen lange Seiten', () => {
    let koerner = 0;
    for (const seite of ['links', 'rechts', 'hinten', 'vorn'] as const) {
      const saeulen = kante('reisballen-ordentlich', seite);
      expect(saeulen.length, seite).toBeLessThanOrEqual(2);
      if (saeulen.length > 0) koerner++;
      expect(kante('reisballen-sauber', seite).length, seite).toBeGreaterThanOrEqual(6);
    }
    expect(koerner).toBeGreaterThanOrEqual(3);
  });

  test('der eigenwillige Ballen hat zwei Beulen auf verschiedenen Seiten: vorn links und hinten rechts', () => {
    const vorn = kante('reisballen-eigenwillig', 'vorn');
    const hinten = kante('reisballen-eigenwillig', 'hinten');
    expect(vorn.length).toBeGreaterThanOrEqual(3);
    expect(hinten.length).toBeGreaterThanOrEqual(3);
    for (const [x] of vorn) expect(x).toBeLessThan(0);
    for (const [x] of hinten) expect(x).toBeGreaterThan(0);
  });

  // Die Scheibe liegt bis zu 4 %B versetzt. Wo ihre Mitte dann ist, muss der Ballen noch oben sein.
  test.each(ballen)('%s: oben eine ebene Platte ohne Löcher, die Scheibe liegt ohne Lücke auf', (id) => {
    const oben = kasten(id).max.y - 1;
    const platte = wuerfel(id).filter((w) => w.y === oben);
    const da = belegt(id);
    for (let x = -8.5; x < 9; x++) {
      for (let z = -3.5; z < 4; z++) expect(da.has(ort(x, oben, z)), `bei ${x}, ${z}`).toBe(true);
    }
    // Jede Zeile der Platte ist durchgehend: keine Delle, in der es unter dem Fisch klafft.
    for (const z of new Set(platte.map((w) => w.z))) {
      const zeile = platte.filter((w) => w.z === z).map((w) => w.x);
      expect(zeile.length, `Zeile ${z}`).toBe(Math.max(...zeile) - Math.min(...zeile) + 1);
    }
    // Mindestens rund 24 x 9.
    expect(platte.length).toBeGreaterThanOrEqual(220);
  });

  test('die Scheibe ist unten ganz eben: Jede Säule beginnt in der untersten Lage', () => {
    const da = belegt('lachsscheibe');
    for (const saeule of aufsicht('lachsscheibe').keys()) {
      const [x, z] = saeule.split(' ').map(Number) as [number, number];
      expect(da.has(ort(x, 0, z)), saeule).toBe(true);
    }
    expect(da.has(ort(0.5, 0, 0.5))).toBe(true);
  });

  test('Ballen und Scheibe sind so hoch wie das fertige Nigiri und von oben dasselbe Stück Fisch', () => {
    for (const id of ballen) expect(kasten(id).max.y + kasten('lachsscheibe').max.y).toBe(kasten('lachs-nigiri').max.y);
    const fisch = [...aufsicht('lachs-nigiri')].filter(([, farbe]) => farbe.startsWith('lachs'));
    expect([...aufsicht('lachsscheibe')].sort()).toEqual(fisch.sort());
  });
});
