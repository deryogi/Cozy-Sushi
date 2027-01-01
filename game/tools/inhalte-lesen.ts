import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { z } from 'zod';
import { Balancing, type Inhalte, Modell, Note, Palette, Rezept, rezeptDesDurchgangs, Szene, Texte, Zutaten } from '../src/schema/index.ts';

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

/** Der Inhalt aller Datendateien. */
export type Datenbestand = Inhalte & { texte: Texte; palette: Palette; modelle: Modell[]; szenen: Szene[] };

/** Liest alle Datendateien und prüft jede für sich gegen ihr Schema. */
export function leseDatenbestand(): Datenbestand {
  return {
    ...leseInhalte(),
    texte: lies(Texte, 'content/texte/de.json'),
    palette: lies(Palette, 'assets/palette.json'),
    modelle: liesOrdner(Modell, 'assets/modelle'),
    szenen: liesOrdner(Szene, 'assets/szenen'),
  };
}

/** Jedes Modell, das Rezepte, Zutaten und Balancing nennen, mit allen Fundstellen (`<Datei>: <Stelle darin>`). */
function genannteModelle({ rezepte, zutaten, balancing }: Inhalte): Map<string, Set<string>> {
  const genannt = new Map<string, Set<string>>();
  const merke = (modell: string, stelle: string) => genannt.set(modell, (genannt.get(modell) ?? new Set()).add(stelle));

  for (const { id, ergibt, werkstuecke, handgriffe } of rezepte) {
    /** Ein Name aus `aufbau` oder `gegenstand` meint zuerst ein Werkstück, und nur ohne ein solches ein Modell. */
    const merkeName = (name: string, stelle: string) => {
      const teile = werkstuecke[name];
      if (!teile) merke(name, stelle);
      for (const { modell, fassungNach } of teile ?? []) {
        const fassungen = fassungNach ? Note.options.map((note) => `${modell}-${note}`) : [modell];
        for (const fassung of fassungen) merke(fassung, `rezepte/${id}: werkstuecke.${name}`);
      }
    };
    merke(ergibt.modell, `rezepte/${id}: ergibt.modell`);
    for (const handgriff of handgriffe) {
      const stelle = `rezepte/${id}: ${handgriff.id}`;
      for (const { modell } of handgriff.aufbau) merkeName(modell, `${stelle}.aufbau`);
      if (handgriff.geste === 'ablegen') merkeName(handgriff.gegenstand, `${stelle}.gegenstand`);
      if (handgriff.geste === 'kreisen') for (const { modell } of handgriff.stufen) merke(modell, `${stelle}.stufen`);
    }
  }
  for (const { id, regal, unterlage, modell, schneiden, fuellstaende } of zutaten.zutaten) {
    const stelle = `zutaten: ${id}`;
    merke(regal.modell, `${stelle}.regal`);
    merke(unterlage.modell, `${stelle}.unterlage`);
    if (modell) merke(modell, `${stelle}.modell`);
    if (schneiden) {
      merke(schneiden.block.modell, `${stelle}.schneiden.block`);
      merke(schneiden.faecher.modell, `${stelle}.schneiden.faecher`);
    }
    for (const stufe of fuellstaende) merke(stufe.modell, `${stelle}.fuellstaende`);
  }
  merke(balancing.teller.modell, 'balancing: teller.modell');
  for (const { modell } of balancing.zutatenreihe.plaetze) merke(modell, 'balancing: zutatenreihe.plaetze');
  merke(balancing.lager.tuer.modell, 'balancing: lager.tuer.modell');
  merke(balancing.lager.regal.modell, 'balancing: lager.regal.modell');
  merke(balancing.ablage.modell, 'balancing: ablage.modell');
  for (const art of balancing.gaeste.arten) merke(art, 'balancing: gaeste.arten');
  return genannt;
}

/** Erste Zutat und Handgriffe bis vor den Belag: Solange die Sorte offen ist, gelten die der ersten Sorte dieser Art. */
function vorDemBelag({ zutaten, handgriffe }: Rezept) {
  const belag = handgriffe.findIndex((h) => h.geste === 'ablegen' && 'zutat' in h.start);
  return [zutaten[0], handgriffe.slice(0, belag < 0 ? undefined : belag)];
}

/** `fehlendeModelle` nennt je Modell auch, wo es gebraucht wird. Das ist ein Hinweis, kein Fehler. */
export type Pruefbericht = { anzahl: string; fehler: string[]; fehlendeModelle: string[] };

