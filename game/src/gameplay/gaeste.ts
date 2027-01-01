/**
 * Die Gäste in der Zeit (Design-Dokument 2.7): hereinkommen, bestellen, essen, zahlen, gehen, nachkommen.
 * Gerechnet wird von Zeitpunkt zu Zeitpunkt: `bisZumNaechsten` sagt, wann wieder etwas geschieht, `weiter` lässt alle
 * Uhren bis dahin laufen und tut, was dann dran ist. So kommt bei jeder Schrittweite dasselbe heraus.
 */
import {
  type Bestellung,
  type Ereignis,
  type Inhalte,
  offeneWuensche,
  type Platz,
  type Spielstand,
} from '../schema/index.ts';
import { abrechnung, bestellqualitaet } from './preis.ts';
import { TOLERANZ } from './toleranz.ts';
import { ganzeZahl, ziehe } from './zufall.ts';

type Sitzt = Extract<Platz, { zustand: 'sitzt' }>;
type Kommt = Extract<Platz, { zustand: 'kommt' }>;
export type Schritt = { stand: Spielstand; ereignisse: Ereignis[] };

function mitPlatz(stand: Spielstand, nummer: number, platz: Platz): Spielstand {
  return { ...stand, plaetze: stand.plaetze.map((alt, i) => (i === nummer ? platz : alt)) };
}

/** Nach so vielen Sekunden ist ein Gehender im Eingang. */
function bisZumEingang({ seit, aufstehenNach }: Extract<Platz, { zustand: 'geht' }>, { balancing }: Inhalte): number {
  return aufstehenNach + balancing.gaeste.hinausgehen - seit;
}

/** Zwischen zwei Gästen im Eingang liegt ein Mindestabstand. */
function eingangFrei(stand: Spielstand, inhalte: Inhalte): boolean {
  const { eingangAbstand } = inhalte.balancing.gaeste;
  return (
    stand.eingangFreiIn <= TOLERANZ &&
    stand.plaetze.every((platz) => platz.zustand !== 'geht' || bisZumEingang(platz, inhalte) >= eingangAbstand - TOLERANZ)
  );
}

function pausendauer({ art }: NonNullable<Sitzt['pause']>, { balancing }: Inhalte): number {
  return art === 'freut' ? balancing.gaeste.freuen : balancing.gaeste.falsches.blockade;
}

/** In wie vielen Sekunden an diesem Hocker etwas geschieht, je Anlass ein Eintrag. */
function dauern(platz: Platz, inhalte: Inhalte): number[] {
  const { gaeste } = inhalte.balancing;
  switch (platz.zustand) {
    case 'leer':
      return platz.gastIn ? [platz.gastIn] : [];
    case 'kommt':
      return [gaeste.hereinkommen + gaeste.hinsetzen - platz.seit];
    case 'sitzt': {
      const unterwegs = platz.stuecke.flatMap(({ ankunftIn }) => (ankunftIn > 0 ? [ankunftIn] : []));
      if (platz.pause) return [...unterwegs, pausendauer(platz.pause, inhalte) - platz.pause.seit];
      return platz.isst ? [...unterwegs, gaeste.essen - platz.isst.seit] : unterwegs;
    }
    case 'zahlt':
      return [];
    case 'geht':
      return [bisZumEingang(platz, inhalte)];
  }
}

/** Sekunden bis zum nächsten Zeitpunkt, an dem bei den Gästen etwas geschieht. */
export function bisZumNaechsten(stand: Spielstand, inhalte: Inhalte): number {
  const alle = stand.plaetze.flatMap((platz) => dauern(platz, inhalte));
  if (stand.eingangFreiIn > 0) alle.push(stand.eingangFreiIn);
  return Math.max(0, Math.min(...alle));
}

const runter = (rest: number, dt: number) => (rest - dt > TOLERANZ ? rest - dt : 0);

/** Die Uhr eines Platzes, ohne dass schon etwas geschieht. Nur Ankünfte werden auf 0 gesetzt. */
function tickePlatz(platz: Platz, dt: number): Platz {
  switch (platz.zustand) {
    case 'leer':
      return platz.gastIn === null ? platz : { ...platz, gastIn: runter(platz.gastIn, dt) };
    case 'kommt':
    case 'geht':
      return { ...platz, seit: platz.seit + dt };
    case 'sitzt':
      return {
        ...platz,
        stuecke: platz.stuecke.map((stueck) => ({ ...stueck, ankunftIn: runter(stueck.ankunftIn, dt) })),
        pause: platz.pause && { ...platz.pause, seit: platz.pause.seit + dt },
        isst: platz.isst && !platz.pause ? { ...platz.isst, seit: platz.isst.seit + dt } : platz.isst,
      };
    case 'zahlt':
      return platz;
  }
}

