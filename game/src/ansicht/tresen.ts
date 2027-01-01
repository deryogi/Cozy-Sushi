/**
 * Die Servierbretter vor den Gästen (Design 2.7): darauf, was angekommen und nicht gegessen ist, was noch zu ihm
 * gleitet, und beim Zahlen die Schale. Wie auf der Ablage steht alles in einer Gruppe, deren Ort und Streckung aus
 * dem leeren Brett kommen (Architektur, Regel 3). Das Brett gehört zu seinem Gast: Es liegt nicht auf jedem
 * Bildschirm an derselben Stelle in %B, sondern in der Welt vor seinem Hocker. Aus dem Stand folgt, was daliegt.
 * Gemerkt wird nur, von wo ein Stück gleitet. Dem Stück, an dem der Gast gerade isst, fehlt, was er abgebissen hat.
 */
import { Box3, Group, MathUtils, type Mesh, type PerspectiveCamera, Raycaster, type Scene, Vector3 } from 'three';
import type { Inhalte, Ort, Platz, Sushi } from '../schema/index.ts';
import { angebissen, BISSE } from './bissen.ts';
import type { erzeugeNetze } from './netze.ts';
import { imBild } from './umrechnung.ts';
import { TOLERANZ } from './werte.ts';
import { weich } from './weg.ts';
import { lege } from './werkstueck.ts';

/** So hoch über dem Lack liegt die Holzleiste, auf der die Bretter stehen (Architektur „Was die Ansicht zeigt"). */
const HOLZLEISTE = 4;
/** Seitenverhältnis des Bildschirms, für den `gaeste.hocker[].brett` in %B gilt (Design 5: 390 × 844). */
const MUSTER = 390 / 844;
/**
 * Auf kurzen Bildschirmen rückt der Teller unter die Bretter, und sein Sushi ragte davor. Darum heben sie sich dort
 * um bis zu `hoch` Welteinheiten: ab dem Seitenverhältnis `ab` stufenlos, ganz ab `ganz`.
 */
const HUB = { hoch: 5, ab: 390 / 797, ganz: 390 / 750 };

/** Wo und wie groß etwas in der Welt zu sehen ist. */
export type Pose = { ort: Vector3; groesse: Vector3 };

type Sitzend = Extract<Platz, { zustand: 'sitzt' }>;

/** Was von einem Stück gemerkt wird, alles in den Maßen der Gruppe seines Bretts. */
type Weg = {
  /** Von wo es hinübergleitet, in der Welt. null, wenn es vorher nicht zu sehen war. */
  herkunft: Pose | null;
  /** Sein Platz auf dem Brett, wo es zuletzt zu sehen war, und von wo es dorthin nachrückt. */
  ziel: Vector3;
  gezeigt: Vector3;
  von: Vector3;
  seit: number;
};

const brettName = (platz: number): string => `brett-${platz}`;

