import { BufferGeometry, Color, Float32BufferAttribute, Group, type Material, MathUtils, Mesh } from 'three';
import type { Modell, Palette, Szene } from '../schema/index.ts';

/** Liefert zu einem Farbnamen der Palette das Material. Nur `erzeugeMaterialien` braucht den Typ noch, er entfällt mit B-065. */
export type Materialquelle = (farbname: string) => Material;

type Rechteck = { farbname: string; u: number; v: number; breite: number; hoehe: number };

/**
 * Zerlegt ein Raster aus Farbnamen in möglichst große einfarbige Rechtecke. `null` heißt: hier ist keine Fläche.
 * `raster` liegt zeilenweise vor, `breite` Felder je Zeile, und wird dabei geleert.
 */
function verschmelze(raster: (string | null)[], breite: number): Rechteck[] {
  const rechtecke: Rechteck[] = [];
  raster.forEach((_, start) => {
    const farbname = raster[start];
    if (!farbname) return;
    const u = start % breite;
    let b = 1;
    while (u + b < breite && raster[start + b] === farbname) b++;
    let h = 1;
    const zeilePasst = (zeile: number): boolean => {
      for (let i = 0; i < b; i++) if (raster[start + zeile * breite + i] !== farbname) return false;
      return true;
    };
    while (zeilePasst(h)) h++;
    for (let zeile = 0; zeile < h; zeile++) raster.fill(null, start + zeile * breite, start + zeile * breite + b);
    rechtecke.push({ farbname, u, v: (start - u) / breite, breite: b, hoehe: h });
  });
  return rechtecke;
}

/**
 * Baut ein Modell als ein einziges Netz. Verdeckte Innenflächen entfallen, benachbarte Flächen gleicher Farbe
 * und Richtung sind zu Rechtecken verschmolzen. Der Ursprung liegt in der Mitte der Unterseite.
 * Farbe und Oberfläche stehen je Eckpunkt in `color` und `eigen` (Rauheit, Metall, Leuchten, Wölbung),
 * `material` muss sie von dort lesen.
 */
export function baueModell(modell: Modell, palette: Palette, material: Material): Mesh {
  const { schichten, voxel } = modell;
  const masse = [schichten[0]![0]!.length, schichten.length, schichten[0]!.length] as const;
  const farbeBei = ([x, y, z]: number[]): string | null => modell.farben[schichten[y!]?.[z!]?.[x!] ?? '.'] ?? null;

  const oberflaechen = new Map<string, { farbe: number[]; eigen: number[] }>();
  const oberflaeche = (farbname: string) => {
    let werte = oberflaechen.get(farbname);
    if (!werte) {
      const eintrag = palette.farben[farbname];
      if (!eintrag) throw new Error(`Farbe "${farbname}" fehlt in assets/palette.json`);
      const { farbe, rauheit, metall, leuchten, woelbung } = eintrag;
      werte = { farbe: new Color(farbe).toArray(), eigen: [rauheit, metall, leuchten, woelbung] };
      oberflaechen.set(farbname, werte);
    }
    return werte;
  };

  const orte: number[] = [];
  const normalen: number[] = [];
  const farben: number[] = [];
  const eigen: number[] = [];
  const index: number[] = [];
  for (const achse of [0, 1, 2] as const) {
    // In dieser Reihenfolge zeigt u × v entlang der Achse, die Ecken laufen also von vorn gesehen gegen den Uhrzeiger.
    const u = ((achse + 1) % 3) as 0 | 1 | 2;
    const v = ((achse + 2) % 3) as 0 | 1 | 2;
    for (const richtung of [1, -1]) {
      const normale = [0, 0, 0];
      normale[achse] = richtung;
      for (let ebene = 0; ebene < masse[achse]; ebene++) {
        const raster: (string | null)[] = [];
        const feld = [0, 0, 0];
        for (feld[v] = 0; feld[v]! < masse[v]; feld[v]!++) {
          for (feld[u] = 0; feld[u]! < masse[u]; feld[u]!++) {
            feld[achse] = ebene + richtung;
            const verdeckt = farbeBei(feld) !== null;
            feld[achse] = ebene;
            raster.push(verdeckt ? null : farbeBei(feld));
          }
        }
        for (const rechteck of verschmelze(raster, masse[u])) {
          const { farbe, eigen: werte } = oberflaeche(rechteck.farbname);
          const start = orte.length / 3;
          for (const [du, dv] of [[0, 0], [1, 0], [1, 1], [0, 1]] as const) {
            const ecke = [0, 0, 0];
            ecke[achse] = richtung > 0 ? ebene + 1 : ebene;
            ecke[u] = rechteck.u + du * rechteck.breite;
            ecke[v] = rechteck.v + dv * rechteck.hoehe;
            orte.push((ecke[0]! - masse[0] / 2) * voxel, ecke[1]! * voxel, (ecke[2]! - masse[2] / 2) * voxel);
            normalen.push(...normale);
            farben.push(...farbe);
            eigen.push(...werte);
          }
          const [zweite, vierte] = richtung > 0 ? [1, 3] : [3, 1];
          index.push(start, start + zweite!, start + 2, start, start + 2, start + vierte!);
        }
      }
    }
  }

  const geometrie = new BufferGeometry();
  geometrie.setAttribute('position', new Float32BufferAttribute(orte, 3));
  geometrie.setAttribute('normal', new Float32BufferAttribute(normalen, 3));
  geometrie.setAttribute('color', new Float32BufferAttribute(farben, 3));
  geometrie.setAttribute('eigen', new Float32BufferAttribute(eigen, 4));
  geometrie.setIndex(index);
  const netz = new Mesh(geometrie, material);
  netz.name = modell.id;
  netz.castShadow = true;
  netz.receiveShadow = true;
  return netz;
}

/** Stellt alle Modelle einer Szene auf, je Eintrag ein Netz. Kamera, Licht und Spiegelflächen übernimmt das Modul grafik. */
export function baueSzene(szene: Szene, holeModell: (id: string) => Modell, palette: Palette, material: Material): Group {
  const alles = new Group();
  alles.name = szene.id;
  for (const eintrag of szene.modelle) {
    const teil = baueModell(holeModell(eintrag.modell), palette, material);
    teil.position.set(...eintrag.ort);
    teil.rotation.y = MathUtils.degToRad(eintrag.drehung);
    teil.scale.setScalar(eintrag.groesse);
    alles.add(teil);
  }
  return alles;
}
