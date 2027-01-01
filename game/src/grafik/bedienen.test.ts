import { Box3, MeshStandardMaterial, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { baueModell, inhalte, ladeModell, palette } from '../engine/index.ts';
import { type Blasenzeile, erzeugeBild, erzeugeSprechblase } from './bedienen.ts';
import type { Hinweis } from './hinweise.ts';

/** B-140: Modelle und flache Bilder fürs Bedienen. Wie sie aussehen, zeigt nur das gerenderte Bild. */

const netz = (id: string) => baueModell(ladeModell(id), palette, new MeshStandardMaterial());
const kasten = (id: string) => new Box3().setFromObject(netz(id));

/** Belegte Zellen: i, y, k im Raster und die Farbe. */
function wuerfel(id: string) {
  const { schichten, farben } = ladeModell(id);
  return schichten.flatMap((schicht, y) =>
    schicht.flatMap((zeile, k) => [...zeile].flatMap((z, i) => (z === '.' ? [] : [{ i, y, k, farbe: farben[z]! }]))),
  );
}

describe('Körper', () => {
  // [Modell, Breite, Höhe, Tiefe]
  test.each([
    ['gaesteteller', 22, 3, 22],
    ['gaesteteller-benutzt', 22, 3, 22],
    ['tellerstapel', 16, 7, 16],
    ['muell', 16, 11, 6],
    ['zahlschale', 12, 3, 8],
  ])('%s: ein Netz dieses Namens, %i breit, %i hoch, %i tief, Ursprung Mitte der Unterseite', (id, b, h, t) => {
    expect(netz(id).name).toBe(id);
    expect(kasten(id).min.toArray()).toEqual([-b / 2, 0, -t / 2]);
    expect(kasten(id).max.toArray()).toEqual([b / 2, h, t / 2]);
  });

  test('Gästeteller: unter jedem Platz und unter der Schale eben bei 2, so steht nichts schief oder auf dem Rand', () => {
    const { plaetze, schale, modell } = inhalte.balancing.gaeste.teller;
    // Je Grundfläche: Mitte ab der Tellermitte (y nach hinten), Breite und Tiefe.
    const flaechen = [
      ...plaetze.flatMap(({ sushi, stuecke }) => {
        const { ergibt } = inhalte.rezepte.find((rezept) => rezept.sushi === sushi)!;
        const { x, z } = kasten(ergibt.modell).getSize(new Vector3());
        return stuecke.map((ort) => ({ ort, breite: ergibt.breite, tiefe: (z * ergibt.breite) / x }));
      }),
      { ort: schale.ort, breite: kasten(schale.modell).max.x * 2, tiefe: kasten(schale.modell).max.z * 2 },
    ];
    const alle = wuerfel(modell);
    const oberste = new Map<string, number>();
    for (const w of alle) oberste.set(`${w.i - 10.5} ${w.k - 10.5}`, w.y);
    for (const { ort: [x, y], breite, tiefe } of flaechen) {
      for (const [stelle, lage] of oberste) {
        const [cx, cz] = stelle.split(' ').map(Number) as [number, number];
        if (Math.abs(cx - x) < breite / 2 && Math.abs(cz + y) < tiefe / 2) expect(lage, `${stelle} bei ${x}, ${y}`).toBe(1);
      }
      expect(Math.abs(x) + breite / 2).toBeLessThanOrEqual(11);
      expect(Math.abs(y) + tiefe / 2).toBeLessThanOrEqual(11);
    }
  });

  test('Benutzter Teller: derselbe Teller, obenauf liegen Reiskörner', () => {
    const stellen = (id: string) => new Set(wuerfel(id).map((w) => `${w.i} ${w.y} ${w.k} ${w.farbe}`));
    const [frisch, benutzt] = [stellen('gaesteteller'), stellen('gaesteteller-benutzt')];
    expect([...frisch].filter((w) => !benutzt.has(w))).toEqual([]);
    const reste = wuerfel('gaesteteller-benutzt').filter((w) => !frisch.has(`${w.i} ${w.y} ${w.k} ${w.farbe}`));
    expect(reste.filter((w) => w.farbe.startsWith('reis')).length).toBeGreaterThanOrEqual(8);
    for (const w of reste) expect(w.y).toBe(2);
  });

  test('Mülleimer: offen steht derselbe Eimer am selben Ort, man sieht hinein, dahinter der Deckel', () => {
    // Beide Raster haben ihren Ursprung in der Mitte, das offene ist vorn und hinten je 1 größer.
    const unten = (id: string, vorn: number) =>
      wuerfel(id).filter((w) => w.y < 5).map((w) => `${w.i} ${w.y} ${w.k - vorn} ${w.farbe}`);
    expect(unten('muell-offen', 1)).toEqual(unten('muell', 0));
    // Der Deckel hinten macht es tiefer, die Mitte des Rasters bleibt die des Eimers.
    expect(kasten('muell-offen').min.toArray()).toEqual([-8, 0, -4]);
    expect(kasten('muell-offen').max.toArray()).toEqual([8, 16, 3]);
    const offen = wuerfel('muell-offen');
    const innen = offen.filter((w) => w.farbe === 'nacht');
    expect(innen.length).toBeGreaterThan(20);
    for (const { i, y, k } of innen) expect(offen.some((w) => w.i === i && w.k === k && w.y > y)).toBe(false);
    expect(Math.max(...offen.map((w) => w.y))).toBeGreaterThan(Math.max(...wuerfel('muell').map((w) => w.y)) + 3);
  });

  test('Zahlschale: Münzen, auf der großen das Zeichen von oben zu sehen', () => {
    const alle = wuerfel('zahlschale');
    expect(alle.some((w) => w.farbe === 'muenze')).toBe(true);
    const zeichen = alle.filter((w) => w.farbe === 'nacht');
    expect(zeichen.length).toBeGreaterThanOrEqual(15);
    for (const w of zeichen) expect(w.y).toBe(2);
  });
});

describe('Haltungen der Gäste', () => {
  const arten = ['gast-katze', 'gast-frosch'];
  const haltungen = arten.flatMap((art) => ['-satt', '-winkt'].map((zusatz) => [art + zusatz, art] as const));

  test.each(haltungen)('%s: dasselbe Raster und derselbe Sitz wie %s, höchstens 6 Farben', (id, art) => {
    const [neu, alt] = [ladeModell(id), ladeModell(art)];
    expect(netz(id).name).toBe(id);
    expect(neu.voxel).toBe(alt.voxel);
    expect([neu.schichten.length, neu.schichten[0]!.length, neu.schichten[0]![0]!.length]).toEqual([24, 12, 16]);
    expect(Object.keys(neu.farben).length).toBeLessThanOrEqual(6);
    // Unten, womit er sitzt, ist nichts verrückt.
    const sitz = (modell: string) => wuerfel(modell).filter((w) => w.y < 6);
    expect(sitz(id)).toEqual(sitz(art));
    // Durch die Tür passt er weiterhin.
    const mass = kasten(id).getSize(new Vector3());
    expect(mass.x).toBeLessThanOrEqual(32);
    expect(mass.y).toBeLessThanOrEqual(48);
  });

  test.each(arten)('%s-satt: die Pfoten stehen auf Höhe der Brust vor dem Bauch, über Brett und Leiste', (art) => {
    const vorn = (id: string) => Math.max(...wuerfel(id).filter((w) => w.y >= 7 && w.y <= 10).map((w) => w.k));
    expect(vorn(`${art}-satt`)).toBeGreaterThan(vorn(art));
    const alt = new Set(wuerfel(art).map((w) => `${w.i} ${w.y} ${w.k}`));
    const neu = wuerfel(`${art}-satt`).filter((w) => !alt.has(`${w.i} ${w.y} ${w.k}`));
    // Unter Lage 7 verdeckt die Theke, und der Bauch darf nicht in die Holzleiste ragen.
    for (const w of neu) expect(w.y).toBeGreaterThanOrEqual(6);
    expect(neu.filter((w) => w.y >= 8).length).toBeGreaterThanOrEqual(6);
  });

  test.each(arten)('%s-winkt: die Pfote steht nur auf einer Seite und über den Kopfumriss hinaus', (art) => {
    const oben = (id: string, links: boolean) => wuerfel(id).filter((w) => w.y >= 14 && w.y <= 21 && (links ? w.i < 2 : w.i > 13)).length;
    const seite = art === 'gast-katze';
    expect(oben(`${art}-winkt`, seite)).toBeGreaterThan(oben(art, seite) + 2);
    expect(oben(`${art}-winkt`, !seite)).toBe(oben(art, !seite));
  });
});

const BILDER = ['bild-pfoetchen', 'bild-herz', 'bild-lachs-nigiri', 'bild-lachs-maki'];
const zeilen = (id: string) => ladeModell(id).schichten[0]!;

describe('Flache Bilder als Modelle', () => {
  test.each([
    ['bild-pfoetchen', 9, 13],
    ['bild-herz', 7, 7],
    ['bild-lachs-nigiri', 9, 6],
    ['bild-lachs-maki', 9, 6],
  ])('%s: eine Lage, höchstens %i × %i, ohne leeren Rand', (id, breite, tiefe) => {
    expect(ladeModell(id).schichten).toHaveLength(1);
    const bild = zeilen(id);
    expect(bild[0]!.length).toBeLessThanOrEqual(breite);
    expect(bild.length).toBeLessThanOrEqual(tiefe);
    const spalte = (i: number) => bild.map((zeile) => zeile[i]).join('');
    for (const rand of [bild[0]!, bild.at(-1)!, spalte(0), spalte(bild[0]!.length - 1)]) expect(rand).toMatch(/[^.]/);
  });

  test('Pfotentaler: ein normales P und ein Strich von oben nach unten durch den Bogen, oben und unten darüber hinaus', () => {
    const bild = zeilen('bild-pfoetchen').map((zeile) => zeile.replace(/[^.]/g, '#'));
    expect(new Set(Object.values(ladeModell('bild-pfoetchen').farben))).toEqual(new Set(['nacht']));
    const spalte = (i: number) => bild.map((zeile) => (zeile[i] === '.' ? '.' : '#')).join('');
    const spalten = Array.from({ length: bild[0]!.length }, (_, i) => spalte(i));
    // Genau ein Strich geht durch das ganze Bild. Der Stamm links und er sind getrennt.
    const strich = spalten.flatMap((s, i) => (s.includes('.') ? [] : [i]));
    expect(strich).toHaveLength(1);
    const stamm = spalten[0]!;
    expect(strich[0]).toBeGreaterThan(1);
    // Über und unter dem P steht nur der Strich.
    const [oben, unten] = [stamm.indexOf('#'), stamm.lastIndexOf('#')];
    expect(Math.min(oben, bild.length - 1 - unten)).toBeGreaterThanOrEqual(1);
    for (const zeile of [...bild.slice(0, oben), ...bild.slice(unten + 1)]) expect(zeile.replaceAll('.', '')).toHaveLength(1);
    // Ein Bogen: zwei Querbalken am Stamm, der Strich liegt dazwischen und nicht am Rand.
    const balken = bild.flatMap((zeile, k) => (zeile.startsWith('#######') ? [k] : []));
    expect(balken).toHaveLength(2);
    expect(balken[0]).toBe(oben);
    expect(balken[1]).toBeLessThan(unten);
    expect(strich[0]).toBeLessThan(bild[0]!.length - 3);
  });

  test('Nigiri und Maki sind schon am Umriss zu unterscheiden', () => {
    const umriss = (id: string) => zeilen(id).map((zeile) => zeile.replace(/[^.]/g, '#'));
    expect(umriss('bild-lachs-nigiri')).not.toEqual(umriss('bild-lachs-maki'));
    // Das Nigiri ist breiter als hoch im Verhältnis deutlich mehr als das runde Maki.
    const verhaeltnis = (id: string) => zeilen(id)[0]!.length / zeilen(id).length;
    expect(verhaeltnis('bild-lachs-nigiri')).toBeGreaterThan(verhaeltnis('bild-lachs-maki') + 0.2);
  });
});

const NIGIRI = 'bild-lachs-nigiri';
const MAKI = 'bild-lachs-maki';
const bestellung: Blasenzeile[] = [
  { bild: NIGIRI, zahl: 2 },
  { bild: MAKI, zahl: 3 },
];
const betrag: Blasenzeile[] = [
  { bild: 'bild-pfoetchen', zahl: 124 },
  { bild: 'bild-herz', zahl: 30 },
];

function ausmass(hinweis: Hinweis): Box3 {
  hinweis.geometry.computeBoundingBox();
  return hinweis.geometry.boundingBox!;
}

/** Die Rechtecke eines Netzes mit ihrer Farbe. */
function flaechen(hinweis: Hinweis) {
  const ort = hinweis.geometry.getAttribute('position');
  const farbe = hinweis.geometry.getAttribute('color');
  return Array.from({ length: ort.count / 4 }, (_, n) => ({
    links: ort.getX(4 * n),
    unten: ort.getY(4 * n),
    rechts: ort.getX(4 * n + 2),
    oben: ort.getY(4 * n + 2),
    rgb: [farbe.getX(4 * n), farbe.getY(4 * n), farbe.getZ(4 * n)].map((w) => w.toFixed(3)).join(),
  }));
}

describe('Sprechblase und Bild', () => {
  test('sind flach, unbeleuchtet, ohne Schatten, nur von vorn zu sehen und je mit eigenem Material', () => {
    const alle = [erzeugeSprechblase(bestellung), erzeugeSprechblase(betrag, true), erzeugeBild('bild-herz'), erzeugeBild('bild-pfoetchen')];
    for (const hinweis of alle) {
      expect([ausmass(hinweis).min.z, ausmass(hinweis).max.z]).toEqual([0, 0]);
      expect(hinweis.material.type).toBe('MeshBasicMaterial');
      expect(hinweis.material.side).toBe(0);
      expect([hinweis.material.transparent, hinweis.material.depthWrite, hinweis.castShadow]).toEqual([true, false, false]);
      expect(hinweis.material.opacity).toBe(1);
      expect(hinweis.renderOrder).toBeGreaterThan(0);
      // Gegen den Uhrzeiger von +z gesehen, sonst wäre von vorn nichts da.
      const ort = hinweis.geometry.getAttribute('position');
      const index = hinweis.geometry.getIndex()!;
      const [a, b, c] = [0, 1, 2].map((k) => new Vector3().fromBufferAttribute(ort, index.getX(k)));
      expect(b!.sub(a!).cross(c!.sub(a!)).z).toBeGreaterThan(0);
    }
    expect(new Set(alle.map((h) => h.material)).size).toBe(alle.length);
  });

  test('Sprechblase: 16 × 14 samt Zipfel, Ursprung an der Spitze, mit jedem Inhalt', () => {
    const inhalte: Blasenzeile[][] = [
      bestellung,
      [{ bild: NIGIRI, zahl: 1 }],
      betrag,
      [{ bild: 'bild-pfoetchen' }],
      [
        { bild: 'bild-pfoetchen', zahl: 888 },
        { bild: 'bild-herz', zahl: 888 },
      ],
    ];
    for (const inhalt of inhalte) {
      for (const leuchtet of [false, true]) {
        const mass = ausmass(erzeugeSprechblase(inhalt, leuchtet));
        expect([mass.min.x, mass.max.x, mass.min.y, mass.max.y].map((w) => Math.round(w * 100) / 100)).toEqual([-8, 8, 0, 14]);
      }
    }
  });

  test('Rechtecke überdecken sich nicht, sonst schiene beim Ausblenden das Untere durch', () => {
    const alle = flaechen(erzeugeSprechblase(bestellung));
    const flaeche = alle.reduce((summe, f) => summe + (f.rechts - f.links) * (f.oben - f.unten), 0);
    // Körper 16 × 12 abzüglich der Eckstufen (12) und der Zipfel (4 + 2).
    expect(flaeche).toBeCloseTo(16 * 12 - 12 + 6, 1);
  });

  test('Leuchten ist ein breiter heller Rand in der Farbe der Hervorhebung', () => {
    const farben = (leuchtet: boolean) => new Set(flaechen(erzeugeSprechblase(bestellung, leuchtet)).map((f) => f.rgb));
    const neu = [...farben(true)].filter((f) => !farben(false).has(f));
    expect(neu).toHaveLength(1);
  });

  test('leer oder mit drei Zeilen ist ein Fehler', () => {
    expect(() => erzeugeSprechblase([])).toThrow();
    expect(() => erzeugeSprechblase([...bestellung, ...bestellung])).toThrow();
  });

  test('Bild: Ursprung in der Mitte, die fliegende Münze rund', () => {
    for (const id of BILDER) {
      const mitte = ausmass(erzeugeBild(id)).getCenter(new Vector3());
      expect(mitte.length()).toBeLessThan(0.01);
    }
    const muenze = ausmass(erzeugeBild('bild-pfoetchen')).getSize(new Vector3());
    expect(muenze.x).toBeCloseTo(muenze.y, 1);
  });
});
