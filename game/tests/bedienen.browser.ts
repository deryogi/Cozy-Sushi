import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { inhalte } from '../src/engine/index.ts';
import type { Ort, Rezept } from '../src/schema/index.ts';
import { starteBrowser } from '../tools/browser.ts';
import { ausschnitt, lachsIn, liefereBuildAus, vergleiche } from './gebauter-stand.ts';
import { kreise, setzeDichHin, type Zug, zutatenFuer } from './spieler.ts';

/**
 * Bedienen am fertigen Build, mit echten Berührungen (B-019): von der leeren Theke bis zum nächsten Gast. Die gestellte
 * Uhr legt auch den Startwert des Zufalls fest, jeder Lauf ist also derselbe. Welche Zahl gezogen wird, nimmt der Test
 * trotzdem nicht an.
 */
const { ablauf, ablage, bewegung, gaeste, geld, qualitaetsstufen, teller } = inhalte.balancing;
const [nigiri, maki] = ['lachs-nigiri', 'lachs-maki'].map((id) => inhalte.rezepte.find((rezept) => rezept.id === id)!) as [Rezept, Rezept];
const hoechste = qualitaetsstufen.at(-1)!;
const [KATZE, FROSCH] = [0, 1];
/** Software-Rendering zeichnet langsam, und die Browsertests laufen nebeneinander. */
const GEDULD = { timeout: 600_000 };

const TELLER = ausschnitt(teller.ort, teller.durchmesser, teller.durchmesser);
const ABLAGE = ausschnitt(ablage.ort, ablage.breite, ablage.hoehe);
const VORN: Ort = [0, 0];
const x = (platz: number) => gaeste.hocker[platz]!.brett[0];
const BRETT = [KATZE, FROSCH].map((platz) => ausschnitt(gaeste.hocker[platz]!.brett, gaeste.servierbrett.breite, gaeste.servierbrett.hoehe));
const GAST = [KATZE, FROSCH].map((platz) => ausschnitt([x(platz), 66], 20, 20));
const BLASE = [KATZE, FROSCH].map((platz) => ausschnitt([x(platz), 89], 12, 8));

const ordner = join(tmpdir(), 'cozy-sushi', 's5-spiel');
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

/** Was eine Bestellung mindestens und höchstens bringt, wenn alles ein Prachtstück ist, und dazu `falsche` Stücke. */
function betrag({ ergibt }: Rezept, stuecke: number, falsche: Rezept[] = []): [number, number] {
  const voll = stuecke * ergibt.grundpreis;
  const { wuensche, zufall } = geld.trinkgeld;
  const anteil = (wert: number, prozent: number) => Math.ceil((wert * prozent) / 100);
  const fuer = (qualitaet: number, zusatz: number, prozent: number) =>
    Math.round((voll * (geld.sockel + ((100 - geld.sockel) * qualitaet) / 100)) / 100) +
    anteil(voll, wuensche + hoechste.trinkgeld + zusatz) +
    falsche.reduce((summe, { ergibt: { grundpreis } }) => summe + anteil(grundpreis, prozent), 0);
  return [fuer(hoechste.ab, zufall.von, gaeste.falsches.anteil.von), fuer(100, zufall.bis, gaeste.falsches.anteil.bis)];
}

