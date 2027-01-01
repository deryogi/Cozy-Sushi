/**
 * Die Ablage rechts (Design 2.7): das Brettchen, was darauf liegt, und der Umriss dort, wohin das Gezogene passt.
 * Alles steht in einer Gruppe und gleitet so von selbst zusammen. Ort und Streckung der Gruppe kommen immer aus
 * dem leeren Brettchen, erst danach kommt hinein, was darauf liegt (Architektur, Regel 3).
 */
import { Box3, Group, type Mesh, type PerspectiveCamera, Raycaster, type Scene, Vector3 } from 'three';
import { erzeugeZielumriss, type Hinweis } from '../grafik/index.ts';
import { type Ereignis, type Gezogen, type Inhalte, type Ort, type Spielstand, type Sushi } from '../schema/index.ts';
import { AM_FINGER } from './aufstellung.ts';
import { rechtsDa, ueberDemMuell, vonRechts } from './lager.ts';
import type { erzeugeNetze } from './netze.ts';
import { TOLERANZ, UEBER } from './werte.ts';
import { kippe, lege } from './werkstueck.ts';


/** Ein Stück auf der Ablage, wie `bewegung` und `rueckmeldung` es brauchen. */
export type Abgelegtes = { id: string; aus: string; eigen: boolean; sushi: Sushi; netz: Mesh; gruppe: Group };

/**
 * Wo die Mitte des Brettchens in %B steht, null, solange es nicht zu sehen ist. Es kommt und geht gemeinsam mit der
 * Lagertür nach rechts. `herein` sagt, wie weit es in Bildzeit wieder hereingeglitten ist.
 */
export function brettOrt(stand: Readonly<Spielstand>, inhalte: Inhalte, herein = 1): Ort | null {
  const { ort, breite } = inhalte.balancing.ablage;
  const da = rechtsDa(stand, inhalte);
  return da === null ? null : vonRechts(ort, breite, Math.min(da, herein));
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
  const { ablage, bewegung: zeiten } = inhalte.balancing;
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

  /** Wo die Stücke einer Art liegen, in der Reihenfolge des Hinlegens. */
  const orteFuer = (sushi: Sushi | undefined): readonly Ort[] => ablage.plaetze.find((eintrag) => eintrag.sushi === sushi)?.stuecke ?? [];
  const rezeptVon = (id: string | undefined) => inhalte.rezepte.find((eintrag) => eintrag.id === id);

  /** Das Rezept `id` auf dem `nummer`-ten Platz seiner Art. null, wenn es das Rezept oder so viele Plätze nicht gibt. */
  function stellplatz(id: string, nummer: number): Stellplatz | null {
    const kennung = `${id} ${nummer}`;
    let platz = vorrat.get(kennung);
    if (platz !== undefined) return platz;
    const rezept = rezeptVon(id);
    const wo = orteFuer(rezept?.sushi)[nummer];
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
  for (const { id, sushi } of inhalte.rezepte) orteFuer(sushi).forEach((_, nummer) => stellplatz(id, nummer));

  let wippen: { sushi: Sushi; seit: number } | null = null;

  return {
    gruppe,
    /** Nach `bewegung`: Das Liegende einer Art wippt einmal, so lange wie das Federn (Design 2.7). */
    wippe(ereignisse: readonly Ereignis[], sekunden: number, liegt: readonly Abgelegtes[]): void {
      if (wippen) wippen.seit += sekunden;
      for (const ereignis of ereignisse) if (ereignis.art === 'ablageWippt') wippen = { sushi: ereignis.sushi, seit: 0 };
      if (!wippen) return;
      if (wippen.seit >= zeiten.federn - TOLERANZ) {
        wippen = null;
        return;
      }
      for (const { sushi, netz } of liegt) if (sushi === wippen.sushi) kippe([netz], wippen.seit / zeiten.federn);
    },
    stelle(stand: Readonly<Spielstand>, gezogen: Gezogen | null, herein = 1): Abgelegtes[] {
      gruppe.clear();
      const ort = brettOrt(stand, inhalte, herein);
      if (!ort) return [];
      gruppe.add(brett);
      lege(gruppe, kamera, [], { ort });

      const belegt = new Map<Sushi, number>();
      const jeArt = (sushi: Sushi) => stand.ablage.filter(({ rezept }) => rezeptVon(rezept)?.sushi === sushi).length;
      // Was am Finger schwebt, fehlt hier: die ältesten Stücke seiner Sorte. Die übrigen bleiben, wo sie liegen.
      let amFinger = gezogen?.was === 'vorrat' ? gezogen.stuecke : 0;
      // Über dem Müll hängt alles von diesem Platz daran, egal welcher Sorte.
      const weg = gezogen?.was === 'vorrat' && ueberDemMuell(gezogen) ? rezeptVon(gezogen.rezept)?.sushi : undefined;
      const liegt = stand.ablage.flatMap(({ rezept }, nummer): Abgelegtes[] => {
        const { sushi, ergibt } = rezeptVon(rezept) ?? {};
        if (!sushi) return [];
        const davor = belegt.get(sushi) ?? 0;
        belegt.set(sushi, davor + 1);
        if (sushi === weg) return [];
        if (gezogen?.was === 'vorrat' && gezogen.rezept === rezept && amFinger > 0) {
          amFinger--;
          return [];
        }
        const platz = stellplatz(rezept, davor);
        if (!platz) return [];
        const { netz } = platz;
        netz.position.copy(platz.ort);
        netz.scale.setScalar(platz.faktor);
        netz.rotation.set(0, 0, 0);
        gruppe.add(netz);
        // Von mehreren Stücken in der Hand kommt jedes aus seinem eigenen: die neuesten zuerst gezählt.
        const eigen = ergibt!.stuecke > 1;
        const aus = eigen ? `${AM_FINGER}-${jeArt(sushi) - 1 - davor}` : AM_FINGER;
        return [{ id: `ablage-${nummer}`, aus, eigen, sushi, netz, gruppe }];
      });

      const rezept = rezeptVon(stand.vorDemChef?.rezept);
      if (gezogen?.was === 'fertiges' && gezogen.ziel?.art === 'ablage' && rezept) {
        for (let i = 0; i < gezogen.ziel.stuecke; i++) {
          const frei = stellplatz(rezept.id, (belegt.get(rezept.sushi) ?? 0) + i);
          if (frei) gruppe.add(frei.umriss);
        }
      }
      return liegt;
    },
  };
}
