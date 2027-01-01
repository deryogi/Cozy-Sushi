/**
 * Was über den Gästen steht und fliegt (Design 2.7): Sprechblase, Betrag nach dem Tipp, Herzen und die Münzen auf dem
 * Weg zur Geldanzeige. Alles sind flache Netze aus `grafik`, die genau zur Kamera schauen. Gerechnet wird in %B auf
 * dem Bildschirm, wie der Spieler es sieht.
 */
import {
  Group,
  InstancedMesh,
  type Mesh,
  Object3D,
  type PerspectiveCamera,
  Raycaster,
  type Scene,
  Vector2,
  Vector3,
} from 'three';
import { zuBildschirm, zuFlaeche } from '../engine/index.ts';
import { type Blasenzeile, erzeugeBild, erzeugeSprechblase, type Hinweis } from '../grafik/index.ts';
import { type Ereignis, type Gezogen, type Inhalte, nimmtNichtsAn, offeneWuensche, type Ort, type Platz } from '../schema/index.ts';
import type { Gaestebuehne } from './gaeste.ts';
import { weich, zwischen } from './weg.ts';

const PFOETCHEN = 'bild-pfoetchen';
const HERZ = 'bild-herz';

/** Maße der Sprechblase in %B (Design 5), und wie klein sie auf kurzen Bildschirmen werden darf. */
const BLASE = { breite: 16, hoehe: 14, mindestHoehe: 12 };
/** So weit über dem Kopf steht ihre Spitze, in %B. */
const UEBER_DEM_KOPF = 2;
/** So weit neben der Mitte des Gasts zählt, was hoch ragt, in %B: unter der Spitze der Kopf, über ihr die Laternen. */
const KOPF_BREIT = 4;
/** Deckung, solange er nichts annimmt. */
const BLASS = 0.55;
/** So klein ploppt sie auf. */
const PLOPP = 0.6;

/** 5 Herzen steigen bei 3 Blüten auf: seitlich versetzt, nacheinander, Wege in %B, Zeiten in Sekunden. */
const HERZEN = { blueten: 3, seiten: [-7, 5, -2, 8, -5], abstand: 0.14, dauer: 0.9, ab: -5, steigt: 16 };
/** Die fliegenden Münzen: wie viele, wie weit nacheinander, und wie weit ihr Bogen ausholt. */
const MUENZEN = { zahl: 3, abstand: 0.08, bogen: 10 };
/**
 * Wo die Geldanzeige steht, als Anteil der Breite und der Höhe des Bildschirms, dazu ihr Abstand unter dem freien Rand
 * als Anteil der Breite (Design 5, obere Leiste).
 */
const GELD = { x: 0.87, rand: 0.06, darunter: 0.05 };

type Art = 'wunsch' | 'zahlen' | 'betrag';
type Inhalt = { art: Art; zeilen: Blasenzeile[]; leuchtet: boolean; blass: boolean };
/** Wo über einem Hocker etwas steht: die Spitze der Blase in %B, ihr Maßstab, der Kopf darunter und die Entfernung. */
type Ueber = { spitze: Ort; massstab: number; kopf: number; tiefe: number };

/** Wie weit ein Netz im Streifen von `links` bis `rechts` (%B) nach oben oder unten reicht, aus seinen Dreiecken. */
function imStreifen(netz: Mesh, kamera: PerspectiveCamera, links: number, rechts: number) {
  netz.updateMatrixWorld(true);
  kamera.updateMatrixWorld();
  const ecken = netz.geometry.getAttribute('position');
  const index = netz.geometry.index!;
  const bildschirm = { breite: kamera.aspect, hoehe: 1 };
  const punkte = Array.from({ length: ecken.count }, (_, i) => {
    const punkt = new Vector3().fromBufferAttribute(ecken, i).applyMatrix4(netz.matrixWorld);
    const welt = punkt.clone();
    punkt.project(kamera);
    const ort = zuFlaeche(((punkt.x + 1) / 2) * bildschirm.breite, (1 - punkt.y) / 2, bildschirm);
    return { ort, welt };
  });
  let oben = { y: -Infinity, welt: null as Vector3 | null };
  let unten = Infinity;
  const merke = (y: number, welt: Vector3) => {
    if (y > oben.y) oben = { y, welt };
    unten = Math.min(unten, y);
  };
  for (let i = 0; i < index.count; i += 3) {
    const dreieck = [0, 1, 2].map((k) => punkte[index.getX(i + k)]!);
    dreieck.forEach(({ ort: [x, y], welt }, k) => {
      if (x >= links && x <= rechts) merke(y, welt);
      const { ort: [nx, ny] } = dreieck[(k + 1) % 3]!;
      for (const rand of [links, rechts]) {
        if ((x - rand) * (nx - rand) < 0) merke(y + ((ny - y) * (rand - x)) / (nx - x), welt);
      }
    });
  }
  return { oben, unten };
}

