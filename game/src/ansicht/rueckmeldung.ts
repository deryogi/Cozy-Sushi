/**
 * Was ein Handgriff und ein Schnitt sofort zeigen (Design 2.2): sauber ein Glanzstreifen, ordentlich fünf Funken,
 * eigenwillig ein Wackeln. Dazu das Leuchten des Sushis beim Prachtstück (2.6) und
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
import { type Ereignis, type Gezogen, type Inhalte, type Note, type Spielstand } from '../schema/index.ts';
import { AM_FINGER, FERTIGES, offen, type Stueck } from './aufstellung.ts';
import { platzName, TUER } from './lager.ts';
import { streifen, stueckId } from './maki.ts';
import { kippe } from './werkstueck.ts';
import { TOLERANZ } from './werte.ts';

/** Die Funken, fünf laut Design 2.2: Würfel, die vom Rand des Werkstücks `weg` nach außen und `hoehe` hinauf fliegen. */
const FUNKEN = { anzahl: 5, kante: 2, hell: 1.6, weg: 8, hoehe: 6 };
/** Der Glanzstreifen: halbe Breite als Anteil des Werkstücks, Neigung seiner Achse und Helligkeit. */
const GLANZ = { breite: 0.18, achse: [1, 0.45] as const, hell: 0.7 };
/** So stark leuchtet das Sushi beim Prachtstück, in der Farbe der Laternen. */
const LEUCHTEN = 0.28;

const farbe = (name: string) => new Color(palette.farben[name]!.farbe);

/** Das Teil, an dem ein Handgriff zu sehen ist: das Geknetete, das Abgelegte, das Angetippte. */
function bearbeitet(stand: Readonly<Spielstand>, inhalte: Inhalte, id: string): string | null {
  const rezept = stand.durchgang
    ? offen(stand, inhalte)?.rezept
    : inhalte.rezepte.find((eintrag) => eintrag.id === stand.vorDemChef?.rezept);
  const handgriff = rezept?.handgriffe.find((eintrag) => eintrag.id === id);
  if (!rezept || !handgriff) return null;
  if (handgriff.geste === 'kreisen' || handgriff.geste === 'ausstreichen') return handgriff.wird;
  // Rolle, Teile und fertige Stücke erkennt man am ersten Stück, die Streifen am ersten Streifen.
  if (handgriff.geste === 'rollen') return stueckId(rezept, 0);
  if (handgriff.geste === 'linie') return streifen(rezept, handgriff)?.[0]!.modell ?? stueckId(rezept, 0);
  if (handgriff.geste === 'ablegen') {
    const erstes = rezept.werkstuecke[handgriff.gegenstand]?.[0];
    if (erstes?.neben) return erstes.modell;
  }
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
  const prachtstueck = inhalte.balancing.qualitaetsstufen.at(-1)!.id;
  const lager = new Group();
  lager.name = 'rueckmeldung';
  szene.add(lager);

  const leuchtend = material.clone();
  leuchtend.emissive = farbe('laterne');
  leuchtend.emissiveIntensity = LEUCHTEN;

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
  /** Seit dem Fertigen eines Prachtstücks in Bildzeit. `ab` ist der Moment der letzten Blüte. */
  let leuchtet: { seit: number; ab: number } | null = null;

  /** Was ein Ereignis wippen lässt. */
  function wippend(ereignis: Ereignis): string | undefined {
    if (ereignis.art === 'platzWippt') return platzName(ereignis.platz);
    if (ereignis.art === 'tuerWippt') return TUER;
    return ereignis.art === 'fertigesWippt' ? FERTIGES : undefined;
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
    gezogen: Gezogen | null,
    stuecke: readonly Stueck[],
    gruppen: readonly Group[],
  ): void => {
    if (handgriff) handgriff.seit += sekunden;
    if (leuchtet) leuchtet.seit += sekunden;
    for (const [name, seit] of wippt) wippt.set(name, seit + sekunden);
    for (const ereignis of ereignisse) {
      if (ereignis.art === 'handgriffFertig') {
        const teil = bearbeitet(stand, inhalte, ereignis.handgriff);
        handgriff = teil === null ? null : { teil, note: ereignis.note, seit: 0 };
      } else if (ereignis.art === 'geschnitten') {
        handgriff = { teil: `scheibe-${ereignis.nummer}`, note: ereignis.note, seit: 0 };
      } else if (ereignis.art === 'durchgangFertig') {
        const ab = (ereignis.blueten - 1) * zeiten.bluetenAbstand;
        leuchtet = ereignis.stufe === prachtstueck ? { seit: 0, ab } : null;
      }
      const name = wippend(ereignis);
      if (name !== undefined) wippt.set(name, 0);
    }
    if (handgriff && handgriff.seit >= dauer(handgriff.note) - TOLERANZ) handgriff = null;

    if (leuchtet && leuchtet.seit >= leuchtet.ab + zeiten.bluetenStehen - TOLERANZ) leuchtet = null;
    const hell = leuchtet !== null && leuchtet.seit >= leuchtet.ab - TOLERANZ;
    // Nur das Sushi selbst leuchtet, auch am Finger. Die Netze wandern zwischen den Werkstücken, darum jedes Bild alle.
    stuecke.forEach(({ name }, i) => {
      const sushi = name === FERTIGES || (name === AM_FINGER && gezogen?.was === 'fertiges');
      for (const netz of gruppen[i]!.children as Mesh[]) netz.material = hell && sushi ? leuchtend : material;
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
    // Einzelne Stücke wackeln jedes für sich, ein Werkstück als Ganzes.
    if (note === 'eigenwillig' && stuecke[nummer]!.flach) for (const netz of netze) kippe([netz], anteil);
    else if (note === 'eigenwillig') kippe(netze, anteil);
    else if (note === 'sauber') glaenze(netze, anteil);
    else spruehe(netze, anteil);
  };
}
