import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { inhalte, texte } from '../src/engine/index.ts';
import type { Ort } from '../src/schema/index.ts';
import { starteBrowser } from '../tools/browser.ts';
import { ausschnitt, lachsIn, liefereBuildAus, umFertiges, vergleiche } from './gebauter-stand.ts';
import { amFertigen, bahnen, gerade, halb, platzVon, rollstrich, setzeDichHin, zutatenFuer } from './spieler.ts';

/** Vom leeren Lager zum Lachs-Maki am fertigen Build, mit echten Berührungen (B-150). */
const { bewegung, zutatenreihe, ablage, qualitaetsstufen } = inhalte.balancing;
const maki = inhalte.rezepte.find(({ id }) => id === 'lachs-maki')!;
const nigiri = inhalte.rezepte.find(({ id }) => id === 'lachs-nigiri')!;
const zutaten = zutatenFuer(maki);
const hoechste = qualitaetsstufen.at(-1)!;
const PRACHTSTUECK = { blueten: hoechste.blueten, name: [texte[`stufe.${hoechste.id}`]!] };
/** Software-Rendering zeichnet langsam, und die Browsertests laufen nebeneinander. */
const GEDULD = { timeout: 300_000 };

/** Das Fertige vor dem Chef. */
const VORN = umFertiges(maki);
/** Der Teil des Brettchens für diese Art Sushi. */
function aufDemBrettchen({ sushi, ergibt }: typeof maki) {
  const { stuecke } = ablage.plaetze.find((platz) => platz.sushi === sushi)!;
  const [xs, ys] = [stuecke.map(([x]) => x), stuecke.map(([, y]) => y)];
  const [links, rechts, unten, oben] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return ausschnitt(halb([links, unten], [rechts, oben]), rechts - links + ergibt.breite, oben - unten + ergibt.breite);
}

const ordner = join(tmpdir(), 'cozy-sushi');
let build: Awaited<ReturnType<typeof liefereBuildAus>>;
let browser: Browser;

beforeAll(async () => {
  mkdirSync(ordner, { recursive: true });
  build = await liefereBuildAus();
  browser = await starteBrowser();
});
afterAll(async () => {
  await browser?.close();
  build?.beende();
});

type Spieler = Awaited<ReturnType<typeof setzeDichHin>>;
async function holeAlles(s: Spieler) {
  for (const { tue } of zutaten.flatMap(s.holen)) await tue();
}

const menge = (rezept: typeof maki, id: string) => rezept.zutaten.find(({ zutat }) => zutat === id)?.menge ?? 0;
/** Bei welchen Zutaten laut Daten ein anderer Füllstand zu sehen ist. Gezählt werden die Sushi seit dem Holen. */
function gewechselt(vorher: { makis: number; nigiris: number }, nachher: typeof vorher): string[] {
  return zutaten
    .filter(({ id, holen, fuellstaende }) => {
      const stufe = ({ makis, nigiris }: typeof vorher) =>
        fuellstaende.findLastIndex(({ ab }) => ab <= holen - makis * menge(maki, id) - nigiris * menge(nigiri, id));
      return stufe(vorher) !== stufe(nachher);
    })
    .map(({ id }) => id);
}

