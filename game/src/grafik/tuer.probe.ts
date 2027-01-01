/**
 * Probebilder für `tuer.test.ts`, läuft nur im Testbrowser und gehört nicht zum Spiel.
 * Baut die Szene `theke` mit einem einzigen Gast und misst, was von ihm in der Tür zu sehen ist.
 */
import { Box3, MathUtils, Sphere, Vector3 } from 'three';
import { baueModell, baueSzene, ladeModell, ladeSzene, palette } from '../engine/index.ts';
import { erzeugeBuehne } from './buehne.ts';
import { erzeugeSpiegelflaeche } from './spiegelflaeche.ts';
import { erzeugeVoxelmaterial, OEFFNUNG, TUER } from './voxelmaterial.ts';

const BREITE = 390;
const HOEHE = 844;
/** Ab so vielen Stufen von 255 Abstand zum Bild ohne Gast gilt ein Bildpunkt als Figur. */
const SICHTBAR = 10;

export type Lage = { ort: [number, number, number]; drehung: number; streckung: number };
export type Messung = {
  /** Summe der Abstände zum Bild ohne Gast: wie viel von ihm zu sehen ist und wie deutlich. */
  deutlichkeit: number;
  /** Bildpunkte, die sich sichtbar abheben. */
  flaeche: number;
  /** Anteil davon im größten zusammenhängenden Stück. */
  zusammen: number;
  /** Größter Abstand eines einzelnen Bildpunkts zum Bild ohne Gast, in Stufen. */
  hellste: number;
};

/** Anzahl der Bildpunkte im größten Stück, das über Kanten und Ecken zusammenhängt. */
function groesstesStueck(maske: Uint8Array, breite: number): number {
  let groesstes = 0;
  for (let start = 0; start < maske.length; start++) {
    if (!maske[start]) continue;
    maske[start] = 0;
    const offen = [start];
    let anzahl = 0;
    while (offen.length) {
      const i = offen.pop()!;
      anzahl++;
      const x = i % breite;
      for (const dy of [-breite, 0, breite]) {
        for (const dx of [-1, 0, 1]) {
          const j = i + dy + dx;
          if (x + dx < 0 || x + dx >= breite || !maske[j]) continue;
          maske[j] = 0;
          offen.push(j);
        }
      }
    }
    groesstes = Math.max(groesstes, anzahl);
  }
  return groesstes;
}

/** Je Lage eine Messung an der Öffnung der Tür. */
export function miss(art: string, lagen: Lage[]): Messung[] {
  const daten = ladeSzene('theke');
  const canvas = document.querySelector('canvas')!;
  const buehne = erzeugeBuehne(canvas, palette.farben[daten.hintergrund]!.farbe);
  const material = erzeugeVoxelmaterial();
  const modelle = baueSzene(daten, ladeModell, palette, material);
  const gast = baueModell(ladeModell(art), palette, material);
  buehne.szene.add(modelle, gast);
  for (const { ort, breite, tiefe, staerke } of daten.spiegelflaechen) {
    const spiegel = erzeugeSpiegelflaeche(breite, tiefe, staerke);
    spiegel.position.set(...ort);
    buehne.szene.add(spiegel);
  }
  const { kamera } = buehne;
  kamera.position.set(...daten.kamera.ort);
  kamera.fov = daten.kamera.bildwinkel;
  kamera.near = 1;
  kamera.far = 2000;
  kamera.lookAt(new Vector3(...daten.kamera.ziel));
  // Gleich nachziehen: Der Ausschnitt unten wird vor dem ersten Bild gerechnet.
  kamera.updateMatrixWorld();
  buehne.setzeGroesse(BREITE, HOEHE, 1);
  const umfang = new Box3().setFromObject(modelle).getBoundingSphere(new Sphere());
  buehne.beleuchte(umfang.center, umfang.radius);

  // Der Ausschnitt: die Öffnung zwischen den Pfosten, von oben bis auf den Boden davor.
  const tuer = modelle.getObjectByName(TUER)!.position;
  const ecken = [-1, 1].flatMap((seite) =>
    [
      [0, -2],
      [OEFFNUNG.hoehe, -2],
      [0, OEFFNUNG.hell],
    ].map(([y, z]) => new Vector3(seite * OEFFNUNG.halbeBreite, y!, z!).add(tuer).project(kamera)),
  );
  const inX = ecken.map((ecke) => Math.round(((ecke.x + 1) / 2) * BREITE));
  const inY = ecken.map((ecke) => Math.round(((1 - ecke.y) / 2) * HOEHE));
  const [links, oben] = [Math.min(...inX), Math.min(...inY)];
  const [breite, hoehe] = [Math.max(...inX) - links, Math.max(...inY) - oben];

  const lesen = new OffscreenCanvas(BREITE, HOEHE).getContext('2d', { willReadFrequently: true })!;
  const foto = (): Uint8ClampedArray => {
    buehne.zeichne();
    // Sofort lesen: Danach darf der Browser die Zeichenfläche leeren.
    lesen.drawImage(canvas, 0, 0);
    return lesen.getImageData(links, oben, breite, hoehe).data;
  };

  gast.visible = false;
  foto();
  const leer = foto();
  gast.visible = true;
  return lagen.map(({ ort, drehung, streckung }) => {
    gast.position.set(...ort);
    gast.rotation.y = MathUtils.degToRad(drehung);
    const quer = 1 - (streckung - 1) / 2;
    gast.scale.set(quer, streckung, quer);
    const bild = foto();
    const maske = new Uint8Array(breite * hoehe);
    let deutlichkeit = 0;
    let flaeche = 0;
    let hellste = 0;
    for (let i = 0; i < maske.length; i++) {
      const abstand = Math.max(...[0, 1, 2].map((k) => Math.abs(bild[4 * i + k]! - leer[4 * i + k]!)));
      deutlichkeit += abstand;
      hellste = Math.max(hellste, abstand);
      if (abstand > SICHTBAR) {
        maske[i] = 1;
        flaeche++;
      }
    }
    return { deutlichkeit, flaeche, zusammen: flaeche ? groesstesStueck(maske, breite) / flaeche : 1, hellste };
  });
}