/** Die ersten Bestellungen stehen fest, danach wird gezogen, nie dieselbe zweimal hintereinander. */
function waehleBestellung(stand: Spielstand, { balancing }: Inhalte): { bestellung: Bestellung; zufall: number } {
  const { ersteBestellungen, bestellungen } = balancing.gaeste;
  const fest = ersteBestellungen[stand.bisherBestellt];
  if (fest) return { bestellung: fest, zufall: stand.zufall };
  const zuletzt = JSON.stringify(stand.letzteBestellung);
  const andere = bestellungen.filter((eine) => JSON.stringify(eine) !== zuletzt);
  const { wert, zufall } = ziehe(stand.zufall);
  return { bestellung: andere[Math.floor(wert * andere.length)]!, zufall };
}

function betritt(stand: Spielstand, nummer: number, teller: 'frisch' | null, inhalte: Inhalte): Schritt {
  const { arten, eingangAbstand } = inhalte.balancing.gaeste;
  const gast = arten[nummer % arten.length]!;
  return {
    stand: { ...mitPlatz(stand, nummer, { zustand: 'kommt', gast, teller, seit: 0 }), eingangFreiIn: eingangAbstand },
    ereignisse: [{ art: 'gastKommt', platz: nummer }],
  };
}

function setzeSich(stand: Spielstand, nummer: number, { gast, teller }: Kommt, inhalte: Inhalte): Schritt {
  const { bestellung, zufall } = waehleBestellung(stand, inhalte);
  const platz: Sitzt = { zustand: 'sitzt', gast, teller, bestellung, stuecke: [], isst: null, pause: null };
  return {
    stand: {
      ...mitPlatz(stand, nummer, platz),
      zufall,
      bisherBestellt: stand.bisherBestellt + 1,
      letzteBestellung: bestellung,
    },
    ereignisse: [{ art: 'bestellt', platz: nummer, bestellung }],
  };
}

/** Beim allerersten Ankommen lernt der Spieler das Servieren, und auch an die anderen Hocker kommt jemand. */
function ersteAnkunft(stand: Spielstand, { balancing }: Inhalte): Spielstand {
  if (stand.kenntServieren) return stand;
  const gastIn = balancing.gaeste.ersterNachbarNach;
  return {
    ...stand,
    kenntServieren: true,
    plaetze: stand.plaetze.map((platz) => (platz.zustand === 'leer' && platz.gastIn === null ? { ...platz, gastIn } : platz)),
  };
}

/**
 * Die Nummer des Stücks, das er als nächstes anfängt: ein falsches, sonst das älteste auf seinem Teller. -1 heißt
 * keines, auch solange ein falsches noch zu ihm gleitet.
 */
function naechstesStueck({ stuecke }: Sitzt): number {
  const falsches = stuecke.findIndex(({ anteil, gegessen }) => anteil !== null && !gegessen);
  if (falsches >= 0) return stuecke[falsches]!.ankunftIn === 0 ? falsches : -1;
  return stuecke.findIndex(({ ankunftIn, gegessen }) => ankunftIn === 0 && !gegessen);
}

/**
 * Was an diesem Hocker jetzt dran ist, nachdem die Uhren gelaufen sind: erst Angekommenes, dann Aufgegessenes, dann das
 * Ende der Pause. `vorher` ist der Platz vor diesem Schritt.
 */
function amTisch(stand: Spielstand, nummer: number, vorher: Sitzt, inhalte: Inhalte): Schritt {
  const { gaeste } = inhalte.balancing;
  let platz = stand.plaetze[nummer] as Sitzt;
  let jetzt = stand;
  const ereignisse: Ereignis[] = [];

  const angekommen = platz.stuecke.filter(({ ankunftIn }, i) => ankunftIn === 0 && vorher.stuecke[i]!.ankunftIn > 0);
  if (angekommen.length) {
    ereignisse.push({ art: 'serviert', platz: nummer });
    jetzt = ersteAnkunft(jetzt, inhalte);
    if (angekommen.some(({ anteil }) => anteil === null) && offeneWuensche(platz).length === 0) {
      const { blueten } = bestellqualitaet(platz.stuecke, inhalte);
      platz = { ...platz, pause: { art: 'freut', blueten, seit: 0 } };
      ereignisse.push({ art: 'bedient', platz: nummer, blueten });
    }
  }

  if (platz.isst && platz.isst.seit >= gaeste.essen - TOLERANZ) {
    const { stueck } = platz.isst;
    platz = {
      ...platz,
      isst: null,
      stuecke: platz.stuecke.map((eines, i) => (i === stueck ? { ...eines, gegessen: true } : eines)),
    };
    const { rezept, anteil } = platz.stuecke[stueck]!;
    if (anteil !== null) platz = { ...platz, pause: { art: 'blockiert', seit: 0 } };
    ereignisse.push({ art: 'aufgegessen', platz: nummer, rezept, falsch: anteil !== null });
  }

  if (platz.pause && platz.pause.seit >= pausendauer(platz.pause, inhalte) - TOLERANZ) platz = { ...platz, pause: null };

  if (!platz.pause && !platz.isst) {
    const stueck = naechstesStueck(platz);
    if (stueck >= 0) platz = { ...platz, isst: { stueck, seit: 0 } };
  }

  const satt = !platz.pause && offeneWuensche(platz).length === 0 && platz.stuecke.every(({ gegessen }) => gegessen);
  if (!satt) return { stand: mitPlatz(jetzt, nummer, platz), ereignisse };
  const { wert, zufall } = ganzeZahl(jetzt.zufall, inhalte.balancing.geld.trinkgeld.zufall);
  // Wer etwas bekommen hat, hat auch einen Teller.
  const zahlt: Platz = { zustand: 'zahlt', gast: platz.gast, teller: 'frisch', ...abrechnung(platz.stuecke, wert, inhalte) };
  ereignisse.push({ art: 'moechteZahlen', platz: nummer });
  return { stand: { ...mitPlatz(jetzt, nummer, zahlt), zufall }, ereignisse };
}

