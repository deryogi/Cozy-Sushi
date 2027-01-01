import { mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { Browser } from 'playwright-core';
import { afterAll, beforeAll, expect, test } from 'vitest';
import { inhalte } from '../src/engine/index.ts';
import type { Rezept } from '../src/schema/index.ts';
import { starteBrowser } from '../tools/browser.ts';
import { type Ausschnitt, ausschnitt, lachsIn, liefereBuildAus, umFertiges, vergleiche } from './gebauter-stand.ts';
import { amFertigen, bahnen, kreise, platzVon, setzeDichHin, type Zug, zutatenFuer } from './spieler.ts';

/**
 * Bedienen am fertigen Build, mit echten Berührungen (B-019, B-177): von der leeren Theke bis zum nächsten Gast, mit
 * Tellern und Müll. Die gestellte Uhr legt auch den Startwert des Zufalls fest, jeder Lauf ist also derselbe. Welche Zahl
 * gezogen wird, nimmt der Test trotzdem nicht an.
 */
const { ablauf, ablage, bewegung, gaeste, geld, muell, qualitaetsstufen, zutatenreihe } = inhalte.balancing;
const [nigiri, maki] = ['lachs-nigiri', 'lachs-maki'].map((id) => inhalte.rezepte.find((rezept) => rezept.id === id)!) as [Rezept, Rezept];
const hoechste = qualitaetsstufen.at(-1)!;
const [KATZE, FROSCH] = [0, 1];
/** Software-Rendering zeichnet langsam, und die Browsertests laufen nebeneinander. */
const GEDULD = { timeout: 600_000 };

const ABLAGE = ausschnitt(ablage.ort, ablage.breite, ablage.hoehe);
const ARBEIT = ausschnitt([6, 0], 50, 50);
const MUELL = ausschnitt(muell.ort, 16, 14);
const LACHSSCHUESSEL = ausschnitt(platzVon('lachs'), zutatenreihe.breite, zutatenreihe.breite);
const x = (platz: number) => gaeste.hocker[platz]!.teller[0];
const TELLER = [KATZE, FROSCH].map((platz) => ausschnitt(gaeste.hocker[platz]!.teller, 20, 16));
const GAST = [KATZE, FROSCH].map((platz) => ausschnitt([x(platz), 66], 20, 20));
const BLASE = [KATZE, FROSCH].map((platz) => ausschnitt([x(platz), 89], 12, 8));

const ordner = join(tmpdir(), 'cozy-sushi', 's5b-spiel');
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

test('von der leeren Theke bis zum nächsten Gast: Teller, Müll, ein falsches Stück, ein Tipp mitten im Handgriff und ein App-Wechsel', GEDULD, async () => {
  const s = await setzeDichHin(browser, build.adresse, { warten: 0.1 });
  const { seite, lassVergehen } = s;
  let nummer = 0;
  const fotografiere = (name: string) => seite.screenshot({ path: join(ordner, `${String(++nummer).padStart(2, '0')}-${name}.png`) });
  const geldstand = async () => Number(await seite.locator('.geld').innerText());
  const tue = async (zuege: Zug[]) => {
    for (const zug of zuege) await zug.tue();
  };
  /** Macht ein Sushi. Gleich danach darf er weitermachen, nichts hält ihn auf. */
  const mache = async (rezept: Rezept) => {
    await tue(s.durchgang(rezept));
    expect((await s.ergebnis()).blueten, rezept.id).toBe(hoechste.blueten);
  };
  const leer = await fotografiere('leer');
  /** Anteil der Bildpunkte, die anders sind als bei leerer Theke. */
  const andersAlsLeer = async (nur: Ausschnitt) => (await vergleiche(seite, await seite.screenshot(), leer, { nur })).anteil;
  const unterschied = async (eins: Buffer, zwei: Buffer, nur: Ausschnitt) => (await vergleiche(seite, eins, zwei, { nur })).anteil;
  const lachsanteil = async (wo: Ausschnitt) => (await lachsIn(seite, wo)).anteil;
  const lachsAuf = async (wo: Ausschnitt) => (await lachsIn(seite, wo)).flecken;
  /** Zieht in den Müll und lässt los. Über ihm geht der Deckel auf. */
  const wirfWeg = async (von: Parameters<typeof s.inDenMuell>[0], name: string) => {
    const vorher = await seite.screenshot();
    const lasseLos = await s.halte(...s.inDenMuell(von));
    await lassVergehen(0.3);
    const darueber = await fotografiere(`${name}-ueber-dem-muell`);
    expect(await unterschied(darueber, vorher, MUELL), `${name}: Der Müll geht auf`).toBeGreaterThan(0.1);
    await lasseLos();
    await lassVergehen(0.8);
    await fotografiere(`${name}-weggeworfen`);
  };

  expect(await geldstand()).toBe(0);

  // Die Katze kommt, während er schon anfängt.
  await tue(zutatenFuer(nigiri).flatMap(s.holen));
  await lassVergehen(1);
  const bestellt = await fotografiere('katze-bestellt');
  expect(await andersAlsLeer(GAST[KATZE]!), 'links sitzt die Katze').toBeGreaterThan(0.5);
  expect(await andersAlsLeer(BLASE[KATZE]!), 'sie hat bestellt').toBeGreaterThan(0.5);
  expect(await andersAlsLeer(GAST[FROSCH]!), 'rechts ist noch niemand').toBeLessThan(0.05);

  // Das erste Nigiri. Ohne Teller nimmt sie nichts an, es gleitet zurück.
  await mache(nigiri);
  await fotografiere('nigiri-fertig');
  await s.gib(KATZE, amFertigen(nigiri));
  await lassVergehen(0.2);
  await fotografiere('teller-fehlt');
  await lassVergehen(0.8);
  expect(await lachsAuf(TELLER[KATZE]!), 'ohne Teller kein Nigiri').toBe(0);
  expect(await lachsanteil(umFertiges(nigiri)), 'es liegt wieder vor ihm').toBeGreaterThan(0.1);

  // Er stellt ihr einen hin. Jetzt isst sie sofort, und mitten darin verlässt er für eine Minute die App.
  const stellt = await s.halte(gaeste.stapel.ort, [-10, 38]);
  await lassVergehen(0.3);
  await fotografiere('teller-am-finger');
  await stellt();
  await lassVergehen(0.5);
  const frisch = await fotografiere('teller-steht');
  expect(await unterschied(frisch, bestellt, TELLER[KATZE]!), 'vor ihr steht ein Teller').toBeGreaterThan(0.1);
  await s.gib(KATZE, amFertigen(nigiri));
  await lassVergehen(gaeste.hinuebergleiten / 2);
  await fotografiere('nigiri-unterwegs');
  await lassVergehen(gaeste.hinuebergleiten / 2 + gaeste.essen / 2);
  const vorher = await fotografiere('katze-isst');
  const angebissen = await lachsanteil(TELLER[KATZE]!);
  expect(angebissen, 'vor ihr liegt der Rest des Nigiri').toBeGreaterThan(0.02);
  expect(await lachsAuf(umFertiges(nigiri)), 'vor ihm liegt nichts mehr').toBe(0);
  await s.verlasseDieApp();
  const nachher = await fotografiere('nach-app-wechsel');
  expect(await lachsanteil(TELLER[KATZE]!), 'sie isst dort weiter, wo sie war').toBeCloseTo(angebissen, 2);
  expect(await unterschied(nachher, vorher, GAST[FROSCH]!), 'der Frosch ist noch unterwegs').toBeLessThan(0.1);
  await lassVergehen(gaeste.essen / 2 + 0.2);
  expect(await lachsAuf(TELLER[KATZE]!), 'aufgegessen').toBe(0);
  expect(await geldstand()).toBe(0);

  // Das zweite bekommt der Frosch, der nur Maki bestellt hat: Er isst es und nimmt dann eine Weile nichts an.
  await mache(nigiri);
  await s.stelleHin(FROSCH);
  await lassVergehen(0.5);
  const klar = await fotografiere('frosch-bestellt');
  expect(await andersAlsLeer(BLASE[FROSCH]!), 'der Frosch hat bestellt').toBeGreaterThan(0.5);
  await s.gib(FROSCH, amFertigen(nigiri));
  await lassVergehen(gaeste.hinuebergleiten + 0.5);
  const isstFalsches = await fotografiere('frosch-isst-falsches');
  expect(await lachsanteil(TELLER[FROSCH]!), 'er nimmt das Nigiri').toBeGreaterThan(0.05);
  expect(await unterschied(isstFalsches, klar, BLASE[FROSCH]!), 'seine Sprechblase ist blasser').toBeGreaterThan(0.3);
  await lassVergehen(gaeste.essen);
  await fotografiere('frosch-blockiert');
  expect(await lachsAuf(TELLER[FROSCH]!)).toBe(0);

  // Solange holt der Spieler Nori und fängt eine Rolle an. Mit halb verstrichenem Reis wirft er sie weg.
  await tue(zutatenFuer(maki).filter(({ id }) => id === 'nori').flatMap(s.holen));
  await lassVergehen(1);
  const freieTheke = await s.ohneHand();
  const [blatt, streichen] = s.durchgang(maki);
  const feld = maki.handgriffe[1]!;
  if (feld.geste !== 'ausstreichen') throw new Error('Auf das Blatt folgt nicht mehr der Reis');
  const bahn = bahnen(feld);
  await blatt!.tue();
  const nurBlatt = await s.ohneHand();
  await s.ziehe(platzVon('reis'), ...bahn.slice(0, bahn.length / 2));
  await lassVergehen(0.5);
  const halbVoll = await fotografiere('halb-verstrichen');
  expect(await unterschied(halbVoll, nurBlatt, ARBEIT), 'auf dem Blatt liegt schon Reis').toBeGreaterThan(0.15);
  await wirfWeg([11, 6], 'angefangenes');
  expect(await unterschied(await s.ohneHand(), freieTheke, ARBEIT), 'vor ihm ist wieder frei').toBeLessThan(0.02);

  // Dann macht er eine ganze. Zwei Stücke bekommt der Frosch, der Rest kommt auf die Ablage.
  await blatt!.tue();
  await streichen!.tue();
  await tue(s.durchgang(maki).slice(2));
  expect((await s.ergebnis()).blueten, maki.id).toBe(hoechste.blueten);
  const wieder = await fotografiere('maki-fertig');
  expect(await unterschied(wieder, klar, BLASE[FROSCH]!), 'seine Bestellung steht noch da, nicht mehr blass').toBeLessThan(0.05);
  await s.gib(FROSCH, amFertigen(maki));
  await lassVergehen(gaeste.hinuebergleiten + 0.2);
  await fotografiere('frosch-isst-maki');
  expect(await lachsAuf(TELLER[FROSCH]!), 'so viele, wie er bestellt hat').toBe(2);
  expect(await lachsAuf(umFertiges(maki))).toBe(maki.ergibt.stuecke - 2);
  await s.lege(amFertigen(maki), ablage.ort);
  await lassVergehen(0.6);
  await fotografiere('rest-auf-der-ablage');
  expect(await lachsAuf(ABLAGE)).toBe(maki.ergibt.stuecke - 2);

  // Die Sackgasse aus E-070: Die Ablage ist voll Maki, vor ihm liegen weitere, und die Katze will ein Nigiri.
  await mache(maki);
  await s.lege(amFertigen(maki), ablage.ort);
  await lassVergehen(0.6);
  expect(await lachsAuf(ABLAGE), 'die Ablage ist voll').toBe(maki.ergibt.stuecke);
  const uebrig = maki.ergibt.stuecke - 2;
  await s.lege(amFertigen(maki), ablage.ort);
  await lassVergehen(0.6);
  await fotografiere('sackgasse');
  expect(await lachsAuf(umFertiges(maki)), 'mehr passt nicht hin').toBe(uebrig);
  await wirfWeg(amFertigen(maki), 'fertiges');
  expect(await lachsAuf(umFertiges(maki)), 'ein Zug macht den Platz frei').toBe(0);
  expect(await lachsAuf(ABLAGE), 'die Ablage bleibt, wie sie ist').toBe(maki.ergibt.stuecke);

  // Mitten im Formen des nächsten Nigiri kassiert er den Frosch ab. Die halbe Runde bleibt, die andere Hälfte genügt.
  const [nehmen, , ...rest] = s.durchgang(nigiri);
  const formen = nigiri.handgriffe[0]!;
  if (formen.geste !== 'kreisen') throw new Error('Das Nigiri beginnt nicht mehr mit Kreisen');
  const runden = kreise(formen);
  const mitte = Math.ceil(runden.length / 2);
  await nehmen!.tue();
  await s.ziehe(...runden.slice(0, mitte));
  await lassVergehen(0.5);
  const halbGeformt = await fotografiere('frosch-moechte-zahlen');
  expect(await lachsAuf(TELLER[FROSCH]!), 'alles aufgegessen').toBe(0);
  await s.kassiere(FROSCH);
  await lassVergehen(0.3);
  const nachTipp = await fotografiere('muenzen-fliegen');
  expect(await unterschied(nachTipp, halbGeformt, ausschnitt([0, 0], 40, 40)), 'vorn liegt alles wie vorher').toBeLessThan(0.02);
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

  // Das letzte Nigiri für die Katze. Sie freut sich, isst auf und möchte zahlen.
  await s.gib(KATZE, amFertigen(nigiri));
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

  // Solange ihr benutzter Teller dasteht, kommt dort niemand, auch nicht nach der längsten Pause.
  await lassVergehen(gaeste.winken + gaeste.hinausgehen + gaeste.neuerGastNach.bis + gaeste.hereinkommen);
  const benutzt = await fotografiere('benutzter-teller');
  expect(await andersAlsLeer(GAST[KATZE]!), 'ihr Platz ist frei').toBeLessThan(0.05);
  expect(await unterschied(benutzt, leer, TELLER[KATZE]!), 'ihr Teller steht noch da').toBeGreaterThan(0.1);
  await s.raeumeAb(KATZE);
  await lassVergehen(0.6);
  await fotografiere('abgeraeumt');
  expect(await andersAlsLeer(TELLER[KATZE]!), 'der Teller ist weg').toBeLessThan(0.05);
  await lassVergehen(gaeste.nachAbraeumen + gaeste.eingangAbstand + gaeste.hereinkommen + gaeste.hinsetzen + 0.5);
  await fotografiere('naechster-gast');
  expect(await andersAlsLeer(BLASE[KATZE]!), 'der nächste Gast bestellt').toBeGreaterThan(0.5);

  // Auch eine Schüssel lässt sich leeren.
  expect(await lachsanteil(LACHSSCHUESSEL)).toBeGreaterThan(0.1);
  await wirfWeg(platzVon('lachs'), 'lachsschuessel');
  expect(await lachsanteil(LACHSSCHUESSEL), 'die Schüssel ist leer').toBeLessThan(0.01);

  // Grenzen für das Handy aus docs/architektur.md, über den ganzen Ablauf
  const last = await s.last();
  writeFileSync(join(ordner, 'last.json'), JSON.stringify(last));
  expect(last.zeichenaufrufe).toBeLessThanOrEqual(150);
  expect(last.dreiecke).toBeLessThanOrEqual(150_000);
  expect(s.geladen()).toBe(0);
  expect(s.fehler).toEqual([]);
  await seite.close();
});
