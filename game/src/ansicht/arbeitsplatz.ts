/** Der Arbeitsplatz in 3D: stellt je Bild auf die Theke, was laut Spielstand dort liegt. */
import { Group } from 'three';
import { inhalte, ladeModell } from '../engine/index.ts';
import { type Buehne, erzeugeVoxelmaterial } from '../grafik/index.ts';
import type { Anzeige, Modell } from '../schema/index.ts';
import { aufstellung } from './aufstellung.ts';
import { erzeugeNetze } from './netze.ts';
import { lege, staple } from './werkstueck.ts';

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
  const baueNetz = erzeugeNetze(holeModell, erzeugeVoxelmaterial(), {
    [teller.modell]: { breite: teller.durchmesser, tiefe: teller.durchmesser },
  });
  let stehen = new Map<string, Group>();

  return {
    aktualisiere({ stand }) {
      const naechste = new Map<string, Group>();
      tisch.clear();
      aufstellung(stand, inhalte).forEach(({ name, ort, teile }, nummer) => {
        // Nur was sich in Reihenfolge, Name oder Modellen ändert, wird neu gebaut.
        const kennung = [nummer, name, ...teile.map((teil) => teil.modell)].join(' ');
        let werkstueck = stehen.get(kennung);
        if (!werkstueck) {
          werkstueck = new Group().add(...teile.map((teil) => baueNetz(teil.modell)));
          werkstueck.name = name;
        }
        staple(werkstueck, teile.map((teil) => teil.versatz));
        lege(werkstueck, buehne.kamera, tisch.children, { ort });
        tisch.add(werkstueck);
        naechste.set(kennung, werkstueck);
      });
      stehen = naechste;
    },
  };
}