export function erzeugeSchilder(
  szene: Scene,
  kamera: PerspectiveCamera,
  inhalte: Inhalte,
  gaeste: Pick<Gaestebuehne, 'sitzprobe'>,
  /** Wo die Zahlschale vor dem Hocker im Bild erscheint, von dort fliegen die Münzen los. */
  schaleImBild: (platz: number) => Ort,
) {
  const { hocker, abkassieren, freuen } = inhalte.balancing.gaeste;
  const { federn, geldFlug, betragStehen } = inhalte.balancing.bewegung;
  const alle = new Group();
  alle.name = 'schilder';
  szene.add(alle);

  /** Alle Münzen und alle Herzen sind je ein Netz mit Kopien, das kostet zusammen nur einen Zeichenaufruf. */
  const vielfach = (modell: string, anzahl: number): InstancedMesh => {
    const { geometry, material, renderOrder } = erzeugeBild(modell);
    const netz = new InstancedMesh(geometry, material, anzahl);
    netz.name = modell;
    netz.renderOrder = renderOrder;
    netz.frustumCulled = false;
    return netz;
  };
  const muenzen = vielfach(PFOETCHEN, hocker.length * MUENZEN.zahl);
  const herzen = vielfach(HERZ, hocker.length * HERZEN.seiten.length);
  /** Die gebaute Blase je Hocker: woraus sie ist, und seit wann ihre Art zu sehen ist. */
  const blasen: ({ schluessel: string; netz: Hinweis; art: Art; seit: number } | null)[] = hocker.map(() => null);
  /** Je Hocker seit dem Tipp: was abkassiert wurde. */
  const kassiert = new Map<number, { preis: number; trinkgeld: number; seit: number }>();
  const orte = new Map<string, Ueber | null>();
  let erstesBild = true;

  /** Wo über dem Gast auf dem Hocker `platz` etwas steht. Neu gemessen wird nur für eine neue Bildform. */
  function ueber(platz: number, gast: string): Ueber | null {
    const kennung = `${platz} ${gast} ${kamera.aspect}`;
    let wo = orte.get(kennung);
    if (wo !== undefined) return wo;
    const probe = gaeste.sitzprobe(platz, gast);
    const mitte = probe ? mitteVon(probe, hocker[platz]!.teller[0]) : 0;
    const kopf = probe && imStreifen(probe, kamera, mitte - KOPF_BREIT, mitte + KOPF_BREIT).oben;
    wo = null;
    if (kopf?.welt) {
      // Unter den Laternen und im Tippbereich bleiben. Wird es eng, rückt sie an den Kopf und wird dann kleiner.
      const laternen = szene.getObjectByName('laternen') as Mesh | undefined;
      const halb = BLASE.breite / 2;
      const decke = Math.min(abkassieren.bis, laternen ? imStreifen(laternen, kamera, mitte - halb, mitte + halb).unten : Infinity);
      const abstand = Math.min(UEBER_DEM_KOPF, Math.max(0, decke - kopf.y - BLASE.hoehe));
      const spitze = Math.min(kopf.y + abstand, decke - BLASE.mindestHoehe);
      const tiefe = kopf.welt.clone().sub(kamera.position).dot(kamera.getWorldDirection(new Vector3()));
      wo = { spitze: [mitte, spitze], massstab: Math.min(1, (decke - spitze) / BLASE.hoehe), kopf: kopf.y, tiefe };
    }
    orte.set(kennung, wo);
    return wo;
  }

  /** Mittig über dem Gast, wie er im Bild sitzt, aber so, dass die Blase im Tippbereich um seinen Teller bleibt. */
  function mitteVon(netz: Mesh, teller: number): number {
    netz.geometry.computeBoundingBox();
    const punkt = netz.geometry.boundingBox!.getCenter(new Vector3()).applyMatrix4(netz.matrixWorld);
    kamera.updateMatrixWorld();
    punkt.project(kamera);
    const [x] = zuFlaeche(((punkt.x + 1) / 2) * kamera.aspect, (1 - punkt.y) / 2, { breite: kamera.aspect, hoehe: 1 });
    const spiel = (abkassieren.breite - BLASE.breite) / 2;
    return Math.min(teller + spiel, Math.max(teller - spiel, x));
  }

  const strahl = new Raycaster();
  /** Stellt ein flaches Netz an `ort` (%B), `tiefe` vor die Kamera, genau zu ihr und so groß, wie seine Maße sagen. */
  function stelle(netz: Object3D, ort: Ort, tiefe: number, massstab = 1): void {
    kamera.updateMatrixWorld();
    const [px, py] = zuBildschirm(ort, { breite: kamera.aspect, hoehe: 1 });
    strahl.setFromCamera(new Vector2((2 * px) / kamera.aspect - 1, 1 - 2 * py), kamera);
    const { origin, direction } = strahl.ray;
    netz.position.copy(origin).addScaledVector(direction, tiefe / direction.dot(kamera.getWorldDirection(new Vector3())));
    netz.quaternion.copy(kamera.quaternion);
    // Die Breite des Bilds in dieser Entfernung sind 100 %B.
    netz.scale.setScalar((massstab * 2 * tiefe) / (kamera.projectionMatrix.elements[0]! * 100));
  }

  const lage = new Object3D();
  /** Setzt eine weitere Kopie in `viele`, wie `stelle`. */
  function dazu(viele: InstancedMesh, ort: Ort, tiefe: number, massstab: number): void {
    stelle(lage, ort, tiefe, massstab);
    lage.updateMatrix();
    viele.setMatrixAt(viele.count++, lage.matrix);
    viele.instanceMatrix.needsUpdate = true;
    alle.add(viele);
  }

  function inhalt(platz: Platz, nummer: number, gezogen: Gezogen | null): Inhalt | null {
    const ohne = { leuchtet: false, blass: false };
    if (platz.zustand === 'zahlt') return { art: 'zahlen', zeilen: [{ bild: PFOETCHEN }], ...ohne };
    const betrag = platz.zustand === 'geht' ? kassiert.get(nummer) : undefined;
    if (betrag && betrag.seit < betragStehen) {
      const zeilen = [
        { bild: PFOETCHEN, zahl: betrag.preis },
        { bild: HERZ, zahl: betrag.trinkgeld },
      ];
      return { art: 'betrag', zeilen, ...ohne };
    }
    const wuensche = offeneWuensche(platz);
    const zeilen = wuensche.flatMap(({ rezept, fehlt, unterwegs }) => {
      const bild = inhalte.rezepte.find(({ id }) => id === rezept)?.ergibt.bild;
      return bild ? [{ bild, zahl: fehlt + unterwegs }] : [];
    });
    if (zeilen.length === 0) return null;
    const ziel = gezogen?.was === 'fertiges' || gezogen?.was === 'vorrat' ? gezogen.ziel : null;
    const gemeint = ziel?.art === 'gast' && ziel.platz === nummer && !ziel.falsch;
    const leuchtet = gemeint || wuensche.some(({ unterwegs }) => unterwegs > 0);
    // Sie fasst zwei Zeilen.
    return { art: 'wunsch', zeilen: zeilen.slice(0, 2), leuchtet, blass: nimmtNichtsAn(platz) };
  }

  function gibFrei(nummer: number): void {
    const alt = blasen[nummer];
    alt?.netz.geometry.dispose();
    alt?.netz.material.dispose();
    blasen[nummer] = null;
  }

  function zeigeBlase(nummer: number, zu: Inhalt | null, wo: Ueber, sekunden: number): void {
    if (!zu) return gibFrei(nummer);
    const alt = blasen[nummer];
    const schluessel = JSON.stringify([zu.zeilen, zu.leuchtet]);
    const neueArt = alt?.art !== zu.art;
    let seit = neueArt ? (erstesBild ? Infinity : 0) : alt!.seit + sekunden;
    let netz = alt?.netz;
    if (alt?.schluessel !== schluessel) {
      gibFrei(nummer);
      netz = erzeugeSprechblase(zu.zeilen, zu.leuchtet);
      netz.name = `sprechblase-${nummer}`;
    }
    blasen[nummer] = { schluessel, netz: netz!, art: zu.art, seit };
    netz!.material.opacity = zu.blass ? BLASS : 1;
    const plopp = PLOPP + (1 - PLOPP) * weich(seit / federn);
    stelle(netz!, wo.spitze, wo.tiefe, wo.massstab * plopp);
    alle.add(netz!);
  }

  /** Steigen auf, solange er sich über 3 Blüten freut. */
  function zeigeHerzen(platz: Platz, wo: Ueber): void {
    if (platz.zustand !== 'sitzt' || platz.pause?.art !== 'freut' || platz.pause.blueten < HERZEN.blueten) return;
    const { seit } = platz.pause;
    HERZEN.seiten.forEach((seite, i) => {
      const anteil = (seit - i * HERZEN.abstand) / Math.min(HERZEN.dauer, freuen);
      if (anteil <= 0 || anteil >= 1) return;
      // Es wächst beim Aufsteigen heran und wird am Ende wieder klein.
      const groesse = Math.min(1, 0.3 + 3 * anteil, 4 * (1 - anteil));
      dazu(herzen, [wo.spitze[0] + seite, wo.kopf + HERZEN.ab + HERZEN.steigt * anteil], wo.tiefe, groesse);
    });
  }

  /** Von der Schale in hohem Bogen zur Geldanzeige, alle sind nach `geldFlug` dort. */
  function zeigeMuenzen(nummer: number, seit: number, wo: Ueber): void {
    const von = schaleImBild(nummer);
    const bildschirm = { breite: kamera.aspect, hoehe: 1 };
    const nach = zuFlaeche(GELD.x * kamera.aspect, GELD.rand + GELD.darunter * kamera.aspect, bildschirm);
    const dauer = geldFlug - MUENZEN.abstand * (MUENZEN.zahl - 1);
    for (let i = 0; i < MUENZEN.zahl; i++) {
      const anteil = (seit - i * MUENZEN.abstand) / dauer;
      if (anteil < 0 || anteil >= 1) continue;
      const t = weich(anteil);
      const [x, y] = zwischen(von, nach, t);
      // Zur Seite des Gasts ausholen, damit sie nicht durch sein Gesicht fliegen.
      dazu(muenzen, [x + Math.sign(von[0] || 1) * MUENZEN.bogen * Math.sin(Math.PI * t), y], wo.tiefe, 1 - 0.3 * t);
    }
  }

  return (plaetze: readonly Platz[], gezogen: Gezogen | null, ereignisse: readonly Ereignis[], sekunden: number): void => {
    alle.clear();
    muenzen.count = herzen.count = 0;
    for (const betrag of kassiert.values()) betrag.seit += sekunden;
    for (const ereignis of ereignisse) {
      if (ereignis.art === 'abkassiert') kassiert.set(ereignis.platz, { preis: ereignis.preis, trinkgeld: ereignis.trinkgeld, seit: 0 });
    }
    hocker.forEach((_, nummer) => {
      const platz = plaetze[nummer];
      const wo = platz && platz.zustand !== 'leer' ? ueber(nummer, platz.gast) : null;
      const betrag = kassiert.get(nummer);
      if (betrag && betrag.seit >= Math.max(geldFlug, betragStehen)) kassiert.delete(nummer);
      if (!platz || !wo) return gibFrei(nummer);
      zeigeBlase(nummer, inhalt(platz, nummer, gezogen), wo, sekunden);
      zeigeHerzen(platz, wo);
      if (betrag) zeigeMuenzen(nummer, betrag.seit, wo);
    });
    erstesBild = false;
  };
}
