import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Inhalte, lage, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';
import {
  aufDieAblage as legeAufDieAblage,
  beiHandgriff,
  bereit,
  bogen,
  fahre,
  geladen,
  legeAb,
  macheNigiri,
  NIGIRI,
  nimmReis,
  REIS_PLATZ,
  schuessel,
  tippe,
  zug,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { uebergang } = inhalte.balancing.ablauf;

// Mit den echten Daten: das fertige Nigiri bei (0, 10), 34 × 16, gegriffen bis 5 %B daneben, Ablage bei (30, −24), 32 breit und 30 hoch,
// Fangbereich 20, Schwebehöhe 10. Die Mitte des Gezogenen ist also der Finger plus 10 in y.
const AM_FERTIGEN: Ort = [0, 10];
/** Der Finger dort bringt die Mitte des Nigiri auf seinen Platz bei (30, −16). */
const UEBER_DER_ABLAGE: Ort = [30, -26];

const aufDieAblage = (spiel: Spiel) => zug(spiel, AM_FERTIGEN, UEBER_DER_ABLAGE);
const NIGIRI_STUECK = { rezept: NIGIRI, qualitaet: 100 };
const WIPPT = { art: 'ablageWippt', sushi: 'nigiri' };
/** So viel Reis ist noch da. Ändert er sich nicht, hat nichts Neues begonnen. */
const reis = (spiel: Spiel) => spiel.stand.zutatenreihe[REIS_PLATZ]?.menge;

/** Ein Nigiri liegt auf der Ablage, ein zweites vor dem Chef: In Sprint 3 ist hier Schluss. */
function allesBelegt(daten: Inhalte = inhalte): Spiel {
  const spiel = bereit(daten);
  // Das Fertige kann in `daten` woanders liegen.
  legeAufDieAblage(daten, spiel);
  macheNigiri(daten, spiel);
  return spiel;
}

describe('das Fertige bleibt vor dem Chef liegen', () => {
  test('nichts kommt von selbst auf die Ablage, und es beginnt kein Durchgang', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(spiel.vergehen(1e6)).toEqual([]);
    expect(nimmReis(inhalte, spiel)).toEqual([{ art: 'fertigesWippt' }]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(stand).toMatchObject({ vorDemChef: { stuecke: 1 }, ablage: [], kenntAblage: false });
    expect(lage(stand)).toBe('bereit');
  });
});

describe('das Fertige aufnehmen', () => {
  test.each([
    ['in der Mitte', [0, 10]],
    ['am rechten Rand', [22, 10]],
    ['am unteren Rand', [0, -3]],
    ['oben links', [-22, 23]],
  ] as [string, Ort][])('%s: Das Fertige schwebt über dem Finger, der freie Platz ist gemeldet', (_, [x, y]) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [x, y] })).toEqual([]);
    expect(spiel.gezogen).toEqual({ was: 'fertiges', ort: [x, y + 10], stuecke: 1, ziel: { art: 'ablage', stuecke: 1 } });
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each([
    [[22.01, 10]],
    [[0, 23.01]],
    [[-22.01, 10]],
    [[0, -3.01]],
  ] as Ort[][])('neben dem Fertigen bei %j hebt sich nichts, auch wenn der Finger danach darüberfährt', (ort) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [ort!, AM_FERTIGEN, UEBER_DER_ABLAGE]);

    expect(spiel.gezogen).toBeNull();
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('beim Ziehen folgt nur das Gezogene, der Stand ändert sich nicht, auch außerhalb der Arbeitsfläche', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(fahre(spiel, [AM_FERTIGEN, UEBER_DER_ABLAGE, [80, -60]])).toEqual([]);
    expect(spiel.gezogen).toEqual({ was: 'fertiges', ort: [80, -50], stuecke: 1, ziel: { art: 'ablage', stuecke: 1 } });
    expect(spiel.finger).toEqual([80, -60]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('auf die Ablage legen', () => {
  test('es kommt mit seiner Qualität hinüber, ohne Note, und der Platz ist frei', () => {
    const spiel = bereit(inhalte);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 1 }]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(geladen(spiel)).toMatchObject({
      ablage: [NIGIRI_STUECK],
      vorDemChef: null,
      durchgang: null,
      ablauf: null,
      kenntAblage: true,
    });
    expect(geladen(spiel).ablage).toStrictEqual([NIGIRI_STUECK]);
  });

  test('die Qualität ist die aus dem Durchgang', () => {
    const spiel = beiHandgriff(inhalte, 'fisch-auflegen');
    // Zweimal Sauber, einmal Eigenwillig: 83.
    legeAb(inhalte, spiel, schuessel(inhalte, 1), [0, 25]);
    spiel.vergehen(uebergang);
    tippe(spiel, [-10, 10]);
    tippe(spiel, [10, 10]);
    aufDieAblage(spiel);

    expect(spiel.stand.ablage).toEqual([{ rezept: NIGIRI, qualitaet: 83 }]);
  });

  test('danach ist der Platz vor dem Chef frei, und es geht weiter', () => {
    const spiel = bereit(inhalte);
    aufDieAblage(spiel);

    expect(reis(spiel)).toBe(19);
    expect(lage(spiel.stand)).toBe('frei');
    expect(nimmReis(inhalte, spiel)).toEqual([{ art: 'durchgangBegonnen', sushi: 'nigiri' }]);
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

    expect(gemerkt).toEqual(kopie);
  });

  test('aus einem geladenen Stand geht es genauso', () => {
    const spiel = erzeugeSpiel(inhalte, geladen(bereit(inhalte)), 1);

    expect(aufDieAblage(spiel)).toMatchObject([{ art: 'abgelegt' }]);
    expect(spiel.stand.ablage).toEqual([NIGIRI_STUECK]);
  });

  // Gemessen wird von der Mitte des Gezogenen zur Mitte der Ablage, die 20 %B gelten einschließlich.
  test.each([
    ['links', [10, -34]],
    ['rechts', [50, -34]],
    ['oben', [30, -14]],
    ['unten', [30, -54]],
    ['schräg', [18, -18]],
    ['über dem leeren Maki-Platz', [30, -40]],
  ] as [string, Ort][])('%s im Fangbereich: abgelegt', (_, ort) => {
    const spiel = bereit(inhalte);

    expect(zug(spiel, AM_FERTIGEN, ort)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 1 }]);
  });

  test.each([
    ['links', [9.99, -34]],
    ['rechts', [50.01, -34]],
    ['oben', [30, -13.99]],
    ['unten', [30, -54.01]],
    ['gerade nach oben', [0, 30]],
    ['anderswo', [-40, -30]],
  ] as [string, Ort][])('%s zu weit daneben: Es bleibt vor dem Chef, ohne Ereignis', (_, ort) => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);

    expect(zug(spiel, AM_FERTIGEN, ort)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    // Danach darf er sofort wieder zugreifen.
    expect(aufDieAblage(spiel)).toMatchObject([{ art: 'abgelegt' }]);
  });
});

