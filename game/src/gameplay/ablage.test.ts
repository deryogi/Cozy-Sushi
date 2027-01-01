import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Inhalte, lage, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';
import {
  beiHandgriff,
  bereit,
  bogen,
  fahre,
  geladen,
  legeAb,
  macheNigiri,
  NIGIRI,
  tippe,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { uebergang, bluetenAbstand, bluetenStehen, tellerGleitet, tellerHinaus } = inhalte.balancing.ablauf;

// Mit den echten Daten: Teller bei (−14, −14) mit 44 Durchmesser, Ablage bei (30, −12), 32 breit und 30 hoch,
// Fangbereich 20, Schwebehöhe 10. Die Mitte des Gezogenen ist also der Finger plus 10 in y.
const AM_TELLER: Ort = [-14, -14];
/** Der Finger dort bringt die Mitte des Nigiri auf seinen Platz bei (30, −4). */
const UEBER_DER_ABLAGE: Ort = [30, -14];

const aufDieAblage = (spiel: Spiel) => zug(spiel, AM_TELLER, UEBER_DER_ABLAGE);
const NIGIRI_STUECK = { rezept: NIGIRI, qualitaet: 100 };
const WIPPT = { art: 'ablageWippt', rezept: NIGIRI };

/** Ein Nigiri liegt auf der Ablage, ein zweites vor dem Chef: In Sprint 3 ist hier Schluss. */
function allesBelegt(daten: Inhalte = inhalte): Spiel {
  const spiel = bereit(daten);
  aufDieAblage(spiel);
  spiel.vergehen(tellerHinaus);
  macheNigiri(daten, spiel);
  return spiel;
}

describe('das Fertige bleibt vor dem Chef liegen', () => {
  test('nichts kommt von selbst auf die Ablage, und es beginnt kein Durchgang', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(spiel.vergehen(1e6)).toEqual([]);
    expect(spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(stand).toMatchObject({ vorDemChef: { stuecke: 1 }, ablage: [], kenntAblage: false });
    expect(lage(stand)).toBe('bereit');
  });
});

describe('den Teller aufnehmen', () => {
  test.each([
    ['in der Mitte', [-14, -14]],
    ['am rechten Rand', [8, -14]],
    ['am unteren Rand', [-14, -36]],
    ['oben links', [-29, 1]],
  ] as [string, Ort][])('%s: Das Fertige schwebt über dem Finger, der freie Platz ist gemeldet', (_, [x, y]) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [x, y] })).toEqual([]);
    expect(spiel.gezogen).toEqual({ was: 'fertiges', ort: [x, y + 10], ziel: { art: 'ablage', stuecke: 1 } });
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each([
    [[8.01, -14]],
    [[-14, 8.01]],
    [[-30, 2]],
    [[0, 16]],
  ] as Ort[][])('neben dem Teller bei %j hebt sich nichts, auch wenn der Finger danach darüberfährt', (ort) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [ort!, AM_TELLER, UEBER_DER_ABLAGE]);

    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Ziehen folgt nur das Gezogene, der Stand ändert sich nicht, auch außerhalb der Arbeitsfläche', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(fahre(spiel, [AM_TELLER, UEBER_DER_ABLAGE, [80, -60]])).toEqual([]);
    expect(spiel.gezogen).toEqual({ was: 'fertiges', ort: [80, -50], ziel: { art: 'ablage', stuecke: 1 } });
    expect(spiel.finger).toEqual([80, -60]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('auf die Ablage legen', () => {
  test('es kommt mit seiner Qualität hinüber, ohne Note, und der leere Teller gleitet hinaus', () => {
    const spiel = bereit(inhalte);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 1 }]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(geladen(spiel)).toMatchObject({
      ablage: [NIGIRI_STUECK],
      vorDemChef: null,
      durchgang: null,
      ablauf: { art: 'tellerHinaus', seit: 0 },
      kenntAblage: true,
    });
    expect(geladen(spiel).ablage).toStrictEqual([NIGIRI_STUECK]);
  });

  test('die Qualität ist die aus dem Durchgang', () => {
    const spiel = beiHandgriff(inhalte, 'anrichten');
    // Dreimal Sauber, einmal Eigenwillig: 88.
    legeAb(inhalte, spiel, [0, -26], [0, 31]);
    spiel.vergehen(1000);
    aufDieAblage(spiel);

    expect(spiel.stand.ablage).toEqual([{ rezept: NIGIRI, qualitaet: 88 }]);
  });

  test('danach ist der Platz vor dem Chef frei, und es geht weiter', () => {
    const spiel = bereit(inhalte);
    aufDieAblage(spiel);

    spiel.vergehen(tellerHinaus - 0.01);
    expect(lage(spiel.stand)).toBe('tellerHinaus');
    expect(spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI })).toEqual([]);
    spiel.vergehen(0.01);
    expect(lage(spiel.stand)).toBe('frei');
    expect(spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI })).toEqual([
      { art: 'durchgangBegonnen', rezept: NIGIRI },
    ]);
  });

  test('nichts verdirbt: Auch nach langer Zeit und einem zweiten Durchgang liegt es unverändert da', () => {
    const spiel = bereit(inhalte);
    aufDieAblage(spiel);
    spiel.vergehen(1e9);
    macheNigiri(inhalte, spiel);

    expect(spiel.stand.ablage).toEqual([NIGIRI_STUECK]);
    expect(spiel.stand.vorDemChef).toMatchObject({ stuecke: 1, qualitaet: 100 });
  });

  test('ein früher gelesener Stand ändert sich nicht nachträglich', () => {
    const spiel = bereit(inhalte);
    const gemerkt = spiel.stand;
    const kopie = structuredClone(gemerkt);
    aufDieAblage(spiel);
    spiel.vergehen(tellerHinaus);

    expect(gemerkt).toEqual(kopie);
  });

  test('aus einem geladenen Stand geht es genauso', () => {
    const spiel = erzeugeSpiel(inhalte, geladen(bereit(inhalte)), 1);

    expect(aufDieAblage(spiel)).toMatchObject([{ art: 'abgelegt' }]);
    expect(spiel.stand.ablage).toEqual([NIGIRI_STUECK]);
  });

  // Gemessen wird von der Mitte des Gezogenen zur Mitte der Ablage, die 20 %B gelten einschließlich.
  test.each([
    ['links', [10, -22]],
    ['rechts', [50, -22]],
    ['oben', [30, -2]],
    ['unten', [30, -42]],
    ['schräg', [18, -6]],
    ['über dem leeren Maki-Platz', [30, -28]],
  ] as [string, Ort][])('%s im Fangbereich: abgelegt', (_, ort) => {
    const spiel = bereit(inhalte);

    expect(zug(spiel, AM_TELLER, ort)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 1 }]);
  });

  test.each([
    ['links', [9.99, -22]],
    ['rechts', [50.01, -22]],
    ['oben', [30, -1.99]],
    ['unten', [30, -42.01]],
    ['gerade nach oben', [-14, 20]],
    ['anderswo', [-40, -30]],
  ] as [string, Ort][])('%s zu weit daneben: Es bleibt vor dem Chef, ohne Ereignis', (_, ort) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(zug(spiel, AM_TELLER, ort)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    // Danach darf er sofort wieder zugreifen.
    expect(aufDieAblage(spiel)).toMatchObject([{ art: 'abgelegt' }]);
  });
});

