/**
 * Die Ablage rechts (Design 2.7): das Brettchen, was darauf liegt, und der Umriss dort, wohin das Gezogene passt.
 * Alles steht in einer Gruppe und gleitet so von selbst zusammen. Ort und Streckung der Gruppe kommen immer aus
 * dem leeren Brettchen, erst danach kommt hinein, was darauf liegt (Architektur, Regel 3).
 */
import { Box3, Group, type Mesh, type PerspectiveCamera, Raycaster, type Scene, Vector3 } from 'three';
import { erzeugeZielumriss, type Hinweis } from '../grafik/index.ts';
import { type Ereignis, type Gezogen, type Inhalte, lage, type Ort, type Spielstand } from '../schema/index.ts';
import { AM_FINGER } from './aufstellung.ts';
import type { erzeugeNetze } from './netze.ts';
import { hinterDemRand, weich, zwischen } from './weg.ts';
import { kippe, lege } from './werkstueck.ts';

/** So weit schwebt der Umriss über dem Boden der Mulde, damit nichts flimmert. */
const UEBER = 0.2;
/** Die Dauern rechnen mit Rundungsfehlern, wie bei den Regeln. */
const TOLERANZ = 0.000001;

/** Ein Stück auf der Ablage, wie `bewegung` und `rueckmeldung` es brauchen. */
export type Abgelegtes = { id: string; aus: string; rezept: string; netz: Mesh; gruppe: Group };

/**
 * Wo die Mitte des Brettchens in %B steht, null, solange es nicht zu sehen ist. Beginnt ein Durchgang, gleitet es
 * nach rechts hinaus, nach den Blüten wieder herein.
 */
export function brettOrt(stand: Readonly<Spielstand>, { balancing }: Inhalte): Ort | null {
  const { ablage, ablauf } = balancing;
  const draussen: Ort = [hinterDemRand(1, ablage.breite), ablage.ort[1]];
  switch (lage(stand)) {
    case 'handgriff':
    case 'blueten':
      return null;
    case 'uebergang':
      if (stand.durchgang!.handgriffe.length > 0) return null;
      return zwischen(ablage.ort, draussen, weich(stand.ablauf!.seit / ablauf.uebergang));
    case 'zumRuheplatz':
      return zwischen(draussen, ablage.ort, weich(stand.ablauf!.seit / ablauf.tellerGleitet));
    default:
      return ablage.ort;
  }
}

/**
 * Hängt die Ablage in die Szene. `stelle` baut je Bild auf, was laut Stand darauf liegt, und gibt die Stücke
 * zurück, `wippe` lässt danach wippen, was nicht angenommen oder angetippt wurde. Netze und Umrisse für alles, was
 * einen Knopf hat, entstehen schon hier.
 */
export function erzeugeAblage(
  szene: Scene,
  kamera: PerspectiveCamera,
  inhalte: Inhalte,
  netze: ReturnType<typeof erzeugeNetze>,
) {
  const { ablage, vorDemChef, bewegung: zeiten } = inhalte.balancing;
  const gruppe = new Group();
  gruppe.name = 'ablage';
  szene.add(gruppe);
  const brett = netze.netz(ablage.modell);
  brett.updateMatrixWorld(true);

  /** Wo auf dem Brett ein Ort aus den Daten liegt: In %B wächst y nach hinten, im Modell z nach vorn. */
  function aufDemBrett([x, y]: Ort): Vector3 {
    const stelle = new Vector3(x - ablage.ort[0], 0, ablage.ort[1] - y);
    const strahl = new Raycaster(new Vector3(stelle.x, 1000, stelle.z), new Vector3(0, -1, 0));
    // Der Boden der Mulde, aus dem Modell gelesen.
    return stelle.setY(strahl.intersectObject(brett)[0]?.point.y ?? 0);
  }

  type Stellplatz = { netz: Mesh; ort: Vector3; faktor: number; umriss: Hinweis };
  const vorrat = new Map<string, Stellplatz | null>();

  /** Der `nummer`-te Platz einer Sorte. null, wenn es das Rezept oder so viele Plätze nicht gibt. */
  function stellplatz(id: string, nummer: number): Stellplatz | null {
    const kennung = `${id} ${nummer}`;
    let platz = vorrat.get(kennung);
    if (platz !== undefined) return platz;
    const rezept = inhalte.rezepte.find((eintrag) => eintrag.id === id);
    const wo = ablage.plaetze.find((eintrag) => eintrag.rezept === id)?.stuecke[nummer];
    platz = null;
    if (rezept && wo) {
      const { modell, breite } = rezept.ergibt;
      const netz = netze.netz(modell);
      const { min, max } = new Box3().setFromObject(netz);
      const ort = aufDemBrett(wo);
      const umriss = erzeugeZielumriss([netze.bauplan(modell)], breite);
      umriss.position.copy(ort).y += UEBER;
      platz = { netz, ort, faktor: breite / (max.x - min.x), umriss };
    }
    vorrat.set(kennung, platz);
    return platz;
  }
  for (const { rezept } of vorDemChef.knoepfe) {
    const orte = ablage.plaetze.find((eintrag) => eintrag.rezept === rezept)?.stuecke ?? [];
    orte.forEach((_, nummer) => stellplatz(rezept, nummer));
  }

  let wippen: { rezept: string; seit: number } | null = null;

  return {
    gruppe,
    /** Nach `bewegung`: Das Liegende einer Sorte wippt einmal, so lange wie das Federn (Design 2.7). */
    wippe(ereignisse: readonly Ereignis[], sekunden: number, liegt: readonly Abgelegtes[]): void {
      if (wippen) wippen.seit += sekunden;
      for (const ereignis of ereignisse) if (ereignis.art === 'ablageWippt') wippen = { rezept: ereignis.rezept, seit: 0 };
      if (!wippen) return;
      if (wippen.seit >= zeiten.federn - TOLERANZ) {
        wippen = null;
        return;
      }
      for (const { rezept, netz } of liegt) if (rezept === wippen.rezept) kippe([netz], wippen.seit / zeiten.federn);
    },
    stelle(stand: Readonly<Spielstand>, gezogen: Gezogen | null): Abgelegtes[] {
      gruppe.clear();
      const ort = brettOrt(stand, inhalte);
      if (!ort) return [];
      gruppe.add(brett);
      lege(gruppe, kamera, [], { ort });

      const belegt = new Map<string, number>();
      const liegt = stand.ablage.flatMap(({ rezept }, nummer): Abgelegtes[] => {
        const davor = belegt.get(rezept) ?? 0;
        belegt.set(rezept, davor + 1);
        const platz = stellplatz(rezept, davor);
        if (!platz) return [];
        const { netz } = platz;
        netz.position.copy(platz.ort);
        netz.scale.setScalar(platz.faktor);
        netz.rotation.set(0, 0, 0);
        gruppe.add(netz);
        return [{ id: `ablage-${nummer}`, aus: AM_FINGER, rezept, netz, gruppe }];
      });

      const sorte = stand.vorDemChef?.rezept;
      if (gezogen?.was === 'fertiges' && gezogen.ziel && sorte) {
        for (let i = 0; i < gezogen.ziel.stuecke; i++) {
          const frei = stellplatz(sorte, (belegt.get(sorte) ?? 0) + i);
          if (frei) gruppe.add(frei.umriss);
        }
      }
      return liegt;
    },
  };
}
