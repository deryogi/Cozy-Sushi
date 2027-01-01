import { palette } from '../engine/index.ts';
import type { ErzeugeOberflaeche } from '../schema/index.ts';
import { erzeugeBlueten } from './blueten.ts';

/** Die Farben aus der Palette, die `stil.css` als `--farbe-<name>` benutzt. */
const FARBEN = ['nacht', 'porzellan-rand', 'laterne', 'laterne-rippe'];

/** Alles, was über dem Bild liegt und den Spielstand zeigt. Liest nur, meldet nichts und lässt jede Berührung durch. */
export const erzeugeOberflaeche: ErzeugeOberflaeche = (ziel) => {
  for (const name of FARBEN) {
    const farbe = palette.farben[name];
    if (!farbe) throw new Error(`Farbe "${name}" fehlt in assets/palette.json`);
    ziel.style.setProperty(`--farbe-${name}`, farbe.farbe);
  }
  const zeigeBlueten = erzeugeBlueten(ziel);
  return {
    aktualisiere({ stand }) {
      zeigeBlueten(stand, { breite: ziel.clientWidth, hoehe: ziel.clientHeight });
    },
  };
};
