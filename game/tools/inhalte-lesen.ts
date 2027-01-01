import { readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { z } from 'zod';
import { Balancing, type Inhalte, Modell, Note, Palette, Rezept, rezeptDesDurchgangs, sortenhandgriff, Szene, tellerorte, Texte, Zutaten } from '../src/schema/index.ts';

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

/** Flache Bilder, die der Code beim Namen nennt und keine Datei. */
const FESTE_BILDER = ['bild-pfoetchen', 'bild-herz'];

/** Andere Haltungen eines Gasts. Fehlt eine, bleibt im Spiel das Modell ohne Zusatz stehen. */
const HALTUNGEN = ['satt', 'winkt'];

/**
 * Jedes Modell, das Rezepte, Zutaten und Balancing nennen, dazu die festen Bilder, mit allen Fundstellen
 * (`<Datei>: <Stelle darin>`). `noetig` sind die fürs Bedienen: Fehlt eines davon, ist das ein Fehler.
 */
function genannteModelle({ rezepte, zutaten, balancing }: Inhalte) {
  const genannt = new Map<string, Set<string>>();
  const noetig = new Set<string>();
  const merke = (modell: string, stelle: string) => genannt.set(modell, (genannt.get(modell) ?? new Set()).add(stelle));
  const verlange = (modell: string, stelle: string) => {
    noetig.add(modell);
    merke(modell, stelle);
  };

  for (const { id, ergibt, werkstuecke, handgriffe, fertig } of rezepte) {
    /** Ein Name aus `aufbau`, `gegenstand` oder `fertig` meint zuerst ein Werkstück, und nur ohne ein solches ein Modell. */
    const merkeName = (name: string, stelle: string) => {
      const teile = werkstuecke[name];
      if (!teile) merke(name, stelle);
      for (const { modell, fassungNach } of teile ?? []) {
        const fassungen = fassungNach ? Note.options.map((note) => `${modell}-${note}`) : [modell];
        for (const fassung of fassungen) merke(fassung, `rezepte/${id}: werkstuecke.${name}`);
      }
    };
    merke(ergibt.modell, `rezepte/${id}: ergibt.modell`);
    verlange(ergibt.bild, `rezepte/${id}: ergibt.bild`);
    for (const handgriff of handgriffe) {
      const stelle = `rezepte/${id}: ${handgriff.id}`;
      for (const { modell } of handgriff.aufbau) merkeName(modell, `${stelle}.aufbau`);
      if (handgriff.geste === 'ablegen') merkeName(handgriff.gegenstand, `${stelle}.gegenstand`);
      if (handgriff.geste === 'kreisen') for (const { modell } of handgriff.stufen) merke(modell, `${stelle}.stufen`);
      if (handgriff.geste === 'ausstreichen') merke(handgriff.klumpen.modell, `${stelle}.klumpen`);
      if (handgriff.geste === 'rollen') merke(handgriff.rolle, `${stelle}.rolle`);
      if (handgriff.geste === 'linie') for (const { modell } of handgriff.schnitte) merkeName(modell, `${stelle}.schnitte`);
      if ('wird' in handgriff) merkeName(handgriff.wird, `${stelle}.wird`);
    }
    merkeName(fertig.stueck, `rezepte/${id}: fertig.stueck`);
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
  for (const { modell } of balancing.zutatenreihe.plaetze) merke(modell, 'balancing: zutatenreihe.plaetze');
  merke(balancing.lager.tuer.modell, 'balancing: lager.tuer.modell');
  merke(balancing.lager.regal.modell, 'balancing: lager.regal.modell');
  merke(balancing.ablage.modell, 'balancing: ablage.modell');
  const { arten, teller, stapel } = balancing.gaeste;
  for (const art of arten) {
    verlange(art, 'balancing: gaeste.arten');
    for (const haltung of HALTUNGEN) merke(`${art}-${haltung}`, 'balancing: gaeste.arten, andere Haltung');
  }
  verlange(teller.modell, 'balancing: gaeste.teller.modell');
  verlange(teller.benutzt, 'balancing: gaeste.teller.benutzt');
  verlange(teller.schale.modell, 'balancing: gaeste.teller.schale');
  verlange(stapel.modell, 'balancing: gaeste.stapel.modell');
  verlange(balancing.muell.modell, 'balancing: muell.modell');
  verlange(balancing.muell.offen, 'balancing: muell.offen');
  for (const bild of FESTE_BILDER) verlange(bild, 'festes Bild');
  return { genannt, noetig };
}

/** Zutaten und Handgriffe vor Belag oder Füllung: Solange die Sorte offen ist, gelten die der ersten Sorte dieser Art. */
function vorDemBelag(rezept: Rezept) {
  return [rezept.zutaten.slice(0, -1), rezept.handgriffe.slice(0, sortenhandgriff(rezept))];
}

/** `fehlendeModelle` nennt je Modell auch, wo es gebraucht wird. Das ist ein Hinweis, die fürs Bedienen stehen in `fehler`. */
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
  for (const { nur } of balancing.zutatenreihe.plaetze) {
    verlange(nur === undefined || fassung.has(nur), `balancing: zutatenreihe.plaetze: Zutat "${nur}" fehlt`);
  }
  const { hocker, ersteBestellungen, bestellungen } = balancing.gaeste;
  const sitze = szenen.find(({ id }) => id === 'theke')?.plaetze.length ?? 0;
  verlange(sitze >= hocker.length, `Szene theke: ${sitze} plaetze für ${hocker.length} Hocker aus balancing: gaeste.hocker`);
  for (const [liste, eintraege] of Object.entries({ ersteBestellungen, bestellungen })) {
    eintraege.forEach((bestellung, nummer) => {
      const stelle = `balancing: gaeste.${liste}.${nummer}`;
      const unbekannt = bestellung.filter(({ rezept: id }) => !rezepte.some((rezept) => rezept.id === id));
      for (const { rezept: id } of unbekannt) fehler.push(`${stelle}: Rezept "${id}" fehlt`);
      if (unbekannt.length > 0) return;
      // Der Spieler serviert die Zeilen, in welcher Reihenfolge er mag, und jede belegt den Teller anders.
      for (const zeilen of bestellung.length > 1 ? [bestellung, bestellung.toReversed()] : [bestellung]) {
        const orte = tellerorte(zeilen.flatMap(({ rezept, stuecke }) => Array<string>(stuecke).fill(rezept)), daten);
        const folge = zeilen.map(({ rezept, stuecke }) => `${stuecke} ${rezept}`).join(', dann ');
        verlange(!orte.includes(null), `${stelle}: ${folge} passt nicht auf den Teller`);
      }
    });
  }
  for (const rezept of rezepte) {
    verlange(`rezept.${rezept.id}` in texte, `Text "rezept.${rezept.id}" fehlt`);
    for (const { zutat, menge } of rezept.zutaten) {
      const fasst = fassung.get(zutat);
      verlange(fasst !== undefined, `Rezept ${rezept.id}: Zutat "${zutat}" fehlt`);
      verlange(menge <= (fasst ?? menge), `Rezept ${rezept.id}: braucht ${menge} "${zutat}", eine Schüssel fasst nur ${fasst}`);
    }
    verlange(
      balancing.ablage.plaetze.some(({ sushi }) => sushi === rezept.sushi),
      `Rezept ${rezept.id}: balancing: ablage.plaetze hat keinen Platz für "${rezept.sushi}"`,
    );
    const erstes = rezeptDesDurchgangs({ sushi: rezept.sushi, rezept: null }, rezepte);
    verlange(
      isDeepStrictEqual(vorDemBelag(rezept), vorDemBelag(erstes)),
      `Rezept ${rezept.id}: Zutaten und Handgriffe vor Belag oder Füllung müssen dieselben sein wie bei ${erstes.id}`,
    );
    for (const handgriff of rezept.handgriffe) {
      verlange(`handgriff.${handgriff.id}` in texte, `Text "handgriff.${handgriff.id}" fehlt`);
    }
  }

  const { genannt, noetig } = genannteModelle(daten);
  const fehlend = [...genannt.keys()].filter((modell) => !modellIds.has(modell)).sort();
  const mitStellen = (modell: string) => `${modell} (${[...genannt.get(modell)!].join('; ')})`;
  for (const modell of fehlend) verlange(!noetig.has(modell), `Modell fehlt: ${mitStellen(modell)}`);

  return {
    anzahl: `${rezepte.length} Rezepte, ${zutaten.zutaten.length} Zutaten, ${modelle.length} Modelle, ${szenen.length} Szenen, ${Object.keys(texte).length} Texte`,
    fehler,
    fehlendeModelle: fehlend.filter((modell) => !noetig.has(modell)).map(mitStellen),
  };
}
