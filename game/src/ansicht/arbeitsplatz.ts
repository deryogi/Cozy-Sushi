/** Der Arbeitsplatz in 3D: stellt je Bild auf die Theke, was laut Spielstand dort liegt. */
import { Box3, Group, type Mesh } from 'three';
import { inhalte, ladeModell } from '../engine/index.ts';
import { type Buehne, erzeugeVoxelmaterial } from '../grafik/index.ts';
import { type Anzeige, type Inhalte, type Modell, Note } from '../schema/index.ts';
import { erzeugeAblage } from './ablage.ts';
import { aufstellung } from './aufstellung.ts';
import { erzeugeBewegung } from './bewegung.ts';
import { erzeugeFuehrungen, fuehrung } from './fuehrungen.ts';
import { erzeugeHilfe, vormachen } from './hilfe.ts';
import { erzeugeNetze } from './netze.ts';
import { erzeugeRueckmeldung } from './rueckmeldung.ts';
import { lege, staple } from './werkstueck.ts';

/** So weit schwebt der Fuß des Gezogenen über dem Höchsten, was sonst daliegt (Architektur, Regel 3). */
const SCHWEBT_UEBER = 2;

const oberkante = (ding: Group): number => new Box3().setFromObject(ding).max.y;

/** Je Modell so viele Netze, wie beim Machen dessen, was einen Knopf hat, höchstens zugleich daliegen. */
function bedarf({ rezepte, balancing }: Inhalte): Map<string, number> {
  const { knoepfe, teller } = balancing.vorDemChef;
  const anzahl = new Map<string, number>();
  /** `teile`: was zugleich daliegt, je Teil die Modelle, die es sein kann. */
  const merke = (teile: readonly string[][]) => {
    const zugleich = new Map<string, number>();
    for (const modell of teile.flat()) zugleich.set(modell, (zugleich.get(modell) ?? 0) + 1);
    for (const [modell, n] of zugleich) anzahl.set(modell, Math.max(n, anzahl.get(modell) ?? 0));
  };
  for (const { rezept: id } of knoepfe) {
    const rezept = rezepte.find((eintrag) => eintrag.id === id)!;
    const teileVon = (name: string): string[][] =>
      rezept.werkstuecke[name]?.map(({ modell, fassungNach }) =>
        fassungNach ? Note.options.map((note) => `${modell}-${note}`) : [modell],
      ) ?? [[name]];
    for (const handgriff of rezept.handgriffe) {
      merke([
        ...handgriff.aufbau.flatMap(({ modell }) => teileVon(modell)),
        ...(handgriff.geste === 'kreisen' ? [handgriff.stufen.map(({ modell }) => modell)] : []),
        ...(handgriff.geste === 'ablegen' ? teileVon(handgriff.gegenstand) : []),
      ]);
      // Fertig liegt das zuletzt Abgelegte auf dem Teller.
      if (handgriff.geste === 'ablegen') merke([[teller.modell], ...teileVon(handgriff.gegenstand)]);
    }
    merke([[teller.modell], [rezept.ergibt.modell]]);
  }
  return anzahl;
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
  const { teller } = inhalte.balancing.vorDemChef;
  const material = erzeugeVoxelmaterial();
  const netze = erzeugeNetze(holeModell, material, {
    [teller.modell]: { breite: teller.durchmesser, tiefe: teller.durchmesser },
  });
  // Alle Netze schon jetzt bauen: Das dauert spürbar und darf nicht mitten im Spiel passieren.
  const vorrat = new Map(
    [...bedarf(inhalte)].map(([modell, anzahl]) => [modell, Array.from({ length: anzahl }, () => netze.netz(modell))]),
  );
  const ablage = erzeugeAblage(buehne.szene, buehne.kamera, inhalte, netze);
  const zeigeFuehrungen = erzeugeFuehrungen(buehne.szene, buehne.kamera, inhalte, netze.bauplan);
  const bewegung = erzeugeBewegung(inhalte);
  const teileJeWerkstueck = inhalte.rezepte.flatMap((rezept) => Object.values(rezept.werkstuecke).map((teile) => teile.length));
  const melde = erzeugeRueckmeldung(buehne.szene, inhalte, material, Math.max(1, ...teileJeWerkstueck));
  const hilf = erzeugeHilfe(buehne.szene, buehne.kamera, inhalte);
  /** Die Gruppen der Werkstücke, je Stelle in der Aufstellung eine. */
  const werkstuecke: Group[] = [];

  return {
    aktualisiere({ stand, finger, gezogen }, ereignisse, sekunden) {
      const liegt = aufstellung(stand, inhalte, gezogen, netze.vorhanden);
      bewegung.bereiteVor(liegt, sekunden);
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
      const gruppen = liegt.map(({ name, ort, teile, schwebt, breite }, nummer) => {
        const werkstueck = (werkstuecke[nummer] ??= new Group()).clear();
        werkstueck.name = name;
        werkstueck.add(...teile.map((teil) => nimm(teil.modell)));
        // Vom letzten Bild kann das Netz noch gestaucht oder gedreht sein. Hingelegt wird es ungedreht: Der Kasten um
        // schräg gedrehten Reis reicht bis über die Scheibe daneben, und er läge plötzlich auf ihr.
        for (const netz of werkstueck.children as Mesh[]) {
          netz.scale.set(1, 1, 1);
          netz.rotation.set(0, 0, 0);
        }
        staple(werkstueck, teile.map((teil) => teil.versatz));
        if (hinweise?.stueck === nummer) {
          lege(werkstueck, buehne.kamera, tisch.children, { ort: hinweise.dort });
          arbeitshoehe = oberkante(werkstueck);
        }
        const daliegt = [ablage.gruppe, ...(tisch.children as Group[])];
        const fuss = schwebt ? Math.max(0, ...daliegt.map(oberkante)) + SCHWEBT_UEBER : undefined;
        lege(werkstueck, buehne.kamera, tisch.children, { ort, fuss, ...(breite !== undefined && { breite }) });
        tisch.add(werkstueck);
        return werkstueck;
      });

      bewegung.bewege(stand, gezogen, ereignisse, liegt, gruppen, abgelegtes, buehne.kamera);
      ablage.wippe(ereignisse, sekunden, abgelegtes);
      zeigeFuehrungen(hinweise?.bilder ?? [], arbeitshoehe);
      melde(stand, ereignisse, sekunden, liegt, gruppen);
      const vor = vormachen(stand, inhalte, liegt);
      // Die Hand liegt auf der Höhe dessen, was bearbeitet wird, beim Handgriff wie die übrigen Hinweise.
      const traegt = vor?.stueck ?? null;
      const handhoehe = traegt === null ? 0 : hinweise?.stueck === traegt ? arbeitshoehe : oberkante(gruppen[traegt]!);
      hilf(vor, finger, ereignisse, sekunden, handhoehe);
    },
  };
}
