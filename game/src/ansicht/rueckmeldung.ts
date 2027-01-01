/**
 * Was ein Handgriff und ein Schnitt sofort zeigen (Design 2.2): sauber ein Glanzstreifen, ordentlich fünf Funken,
 * eigenwillig ein Wackeln. Dazu das Leuchten der passenden Schüsseln (2.9) und des Tellers beim Prachtstück (2.6) und
 * das Wippen dessen, was gerade nicht geht. Alles kommt zu dem dazu, was `aufstellung` und `bewegung` hingestellt
 * haben, und ist danach wieder weg.
 */
import {
  AdditiveBlending,
  Box3,
  BoxGeometry,
  BufferGeometry,
  Color,
  Group,
  type Material,
  Mesh,
  MeshBasicMaterial,
  type MeshStandardMaterial,
  type Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
} from 'three';
import { palette } from '../engine/index.ts';
import { type Ereignis, type Inhalte, type Note, passendePlaetze, type Spielstand } from '../schema/index.ts';
import { offen, type Stueck } from './aufstellung.ts';
import { platzName, TUER, zutatVon } from './lager.ts';
import { kippe } from './werkstueck.ts';
import { TOLERANZ } from './werte.ts';

/** Die Funken, fünf laut Design 2.2: Würfel, die vom Rand des Werkstücks `weg` nach außen und `hoehe` hinauf fliegen. */
const FUNKEN = { anzahl: 5, kante: 2, hell: 1.6, weg: 8, hoehe: 6 };
/** Der Glanzstreifen: halbe Breite als Anteil des Werkstücks, Neigung seiner Achse und Helligkeit. */
const GLANZ = { breite: 0.18, achse: [1, 0.45] as const, hell: 0.7 };
/** So stark leuchtet der Teller beim Prachtstück, in der Farbe der Laternen. */
const TELLERLEUCHTEN = 0.28;

const farbe = (name: string) => new Color(palette.farben[name]!.farbe);

/** Leuchtet der Teller? Von der letzten Blüte des Prachtstücks an, bis die Blüten verblassen. */
export function leuchtet({ vorDemChef, ablauf }: Readonly<Spielstand>, { balancing }: Inhalte): boolean {
  if (ablauf?.art !== 'blueten' || !vorDemChef) return false;
  const beste = balancing.qualitaetsstufen.at(-1)!;
  return vorDemChef.stufe === beste.id && ablauf.seit >= vorDemChef.blueten * balancing.ablauf.bluetenAbstand - TOLERANZ;
}

/** Welche Schüsseln leuchten: die passenden, solange der Spieler eine Zutat einräumt oder beim Handgriff nimmt. */
export function leuchtendePlaetze(stand: Readonly<Spielstand>, inhalte: Inhalte): number[] {
  // Während etwas von selbst läuft, nennt `passendePlaetze` nichts.
  if (!stand.durchgang && !(stand.geholt && zutatVon(inhalte, stand.geholt.zutat))) return [];
  return passendePlaetze(stand, inhalte);
}

/** Das Teil, an dem ein Handgriff zu sehen ist: das Geknetete, das Abgelegte, das Angetippte. */
function bearbeitet(stand: Readonly<Spielstand>, inhalte: Inhalte, id: string): string | null {
  const rezept = stand.durchgang
    ? offen(stand, inhalte)?.rezept
    : inhalte.rezepte.find((eintrag) => eintrag.id === stand.vorDemChef?.rezept);
  const handgriff = rezept?.handgriffe.find((eintrag) => eintrag.id === id);
  if (!rezept || !handgriff) return null;
  if (handgriff.geste === 'kreisen') return handgriff.wird;
  const name = handgriff.geste === 'ablegen' ? handgriff.gegenstand : handgriff.aufbau[0]!.modell;
  return rezept.werkstuecke[name]?.at(-1)!.modell ?? name;
}

