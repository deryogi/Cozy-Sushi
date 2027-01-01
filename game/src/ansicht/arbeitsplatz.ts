/** Der Arbeitsplatz in 3D: stellt je Bild auf die Theke, was laut Spielstand dort liegt, und zeigt die Gäste. */
import { Box3, Group, MathUtils, type Mesh } from 'three';
import { inhalte, ladeModell } from '../engine/index.ts';
import { type Buehne, erzeugeVoxelmaterial } from '../grafik/index.ts';
import { type Anzeige, type Inhalte, type Modell, Note } from '../schema/index.ts';
import { erzeugeAblage } from './ablage.ts';
import { AM_FINGER, aufstellung, ausSchuessel, type Stueck } from './aufstellung.ts';
import { erzeugeBewegung } from './bewegung.ts';
import { erzeugeFuehrungen, fuehrung } from './fuehrungen.ts';
import { erzeugeHilfe, vormachen } from './hilfe.ts';
import { IN_DER_SCHUESSEL, platzName } from './lager.ts';
import { erzeugeStreufeld } from './feld.ts';
import type { Gaestebuehne } from './gaeste.ts';
import { erzeugeNetze, masseVon } from './netze.ts';
import { erzeugeRueckmeldung } from './rueckmeldung.ts';
import { erzeugeSchilder } from './schilder.ts';
import { erzeugeSchnitt } from './schnitt.ts';
import { erzeugeTresen, type Pose } from './tresen.ts';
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
    rezept.handgriffe.forEach((handgriff, nummer) => {
      // Im Übergang liegt noch da, was gerade geht.
      const geht = rezept.handgriffe[nummer - 1]?.aufbau.filter(
        ({ modell, von }) => von && !handgriff.aufbau.some((eintrag) => eintrag.modell === modell),
      );
      const daliegt = [...(geht ?? []), ...handgriff.aufbau].flatMap(({ modell }) => teileVon(modell));
      merke([
        ...daliegt,
        ...(handgriff.geste === 'kreisen' ? [handgriff.stufen.map(({ modell }) => modell)] : []),
        ...(handgriff.geste === 'ablegen' ? teileVon(handgriff.gegenstand) : []),
        ...(handgriff.geste === 'ausstreichen' ? [[handgriff.haufen], [handgriff.wird]] : []),
        ...(handgriff.geste === 'rollen' ? [[handgriff.rolle]] : []),
      ]);
      if (handgriff.geste === 'linie') {
        for (const { modell, orte } of handgriff.schnitte) merke([...daliegt, ...orte.map(() => [modell])]);
      }
      // Fertig liegt das zuletzt Abgelegte auf dem Teller.
      if (handgriff.geste === 'ablegen') merke([[teller.modell], ...teileVon(handgriff.gegenstand)]);
    });
    merke([[teller.modell], ...Array.from({ length: rezept.ergibt.stuecke }, () => [rezept.ergibt.modell])]);
  }
  // Ein Platz und eine Unterlage können dasselbe Modell sein, und beide liegen zugleich da.
  const plaetze = zutatenreihe.plaetze.map(({ modell }) => [modell]);
  for (const { unterlage } of zutaten.zutaten) merke([...plaetze, [unterlage.modell]]);
  merke([[lager.tuer.modell]]);
  merke([[lager.regal.modell]]);
  for (const { regal, modell, schneiden, fuellstaende, holen } of zutaten.zutaten) {
    merke([[regal.modell]]);
    // Beim Einräumen gleitet die Zutat noch, während ihr Platz schon voll ist.
    for (const stufe of fuellstaende) merke([[stufe.modell], ...(modell === undefined ? [] : [[modell]])]);
    if (schneiden) {
      merke(Array.from({ length: holen }, () => [schneiden.block.modell]));
      merke(Array.from({ length: holen }, () => [schneiden.faecher.modell]));
    }
  }
  return anzahl;
}

