import { Box3, Sphere, Vector3 } from 'three';
import { baueSzene, ladeModell, ladeSzene, palette } from '../engine/index.ts';
import { type Buehne, erzeugeBuehne, erzeugeSpiegelflaeche, erzeugeVoxelmaterial } from '../grafik/index.ts';

/** Baut eine Szenendatei vollständig auf: Modelle, Kamera, Licht, Spiegelflächen. */
export function stelleSzeneAuf(canvas: HTMLCanvasElement, id: string): Buehne {
  const daten = ladeSzene(id);
  const hintergrund = palette.farben[daten.hintergrund];
  if (!hintergrund) throw new Error(`Farbe "${daten.hintergrund}" fehlt in assets/palette.json`);

  const buehne = erzeugeBuehne(canvas, hintergrund.farbe);
  const modelle = baueSzene(daten, ladeModell, palette, erzeugeVoxelmaterial());
  buehne.szene.add(modelle);
  for (const flaeche of daten.spiegelflaechen) {
    const spiegel = erzeugeSpiegelflaeche(flaeche.breite, flaeche.tiefe, flaeche.staerke);
    spiegel.position.set(...flaeche.ort);
    buehne.szene.add(spiegel);
  }

  buehne.kamera.position.set(...daten.kamera.ort);
  buehne.kamera.fov = daten.kamera.bildwinkel;
  buehne.kamera.near = 1;
  buehne.kamera.far = 2000;
  buehne.kamera.lookAt(new Vector3(...daten.kamera.ziel));

  const umfang = new Box3().setFromObject(modelle).getBoundingSphere(new Sphere());
  buehne.beleuchte(umfang.center, umfang.radius);
  return buehne;
}
