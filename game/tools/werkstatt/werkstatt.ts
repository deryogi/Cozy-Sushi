import { Box3, MathUtils, Sphere, Vector3 } from 'three';
import { stelleSzeneAuf } from '../../src/ansicht/index.ts';
import { baueModell, ladeModell, palette } from '../../src/engine/index.ts';
import { type Buehne, erzeugeBuehne, erzeugeVoxelmaterial } from '../../src/grafik/index.ts';

/** Zeigt ein einzelnes Modell formatfüllend, mit derselben Beleuchtung wie im Spiel. */
function stelleModellAuf(canvas: HTMLCanvasElement, id: string, drehung: number, neigung: number): Buehne {
  const buehne = erzeugeBuehne(canvas, '#6f675f');
  const modell = baueModell(ladeModell(id), palette, erzeugeVoxelmaterial());
  buehne.szene.add(modell);

  const umfang = new Box3().setFromObject(modell).getBoundingSphere(new Sphere());
  buehne.beleuchte(umfang.center, umfang.radius);

  const bildwinkel = 30;
  const schmaleSeite = Math.min(1, window.innerWidth / window.innerHeight);
  const abstand = (umfang.radius * 1.1) / Math.sin(MathUtils.degToRad(bildwinkel / 2)) / schmaleSeite;
  const richtung = new Vector3().setFromSphericalCoords(
    abstand,
    MathUtils.degToRad(90 - neigung),
    MathUtils.degToRad(drehung),
  );
  buehne.kamera.fov = bildwinkel;
  buehne.kamera.near = abstand / 100;
  buehne.kamera.far = abstand * 10;
  buehne.kamera.position.copy(umfang.center).add(richtung);
  buehne.kamera.lookAt(umfang.center);
  return buehne;
}

/** Zeigt eine Szene wie im Spiel, `zeit` Sekunden nach dem ersten Bild. Ohne Angabe (`null`) sitzen die Gäste. */
function stelleSzeneMitZeitAuf(canvas: HTMLCanvasElement, id: string, zeit: string | null): Buehne {
  const buehne = stelleSzeneAuf(canvas, id);
  if (zeit !== null) buehne.zeigeAuftritt(Number(zeit));
  return buehne;
}

const auftrag = new URLSearchParams(location.search);
const canvas = document.querySelector('canvas')!;
const szene = auftrag.get('szene');
const buehne = szene
  ? stelleSzeneMitZeitAuf(canvas, szene, auftrag.get('zeit'))
  : stelleModellAuf(canvas, auftrag.get('modell')!, Number(auftrag.get('drehung')), Number(auftrag.get('neigung')));

buehne.setzeGroesse(window.innerWidth, window.innerHeight, window.devicePixelRatio);
buehne.zeichne();
requestAnimationFrame(() => {
  buehne.zeichne();
  document.body.dataset['fertig'] = JSON.stringify(buehne.messwerte());
});
