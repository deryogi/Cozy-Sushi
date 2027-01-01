import { palette } from '../engine/index.ts';
import type { ErzeugeOberflaeche } from '../schema/index.ts';
import { erzeugeBlueten } from './blueten.ts';
import { erzeugeGeld } from './geld.ts';
import { FREIER_RAND_OBEN } from './lage-auf-dem-schirm.ts';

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
  const zeigeGeld = erzeugeGeld(ziel);
  return {
    aktualisiere({ stand }, ereignisse, sekunden) {
      const bildschirm = { breite: ziel.clientWidth, hoehe: ziel.clientHeight };
      ziel.style.setProperty('--pb', `${bildschirm.breite / 100}px`);
      ziel.style.setProperty('--freier-rand', `${FREIER_RAND_OBEN * bildschirm.hoehe}px`);
      zeigeBlueten(stand, ereignisse, sekunden, bildschirm);
      zeigeGeld(stand.geld, ereignisse, sekunden);
    },
  };
};
