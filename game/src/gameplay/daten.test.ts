import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Balancing, type Inhalte, lage, type Rezept, type Zutat } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  begonnen,
  beiHandgriff,
  beimMaki,
  bereit,
  bogen,
  fahre,
  hole,
  LACHS_PLATZ,
  legeAb,
  macheNigiri,
  mitVorrat,
  nimmReis,
  raeumeEin,
  REIS_PLATZ,
  schneideFertig,
  schnitt,
  schuessel,
  tippe,
  vorrat,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();

function mit(aendere: (balancing: Balancing) => void): Inhalte {
  const daten = structuredClone(inhalte);
  aendere(daten.balancing);
  return daten;
}

function mitZutat(id: string, aendere: (zutat: Zutat) => void): Inhalte {
  const daten = structuredClone(inhalte);
  aendere(daten.zutaten.zutaten.find((zutat) => zutat.id === id)!);
  return daten;
}
/** Das Nigiri-Rezept verstellt: Dort steht, wo das Fertige liegt. */
function mitNigiri(daten: Inhalte, aendere: (rezept: Rezept) => void): Inhalte {
  aendere(daten.rezepte.find((rezept) => rezept.id === 'lachs-nigiri')!);
  return daten;
}
const frisch = (daten: Inhalte) => erzeugeSpiel(daten, null, 1);
const LACHS = schuessel(inhalte, LACHS_PLATZ);