export function erzeugeTresen(
  szene: Scene,
  kamera: PerspectiveCamera,
  inhalte: Inhalte,
  netze: ReturnType<typeof erzeugeNetze>,
) {
  const { servierbrett, hocker, hinuebergleiten, essen } = inhalte.balancing.gaeste;
  const { absinken } = inhalte.balancing.bewegung;
  const alle = new Group();
  alle.name = 'tresen';
  szene.add(alle);
  // Die Gäste stehen in der Welt fest, auf kurzen Bildschirmen also nicht an derselben Stelle in %B. Damit jedes Brett
  // vor seinem Gast bleibt, wird es wie auf dem Musterbildschirm hingelegt.
  const muster = kamera.clone();
  muster.aspect = MUSTER;
  muster.updateProjectionMatrix();

  const vorlage = netze.netz(servierbrett.modell);
  vorlage.updateMatrixWorld(true);
  /** Wo auf dem Brett ein Ort aus den Daten liegt, gemessen ab seiner Mitte. Die Höhe ist aus dem Modell gelesen. */
  function aufDemBrett([x, y]: Ort): Vector3 {
    const strahl = new Raycaster(new Vector3(x, 1000, -y), new Vector3(0, -1, 0));
    return new Vector3(x, strahl.intersectObject(vorlage)[0]?.point.y ?? 0, -y);
  }
  const orte = new Map<Sushi, Vector3[]>(servierbrett.plaetze.map(({ sushi, stuecke }) => [sushi, stuecke.map(aufDemBrett)]));
  const schalenOrt = aufDemBrett(servierbrett.schale.ort);
  const schalenHoehe = new Box3().setFromObject(netze.netz(servierbrett.schale.modell)).max.y;

  /** Je Sorte das Modell eines Stücks, seine Größe auf dem Brett und seine Form nach 0, 1, 2 … Bissen. */
  const sorten = new Map(
    inhalte.rezepte.map(({ id, sushi, ergibt }) => {
      const netz = netze.netz(ergibt.modell);
      const { min, max } = new Box3().setFromObject(netz);
      const formen = Array.from({ length: BISSE }, (_, bisse) =>
        bisse === 0 ? netz.geometry : netze.baue(angebissen(netze.bauplan(ergibt.modell), bisse)).geometry,
      );
      return [id, { sushi, modell: ergibt.modell, faktor: ergibt.breite / (max.x - min.x), formen }];
    }),
  );

  const bretter = hocker.map(({ brett: ort }, platz) => {
    const gruppe = new Group();
    gruppe.name = brettName(platz);
    const stuecke = new Map(
      [...sorten].map(([rezept, { sushi, modell }]) => [rezept, (orte.get(sushi) ?? []).map(() => netze.netz(modell))]),
    );
    const schale = netze.netz(servierbrett.schale.modell);
    // Sie liegt flach auf dem Brett, ihr Schatten wäre ein Zeichenaufruf ohne Bild.
    schale.castShadow = false;
    const brett = netze.netz(servierbrett.modell);
    gruppe.add(brett);
    lege(gruppe, muster, [], { ort, fuss: HOLZLEISTE });
    return { gruppe, brett, schale, stuecke };
  });

  /** Stellt ein Brett auf die Höhe, die es auf diesem Bildschirm hat. */
  function hebe(gruppe: Group): void {
    const { hoch, ab, ganz } = HUB;
    gruppe.position.y = HOLZLEISTE + MathUtils.clamp(MathUtils.mapLinear(kamera.aspect, ab, ganz, 0, hoch), 0, hoch);
    gruppe.updateMatrixWorld(true);
  }

  /** Je Platz und Nummer in `stuecke`: Wo ein Stück herkommt und wo es liegt. */
  const wege = new Map<string, Weg>();

  /** Legt die Stücke eines sitzenden Gasts auf sein Brett. `herkunft` wird von vorn verbraucht. */
  function belege(platz: number, { stuecke, isst }: Sitzend, herkunft: Pose[], sekunden: number, da: Set<string>): void {
    const { gruppe, stuecke: vorrat } = bretter[platz]!;
    const belegt = new Map<Sushi, number>();
    const genommen = new Map<string, number>();
    stuecke.forEach(({ rezept, ankunftIn, gegessen }, nummer) => {
      const sorte = sorten.get(rezept);
      if (gegessen || !sorte) return;
      const stelle = belegt.get(sorte.sushi) ?? 0;
      belegt.set(sorte.sushi, stelle + 1);
      const ziel = orte.get(sorte.sushi)?.[stelle];
      if (!ziel) return;
      const k = genommen.get(rezept) ?? 0;
      genommen.set(rezept, k + 1);
      const netz: Mesh = (vorrat.get(rezept)![k] ??= netze.netz(sorte.modell));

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

      netz.rotation.set(0, 0, 0);
      // Aus dem Stand gerechnet, so stimmt der Bissen auch nach einer Unterbrechung. Beim letzten ist das Stück fort.
      const bisse = isst?.stueck === nummer ? Math.floor((isst.seit * BISSE) / essen + TOLERANZ) : 0;
      netz.geometry = sorte.formen[Math.min(BISSE - 1, bisse)]!;
      // Auf dem Brett spart das je Stück einen Zeichenaufruf, erst unterwegs über dem Lack sieht man den Schatten.
      netz.castShadow = ankunftIn > 0;
      netz.scale.setScalar(sorte.faktor);
      netz.position.lerpVectors(weg.von, ziel, weg.von.equals(ziel) ? 1 : weich(weg.seit / absinken));
      weg.gezeigt.copy(netz.position);
      if (ankunftIn > 0 && weg.herkunft) {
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
    /** Die Gruppe eines Bretts, solange es daliegt, für die Höhe von Hinweisen darauf. */
    brett: (name: string): Group | undefined => alle.children.find((kind) => kind.name === name) as Group | undefined,
    /** Wo die Oberseite der Zahlschale auf dem Brett vor diesem Hocker im Bild erscheint, in %B. */
    schaleImBild(platz: number): Ort {
      const { gruppe } = bretter[platz]!;
      hebe(gruppe);
      return imBild(kamera, schalenOrt.clone().setY(schalenOrt.y + schalenHoehe).applyMatrix4(gruppe.matrixWorld));
    },
    /** `herkunft`: wo das im letzten Bild Geschobene zu sehen war, in der Reihenfolge der Stücke. */
    stelle(plaetze: readonly Platz[], herkunft: readonly Pose[], sekunden: number): void {
      alle.clear();
      const offen = [...herkunft];
      const da = new Set<string>();
      bretter.forEach(({ gruppe, brett, schale }, nummer) => {
        const platz = plaetze[nummer];
        const liegt = platz?.zustand === 'sitzt' || platz?.zustand === 'zahlt' || (platz?.zustand === 'geht' && platz.seit < platz.aufstehenNach - TOLERANZ);
        if (!liegt) return;
        gruppe.clear();
        gruppe.add(brett);
        alle.add(gruppe);
        hebe(gruppe);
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
