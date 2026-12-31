// Erzeugt die Voxel-Modelle unter assets/modelle/. Aufruf: node game/assets/erzeuger/baue-modelle.mjs
// Die JSON-Dateien sind das Ergebnis und werden nicht von Hand geändert.
// Maße in Welteinheiten (%B), siehe docs/stilvorgabe.md.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ZIEL = join(import.meta.dirname, '..', 'modelle');

/** Fester Zufall: gleiche Eingabe, gleiches Korn. */
const zufall = (x, y, z, salz = 0) => {
  const w = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + salz * 19.3) * 43758.5453;
  return w - Math.floor(w);
};

/**
 * Raster mit Ursprung in der Mitte der Unterseite.
 * Breite und Tiefe sind gerade, damit alle Modelle auf demselben Gitter stehen.
 * Die Rückruffunktion bekommt die Mitte jeder Zelle in Voxeln und liefert Farbname oder nichts.
 */
function baue(id, voxel, breite, hoehe, tiefe, farbeBei) {
  const schichten = [];
  const zeichen = new Map();
  const vorrat = 'abcdefghijklmnopqrstuvwxyz';
  for (let y = 0; y < hoehe; y++) {
    const schicht = [];
    for (let k = 0; k < tiefe; k++) {
      let zeile = '';
      for (let i = 0; i < breite; i++) {
        const farbe = farbeBei(i - breite / 2 + 0.5, y, k - tiefe / 2 + 0.5);
        if (!farbe) {
          zeile += '.';
          continue;
        }
        if (!zeichen.has(farbe)) zeichen.set(farbe, vorrat[zeichen.size]);
        zeile += zeichen.get(farbe);
      }
      schicht.push(zeile);
    }
    schichten.push(schicht);
  }
  const farben = Object.fromEntries([...zeichen].map(([farbe, z]) => [z, farbe]));
  const text = schichten.map((s) => `    [\n${s.map((z) => `      "${z}"`).join(',\n')}\n    ]`).join(',\n');
  writeFileSync(
    join(ZIEL, `${id}.json`),
    `{\n  "id": "${id}",\n  "voxel": ${voxel},\n  "farben": ${JSON.stringify(farben)},\n  "schichten": [\n${text}\n  ]\n}\n`,
  );
}

const abstand = (x, z, mx = 0, mz = 0) => Math.hypot(x - mx, z - mz);
const rest = (a, b) => ((a % b) + b) % b;

// ---------------------------------------------------------------------------
// Referenzmodelle (voxel 1)
// ---------------------------------------------------------------------------

// Teller, Durchmesser 44. Boden oben bei y = 2, darauf stehen die Speisen.
baue('teller', 1, 44, 3, 44, (x, y, z) => {
  const d = abstand(x, z);
  if (y === 0) return d <= 16 ? 'porzellan' : null;
  if (y === 1) {
    if (d > 22) return null;
    if (d > 16.5 && d <= 17.8) return 'porzellan-hell';
    return zufall(x, y, z) < 0.035 ? 'porzellan-hell' : 'porzellan';
  }
  if (d > 22 || d <= 19.8) return null;
  return d > 20.9 ? 'porzellan-rand' : 'porzellan';
});

// Lachs-Nigiri: Reisballen 32 x 16, darauf die Scheibe 34 x 16, die an den Enden herabhängt.
{
  const reis = (x, y, z) => {
    const hoch = (y + 0.5 - 5) / 6.4;
    const form = Math.abs(x / 16.2) ** 3 + Math.abs(z / 8.1) ** 2.6 + Math.abs(hoch) ** 2.4;
    return form <= 1 + (zufall(x, y, z, 1) - 0.5) * 0.08;
  };
  // Unterseite der Scheibe: liegt in der Mitte auf, hängt an Enden und Seiten herab.
  const fischUnten = (x, z) =>
    Math.floor(10 - 3.8 * (Math.max(0, Math.abs(x) - 8) / 9) ** 1.8 - 1.2 * (Math.max(0, Math.abs(z) - 3) / 4.5) ** 2);
  const imFisch = (x, z) => {
    const schraeg = x - 0.3 * z;
    return Math.abs(z) < 8 && Math.abs(schraeg) < 15 && !(Math.abs(schraeg) > 13 && Math.abs(z) > 6);
  };
  baue('lachs-nigiri', 1, 36, 14, 18, (x, y, z) => {
    const unten = fischUnten(x, z);
    if (imFisch(x, z)) {
      const dick = Math.abs(x) < 11 && Math.abs(z) < 5 ? 4 : 3;
      if (y >= unten && y < unten + dick) {
        // Fettstreifen: schräge, leicht gebogene Bänder.
        const s = rest(x + 0.75 * z + 0.04 * z * z + 2, 7.5);
        if (s < 1.1) return 'lachs-fett';
        if (s < 2.2) return 'lachs-hell';
        return 'lachs';
      }
    }
    // Der Reis endet überall unter der Scheibe, auch dort, wo er seitlich hervorschaut.
    if (y >= unten || !reis(x, y, z)) return null;
    return zufall(x, y, z, 2) < 0.2 ? 'reis-schatten' : 'reis';
  });
}

