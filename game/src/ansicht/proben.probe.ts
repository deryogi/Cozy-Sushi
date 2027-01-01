/**
 * Nur für die Tests der Ansicht, nicht Teil des Spiels: Spielstände von Hand, Modelle in den Maßen aus
 * Design 2.4 und die Kamera der Szene `theke`, dazu das Messen durch diese Kamera.
 */
import { Box3, MathUtils, type Mesh, type Object3D, PerspectiveCamera, Vector3 } from 'three';
import { ladeModell, ladeSzene, zuBildschirm, zuFlaeche } from '../engine/index.ts';
import { type Modell, type Note, type Ort, Spielstand } from '../schema/index.ts';

type Fertig = NonNullable<Spielstand['durchgang']>['handgriffe'][number];

const handgriff = (note: Note, versatz: Ort = [0, 0]): Fertig => ({ von: 'spieler', note, versatz });
const FERTIG = [handgriff('sauber'), handgriff('ordentlich', [1, 0]), handgriff('sauber'), handgriff('ordentlich', [0, -1])];

const leer: Spielstand = {
  version: 1,
  zufall: 1,
  tellerzaehler: 0,
  zuletztServiert: null,
  plaetze: [],
  durchgang: null,
  vorDemChef: null,
  ablauf: null,
  ablage: [],
  bekannteRezepte: [],
  kenntAblage: false,
};

/** Durch das Schema geschickt: Ein Stand, den es im Spiel nicht geben kann, fällt sofort auf. */
const stand = (teile: Partial<Spielstand>): Spielstand => Spielstand.parse({ ...leer, ...teile });

const durchgang = (handgriffe: Fertig[], zwischenstand: NonNullable<Spielstand['durchgang']>['zwischenstand'] = null) =>
  stand({ durchgang: { rezept: 'lachs-nigiri', handgriffe, zwischenstand, seit: 0 } });

const abgelegt = (ort?: Ort) => (ort ? ({ geste: 'ablegen', ort } as const) : null);

const vorDemChef = (ablauf: Spielstand['ablauf'], handgriffe: Fertig[] = FERTIG) =>
  stand({
    vorDemChef: { rezept: 'lachs-nigiri', stuecke: 1, handgriffe, qualitaet: 88, stufe: 'schoener-teller', blueten: 2 },
    ablauf,
  });

const gekreist = (winkel: number, drehung: number) => ({ geste: 'kreisen', winkel, drehung, abstandssumme: 0, strecke: 1 }) as const;
const getippt = (abstaende: (number | null)[]) => ({ geste: 'tippen', abstaende }) as const;

/** Derselbe Stand im Übergang zu seinem offenen Handgriff. */
export const uebergang = (davor: Spielstand, seit: number): Spielstand => stand({ ...davor, ablauf: { art: 'uebergang', seit } });

export const STAENDE = {
  frei: () => stand({}),
  formen: (winkel?: number, drehung = winkel) => durchgang([], winkel === undefined ? null : gekreist(winkel, drehung!)),
  auflegen: (ort?: Ort, note: Note = 'sauber') => durchgang([handgriff(note)], abgelegt(ort)),
  andruecken: (versatz: Ort = [0, 0], abstaende?: (number | null)[], note: Note = 'sauber') =>
    durchgang([handgriff(note), handgriff('ordentlich', versatz)], abstaende ? getippt(abstaende) : null),
  anrichten: (ort?: Ort) => durchgang(FERTIG.slice(0, 3), abgelegt(ort)),
  blueten: () => vorDemChef({ art: 'blueten', seit: 0.5 }),
  zumRuheplatz: () => vorDemChef({ art: 'zumRuheplatz', seit: 0 }),
  bereit: (versatz: Ort = [0, 0]) => vorDemChef(null, [...FERTIG.slice(0, 3), handgriff('ordentlich', versatz)]),
  tellerHinaus: () => stand({ ablauf: { art: 'tellerHinaus', seit: 0 } }),
};

/** Ein voller Quader aus Voxeln der Kantenlänge 1. */
export const quader = (id: string, breite: number, hoehe: number, tiefe: number, farbe = 'reis'): Modell => ({
  id,
  voxel: 1,
  farben: { q: farbe },
  schichten: Array.from({ length: hoehe }, () => Array.from({ length: tiefe }, () => 'q'.repeat(breite))),
});

