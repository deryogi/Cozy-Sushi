/**
 * Die Teller der Gäste und der Stapel dazwischen (Design 2.7): darauf, was angekommen und nicht gegessen ist, was noch
 * zu ihm gleitet, und beim Zahlen die Schale. Jeder Teller steht in einer Gruppe, deren Ort und Streckung aus dem
 * leeren Teller kommen (Architektur, Regel 3), nur er selbst wird in der Tiefe nicht gestreckt und bleibt quadratisch.
 * Er gehört zu seinem Gast: Er liegt nicht auf jedem Bildschirm an derselben Stelle in %B, sondern in der Welt vor
 * dessen Hocker. Aus dem Stand folgt, was daliegt. Gemerkt wird nur, von wo etwas gleitet. Dem Stück, an dem der Gast
 * gerade isst, fehlt, was er abgebissen hat.
 */
import {
  Box3,
  Group,
  InstancedMesh,
  MathUtils,
  Matrix4,
  type Mesh,
  type MeshStandardMaterial,
  type PerspectiveCamera,
  Quaternion,
  Raycaster,
  type Scene,
  Vector3,
} from 'three';
import { palette } from '../engine/index.ts';
import { erzeugeZielumriss } from '../grafik/index.ts';
import { type Ereignis, type Gezogen, type Inhalte, type Ort, type Platz, tellerorte } from '../schema/index.ts';
import { angebissen, BISSE } from './bissen.ts';
import { type erzeugeNetze, masseVon } from './netze.ts';
import { imBild } from './umrechnung.ts';
import { TOLERANZ, UEBER } from './werte.ts';
import { weich } from './weg.ts';
import { kippe, lege } from './werkstueck.ts';

/** So hoch über dem Lack liegt die Holzleiste, auf der Teller und Stapel stehen (Architektur „Was die Ansicht zeigt"). */
const HOLZLEISTE = 4;
/** Seitenverhältnis des Bildschirms, für den `gaeste.hocker[].teller` und `gaeste.stapel` in %B gelten (Design 5). */
const MUSTER = 390 / 844;
/**
 * Auf kurzen Bildschirmen rückt die Arbeitsfläche näher an die Teller, und ihr Sushi ragte davor. Darum heben sie sich
 * dort um bis zu `hoch` Welteinheiten: ab dem Seitenverhältnis `ab` stufenlos, ganz ab `ganz`.
 */
const HUB = { hoch: 5, ab: 390 / 797, ganz: 390 / 750 };
/** So weit schwebt ein Teller am Finger über dem Stapel. */
const SCHWEBT_UEBER = 2;
/** So hell blinkt der Stapel, wenn ein Teller zurück ist. */
const BLINKEN = 0.35;
/** So heißt die Gruppe des Stapels. */
export const STAPEL = 'tellerstapel';

/** Wo und wie groß etwas in der Welt zu sehen ist. */
export type Pose = { ort: Vector3; groesse: Vector3 };

type Sitzend = Extract<Platz, { zustand: 'sitzt' }>;

/** Was von einem Stück gemerkt wird, alles in den Maßen der Gruppe seines Tellers. */
type Weg = {
  /** Von wo es hinübergleitet, in der Welt. null, wenn es vorher nicht zu sehen war. */
  herkunft: Pose | null;
  /** Sein Platz auf dem Teller, wo es zuletzt zu sehen war, und von wo es dorthin nachrückt. */
  ziel: Vector3;
  gezeigt: Vector3;
  von: Vector3;
  seit: number;
};

const tellerName = (platz: number): string => `teller-${platz}`;

const mische = (von: Pose, nach: Pose, anteil: number): Pose => ({
  ort: von.ort.clone().lerp(nach.ort, weich(anteil)),
  groesse: von.groesse.clone().lerp(nach.groesse, weich(anteil)),
});