/** Was an einem Hocker nach dem Schritt geschieht. */
function amPlatz(stand: Spielstand, nummer: number, vorher: Platz, inhalte: Inhalte): Schritt {
  const { gaeste } = inhalte.balancing;
  const platz = stand.plaetze[nummer]!;
  const nichts = { stand, ereignisse: [] };
  switch (platz.zustand) {
    case 'leer':
      return platz.gastIn === 0 && platz.teller !== 'benutzt' && eingangFrei(stand, inhalte)
        ? betritt(stand, nummer, platz.teller, inhalte)
        : nichts;
    case 'kommt':
      return platz.seit >= gaeste.hereinkommen + gaeste.hinsetzen - TOLERANZ
        ? setzeSich(stand, nummer, platz, inhalte)
        : nichts;
    case 'sitzt':
      return amTisch(stand, nummer, vorher as Sitzt, inhalte);
    case 'zahlt':
      return nichts;
    case 'geht': {
      if (bisZumEingang(platz, inhalte) > TOLERANZ) return nichts;
      const { von, bis } = gaeste.neuerGastNach;
      const { wert, zufall } = ziehe(stand.zufall);
      const leer: Platz = { zustand: 'leer', teller: platz.teller, gastIn: von + wert * (bis - von) };
      return {
        stand: { ...mitPlatz(stand, nummer, leer), zufall, eingangFreiIn: gaeste.eingangAbstand },
        ereignisse: [],
      };
    }
  }
}

/** Alle Uhren laufen `dt` weiter, höchstens bis zum nächsten Zeitpunkt, dann geschieht Platz für Platz, was dran ist. */
export function weiter(stand: Spielstand, dt: number, inhalte: Inhalte): Schritt {
  let jetzt: Spielstand = {
    ...stand,
    eingangFreiIn: runter(stand.eingangFreiIn, dt),
    plaetze: stand.plaetze.map((platz) => tickePlatz(platz, dt)),
  };
  const ereignisse: Ereignis[] = [];
  for (let nummer = 0; nummer < jetzt.plaetze.length; nummer++) {
    const schritt = amPlatz(jetzt, nummer, stand.plaetze[nummer]!, inhalte);
    jetzt = schritt.stand;
    ereignisse.push(...schritt.ereignisse);
  }
  return { stand: jetzt, ereignisse };
}

/**
 * So lange winkt der Gast auf `nummer`, bevor er aufsteht: so viel länger als `winken`, dass er zu jedem, der schon
 * geht, im Eingang den Mindestabstand hält.
 */
function aufstehenNach(stand: Spielstand, inhalte: Inhalte): number {
  const { winken, hinausgehen, eingangAbstand } = inhalte.balancing.gaeste;
  const belegt = stand.plaetze.flatMap((platz) => (platz.zustand === 'geht' ? [bisZumEingang(platz, inhalte)] : []));
  let ankunft = Math.max(winken + hinausgehen, stand.eingangFreiIn);
  for (const andere of belegt.sort((a, b) => a - b)) {
    if (Math.abs(ankunft - andere) < eingangAbstand - TOLERANZ) ankunft = andere + eingangAbstand;
  }
  return ankunft - hinausgehen;
}

/** Der Tipp auf einen Gast, der zahlen möchte: Das Geld ist gutgeschrieben, er geht. */
export function kassiere(stand: Spielstand, nummer: number, inhalte: Inhalte): Schritt {
  const platz = stand.plaetze[nummer]!;
  if (platz.zustand !== 'zahlt') return { stand, ereignisse: [] };
  const { gast, preis, trinkgeld } = platz;
  const geht: Platz = { zustand: 'geht', gast, teller: 'benutzt', seit: 0, aufstehenNach: aufstehenNach(stand, inhalte) };
  return {
    stand: { ...mitPlatz(stand, nummer, geht), geld: stand.geld + preis + trinkgeld, kenntAbkassieren: true },
    ereignisse: [{ art: 'abkassiert', platz: nummer, preis, trinkgeld }],
  };
}
