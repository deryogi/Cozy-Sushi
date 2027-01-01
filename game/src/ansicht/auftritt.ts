import type { Balancing, Szene } from '../schema/index.ts';

type Zeiten = Balancing['gaeste'];
type Platz = Szene['plaetze'][number];
type Punkt = Platz['ort'];

/**
 * Wie ein Gast in einem Moment zu sehen ist. `ort` und `drehung` (in Grad) wie in der Szene,
 * `streckung` ist der Faktor der Höhe, 1 = unverändert.
 */
export type Haltung = { sichtbar: boolean; ort: Punkt; drehung: number; streckung: number };

/** Gangart aus der Stilvorgabe, Abschnitt „Animation". Höhen in Welteinheiten, Strecken als Anteil der Höhe. */
const SCHRITT_HOEHE = 4;
const SCHRITT_STRECKUNG = 0.08;
/** Scheitel des Hüpfers auf den Hocker über der Sitzfläche. */
const SPRUNG_SCHEITEL = 12;
/** So viel kürzer wird der Gast beim Landen auf dem Sitz. */
const LANDE_STAUCHUNG = 0.1;
/** Anteil am Hinsetzen, den der Gast in der Luft ist. Der Rest ist die Landung. */
const FLUG_ANTEIL = 0.6;
/** Weiter dreht er sich beim Hoppeln nicht vom Spieler weg in die Laufrichtung, in Grad. */
const LAUF_DREHUNG = 15;
/** In so viele gerade Stücke wird der Bogen geteilt, um seine Länge zu messen. */
const TEILE = 64;

/** 0 bis 1, weich an- und auslaufend. */
const weich = (x: number): number => x * x * (3 - 2 * x);
const zwischen = (a: number, b: number, anteil: number): number => a + (b - a) * anteil;

/** Weg auf dem Boden: ein Bogen, der erst geradeaus in den Raum führt, sonst ragte der Gast durch den Türpfosten. */
function bogen(eingang: Punkt, absprung: Punkt) {
  const stuetze: Punkt = [eingang[0], (eingang[1] + absprung[1]) / 2, absprung[2]];
  const ort = (t: number): Punkt => {
    const achse = (k: 0 | 1 | 2) => zwischen(zwischen(eingang[k], stuetze[k], t), zwischen(stuetze[k], absprung[k], t), t);
    return [achse(0), achse(1), achse(2)];
  };
  /** Drehung in die Laufrichtung: nichts beim Gehen auf den Spieler zu, am meisten quer dazu. */
  const drehung = (t: number): number => {
    const x = zwischen(stuetze[0] - eingang[0], absprung[0] - stuetze[0], t);
    const z = zwischen(stuetze[2] - eingang[2], absprung[2] - stuetze[2], t);
    const laenge = Math.hypot(x, z);
    return laenge > 0 ? (LAUF_DREHUNG * x) / laenge : 0;
  };
  return { ort, drehung };
}

/** Der Kurvenwert t, bei dem der Anteil `anteil` der Weglänge zurückgelegt ist. So werden alle Schritte gleich lang. */
function nachLaenge(ort: (t: number) => Punkt, anteil: number): number {
  const bis = [0];
  let vorher = ort(0);
  for (let i = 1; i <= TEILE; i++) {
    const jetzt = ort(i / TEILE);
    bis.push(bis[i - 1]! + Math.hypot(jetzt[0] - vorher[0], jetzt[2] - vorher[2]));
    vorher = jetzt;
  }
  const ziel = anteil * bis[TEILE]!;
  const i = bis.findIndex((laenge, n) => n > 0 && laenge >= ziel);
  const stueck = bis[i]! - bis[i - 1]!;
  return (i - 1 + (stueck > 0 ? (ziel - bis[i - 1]!) / stueck : 0)) / TEILE;
}

