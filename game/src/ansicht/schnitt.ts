/**
 * Der Schnitt, der unter dem Finger entsteht (Design 2.3): ein dunkler Spalt auf dem Block, so weit wie überstrichen.
 * Wo noch etwas fehlt, sitzt am erreichten Ende ein heller Punkt: Dort geht es weiter.
 */
import { BoxGeometry, Color, CylinderGeometry, Group, Mesh, MeshBasicMaterial, type PerspectiveCamera, type Scene } from 'three';
import { palette } from '../engine/index.ts';
import { type Inhalte, lage, type Linie, type Linienstand, type Ort, type Spielstand } from '../schema/index.ts';
import { offen } from './aufstellung.ts';
import { zutatVon } from './lager.ts';
import { inDieWelt, streckung } from './umrechnung.ts';
import { TOLERANZ } from './werte.ts';
import { zwischen } from './weg.ts';

/** Breite des Spalts in %B. Er liegt eben auf dem Block, nur so hoch, dass nichts flimmert. */
const SPALT = { breite: 1.4, hoehe: 0.3 };
/** Durchmesser des Punkts in %B, innen hell und darum dunkel gerandet. */
const PUNKT = { hell: 3, rand: 4.4 };

/**
 * Wie weit auf der Messstrecke geschnitten ist (0 ist `messVon`). Ist ein Ende der Messstrecke erreicht, reicht der
 * Schnitt dort bis ans Ende der sichtbaren Linie. `offen` nennt die Enden, an denen noch etwas fehlt.
 */
export function schnittBis({ von, bis, messVon, messBis }: Linie, stand: Linienstand) {
  /** Wie weit ein Ort auf der Messstrecke liegt. */
  const [mx, my] = [messBis[0] - messVon[0], messBis[1] - messVon[1]];
  const anteil = ([x, y]: Ort) => ((x - messVon[0]) * mx + (y - messVon[1]) * my) / (mx * mx + my * my);
  const obenOffen = stand.von > TOLERANZ;
  const untenOffen = stand.bis < 1 - TOLERANZ;
  return {
    von: obenOffen ? stand.von : anteil(von),
    bis: untenOffen ? stand.bis : anteil(bis),
    offen: [...(untenOffen ? [stand.bis] : []), ...(obenOffen ? [stand.von] : [])],
    anteil,
  };
}

/** Woran gerade geschnitten wird, an der geholten Zutat oder an der Rolle. null, wenn nicht oder noch nicht. */
export function laufenderSchnitt(stand: Readonly<Spielstand>, inhalte: Inhalte): { linie: Linie; stand: Linienstand } | null {
  const { geholt, durchgang } = stand;
  if (lage(stand) === 'geholt') {
    const linie = zutatVon(inhalte, geholt!.zutat)?.schneiden?.linie;
    return linie && geholt!.angeschnitten ? { linie, stand: geholt!.angeschnitten } : null;
  }
  const handgriff = lage(stand) === 'handgriff' ? offen(stand, inhalte)?.handgriff : undefined;
  const zwischenstand = durchgang?.zwischenstand;
  if (handgriff?.geste !== 'linie' || zwischenstand?.geste !== 'linie' || !zwischenstand.angeschnitten) return null;
  const linie = handgriff.schnitte[zwischenstand.abstaende.length]?.linie;
  return linie ? { linie, stand: zwischenstand.angeschnitten } : null;
}

/** `arbeitshoehe` ist die Oberseite dessen, was geschnitten wird. `getragen`: Es hängt gerade am Finger. */
export function erzeugeSchnitt(szene: Scene, kamera: PerspectiveCamera, inhalte: Inhalte) {
  const lager = new Group();
  lager.name = 'schnitt';
  szene.add(lager);
  const farbe = (name: string) => new MeshBasicMaterial({ color: new Color(palette.farben[name]!.farbe) });
  const [dunkel, hell] = [farbe('nacht'), farbe('porzellan-rand')];
  const netz = (name: string, geometrie: BoxGeometry | CylinderGeometry, material: MeshBasicMaterial) => {
    const ergebnis = new Mesh(geometrie, material);
    ergebnis.name = name;
    return ergebnis;
  };
  const spalt = netz('spalt', new BoxGeometry(1, SPALT.hoehe, 1), dunkel);
  const spaltGruppe = new Group().add(spalt);
  const scheibe = (durchmesser: number, hoehe: number) => new CylinderGeometry(durchmesser / 2, durchmesser / 2, hoehe, 16);
  const rand = scheibe(PUNKT.rand, SPALT.hoehe * 2);
  const kern = scheibe(PUNKT.hell, SPALT.hoehe * 3);
  // Zwei Enden kann es geben, wenn mitten auf der Linie begonnen wurde.
  const punkte = [0, 1].map(() => new Group().add(netz('rand', rand, dunkel), netz('punkt', kern, hell)));

  return (stand: Readonly<Spielstand>, arbeitshoehe: number, getragen = false): void => {
    lager.clear();
    const schnitt = getragen ? null : laufenderSchnitt(stand, inhalte);
    if (!schnitt) return;
    const { linie } = schnitt;
    const { von, bis, offen: enden } = schnittBis(linie, schnitt.stand);
    const auf = (anteil: number) => zwischen(linie.messVon, linie.messBis, anteil);
    const lege = (gruppe: Group, ort: Ort) => {
      const { x, z } = inDieWelt(kamera, ort, arbeitshoehe);
      gruppe.position.set(x, arbeitshoehe, z);
      gruppe.scale.set(...streckung(kamera, arbeitshoehe));
      lager.add(gruppe);
    };
    const [[ax, ay], [bx, by]] = [auf(von), auf(bis)];
    const laenge = Math.hypot(bx - ax, by - ay);
    // Nach hinten ist im Raum −z, die Länge liegt in z.
    spalt.scale.set(SPALT.breite, 1, laenge);
    spalt.rotation.y = laenge > 0 ? Math.atan2(bx - ax, -(by - ay)) : 0;
    lege(spaltGruppe, [(ax + bx) / 2, (ay + by) / 2]);
    enden.forEach((anteil, i) => lege(punkte[i]!, auf(anteil)));
  };
}
