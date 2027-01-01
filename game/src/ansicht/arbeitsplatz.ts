/** Der Arbeitsplatz in 3D: stellt je Bild auf die Theke, was laut Spielstand dort liegt. */
import { Box3, Group, MathUtils, type Mesh } from 'three';
import { inhalte, ladeModell } from '../engine/index.ts';
import { type Buehne, erzeugeVoxelmaterial } from '../grafik/index.ts';
import { type Anzeige, type Inhalte, type Modell, Note } from '../schema/index.ts';
import { erzeugeAblage } from './ablage.ts';
import { aufstellung, ausSchuessel, type Stueck } from './aufstellung.ts';
import { erzeugeBewegung } from './bewegung.ts';
import { erzeugeFuehrungen, fuehrung } from './fuehrungen.ts';
import { erzeugeHilfe, vormachen } from './hilfe.ts';
import { IN_DER_SCHUESSEL, platzName } from './lager.ts';
import { erzeugeNetze } from './netze.ts';
import { erzeugeRueckmeldung } from './rueckmeldung.ts';
import { erzeugeSchnitt } from './schnitt.ts';
import { TOLERANZ } from './werte.ts';
import { lege, staple } from './werkstueck.ts';

/** So weit schwebt der Fuß des Gezogenen über dem Höchsten, was sonst daliegt (Architektur, Regel 3). */
const SCHWEBT_UEBER = 2;

const oberkante = (ding: Group | Mesh): number => new Box3().setFromObject(ding).max.y;

/** Je Modell so viele Netze, wie höchstens zugleich daliegen. */
function bedarf({ rezepte, zutaten, balancing }: Inhalte): Map<string, number> {
  const { teller, zutatenreihe, lager } = balancing;
  const anzahl = new Map<string, number>();
  /** `teile`: was zugleich daliegt, je Teil die Modelle, die es sein kann. */
  const merke = (teile: readonly string[][]) => {
    const zugleich = new Map<string, number>();
    for (const modell of teile.flat()) zugleich.set(modell, (zugleich.get(modell) ?? 0) + 1);
    for (const [modell, n] of zugleich) anzahl.set(modell, Math.max(n, anzahl.get(modell) ?? 0));
  };
  for (const rezept of rezepte) {
    const teileVon = (name: string): string[][] =>
      rezept.werkstuecke[name]?.map(({ modell, fassungNach }) =>
        fassungNach ? Note.options.map((note) => `${modell}-${note}`) : [modell],
      ) ?? [[name]];
    for (const handgriff of rezept.handgriffe) {
      merke([
        ...handgriff.aufbau.flatMap(({ modell }) => teileVon(modell)),
        ...(handgriff.geste === 'kreisen' ? [handgriff.stufen.map(({ modell }) => modell)] : []),
        // Zweimal: Aus der Schüssel gezogen wird am Ziel zusätzlich die Höhe für den Umriss gemessen.
        ...(handgriff.geste === 'ablegen' ? [...teileVon(handgriff.gegenstand), ...teileVon(handgriff.gegenstand)] : []),
      ]);
      // Fertig liegt das zuletzt Abgelegte auf dem Teller.
      if (handgriff.geste === 'ablegen') merke([[teller.modell], ...teileVon(handgriff.gegenstand)]);
    }
    merke([[teller.modell], [rezept.ergibt.modell]]);
  }
  merke(zutatenreihe.plaetze.map(({ modell }) => [modell]));
  merke([[lager.tuer.modell]]);
  merke([[lager.regal.modell]]);
  for (const { regal, unterlage, modell, schneiden, fuellstaende, holen } of zutaten.zutaten) {
    merke([[regal.modell]]);
    merke([[unterlage.modell]]);
    for (const stufe of fuellstaende) merke([[stufe.modell]]);
    if (modell !== undefined) merke([[modell]]);
    if (schneiden) {
      merke(Array.from({ length: holen }, () => [schneiden.block.modell]));
      merke(Array.from({ length: holen }, () => [schneiden.faecher.modell]));
    }
  }
  return anzahl;
}

/** Maße für Platzhalter, die schon in den Daten stehen. */
function grundflaechen({ zutaten, balancing }: Inhalte): Record<string, { breite: number; tiefe: number }> {
  const { teller, zutatenreihe, lager } = balancing;
  const rund = (seite: number) => ({ breite: seite, tiefe: seite });
  return {
    [teller.modell]: rund(teller.durchmesser),
    ...Object.fromEntries(zutatenreihe.plaetze.map(({ modell }) => [modell, rund(zutatenreihe.breite)])),
    [lager.tuer.modell]: { breite: lager.tuer.breite, tiefe: lager.tuer.hoehe },
    [lager.regal.modell]: { breite: lager.regal.breite, tiefe: lager.regal.hoehe },
    ...Object.fromEntries(
      zutaten.zutaten.flatMap(({ schneiden, holen }) =>
        schneiden ? [[schneiden.block.modell, { breite: schneiden.block.breite / holen, tiefe: 30 }]] : [],
      ),
    ),
  };
}