test('von der leeren Theke bis zum nächsten Gast, mit einem falschen Stück, einem Tipp mitten im Handgriff und einem App-Wechsel', GEDULD, async () => {
  const s = await setzeDichHin(browser, build.adresse, { warten: 0.1 });
  const { seite, lassVergehen } = s;
  let nummer = 0;
  const fotografiere = (name: string) => seite.screenshot({ path: join(ordner, `${String(++nummer).padStart(2, '0')}-${name}.png`) });
  const geldstand = async () => Number(await seite.locator('.geld').innerText());
  const tue = async (zuege: Zug[]) => {
    for (const zug of zuege) await zug.tue();
  };
  const mache = async (rezept: Rezept) => {
    await tue(s.durchgang(rezept));
    expect((await s.ergebnis()).blueten, rezept.id).toBe(hoechste.blueten);
    await s.warteBisBereit();
  };
  const leer = await fotografiere('leer');
  /** Anteil der Bildpunkte, die anders sind als bei leerer Theke. */
  const andersAlsLeer = async (nur: typeof TELLER) => (await vergleiche(seite, await seite.screenshot(), leer, { nur })).anteil;
  const unterschied = async (eins: Buffer, zwei: Buffer, nur: typeof TELLER) => (await vergleiche(seite, eins, zwei, { nur })).anteil;
  const lachsanteil = async (wo: typeof TELLER) => (await lachsIn(seite, wo)).anteil;
  const lachsAuf = async (wo: typeof TELLER) => (await lachsIn(seite, wo)).flecken;

  expect(await geldstand()).toBe(0);

  // Die Katze kommt, während er schon anfängt.
  await tue(zutatenFuer(nigiri).flatMap(s.holen));
  await lassVergehen(1);
  await fotografiere('katze-bestellt');
  expect(await andersAlsLeer(GAST[KATZE]!), 'links sitzt die Katze').toBeGreaterThan(0.5);
  expect(await andersAlsLeer(BLASE[KATZE]!), 'sie hat bestellt').toBeGreaterThan(0.5);
  expect(await andersAlsLeer(GAST[FROSCH]!), 'rechts ist noch niemand').toBeLessThan(0.05);

  // Das erste Nigiri. Sie isst sofort, und mitten darin verlässt er für eine Minute die App.
  await mache(nigiri);
  await fotografiere('nigiri-fertig');
  await s.gib(KATZE, teller.ort);
  await lassVergehen(gaeste.hinuebergleiten / 2);
  await fotografiere('nigiri-unterwegs');
  await lassVergehen(gaeste.hinuebergleiten / 2 + gaeste.essen / 2);
  const vorher = await fotografiere('katze-isst');
  const angebissen = await lachsanteil(BRETT[KATZE]!);
  expect(angebissen, 'vor ihr liegt der Rest des Nigiri').toBeGreaterThan(0.02);
  expect(await lachsAuf(TELLER), 'der Teller ist leer').toBe(0);
  await s.verlasseDieApp();
  const nachher = await fotografiere('nach-app-wechsel');
  expect(await lachsanteil(BRETT[KATZE]!), 'sie isst dort weiter, wo sie war').toBeCloseTo(angebissen, 2);
  expect(await unterschied(nachher, vorher, GAST[FROSCH]!), 'der Frosch ist noch unterwegs').toBeLessThan(0.1);
  await lassVergehen(gaeste.essen / 2 + 0.2);
  expect(await lachsAuf(BRETT[KATZE]!), 'aufgegessen').toBe(0);
  expect(await geldstand()).toBe(0);

  // Das zweite bekommt der Frosch, der nur Maki bestellt hat: Er isst es und nimmt dann eine Weile nichts an.
  await mache(nigiri);
  const klar = await fotografiere('frosch-bestellt');
  expect(await andersAlsLeer(BLASE[FROSCH]!), 'der Frosch hat bestellt').toBeGreaterThan(0.5);
  await s.gib(FROSCH, teller.ort);
  await lassVergehen(gaeste.hinuebergleiten + 0.5);
  const isstFalsches = await fotografiere('frosch-isst-falsches');
  expect(await lachsAuf(BRETT[FROSCH]!), 'er nimmt das Nigiri').toBe(1);
  expect(await unterschied(isstFalsches, klar, BLASE[FROSCH]!), 'seine Sprechblase ist blasser').toBeGreaterThan(0.3);
  await lassVergehen(gaeste.essen);
  await fotografiere('frosch-blockiert');
  expect(await lachsAuf(BRETT[FROSCH]!)).toBe(0);

  // Solange holt der Spieler Nori und macht eine Rolle. Zwei Stücke bekommt der Frosch, der Rest kommt auf die Ablage.
  await tue(zutatenFuer(maki).filter(({ id }) => id === 'nori').flatMap(s.holen));
  await mache(maki);
  const wieder = await fotografiere('maki-fertig');
  expect(await unterschied(wieder, klar, BLASE[FROSCH]!), 'seine Bestellung steht noch da, nicht mehr blass').toBeLessThan(0.05);
  await s.gib(FROSCH, teller.ort);
  await lassVergehen(gaeste.hinuebergleiten + 0.2);
  await fotografiere('frosch-isst-maki');
  expect(await lachsAuf(BRETT[FROSCH]!), 'so viele, wie er bestellt hat').toBe(2);
  expect(await lachsAuf(TELLER)).toBe(maki.ergibt.stuecke - 2);
  await s.lege(teller.ort, ablage.ort);
  await lassVergehen(ablauf.tellerHinaus + 0.3);
  await fotografiere('rest-auf-der-ablage');
  expect(await lachsAuf(ABLAGE)).toBe(maki.ergibt.stuecke - 2);

  // Mitten im Formen des nächsten Nigiri kassiert er den Frosch ab. Die halbe Runde bleibt, die andere Hälfte genügt.
  const [nehmen, , ...rest] = s.durchgang(nigiri);
  const formen = nigiri.handgriffe[0]!;
  if (formen.geste !== 'kreisen') throw new Error('Das Nigiri beginnt nicht mehr mit Kreisen');
  const runden = kreise(formen);
  const mitte = Math.ceil(runden.length / 2);
  await nehmen!.tue();
  await lassVergehen(2 * gaeste.essen + gaeste.freuen - 1);
  await s.ziehe(...runden.slice(0, mitte));
  await lassVergehen(0.5);
  const halbGeformt = await fotografiere('frosch-moechte-zahlen');
  expect(await lachsAuf(BRETT[FROSCH]!), 'alles aufgegessen').toBe(0);
  await s.kassiere(FROSCH);
  await lassVergehen(0.3);
  const nachTipp = await fotografiere('muenzen-fliegen');
  expect(await unterschied(nachTipp, halbGeformt, ausschnitt(VORN, 40, 40)), 'vorn liegt alles wie vorher').toBeLessThan(0.02);
  expect(await geldstand(), 'die Anzeige wartet auf die Münzen').toBe(0);
  await lassVergehen(bewegung.geldFlug + 1);
  await fotografiere('frosch-geht');
  const vomFrosch = await geldstand();
  const [mindestens, hoechstens] = betrag(maki, 2, [nigiri]);
  expect(vomFrosch).toBeGreaterThanOrEqual(mindestens);
  expect(vomFrosch).toBeLessThanOrEqual(hoechstens);
  expect(mindestens, 'mehr, als er ohne das falsche Stück zahlte').toBeGreaterThan(betrag(maki, 2)[1]);

  await s.ziehe(...runden.slice(mitte - 1));
  await lassVergehen(ablauf.uebergang + 0.2);
  await tue(rest);
  expect((await s.ergebnis()).blueten, 'der unterbrochene Handgriff ist vollständig').toBe(hoechste.blueten);
  await s.warteBisBereit();

  // Das letzte Nigiri für die Katze. Sie freut sich, isst auf und möchte zahlen.
  await s.gib(KATZE, teller.ort);
  await lassVergehen(gaeste.hinuebergleiten + 0.6);
  await fotografiere('katze-freut-sich');
  await lassVergehen(gaeste.freuen + gaeste.essen);
  await fotografiere('katze-moechte-zahlen');
  await s.kassiere(KATZE);
  await lassVergehen(0.3);
  await fotografiere('katze-winkt');
  await lassVergehen(bewegung.geldFlug + 0.7);
  await fotografiere('katze-geht');
  const vonDerKatze = (await geldstand()) - vomFrosch;
  const [wenig, viel] = betrag(nigiri, 2);
  expect(vonDerKatze).toBeGreaterThanOrEqual(wenig);
  expect(vonDerKatze).toBeLessThanOrEqual(viel);

  // Ihr Platz wird frei, und nach der Pause sitzt dort wieder jemand und bestellt.
  await lassVergehen(gaeste.winken + gaeste.hinausgehen - 1);
  await fotografiere('platz-frei');
  expect(await andersAlsLeer(GAST[KATZE]!), 'ihr Platz ist frei').toBeLessThan(0.05);
  const { von, bis } = gaeste.neuerGastNach;
  await lassVergehen(von - 1);
  expect(await andersAlsLeer(BLASE[KATZE]!), 'vor der kürzesten Pause kommt niemand').toBeLessThan(0.05);
  for (let gewartet = 0; gewartet < bis + gaeste.hereinkommen + gaeste.hinsetzen && (await andersAlsLeer(BLASE[KATZE]!)) < 0.5; gewartet++) {
    await lassVergehen(1);
  }
  await fotografiere('naechster-gast');
  expect(await andersAlsLeer(BLASE[KATZE]!), 'der nächste Gast bestellt').toBeGreaterThan(0.5);

  // Grenzen für das Handy aus docs/architektur.md, über den ganzen Ablauf
  const last = await s.last();
  writeFileSync(join(ordner, 'last.json'), JSON.stringify(last));
  expect(last.zeichenaufrufe).toBeLessThanOrEqual(150);
  expect(last.dreiecke).toBeLessThanOrEqual(150_000);
  expect(s.geladen()).toBe(0);
  expect(s.fehler).toEqual([]);
  await seite.close();
});
