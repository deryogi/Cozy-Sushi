import { Box3, MeshStandardMaterial, Raycaster, Vector3 } from 'three';
import { describe, expect, test } from 'vitest';
import { auftritt, type Haltung } from '../src/ansicht/index.ts';
import { baueModell, baueSzene, inhalte, ladeModell, ladeSzene, palette } from '../src/engine/index.ts';

/**
 * Der Auftritt mit den echten Daten: Szene `theke`, Zeiten aus `balancing.json`, Arten aus `gaeste.arten`.
 * Die Rechnung selbst prüft `src/ansicht/auftritt.test.ts` an erfundenen Punkten.
 * Die Zahlen hier stehen in Design 2.7 („Vorstufe") und in der Stilvorgabe. Wer sie in den Daten ändert,
 * ändert sie auch dort und hier.
 */
const szene = ladeSzene('theke');
const { gaeste } = inhalte.balancing;
const eingang = szene.eingang!;
const GAESTE = [
  { name: 'Katze', nummer: 0, seite: -1, tritt: 0.5, springt: 2.5, sitzt: 3 },
  { name: 'Frosch', nummer: 1, seite: 1, tritt: 1.5, springt: 3.5, sitzt: 4 },
];

/** 240 Abtastungen je Sekunde, bis eine Sekunde nachdem beide sitzen. Gezählt, damit nichts wegrundet. */
const RATE = 240;
const verlauf = Array.from({ length: 5 * RATE + 1 }, (_, n) => ({ t: n / RATE, haltungen: auftritt(szene, gaeste, n / RATE) }));
const bei = (sekunden: number, nummer: number) => auftritt(szene, gaeste, sekunden)[nummer]!;
const sichtbarVon = (nummer: number) =>
  verlauf.filter(({ haltungen }) => haltungen[nummer]!.sichtbar).map(({ t, haltungen }) => ({ t, ...haltungen[nummer]! }));
const sitzend = (nummer: number): Haltung => {
  const { ort, drehung } = szene.plaetze[nummer]!;
  return { sichtbar: true, ort, drehung, streckung: 1 };
};
const boden = eingang[1];
const erwarteOrt = (ist: Haltung['ort'], soll: Haltung['ort']) => {
  for (const [k, wert] of ist.entries()) expect(wert).toBeCloseTo(soll[k]!, 6);
};

describe('Auftritt in der Szene theke: Zeiten aus dem Design', () => {
  test('bei Zeit 0 ist die Theke leer, und jeder Hocker bekommt einen Gast', () => {
    expect(auftritt(szene, gaeste, 0).map((haltung) => haltung.sichtbar)).toEqual([false, false]);
  });

  test.each(GAESTE)('$name tritt nach $tritt s in der Tür auf und ist vorher nicht zu sehen', ({ nummer, tritt }) => {
    const [erster] = sichtbarVon(nummer);
    expect(erster!.t).toBe(tritt);
    expect(erster!.ort).toEqual(eingang);
    // Einmal da, verschwindet niemand mehr.
    expect(sichtbarVon(nummer)).toHaveLength(verlauf.length - tritt * RATE);
  });

  test('im Eingang liegt 1 Sekunde zwischen den beiden', () => {
    expect(sichtbarVon(1)[0]!.t - sichtbarVon(0)[0]!.t).toBe(1);
  });

  test.each(GAESTE)('$name steht nach $springt s hinter dem Hocker, hüpft und sitzt ab $sitzt s', ({ nummer, springt, sitzt }) => {
    const absprung = bei(springt, nummer);
    erwarteOrt(absprung.ort, szene.plaetze[nummer]!.absprung!);
    const mitte = bei(springt + 0.25, nummer);
    expect(mitte.ort[1]).toBeGreaterThan(szene.plaetze[nummer]!.ort[1]);

    // "Sitzt ab" heißt: ab dem letzten Moment, der noch anders aussah. Beim Landen gleicht er sich schon einmal kurz.
    const anders = verlauf.findLastIndex(({ haltungen }) => JSON.stringify(haltungen[nummer]) !== JSON.stringify(sitzend(nummer)));
    expect(verlauf[anders + 1]!.t).toBe(sitzt);
  });

  test('am Ende stimmen Ort, Drehung und Größe genau mit den Plätzen der Szene überein', () => {
    const sitzen = szene.plaetze.map((_, nummer) => sitzend(nummer));
    for (const sekunden of [4, 4.5, 60]) expect(auftritt(szene, gaeste, sekunden)).toStrictEqual(sitzen);
    expect(auftritt(szene, gaeste)).toStrictEqual(sitzen);
  });

  test.each(GAESTE)('$name macht vier Schritte bis zum Hocker und berührt dazwischen den Boden', ({ nummer, tritt }) => {
    for (const schritt of [0, 1, 2, 3]) {
      expect(bei(tritt + schritt * 0.5, nummer).ort[1]).toBeCloseTo(boden, 6);
      expect(bei(tritt + schritt * 0.5 + 0.25, nummer).ort[1]).toBeCloseTo(boden + 4, 6);
    }
  });
});

