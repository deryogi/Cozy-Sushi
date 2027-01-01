/** Der Arbeitsplatz in 3D: stellt je Bild auf die Theke, was laut Spielstand dort liegt. */
import { Box3, Group, type Mesh } from 'three';
import { inhalte, ladeModell } from '../engine/index.ts';
import { type Buehne, erzeugeVoxelmaterial } from '../grafik/index.ts';
import type { Anzeige, Modell } from '../schema/index.ts';
import { aufstellung } from './aufstellung.ts';
import { erzeugeBewegung } from './bewegung.ts';
import { erzeugeFuehrungen, fuehrung } from './fuehrungen.ts';
import { erzeugeNetze } from './netze.ts';
import { lege, staple } from './werkstueck.ts';

/** So weit schwebt der Fuß des Gezogenen über dem Höchsten, was sonst daliegt (Architektur, Regel 3). */
const SCHWEBT_UEBER = 2;

const oberkante = (ding: Group): number => new Box3().setFromObject(ding).max.y;

/**
 * Hängt den Arbeitsplatz in die Bühne ein. Die Kamera der Bühne muss gestellt sein, also die Bühne aus
 * `stelleSzeneAuf`. Gezeichnet wird hier nicht.
 */
export function erzeugeArbeitsplatz(
  buehne: Pick<Buehne, 'szene' | 'kamera'>,
  holeModell: (id: string) => Modell = ladeModell,
): Anzeige {
  const tisch = new Group();
  tisch.name = 'arbeitsplatz';
  buehne.szene.add(tisch);
  const { teller } = inhalte.balancing.vorDemChef;
  const netze = erzeugeNetze(holeModell, erzeugeVoxelmaterial(), {
    [teller.modell]: { breite: teller.durchmesser, tiefe: teller.durchmesser },
  });
  const zeigeFuehrungen = erzeugeFuehrungen(buehne.szene, buehne.kamera, inhalte, netze.bauplan);
  const bewegung = erzeugeBewegung(inhalte);
  let stehen = new Map<string, Group>();

  return {
    aktualisiere({ stand, gezogen }, ereignisse, sekunden) {
      const liegt = aufstellung(stand, inhalte, gezogen, netze.vorhanden);
      bewegung.bereiteVor(liegt, sekunden);
      const hinweise = fuehrung(stand, inhalte, liegt);
      let arbeitshoehe = 0;

      const naechste = new Map<string, Group>();
      tisch.clear();
      const gruppen = liegt.map(({ name, ort, teile, schwebt }, nummer) => {
        // Nur was sich in Reihenfolge, Name oder Modellen ändert, wird neu gebaut.
        const kennung = [nummer, name, ...teile.map((teil) => teil.modell)].join(' ');
        let werkstueck = stehen.get(kennung);
        if (!werkstueck) {
          werkstueck = new Group().add(...teile.map((teil) => netze.netz(teil.modell)));
          werkstueck.name = name;
        }
        // Vom letzten Bild kann das Netz noch gestaucht oder gedreht sein. Hingelegt wird es ungedreht: Der Kasten um
        // schräg gedrehten Reis reicht bis über die Scheibe daneben, und er läge plötzlich auf ihr.
        for (const netz of werkstueck.children as Mesh[]) {
          netz.scale.set(1, 1, 1);
          netz.rotation.y = 0;
        }
        staple(werkstueck, teile.map((teil) => teil.versatz));
        if (hinweise?.stueck === nummer) {
          lege(werkstueck, buehne.kamera, tisch.children, { ort: hinweise.dort });
          arbeitshoehe = oberkante(werkstueck);
        }
        const fuss = schwebt ? Math.max(0, ...(tisch.children as Group[]).map(oberkante)) + SCHWEBT_UEBER : undefined;
        lege(werkstueck, buehne.kamera, tisch.children, { ort, fuss });
        tisch.add(werkstueck);
        naechste.set(kennung, werkstueck);
        return werkstueck;
      });
      stehen = naechste;

      bewegung.bewege(stand, gezogen, ereignisse, liegt, gruppen, buehne.kamera);
      zeigeFuehrungen(hinweise?.bilder ?? [], arbeitshoehe);
    },
  };
}
