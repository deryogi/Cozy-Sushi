/**
 * Alles, was sich zwischen zwei Spielständen bewegt (Architektur „Was die Ansicht zeigt", Design 2.3 und 2.4).
 * Wohin etwas gehört, sagt allein die Aufstellung. Hier steht nur, wo es auf dem Weg dorthin zu sehen ist: Die
 * Werkstücke stehen an ihrem Ziel, verschoben wird das Netz darin. Was sich im Spielstand als `ablauf` bewegt,
 * folgt der Spielzeit, alles andere der Bildzeit.
 */
import { Box3, type Group, MathUtils, type Mesh, type PerspectiveCamera, Vector3 } from 'three';
import { type Ereignis, type Gezogen, type Inhalte, lage, type Ort, type Spielstand } from '../schema/index.ts';
import type { Abgelegtes } from './ablage.ts';
import { angetippt, offen, type Stueck } from './aufstellung.ts';
import { ueberDemMuell } from './lager.ts';
import { inDieWelt } from './umrechnung.ts';
import { hinterDemRand, weich } from './weg.ts';

/** Kurzes Stauchen, Stilvorgabe „Animation": höchstens so viel. */
const STAUCHUNG = 0.1;

/** Wie ein Teil in der Welt steht: sein Fuß, seine Streckung, seine Drehung in Grad und wie breit es damit ist. */
type Pose = { ort: Vector3; groesse: Vector3; drehung: number; breite: number };

type Fahrt =
  | { art: 'bild'; von: Pose; dauer: number; seit: number }
  /** Läuft mit `ablauf.seit`. Bis `einrasten` legt sich erst das Abgelegte auf `zwischen`, dann gleiten alle weiter. */
  | { art: 'uebergang'; von: Pose; zwischen: Pose | null; einrasten: number };

type Stauchung = { seit: number; dauer: number };

/** Was vom letzten Bild gebraucht wird, um zu erkennen, dass etwas geschehen ist. */
type Merkmale = { schritt: number | 'fertig' | null; hand: string | null; schwebende: number };

/** Einmal hin und zurück: 0, in der Mitte der Dauer 1, wieder 0. */
const schwung = ({ seit, dauer }: Stauchung): number => (seit > 0 && seit < dauer ? Math.sin((Math.PI * seit) / dauer) : 0);

const zwischenPose = (von: Pose, nach: Pose, anteil: number): Pose => {
  const t = weich(anteil);
  return {
    ort: von.ort.clone().lerp(nach.ort, t),
    groesse: von.groesse.clone().lerp(nach.groesse, t),
    drehung: MathUtils.lerp(von.drehung, nach.drehung, t),
    breite: MathUtils.lerp(von.breite, nach.breite, t),
  };
};

const verschoben = (pose: Pose, um: Vector3): Pose => ({ ...pose, ort: pose.ort.clone().add(um) });