const GLANZSTREIFEN = {
  vertexShader: `
    varying vec3 vWelt;
    void main() {
      vWelt = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform vec3 farbe;
    uniform vec2 achse;
    uniform float mitte;
    uniform float halb;
    varying vec3 vWelt;
    void main() {
      float anteil = 1.0 - smoothstep(0.0, halb, abs(dot(vWelt.xz, achse) - mitte));
      if (anteil <= 0.0) discard;
      gl_FragColor = vec4(farbe * anteil, 1.0);
    }`,
};

/**
 * `material` ist das Material der Werkstücke. Alle Netze und Materialien entstehen hier, nicht erst beim Handgriff,
 * `teile` sagt, aus wie vielen Teilen ein Werkstück höchstens besteht.
 */
export function erzeugeRueckmeldung(szene: Scene, inhalte: Inhalte, material: MeshStandardMaterial, teile: number) {
  const { bewegung: zeiten } = inhalte.balancing;
  const lager = new Group();
  lager.name = 'rueckmeldung';
  szene.add(lager);

  const leuchtend = material.clone();
  leuchtend.emissive = farbe('laterne');
  leuchtend.emissiveIntensity = TELLERLEUCHTEN;

  const glanz = new ShaderMaterial({
    ...GLANZSTREIFEN,
    uniforms: {
      farbe: { value: farbe('porzellan-rand').multiplyScalar(GLANZ.hell) },
      achse: { value: new Vector2(...GLANZ.achse).normalize() },
      mitte: { value: 0 },
      halb: { value: 1 },
    },
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
    // Er liegt genau auf der Oberfläche des Werkstücks.
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -4,
  });
  const streifen = Array.from({ length: teile }, () => {
    const netz = new Mesh(new BufferGeometry(), glanz as Material);
    netz.name = 'glanzstreifen';
    netz.matrixAutoUpdate = false;
    return netz;
  });

  const wuerfel = new BoxGeometry(FUNKEN.kante, FUNKEN.kante, FUNKEN.kante);
  const funkenfarbe = new MeshBasicMaterial({ color: farbe('porzellan-rand').multiplyScalar(FUNKEN.hell) });
  const funken = Array.from({ length: FUNKEN.anzahl }, () => {
    const netz = new Mesh(wuerfel, funkenfarbe);
    netz.name = 'funke';
    return netz;
  });

  let handgriff: { teil: string; note: Note; seit: number } | null = null;
  /** Je Name eines Stücks, seit wann es wippt. */
  const wippt = new Map<string, number>();

  /** Was ein Ereignis wippen lässt. Das Fertige auf dem Teller steht zuletzt. */
  function wippend(ereignis: Ereignis, stuecke: readonly Stueck[]): string | undefined {
    if (ereignis.art === 'platzWippt') return platzName(ereignis.platz);
    if (ereignis.art === 'tuerWippt') return TUER;
    return ereignis.art === 'fertigesWippt' ? stuecke.at(-1)?.name : undefined;
  }
  const dauer = (note: Note) => (note === 'eigenwillig' ? zeiten.wackeln : zeiten.glanzstreifen);

  function glaenze(netze: readonly Mesh[], anteil: number): void {
    const achse = glanz.uniforms['achse']!.value as Vector2;
    const kasten = new Box3();
    for (const netz of netze) kasten.expandByObject(netz);
    const ecken = [kasten.min.x, kasten.max.x].flatMap((x) => [kasten.min.z, kasten.max.z].map((z) => x * achse.x + z * achse.y));
    const [von, bis] = [Math.min(...ecken), Math.max(...ecken)];
    const halb = (bis - von) * GLANZ.breite;
    glanz.uniforms['halb']!.value = halb;
    // Er beginnt neben dem Werkstück und läuft bis auf die andere Seite.
    glanz.uniforms['mitte']!.value = von - halb + (bis - von + 2 * halb) * anteil;
    netze.forEach((netz, i) => {
      const ueber = streifen[i];
      if (!ueber) return;
      netz.updateWorldMatrix(true, false);
      ueber.geometry = netz.geometry;
      ueber.matrix.copy(netz.matrixWorld);
      ueber.matrixWorldNeedsUpdate = true;
      lager.add(ueber);
    });
  }

  function spruehe(netze: readonly Mesh[], anteil: number): void {
    const kasten = new Box3();
    for (const netz of netze) kasten.expandByObject(netz);
    const mitte = kasten.getCenter(new Vector3());
    const groesse = kasten.getSize(new Vector3());
    const raus = 1 - (1 - anteil) ** 2;
    funken.forEach((funke, i) => {
      // Gleichmäßig rundum, der erste nach hinten.
      const winkel = (2 * Math.PI * i) / funken.length - Math.PI / 2;
      funke.position.set(
        mitte.x + Math.cos(winkel) * (groesse.x / 2 + FUNKEN.weg * raus),
        kasten.max.y + FUNKEN.hoehe * raus,
        mitte.z + Math.sin(winkel) * (groesse.z / 2 + FUNKEN.weg * raus),
      );
      funke.scale.setScalar(1 - anteil * anteil);
      lager.add(funke);
    });
  }

  return (
    stand: Readonly<Spielstand>,
    ereignisse: readonly Ereignis[],
    sekunden: number,
    stuecke: readonly Stueck[],
    gruppen: readonly Group[],
  ): void => {
    if (handgriff) handgriff.seit += sekunden;
    for (const [name, seit] of wippt) wippt.set(name, seit + sekunden);
    for (const ereignis of ereignisse) {
      if (ereignis.art === 'handgriffFertig') {
        const teil = bearbeitet(stand, inhalte, ereignis.handgriff);
        handgriff = teil === null ? null : { teil, note: ereignis.note, seit: 0 };
      } else if (ereignis.art === 'geschnitten') {
        handgriff = { teil: `scheibe-${ereignis.nummer}`, note: ereignis.note, seit: 0 };
      }
      const name = wippend(ereignis, stuecke);
      if (name !== undefined) wippt.set(name, 0);
    }
    if (handgriff && handgriff.seit >= dauer(handgriff.note) - TOLERANZ) handgriff = null;

    const passend = leuchtendePlaetze(stand, inhalte).map(platzName);

    // Nur Teller und Schüsseln wechseln das Material, und nur solange sie leuchten.
    const teller = inhalte.balancing.teller.modell;
    const hell = leuchtet(stand, inhalte);
    stuecke.forEach(({ name }, i) => {
      const netze = gruppen[i]!.children as Mesh[];
      // Von der Schüssel leuchtet nur sie selbst, ihr Inhalt behält seine Farbe.
      netze.forEach((netz, teil) => {
        const an = name === teller ? hell : teil === 0 && passend.includes(name);
        netz.material = an ? leuchtend : material;
      });
    });
    for (const [name, seit] of wippt) {
      if (seit >= zeiten.federn - TOLERANZ) {
        wippt.delete(name);
        continue;
      }
      const nummer = stuecke.findIndex((stueck) => stueck.name === name);
      if (nummer >= 0) kippe(gruppen[nummer]!.children as Mesh[], seit / zeiten.federn);
    }

    lager.clear();
    if (!handgriff) return;
    const { teil, note, seit } = handgriff;
    const nummer = stuecke.findIndex((stueck) => stueck.teile.some(({ id }) => id === teil));
    if (nummer < 0) return;
    // Beim Schnitt zeigt sich die Note nur an der Scheibe, sonst am ganzen Werkstück.
    const alle = gruppen[nummer]!.children as Mesh[];
    const netze = teil.startsWith('scheibe-') ? [alle[stuecke[nummer]!.teile.findIndex(({ id }) => id === teil)]!] : alle;
    const anteil = seit / dauer(note);
    if (note === 'eigenwillig') kippe(netze, anteil);
    else if (note === 'sauber') glaenze(netze, anteil);
    else spruehe(netze, anteil);
  };
}
