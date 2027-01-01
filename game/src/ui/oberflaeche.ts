import { palette } from '../engine/index.ts';
import type { ErzeugeOberflaeche } from '../schema/index.ts';
import { erzeugeBlueten } from './blueten.ts';
import { erzeugeKnoepfe } from './knoepfe.ts';

/** Die Farben aus der Palette, die `stil.css` als `--farbe-<name>` benutzt. */
const FARBEN = ['nacht', 'holz-dunkel', 'porzellan-rand', 'laterne', 'laterne-rippe'];

/** Alles, was über dem Bild liegt und den Spielstand zeigt. Liest nur, gemeldet wird allein der Tipp auf einen Knopf. */
export const erzeugeOberflaeche: ErzeugeOberflaeche = (ziel, melde) => {
  for (const name of FARBEN) {
    const farbe = palette.farben[name];
    if (!farbe) throw new Error(`Farbe "${name}" fehlt in assets/palette.json`);
    ziel.style.setProperty(`--farbe-${name}`, farbe.farbe);
  }
  const zeigeKnoepfe = erzeugeKnoepfe(ziel, melde);
  const zeigeBlueten = erzeugeBlueten(ziel);
  return {
    aktualisiere({ stand }) {
      const bildschirm = { breite: ziel.clientWidth, hoehe: ziel.clientHeight };
      zeigeKnoepfe(stand, bildschirm);
      zeigeBlueten(stand, bildschirm);
    },
  };
};