export function erzeugeBewegung(inhalte: Inhalte) {
  const { bewegung: zeiten, ablauf } = inhalte.balancing;
  const fahrten = new Map<string, Fahrt>();
  const stauchungen = new Map<string, Stauchung>();
  /** Wo und wie jedes Teil im letzten Bild zu sehen war. */
  let gezeigt = new Map<string, Pose>();
  /** Wie herum jedes Teil zuletzt lag, auch wenn es gerade nicht zu sehen ist: Zurückgelegtes dreht sich nicht um. */
  const gedreht = new Map<string, number>();
  let vorher: Merkmale | null = null;
  /** Das Geknetete im letzten Bild, und sein laufender Stufenwechsel. */
  let geknetet: { id: string; modell: string } | null = null;
  let wechsel: (Stauchung & { id: string; alt: string }) | null = null;

  /** So lange sinkt ab, was beim Handgriff davor abgelegt wurde: bei Sauber rastet es ein. */
  function absinken(stand: Readonly<Spielstand>): number {
    const note = (stand.durchgang ?? stand.vorDemChef)?.handgriffe.at(-1)?.note;
    return note === 'sauber' ? zeiten.einrasten : zeiten.absinken;
  }

  return {
    /**
     * Von der Ablage ist etwas weggegangen und die übrigen zählen neu: `namen` nennt je übrigem Stück den alten und
     * den neuen Namen. So rücken sie von ihrem alten Platz auf.
     */
    benenneUm(namen: readonly (readonly [string, string])[], weg: readonly string[]): void {
      const alt = namen.map(([name, neu]) => [neu, gezeigt.get(name)] as const);
      for (const name of [...weg, ...namen.map(([name]) => name)]) {
        gezeigt.delete(name);
        fahrten.delete(name);
      }
      for (const [neu, pose] of alt) if (pose) gezeigt.set(neu, pose);
    },

    /**
     * Vor dem Hinlegen: lässt die Bildzeit vergehen, hält beim Stufenwechsel kurz noch das alte Modell fest und gibt
     * jedem Teil seine Drehung. Was nicht geknetet wird, liegt quer, auf dem kürzesten Weg: halb herum zählt auch.
     */
    bereiteVor(stuecke: Stueck[], sekunden: number): void {
      for (const fahrt of fahrten.values()) if (fahrt.art === 'bild') fahrt.seit += sekunden;
      for (const stauchung of stauchungen.values()) stauchung.seit += sekunden;
      if (wechsel) wechsel.seit += sekunden;

      const teile = stuecke.flatMap((stueck) => stueck.teile);
      const reis = teile.find((teil) => teil.drehung !== undefined);
      const danach = teile.find((teil) => teil.id === geknetet?.id);
      if (geknetet && danach && danach.modell !== geknetet.modell) {
        wechsel = { id: danach.id, alt: geknetet.modell, seit: 0, dauer: zeiten.stufenwechsel };
      }
      geknetet = reis ? { id: reis.id, modell: reis.modell } : null;
      if (wechsel && wechsel.seit >= wechsel.dauer) wechsel = null;

      for (const teil of teile) {
        if (teil.id === wechsel?.id && wechsel.seit < wechsel.dauer / 2) teil.modell = wechsel.alt;
        teil.drehung ??= Math.round((gedreht.get(teil.id) ?? 0) / 180) * 180;
      }
    },

    /** Nach dem Hinlegen: setzt jedes Netz dorthin, wo es in diesem Bild zu sehen ist. */
    bewege(
      stand: Readonly<Spielstand>,
      gezogen: Gezogen | null,
      ereignisse: readonly Ereignis[],
      stuecke: readonly Stueck[],
      gruppen: readonly Group[],
      abgelegtes: readonly Abgelegtes[],
      kamera: PerspectiveCamera,
    ): void {
      const wo = lage(stand);
      const nun: Merkmale = {
        schritt: stand.durchgang?.handgriffe.length ?? (stand.vorDemChef ? 'fertig' : null),
        // Was am Finger hängt, und ob der Müll schon alles von dort dazugeholt hat.
        hand: gezogen && `${gezogen.was} ${ueberDemMuell(gezogen)}`,
        schwebende: gezogen?.was === 'fertiges' || gezogen?.was === 'vorrat' ? gezogen.stuecke : 0,
      };
      /** Wohin ein Netz nach Aufstellung und Ablage gehört. */
      const poseVon = (netz: Mesh, gruppe: Group, drehung: number): Pose => {
        if (!netz.geometry.boundingBox) netz.geometry.computeBoundingBox();
        const { min, max } = netz.geometry.boundingBox!;
        const groesse = netz.scale.clone().multiply(gruppe.scale);
        return {
          ort: netz.position.clone().multiply(gruppe.scale).add(gruppe.position),
          groesse,
          drehung,
          breite: (max.x - min.x) * groesse.x,
        };
      };
      const ziele = stuecke.map((stueck, nummer) => {
        const gruppe = gruppen[nummer]!;
        const teile = stueck.teile.map((teil, k) => {
          const netz = gruppe.children[k] as Mesh;
          const pose = poseVon(netz, gruppe, teil.drehung!);
          return { id: teil.id, aus: teil.aus, eigen: teil.eigen, wachsend: teil.wachsend, netz, gruppe, pose };
        });
        // `unten` ist die Stelle des untersten Teils, von ihr aus sitzen die übrigen versetzt.
        return teile.map((teil) => ({ ...teil, unten: teile[0]!.pose.ort, fest: stueck.fest }));
      });
      const aufDerAblage = abgelegtes.map(({ id, aus, eigen, netz, gruppe }) => {
        const pose = poseVon(netz, gruppe, 0);
        return { id, aus, eigen, wachsend: false, netz, gruppe, pose, unten: pose.ort, fest: false };
      });
      const alle = [...ziele.flat(), ...aufDerAblage];

      /**
       * Von wo ein Teil kommt: von dort, wo es zu sehen war. Neu entstandenes kommt aus dem, woraus es wurde, in
       * dessen Größe, die Teile eines Werkstücks dabei so eng beisammen, wie diese Größe verlangt. Was aus einer
       * Schüssel wächst, ist anfangs so breit wie deren Inhalt.
       */
      const herkunft = ({ id, aus, eigen, wachsend, pose, unten }: (typeof alle)[number]): Pose | undefined => {
        const selbst = gezeigt.get(id);
        if (selbst) return selbst;
        const quelle = aus === undefined ? undefined : gezeigt.get(aus);
        if (!quelle) return undefined;
        if (wachsend) {
          const faktor = quelle.breite / pose.breite;
          return { ort: quelle.ort, groesse: pose.groesse.clone().multiplyScalar(faktor), drehung: pose.drehung, breite: quelle.breite };
        }
        // Es war genau dieses Teil, nur unter anderem Namen.
        if (eigen) return { ...quelle, drehung: pose.drehung };
        const daneben = pose.ort.clone().sub(unten).multiply(quelle.groesse).divide(pose.groesse);
        return { ort: quelle.ort.clone().add(daneben), groesse: quelle.groesse, drehung: pose.drehung, breite: pose.breite };
      };

      const tipp = ereignisse.some(({ art }) => art === 'teilschritt' || art === 'federt');
      const getippt = tipp ? angetippt(stand, inhalte) : null;
      if (getippt) stauchungen.set(getippt, { seit: 0, dauer: zeiten.federn });

      /** Von dort, wo es zu sehen war, in `dauer` Bildzeit an den neuen Ort. Was feststeht, ist schon dort. */
      const gleite = (dauer: number) => {
        for (const ziel of alle) {
          const von = ziel.fest ? undefined : herkunft(ziel);
          if (von) fahrten.set(ziel.id, { art: 'bild', von, dauer, seit: 0 });
          else fahrten.delete(ziel.id);
        }
      };

      // Ohne Bild davor, etwa nach dem Laden, steht alles gleich am neuen Ort.
      if (vorher) {
        const neuerSchritt = nun.schritt !== vorher.schritt;
        if (neuerSchritt && wo === 'uebergang') {
          const davor = offen(stand, inhalte)?.rezept.handgriffe[stand.durchgang!.handgriffe.length - 1];
          const einrasten = davor?.geste === 'ablegen' ? absinken(stand) : 0;
          fahrten.clear();
          ziele.forEach((teile, nummer) => {
            const { ort, von: herein } = stuecke[nummer]!;
            const gruppe = gruppen[nummer]!;
            const kasten = new Box3().setFromObject(gruppe);
            const seite = ort[0] <= 0 ? -1 : 1;
            const rand: Ort = herein ?? [hinterDemRand(seite, kasten.max.x - kasten.min.x), ort[1]];
            const vomRand = inDieWelt(kamera, rand, kasten.max.y).sub(inDieWelt(kamera, ort, kasten.max.y));
            const von = teile.map(({ id, pose }) => gezeigt.get(id) ?? verschoben(pose, vomRand));
            // Beim Absinken bleibt das Unterste, wo es lag, und das Abgelegte legt sich darauf.
            // Herab geht es gleich: Auch das Unterste selbst kann gerade erst hingelegt worden sein.
            const bleibt = von[0]!.ort.clone().sub(teile[0]!.pose.ort).setY(0);
            teile.forEach(({ id, pose, fest }, k) => {
              if (fest) return;
              const zwischen = einrasten ? verschoben(pose, bleibt) : null;
              fahrten.set(id, { art: 'uebergang', von: von[k]!, zwischen, einrasten });
            });
          });
        } else if (vorher.hand && !nun.hand) {
          gleite(neuerSchritt ? absinken(stand) : zeiten.absinken);
        } else if (nun.hand && !vorher.hand) {
          gleite(gezogen!.was === 'zutat' ? zeiten.wachsen : zeiten.aufnehmen);
        } else if (nun.hand !== vorher.hand) {
          gleite(zeiten.aufnehmen);
        } else if (nun.schwebende !== vorher.schwebende) {
          // Der Finger hat den Gast gewechselt: Was er nicht braucht, gleitet zurück, Fehlendes kommt dazu.
          gleite(zeiten.aufnehmen);
        } else if (neuerSchritt) {
          fahrten.clear();
        } else if (getippt) {
          // Der Fisch rückt mit dem Tipp ein Stück zur Mitte.
          gleite(zeiten.federn);
        }
      }
      vorher = nun;

      const jetztGezeigt = new Map<string, Pose>();
      for (const { id, netz, gruppe, pose } of alle) {
        const fahrt = fahrten.get(id);
        let jetzt = pose;
        if (fahrt?.art === 'bild' && fahrt.seit < fahrt.dauer) {
          jetzt = zwischenPose(fahrt.von, pose, fahrt.seit / fahrt.dauer);
        } else if (fahrt?.art === 'uebergang' && stand.ablauf?.art === 'uebergang') {
          const { seit } = stand.ablauf;
          const erst = fahrt.zwischen ? fahrt.einrasten : 0;
          jetzt =
            seit < erst
              ? zwischenPose(fahrt.von, fahrt.zwischen!, seit / erst)
              : zwischenPose(fahrt.zwischen ?? fahrt.von, pose, (seit - erst) / (ablauf.uebergang - erst));
        } else {
          fahrten.delete(id);
        }
        if (jetzt !== pose) {
          netz.position.copy(jetzt.ort).sub(gruppe.position).divide(gruppe.scale);
          netz.scale.copy(jetzt.groesse).divide(gruppe.scale);
        }
        netz.rotation.y = MathUtils.degToRad(jetzt.drehung);
        jetztGezeigt.set(id, jetzt);
        gedreht.set(id, jetzt.drehung);

        const federt = stauchungen.get(id);
        const gibtNach = federt ? STAUCHUNG * schwung(federt) : 0;
        if (federt && federt.seit >= federt.dauer) stauchungen.delete(id);
        // Beim Stufenwechsel zieht sich der Reis kurz zusammen, beim Tippen wird das Teil flacher und breiter.
        const enger = id === wechsel?.id ? STAUCHUNG * schwung(wechsel) : 0;
        const breit = (1 + gibtNach / 2) * (1 - enger);
        netz.scale.multiply(new Vector3(breit, 1 - gibtNach, breit));
      }
      gezeigt = jetztGezeigt;
    },
  };
}