/** Prüft alle Datendateien gegen ihr Schema und alle Verweise zwischen ihnen. */
export function pruefeInhalte(): Pruefbericht {
  return pruefeVerweise(leseDatenbestand());
}

/** Prüft, was das Schema nicht sehen kann, weil es immer nur eine Datei kennt: die Verweise zwischen den Dateien. */
export function pruefeVerweise(daten: Datenbestand): Pruefbericht {
  const { rezepte, zutaten, balancing, texte, palette, modelle, szenen } = daten;
  const fehler: string[] = [];
  const verlange = (bedingung: boolean, meldung: string) => {
    if (!bedingung) fehler.push(meldung);
  };
  const fassung = new Map(zutaten.zutaten.map(({ id, fasst }) => [id, fasst]));
  const modellIds = new Set(modelle.map((m) => m.id));

  for (const modell of modelle) {
    for (const farbe of Object.values(modell.farben)) {
      verlange(farbe in palette.farben, `Modell ${modell.id}: Farbe "${farbe}" fehlt in der Palette`);
    }
  }
  for (const szene of szenen) {
    verlange(szene.hintergrund in palette.farben, `Szene ${szene.id}: Farbe "${szene.hintergrund}" fehlt in der Palette`);
    for (const { modell } of szene.modelle) {
      verlange(modellIds.has(modell), `Szene ${szene.id}: Modell "${modell}" fehlt`);
    }
  }
  for (const stufe of balancing.qualitaetsstufen) {
    verlange(`stufe.${stufe.id}` in texte, `Text "stufe.${stufe.id}" fehlt`);
  }
  for (const rezept of rezepte) {
    verlange(`rezept.${rezept.id}` in texte, `Text "rezept.${rezept.id}" fehlt`);
    for (const { zutat, menge } of rezept.zutaten) {
      const fasst = fassung.get(zutat);
      verlange(fasst !== undefined, `Rezept ${rezept.id}: Zutat "${zutat}" fehlt`);
      verlange(menge <= (fasst ?? menge), `Rezept ${rezept.id}: braucht ${menge} "${zutat}", eine Schüssel fasst nur ${fasst}`);
    }
    // Die erste Zutat landet in der Mitte des ersten Handgriffs, und nur Kreisen hat eine.
    verlange(rezept.handgriffe[0]!.geste === 'kreisen', `Rezept ${rezept.id}: lässt sich nicht beginnen, der erste Handgriff muss kreisen sein`);
    verlange(
      balancing.ablage.plaetze.some(({ sushi }) => sushi === rezept.sushi),
      `Rezept ${rezept.id}: balancing: ablage.plaetze hat keinen Platz für "${rezept.sushi}"`,
    );
    const letzter = rezept.handgriffe.at(-1)!;
    verlange(
      letzter.geste === 'ablegen' && isDeepStrictEqual(letzter.ziel, balancing.teller.ort),
      `Rezept ${rezept.id}, ${letzter.id}: ziel ist nicht teller.ort aus balancing`,
    );
    const erstes = rezeptDesDurchgangs({ sushi: rezept.sushi, rezept: null }, rezepte);
    verlange(
      isDeepStrictEqual(vorDemBelag(rezept), vorDemBelag(erstes)),
      `Rezept ${rezept.id}: Erste Zutat und Handgriffe bis zum Belag müssen dieselben sein wie bei ${erstes.id}`,
    );
    for (const handgriff of rezept.handgriffe) {
      verlange(`handgriff.${handgriff.id}` in texte, `Text "handgriff.${handgriff.id}" fehlt`);
      if (handgriff.geste === 'ausstreichen') {
        verlange(
          handgriff.noetig <= handgriff.spalten * handgriff.zeilen,
          `Rezept ${rezept.id}, ${handgriff.id}: noetig ist größer als die Zahl der Kästchen`,
        );
      }
    }
  }

  return {
    anzahl: `${rezepte.length} Rezepte, ${zutaten.zutaten.length} Zutaten, ${modelle.length} Modelle, ${szenen.length} Szenen, ${Object.keys(texte).length} Texte`,
    fehler,
    fehlendeModelle: [...genannteModelle(daten)]
      .filter(([modell]) => !modellIds.has(modell))
      .map(([modell, stellen]) => `${modell} (${[...stellen].join('; ')})`)
      .sort(),
  };
}
