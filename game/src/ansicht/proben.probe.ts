/**
 * Nur für die Tests der Ansicht, nicht Teil des Spiels: Spielstände von Hand, Modelle in den Maßen aus
 * Design 2.4 und die Kamera der Szene `theke`, dazu das Messen durch diese Kamera.
 */
import { Box3, MathUtils, type Mesh, type Object3D, PerspectiveCamera, Vector3 } from 'three';
import { ladeModell, ladeSzene, zuBildschirm, zuFlaeche } from '../engine/index.ts';
import { type Gezogen, type Modell, type Note, type Ort, Spielstand } from '../schema/index.ts';

type Fertig = NonNullable<Spielstand['durchgang']>['handgriffe'][number];

const handgriff = (note: Note, versatz: Ort = [0, 0]): Fertig => ({ von: 'spieler', note, versatz });
const FERTIG = [handgriff('sauber'), handgriff('ordentlich', [1, 0]), handgriff('sauber'), handgriff('ordentlich', [0, -1])];

const leer: Spielstand = {
  version: 1,
  zufall: 1,
  tellerzaehler: 0,
  zuletztServiert: null,
  plaetze: [],
  zutatenreihe: [null, null, null],
  regalOffen: false,
  geholt: null,
  durchgang: null,
  vorDemChef: null,
  ablauf: null,
  ablage: [],
  bekannteRezepte: [],
  bekannteZutaten: [],
  kenntAblage: false,
};

/** Durch das Schema geschickt: Ein Stand, den es im Spiel nicht geben kann, fällt sofort auf. */
const stand = (teile: Partial<Spielstand>): Spielstand => Spielstand.parse({ ...leer, ...teile });

/** Lachs oben, Reis in der Mitte, die untere Schüssel leer. */
export const REIHE: Spielstand['zutatenreihe'] = [{ zutat: 'lachs', menge: 6 }, { zutat: 'reis', menge: 18 }, null];
export const LACHSPLATZ = 0;
export const REISPLATZ = 1;

/** Ab dem dritten Handgriff steht fest, welches Nigiri es wird. */
const durchgang = (handgriffe: Fertig[], zwischenstand: NonNullable<Spielstand['durchgang']>['zwischenstand'] = null) =>
  stand({
    zutatenreihe: REIHE,
    durchgang: { sushi: 'nigiri', rezept: handgriffe.length < 2 ? null : 'lachs-nigiri', handgriffe, zwischenstand, seit: 0 },
  });

const geholt = (
  zutat: string,
  schnitte = 0,
  angeschnitten: NonNullable<Spielstand['geholt']>['angeschnitten'] = null,
  ablauf: Spielstand['ablauf'] = null,
  zutatenreihe: Spielstand['zutatenreihe'] = [null, null, null],
) => stand({ zutatenreihe, geholt: { zutat, schnitte, angeschnitten }, ablauf });

const abgelegt = (ort?: Ort) => (ort ? ({ geste: 'ablegen', ort } as const) : null);

const vorDemChef = (ablauf: Spielstand['ablauf'], handgriffe: Fertig[] = FERTIG) =>
  stand({
    zutatenreihe: REIHE,
    vorDemChef: { rezept: 'lachs-nigiri', stuecke: 1, handgriffe, qualitaet: 88, stufe: 'schoener-teller', blueten: 2 },
    ablauf,
  });

const gekreist = (winkel: number, drehung: number) => ({ geste: 'kreisen', winkel, drehung, abstandssumme: 0, strecke: 1 }) as const;
const getippt = (abstaende: (number | null)[]) => ({ geste: 'tippen', abstaende }) as const;

/** Derselbe Stand im Übergang zu seinem offenen Handgriff. */
export const uebergang = (davor: Spielstand, seit: number): Spielstand => stand({ ...davor, ablauf: { art: 'uebergang', seit } });