/** Maße für Platzhalter, die schon in den Daten stehen. */
function grundflaechen({ rezepte, zutaten, balancing }: Inhalte): Record<string, { breite: number; tiefe: number }> {
  const { teller, zutatenreihe, lager, gaeste } = balancing;
  const { servierbrett } = gaeste;
  const rund = (seite: number) => ({ breite: seite, tiefe: seite });
  return {
    [teller.modell]: rund(teller.durchmesser),
    [servierbrett.modell]: { breite: servierbrett.breite, tiefe: servierbrett.hoehe },
    ...Object.fromEntries(zutatenreihe.plaetze.map(({ modell }) => [modell, rund(zutatenreihe.breite)])),
    [lager.tuer.modell]: { breite: lager.tuer.breite, tiefe: lager.tuer.hoehe },
    [lager.regal.modell]: { breite: lager.regal.breite, tiefe: lager.regal.hoehe },
    ...Object.fromEntries(
      zutaten.zutaten.flatMap(({ schneiden, holen }) =>
        schneiden ? [[schneiden.block.modell, { breite: schneiden.block.breite / holen, tiefe: 30 }]] : [],
      ),
    ),
    ...Object.fromEntries(
      rezepte.flatMap(({ handgriffe }) =>
        handgriffe.flatMap((handgriff) => {
          if (handgriff.geste !== 'ausstreichen') return [];
          const { wird, feldVon, feldBis } = handgriff;
          return [[wird, { breite: feldBis[0] - feldVon[0], tiefe: feldBis[1] - feldVon[1] }]];
        }),
      ),
    ),
  };
}

/**
 * Hängt den Arbeitsplatz in die Bühne ein. Die Kamera der Bühne muss gestellt sein, also die Bühne aus
 * `stelleSzeneAuf`. Gezeichnet wird hier nicht.
 */
