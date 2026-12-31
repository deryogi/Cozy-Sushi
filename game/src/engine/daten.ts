import { Balancing, type Inhalte, Modell, Palette, Rezept, Szene, Texte, Zutaten } from '../schema/index.ts';
import palettenDatei from '../../assets/palette.json';
import balancingDatei from '../../content/balancing/balancing.json';
import texteDatei from '../../content/texte/de.json';
import zutatenDatei from '../../content/zutaten.json';

const modellDateien = import.meta.glob('../../assets/modelle/*.json', { eager: true, import: 'default' });
const szenenDateien = import.meta.glob('../../assets/szenen/*.json', { eager: true, import: 'default' });
const rezeptDateien = import.meta.glob('../../content/rezepte/*.json', { eager: true, import: 'default' });

export const palette: Palette = Palette.parse(palettenDatei);
export const texte: Texte = Texte.parse(texteDatei);
export const inhalte: Inhalte = {
  rezepte: Object.values(rezeptDateien).map((datei) => Rezept.parse(datei)),
  zutaten: Zutaten.parse(zutatenDatei),
  balancing: Balancing.parse(balancingDatei),
};

export function ladeModell(id: string): Modell {
  const datei = modellDateien[`../../assets/modelle/${id}.json`];
  if (datei === undefined) throw new Error(`Modell "${id}" fehlt in assets/modelle/`);
  return Modell.parse(datei);
}

export function ladeSzene(id: string): Szene {
  const datei = szenenDateien[`../../assets/szenen/${id}.json`];
  if (datei === undefined) throw new Error(`Szene "${id}" fehlt in assets/szenen/`);
  return Szene.parse(datei);
}
