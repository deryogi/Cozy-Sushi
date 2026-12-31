/**
 * Probebild für `voxelmaterial.test.ts`, läuft nur im Testbrowser und gehört nicht zum Spiel.
 * Dasselbe Netz einmal mit dem gewöhnlichen Material von three.js je Farbe (Vorbild)
 * und einmal als ein Netz mit dem Voxelmaterial.
 */
import { BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { erzeugeBuehne } from './buehne.ts';
import { erzeugeVoxelmaterial } from './voxelmaterial.ts';

const BREITE = 480;
const HOEHE = 360;

type Oberflaeche = { farbe: string; rauheit: number; metall: number; leuchten: number; woelbung: number };
/** Ein Quader aus Voxeln, Maße in Welteinheiten, `ecke` ist links unten hinten. */
type Quader = Oberflaeche & { ecke: [number, number, number]; groesse: [number, number, number] };

/** Je Eigenschaft mindestens ein Quader, an dem man sie sieht. */
const QUADER: Quader[] = [
  { farbe: '#f2784b', rauheit: 0.18, metall: 0, leuchten: 0, woelbung: 0.035, ecke: [-18, 0, -12], groesse: [12, 4, 12] },
  { farbe: '#2a1006', rauheit: 0.03, metall: 0, leuchten: 0, woelbung: 0.08, ecke: [-6, 0, -12], groesse: [12, 2, 12] },
  { farbe: '#c3c9d0', rauheit: 0.2, metall: 1, leuchten: 0, woelbung: 0, ecke: [6, 0, -12], groesse: [12, 6, 12] },
  { farbe: '#ffb04a', rauheit: 0.8, metall: 0, leuchten: 1.15, woelbung: 0, ecke: [-14, 0, 4], groesse: [3, 3, 3] },
  { farbe: '#e39a4f', rauheit: 0.85, metall: 0, leuchten: 0, woelbung: 0, ecke: [-6, 0, 0], groesse: [12, 3, 12] },
  { farbe: '#2f5d73', rauheit: 0.18, metall: 0, leuchten: 0, woelbung: 0.012, ecke: [6, 0, 0], groesse: [12, 5, 12] },
];

type Flaeche = { ecken: Vector3[]; normale: Vector3 };

/** Die sechs Seiten eines Quaders, in Rechtecke der Kantenlänge `schritt` geteilt. */
function flaechen({ ecke, groesse }: Quader, schritt: number): Flaeche[] {
  const ergebnis: Flaeche[] = [];
  for (const achse of [0, 1, 2]) {
    const [u, v] = [(achse + 1) % 3, (achse + 2) % 3];
    for (const richtung of [1, -1]) {
      const normale = new Vector3().setComponent(achse, richtung);
      const breite = Math.min(schritt, groesse[u]!);
      const hoehe = Math.min(schritt, groesse[v]!);
      for (let a = 0; a < groesse[u]!; a += breite) {
        for (let b = 0; b < groesse[v]!; b += hoehe) {
          const punkt = (du: number, dv: number): Vector3 =>
            new Vector3(...ecke)
              .setComponent(achse, ecke[achse]! + (richtung > 0 ? groesse[achse]! : 0))
              .setComponent(u, ecke[u]! + a + du)
              .setComponent(v, ecke[v]! + b + dv);
          const ecken = [punkt(0, 0), punkt(breite, 0), punkt(breite, hoehe), punkt(0, hoehe)];
          if (richtung < 0) ecken.reverse();
          ergebnis.push({ ecken, normale });
        }
      }
    }
  }
  return ergebnis;
}

type Werte = Record<string, { groesse: number; je: (quader: Quader, flaeche: Flaeche, ecke: Vector3) => number[] }>;

function geometrie(quader: Quader[], schritt: number, werte: Werte): BufferGeometry {
  const listen = Object.entries(werte).map(([name, wert]) => ({ name, ...wert, zahlen: [] as number[] }));
  const index: number[] = [];
  let anzahl = 0;
  for (const einer of quader) {
    for (const flaeche of flaechen(einer, schritt)) {
      for (const ecke of flaeche.ecken) for (const liste of listen) liste.zahlen.push(...liste.je(einer, flaeche, ecke));
      index.push(anzahl, anzahl + 1, anzahl + 2, anzahl, anzahl + 2, anzahl + 3);
      anzahl += 4;
    }
  }
  const ergebnis = new BufferGeometry();
  for (const liste of listen) ergebnis.setAttribute(liste.name, new Float32BufferAttribute(liste.zahlen, liste.groesse));
  ergebnis.setIndex(index);
  return ergebnis;
}

function mitSchatten(netz: Mesh): Mesh {
  netz.castShadow = true;
  netz.receiveShadow = true;
  return netz;
}

/** Ein Netz und ein gewöhnliches Material je Farbe, die Wölbung schon in die Normalen gerechnet. */
function vorbild(): Group {
  const gruppe = new Group();
  for (const quader of QUADER) {
    const netz = geometrie([quader], 1, {
      position: { groesse: 3, je: (_, __, ecke) => ecke.toArray() },
      normal: {
        groesse: 3,
        je: (q, { normale }, ecke) => new Vector3(ecke.x, 0, ecke.z).multiplyScalar(q.woelbung).add(normale).normalize().toArray(),
      },
    });
    const material = new MeshStandardMaterial({
      color: quader.farbe,
      roughness: quader.rauheit,
      metalness: quader.metall,
      emissive: quader.farbe,
      emissiveIntensity: quader.leuchten,
    });
    gruppe.add(mitSchatten(new Mesh(netz, material)));
  }
  return gruppe;
}

function voxelnetz(schritt: number, material: MeshStandardMaterial): Mesh {
  const netz = geometrie(QUADER, schritt, {
    position: { groesse: 3, je: (_, __, ecke) => ecke.toArray() },
    normal: { groesse: 3, je: (_, { normale }) => normale.toArray() },
    color: { groesse: 3, je: (q) => new Color(q.farbe).toArray() },
    eigen: { groesse: 4, je: (q) => [q.rauheit, q.metall, q.leuchten, q.woelbung] },
  });
  return mitSchatten(new Mesh(netz, material));
}

export type Abweichung = {
  /** Größter Unterschied eines Farbkanals, 0 bis 255. */
  groesste: number;
  /** Anteil der Bildpunkte, die sich um mehr als 3 Stufen unterscheiden. */
  anteil: number;
};
export type Ergebnis = {
  farbenImVorbild: number;
  jeVoxel: Abweichung;
  verschmolzen: Abweichung;
  kopie: Abweichung;
  bilder: Record<string, string>;
};

export function vergleiche(): Ergebnis {
  const canvas = document.querySelector('canvas')!;
  const buehne = erzeugeBuehne(canvas, '#1d1512');
  buehne.setzeGroesse(BREITE, HOEHE, 1);
  buehne.kamera.fov = 30;
  buehne.kamera.position.set(22, 46, 52);
  buehne.kamera.lookAt(0, 0, 0);
  buehne.beleuchte(new Vector3(), 24);

  const lesen = new OffscreenCanvas(BREITE, HOEHE).getContext('2d', { willReadFrequently: true })!;
  const bilder: Record<string, string> = {};
  const foto = (name: string, inhalt: Group | Mesh): Uint8ClampedArray => {
    buehne.szene.add(inhalt);
    buehne.zeichne();
    // Sofort lesen: Danach darf der Browser die Zeichenfläche leeren.
    lesen.drawImage(canvas, 0, 0);
    bilder[name] = canvas.toDataURL();
    buehne.szene.remove(inhalt);
    return lesen.getImageData(0, 0, BREITE, HOEHE).data;
  };

  const soll = foto('vorbild', vorbild());
  const abweichung = (ist: Uint8ClampedArray): Abweichung => {
    let groesste = 0;
    let verschieden = 0;
    for (let i = 0; i < soll.length; i += 4) {
      const hier = Math.max(...[0, 1, 2].map((k) => Math.abs(soll[i + k]! - ist[i + k]!)));
      groesste = Math.max(groesste, hier);
      if (hier > 3) verschieden++;
    }
    return { groesste, anteil: verschieden / (BREITE * HOEHE) };
  };
  const farben = new Set<number>();
  for (let i = 0; i < soll.length; i += 4) farben.add((soll[i]! << 16) | (soll[i + 1]! << 8) | soll[i + 2]!);

  const material = erzeugeVoxelmaterial();
  return {
    farbenImVorbild: farben.size,
    jeVoxel: abweichung(foto('je-voxel', voxelnetz(1, material))),
    verschmolzen: abweichung(foto('verschmolzen', voxelnetz(Infinity, material))),
    kopie: abweichung(foto('kopie', voxelnetz(Infinity, material.clone()))),
    bilder,
  };
}
