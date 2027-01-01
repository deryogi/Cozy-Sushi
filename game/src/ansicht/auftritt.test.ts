import { describe, expect, test } from 'vitest';
import { inhalte } from '../engine/index.ts';
import { Szene } from '../schema/index.ts';
import { auftritt, gehen, type Haltung, kommen } from './auftritt.ts';

/** Die Zeiten aus B-109, hier fest, damit die Tests auch nach dem Nachstellen der Werte gelten. */
const zeiten = {
  ...inhalte.balancing.gaeste,
  ersterGastNach: 0.5,
  eingangAbstand: 1,
  hereinkommen: 2,
  hinsetzen: 0.5,
  schritt: 0.5,
  hinausgehen: 2,
};

/** Erfundene Punkte: die Tür hinten in der Mitte, je Platz ein Absprungpunkt hinter dem Hocker. */
const szene = Szene.parse({
  id: 'probe',
  hintergrund: 'nacht',
  kamera: { ort: [0, 348, 212], ziel: [0, 0, -60], bildwinkel: 30 },
  modelle: [],
  eingang: [0, -40, -170],
  plaetze: [
    { ort: [-22, -8, -72], drehung: 8, absprung: [-44, -40, -110] },
    { ort: [22, -8, -72], drehung: -10, absprung: [44, -40, -110] },
  ],
  spiegelflaechen: [],
});
const eingang = szene.eingang!;
const [links, rechts] = [szene.plaetze[0]!, szene.plaetze[1]!];

const BILD = 1 / 240;
const zeitpunkte = (von: number, bis: number) => Array.from({ length: Math.round((bis - von) / BILD) + 1 }, (_, n) => von + n * BILD);
const weg = (seitEintritt: number, platz = links) => kommen(eingang, platz, zeiten, seitEintritt);
const sitzend = (platz: typeof links): Haltung => ({ sichtbar: true, ort: platz.ort, drehung: platz.drehung, streckung: 1 });
const sichtbare = (sekunden: number) => auftritt(szene, zeiten, sekunden).map((haltung) => haltung.sichtbar);

/** Abstand auf dem Boden. */
const abstand = (a: Haltung['ort'], b: Haltung['ort']) => Math.hypot(b[0] - a[0], b[2] - a[2]);

/** Gelaufene Strecke auf dem Boden, fein abgetastet, also entlang des Bogens. */
function strecke(von: number, bis: number): number {
  const orte = zeitpunkte(von, bis).map((t) => weg(t).ort);
  return orte.slice(1).reduce((summe, ort, n) => summe + abstand(orte[n]!, ort), 0);
}