/** Breite × Höhe × Tiefe nach Design 2.4, als Quader unabhängig vom Aussehen der Modelle. */
const MASSE: Record<string, [number, number, number]> = {
  reishaeufchen: [34, 10, 30],
  'reisballen-sauber': [32, 10, 16],
  'reisballen-ordentlich': [32, 10, 16],
  'reisballen-eigenwillig': [32, 10, 16],
  lachsscheibe: [34, 4, 16],
};

/** Wie `ladeModell`, Reis und Scheibe aber als Quader in ihren Maßen. */
export const designModell = (id: string): Modell => (MASSE[id] ? quader(id, ...MASSE[id]) : ladeModell(id));

export const szene = ladeSzene('theke');

/** Die Kamera des Spiels, so wie `stelleSzeneAuf` sie stellt. */
export function kameraFuer(breite = 390, hoehe = 844): PerspectiveCamera {
  const kamera = new PerspectiveCamera(szene.kamera.bildwinkel, breite / hoehe, 1, 2000);
  kamera.position.set(...szene.kamera.ort);
  kamera.lookAt(new Vector3(...szene.kamera.ziel));
  kamera.updateMatrixWorld();
  return kamera;
}

/**
 * Dieselbe Kamera, wie B-075 sie stellen soll: fester waagerechter Bildwinkel, der Bildausschnitt versetzt, bis der
 * Punkt (0, 0, 0) in der Mitte der Arbeitsfläche liegt. Für diese Kamera gilt die Kontrolltabelle der Architektur.
 */
export function kameraNachB075(breite = 390, hoehe = 844): PerspectiveCamera {
  const kamera = kameraFuer(breite, hoehe);
  kamera.fov = MathUtils.radToDeg(2 * Math.atan(Math.tan(MathUtils.degToRad(14.08 / 2)) / kamera.aspect));
  kamera.updateProjectionMatrix();
  const heute = ((1 - new Vector3().project(kamera).y) / 2) * hoehe;
  kamera.setViewOffset(breite, hoehe, 0, heute - zuBildschirm([0, 0], { breite, hoehe })[1], breite, hoehe);
  return kamera;
}

/** Wo ein Punkt der Welt auf dem Bildschirm erscheint, in %B. Gerechnet über die Kamera und `zuFlaeche` aus `engine`. */
export function aufDemBild(punkt: Vector3, kamera: PerspectiveCamera): Ort {
  kamera.updateMatrixWorld();
  const { x, y } = punkt.clone().project(kamera);
  const bildschirm = { breite: kamera.aspect, hoehe: 1 };
  return zuFlaeche(((x + 1) / 2) * bildschirm.breite, (1 - y) / 2, bildschirm);
}

export const kasten = (ding: Object3D): Box3 => new Box3().setFromObject(ding, true);

/** Wo die Mitte der Oberseite eines Werkstücks erscheint: der Fußpunkt seiner Mitte, auf seiner Arbeitshöhe. */
export const mitteImBild = (werkstueck: Object3D, kamera: PerspectiveCamera): Ort =>
  aufDemBild(new Vector3(werkstueck.position.x, kasten(werkstueck).max.y, werkstueck.position.z), kamera);

/** Wie weit die Oberseite eines Netzes oder Werkstücks im Bild reicht, in %B, aus seinen höchsten Ecken. */
export function oberseite(ding: Object3D, kamera: PerspectiveCamera) {
  ding.updateMatrixWorld(true);
  const oben = kasten(ding).max.y;
  const punkte: Ort[] = [];
  ding.traverse((teil) => {
    const ecken = (teil as Mesh).geometry?.getAttribute('position');
    if (!ecken) return;
    for (let i = 0; i < ecken.count; i++) {
      const punkt = new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(teil.matrixWorld);
      if (punkt.y > oben - 1e-3) punkte.push(aufDemBild(punkt, kamera));
    }
  });
  const x = punkte.map(([wert]) => wert);
  const y = punkte.map(([, wert]) => wert);
  const [links, rechts, unten, hinten] = [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)];
  return { links, rechts, unten, hinten, breite: rechts - links, tiefe: hinten - unten };
}
