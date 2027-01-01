/** Der Schnitt, der unter dem Finger entsteht (Design 2.3): ein dunkler Spalt auf dem Block, so weit wie überstrichen. */
import { BoxGeometry, Color, Group, Mesh, MeshBasicMaterial, type PerspectiveCamera, type Scene } from 'three';
import { palette } from '../engine/index.ts';
import { type Inhalte, lage, type Spielstand } from '../schema/index.ts';
import { zutatVon } from './lager.ts';
import { inDieWelt, streckung } from './umrechnung.ts';
import { zwischen } from './weg.ts';

/** Breite des Spalts in %B. Er liegt eben auf dem Block, nur so hoch, dass nichts flimmert. */
const SPALT = { breite: 1, hoehe: 0.3 };

/** `arbeitshoehe` ist die Oberseite des Blocks. */
export function erzeugeSchnitt(szene: Scene, kamera: PerspectiveCamera, inhalte: Inhalte) {
  const lager = new Group();
  lager.name = 'schnitt';
  szene.add(lager);
  const spalt = new Mesh(new BoxGeometry(1, SPALT.hoehe, 1), new MeshBasicMaterial({ color: new Color(palette.farben['nacht']!.farbe) }));
  spalt.name = 'spalt';
  const gruppe = new Group().add(spalt);

  return (stand: Readonly<Spielstand>, arbeitshoehe: number): void => {
    lager.clear();
    const { geholt } = stand;
    const linie = geholt ? zutatVon(inhalte, geholt.zutat)?.schneiden?.linie : undefined;
    if (lage(stand) !== 'geholt' || !geholt?.angeschnitten || !linie) return;
    const { messVon, messBis } = linie;
    const [ax, ay] = zwischen(messVon, messBis, geholt.angeschnitten.von);
    const [bx, by] = zwischen(messVon, messBis, geholt.angeschnitten.bis);
    const laenge = Math.hypot(bx - ax, by - ay);
    const { x, z } = inDieWelt(kamera, [(ax + bx) / 2, (ay + by) / 2], arbeitshoehe);
    gruppe.position.set(x, arbeitshoehe, z);
    gruppe.scale.set(...streckung(kamera, arbeitshoehe));
    // Nach hinten ist im Raum −z, die Länge liegt in z.
    spalt.scale.set(SPALT.breite, 1, laenge);
    spalt.rotation.y = laenge > 0 ? Math.atan2(bx - ax, -(by - ay)) : 0;
    lager.add(gruppe);
  };
}