describe('Abfolge: erst die Katze, dann der Frosch', () => {
  test('beim Öffnen ist niemand zu sehen', () => {
    expect(sichtbare(0)).toEqual([false, false]);
    expect(sichtbare(0.49)).toEqual([false, false]);
  });

  test('die Katze tritt nach 0,5 Sekunden im Eingang ein, der Frosch 1 Sekunde nach ihr', () => {
    expect(sichtbare(0.5)).toEqual([true, false]);
    expect(auftritt(szene, zeiten, 0.5)[0]!.ort).toEqual(eingang);
    expect(sichtbare(1.49)).toEqual([true, false]);
    expect(sichtbare(1.5)).toEqual([true, true]);
    expect(auftritt(szene, zeiten, 1.5)[1]!.ort).toEqual(eingang);
  });

  test('die Katze sitzt ab 3 Sekunden, der Frosch ab 4, genau auf seinem Platz', () => {
    expect(auftritt(szene, zeiten, 3 - BILD)[0]).not.toEqual(sitzend(links));
    expect(auftritt(szene, zeiten, 3)[0]).toEqual(sitzend(links));
    expect(auftritt(szene, zeiten, 4 - BILD)[1]).not.toEqual(sitzend(rechts));
    expect(auftritt(szene, zeiten, 4)).toEqual([sitzend(links), sitzend(rechts)]);
  });

  test('niemand steht wieder auf', () => {
    for (const sekunden of [4.1, 10, 3600]) {
      expect(auftritt(szene, zeiten, sekunden)).toEqual([sitzend(links), sitzend(rechts)]);
    }
  });

  test('derselbe Moment ergibt dieselbe Haltung, auch nach einem Sprung in der Zeit', () => {
    const vorher = auftritt(szene, zeiten, 1.7);
    auftritt(szene, zeiten, 9);
    expect(auftritt(szene, zeiten, 1.7)).toEqual(vorher);
  });

  test('ohne Zeitangabe sitzen alle', () => {
    expect(auftritt(szene, zeiten)).toEqual([sitzend(links), sitzend(rechts)]);
  });

  test('ohne Eingang gibt es keinen Auftritt, die Gäste sitzen sofort', () => {
    const ohne = Szene.parse({ ...szene, eingang: undefined, plaetze: szene.plaetze.map(({ ort, drehung }) => ({ ort, drehung })) });
    expect(auftritt(ohne, zeiten, 0)).toEqual([sitzend(links), sitzend(rechts)]);
  });

  test('ohne Plätze kommt niemand', () => {
    expect(auftritt(Szene.parse({ ...szene, plaetze: [] }), zeiten, 2)).toEqual([]);
  });

  test('es kommt je Hocker ein Gast, auch wenn die Szene mehr Plätze nennt', () => {
    const einHocker = { ...zeiten, hocker: zeiten.hocker.slice(0, 1) };
    expect(auftritt(szene, einHocker)).toEqual([sitzend(links)]);
  });

  test('die Zeiten kommen aus den übergebenen Daten', () => {
    const langsam = { ...zeiten, ersterGastNach: 2, eingangAbstand: 3, hereinkommen: 3, schritt: 0.75, hinsetzen: 1 };
    expect(auftritt(szene, langsam, 1.99).map((h) => h.sichtbar)).toEqual([false, false]);
    expect(auftritt(szene, langsam, 4.99).map((h) => h.sichtbar)).toEqual([true, false]);
    expect(auftritt(szene, langsam, 5.99)[0]).not.toEqual(sitzend(links));
    expect(auftritt(szene, langsam, 6)[0]).toEqual(sitzend(links));
    expect(auftritt(szene, langsam, 9)[1]).toEqual(sitzend(rechts));
  });
});