/** Ein Moment beim Hoppeln zum Absprungpunkt, `seit` Sekunden nach dem Eintritt. */
function hoppeln(eingang: Punkt, absprung: Punkt, zeiten: Zeiten, seit: number): Haltung {
  const schritte = Math.round(zeiten.hereinkommen / zeiten.schritt);
  const getan = (seit / zeiten.hereinkommen) * schritte;
  const imSchritt = getan - Math.floor(getan);
  const { ort, drehung } = bogen(eingang, absprung);
  const t = nachLaenge(ort, (Math.floor(getan) + weich(imSchritt)) / schritte);
  const [x, y, z] = ort(t);
  return {
    sichtbar: true,
    ort: [x, y + SCHRITT_HOEHE * Math.sin(Math.PI * imSchritt), z],
    drehung: drehung(t),
    streckung: 1 - SCHRITT_STRECKUNG * Math.cos(2 * Math.PI * imSchritt),
  };
}

/** Ein Moment beim Hüpfer auf den Hocker, `anteil` von 0 (Absprung) bis 1 (sitzt). */
function hinsetzen(eingang: Punkt, absprung: Punkt, platz: Platz, anteil: number): Haltung {
  if (anteil >= FLUG_ANTEIL) {
    const landung = (anteil - FLUG_ANTEIL) / (1 - FLUG_ANTEIL);
    return { sichtbar: true, ort: platz.ort, drehung: platz.drehung, streckung: 1 - LANDE_STAUCHUNG * Math.sin(Math.PI * landung) };
  }
  const flug = anteil / FLUG_ANTEIL;
  const [ax, ay, az] = absprung;
  const [x, y, z] = platz.ort;
  // Wurfparabel vom Boden über den Scheitel auf den Sitz.
  const sitz = y - ay;
  const scheitel = Math.max(sitz, 0) + SPRUNG_SCHEITEL;
  const start = 2 * (scheitel + Math.sqrt(scheitel * (scheitel - sitz)));
  return {
    sichtbar: true,
    ort: [zwischen(ax, x, flug), ay + start * flug - (start - sitz) * flug * flug, zwischen(az, z, flug)],
    drehung: zwischen(bogen(eingang, absprung).drehung(1), platz.drehung, weich(flug)),
    // Aus der Stauchung des letzten Schritts lang werden und zur Landung hin zurück.
    streckung: flug < 0.5 ? 1 - SCHRITT_STRECKUNG * Math.cos(2 * Math.PI * flug) : 1 + SCHRITT_STRECKUNG * Math.sin(Math.PI * flug) ** 2,
  };
}

const sitzend = ({ ort, drehung }: Platz): Haltung => ({ sichtbar: true, ort, drehung, streckung: 1 });

/**
 * Der Weg eines Gasts vom `eingang` auf seinen Platz, `seitEintritt` Sekunden nachdem er im Eingang steht.
 * Davor ist er unsichtbar, seine Haltung nennt dann den Eingang. Ab `hereinkommen + hinsetzen` sitzt er.
 * Ein Platz ohne `absprung` hat keinen Weg: Dort sitzt der Gast ab dem Eintritt.
 */
export function kommen(eingang: Punkt, platz: Platz, zeiten: Zeiten, seitEintritt: number): Haltung {
  if (seitEintritt < 0) return { sichtbar: false, ort: eingang, drehung: 0, streckung: 1 };
  const { absprung } = platz;
  if (!absprung || seitEintritt >= zeiten.hereinkommen + zeiten.hinsetzen) return sitzend(platz);
  if (seitEintritt < zeiten.hereinkommen) return hoppeln(eingang, absprung, zeiten, seitEintritt);
  return hinsetzen(eingang, absprung, platz, (seitEintritt - zeiten.hereinkommen) / zeiten.hinsetzen);
}

/**
 * Die Vorstufe aus Design 2.7: Je Hocker kommt ein Gast, einer nach dem anderen. `sekunden` zählt ab dem ersten Bild.
 * Ohne `sekunden` und in einer Szene ohne `eingang` sitzen alle. Eine Szene ohne Plätze hat keine Gäste.
 */
export function auftritt(szene: Szene, zeiten: Zeiten, sekunden?: number): Haltung[] {
  const { eingang } = szene;
  return szene.plaetze.slice(0, zeiten.hocker.length).map((platz, nummer) => {
    if (sekunden === undefined || !eingang) return sitzend(platz);
    return kommen(eingang, platz, zeiten, sekunden - zeiten.ersterGastNach - nummer * zeiten.eingangAbstand);
  });
}