// Jeder Wert wird verstellt. Stünde er fest im Code, bliebe das Verhalten gleich.
describe('die Zahlen kommen aus den Daten', () => {
  test('Greifradius und Schwebehöhe', () => {
    const daten = mit(({ gesten }) => {
      gesten.ablegenGreifradius = 3;
      gesten.ablegenSchwebehoehe = 25;
    });
    const spiel = beimMaki(daten, 4);

    spiel.eingabe({ art: 'aufsetzen', ort: [11, -38] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'aufsetzen', ort: [11, -37] });
    expect(spiel.gezogen).toEqual({ was: 'gegenstand', ort: [11, -12] });
  });

  test('Zielradius', () => {
    const spiel = beimMaki(
      mit(({ gesten }) => (gesten.ablegenZielradius = 5)),
      4,
    );

    expect(zug(spiel, [11, -34], [11, -18])).toEqual([]);
    expect(spiel.stand.durchgang?.zwischenstand).toEqual({ geste: 'ablegen', ort: [11, -8] });
  });

  test('Grenzwerte und Versatz beim Ablegen', () => {
    const daten = mit((balancing) => {
      balancing.grenzwerte.ablegen = { sauber: 1, ordentlich: 2 };
      balancing.versatz = { ...balancing.versatz, ordentlich: 5, eigenwillig: 7 };
    });
    const spiel = beiHandgriff(daten, 'fisch-auflegen');
    legeAb(daten, spiel, LACHS, [3, 10]);

    expect(spiel.stand.durchgang?.handgriffe[1]).toEqual({ von: 'spieler', note: 'eigenwillig', versatz: [7, 0] });
  });

  test('Tippradius und Grenzwerte beim Tippen', () => {
    const daten = mit((balancing) => {
      balancing.gesten.tippenRadius = 3;
      balancing.grenzwerte.tippen = { sauber: 1, ordentlich: 2 };
    });
    const spiel = beiHandgriff(daten, 'andruecken');

    expect(tippe(spiel, [-10, 13.5])).toEqual([]);
    tippe(spiel, [-10, 13]);
    expect(tippe(spiel, [10, 13])[1]).toMatchObject({ note: 'eigenwillig' });
  });

  test('tote Zone und Höchstabstand beim Kreisen', () => {
    const daten = mit(({ gesten }) => {
      gesten.kreisenToteZone = 10;
      gesten.kreisenHoechstabstand = 2;
    });
    const spiel = begonnen(daten);

    fahre(spiel, [[9, 0], [9, 5]]);
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
    fahre(spiel, [[30, 0], [31, 0]]);
    expect(spiel.stand.durchgang?.zwischenstand).toMatchObject({ abstandssumme: 2, strecke: 1 });
  });

  test('Dauer des Übergangs', () => {
    const daten = mit(({ ablauf }) => (ablauf.uebergang = 2));
    const spiel = mitVorrat(daten);
    nimmReis(daten, spiel);
    spiel.vergehen(1.9);
    expect(lage(spiel.stand)).toBe('uebergang');
    spiel.vergehen(0.1);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('Größe und Ort des Fertigen, Greifrand und Schwebehöhe beim Aufnehmen', () => {
    const daten = mitNigiri(
      mit(({ gesten }) => {
        gesten.fertigesGreifrand = 2;
        gesten.ablegenSchwebehoehe = 25;
      }),
      ({ fertig }) => Object.assign(fertig, { orte: [[-20, 10]], breite: 10, hoehe: 6 }),
    );
    const spiel = bereit(daten);

    for (const ort of [[0, 10], [-12.9, 10], [-20, 15.1]] as [number, number][]) {
      spiel.eingabe({ art: 'aufsetzen', ort });
      expect(spiel.gezogen, `${ort}`).toBeNull();
    }
    spiel.eingabe({ art: 'aufsetzen', ort: [-13, 10] });
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', ort: [-13, 35] });
  });

  test('Mindestweg beim Ablegen auf die Ablage', () => {
    // Das Nigiri nah am Brettchen, damit schon ein kurzer Zug über der Ablage endet.
    const daten = mitNigiri(
      mit(({ gesten }) => (gesten.ablegenMindestweg = 25)),
      ({ fertig }) => (fertig.orte = [[0, -22]]),
    );
    const spiel = bereit(daten);

    // 20 %B reichen mit den echten Daten, hier nicht.
    expect(zug(spiel, [12, -34], [32, -34])).toEqual([]);
    expect(lage(spiel.stand)).toBe('bereit');
  });

  test('Ort und Fangbereich der Ablage', () => {
    const daten = mit(({ ablage }) => {
      ablage.ort = [20, 30];
      ablage.fangbereich = 3;
    });
    const spiel = bereit(daten);

    expect(zug(spiel, [0, 10], [30, -26])).toEqual([]);
    expect(zug(spiel, [0, 10], [23.5, 20])).toEqual([]);
    expect(zug(spiel, [0, 10], [23, 20])).toMatchObject([{ art: 'abgelegt' }]);
  });

  test('Breite und Höhe des Brettchens beim Fassen', () => {
    const daten = mit(({ ablage }) => {
      ablage.breite = 10;
      ablage.hoehe = 6;
    });
    const spiel = bereit(daten);
    zug(spiel, [0, 10], [30, -26]);

    for (const ort of [[35.5, -24], [30, -20.5]] as [number, number][]) {
      spiel.eingabe({ art: 'aufsetzen', ort });
      expect(spiel.gezogen, `${ort}`).toBeNull();
    }
    spiel.eingabe({ art: 'aufsetzen', ort: [35, -21] });
    expect(spiel.gezogen).toMatchObject({ was: 'vorrat' });
  });

  test('Plätze auf der Ablage', () => {
    const daten = mit(({ ablage }) => ablage.plaetze[0]!.stuecke.push([37, -16]));
    const spiel = bereit(daten);
    zug(spiel, [0, 10], [30, -26]);
    macheNigiri(daten, spiel);

    expect(zug(spiel, [0, 10], [30, -26])).toMatchObject([{ art: 'abgelegt' }]);
    expect(spiel.stand.ablage).toHaveLength(2);
  });

  test('Greifradius der Schüsseln und Zielradius der ersten Zutat', () => {
    const daten = mit(({ gesten }) => {
      gesten.reiheGreifradius = 3;
      gesten.beginnenZielradius = 5;
    });
    const spiel = mitVorrat(daten);
    const [x, y] = schuessel(daten, REIS_PLATZ);

    spiel.eingabe({ art: 'aufsetzen', ort: [x + 3.1, y] });
    expect(spiel.gezogen).toBeNull();
    expect(zug(spiel, [x + 3, y], [5.1, -10])).toEqual([]);
    expect(zug(spiel, [x + 3, y], [5, -10])).toMatchObject([{ art: 'durchgangBegonnen' }]);
  });

  test('Orte der Schüsseln', () => {
    const daten = mit(({ zutatenreihe }) => (zutatenreihe.plaetze[0]!.ort = [40, 40]));
    const spiel = mitVorrat(daten);

    spiel.eingabe({ art: 'aufsetzen', ort: [40, 40] });
    expect(spiel.gezogen).toMatchObject({ was: 'zutat', platz: 0 });
  });

  test('Lagertür, Regal, Bretter und die Dauern des Regals', () => {
    const daten = mit(({ lager, ablauf }) => {
      lager.tuer = { ...lager.tuer, ort: [0, 0], breite: 10, hoehe: 10 };
      lager.regal = { ...lager.regal, breite: 40, hoehe: 40 };
      lager.brett = { breite: 10, hoehe: 10 };
      ablauf.regalAuf = 2;
      ablauf.regalZu = 3;
    });
    const spiel = frisch(daten);

    expect(tippe(spiel, [38, 16])).toEqual([]);
    expect(tippe(spiel, [5.1, 0])).toEqual([]);
    expect(tippe(spiel, [5, 5])).toEqual([{ art: 'regalGeoeffnet' }]);
    spiel.vergehen(1.9);
    expect(lage(spiel.stand)).toBe('regalAuf');
    spiel.vergehen(0.1);
    // Neben dem Brett, aber im Regal.
    expect(tippe(spiel, [19, 0])).toEqual([]);
    expect(tippe(spiel, [33.5, 0])).toEqual([{ art: 'regalGeschlossen' }]);
    spiel.vergehen(2.9);
    expect(lage(spiel.stand)).toBe('regalZu');
    spiel.vergehen(0.1);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('Brett einer Zutat liegt um ihren Ort aus zutaten.json', () => {
    const daten = mitZutat('lachs', (lachs) => (lachs.regal.ort = [13, 25]));
    const spiel = frisch(daten);
    tippe(spiel, daten.balancing.lager.tuer.ort);
    spiel.vergehen(1);

    expect(tippe(spiel, [13, 36.5])).toEqual([{ art: 'geholt', zutat: 'lachs' }]);
  });

  test('Mengen: holen und fasst, Zahl der Schnitte und Menge im Rezept', () => {
    const daten = mitZutat('lachs', (lachs) => {
      lachs.holen = 3;
      lachs.fasst = 7;
      lachs.schneiden!.linie = { von: [13, 20], bis: [13, -20], messVon: [13, 15], messBis: [13, -15] };
    });
    const nigiri = daten.rezepte.find((r) => r.id === 'lachs-nigiri')!;
    nigiri.zutaten[0]!.menge = 6;
    nigiri.zutaten[1]!.menge = 2;
    const spiel = frisch(daten);

    for (const erwartet of [3, 6]) {
      hole(daten, spiel, 'lachs');
      expect(schneideFertig(daten, spiel)).toHaveLength(2);
      raeumeEin(daten, spiel, LACHS_PLATZ);
      expect(spiel.stand.zutatenreihe[LACHS_PLATZ]?.menge).toBe(erwartet);
    }
    // 6 + 3 passt nicht mehr in 7.
    expect(hole(daten, spiel, 'lachs')).toContainEqual({ art: 'platzWippt', platz: LACHS_PLATZ });

    const beginnt = erzeugeSpiel(daten, { ...vorrat(daten), zutatenreihe: [{ zutat: 'reis', menge: 6 }, { zutat: 'lachs', menge: 2 }, null, null] }, 1);
    nimmReis(daten, beginnt);
    expect(beginnt.stand.zutatenreihe[REIS_PLATZ]).toBeNull();
    beginnt.vergehen(daten.balancing.ablauf.uebergang);
    fahre(beginnt, bogen(0, 725));
    beginnt.vergehen(daten.balancing.ablauf.uebergang);
    legeAb(daten, beginnt, LACHS, [0, 10]);
    expect(beginnt.stand.zutatenreihe[LACHS_PLATZ]).toBeNull();
  });

  test('Greifabstand der Linie, Grenzwerte des Schnitts und die Dauern beim Schneiden', () => {
    const daten = mit(({ gesten, grenzwerte, ablauf }) => {
      gesten.linieGreifabstand = 2;
      grenzwerte.schnitt = { sauber: 0.5, ordentlich: 1 };
      ablauf.nachruecken = 2;
    });
    const spiel = frisch(daten);
    hole(daten, spiel, 'lachs');

    expect(schnitt(daten, spiel, 2.1)).toEqual([]);
    expect(spiel.stand.geholt?.angeschnitten).toBeNull();
    expect(zug(spiel, [24.5, 15], [24.5, -15])).toMatchObject([{ note: 'eigenwillig', abweichung: 1.5 }]);
    spiel.vergehen(1.9);
    expect(lage(spiel.stand)).toBe('nachruecken');
  });

  test('Dauern nach dem letzten Schnitt und beim Einräumen', () => {
    const daten = mit(({ ablauf }) => {
      ablauf.faechern = 2;
      ablauf.eingeraeumt = 3;
    });
    const spiel = erzeugeSpiel(daten, { ...vorrat(daten), zutatenreihe: [null, null, null, null], geholt: { zutat: 'lachs', schnitte: 6, angeschnitten: null } }, 1);

    zug(spiel, [23, 15], [23, -15]);
    spiel.vergehen(1.9);
    expect(lage(spiel.stand)).toBe('faechern');
    spiel.vergehen(0.1);
    legeAb(daten, spiel, [11, 0], LACHS);
    spiel.vergehen(2.9);
    expect(lage(spiel.stand)).toBe('eingeraeumt');
    spiel.vergehen(0.1);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('Unterlage und Durchmesser der geholten Zutat', () => {
    const daten = mitZutat('reis', (reis) => {
      reis.unterlage.ort = [20, -20];
      reis.durchmesser = 10;
    });
    const spiel = frisch(daten);
    hole(daten, spiel, 'reis');

    spiel.eingabe({ art: 'aufsetzen', ort: [25.1, -20] });
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'aufsetzen', ort: [25, -20] });
    expect(spiel.gezogen).toEqual({ was: 'geholtes', ort: [25, -10], ziel: null });
  });
});
