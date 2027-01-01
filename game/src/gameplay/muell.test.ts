import { describe, expect, test } from 'vitest';
import { leseInhalte } from '../../tools/inhalte-lesen.ts';
import { type Handgriff, lage, type Ort, type Spiel } from '../schema/index.ts';
import { erzeugeSpiel } from './index.ts';
import {
  absetzen,
  amFertigen,
  aufDieAblage,
  beiHandgriff,
  beimMaki,
  bereit,
  bogen,
  fahre,
  hole,
  inDenMuell,
  LACHS_PLATZ,
  legeAb,
  macheMaki,
  macheNigiri,
  MAKI,
  makiHandgriff,
  mitMakiVorrat,
  NIGIRI,
  NORI_PLATZ,
  REIS_PLATZ,
  schlange,
  schnitt,
  schuessel,
  tippe,
  zug,
  zutatVon,
} from './spielen.probe.ts';

const inhalte = leseInhalte();
const { muell, ablage } = inhalte.balancing;

const weg = (was: string) => ({ art: 'weggeworfen', was });
const mengen = (spiel: Spiel) =>
  Object.fromEntries(spiel.stand.zutatenreihe.flatMap((inhalt) => (inhalt ? [[inhalt.zutat, inhalt.menge]] : [])));
const handgriffe = (rezept: string) => inhalte.rezepte.find((eines) => eines.id === rezept)!.handgriffe;
/** Wo der Finger beim offenen Handgriff etwas anfasst, das vor dem Chef liegt. */
const anfassen = (handgriff: Handgriff): Ort => (handgriff.geste === 'kreisen' ? handgriff.mitte : handgriff.aufbau[0]!.ort);

describe('Angefangenes in den Müll', () => {
  test.each(handgriffe(NIGIRI).map((handgriff, nummer) => [handgriff.id, nummer] as const))(
    'Nigiri bei %s: Ein Zug, und der Platz ist frei, ohne Erstattung',
    (id, nummer) => {
      const spiel = beiHandgriff(inhalte, id);
      const vorher = mengen(spiel);
      expect(inDenMuell(inhalte, spiel, anfassen(handgriffe(NIGIRI)[nummer]!))).toContainEqual(weg('angefangenes'));
      expect(lage(spiel.stand)).toBe('frei');
      expect(spiel.stand.durchgang).toBeNull();
      expect(mengen(spiel)).toEqual(vorher);
    },
  );

  // M1 ist nie offen: Das Noriblatt beginnt den Durchgang und ist damit schon gelegt.
  test.each(handgriffe(MAKI).map((handgriff, nummer) => [handgriff.id, nummer] as const).slice(1))(
    'Maki bei %s: Ein Zug, und der Platz ist frei, ohne Erstattung',
    (_, nummer) => {
      const spiel = beimMaki(inhalte, nummer);
      const vorher = mengen(spiel);
      expect(inDenMuell(inhalte, spiel, anfassen(handgriffe(MAKI)[nummer]!))).toContainEqual(weg('angefangenes'));
      expect(lage(spiel.stand)).toBe('frei');
      expect(mengen(spiel)).toEqual(vorher);
      expect(spiel.stand.bekannteRezepte).not.toContain(MAKI);
    },
  );

  test('liegt schon Reis auf dem Blatt, sind die vollen 3 Portionen weg, vorher keine', () => {
    const spiel = beimMaki(inhalte, 1);
    fahre(spiel, [schuessel(inhalte, REIS_PLATZ), ...schlange(inhalte).slice(0, 2)]);
    absetzen(spiel);
    expect(mengen(spiel).reis).toBe(20);
    expect(inDenMuell(inhalte, spiel, anfassen(handgriffe(MAKI)[1]!))).toContainEqual(weg('angefangenes'));
    expect(mengen(spiel).reis).toBe(17);
  });

  test('über dem Müll hängt alles am Finger, und wieder draußen springt es zurück', () => {
    const spiel = beiHandgriff(inhalte, 'reis-formen');
    fahre(spiel, [[0, 0], muell.ort]);
    expect(spiel.gezogen).toMatchObject({ was: 'angefangenes', ziel: { art: 'muell' } });
    spiel.eingabe({ art: 'ziehen', ort: [0, 0] });
    expect(spiel.gezogen).toBeNull();
    expect(absetzen(spiel)).toEqual([]);
    expect(spiel.stand.durchgang).not.toBeNull();
  });

  test('wer im Fangbereich aufsetzt, muss ihn erst verlassen', () => {
    const spiel = beimMaki(inhalte, 4);
    const { start } = makiHandgriff(inhalte, 'ablegen', 'lachs-einlegen');
    // Die Streifen bleiben knapp neben dem Müll liegen, der Finger kann sie von dort aus schon im Fangbereich greifen.
    legeAb(inhalte, spiel, start as Ort, [4, -36]);
    const amMuell: Ort = [-3, -44];
    expect(zug(spiel, amMuell, muell.ort)).toEqual([]);
    expect(spiel.stand.durchgang).not.toBeNull();
    const liegt = spiel.stand.durchgang!.zwischenstand as { ort: Ort };
    fahre(spiel, [[liegt.ort[0] - 7, Math.max(liegt.ort[1] - 4, -44)], [0, 0], muell.ort]);
    expect(absetzen(spiel)).toEqual([weg('angefangenes')]);
  });
});