// Design 2.7: aufgesetzt bei (7, −18). Die Gruppe ist schon beim Aufnehmen fast über der Ablage.
describe('Mindestweg beim Ablegen auf die Ablage', () => {
  test.each([
    ['nur angetippt', [7, -18]],
    ['4 %B', [11, -18]],
  ] as [string, Ort][])('%s: nichts geschehen, obwohl die Gruppe über der Ablage ist', (_, ab) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(zug(spiel, [7, -18], ab)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each([
    ['genau 5 %B', [12, -18]],
    ['6 %B', [13, -18]],
  ] as [string, Ort][])('%s: abgelegt', (_, ab) => {
    const spiel = bereit(inhalte);

    expect(zug(spiel, [7, -18], ab)).toMatchObject([{ art: 'abgelegt' }]);
  });

  test('es zählt die gerade Strecke, nicht der Weg: weit getragen und zurückgelegt ist nichts', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [[7, -18], UEBER_DER_ABLAGE, [-30, 20], [9, -18]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('bei vollem Platz wippt dabei auch nichts', () => {
    const spiel = allesBelegt();
    const stand = geladen(spiel);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [7, -18] })).toEqual([]);
    expect(spiel.eingabe({ art: 'ziehen', ort: [11, -18] })).toEqual([]);
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('der Nigiri-Platz ist belegt', () => {
  test('beim Aufnehmen ist kein Platz gemeldet', () => {
    const spiel = allesBelegt();
    spiel.eingabe({ art: 'aufsetzen', ort: AM_TELLER });

    expect(spiel.gezogen).toEqual({ was: 'fertiges', ort: [-14, -4], ziel: null });
  });

  test.each([
    ['über dem Nigiri-Platz', UEBER_DER_ABLAGE],
    ['über dem leeren Maki-Platz', [30, -28]],
    ['am Rand des Fangbereichs', [10, -22]],
  ] as [string, Ort][])('%s losgelassen: Das Liegende wippt, das Neue bleibt vor dem Chef', (_, ort) => {
    const spiel = allesBelegt();
    const stand = geladen(spiel);

    expect(zug(spiel, AM_TELLER, ort)).toEqual([WIPPT]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(stand).toMatchObject({ vorDemChef: { stuecke: 1 }, ablage: [NIGIRI_STUECK] });
  });

  test('zu weit daneben wippt nichts', () => {
    const spiel = allesBelegt();

    expect(zug(spiel, AM_TELLER, [9.99, -22])).toEqual([]);
  });

  test('Stücke anderer Sorten auf der Ablage belegen den Nigiri-Platz nicht', () => {
    const stand = { ...geladen(bereit(inhalte)), ablage: [{ rezept: 'gurken-maki', qualitaet: 80 }] };
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 1 }]);
    expect(spiel.stand.ablage).toEqual([{ rezept: 'gurken-maki', qualitaet: 80 }, NIGIRI_STUECK]);
  });

  // Design 2.7, „Alles belegt": Es gibt keine Regel zum Leeren.
  test('mit zwei belegten Plätzen beginnt nichts, und nichts verschwindet', () => {
    const spiel = allesBelegt();
    const stand = geladen(spiel);

    for (let i = 0; i < 3; i++) {
      expect(spiel.eingabe({ art: 'durchgangBeginnen', rezept: NIGIRI })).toEqual([]);
      aufDieAblage(spiel);
      zug(spiel, AM_TELLER, [-14, 30]);
      zug(spiel, UEBER_DER_ABLAGE, AM_TELLER);
      tippe(spiel, AM_TELLER);
      fahre(spiel, [AM_TELLER, UEBER_DER_ABLAGE]);
      spiel.eingabe({ art: 'abbrechen' });
      fahre(spiel, bogen(0, 730));
      spiel.vergehen(1e6);
    }

    expect(geladen(spiel)).toEqual(stand);
    expect(lage(spiel.stand)).toBe('bereit');
  });
});

describe('an die Ablage stoßen', () => {
  /** Die drei Lagen, in denen die Ablage zu sehen und anzufassen ist, je mit einem Nigiri darauf. */
  const mitNigiriAufDerAblage: [string, () => Spiel][] = [
    ['tellerHinaus', () => { const s = bereit(inhalte); aufDieAblage(s); return s; }],
    ['frei', () => { const s = bereit(inhalte); aufDieAblage(s); s.vergehen(tellerHinaus); return s; }],
    ['bereit', () => allesBelegt()],
  ];

  test.each(mitNigiriAufDerAblage)('in der Lage %s wippt das Liegende beim Aufsetzen, sonst geschieht nichts', (erwartet, vorbereitet) => {
    const spiel = vorbereitet();
    const stand = geladen(spiel);
    expect(lage(stand)).toBe(erwartet);

    // Auch der leere Maki-Platz und die Ecken des Brettchens zählen.
    for (const ort of [[30, -4], [30, -18], [14, -27], [46, 3], [14, 3], [46, -27]] as Ort[]) {
      expect(spiel.eingabe({ art: 'aufsetzen', ort }), `${ort}`).toEqual([WIPPT]);
      expect(spiel.gezogen).toBeNull();
      expect(spiel.eingabe({ art: 'ziehen', ort: [30, -12] })).toEqual([]);
      expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    }
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each(mitNigiriAufDerAblage)('in der Lage %s wippt neben dem Brettchen nichts', (_, vorbereitet) => {
    const spiel = vorbereitet();

    for (const ort of [[13.99, -12], [46.01, -12], [30, -27.01], [30, 3.01]] as Ort[]) {
      expect(spiel.eingabe({ art: 'aufsetzen', ort }), `${ort}`).toEqual([]);
      spiel.eingabe({ art: 'absetzen' });
    }
  });

  test('wer erst hineinrutscht, stößt nicht an', () => {
    const spiel = allesBelegt();

    expect(fahre(spiel, [[-40, 30], [30, -4]])).toEqual([]);
  });

  test('auf der leeren Ablage geschieht nichts', () => {
    const frisch = erzeugeSpiel(inhalte, null, 1);
    const fertig = bereit(inhalte);

    for (const spiel of [frisch, fertig]) {
      const stand = geladen(spiel);
      expect(tippe(spiel, [30, -4])).toEqual([]);
      expect(spiel.gezogen).toBeNull();
      expect(geladen(spiel)).toEqual(stand);
    }
  });

  test('während eines Durchgangs, der Blüten und des Gleitens ist die Ablage nicht anzufassen', () => {
    const davor = { ...beiHandgriff(inhalte, 'anrichten').stand, ablage: [NIGIRI_STUECK] };
    const spiel = erzeugeSpiel(inhalte, { ...davor, ablauf: { art: 'uebergang', seit: 0 } }, 1);
    const lagen: string[] = [];
    const stoesst = () => {
      expect(tippe(spiel, [30, -4]), lage(spiel.stand)).toEqual([]);
      lagen.push(lage(spiel.stand));
    };

    stoesst();
    spiel.vergehen(uebergang);
    stoesst();
    legeAb(inhalte, spiel, [0, -26], [0, 16]);
    stoesst();
    spiel.vergehen(3 * bluetenAbstand + bluetenStehen);
    stoesst();

    expect(lagen).toEqual(['uebergang', 'handgriff', 'blueten', 'zumRuheplatz']);
  });
});

describe('unterbrechen und gesperrte Zeiten', () => {
  test('abbrechen bringt das Fertige vor den Chef zurück, auch über der Ablage', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [AM_TELLER, UEBER_DER_ABLAGE]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(spiel.eingabe({ art: 'ziehen', ort: UEBER_DER_ABLAGE })).toEqual([]);
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('während der Blüten und des Gleitens lässt sich der Teller nicht nehmen, auch nicht mit liegendem Finger', () => {
    const spiel = beiHandgriff(inhalte, 'anrichten');
    legeAb(inhalte, spiel, [0, -26], [0, 16]);
    const lagen: string[] = [];
    for (const dauer of [3 * bluetenAbstand + bluetenStehen, tellerGleitet]) {
      const stand = geladen(spiel);
      lagen.push(lage(stand));
      expect(aufDieAblage(spiel)).toEqual([]);
      expect(spiel.gezogen).toBeNull();
      expect(geladen(spiel)).toEqual(stand);
      spiel.eingabe({ art: 'aufsetzen', ort: AM_TELLER });
      spiel.vergehen(dauer);
    }

    // Derselbe Finger liegt noch, wenn der Teller angekommen ist: Er muss neu aufsetzen.
    expect(lage(spiel.stand)).toBe('bereit');
    spiel.eingabe({ art: 'ziehen', ort: UEBER_DER_ABLAGE });
    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(spiel.stand.ablage).toEqual([]);
    expect(lagen).toEqual(['blueten', 'zumRuheplatz']);
  });

  test('während der leere Teller hinausgleitet, bewirkt ein Zug nichts', () => {
    const spiel = bereit(inhalte);
    aufDieAblage(spiel);
    const stand = geladen(spiel);

    expect(aufDieAblage(spiel)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test('im freien Platz gibt es keinen Teller zu nehmen', () => {
    const spiel = erzeugeSpiel(inhalte, null, 1);

    expect(aufDieAblage(spiel)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.stand).toEqual(neuerSpielstand(inhalte, 1));
  });
});

describe('zweites Aufsetzen ohne Ende davor: Gezogenes ist los', () => {
  test('beim Handgriff', () => {
    const spiel = beiHandgriff(inhalte, 'fisch-auflegen');
    const stand = geladen(spiel);
    fahre(spiel, [[0, -30], [0, 0]]);
    expect(spiel.gezogen).not.toBeNull();

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [40, 30] })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toEqual([40, 30]);
    spiel.eingabe({ art: 'ziehen', ort: [0, 0] });
    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Fertigen', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [AM_TELLER, [0, -14]]);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [-40, 30] })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'ziehen', ort: UEBER_DER_ABLAGE });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

// Beim Nigiri ist es ein Stück. Die Zahl steht aber im Rezept, die Plätze stehen in den Daten.
describe('mehr Stücke auf dem Teller, als Platz haben', () => {
  const daten = structuredClone(inhalte);
  daten.rezepte.find((r) => r.id === NIGIRI)!.ergibt.stuecke = 3;
  daten.balancing.ablage.plaetze[0]!.stuecke = [[23, -4], [37, -4]];

  test('so viele wie passen kommen hinüber, der Rest bleibt vor dem Chef', () => {
    const spiel = bereit(daten);
    spiel.eingabe({ art: 'aufsetzen', ort: AM_TELLER });
    expect(spiel.gezogen).toMatchObject({ ziel: { art: 'ablage', stuecke: 2 } });
    spiel.eingabe({ art: 'absetzen' });

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 2 }]);
    expect(geladen(spiel)).toMatchObject({
      ablage: [NIGIRI_STUECK, NIGIRI_STUECK],
      vorDemChef: { stuecke: 1, qualitaet: 100 },
      ablauf: null,
      kenntAblage: true,
    });
    expect(lage(spiel.stand)).toBe('bereit');
    expect(aufDieAblage(spiel)).toEqual([WIPPT]);
    expect(spiel.stand.ablage).toHaveLength(2);
    expect(spiel.stand.vorDemChef?.stuecke).toBe(1);
  });

  test('passen alle, liegen alle dort, und der Teller gleitet hinaus', () => {
    const viele = structuredClone(daten);
    viele.balancing.ablage.plaetze[0]!.stuecke = [[23, -4], [30, -4], [37, -4], [44, -4]];
    const spiel = bereit(viele);
    spiel.eingabe({ art: 'aufsetzen', ort: AM_TELLER });
    expect(spiel.gezogen).toMatchObject({ ziel: { art: 'ablage', stuecke: 3 } });
    spiel.eingabe({ art: 'absetzen' });

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 3 }]);
    expect(spiel.stand.ablage).toEqual([NIGIRI_STUECK, NIGIRI_STUECK, NIGIRI_STUECK]);
    expect(spiel.stand.vorDemChef).toBeNull();
    expect(spiel.stand.ablauf).toEqual({ art: 'tellerHinaus', seit: 0 });
  });
});
