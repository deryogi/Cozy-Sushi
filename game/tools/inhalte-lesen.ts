import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import type { z } from 'zod';
import { Balancing, type Inhalte, Modell, Palette, Rezept, Szene, Texte, Zutaten } from '../src/schema/index.ts';

const wurzel = join(import.meta.dirname, '..');

function lies<S extends z.ZodType>(schema: S, pfad: string): z.output<S> {
  const ergebnis = schema.safeParse(JSON.parse(readFileSync(join(wurzel, pfad), 'utf8')));
  if (ergebnis.success) return ergebnis.data;
  const fehler = ergebnis.error.issues.map((i) => `  ${i.path.join('.') || '(Datei)'}: ${i.message}`);
  throw new Error(`${pfad}\n${fehler.join('\n')}`);
}

function liesOrdner<S extends z.ZodType<{ id: string }>>(schema: S, ordner: string): z.output<S>[] {
  return readdirSync(join(wurzel, ordner))
    .filter((datei) => datei.endsWith('.json'))
    .map((datei) => {
      const inhalt = lies(schema, `${ordner}/${datei}`);
      if (inhalt.id !== basename(datei, '.json')) throw new Error(`${ordner}/${datei}\n  id "${inhalt.id}" passt nicht zum Dateinamen`);
      return inhalt;
    });
}

/** Spieldaten von der Festplatte, für Werkzeuge und Bots außerhalb des Browsers. */
export function leseInhalte(): Inhalte {
  return {
    rezepte: liesOrdner(Rezept, 'content/rezepte'),
    zutaten: lies(Zutaten, 'content/zutaten.json'),
    balancing: lies(Balancing, 'content/balancing/balancing.json'),
  };
}

export type Pruefbericht = { anzahl: string; fehler: string[]; fehlendeModelle: string[] };

/** Prüft alle Datendateien gegen ihr Schema und alle Verweise zwischen ihnen. */
export function pruefeInhalte(): Pruefbericht {
  const { rezepte, zutaten, balancing } = leseInhalte();
  const texte = lies(Texte, 'content/texte/de.json');
  const palette = lies(Palette, 'assets/palette.json');
  const modelle = liesOrdner(Modell, 'assets/modelle');
  const szenen = liesOrdner(Szene, 'assets/szenen');

  const fehler: string[] = [];
  const verlange = (bedingung: boolean, meldung: string) => {
    if (!bedingung) fehler.push(meldung);
  };
  const zutatenIds = new Set(zutaten.zutaten.map((z) => z.id));
  const fehlendeModelle = new Set<string>();
  const merkeModell = (id: string) => {
    if (!existsSync(join(wurzel, `assets/modelle/${id}.json`))) fehlendeModelle.add(id);
  };

  for (const modell of modelle) {
    for (const farbe of Object.values(modell.farben)) {
      verlange(farbe in palette.farben, `Modell ${modell.id}: Farbe "${farbe}" fehlt in der Palette`);
    }
  }
  for (const szene of szenen) {
    verlange(szene.hintergrund in palette.farben, `Szene ${szene.id}: Farbe "${szene.hintergrund}" fehlt in der Palette`);
    for (const { modell } of szene.modelle) {
      verlange(modelle.some((m) => m.id === modell), `Szene ${szene.id}: Modell "${modell}" fehlt`);
    }
  }
  for (const stufe of balancing.qualitaetsstufen) {
    verlange(`stufe.${stufe.id}` in texte, `Text "stufe.${stufe.id}" fehlt`);
  }
  for (const rezept of rezepte) {
    verlange(`rezept.${rezept.id}` in texte, `Text "rezept.${rezept.id}" fehlt`);
    for (const id of rezept.zutaten) verlange(zutatenIds.has(id), `Rezept ${rezept.id}: Zutat "${id}" fehlt`);
    for (const handgriff of rezept.handgriffe) {
      verlange(`handgriff.${handgriff.id}` in texte, `Text "handgriff.${handgriff.id}" fehlt`);
      handgriff.aufbau.forEach((teil) => merkeModell(teil.modell));
      if (handgriff.geste === 'ablegen') merkeModell(handgriff.gegenstand);
      if (handgriff.geste === 'ausstreichen') {
        verlange(
          handgriff.noetig <= handgriff.spalten * handgriff.zeilen,
          `Rezept ${rezept.id}, ${handgriff.id}: noetig ist größer als die Zahl der Kästchen`,
        );
      }
    }
  }

  return {
    anzahl: `${rezepte.length} Rezepte, ${modelle.length} Modelle, ${szenen.length} Szenen, ${Object.keys(texte).length} Texte`,
    fehler,
    fehlendeModelle: [...fehlendeModelle].sort(),
  };
}