export const STAENDE = {
  frei: (zutatenreihe = REIHE) => stand({ zutatenreihe }),
  /** Beim ersten Start: alles leer. */
  anfang: () => stand({}),
  regalAuf: (seit = 0) => stand({ zutatenreihe: REIHE, regalOffen: true, ablauf: { art: 'regalAuf', seit } }),
  regal: () => stand({ zutatenreihe: REIHE, regalOffen: true }),
  regalZu: (zutat: string | null, seit = 0) =>
    zutat === null ? stand({ zutatenreihe: REIHE, ablauf: { art: 'regalZu', seit } }) : geholt(zutat, 0, null, { art: 'regalZu', seit }),
  geholt,
  nachruecken: (schnitte: number, seit = 0) => geholt('lachs', schnitte, null, { art: 'nachruecken', seit }),
  faechern: (seit = 0) => geholt('lachs', 7, null, { art: 'faechern', seit }),
  /** Der Lachs zählt schon zur Schüssel. */
  eingeraeumt: (seit = 0) => geholt('lachs', 7, null, { art: 'eingeraeumt', seit }, [{ zutat: 'lachs', menge: 8 }, null, null]),
  formen: (winkel?: number, drehung = winkel) => durchgang([], winkel === undefined ? null : gekreist(winkel, drehung!)),
  auflegen: (ort?: Ort, note: Note = 'sauber') => durchgang([handgriff(note)], abgelegt(ort)),
  andruecken: (versatz: Ort = [0, 0], abstaende?: (number | null)[], note: Note = 'sauber') =>
    durchgang([handgriff(note), handgriff('ordentlich', versatz)], abstaende ? getippt(abstaende) : null),
  anrichten: (ort?: Ort) => durchgang(FERTIG.slice(0, 3), abgelegt(ort)),
  blueten: () => vorDemChef({ art: 'blueten', seit: 0.5 }),
  ablageHerein: (seit = 0) => vorDemChef({ art: 'ablageHerein', seit }),
  bereit: (versatz: Ort = [0, 0]) => vorDemChef(null, [...FERTIG.slice(0, 3), handgriff('ordentlich', versatz)]),
  tellerHinaus: (seit = 0) => stand({ zutatenreihe: REIHE, ablauf: { art: 'tellerHinaus', seit } }),
};

/** Von jeder Lage ein Stand, mit Namen. */
export const ALLE_STAENDE: [string, Spielstand][] = [
  ['anfang', STAENDE.anfang()],
  ['frei', STAENDE.frei()],
  ['regalAuf', STAENDE.regalAuf(0.2)],
  ['regal', STAENDE.regal()],
  ['regalZu', STAENDE.regalZu(null, 0.2)],
  ['regalZu mit Lachs', STAENDE.regalZu('lachs', 0.2)],
  ['Reis geholt', STAENDE.geholt('reis')],
  ['Lachs geholt', STAENDE.geholt('lachs')],
  ['mitten im Schnitt', STAENDE.geholt('lachs', 3, { von: 0.1, bis: 0.6, abstandssumme: 0 })],
  ['nachruecken', STAENDE.nachruecken(3, 0.1)],
  ['faechern', STAENDE.faechern(0.2)],
  ['Faecher', STAENDE.geholt('lachs', 7)],
  ['eingeraeumt', STAENDE.eingeraeumt(0.1)],
  ['formen', STAENDE.formen()],
  ['auflegen', STAENDE.auflegen()],
  ['andruecken', STAENDE.andruecken()],
  ['anrichten', STAENDE.anrichten()],
  ['blueten', STAENDE.blueten()],
  ['ablageHerein', STAENDE.ablageHerein(0.3)],
  ['bereit', STAENDE.bereit()],
  ['tellerHinaus', STAENDE.tellerHinaus(0.2)],
];

/** Am Finger: der Gegenstand des Handgriffs, etwas aus einer Schüssel, die geholte Zutat. */
export const amFinger = (ort: Ort): Gezogen => ({ was: 'gegenstand', ort });
export const ausPlatz = (platz: number, ort: Ort): Gezogen => ({ was: 'zutat', platz, ort });
export const geholtesBei = (ort: Ort): Gezogen => ({ was: 'geholtes', ort });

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
  schuessel: [18, 5, 18],
  'schuessel-reis-4': [14, 10, 14],
  'schuessel-lachs-3': [14, 6, 10],
  lagertuer: [22, 3, 24],
  'lachsblock-scheibe': [6, 11, 30],
  'lachs-geschnitten': [14, 11, 18],
};

/** Wie `ladeModell`, was hier steht aber als Quader in seinen Maßen. */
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

/** Gehört dieses Stück zu Schüsseln oder Tür, die fast immer daliegen? */
export const istMoebel = (gruppe: Object3D): boolean => gruppe.name.startsWith('platz-') || gruppe.name === 'tuer';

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