export function erzeugeTresen(
  szene: Scene,
  kamera: PerspectiveCamera,
  inhalte: Inhalte,
  netze: ReturnType<typeof erzeugeNetze>,
) {
  const { teller, stapel, hocker, hinuebergleiten, essen } = inhalte.balancing.gaeste;
  const { absinken, aufnehmen, federn, umrissAufleuchten } = inhalte.balancing.bewegung;
  const alle = new Group();
  alle.name = 'tresen';
  szene.add(alle);
  // Die Gäste stehen in der Welt fest, auf kurzen Bildschirmen also nicht an derselben Stelle in %B. Damit jeder Teller
  // vor seinem Gast bleibt, wird er wie auf dem Musterbildschirm hingelegt.
  const muster = kamera.clone();
  muster.aspect = MUSTER;
  muster.updateProjectionMatrix();

  /** Legt `netz` allein in eine Gruppe an diese Stelle. Es bleibt im Raum quadratisch. */
  function standplatz(name: string, ort: Ort, netz: Mesh): Group {
    const gruppe = new Group().add(netz);
    gruppe.name = name;
    lege(gruppe, muster, [], { ort, fuss: HOLZLEISTE });
    netz.scale.z = gruppe.scale.x / gruppe.scale.z;
    return gruppe;
  }

  const vorlage = netze.netz(teller.modell);
  vorlage.updateMatrixWorld(true);
  /** Wo auf dem Teller ein Ort aus den Daten liegt, gemessen ab seiner Mitte. Die Höhe ist aus dem Modell gelesen. */
  function aufDemTeller([x, y]: Ort): Vector3 {
    const strahl = new Raycaster(new Vector3(x, 1000, -y), new Vector3(0, -1, 0));
    return new Vector3(x, strahl.intersectObject(vorlage)[0]?.point.y ?? 0, -y);
  }
  const schalenOrt = aufDemTeller(teller.schale.ort);
  const schalenHoehe = new Box3().setFromObject(netze.netz(teller.schale.modell)).max.y;

  /** Je Sorte das Modell eines Stücks, seine Größe auf dem Teller, seine Form nach 0, 1, 2 … Bissen und die Ruhenden. */
  const sorten = new Map(
    inhalte.rezepte.map(({ id, sushi, ergibt }) => {
      const netz = netze.netz(ergibt.modell);
      const { min, max } = new Box3().setFromObject(netz);
      const formen = Array.from({ length: BISSE }, (_, bisse) =>
        bisse === 0 ? netz.geometry : netze.baue(angebissen(netze.bauplan(ergibt.modell), bisse)).geometry,
      );
      const plaetze = teller.plaetze.find((eintrag) => eintrag.sushi === sushi)?.stuecke.length ?? 0;
      // Alle ruhenden Stücke einer Sorte sind zusammen ein Netz: Das kostet nur einen Zeichenaufruf.
      const ruhend = new InstancedMesh(netz.geometry, netz.material, hocker.length * plaetze);
      ruhend.name = `ruhend-${ergibt.modell}`;
      ruhend.receiveShadow = true;
      ruhend.frustumCulled = false;
      return [id, { modell: ergibt.modell, faktor: ergibt.breite / (max.x - min.x), formen, ruhend }];
    }),
  );

  const tische = hocker.map(({ teller: ort }, platz) => {
    const frisch = netze.netz(teller.modell);
    const gruppe = standplatz(tellerName(platz), ort, frisch);
    const benutzt = netze.netz(teller.benutzt);
    benutzt.scale.copy(frisch.scale);
    const schale = netze.netz(teller.schale.modell);
    // Sie liegt flach auf dem Teller, ihr Schatten wäre ein Zeichenaufruf ohne Bild.
    schale.castShadow = false;
    const umriss = new Group();
    umriss.name = `umriss-${platz}`;
    const linie = erzeugeZielumriss([netze.bauplan(teller.modell)]);
    linie.scale.z = frisch.scale.z;
    linie.position.y = UEBER;
    umriss.add(linie);
    return { gruppe, frisch, benutzt, schale, umriss, eigene: new Map<string, Mesh[]>() };
  });

  const stapelNetz = netze.netz(stapel.modell);
  const stapelGruppe = standplatz(STAPEL, stapel.ort, stapelNetz);
  const stapelMaterial = stapelNetz.material as MeshStandardMaterial;
  const blinkend = stapelMaterial.clone();
  blinkend.emissive.set(palette.farben['laterne']!.farbe);
  blinkend.emissiveIntensity = BLINKEN;

  /** Stellt Teller oder Stapel auf die Höhe, die sie auf diesem Bildschirm haben. */
  function hebe(gruppe: Group): void {
    const { hoch, ab, ganz } = HUB;
    gruppe.position.y = HOLZLEISTE + MathUtils.clamp(MathUtils.mapLinear(kamera.aspect, ab, ganz, 0, hoch), 0, hoch);
    gruppe.updateMatrixWorld(true);
  }

  /** So steht ein Teller an seinem Platz. */
  function amPlatz(platz: number): Pose {
    const { gruppe, frisch } = tische[platz]!;
    hebe(gruppe);
    return { ort: gruppe.position.clone(), groesse: frisch.scale.clone().multiply(gruppe.scale) };
  }

  const [stapelBreite, stapelHoehe] = masseVon(netze.bauplan(stapel.modell));
  const [tellerBreite, tellerHoehe] = masseVon(netze.bauplan(teller.modell));
  /** So liegt der oberste Teller auf dem Stapel, er ist dort kleiner. */
  function aufDemStapel(): Pose {
    hebe(stapelGruppe);
    const klein = stapelBreite / tellerBreite;
    const ort = stapelGruppe.position.clone();
    ort.y += stapelHoehe - tellerHoehe;
    return { ort, groesse: stapelNetz.scale.clone().multiply(stapelGruppe.scale).multiply(new Vector3(klein, 1, klein)) };
  }

  /** Der Teller unterwegs, am Finger oder auf dem Weg zurück. */
  const unterwegs = { frisch: netze.netz(teller.modell), benutzt: netze.netz(teller.benutzt) };
  const halter = new Group();
  const probe = netze.netz(teller.modell);
  /** So steht ein Teller, dessen Mitte der Spieler an `ort` hält. */
  function beimFinger(ort: Ort): Pose {
    hebe(stapelGruppe);
    const fuss = new Box3().setFromObject(stapelGruppe).max.y + SCHWEBT_UEBER;
    halter.clear().add(probe);
    lege(halter, kamera, [], { ort, fuss });
    return { ort: halter.position.clone(), groesse: new Vector3(halter.scale.x, 1, halter.scale.x) };
  }

  /** `platz` ist null, wenn er vom Stapel kommt. */
  let amFinger: { platz: number | null; von: Pose; pose: Pose; seit: number } | null = null;
  /** Nach dem Loslassen: von wo er wohin gleitet, `nach` null ist der Stapel. */
  let flug: { netz: Mesh; von: Pose; nach: number | null; seit: number; blinkt: boolean } | null = null;
  let blinken: number | null = null;
  let wippen: number | null = null;
  /** Je Platz, seit wann sein Umriss aufleuchtet, weil der Teller fehlte. */
  const gefehlt = new Map<number, number>();

  function zeige(netz: Mesh, { ort, groesse }: Pose): void {
    netz.position.copy(ort);
    netz.scale.copy(groesse);
    alle.add(netz);
  }

  /** Nimmt den Teller in die Hand oder lässt ihn fliegen. */
  function bewegeTeller(gezogen: Gezogen | null, ereignisse: readonly Ereignis[], sekunden: number): void {
    if (flug) flug.seit += sekunden;
    if (gezogen?.was === 'teller') {
      const { platz } = gezogen;
      flug = null;
      if (amFinger && amFinger.platz === platz) amFinger.seit += sekunden;
      else {
        const von = platz === null ? aufDemStapel() : amPlatz(platz);
        amFinger = { platz, von, pose: von, seit: 0 };
      }
      amFinger.pose = mische(amFinger.von, beimFinger(gezogen.ort), amFinger.seit / aufnehmen);
      zeige(amFinger.platz === null ? unterwegs.frisch : unterwegs.benutzt, amFinger.pose);
      return;
    }
    if (amFinger) {
      const { platz, pose } = amFinger;
      let nach = platz;
      let blinkt = false;
      for (const ereignis of ereignisse) {
        if (ereignis.art === 'tellerHingestellt') nach = ereignis.platz;
        if (ereignis.art === 'tellerAbgeraeumt') [nach, blinkt] = [null, true];
      }
      flug = { netz: platz === null ? unterwegs.frisch : unterwegs.benutzt, von: pose, nach, seit: 0, blinkt };
      amFinger = null;
    }
    if (!flug) return;
    if (flug.seit >= absinken - TOLERANZ) {
      if (flug.blinkt) blinken = 0;
      flug = null;
      return;
    }
    zeige(flug.netz, mische(flug.von, flug.nach === null ? aufDemStapel() : amPlatz(flug.nach), flug.seit / absinken));
  }

  /** Je Platz und Nummer in `stuecke`: Wo ein Stück herkommt und wo es liegt. */
  const wege = new Map<string, Weg>();
  const matrix = new Matrix4();
  const ungedreht = new Quaternion();

  /** Legt die Stücke eines sitzenden Gasts auf seinen Teller. `herkunft` wird von vorn verbraucht. */
  function belege(platz: number, { stuecke, isst }: Sitzend, herkunft: Pose[], sekunden: number, da: Set<string>): void {
    const { gruppe, eigene } = tische[platz]!;
    const offen = stuecke.flatMap((stueck, nummer) => (stueck.gegessen ? [] : [{ ...stueck, nummer }]));
    const orte = tellerorte(offen.map(({ rezept }) => rezept), inhalte);
    const genommen = new Map<string, number>();
    offen.forEach(({ rezept, ankunftIn, nummer }, i) => {
      const sorte = sorten.get(rezept);
      const ort = orte[i];
      if (!sorte || !ort) return;
      const ziel = aufDemTeller(ort);
      const kennung = `${platz}-${nummer}`;
      da.add(kennung);
      let weg = wege.get(kennung);
      if (!weg) {
        const start = ankunftIn > 0 ? (herkunft.shift() ?? null) : null;
        wege.set(kennung, (weg = { herkunft: start, ziel: ziel.clone(), gezeigt: ziel.clone(), von: ziel.clone(), seit: 0 }));
      } else if (!weg.ziel.equals(ziel)) {
        // Weiter vorn ist eines gegessen: Es rückt nach.
        weg.von.copy(weg.gezeigt);
        weg.ziel.copy(ziel);
        weg.seit = 0;
      } else {
        weg.seit += sekunden;
      }
      const gleitet = ankunftIn > 0;
      const rueckt = !weg.von.equals(ziel) && weg.seit < absinken - TOLERANZ;
      const angefangen = isst?.stueck === nummer;
      weg.gezeigt.lerpVectors(weg.von, ziel, rueckt ? weich(weg.seit / absinken) : 1);

      if (!gleitet && !rueckt && !angefangen) {
        const { ruhend, faktor } = sorte;
        const welt = ziel.clone().multiply(gruppe.scale).add(gruppe.position);
        ruhend.setMatrixAt(ruhend.count++, matrix.compose(welt, ungedreht, gruppe.scale.clone().multiplyScalar(faktor)));
        ruhend.instanceMatrix.needsUpdate = true;
        alle.add(ruhend);
        return;
      }
      const k = genommen.get(rezept) ?? 0;
      genommen.set(rezept, k + 1);
      let vorrat = eigene.get(rezept);
      if (!vorrat) eigene.set(rezept, (vorrat = []));
      const netz = (vorrat[k] ??= netze.netz(sorte.modell));
      // Aus dem Stand gerechnet, so stimmt der Bissen auch nach einer Unterbrechung. Beim letzten ist das Stück fort.
      const bisse = angefangen ? Math.floor((isst.seit * BISSE) / essen + TOLERANZ) : 0;
      netz.geometry = sorte.formen[Math.min(BISSE - 1, bisse)]!;
      // Auf dem Teller spart das je Stück einen Zeichenaufruf, erst unterwegs über dem Lack sieht man den Schatten.
      netz.castShadow = gleitet;
      netz.scale.setScalar(sorte.faktor);
      netz.position.copy(weg.gezeigt);
      if (gleitet && weg.herkunft) {
        // Folgt der Spielzeit: So kommt es genau dann an, wenn er es hat.
        const anteil = weich(1 - ankunftIn / hinuebergleiten);
        const start = weg.herkunft.ort.clone().sub(gruppe.position).divide(gruppe.scale);
        const groesse = weg.herkunft.groesse.clone().divide(gruppe.scale);
        netz.position.lerpVectors(start, ziel, anteil);
        netz.scale.copy(groesse.lerp(netz.scale, anteil));
      }
      gruppe.add(netz);
    });
  }

  return {
    gruppe: alle,
    /** Die Gruppe eines Tellers oder des Stapels, solange er daliegt, für die Höhe von Hinweisen darauf. */
    teil: (name: string): Group | undefined => alle.children.find((kind) => kind.name === name) as Group | undefined,
    /** Wo die Oberseite der Zahlschale auf dem Teller vor diesem Hocker im Bild erscheint, in %B. */
    schaleImBild(platz: number): Ort {
      const { gruppe } = tische[platz]!;
      hebe(gruppe);
      return imBild(kamera, schalenOrt.clone().setY(schalenOrt.y + schalenHoehe).applyMatrix4(gruppe.matrixWorld));
    },
    /** Wo die Mitte des Tellers vor diesem Hocker und die des Stapels im Bild erscheinen, in %B. */
    tellerImBild: (platz: number): Ort => imBild(kamera, amPlatz(platz).ort),
    stapelImBild(): Ort {
      hebe(stapelGruppe);
      return imBild(kamera, stapelGruppe.position.clone().setY(new Box3().setFromObject(stapelGruppe).max.y));
    },
    /** `herkunft`: wo das im letzten Bild Geschobene zu sehen war, in der Reihenfolge der Stücke. */
    stelle(
      plaetze: readonly Platz[],
      gezogen: Gezogen | null,
      ereignisse: readonly Ereignis[],
      herkunft: readonly Pose[],
      sekunden: number,
    ): void {
      alle.clear();
      for (const { ruhend } of sorten.values()) ruhend.count = 0;

      for (const [platz, seit] of gefehlt) gefehlt.set(platz, seit + sekunden);
      if (wippen !== null) wippen += sekunden;
      if (blinken !== null) blinken += sekunden;
      for (const ereignis of ereignisse) {
        if (ereignis.art !== 'tellerFehlt') continue;
        gefehlt.set(ereignis.platz, 0);
        wippen = 0;
      }

      hebe(stapelGruppe);
      stapelNetz.position.set(0, 0, 0);
      stapelNetz.rotation.set(0, 0, 0);
      if (wippen !== null && wippen >= federn - TOLERANZ) wippen = null;
      if (wippen !== null) kippe([stapelNetz], wippen / federn);
      alle.add(stapelGruppe);
      bewegeTeller(gezogen, ereignisse, sekunden);
      if (blinken !== null && blinken >= federn - TOLERANZ) blinken = null;
      stapelNetz.material = blinken === null ? stapelMaterial : blinkend;

      const offen = [...herkunft];
      const da = new Set<string>();
      tische.forEach(({ gruppe, frisch, benutzt, schale, umriss }, nummer) => {
        const platz = plaetze[nummer];
        const seit = gefehlt.get(nummer);
        if (seit !== undefined && (seit >= umrissAufleuchten - TOLERANZ || platz?.teller !== null)) gefehlt.delete(nummer);
        hebe(gruppe);
        if (platz && platz.teller === null && ((amFinger && amFinger.platz === null) || gefehlt.has(nummer))) {
          umriss.position.copy(gruppe.position);
          umriss.scale.copy(gruppe.scale);
          alle.add(umriss);
        }
        // Solange er am Finger hängt oder noch fliegt, steht er nicht hier.
        if (!platz?.teller || amFinger?.platz === nummer || flug?.nach === nummer) return;
        gruppe.clear().add(platz.teller === 'benutzt' ? benutzt : frisch);
        alle.add(gruppe);
        if (platz.zustand === 'sitzt') belege(nummer, platz, offen, sekunden, da);
        if (platz.zustand === 'zahlt') {
          schale.position.copy(schalenOrt);
          gruppe.add(schale);
        }
        gruppe.updateMatrixWorld(true);
      });
      for (const kennung of wege.keys()) if (!da.has(kennung)) wege.delete(kennung);
    },
  };
}