describe('wird der Handgriff im selben Zug fertig, fällt nichts hinein', () => {
  test('beim letzten Tipp', () => {
    const spiel = beiHandgriff(inhalte, 'andruecken');
    tippe(spiel, [-10, 10]);
    fahre(spiel, [[10, 10], muell.ort]);
    expect(spiel.gezogen).toBeNull();
    expect(absetzen(spiel)).toEqual([]);
    expect(spiel.stand.vorDemChef).not.toBeNull();
  });

  test('beim Kreisen und beim Rollen', () => {
    const kreisen = beiHandgriff(inhalte, 'reis-formen');
    fahre(kreisen, [...bogen(0, 725), muell.ort]);
    expect(absetzen(kreisen)).toEqual([]);
    expect(kreisen.stand.durchgang?.handgriffe).toHaveLength(1);
    const rollen = beimMaki(inhalte, 5);
    fahre(rollen, [[0, -30], [0, -30 + makiHandgriff(inhalte, 'rollen').weg], muell.ort]);
    expect(absetzen(rollen)).toEqual([]);
    expect(rollen.stand.durchgang?.handgriffe).toHaveLength(6);
  });

  test('beim letzten Schnitt durch die geholte Zutat', () => {
    const spiel = mitMakiVorrat(inhalte);
    hole(inhalte, spiel, 'lachs');
    const { holen, schneiden } = zutatVon(inhalte, 'lachs');
    for (let i = 0; i < holen - 2; i++) schnitt(inhalte, spiel);
    fahre(spiel, [schneiden!.linie.messVon, schneiden!.linie.messBis, muell.ort]);
    expect(absetzen(spiel)).toEqual([]);
    expect(spiel.stand.geholt).toMatchObject({ zutat: 'lachs', schnitte: holen - 1 });
  });
});

describe('Geholtes, Fertiges, Ablage und Schüsseln in den Müll', () => {
  test.each([
    ['ganzes Filet', 'lachs', 0],
    ['halb geschnitten', 'lachs', 3],
    ['Reiszuber', 'reis', 0],
    ['Nori-Stapel', 'nori', 0],
  ])('die geholte Zutat, %s', (_, zutat, schnitte) => {
    const spiel = erzeugeSpiel(inhalte, null, 1);
    hole(inhalte, spiel, zutat);
    for (let i = 0; i < schnitte; i++) schnitt(inhalte, spiel);
    const vorher = mengen(spiel);
    expect(inDenMuell(inhalte, spiel, zutatVon(inhalte, zutat).unterlage.ort)).toContainEqual(weg('geholtes'));
    expect(spiel.stand.geholt).toBeNull();
    expect(mengen(spiel)).toEqual(vorher);
    expect(lage(spiel.stand)).toBe('frei');
  });

  test('das Fertige vor dem Chef, mit einem Zug alles', () => {
    const spiel = mitMakiVorrat(inhalte);
    macheMaki(inhalte, spiel);
    fahre(spiel, [amFertigen(inhalte, spiel), muell.ort]);
    expect(spiel.gezogen).toMatchObject({ was: 'fertiges', stuecke: 8, ziel: { art: 'muell' } });
    expect(absetzen(spiel)).toEqual([weg('fertiges')]);
    expect(spiel.stand.vorDemChef).toBeNull();
  });

  test('von der Ablage alles von seinem Platz, der andere bleibt', () => {
    const spiel = mitMakiVorrat(inhalte);
    macheMaki(inhalte, spiel);
    aufDieAblage(inhalte, spiel);
    macheNigiri(inhalte, spiel);
    aufDieAblage(inhalte, spiel);
    fahre(spiel, [ablage.plaetze.find((p) => p.sushi === 'maki')!.stuecke[0]!, muell.ort]);
    expect(spiel.gezogen).toMatchObject({ was: 'vorrat', rezept: MAKI, stuecke: 8, ziel: { art: 'muell' } });
    expect(absetzen(spiel)).toEqual([weg('vorrat')]);
    expect(spiel.stand.ablage.map((stueck) => stueck.rezept)).toEqual([NIGIRI]);
  });

  test.each([
    ['Reis', REIS_PLATZ],
    ['Lachs', LACHS_PLATZ],
    ['Nori', NORI_PLATZ],
  ])('der Inhalt der Schüssel mit %s, auch während Fertiges vor dem Chef liegt', (_, platz) => {
    const mitFertigem = { ...mitMakiVorrat(inhalte).stand, vorDemChef: bereit(inhalte).stand.vorDemChef };
    for (const spiel of [mitMakiVorrat(inhalte), erzeugeSpiel(inhalte, mitFertigem, 1)]) {
      expect(inDenMuell(inhalte, spiel, schuessel(inhalte, platz))).toEqual([weg('zutat')]);
      expect(spiel.stand.zutatenreihe[platz]).toBeNull();
    }
  });

  test('mitten im Handgriff bleibt die Schüssel voll', () => {
    const spiel = beiHandgriff(inhalte, 'fisch-auflegen');
    const vorher = spiel.stand;
    expect(inDenMuell(inhalte, spiel, schuessel(inhalte, LACHS_PLATZ))).toEqual([]);
    expect(spiel.stand).toEqual(vorher);
  });
});