// Das Nigiri liegt hier so nah am Brettchen, dass die Gruppe schon beim Aufnehmen über der Ablage schwebt.
describe('Mindestweg beim Ablegen auf die Ablage', () => {
  const nah = structuredClone(inhalte);
  nah.rezepte.find((r) => r.id === NIGIRI)!.fertig.orte = [[0, -22]];
  const AUF: Ort = [12, -34];

  test.each([
    ['nur angetippt', [12, -34]],
    ['4 %B', [16, -34]],
  ] as [string, Ort][])('%s: nichts geschehen, obwohl die Gruppe über der Ablage ist', (_, ab) => {
    const spiel = bereit(nah);
    const stand = geladen(spiel);

    expect(zug(spiel, AUF, ab)).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each([
    ['genau 5 %B', [17, -34]],
    ['6 %B', [18, -34]],
  ] as [string, Ort][])('%s: abgelegt', (_, ab) => {
    const spiel = bereit(nah);

    expect(zug(spiel, AUF, ab)).toMatchObject([{ art: 'abgelegt' }]);
  });

  test('es zählt die gerade Strecke, nicht der Weg: weit getragen und zurückgelegt ist nichts', () => {
    const spiel = bereit(nah);
    const stand = geladen(spiel);
    fahre(spiel, [AUF, UEBER_DER_ABLAGE, [-30, 20], [14, -34]]);

    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('bei vollem Platz wippt dabei auch nichts', () => {
    const spiel = allesBelegt(nah);
    const stand = geladen(spiel);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: AUF })).toEqual([]);
    expect(spiel.eingabe({ art: 'ziehen', ort: [16, -34] })).toEqual([]);
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

describe('der Nigiri-Platz ist belegt', () => {
  test('beim Aufnehmen ist kein Platz gemeldet', () => {
    const spiel = allesBelegt();
    spiel.eingabe({ art: 'aufsetzen', ort: AM_FERTIGEN });

    expect(spiel.gezogen).toEqual({ was: 'fertiges', ort: [0, 20], stuecke: 1, ziel: null });
  });

  test.each([
    ['über dem Nigiri-Platz', UEBER_DER_ABLAGE],
    ['über dem leeren Maki-Platz', [30, -40]],
    ['am Rand des Fangbereichs', [10, -34]],
  ] as [string, Ort][])('%s losgelassen: Das Liegende wippt, das Neue bleibt vor dem Chef', (_, ort) => {
    const spiel = allesBelegt();
    const stand = geladen(spiel);

    expect(zug(spiel, AM_FERTIGEN, ort)).toEqual([WIPPT]);
    expect(spiel.gezogen).toBeNull();
    expect(geladen(spiel)).toEqual(stand);
    expect(stand).toMatchObject({ vorDemChef: { stuecke: 1 }, ablage: [NIGIRI_STUECK] });
  });

  test('zu weit daneben wippt nichts', () => {
    const spiel = allesBelegt();

    expect(zug(spiel, AM_FERTIGEN, [9.99, -34])).toEqual([]);
  });

  test('Maki auf der Ablage belegt den Nigiri-Platz nicht', () => {
    const stand = { ...geladen(bereit(inhalte)), ablage: [{ rezept: 'lachs-maki', qualitaet: 80 }] };
    const spiel = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 1 }]);
    expect(spiel.stand.ablage).toEqual([{ rezept: 'lachs-maki', qualitaet: 80 }, NIGIRI_STUECK]);
  });

  // Design 2.7, „Alles belegt": Es gibt keine Regel zum Leeren.
  test('mit zwei belegten Plätzen beginnt nichts, und nichts verschwindet', () => {
    const spiel = allesBelegt();
    const stand = geladen(spiel);

    for (let i = 0; i < 3; i++) {
      expect(nimmReis(inhalte, spiel)).toEqual([{ art: 'fertigesWippt' }]);
      expect(tippe(spiel, inhalte.balancing.lager.tuer.ort)).toEqual([{ art: 'fertigesWippt' }]);
      aufDieAblage(spiel);
      zug(spiel, AM_FERTIGEN, [0, 40]);
      zug(spiel, UEBER_DER_ABLAGE, AM_FERTIGEN);
      tippe(spiel, AM_FERTIGEN);
      fahre(spiel, [AM_FERTIGEN, UEBER_DER_ABLAGE]);
      spiel.eingabe({ art: 'abbrechen' });
      fahre(spiel, bogen(0, 730));
      spiel.vergehen(1e6);
    }

    expect(geladen(spiel)).toEqual(stand);
    expect(lage(spiel.stand)).toBe('bereit');
  });
});

describe('an die Ablage fassen', () => {
  /** Die beiden Lagen, in denen die Ablage zu sehen und anzufassen ist, je mit einem Nigiri darauf. */
  const mitNigiriAufDerAblage: [string, () => Spiel][] = [
    ['frei', () => { const s = bereit(inhalte); aufDieAblage(s); return s; }],
    ['bereit', () => allesBelegt()],
  ];

  test.each(mitNigiriAufDerAblage)('in der Lage %s hebt sich ein Stück, auch wenn niemand hungrig ist', (erwartet, vorbereitet) => {
    const spiel = vorbereitet();
    const stand = geladen(spiel);
    expect(lage(stand)).toBe(erwartet);

    // Auch der leere Maki-Platz und die Ecken des Brettchens zählen.
    for (const ort of [[30, -16], [30, -30], [14, -39], [46, -9], [14, -9], [46, -39]] as Ort[]) {
      expect(spiel.eingabe({ art: 'aufsetzen', ort }), `${ort}`).toEqual([]);
      expect(spiel.gezogen).toMatchObject({ was: 'vorrat', rezept: NIGIRI, stuecke: 1, ziel: null });
      expect(spiel.eingabe({ art: 'ziehen', ort: [0, 0] })).toEqual([]);
      expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    }
    expect(geladen(spiel)).toEqual(stand);
  });

  test.each(mitNigiriAufDerAblage)('in der Lage %s hebt sich neben dem Brettchen nichts', (_, vorbereitet) => {
    const spiel = vorbereitet();

    for (const ort of [[13.99, -24], [46.01, -24], [30, -39.01], [30, -8.99]] as Ort[]) {
      expect(spiel.eingabe({ art: 'aufsetzen', ort }), `${ort}`).toEqual([]);
      expect(spiel.gezogen).toBeNull();
      spiel.eingabe({ art: 'absetzen' });
    }
  });

  test('wer erst hineinrutscht, greift nichts', () => {
    const spiel = allesBelegt();

    expect(fahre(spiel, [[-40, 40], [30, -16]])).toEqual([]);
    expect(spiel.gezogen).toBeNull();
  });

  test('auf der leeren Ablage geschieht nichts', () => {
    const frisch = erzeugeSpiel(inhalte, null, 1);
    const fertig = bereit(inhalte);

    for (const spiel of [frisch, fertig]) {
      const stand = geladen(spiel);
      expect(tippe(spiel, [30, -16])).toEqual([]);
      expect(spiel.gezogen).toBeNull();
      expect(geladen(spiel)).toEqual(stand);
    }
  });

  test('während eines Durchgangs ist die Ablage nicht anzufassen', () => {
    const davor = { ...beiHandgriff(inhalte, 'andruecken').stand, ablage: [NIGIRI_STUECK] };
    const spiel = erzeugeSpiel(inhalte, { ...davor, ablauf: { art: 'uebergang', seit: 0 } }, 1);
    const lagen: string[] = [];
    const fasst = () => {
      expect(tippe(spiel, [30, -16]), lage(spiel.stand)).toEqual([]);
      expect(spiel.gezogen).toBeNull();
      lagen.push(lage(spiel.stand));
    };

    fasst();
    spiel.vergehen(uebergang);
    fasst();

    expect(lagen).toEqual(['uebergang', 'handgriff']);
  });
});

describe('unterbrechen und gesperrte Zeiten', () => {
  test('abbrechen bringt das Fertige vor den Chef zurück, auch über der Ablage', () => {
    const spiel = bereit(inhalte);
    const stand = geladen(spiel);
    fahre(spiel, [AM_FERTIGEN, UEBER_DER_ABLAGE]);

    expect(spiel.eingabe({ art: 'abbrechen' })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    expect(spiel.finger).toBeNull();
    expect(spiel.eingabe({ art: 'ziehen', ort: UEBER_DER_ABLAGE })).toEqual([]);
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });

  test('im freien Platz gibt es nichts Fertiges zu nehmen', () => {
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
    fahre(spiel, [schuessel(inhalte, 1), [0, 0]]);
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
    fahre(spiel, [AM_FERTIGEN, [0, -14]]);

    expect(spiel.eingabe({ art: 'aufsetzen', ort: [-40, 30] })).toEqual([]);
    expect(spiel.gezogen).toBeNull();
    spiel.eingabe({ art: 'ziehen', ort: UEBER_DER_ABLAGE });
    expect(spiel.eingabe({ art: 'absetzen' })).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
  });
});

// Beim Nigiri ist es ein Stück. Die Zahl steht aber im Rezept, die Plätze stehen in den Daten.
describe('mehr Stücke vor dem Chef, als Platz haben', () => {
  const daten = structuredClone(inhalte);
  daten.rezepte.find((r) => r.id === NIGIRI)!.ergibt.stuecke = 3;
  daten.balancing.ablage.plaetze[0]!.stuecke = [[23, -16], [37, -16]];

  test('so viele wie passen kommen hinüber, der Rest bleibt vor dem Chef', () => {
    const spiel = bereit(daten);
    spiel.eingabe({ art: 'aufsetzen', ort: AM_FERTIGEN });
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

  test('passen alle, liegen alle dort, und der Platz ist frei', () => {
    const viele = structuredClone(daten);
    viele.balancing.ablage.plaetze[0]!.stuecke = [[23, -16], [30, -16], [37, -16], [44, -16]];
    const spiel = bereit(viele);
    spiel.eingabe({ art: 'aufsetzen', ort: AM_FERTIGEN });
    expect(spiel.gezogen).toMatchObject({ ziel: { art: 'ablage', stuecke: 3 } });
    spiel.eingabe({ art: 'absetzen' });

    expect(aufDieAblage(spiel)).toEqual([{ art: 'abgelegt', rezept: NIGIRI, stuecke: 3 }]);
    expect(spiel.stand.ablage).toEqual([NIGIRI_STUECK, NIGIRI_STUECK, NIGIRI_STUECK]);
    expect(spiel.stand.vorDemChef).toBeNull();
    expect(spiel.stand.ablauf).toBeNull();
  });
});