describe('Auftritt in der Szene theke: Bewegung', () => {
  test.each(GAESTE)('bei $name springt nichts, solange der Gast zu sehen ist', ({ nummer }) => {
    const sichtbar = sichtbarVon(nummer);
    for (const [n, jetzt] of sichtbar.slice(1).entries()) {
      const vorher = sichtbar[n]!;
      // Je Abtastung (1/240 s). Am schnellsten ist der Absprung mit rund 2 Einheiten.
      expect(Math.hypot(...jetzt.ort.map((wert, k) => wert - vorher.ort[k]!)), `Ort bei ${jetzt.t}`).toBeLessThan(2.5);
      expect(Math.abs(jetzt.drehung - vorher.drehung), `Drehung bei ${jetzt.t}`).toBeLessThan(1.5);
      expect(Math.abs(jetzt.streckung - vorher.streckung), `Streckung bei ${jetzt.t}`).toBeLessThan(0.02);
    }
  });

  test.each(GAESTE)('$name wird höchstens 10 % länger oder kürzer', ({ nummer }) => {
    const ausschlag = sichtbarVon(nummer).map(({ streckung }) => Math.abs(streckung - 1));
    expect(Math.max(...ausschlag)).toBeLessThanOrEqual(0.1 + 1e-12);
    // Ohne jedes Strecken wäre es kein Hoppeln.
    expect(Math.max(...ausschlag)).toBeGreaterThan(0.05);
  });

  test.each(GAESTE)('$name bleibt auf seiner Seite und kommt nie vor seinen Sitz, zur Theke hin', ({ nummer, seite }) => {
    const platz = szene.plaetze[nummer]!;
    for (const { t, ort } of sichtbarVon(nummer)) {
      // Beim Eintritt stehen beide noch in der Mitte der Tür.
      expect(seite * ort[0], `x bei ${t}`).toBeGreaterThanOrEqual(-1);
      expect(ort[2], `z bei ${t}`).toBeLessThanOrEqual(platz.ort[2]);
    }
  });

  test('die beiden laufen nie ineinander', () => {
    const material = new MeshStandardMaterial();
    const netze = GAESTE.map(({ nummer }) => baueModell(ladeModell(gaeste.arten[nummer]!), palette, material));
    const raum = (nummer: number, { ort, drehung }: Haltung) => {
      const netz = netze[nummer]!;
      netz.position.set(...ort);
      netz.rotation.y = (drehung * Math.PI) / 180;
      netz.updateMatrixWorld();
      return new Box3().setFromObject(netz);
    };
    for (const { t, haltungen } of verlauf.filter((_, n) => n % 12 === 0)) {
      const [katze, frosch] = [haltungen[0]!, haltungen[1]!];
      if (katze.sichtbar && frosch.sichtbar) expect(raum(0, katze).intersectsBox(raum(1, frosch)), `bei ${t}`).toBe(false);
    }
  });

  test('die letzten drei Schritte sind für den Spieler zu sehen, nicht hinter Tür oder Vorhang', () => {
    const material = new MeshStandardMaterial();
    const einrichtung = baueSzene(szene, ladeModell, palette, material);
    einrichtung.updateMatrixWorld(true);
    const auge = new Vector3(...szene.kamera.ort);
    for (const { name, nummer, tritt } of GAESTE) {
      const netz = baueModell(ladeModell(gaeste.arten[nummer]!), palette, material);
      // In der Luft, Mitte von Schritt 2, 3 und 4.
      for (const seit of [0.75, 1.25, 1.75]) {
        netz.position.set(...bei(tritt + seit, nummer).ort);
        netz.updateMatrixWorld();
        const ecken = netz.geometry.getAttribute('position');
        let frei = 0;
        for (let i = 0; i < ecken.count; i++) {
          const weg = new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld).sub(auge);
          const strahl = new Raycaster(auge, weg.clone().normalize(), 0, weg.length() - 0.01);
          if (!strahl.intersectObject(einrichtung).length) frei++;
        }
        expect(frei / ecken.count, `${name}, ${seit} s nach dem Eintritt`).toBeGreaterThan(0.5);
      }
    }
  }, 60_000);
});

test('Szenen ohne Plätze bekommen keine Gäste', () => {
  for (const id of ['stil-referenz', 'symbol', 'beispiel']) expect(auftritt(ladeSzene(id), gaeste, 2), id).toEqual([]);
});
