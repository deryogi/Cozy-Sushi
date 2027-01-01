/**
 * Probebilder für `hinweise.test.ts`, läuft nur im Testbrowser und gehört nicht zum Spiel.
 * Baut die Szene `theke` mit ihrer Spiegelfläche und legt Hinweise und Werkstücke so darauf, wie die Architektur es
 * von `ansicht` verlangt („Vom Bildschirm in die Welt“).
 */
import { Box3, Group, Raycaster, Sphere, Vector2, Vector3 } from 'three';
import { baueModell, baueSzene, ladeModell, ladeSzene, palette, zuBildschirm } from '../engine/index.ts';
import type { Ort } from '../schema/index.ts';
import { erzeugeBuehne } from './buehne.ts';
import { erzeugeFuehrungsellipse, erzeugeHilfeHand, erzeugeMarkierung, erzeugeZielumriss, type Hinweis } from './hinweise.ts';
import { erzeugeSpiegelflaeche } from './spiegelflaeche.ts';
import { erzeugeVoxelmaterial } from './voxelmaterial.ts';

export const BREITE = 390;
export const HOEHE = 844;

/** `ort` in %B, `h` ist die Arbeitshöhe. Beim Werkstück steht der Fuß auf `fuss`, beim Hinweis auf `h`. */
export type Ding = { ort: Ort; h: number } & (
  | { art: 'stueck'; modell: string; fuss: number }
  | { art: 'ellipse'; breite: number; hoehe: number }
  | { art: 'umriss'; modelle: string[]; breite?: number }
  | { art: 'markierung' }
  | { art: 'hand' }
);
/** Ein hinzugefügter Hinweis: sichtbar, ausgeblendet über `visible` oder über die Deckung seines Materials. */
export type Zustand = 'sichtbar' | 'unsichtbar' | 'durchsichtig';
export type Unterschied = { anzahl: number; links: number; oben: number; rechts: number; unten: number };

const daten = ladeSzene('theke');
const canvas = document.querySelector('canvas')!;
const buehne = erzeugeBuehne(canvas, palette.farben[daten.hintergrund]!.farbe);
const material = erzeugeVoxelmaterial();
const modelle = baueSzene(daten, ladeModell, palette, material);
const tisch = new Group();
buehne.szene.add(modelle, tisch);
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
buehne.setzeGroesse(BREITE, HOEHE, 1);
kamera.updateMatrixWorld();
const umfang = new Box3().setFromObject(modelle).getBoundingSphere(new Sphere());
buehne.beleuchte(umfang.center, umfang.radius);

const strahl = new Raycaster();

/** Regel 1 und 2 der Architektur. */
function lege(gruppe: Group, ort: Ort, fuss: number, h: number): void {
  const [px, py] = zuBildschirm(ort, { breite: kamera.aspect, hoehe: 1 });
  strahl.setFromCamera(new Vector2((2 * px) / kamera.aspect - 1, 1 - 2 * py), kamera);
  const { origin, direction } = strahl.ray;
  const { x, z } = strahl.ray.at((h - origin.y) / direction.y, new Vector3());
  const e = (kamera.position.y - h) / kamera.position.y;
  const schraege = -kamera.position.dot(kamera.getWorldDirection(new Vector3())) / kamera.position.y;
  gruppe.position.set(x, fuss, z);
  gruppe.scale.set(e, 1, e * schraege);
}

function hinweis(ding: Exclude<Ding, { art: 'stueck' }>): Hinweis {
  if (ding.art === 'ellipse') return erzeugeFuehrungsellipse(ding.breite, ding.hoehe);
  if (ding.art === 'umriss') return erzeugeZielumriss(ding.modelle.map(ladeModell), ding.breite);
  return ding.art === 'markierung' ? erzeugeMarkierung() : erzeugeHilfeHand();
}

const lesen = new OffscreenCanvas(BREITE, HOEHE).getContext('2d', { willReadFrequently: true })!;
const bilder: Uint8ClampedArray[] = [];

/** Stellt nur diese Dinge auf die Theke, zeichnet und gibt die Nummer des Bilds zurück. */
export function bild(dinge: Ding[], zustand: Zustand = 'sichtbar'): number {
  tisch.clear();
  for (const ding of dinge) {
    const gruppe = new Group();
    if (ding.art === 'stueck') {
      gruppe.add(baueModell(ladeModell(ding.modell), palette, material));
      lege(gruppe, ding.ort, ding.fuss, ding.h);
    } else {
      const netz = hinweis(ding);
      netz.visible = zustand !== 'unsichtbar';
      if (zustand === 'durchsichtig') netz.material.opacity = 0;
      gruppe.add(netz);
      lege(gruppe, ding.ort, ding.h + 0.2, ding.h + 0.2);
    }
    tisch.add(gruppe);
  }
  buehne.zeichne();
  // Sofort lesen: Danach darf der Browser die Zeichenfläche leeren.
  lesen.drawImage(canvas, 0, 0);
  return bilder.push(lesen.getImageData(0, 0, BREITE, HOEHE).data) - 1;
}

/** Wo und wie viele Bildpunkte sich zwischen zwei Bildern unterscheiden, um mehr als `schwelle` von 255. */
export function unterschied(a: number, b: number, schwelle: number): Unterschied {
  const ergebnis = { anzahl: 0, links: BREITE, oben: HOEHE, rechts: 0, unten: 0 };
  for (let i = 0; i < BREITE * HOEHE; i++) {
    if (![0, 1, 2].some((k) => Math.abs(bilder[a]![4 * i + k]! - bilder[b]![4 * i + k]!) > schwelle)) continue;
    const [x, y] = [i % BREITE, Math.floor(i / BREITE)];
    ergebnis.anzahl++;
    ergebnis.links = Math.min(ergebnis.links, x);
    ergebnis.oben = Math.min(ergebnis.oben, y);
    ergebnis.rechts = Math.max(ergebnis.rechts, x + 1);
    ergebnis.unten = Math.max(ergebnis.unten, y + 1);
  }
  return ergebnis;
}

/**
 * Die Farbe eines Bilds dort, wo Punkte eines Hinweises erscheinen. `punkte` sind (x, z) in %B ab seinem Ursprung.
 * Der Hinweis selbst muss in diesem Bild nicht liegen.
 */
export function farben(nummer: number, ding: Ding, punkte: [number, number][]): [number, number, number][] {
  const gruppe = new Group();
  lege(gruppe, ding.ort, ding.h + 0.2, ding.h + 0.2);
  gruppe.updateMatrixWorld(true);
  return punkte.map(([x, z]) => {
    const p = gruppe.localToWorld(new Vector3(x, 0, z)).project(kamera);
    const i = 4 * (Math.floor(((1 - p.y) / 2) * HOEHE) * BREITE + Math.floor(((p.x + 1) / 2) * BREITE));
    return [bilder[nummer]![i]!, bilder[nummer]![i + 1]!, bilder[nummer]![i + 2]!];
  });
}
