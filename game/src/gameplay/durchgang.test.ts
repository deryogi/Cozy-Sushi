import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Eingabe, type Ereignis, lage, type Lage, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';
import {
  begonnen,
  beiHandgriff,
  bogen,
  fahre,
  geladen,
  LACHS_PLATZ,
  legeAb,
  mitVorrat,
  NIGIRI,
  nimmReis,
  REIS_PLATZ,
  schuessel,
  tippe,
  vorrat,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { uebergang, regalAuf, regalZu, nachruecken, faechern, eingeraeumt } = inhalte.balancing.ablauf;
const neu = () => erzeugeSpiel(inhalte, null, 7);
const LACHS = schuessel(inhalte, LACHS_PLATZ);
const FERTIG: Ort = [0, 10];
const TUER = inhalte.balancing.lager.tuer.ort;

/** Ein fertiges Nigiri, direkt nach dem letzten Tipp. */
function fertigesNigiri(daten = inhalte): Spiel {
  const spiel = beiHandgriff(daten, 'andruecken');
  tippe(spiel, [-10, 10]);
  tippe(spiel, [10, 10]);
  return spiel;
}

/** Ein Stand mit Vorrat und einer geholten Zutat, mitten in einem Ablauf. */
const imAblauf = (art: NonNullable<Spielstand['ablauf']>['art'], felder: Partial<Spielstand> = {}): Spiel =>
  erzeugeSpiel(inhalte, Spielstand.parse({ ...vorrat(inhalte), ...felder, ablauf: { art, seit: 0 } }), 1);
const geholterReis = { zutat: 'reis', schnitte: 0, angeschnitten: null };

describe('ein ganzer Durchgang, Ereignis für Ereignis', () => {
  test('nach jedem Schritt besteht der Stand das Schema', () => {
    const spiel = mitVorrat(inhalte);
    const verlauf: [Lage, string[]][] = [];
    const schritt = (ereignisse: Ereignis[]) => {
      expect(geladen(spiel)).toEqual(spiel.stand);
      const arten = ereignisse.map((e) => e.art);
      if (arten.length || verlauf.at(-1)?.[0] !== lage(spiel.stand)) verlauf.push([lage(spiel.stand), arten]);
    };
    const gib = (eingabe: Eingabe) => schritt(spiel.eingabe(eingabe));
    const warte = (sekunden: number) => {
      for (let i = 0; i < Math.round(sekunden / 0.1); i++) schritt(spiel.vergehen(0.1));
    };
    const ziehe = (punkte: Ort[]) => {
      gib({ art: 'aufsetzen', ort: punkte[0]! });
      for (const ort of punkte.slice(1)) gib({ art: 'ziehen', ort });
      gib({ art: 'absetzen' });
    };

    schritt([]);
    ziehe([schuessel(inhalte, REIS_PLATZ), [0, -10]]);
    warte(uebergang);
    ziehe(bogen(0, 730));
    warte(uebergang);
    ziehe([LACHS, [0, -10], [1, 0]]);
    warte(uebergang);
    ziehe([[-10, 11]]);
    ziehe([[-10, 11]]);
    ziehe([[10, 9]]);

    expect(verlauf).toEqual([
      ['frei', []],
      ['uebergang', ['durchgangBegonnen']],
      ['handgriff', []],
      ['uebergang', ['handgriffFertig']],
      ['handgriff', []],
      ['uebergang', ['handgriffFertig']],
      ['handgriff', []],
      ['handgriff', ['teilschritt']],
      ['handgriff', ['federt']],
      ['bereit', ['teilschritt', 'handgriffFertig', 'durchgangFertig']],
    ]);
    expect(spiel.stand).toMatchObject({
      durchgang: null,
      ablauf: null,
      ablage: [],
      kenntAblage: false,
      bekannteRezepte: [NIGIRI],
      zufall: 1,
      vorDemChef: { rezept: NIGIRI, stuecke: 1, qualitaet: 100 },
    });
    expect(spiel.stand.vorDemChef?.handgriffe.map((h) => h.note)).toEqual(['sauber', 'sauber', 'sauber']);
  });

  test('durchgangFertig nennt Rezept, Qualität, Stufe und Blüten, im Spielstand bleibt nur die Qualität', () => {
    const spiel = beiHandgriff(inhalte, 'fisch-auflegen');
    // 15 %B daneben ist Eigenwillig: (100 + 50 + 100) / 3 = 83,3.
    legeAb(inhalte, spiel, LACHS, [0, 25]);
    spiel.vergehen(uebergang);
    tippe(spiel, [-10, 10]);

    expect(tippe(spiel, [10, 10]).at(-1)).toEqual({
      art: 'durchgangFertig',
      rezept: NIGIRI,
      qualitaet: 83,
      stufe: 'schoener-teller',
      blueten: 2,
    });
    expect(Object.keys(spiel.stand.vorDemChef!).sort()).toEqual(['handgriffe', 'qualitaet', 'rezept', 'stuecke']);
    expect(spiel.stand.vorDemChef).toMatchObject({ qualitaet: 83 });
  });

  test('ein Durchgang ergibt so viele Stücke, wie das Rezept sagt', () => {
    expect(fertigesNigiri().stand.vorDemChef?.stuecke).toBe(1);

    const drei = structuredClone(inhalte);
    drei.rezepte.find((r) => r.id === NIGIRI)!.ergibt.stuecke = 3;
    expect(fertigesNigiri(drei).stand.vorDemChef?.stuecke).toBe(3);
  });

  test('das Rezept wird nur einmal als bekannt vermerkt, der Zufall bleibt unberührt', () => {
    const vorher = { ...vorrat(inhalte), bekannteRezepte: [NIGIRI] };
    const spiel = erzeugeSpiel(inhalte, vorher, 99);
    nimmReis(inhalte, spiel);
    spiel.vergehen(uebergang);
    fahre(spiel, bogen(0, 725));
    spiel.vergehen(uebergang);
    legeAb(inhalte, spiel, LACHS, [0, 10]);
    spiel.vergehen(uebergang);
    tippe(spiel, [-10, 10]);
    tippe(spiel, [10, 10]);

    expect(spiel.stand.bekannteRezepte).toEqual([NIGIRI]);
    expect(spiel.stand.zufall).toBe(1);
  });

  test('ein früher gelesener Stand ändert sich nicht nachträglich', () => {
    const spiel = begonnen(inhalte);
    fahre(spiel, bogen(0, 100));
    const gemerkt = spiel.stand;
    const kopie = structuredClone(gemerkt);
    for (const ort of bogen(100, 730).slice(1)) spiel.eingabe({ art: 'ziehen', ort });
    spiel.vergehen(uebergang);

    expect(gemerkt).toEqual(kopie);
  });
});

describe('Beginnen', () => {
  test('ohne Stand beginnt ein neues Spiel mit dem Zufallsstart', () => {
    expect(neu().stand).toEqual(neuerSpielstand(inhalte, 7));
    expect(neu().finger).toBeNull();
    expect(neu().gezogen).toBeNull();
  });

  test('der Reis vor dem Chef beginnt ein Nigiri ohne Sorte und verbraucht eine Portion', () => {
    const spiel = mitVorrat(inhalte);

    expect(nimmReis(inhalte, spiel)).toEqual([{ art: 'durchgangBegonnen', sushi: 'nigiri' }]);
    expect(spiel.stand.durchgang).toEqual({ sushi: 'nigiri', rezept: null, handgriffe: [], zwischenstand: null, seit: 0 });
    expect(spiel.stand.ablauf).toEqual({ art: 'uebergang', seit: 0 });
    expect(spiel.stand.zutatenreihe).toEqual([{ zutat: 'reis', menge: 19 }, { zutat: 'lachs', menge: 8 }, null, null]);
  });

  test('von selbst beginnt nie einer', () => {
    const spiel = mitVorrat(inhalte);
    spiel.vergehen(1000);
    tippe(spiel, [0, 0]);

    expect(spiel.stand).toEqual(vorrat(inhalte));
  });

  test('in jeder anderen Lage als "frei" beginnt aus der Schüssel nichts', () => {
    const lagen: Lage[] = [];
    const pruefe = (spiel: Spiel) => {
      const stand = geladen(spiel);
      const ereignisse = nimmReis(inhalte, spiel);
      expect(ereignisse.filter((e) => e.art === 'durchgangBegonnen'), lage(stand)).toEqual([]);
      expect(spiel.stand.zutatenreihe, lage(stand)).toEqual(stand.zutatenreihe);
      lagen.push(lage(stand));
    };

    pruefe(imAblauf('regalAuf', { regalOffen: true }));
    pruefe(erzeugeSpiel(inhalte, { ...vorrat(inhalte), regalOffen: true }, 1));
    pruefe(imAblauf('regalZu'));
    pruefe(erzeugeSpiel(inhalte, { ...vorrat(inhalte), geholt: geholterReis }, 1));
    pruefe(imAblauf('eingeraeumt', { geholt: geholterReis }));
    const uebergangs = mitVorrat(inhalte);
    nimmReis(inhalte, uebergangs);
    pruefe(uebergangs);
    pruefe(beiHandgriff(inhalte, 'andruecken'));
    pruefe(fertigesNigiri());

    expect(lagen).toEqual([
      'regalAuf',
      'regal',
      'regalZu',
      'geholt',
      'eingeraeumt',
      'uebergang',
      'handgriff',
      'bereit',
    ]);
  });
});

describe('Übergang', () => {
  test('er dauert 0,4 Sekunden', () => {
    const spiel = mitVorrat(inhalte);
    nimmReis(inhalte, spiel);
    spiel.vergehen(0.399);
    expect(lage(spiel.stand)).toBe('uebergang');
    spiel.vergehen(0.001);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('Eingaben darin werden ignoriert, auch was danach von demselben Finger kommt', () => {
    const spiel = mitVorrat(inhalte);
    nimmReis(inhalte, spiel);
    const stand = geladen(spiel);

    expect(fahre(spiel, bogen(0, 730))).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(spiel.finger).not.toBeNull();

    // Der Finger liegt noch auf, wenn der Handgriff beginnt: Er muss neu aufsetzen.
    spiel.vergehen(uebergang);
    for (const ort of bogen(0, 730)) expect(spiel.eingabe({ art: 'ziehen', ort })).toEqual([]);
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
  });

  test.each(['fisch-auflegen', 'andruecken'])('vor %s bewirkt ein Finger nichts', (handgriff) => {
    // Denselben Stand noch einmal in den Übergang versetzen.
    const stand: Spielstand = { ...beiHandgriff(inhalte, handgriff).stand, ablauf: { art: 'uebergang', seit: 0 } };
    const gesperrt = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);

    for (const ort of [LACHS, FERTIG, [-10, 10], [10, 10]] as Ort[]) {
      expect(gesperrt.eingabe({ art: 'aufsetzen', ort })).toEqual([]);
      expect(gesperrt.gezogen).toBeNull();
      gesperrt.eingabe({ art: 'absetzen' });
    }
    expect(gesperrt.stand).toEqual(stand);
  });
});

describe('Zeit', () => {
  test('Rundungsfehler halten keinen Abschnitt offen: acht Schritte zu 0,05 sind 0,4 Sekunden', () => {
    const spiel = mitVorrat(inhalte);
    nimmReis(inhalte, spiel);
    // Aufsummiert ergibt das 0,39999999999999997.
    for (let i = 0; i < 8; i++) spiel.vergehen(0.05);

    expect(lage(spiel.stand)).toBe('handgriff');
    expect(spiel.stand.durchgang?.seit).toBe(0);
  });

  test('die Dauer eines Handgriffs zählt ohne den Übergang', () => {
    const spiel = begonnen(inhalte);
    spiel.vergehen(2);
    spiel.vergehen(0.5);
    const [fertig] = fahre(spiel, bogen(0, 725));

    expect(fertig?.art === 'handgriffFertig' && fertig.dauer).toBeCloseTo(2.5);
    expect(spiel.stand.durchgang?.seit).toBe(0);
  });

  test('was vom Zeitschritt nach dem Übergang übrig ist, zählt für den Handgriff', () => {
    const spiel = mitVorrat(inhalte);
    nimmReis(inhalte, spiel);
    spiel.vergehen(1.4);

    expect(spiel.stand.durchgang?.seit).toBeCloseTo(1);
    expect(spiel.stand.ablauf).toBeNull();
  });

  test('nach dem letzten Handgriff ist es ohne vergangene Zeit bereit und lässt sich greifen', () => {
    const spiel = fertigesNigiri();
    expect(geladen(spiel).ablauf).toBeNull();
    expect(lage(spiel.stand)).toBe('bereit');

    spiel.eingabe({ art: 'aufsetzen', ort: FERTIG });
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', stuecke: 1 });
  });

  test.each([
    ['regalAuf', { regalOffen: true }, regalAuf, 'regal'],
    ['regalZu', {}, regalZu, 'frei'],
    ['regalZu', { geholt: geholterReis }, regalZu, 'geholt'],
    ['nachruecken', { geholt: { zutat: 'lachs', schnitte: 1, angeschnitten: null } }, nachruecken, 'geholt'],
    ['faechern', { geholt: { zutat: 'lachs', schnitte: 7, angeschnitten: null } }, faechern, 'geholt'],
    ['eingeraeumt', { geholt: geholterReis }, eingeraeumt, 'frei'],
  ] as const)('%s %j: nach %f Sekunden vorbei, dann %s', (art, felder, dauer, danach) => {
    const spiel = imAblauf(art, felder);
    spiel.vergehen(dauer - 0.01);
    expect(lage(spiel.stand)).toBe(art);
    spiel.vergehen(0.01);
    expect(lage(geladen(spiel))).toBe(danach);
  });

  test.each([
    ['nach dem Beginnen', () => { const s = mitVorrat(inhalte); nimmReis(inhalte, s); return s; }],
    ['nach dem letzten Handgriff', () => fertigesNigiri()],
    ['nach dem Einräumen', () => imAblauf('eingeraeumt', { geholt: geholterReis })],
  ])('%s: ein großer Schritt ergibt dasselbe wie hundert kleine', (_, vorbereitet) => {
    const gross: Spiel = vorbereitet();
    const klein: Spiel = vorbereitet();

    const inEinem = gross.vergehen(10);
    const inHundert = Array.from({ length: 100 }, () => klein.vergehen(0.1)).flat();

    expect(inEinem).toEqual(inHundert);
    expect(lage(gross.stand)).toBe(lage(klein.stand));
    expect(gross.stand.durchgang?.seit ?? 0).toBeCloseTo(klein.stand.durchgang?.seit ?? 0);
    expect({ ...gross.stand, durchgang: null }).toEqual({ ...klein.stand, durchgang: null });
  });

  test('auch ein riesiger Zeitschritt lässt keinen Ablauf überlaufen', () => {
    const spiel = fertigesNigiri();
    spiel.vergehen(1e9);

    expect(lage(spiel.stand)).toBe('bereit');
    expect(geladen(spiel).ablauf).toBeNull();
  });
});

describe('Unterbrechen', () => {
  test('abbrechen ändert in keiner Lage den Stand und meldet nichts', () => {
    const lagen: Lage[] = [];
    const brichAb = (spiel: Spiel, ort: Ort) => {
      const stand = geladen(spiel);
      // Mit aufliegendem Finger, dort wo in dieser Lage etwas zu greifen wäre.
      spiel.eingabe({ art: 'aufsetzen', ort });
      // Das Aufsetzen selbst darf schon etwas bewirkt haben, das Abbrechen danach nichts.
      const angefasst = geladen(spiel);
      expect(spiel.eingabe({ art: 'abbrechen' }), lage(stand)).toEqual([]);
      expect(spiel.eingabe({ art: 'abbrechen' }), lage(stand)).toEqual([]);
      expect(geladen(spiel)).toEqual(angefasst);
      expect(spiel.finger).toBeNull();
      expect(spiel.gezogen).toBeNull();
      lagen.push(lage(stand));
    };

    brichAb(mitVorrat(inhalte), schuessel(inhalte, REIS_PLATZ));
    brichAb(imAblauf('regalAuf', { regalOffen: true }), TUER);
    brichAb(erzeugeSpiel(inhalte, { ...vorrat(inhalte), regalOffen: true }, 1), [-40, 40]);
    brichAb(imAblauf('regalZu'), TUER);
    brichAb(erzeugeSpiel(inhalte, { ...vorrat(inhalte), geholt: geholterReis }, 1), [0, 0]);
    brichAb(imAblauf('nachruecken', { geholt: { zutat: 'lachs', schnitte: 1, angeschnitten: null } }), [23, 15]);
    brichAb(imAblauf('faechern', { geholt: { zutat: 'lachs', schnitte: 7, angeschnitten: null } }), [11, 0]);
    brichAb(imAblauf('eingeraeumt', { geholt: geholterReis }), [0, 0]);
    const uebergangs = mitVorrat(inhalte);
    nimmReis(inhalte, uebergangs);
    brichAb(uebergangs, FERTIG);
    brichAb(beiHandgriff(inhalte, 'fisch-auflegen'), LACHS);
    brichAb(beiHandgriff(inhalte, 'andruecken'), [0, 30]);
    brichAb(fertigesNigiri(), FERTIG);

    expect(lagen).toEqual([
      'frei',
      'regalAuf',
      'regal',
      'regalZu',
      'geholt',
      'nachruecken',
      'faechern',
      'eingeraeumt',
      'uebergang',
      'handgriff',
      'handgriff',
      'bereit',
    ]);
  });
});
