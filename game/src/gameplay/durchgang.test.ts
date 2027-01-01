import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Eingabe, type Ereignis, lage, type Lage, type Ort, type Spiel, Spielstand } from '../schema/index.ts';
import { erzeugeSpiel, neuerSpielstand } from './index.ts';
import { begonnen, beiHandgriff, bogen, fahre, geladen, legeAb, NIGIRI, tippe } from './spielen.probe.ts';

const inhalte = leseInhalte();
const { uebergang, bluetenAbstand, bluetenStehen, tellerGleitet, tellerHinaus } = inhalte.balancing.ablauf;
const neu = () => erzeugeSpiel(inhalte, null, 7);
const beginnen: Eingabe = { art: 'durchgangBeginnen', rezept: NIGIRI };

/** Ein fertiges Nigiri, direkt nach dem Loslassen. */
function angerichtet(daten = inhalte): Spiel {
  const spiel = beiHandgriff(daten, 'anrichten');
  legeAb(daten, spiel, [0, -26], [0, 16]);
  return spiel;
}

describe('ein ganzer Durchgang, Ereignis für Ereignis', () => {
  test('nach jedem Schritt besteht der Stand das Schema', () => {
    const spiel = neu();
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
    gib(beginnen);
    warte(uebergang);
    ziehe(bogen(0, 730));
    warte(uebergang);
    ziehe([[0, -30], [0, -10], [1, 0]]);
    warte(uebergang);
    ziehe([[-10, 1]]);
    ziehe([[-10, 1]]);
    ziehe([[10, -1]]);
    warte(uebergang);
    ziehe([[0, -26], [0, 6]]);
    warte(3 * bluetenAbstand + bluetenStehen);
    warte(tellerGleitet);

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
      ['uebergang', ['teilschritt', 'handgriffFertig']],
      ['handgriff', []],
      ['blueten', ['handgriffFertig', 'durchgangFertig']],
      ['zumRuheplatz', []],
      ['bereit', []],
    ]);
    expect(spiel.stand).toMatchObject({
      durchgang: null,
      ablauf: null,
      ablage: [],
      kenntAblage: false,
      bekannteRezepte: [NIGIRI],
      zufall: 7,
      vorDemChef: { rezept: NIGIRI, stuecke: 1, qualitaet: 100, stufe: 'prachtstueck', blueten: 3 },
    });
    expect(spiel.stand.vorDemChef?.handgriffe.map((h) => h.note)).toEqual(['sauber', 'sauber', 'sauber', 'sauber']);
  });

  test('durchgangFertig nennt Rezept, Qualität, Stufe und Blüten', () => {
    const spiel = beiHandgriff(inhalte, 'anrichten');

    // Dreimal Sauber, einmal Eigenwillig: 350 / 4 = 87,5, gerundet 88.
    expect(legeAb(inhalte, spiel, [0, -26], [0, 31])[1]).toEqual({
      art: 'durchgangFertig',
      rezept: NIGIRI,
      qualitaet: 88,
      stufe: 'schoener-teller',
      blueten: 2,
    });
    expect(spiel.stand.vorDemChef).toMatchObject({ qualitaet: 88, stufe: 'schoener-teller', blueten: 2 });
  });

  test('ein Durchgang ergibt so viele Stücke, wie das Rezept sagt', () => {
    expect(angerichtet().stand.vorDemChef?.stuecke).toBe(1);

    const drei = structuredClone(inhalte);
    drei.rezepte.find((r) => r.id === NIGIRI)!.ergibt.stuecke = 3;
    expect(angerichtet(drei).stand.vorDemChef?.stuecke).toBe(3);
  });

  test('das Rezept wird nur einmal als bekannt vermerkt, der Zufall bleibt unberührt', () => {
    const vorher = { ...neuerSpielstand(inhalte, 1), bekannteRezepte: [NIGIRI] };
    const spiel = erzeugeSpiel(inhalte, vorher, 99);
    spiel.eingabe(beginnen);
    spiel.vergehen(uebergang);
    fahre(spiel, bogen(0, 725));
    spiel.vergehen(uebergang);
    legeAb(inhalte, spiel, [0, -30], [0, 10]);
    spiel.vergehen(uebergang);
    tippe(spiel, [-10, 0]);
    tippe(spiel, [10, 0]);
    spiel.vergehen(uebergang);
    legeAb(inhalte, spiel, [0, -26], [0, 16]);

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

  test('der Durchgang beginnt mit dem Übergang', () => {
    const spiel = neu();

    expect(spiel.eingabe(beginnen)).toEqual([{ art: 'durchgangBegonnen', rezept: NIGIRI }]);
    expect(spiel.stand.durchgang).toEqual({ rezept: NIGIRI, handgriffe: [], zwischenstand: null, seit: 0 });
    expect(spiel.stand.ablauf).toEqual({ art: 'uebergang', seit: 0 });
  });

  test('von selbst beginnt nie einer', () => {
    const spiel = neu();
    spiel.vergehen(1000);
    tippe(spiel, [0, 0]);

    expect(spiel.stand).toEqual(neuerSpielstand(inhalte, 7));
  });

  test.each([
    ['unbekanntes Rezept', 'thunfisch-nigiri'],
    ['Rezept ohne Knopf', 'gurken-maki'],
  ])('%s: ohne Wirkung und ohne Ereignis', (_, rezept) => {
    const spiel = neu();

    expect(spiel.eingabe({ art: 'durchgangBeginnen', rezept })).toEqual([]);
    expect(spiel.stand).toEqual(neuerSpielstand(inhalte, 7));
  });

  test('ein Knopf für ein Rezept, das es nicht gibt, beginnt nichts', () => {
    const daten = structuredClone(inhalte);
    daten.balancing.vorDemChef.knoepfe.push({ rezept: 'thunfisch-nigiri', ort: [0, 0] });
    const spiel = erzeugeSpiel(daten, null, 7);

    expect(spiel.eingabe({ art: 'durchgangBeginnen', rezept: 'thunfisch-nigiri' })).toEqual([]);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('in jeder anderen Lage als "frei" bleibt der Knopf ohne Wirkung', () => {
    const lagen: Lage[] = [];
    const pruefe = (spiel: Spiel) => {
      const stand = geladen(spiel);
      expect(spiel.eingabe(beginnen), lage(stand)).toEqual([]);
      expect(geladen(spiel)).toEqual(stand);
      lagen.push(lage(stand));
    };

    const uebergangs = neu();
    uebergangs.eingabe(beginnen);
    pruefe(uebergangs);
    pruefe(begonnen(inhalte));
    const fertig = angerichtet();
    pruefe(fertig);
    fertig.vergehen(3 * bluetenAbstand + bluetenStehen);
    pruefe(fertig);
    fertig.vergehen(tellerGleitet);
    pruefe(fertig);
    pruefe(erzeugeSpiel(inhalte, { ...neuerSpielstand(inhalte, 1), ablauf: { art: 'tellerHinaus', seit: 0 } }, 1));

    expect(lagen).toEqual(['uebergang', 'handgriff', 'blueten', 'zumRuheplatz', 'bereit', 'tellerHinaus']);
  });
});

describe('Übergang', () => {
  test('er dauert 0,4 Sekunden', () => {
    const spiel = neu();
    spiel.eingabe(beginnen);
    spiel.vergehen(0.399);
    expect(lage(spiel.stand)).toBe('uebergang');
    spiel.vergehen(0.001);
    expect(lage(spiel.stand)).toBe('handgriff');
  });

  test('Eingaben darin werden ignoriert, auch was danach von demselben Finger kommt', () => {
    const spiel = neu();
    spiel.eingabe(beginnen);
    const stand = geladen(spiel);

    expect(fahre(spiel, bogen(0, 730))).toEqual([]);
    expect(geladen(spiel)).toEqual(stand);
    expect(spiel.finger).not.toBeNull();

    // Der Finger liegt noch auf, wenn der Handgriff beginnt: Er muss neu aufsetzen.
    spiel.vergehen(uebergang);
    for (const ort of bogen(0, 730)) expect(spiel.eingabe({ art: 'ziehen', ort })).toEqual([]);
    expect(spiel.stand.durchgang?.zwischenstand).toBeNull();
  });

  test.each(['fisch-auflegen', 'andruecken', 'anrichten'])('vor %s bewirkt ein Finger nichts', (handgriff) => {
    // Denselben Stand noch einmal in den Übergang versetzen.
    const stand: Spielstand = { ...beiHandgriff(inhalte, handgriff).stand, ablauf: { art: 'uebergang', seit: 0 } };
    const gesperrt = erzeugeSpiel(inhalte, Spielstand.parse(stand), 1);

    for (const ort of [[0, -30], [0, -26], [-10, 0], [10, 0]] as Ort[]) {
      expect(gesperrt.eingabe({ art: 'aufsetzen', ort })).toEqual([]);
      expect(gesperrt.gezogen).toBeNull();
      gesperrt.eingabe({ art: 'absetzen' });
    }
    expect(gesperrt.stand).toEqual(stand);
  });
});

describe('Zeit', () => {
  test('Rundungsfehler halten keinen Abschnitt offen: acht Schritte zu 0,05 sind 0,4 Sekunden', () => {
    const spiel = neu();
    spiel.eingabe(beginnen);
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
    const spiel = neu();
    spiel.eingabe(beginnen);
    spiel.vergehen(1.4);

    expect(spiel.stand.durchgang?.seit).toBeCloseTo(1);
    expect(spiel.stand.ablauf).toBeNull();
  });

  test('Blüten, dann Ruheplatz, dann bereit, mit den Dauern aus den Daten', () => {
    const spiel = angerichtet();
    expect(spiel.stand.ablauf).toEqual({ art: 'blueten', seit: 0 });

    spiel.vergehen(3 * bluetenAbstand + bluetenStehen - 0.01);
    expect(lage(spiel.stand)).toBe('blueten');
    spiel.vergehen(0.01);
    expect(spiel.stand.ablauf?.art).toBe('zumRuheplatz');
    expect(spiel.stand.ablauf?.seit).toBeCloseTo(0);
    spiel.vergehen(tellerGleitet - 0.01);
    expect(lage(spiel.stand)).toBe('zumRuheplatz');
    spiel.vergehen(0.01);
    expect(lage(spiel.stand)).toBe('bereit');
    spiel.vergehen(1000);
    expect(lage(spiel.stand)).toBe('bereit');
  });

  test('mit weniger Blüten ist der Teller früher unterwegs', () => {
    const spiel = beiHandgriff(inhalte, 'anrichten');
    legeAb(inhalte, spiel, [0, -26], [0, 31]);
    spiel.vergehen(2 * bluetenAbstand + bluetenStehen);

    expect(lage(spiel.stand)).toBe('zumRuheplatz');
  });

  test('ein leerer Teller ist nach seiner Dauer draußen', () => {
    const spiel = erzeugeSpiel(inhalte, { ...neuerSpielstand(inhalte, 1), ablauf: { art: 'tellerHinaus', seit: 0 } }, 1);
    spiel.vergehen(tellerHinaus - 0.01);
    expect(lage(spiel.stand)).toBe('tellerHinaus');
    spiel.vergehen(0.01);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test.each([
    ['nach dem Beginnen', () => { const s = neu(); s.eingabe(beginnen); return s; }],
    ['nach dem Anrichten', () => angerichtet()],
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
    const spiel = angerichtet();
    spiel.vergehen(1e9);

    expect(lage(spiel.stand)).toBe('bereit');
    expect(geladen(spiel).ablauf).toBeNull();
  });
});

describe('Unterbrechen', () => {
  test('abbrechen ändert in keiner Lage den Stand und meldet nichts', () => {
    const lagen: Lage[] = [];
    const brichAb = (spiel: Spiel) => {
      const stand = geladen(spiel);
      // Mit aufliegendem Finger, dort wo beim Anrichten etwas zu greifen ist.
      spiel.eingabe({ art: 'aufsetzen', ort: [0, -26] });
      expect(spiel.eingabe({ art: 'abbrechen' }), lage(stand)).toEqual([]);
      expect(spiel.eingabe({ art: 'abbrechen' }), lage(stand)).toEqual([]);
      expect(geladen(spiel)).toEqual(stand);
      expect(spiel.finger).toBeNull();
      expect(spiel.gezogen).toBeNull();
      lagen.push(lage(stand));
    };

    brichAb(neu());
    const uebergangs = neu();
    uebergangs.eingabe(beginnen);
    brichAb(uebergangs);
    brichAb(beiHandgriff(inhalte, 'anrichten'));
    const fertig = angerichtet();
    brichAb(fertig);
    fertig.vergehen(3 * bluetenAbstand + bluetenStehen);
    brichAb(fertig);
    fertig.vergehen(tellerGleitet);
    brichAb(fertig);
    brichAb(erzeugeSpiel(inhalte, { ...neuerSpielstand(inhalte, 1), ablauf: { art: 'tellerHinaus', seit: 0 } }, 1));

    expect(lagen).toEqual(['frei', 'uebergang', 'handgriff', 'blueten', 'zumRuheplatz', 'bereit', 'tellerHinaus']);
  });
});