test('Nori, Reis und Lachs holen, ein Maki und danach ein Nigiri machen, am Ende liegt alles auf dem Brettchen', GEDULD, async () => {
  const s = await setzeDichHin(browser, build.adresse);
  const { seite, lassVergehen } = s;
  let nummer = 0;
  const fotografiere = (name: string) => seite.screenshot({ path: join(ordner, `maki-${String(++nummer).padStart(2, '0')}-${name}.png`) });
  const legeAufsBrettchen = async () => {
    await s.lege(amFertigen(maki), ablage.ort);
    await lassVergehen(bewegung.hereingleiten + 0.2);
    await s.ohneHand();
  };
  /** Ein Maki ist ein Fleck Lachs im Reis. */
  const stuecke = async () => ({
    vorn: (await lachsIn(seite, VORN)).flecken,
    brettchen: (await lachsIn(seite, aufDemBrettchen(maki))).flecken,
  });
  /** Bei welchen Zutaten sich zwischen zwei Bildern der Füllstand geändert hat. Es zählt die Mitte, denn der Rand gehört halb zum Nachbarn. */
  const geaendert = async (vorher: Buffer, nachher: Buffer) => {
    const anteile = await Promise.all(
      zutaten.map(async ({ id }) => {
        const nur = ausschnitt(platzVon(id), zutatenreihe.breite / 2, zutatenreihe.breite / 2);
        return { id, anteil: (await vergleiche(seite, nachher, vorher, { nur })).anteil };
      }),
    );
    return anteile.filter(({ anteil }) => anteil > 0.02).map(({ id }) => id);
  };

  // Erst der Teller für die Katze, sonst zeigt die Hilfe-Hand nur ihn.
  await s.stelleHin(0);
  const ohneNori = await s.ohneHand();
  await holeAlles(s);
  const voll = await s.ohneHand();
  expect(await geaendert(ohneNori, voll), 'jede Zutat liegt auf ihrem Platz').toEqual(zutaten.map(({ id }) => id));

  // Beim ersten Mal macht die Hilfe-Hand alles vor, auch jeden einzelnen Schnitt. Nur vor dem Blatt zeigt sie noch das
  // Nigiri (Design-Dokument 2.9), und `ohneHand` hat eben schon einen Finger aufgesetzt.
  let vorher = await fotografiere('zutaten');
  for (const { name, tue } of s.durchgang(maki)) {
    if (name !== maki.handgriffe[0]!.id) expect(await s.handWinkt(), `Hand vor ${name}`).toBe(true);
    await tue();
    const nachher = await fotografiere(name);
    const { anteil } = await vergleiche(seite, nachher, vorher);
    expect(anteil, name).toBeGreaterThan(0.01);
    vorher = nachher;
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await fotografiere('blueten');

  // Vorher leuchtet das Prachtstück, und der Lachs ist zu hell zum Zählen.
  await s.warteBisVerblueht();
  expect(await stuecke()).toEqual({ vorn: maki.ergibt.stuecke, brettchen: 0 });
  await fotografiere('bereit');
  await legeAufsBrettchen();
  await fotografiere('brettchen');
  expect(await stuecke()).toEqual({ vorn: 0, brettchen: maki.ergibt.stuecke });

  // Was das Maki und danach das Nigiri verbraucht, zeigt der Füllstand, und nur dort, wo er laut Daten wechselt.
  const nachMaki = await s.ohneHand();
  expect(await geaendert(voll, nachMaki), 'nach dem Maki').toEqual(gewechselt({ makis: 0, nigiris: 0 }, { makis: 1, nigiris: 0 }));

  for (const { tue } of s.durchgang(nigiri)) await tue();
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await s.warteBisVerblueht();
  const nachNigiri = await s.ohneHand();
  expect((await lachsIn(seite, umFertiges(nigiri))).anteil, 'das Nigiri liegt vor ihm').toBeGreaterThan(0.1);
  expect((await stuecke()).brettchen, 'die Maki liegen noch auf dem Brettchen').toBe(maki.ergibt.stuecke);
  expect(await geaendert(nachMaki, nachNigiri), 'nach dem Nigiri').toEqual(gewechselt({ makis: 1, nigiris: 0 }, { makis: 1, nigiris: 1 }));
  await s.lege(amFertigen(nigiri), ablage.ort);
  await lassVergehen(bewegung.hereingleiten + 0.2);
  await s.ohneHand();
  await fotografiere('beide');
  expect((await lachsIn(seite, aufDemBrettchen(nigiri))).anteil, 'das Nigiri liegt daneben').toBeGreaterThan(0.15);
  expect(await stuecke()).toEqual({ vorn: 0, brettchen: maki.ergibt.stuecke });

  // Grenzen für das Handy aus docs/architektur.md, über den ganzen Ablauf
  const last = await s.last();
  expect(last.zeichenaufrufe).toBeLessThanOrEqual(150);
  expect(last.dreiecke).toBeLessThanOrEqual(150_000);
  expect(s.geladen()).toBe(0);
  expect(s.fehler).toEqual([]);
  await seite.close();
});

test('Reis in zwei Griffen, App-Wechsel mitten im Lachsschnitt, im Rollen und im Schnitt durch die Rolle: Der Zwischenstand bleibt, die andere Hälfte genügt', GEDULD, async () => {
  const s = await setzeDichHin(browser, build.adresse);
  const { seite } = s;
  /** Alles, was bei einem Handgriff aus einem Strich besteht: Zug für Zug, wie `durchgang` ihn nennt. */
  const striche = new Map<string, [Ort, Ort]>();
  for (const h of maki.handgriffe) {
    if (h.geste === 'rollen') striche.set(h.id, rollstrich(h));
    if (h.geste === 'linie') h.schnitte.forEach(({ linie }, i) => striche.set(`${h.id}-${i + 1}`, [linie.von, linie.bis]));
  }
  const unterbrochen = ['lachs-schneiden-1', 'rollen', 'schneiden-2'];
  /** Der alte Finger geht nach dem Wechsel noch bis ans Ende. Zählte er, wäre das Werkstück schon ein anderes. */
  const unterbrich = async (name: string, von: Ort, bis: Ort) => {
    // Um die Mitte des Strichs liegt das Werkstück.
    const mitte: Ort = name === 'lachs-schneiden-1' ? halb(von, bis) : [0, 0];
    const bilder = await s.unterbrich(von, halb(von, bis), bis);
    const { anteil } = await vergleiche(seite, bilder.nachher, bilder.vorher, { nur: ausschnitt(mitte, 76, 50) });
    for (const [wann, bild] of Object.entries(bilder)) writeFileSync(join(ordner, `maki-wechsel-${name}-${wann}.png`), bild);
    expect(anteil, `${name}: alles liegt noch wie vorher`).toBeLessThan(0.1);
  };

  await holeAlles(s);
  for (const { name, tue } of s.durchgang(maki)) {
    if (unterbrochen.includes(name)) {
      const [von, bis] = striche.get(name)!;
      await unterbrich(name, von, bis);
      await s.ziehe(...gerade(halb(von, bis), bis));
      await s.lassVergehen(1);
    } else if (name === 'reis-verteilen') {
      // Nach der ersten Bahn setzt er ab und nimmt neuen Reis.
      const bahn = bahnen(maki.handgriffe.find((h) => h.geste === 'ausstreichen')!);
      const ersteBahn = bahn.length / 3;
      await s.ziehe(platzVon('reis'), ...bahn.slice(0, ersteBahn));
      await s.lassVergehen(0.5);
      writeFileSync(join(ordner, 'maki-eine-bahn.png'), await seite.screenshot());
      await s.ziehe(platzVon('reis'), ...bahn.slice(ersteBahn));
      await s.lassVergehen(1);
    } else await tue();
  }
  expect(await s.ergebnis()).toEqual(PRACHTSTUECK);
  await s.warteBisVerblueht();
  expect((await lachsIn(seite, VORN)).flecken).toBe(maki.ergibt.stuecke);
  expect(s.fehler).toEqual([]);
  await seite.close();
});