/**
 * Hängt den Arbeitsplatz in die Bühne ein. Die Kamera der Bühne muss gestellt sein, also die Bühne aus
 * `stelleSzeneAuf`. Gezeichnet wird hier nicht.
 */
export function erzeugeArbeitsplatz(
  buehne: Pick<Buehne, 'szene' | 'kamera'>,
  holeModell: (id: string) => Modell = ladeModell,
): Anzeige {
  const tisch = new Group();
  tisch.name = 'arbeitsplatz';
  buehne.szene.add(tisch);
  const material = erzeugeVoxelmaterial();
  const netze = erzeugeNetze(holeModell, material, grundflaechen(inhalte));
  // Alle Netze schon jetzt bauen: Das dauert spürbar und darf nicht mitten im Spiel passieren.
  const vorrat = new Map(
    [...bedarf(inhalte)].map(([modell, anzahl]) => [modell, Array.from({ length: anzahl }, () => netze.netz(modell))]),
  );
  const ablage = erzeugeAblage(buehne.szene, buehne.kamera, inhalte, netze);
  const zeigeFuehrungen = erzeugeFuehrungen(buehne.szene, buehne.kamera, inhalte, netze.bauplan);
  const zeigeSchnitt = erzeugeSchnitt(buehne.szene, buehne.kamera, inhalte);
  const bewegung = erzeugeBewegung(inhalte);
  const teileJeWerkstueck = inhalte.rezepte.flatMap((rezept) => Object.values(rezept.werkstuecke).map((teile) => teile.length));
  const melde = erzeugeRueckmeldung(buehne.szene, inhalte, material, Math.max(1, ...teileJeWerkstueck));
  const hilf = erzeugeHilfe(buehne.szene, buehne.kamera, inhalte);
  /** Die Gruppen der Werkstücke, je Stelle in der Aufstellung eine. */
  const werkstuecke: Group[] = [];
  /** Nur zum Messen einer Höhe, nie in der Szene. */
  const probe = new Group();
  /** Was im letzten Bild aus einer Schüssel am Finger hing. */
  let inDerHand: { platz: number; ids: string[] } | null = null;
  /** Nicht angenommen gleitet es zurück in seine Schüssel und ist dann wieder nur deren Inhalt. */
  let rueckweg: { platz: number; ids: string[]; seit: number } | null = null;

  return {
    aktualisiere({ stand, finger, gezogen }, ereignisse, sekunden) {
      const liegt = aufstellung(stand, inhalte, gezogen, netze.vorhanden);
      const da = new Set(liegt.flatMap(({ teile }) => teile.map((teil) => teil.id)));

      if (rueckweg) rueckweg.seit += sekunden;
      if (gezogen?.was === 'zutat') {
        inDerHand = { platz: gezogen.platz, ids: ausSchuessel(stand, inhalte, gezogen.platz, gezogen.ort)?.teile.map((teil) => teil.id) ?? [] };
        rueckweg = null;
      } else if (inDerHand) {
        // Ist es jetzt anderswo zu sehen, wurde es angenommen.
        if (!inDerHand.ids.some((id) => da.has(id))) rueckweg = { ...inDerHand, seit: 0 };
        inDerHand = null;
      }
      const ort = rueckweg && inhalte.balancing.zutatenreihe.plaetze[rueckweg.platz]?.ort;
      const zurueck = ort ? ausSchuessel(stand, inhalte, rueckweg!.platz, ort) : null;
      if (
        !zurueck ||
        rueckweg!.seit >= inhalte.balancing.bewegung.absinken - TOLERANZ ||
        rueckweg!.ids.some((id) => da.has(id))
      ) {
        rueckweg = null;
      }
      const alles: Stueck[] = rueckweg ? [...liegt, { ...zurueck!, auf: platzName(rueckweg.platz), hoechstens: IN_DER_SCHUESSEL }] : liegt;

      bewegung.bereiteVor(alles, sekunden);
      const hinweise = fuehrung(stand, inhalte, liegt);
      let arbeitshoehe = 0;
      const abgelegtes = ablage.stelle(stand, gezogen);

      const vergeben = new Map<string, number>();
      /** Das nächste freie Netz eines Modells. Neu entsteht eines nur für einen Stand, den kein Spiel erreicht. */
      const nimm = (modell: string): Mesh => {
        const nummer = vergeben.get(modell) ?? 0;
        vergeben.set(modell, nummer + 1);
        let netzeDavon = vorrat.get(modell);
        if (!netzeDavon) vorrat.set(modell, (netzeDavon = []));
        return (netzeDavon[nummer] ??= netze.netz(modell));
      };
      tisch.clear();
      const gruppe = (name: string) => tisch.children.find((kind) => kind.name === name) as Group | undefined;

      /** Baut das Stück in `ziel` zusammen und legt es auf das, was schon daliegt. */
      const stelleAuf = (stueck: Stueck, ziel: Group, ort = stueck.ort): Group => {
        const { name, teile, schwebt, breite, hoechstens, auf, flach } = stueck;
        ziel.clear().name = name;
        ziel.add(...teile.map((teil) => nimm(teil.modell)));
        // Vom letzten Bild kann das Netz noch gestaucht oder gedreht sein. Hingelegt wird es ungedreht: Der Kasten um
        // schräg gedrehten Reis reicht bis über die Scheibe daneben, und er läge plötzlich auf ihr.
        for (const netz of ziel.children as Mesh[]) {
          netz.scale.set(1, 1, 1);
          netz.rotation.set(0, 0, 0);
        }
        if (flach) {
          // Nach hinten ist im Raum −z.
          teile.forEach(({ versatz: [x, y] }, i) => ziel.children[i]!.position.set(x, 0, -y));
        } else {
          staple(ziel, teile.map((teil) => teil.versatz));
        }
        const daliegt = [ablage.gruppe, ...(tisch.children as Group[])];
        const fuss = schwebt ? Math.max(0, ...daliegt.map(oberkante)) + SCHWEBT_UEBER : undefined;
        const traeger = auf === undefined ? (tisch.children as Group[]) : auf === null ? [] : [gruppe(auf)].filter((g) => g !== undefined);
        lege(ziel, buehne.kamera, traeger, {
          ort,
          fuss,
          ...(breite !== undefined && { breite }),
          ...(hoechstens !== undefined && { hoechstens }),
        });
        return ziel;
      };

      const mass = hinweise?.mass;
      const gruppen = alles.map((stueck, nummer) => {
        const werkstueck = (werkstuecke[nummer] ??= new Group());
        // Die Höhe für die Hinweise ist die, die das Stück an deren Ort hätte. Danach sind seine Netze wieder frei.
        if (mass?.name === stueck.name) {
          arbeitshoehe = oberkante(stelleAuf(stueck, werkstueck, mass.ort));
          for (const netz of werkstueck.children) vergeben.set(netz.name, vergeben.get(netz.name)! - 1);
        }
        tisch.add(stelleAuf(stueck, werkstueck));
        return werkstueck;
      });
      if (mass && !alles.some((stueck) => stueck.name === mass.name)) arbeitshoehe = oberkante(stelleAuf(mass, probe));
      // Erst jetzt, damit eine kippende Scheibe weder ihr Werkstück noch ihre Nachbarn verschiebt.
      alles.forEach(({ teile }, nummer) =>
        teile.forEach(({ kipp = 0, hub = 0 }, i) => {
          const netz = gruppen[nummer]!.children[i] as Mesh;
          netz.position.y += hub;
          netz.rotation.z = MathUtils.degToRad(kipp);
        }),
      );

      bewegung.bewege(stand, gezogen, ereignisse, alles, gruppen, abgelegtes, buehne.kamera);
      ablage.wippe(ereignisse, sekunden, abgelegtes);
      // Der Rand einer Schüssel liegt über ihrem ersten Netz, der Inhalt darf höher ragen.
      zeigeFuehrungen(hinweise?.bilder ?? [], arbeitshoehe, (name) => {
        const schuessel = gruppe(name)?.children[0] as Mesh | undefined;
        return schuessel ? oberkante(schuessel) : 0;
      });
      zeigeSchnitt(stand, arbeitshoehe);
      melde(stand, ereignisse, sekunden, alles, gruppen);
      const vor = vormachen(stand, inhalte, liegt);
      // Die Hand liegt auf der Höhe dessen, was bearbeitet wird, beim Handgriff wie die übrigen Hinweise.
      const traegt = vor?.stueck ?? null;
      const daneben = traegt === null ? undefined : gruppe(traegt);
      const handhoehe = traegt !== null && mass?.name === traegt ? arbeitshoehe : daneben ? oberkante(daneben) : 0;
      hilf(vor, finger, ereignisse, sekunden, handhoehe);
    },
  };
}