// Gurken-Maki: vier Stücke, zwei mal zwei, zusammen 28 x 28.
{
  const stuecke = [
    { mx: -7.5, mz: -7.5, ox: 0, oz: 0, schale: 'links' },
    { mx: 7.5, mz: -7.5, ox: 1, oz: 0, schale: 'hinten' },
    { mx: -7.5, mz: 7.5, ox: 0, oz: -1, schale: 'vorn' },
    { mx: 7.5, mz: 7.5, ox: -1, oz: 0, schale: 'rechts' },
  ];
  baue('gurken-maki', 1, 28, 10, 28, (x, y, z) => {
    for (const { mx, mz, ox, oz, schale } of stuecke) {
      const d = abstand(x, z, mx, mz);
      if (d > 6.6) continue;
      if (d > 5.3) {
        if (y > 8) return null;
        return zufall(x, y, z, 3) < 0.13 ? 'nori-glanz' : 'nori';
      }
      const gx = x - mx - ox;
      const gz = z - mz - oz;
      if (Math.abs(gx) <= 2 && Math.abs(gz) <= 2 && !(Math.abs(gx) === 2 && Math.abs(gz) === 2)) {
        const amRand = { links: gx === -2, rechts: gx === 2, hinten: gz === -2, vorn: gz === 2 }[schale];
        if (amRand) return 'gurke-schale';
        return 'gurke';
      }
      if (y > 8) return null;
      return zufall(x, y, z, 4) < 0.22 ? 'reis-schatten' : 'reis';
    }
    return null;
  });
}

// ---------------------------------------------------------------------------
// Beiwerk zum Anfassen (voxel 1)
// ---------------------------------------------------------------------------

baue('sojaschale', 1, 18, 4, 18, (x, y, z) => {
  const d = abstand(x, z);
  if (y === 0) return d <= 6.5 ? 'porzellan' : null;
  if (y === 1) return d <= 7.5 ? 'porzellan' : d <= 9 ? 'porzellan' : null;
  if (y === 2) return d <= 6.8 ? 'sojasauce' : d <= 9 ? 'porzellan' : null;
  return d > 7.4 && d <= 9 ? 'porzellan-rand' : null;
});

// Stäbchen auf einer kleinen Bank.
baue('staebchen', 1, 46, 5, 10, (x, y, z) => {
  const bank = x > -17 && x < -11 && Math.abs(z) < 5;
  if (y < 2) return bank ? 'porzellan-rand' : null;
  const dicke = x < 8 ? 2 : 1;
  const stab = [-2.5, 1.5].some((mz) => z >= mz - 0.5 && z < mz - 0.5 + dicke);
  if (!stab || y >= 2 + dicke) return null;
  return x > 16 ? 'porzellan-rand' : 'lack-rot';
});

// ---------------------------------------------------------------------------
// Raum und Figuren (voxel 2), große glatte Flächen (voxel 4)
// ---------------------------------------------------------------------------

// Theke: schwarzroter Lack, hinten eine schmale Holzleiste als Gästeplatz. Oberseite der Lackfläche bei Höhe 4.
baue('theke', 4, 32, 2, 36, (x, y, z) => {
  if (y === 0) return 'lack';
  return z < -17 ? 'holz-dunkel' : null;
});

// Lattenwand, ganz glatt, darum das gröbste Raster.
baue('rueckwand', 8, 20, 16, 1, (x, y) => (rest(Math.floor(x + 10), 3) === 0 ? 'holz-dunkel' : 'holz-nacht'));