export function erzeugeArbeitsplatz(
  buehne: Pick<Buehne, 'szene' | 'kamera'> & Gaestebuehne,
  holeModell: (id: string) => Modell = ladeModell,
): Anzeige {
  const tisch = new Group();
  tisch.name = 'arbeitsplatz';
  buehne.szene.add(tisch);
  const material = erzeugeVoxelmaterial();
  const netze = erzeugeNetze(holeModell, material, grundflaechen(inhalte));
  // Das Reisfeld gibt es nur zum Teil, darum hat es ein eigenes Netz. Auch das entsteht vor dem Vorrat.
  const felder = inhalte.rezepte.flatMap(({ handgriffe }) =>
    handgriffe.flatMap((handgriff) => {
      if (handgriff.geste !== 'ausstreichen') return [];
      const feld = erzeugeStreufeld(netze.bauplan(handgriff.wird), handgriff, material);
      netze.ersetze(handgriff.wird, feld.netz);
      return [{ modell: handgriff.wird, ...feld }];
    }),
  );
  // Alle Netze schon jetzt bauen: Das dauert spürbar und darf nicht mitten im Spiel passieren. Jedes doppelt, denn
  // für die Höhe der Hinweise wird ein Werkstück ein zweites Mal zusammengesetzt.
  const vorrat = new Map(
    [...bedarf(inhalte)].map(([modell, anzahl]) => [modell, Array.from({ length: 2 * anzahl }, () => netze.netz(modell))]),
  );
  const ablage = erzeugeAblage(buehne.szene, buehne.kamera, inhalte, netze);
  const zeigeFuehrungen = erzeugeFuehrungen(buehne.szene, buehne.kamera, inhalte, netze.bauplan);
  const zeigeSchnitt = erzeugeSchnitt(buehne.szene, buehne.kamera, inhalte);
  const bewegung = erzeugeBewegung(inhalte);
  const teileJeWerkstueck = inhalte.rezepte.flatMap((rezept) => Object.values(rezept.werkstuecke).map((teile) => teile.length));
  const melde = erzeugeRueckmeldung(buehne.szene, inhalte, material, Math.max(1, ...teileJeWerkstueck));
  const hilf = erzeugeHilfe(buehne.szene, buehne.kamera, inhalte);
  const tresen = erzeugeTresen(buehne.szene, buehne.kamera, inhalte, netze);
  const schilder = erzeugeSchilder(buehne.szene, buehne.kamera, inhalte, buehne, tresen.schaleImBild);
  /** Wo im letzten Bild zu sehen war, was zu einem Gast geschoben werden kann. Von dort gleitet es zu ihm. */
  let inDerLuft: Pose[] = [];
  /** Die Sorten auf der Ablage im letzten Bild. */
  let aufDerAblage: string[] = [];
  /** Je Platz, seit wann der Gast dort abwinkt. Das steht in keinem Stand. */
  const winktAb = new Map<number, number>();
  /** Die Gruppen der Werkstücke, je Stelle in der Aufstellung eine. */
  const werkstuecke: Group[] = [];
  /** Nur zum Messen einer Höhe, nie in der Szene. */
  const probe = new Group();
  /** Von der Ablage sind die `stuecke` ältesten Stücke dieser Sorte fort, die übrigen zählen neu und rücken auf. */
  function rueckeAuf(rezept: string, stuecke: number): void {
    let offen = stuecke;
    const namen: [string, string][] = [];
    const weg: string[] = [];
    aufDerAblage.forEach((sorte, nummer) => {
      if (sorte === rezept && offen > 0) {
        offen--;
        weg.push(`ablage-${nummer}`);
      } else {
        namen.push([`ablage-${nummer}`, `ablage-${namen.length}`]);
      }
    });
    bewegung.benenneUm(namen, weg);
  }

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

      for (const [platz, seit] of winktAb) {
        if (seit + sekunden >= inhalte.balancing.bewegung.abwinken - TOLERANZ) winktAb.delete(platz);
        else winktAb.set(platz, seit + sekunden);
      }
      for (const ereignis of ereignisse) {
        if (ereignis.art === 'winktAb') winktAb.set(ereignis.platz, 0);
        if (ereignis.art === 'gegeben' && ereignis.von === 'ablage') rueckeAuf(ereignis.rezept, ereignis.stuecke);
      }
      aufDerAblage = stand.ablage.map(({ rezept }) => rezept);
      buehne.zeigeGaeste(stand.plaetze, winktAb);
      tresen.stelle(stand.plaetze, inDerLuft, sekunden);

      bewegung.bereiteVor(alles, sekunden);
      const hinweise = fuehrung(stand, inhalte, liegt, gezogen);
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
      // Vor dem Legen: Wie hoch etwas liegt, wird am Feld dieses Bildes gemessen.
      const verteilt = stand.durchgang?.zwischenstand;
      for (const { modell, zeige } of felder) {
        const sichtbar = alles.some(({ teile }) => teile.some((teil) => teil.modell === modell));
        zeige(verteilt?.geste === 'ausstreichen' ? verteilt.bedeckt : null, sichtbar, sekunden);
      }
      tisch.clear();
      const gruppe = (name: string) => tisch.children.find((kind) => kind.name === name) as Group | undefined;

      /** Baut das Stück in `ziel` zusammen und legt es auf das, was von `darunter` darunterliegt. */
      const stelleAuf = (stueck: Stueck, ziel: Group, darunter = tisch.children as Group[]): Group => {
        const { name, teile, schwebt, breite, hoechstens, auf, flach, ab, jeStueck, fussAuf } = stueck;
        let { ort } = stueck;
        ziel.clear().name = name;
        ziel.add(...teile.map((teil) => nimm(teil.modell)));
        // Vom letzten Bild kann das Netz noch gestaucht oder gedreht sein. Hingelegt wird es ungedreht: Der Kasten um
        // schräg gedrehten Reis reicht bis über die Scheibe daneben, und er läge plötzlich auf ihr.
        teile.forEach(({ masse = [1, 1, 1] }, i) => {
          const netz = ziel.children[i] as Mesh;
          netz.visible = true;
          netz.scale.set(...masse);
          netz.rotation.set(0, 0, 0);
        });
        if (ab !== undefined) {
          // Was von vorn schon aufgerollt ist, fehlt: Der Rest wird nach hinten gestaucht.
          const [, , tiefe] = masseVon(netze.bauplan(teile[0]!.modell));
          const [x, y] = ort;
          const hinten = y + tiefe / 2;
          const vorn = Math.min(hinten, Math.max(y - tiefe / 2, ab));
          for (const netz of ziel.children) {
            netz.visible = hinten - vorn > 0.5;
            netz.scale.z *= Math.max(hinten - vorn, 0.5) / tiefe;
          }
          ort = [x, (vorn + hinten) / 2];
        }
        if (flach) {
          // Nach hinten ist im Raum −z.
          teile.forEach(({ versatz: [x, y], rueckt }, i) => {
            const quer = rueckt ? rueckt.mal * masseVon(netze.bauplan(rueckt.modell))[0] + rueckt.dazu : 0;
            ziel.children[i]!.position.set(x + quer, 0, -y);
          });
        } else {
          staple(ziel, teile.map((teil) => teil.versatz));
        }
        // Das Geschobene kommt bis an die Servierbretter, es schwebt auch über ihnen.
        const unter = name === AM_FINGER ? [ablage.gruppe, tresen.gruppe, ...darunter] : [ablage.gruppe, ...darunter];
        let fuss = schwebt ? Math.max(0, ...unter.map(oberkante)) + SCHWEBT_UEBER : undefined;
        if (fussAuf) fuss = fussAuf.modelle.reduce((summe, modell) => summe + masseVon(netze.bauplan(modell))[1], 0) * fussAuf.anteil;
        const traeger = auf === undefined ? darunter : darunter.filter((g) => g.name === auf);
        lege(ziel, buehne.kamera, traeger, {
          ort,
          fuss,
          ...(breite !== undefined && { breite }),
          ...(hoechstens !== undefined && { hoechstens }),
          ...(jeStueck !== undefined && { faktor: jeStueck / masseVon(netze.bauplan(teile[0]!.modell))[0] }),
        });
        return ziel;
      };

      const gruppen = alles.map((stueck, nummer) => {
        const werkstueck = stelleAuf(stueck, (werkstuecke[nummer] ??= new Group()));
        tisch.add(werkstueck);
        return werkstueck;
      });
      // Die Höhe für die Hinweise ist die, die das Werkstück an deren Ort hätte, auf dem, was vor ihm daliegt.
      const mass = hinweise?.mass;
      if (mass) {
        const stelle = liegt.findIndex((stueck) => stueck.name === mass.name);
        arbeitshoehe = oberkante(stelleAuf(mass, probe, (tisch.children as Group[]).slice(0, stelle < 0 ? liegt.length : stelle)));
      }
      // Erst jetzt, damit eine kippende Scheibe weder ihr Werkstück noch ihre Nachbarn verschiebt.
      alles.forEach(({ teile }, nummer) =>
        teile.forEach(({ modell, kipp = 0, hub = 0, stuerzt }, i) => {
          const netz = gruppen[nummer]!.children[i] as Mesh;
          netz.position.y += hub;
          netz.rotation.z = MathUtils.degToRad(kipp);
          if (!stuerzt) return;
          // Gedreht wird um die Mitte der Unterseite. Die Mitte des Stücks soll bleiben und nichts darunter tauchen.
          const [breite, hoehe] = masseVon(netze.bauplan(modell));
          netz.position.x += (hoehe / 2) * Math.sin(netz.rotation.z);
          netz.position.y += (breite / 2) * Math.abs(Math.sin(netz.rotation.z));
        }),
      );

      bewegung.bewege(stand, gezogen, ereignisse, alles, gruppen, abgelegtes, buehne.kamera);
      inDerLuft = alles.flatMap(({ name }, nummer) => {
        const gruppe = gruppen[nummer]!;
        if (name !== AM_FINGER) return [];
        return gruppe.children.map((netz) => ({
          ort: netz.position.clone().multiply(gruppe.scale).add(gruppe.position),
          groesse: netz.scale.clone().multiply(gruppe.scale),
        }));
      });
      schilder(stand.plaetze, gezogen, ereignisse, sekunden);
      ablage.wippe(ereignisse, sekunden, abgelegtes);
      // Der Rand einer Schüssel liegt über ihrem ersten Netz, der Inhalt darf höher ragen.
      zeigeFuehrungen(hinweise?.bilder ?? [], arbeitshoehe, (name) => {
        const schuessel = gruppe(name)?.children[0] as Mesh | undefined;
        return schuessel ? oberkante(schuessel) : 0;
      });
      zeigeSchnitt(stand, arbeitshoehe);
      melde(stand, ereignisse, sekunden, alles, gruppen);
      const vor = vormachen(stand, inhalte, liegt, tresen.schaleImBild);
      // Die Hand liegt auf der Höhe dessen, was bearbeitet wird, beim Handgriff wie die übrigen Hinweise.
      const traegt = vor?.stueck ?? null;
      const daneben = traegt === null ? undefined : (gruppe(traegt) ?? tresen.brett(traegt));
      const handhoehe = traegt !== null && mass?.name === traegt ? arbeitshoehe : daneben ? oberkante(daneben) : 0;
      hilf(vor, finger, ereignisse, sekunden, handhoehe);
    },
  };
}