describe('Weg eines Gasts', () => {
  test('ist vor dem Eintritt unsichtbar und wartet im Eingang', () => {
    expect(weg(-BILD)).toMatchObject({ sichtbar: false, ort: eingang });
  });

  test('führt in 2 Sekunden zum Absprungpunkt und von dort auf den Sitz', () => {
    expect(weg(0).ort).toEqual(eingang);
    for (const [k, wert] of weg(2).ort.entries()) expect(wert).toBeCloseTo(links.absprung![k]!, 6);
    expect(weg(2.5)).toEqual(sitzend(links));
  });

  test('springt nirgends, weder im Ort noch in Drehung oder Streckung', () => {
    for (const platz of [links, rechts]) {
      let vorher = weg(0, platz);
      for (const t of zeitpunkte(BILD, 3)) {
        const jetzt = weg(t, platz);
        // Am schnellsten ist der Absprung mit rund 2 Einheiten je Abtastschritt.
        expect(Math.hypot(...jetzt.ort.map((wert, k) => wert - vorher.ort[k]!)), `Ort bei ${t}`).toBeLessThan(2.5);
        expect(Math.abs(jetzt.drehung - vorher.drehung), `Drehung bei ${t}`).toBeLessThan(1.5);
        expect(Math.abs(jetzt.streckung - vorher.streckung), `Streckung bei ${t}`).toBeLessThan(0.02);
        vorher = jetzt;
      }
    }
  });

  test('geht an jeder Nahtstelle ohne Ruck weiter: zwischen den Schritten, beim Absprung, bei der Landung', () => {
    const werte = ({ ort, drehung, streckung }: Haltung) => [...ort, drehung, streckung];
    for (const platz of [links, rechts]) {
      for (const naht of [0.5, 1, 1.5, 2, 2.3, 2.5]) {
        const danach = werte(weg(naht + 1e-7, platz));
        for (const [k, davor] of werte(weg(naht - 1e-7, platz)).entries()) expect(danach[k], `bei ${naht}`).toBeCloseTo(davor, 3);
      }
    }
  });

  test('macht vier gleich lange Schritte, jeder ein Hüpfer von 4 Einheiten', () => {
    const laengen = [0, 1, 2, 3].map((n) => strecke(n * 0.5, (n + 1) * 0.5));
    for (const laenge of laengen) expect(laenge / laengen[0]!).toBeCloseTo(1, 2);
    expect(laengen[0]).toBeGreaterThan(10);
    for (const n of [0, 1, 2, 3]) {
      expect(weg(n * 0.5).ort[1]).toBeCloseTo(-40, 6);
      expect(weg(n * 0.5 + 0.25).ort[1]).toBeCloseTo(-36, 6);
    }
  });

  test('die Zahl der Schritte folgt aus hereinkommen und schritt', () => {
    const laenger = { ...zeiten, hereinkommen: 2.5, schritt: 0.5 };
    const hoehe = (t: number) => kommen(eingang, links, laenger, t).ort[1];
    for (const n of [0, 1, 2, 3, 4]) {
      expect(hoehe(n * 0.5), `Boden vor Schritt ${n + 1}`).toBeCloseTo(-40, 6);
      expect(hoehe(n * 0.5 + 0.25), `Scheitel von Schritt ${n + 1}`).toBeCloseTo(-36, 6);
    }
  });

  test('jeder Schritt läuft weich an und aus', () => {
    for (const n of [0, 1, 2, 3]) {
      const beginn = n * 0.5;
      const mitte = strecke(beginn + 0.2, beginn + 0.3);
      expect(strecke(beginn, beginn + 0.05), `Anfang von Schritt ${n + 1}`).toBeLessThan(mitte / 4);
      expect(strecke(beginn + 0.45, beginn + 0.5), `Ende von Schritt ${n + 1}`).toBeLessThan(mitte / 4);
    }
  });

  test('wird in der Luft 8 % länger und beim Aufsetzen 8 % kürzer', () => {
    for (const n of [0, 1, 2, 3]) {
      expect(weg(n * 0.5).streckung).toBeCloseTo(0.92, 6);
      expect(weg(n * 0.5 + 0.25).streckung).toBeCloseTo(1.08, 6);
    }
  });

  test('streckt und staucht nie mehr als 10 %, und beim Landen auf dem Sitz genau einmal so weit', () => {
    const streckungen = zeitpunkte(0, 3).map((t) => weg(t).streckung);
    for (const streckung of streckungen) expect(Math.abs(streckung - 1)).toBeLessThanOrEqual(0.1 + 1e-12);
    const landung = zeitpunkte(2, 2.5).map((t) => weg(t));
    const gestaucht = landung.reduce((a, b) => (b.streckung < a.streckung ? b : a));
    expect(gestaucht.streckung).toBeCloseTo(0.9, 3);
    expect(gestaucht.ort).toEqual(links.ort);
  });

  test('hüpft von unten bis rund 12 über die Sitzfläche und landet darauf', () => {
    const hoehen = zeitpunkte(2, 2.5).map((t) => weg(t).ort[1]);
    expect(Math.max(...hoehen)).toBeCloseTo(links.ort[1] + 12, 1);
    expect(hoehen.at(-1)).toBe(links.ort[1]);
  });

  test('führt erst geradeaus in den Raum und dann zur Seite, nicht quer durch den Türpfosten', () => {
    const [x, , z] = weg(0.25).ort;
    expect(z).toBeGreaterThan(eingang[2] + 5);
    expect(Math.abs(x - eingang[0])).toBeLessThan((z - eingang[2]) / 4);
  });

  test('schaut zum Spieler, höchstens leicht in die Laufrichtung gedreht, und sitzend wie der Platz', () => {
    expect(weg(0).drehung).toBeCloseTo(0, 6);
    expect(weg(1.75).drehung).toBeLessThan(-5);
    expect(weg(1.75, rechts).drehung).toBeGreaterThan(5);
    for (const t of zeitpunkte(0, 2)) expect(Math.abs(weg(t).drehung)).toBeLessThanOrEqual(15);
    expect(weg(3).drehung).toBe(links.drehung);
  });

  test('kommt ohne Absprungpunkt nicht gelaufen, sondern sitzt ab dem Eintritt', () => {
    const platz = { ort: links.ort, drehung: links.drehung };
    expect(kommen(eingang, platz, zeiten, -BILD).sichtbar).toBe(false);
    expect(kommen(eingang, platz, zeiten, 0)).toEqual(sitzend(links));
  });

  test('bleibt endlich, wenn Eingang, Stützpunkt und Absprung in einer Linie liegen', () => {
    for (const absprung of [[0, -40, -110], [-40, -40, -170], eingang] as Haltung['ort'][]) {
      for (const t of zeitpunkte(0, 2.5)) {
        const { ort, drehung, streckung } = kommen(eingang, { ...links, absprung }, zeiten, t);
        expect([...ort, drehung, streckung].every(Number.isFinite), `bei ${t}`).toBe(true);
      }
    }
  });
});