// Vorhang mit drei Bahnen und einem Fisch, hängt an einer Stange.
const FISCH = [
  '.....###......',
  '...#######...#',
  '.##########.##',
  '##.###########',
  '.##########.##',
  '...#######...#',
  '.....##.......',
];
baue('noren', 2, 62, 15, 2, (x, y, z) => {
  if (y >= 13) return z < 0 ? 'holz-dunkel' : null;
  if (z < 0) return null;
  const bahn = Math.round(x / 21);
  const lokal = x - bahn * 21;
  if (Math.abs(lokal) > 9.6 && y < 9) return null;
  if (y === 0 && Math.abs(lokal) > 8) return null;
  if (y === 2) return 'porzellan-rand';
  if (bahn === 0 && FISCH[9 - y]?.[Math.floor(lokal + 7)] === '#') return 'porzellan-rand';
  return 'stoff-indigo';
});

// Zwei Papierlaternen als ein Modell (spart Zeichenaufrufe). Abstand der Mitten: 72.
// Die hellen Felder leuchten, die Rippen leuchten schwächer.
baue('laternen', 2, 48, 19, 12, (x, y, z) => {
  const d = abstand(Math.abs(x) - 18, z);
  if (y >= 14) return d < 1 ? 'lack-rot' : y === 14 && d <= 3.6 ? 'lack-rot' : null;
  if (y === 0) return d <= 3.6 ? 'lack-rot' : null;
  const bauch = 5.9 * Math.sqrt(1 - ((y - 7) / 9) ** 2);
  if (d > bauch) return null;
  return y % 3 === 1 ? 'laterne-rippe' : 'laterne';
});

// Gäste sind Tiere: großer Kopf, kleiner Körper, Gesicht nach vorn (+z), kein Mund.
const rund = (x, y, z, rx, ry, rz, p = 3) =>
  Math.abs(x / rx) ** p + Math.abs(y / ry) ** p + Math.abs(z / rz) ** p <= 1;

baue('gast-katze', 2, 16, 24, 12, (x, y, z) => {
  const ohr = y >= 21 && y <= 23 && Math.abs(z) < 1.5 && Math.abs(Math.abs(x) - 4) <= (23 - y) + 0.6;
  if (ohr) return z > 0 && y < 22 && Math.abs(Math.abs(x) - 4) < 1 ? 'wange' : 'fell';
  if (rund(x, y - 16.5, z, 6.8, 5.6, 5.4)) {
    const vorn = z > 3.5;
    if (vorn && y >= 16 && y <= 17 && Math.abs(Math.abs(x) - 2.5) < 0.6) return 'nacht';
    if (vorn && y === 14 && Math.abs(x) < 0.6) return 'wange';
    if (vorn && y <= 14 && Math.abs(x) < 3) return 'reis';
    if (y >= 19 && x < -1) return 'fell-dunkel';
    return 'fell';
  }
  if (y <= 11 && rund(x, y - 2, z, 7.4, 10, 4.6)) {
    if (y >= 9 && y <= 10) return 'lack-rot';
    if (z > 2 && Math.abs(x) < 3) return 'reis';
    return 'fell';
  }
  return null;
});

// Frosch: flacher, breiter Kopf, zwei Augenhöcker obenauf, heller Bauch, Halstuch.
baue('gast-frosch', 2, 16, 24, 12, (x, y, z) => {
  const seite = Math.abs(x);
  if (rund(seite - 4, y - 20.7, z - 1.6, 3, 3, 3.3, 2.6)) {
    // Vorderste Lage des Höckers: weißer Augenring mit dunkler Pupille.
    if (z > 3.5 && Math.abs(seite - 3.5) <= 1 && y >= 20 && y <= 22) {
      return Math.abs(seite - 3.5) < 0.6 && y <= 21 ? 'nacht' : 'reis';
    }
    return 'gast-gruen';
  }
  if (rund(x, y - 14.3, z, 7.4, 4.5, 5.4)) {
    if (z > 3.5 && y === 14 && Math.abs(seite - 4.5) < 1.1) return 'wange';
    return 'gast-gruen';
  }
  if (y <= 11 && rund(x, y - 2, z, 7.4, 10, 4.6)) {
    if (y >= 9 && y <= 10) return 'stoff-indigo';
    if (z > 2 && seite < 4) return 'reis';
    return 'gast-gruen';
  }
  return null;
});
