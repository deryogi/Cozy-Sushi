import { Box3, Sphere, Vector3 } from 'three';
import { baueSzene, inhalte, ladeModell, ladeSzene, palette } from '../engine/index.ts';
import { type Buehne, erzeugeBuehne, erzeugeSpiegelflaeche, erzeugeVoxelmaterial } from '../grafik/index.ts';
import { type Gaestebuehne, stelleGaesteAuf } from './gaeste.ts';

/**
 * Baut eine Szenendatei vollständig auf: Modelle, Gäste auf ihren Plätzen, Kamera, Licht, Spiegelflächen.
 * `zeigeGaeste` stellt die Gäste nach dem Spielstand hin, `zeigeAuftritt` nur für den Bild-Befehl in die Haltung
 * `sekunden` nach dem ersten Bild. Vor beidem sitzen sie.
 */
export function stelleSzeneAuf(
  canvas: HTMLCanvasElement,
  id: string,
): Buehne & Gaestebuehne & { zeigeAuftritt(sekunden: number): void } {
  const daten = ladeSzene(id);
  const hintergrund = palette.farben[daten.hintergrund];
  if (!hintergrund) throw new Error(`Farbe "${daten.hintergrund}" fehlt in assets/palette.json`);

  const buehne = erzeugeBuehne(canvas, hintergrund.farbe);
  const material = erzeugeVoxelmaterial();
  const modelle = baueSzene(daten, ladeModell, palette, material);
  // Die sitzenden Gäste zählen mit, wenn unten Licht und Schatten ausgerichtet werden.
  const gaeste = stelleGaesteAuf(daten, inhalte.balancing.gaeste, material);
  for (const netz of gaeste.netze) modelle.add(netz);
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
  const { zeige: zeigeAuftritt, zeigeGaeste, sitzprobe } = gaeste;
  return Object.assign(buehne, { zeigeAuftritt, zeigeGaeste, sitzprobe });
}