describe('Weg hinaus (B-018)', () => {
  const hinaus = (seit: number, platz = links) => gehen(eingang, platz, zeiten, seit);

  test('beginnt auf dem Sitz und ist nach hinausgehen zur Tür hinaus', () => {
    expect(hinaus(0)).toEqual(sitzend(links));
    expect(hinaus(2 - BILD).sichtbar).toBe(true);
    for (const [k, wert] of hinaus(2 - 1e-7).ort.entries()) expect(wert).toBeCloseTo(eingang[k]!, 3);
    expect(hinaus(2).sichtbar).toBe(false);
    expect(hinaus(3600).sichtbar).toBe(false);
  });

  test('hüpft erst vom Hocker zum Absprungpunkt', () => {
    for (const [k, wert] of hinaus(0.5).ort.entries()) expect(wert).toBeCloseTo(links.absprung![k]!, 6);
  });

  test('springt nirgends, auch nicht beim Umdrehen', () => {
    for (const platz of [links, rechts]) {
      let vorher = hinaus(0, platz);
      for (const t of zeitpunkte(BILD, 2 - BILD)) {
        const jetzt = hinaus(t, platz);
        expect(Math.hypot(...jetzt.ort.map((wert, k) => wert - vorher.ort[k]!)), `Ort bei ${t}`).toBeLessThan(2.5);
        const dreht = (((jetzt.drehung - vorher.drehung) % 360) + 540) % 360;
        expect(Math.abs(dreht - 180), `Drehung bei ${t}`).toBeLessThan(6);
        vorher = jetzt;
      }
    }
  });

  test('schaut nach dem Umdrehen zur Tür', () => {
    for (const t of zeitpunkte(0.5, 2 - BILD)) expect(Math.abs(hinaus(t).drehung - 180), `bei ${t}`).toBeLessThanOrEqual(15);
  });

  test('sitzt ohne Absprungpunkt, bis er fort ist', () => {
    const platz = { ort: links.ort, drehung: links.drehung };
    expect(gehen(eingang, platz, zeiten, 1)).toEqual(sitzend(links));
    expect(gehen(eingang, platz, zeiten, 2).sichtbar).toBe(false);
  });
});
