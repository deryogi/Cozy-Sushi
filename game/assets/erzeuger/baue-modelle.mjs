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

// Reis und Lachs sehen in jedem Modell gleich aus: dieselbe Körnung, dieselben Fettstreifen.
const reiskorn = (x, y, z) => (zufall(x, y, z, 2) < 0.2 ? 'reis-schatten' : 'reis');
// Schräge, leicht gebogene Bänder.
const lachsfarbe = (x, z) => {
  const s = rest(x + 0.75 * z + 0.04 * z * z + 2, 7.5);
  return s < 1.1 ? 'lachs-fett' : s < 2.2 ? 'lachs-hell' : 'lachs';
};
// Umriss der Scheibe in der Aufsicht, 34 x 16, mit schrägen Enden.
const imFisch = (x, z) => {
  const schraeg = x - 0.3 * z;
  return Math.abs(z) < 8 && Math.abs(schraeg) < 15 && !(Math.abs(schraeg) > 13 && Math.abs(z) > 6);
};
const fischdicke = (x, z) => (Math.abs(x) < 11 && Math.abs(z) < 5 ? 4 : 3);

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
  baue('lachs-nigiri', 1, 36, 14, 18, (x, y, z) => {
    const unten = fischUnten(x, z);
    if (imFisch(x, z) && y >= unten && y < unten + fischdicke(x, z)) return lachsfarbe(x, z);
    // Der Reis endet überall unter der Scheibe, auch dort, wo er seitlich hervorschaut.
    if (y >= unten || !reis(x, y, z)) return null;
    return reiskorn(x, y, z);
  });
}

// ---------------------------------------------------------------------------
// Die Teile des Nigiri beim Machen (voxel 1): vier Stufen Reis und die Scheibe
// ---------------------------------------------------------------------------

/** Abgerundetes Rechteck in der Aufsicht mit den halben Maßen a und b. */
const oval = (x, z, a, b) => Math.abs(x / a) ** 3 + Math.abs(z / b) ** 2.6 <= 1;

// Die Scheibe, bevor sie auf dem Reis liegt und darauf. Unten ganz eben, damit nichts zwischen ihr und dem
// Ballen klafft; dass Fisch an den Enden herabhängt, zeigt hier die nach außen dünnere Oberseite.
// Umriss, Dicke und Fettstreifen wie im fertigen Nigiri.
const lachsscheibe = (x, y, z) => {
  const dick = Math.abs(x - 0.3 * z) > 13 ? 2 : fischdicke(x, z);
  return imFisch(x, z) && y < dick ? lachsfarbe(x, z) : null;
};
baue('lachsscheibe', 1, 34, 4, 16, lachsscheibe);

// Die zwei Streifen fürs Maki: die Scheibe längs geteilt, Würfel für Würfel, damit beim Schnitt nichts springt.
// Wegen des schrägen Umrisses bleiben am Rand Spalten leer. Das Raster bleibt 34 breit, so teilen beide mit der
// Scheibe die Mitte der Breite; in der Tiefe liegt ihre Mitte 4 vor oder hinter der Mitte der Scheibe.
baue('lachsstreifen-vorn', 1, 34, 4, 8, (x, y, z) => lachsscheibe(x, y, z + 4));
baue('lachsstreifen-hinten', 1, 34, 4, 8, (x, y, z) => lachsscheibe(x, y, z - 4));

// Stufe 1: loses Häufchen, 34 x 30. Klumpig, mit Lücken, ringsum einzelne Körner.
{
  // Mitten [x, z] der losen Körner, je 2 x 2 Würfel und eine Lage hoch. Keine Ecke liegt weiter als 17 von der
  // Mitte: Das Häufchen dreht sich beim Kreisen mit und darf nicht in die wartende Scheibe ragen. Nur die beiden
  // Körner, die die Breite 34 aufspannen, sitzen auf der Querachse und kommen auf 17,03; näher geht es nicht.
  const koerner = [
    [-16, 0], [16, 0], [-13, 8], [14, 6], [-11, -10], [15, -4], [8, 13], [-8, 12], [-3, 14], [-5, -14], [6, -14],
  ];
  const luecken = [[-6, -3], [5, 4], [4, -7], [-3, 6]];
  baue('reishaeufchen', 1, 34, 10, 30, (x, y, z) => {
    const imKorn = koerner.some(([kx, kz]) => Math.abs(x - kx) < 1 && Math.abs(z - kz) < 1);
    if (y === 0 && imKorn) return reiskorn(x, y, z);
    const winkel = Math.atan2(z, x);
    const r = Math.hypot(x / 14, z / 12.4) * (1 + 0.1 * Math.sin(3 * winkel + 1) + 0.07 * Math.sin(5 * winkel + 2));
    if (r >= 1) return null;
    // Klumpen von zwei mal zwei: So liest sich die Oberfläche als Körner und nicht als Rauschen.
    const klumpen = zufall(Math.floor((x + 40) / 2), 0, Math.floor((z + 40 + (rest(Math.floor(x / 2), 2))) / 2), 7);
    let hoch = Math.round(10.6 * (1 - r ** 2.2) ** 0.55 + (klumpen - 0.6) * 3.2);
    if (luecken.some(([lx, lz]) => abstand(x, z, lx, lz) < 2.3)) hoch -= 6;
    return y < Math.max(1, Math.min(10, hoch)) ? reiskorn(x, y, z) : null;
  });
}

// Von locker zu fest wird die Oberfläche ruhiger: Häufchen mit Lücken, dann Buckel und welliger Rand,
// dann wenige Dellen, am Ende glatt. Körnung und Höhe bleiben, so liest es sich als derselbe Reis.

// Stufe 2: halb geformt, 34 x 26. Zusammenhängend, der Rand noch wellig, oben Buckel.
baue('reis-halb-geformt', 1, 34, 10, 26, (x, y, z) => {
  const winkel = Math.atan2(z / 13, x / 17);
  // Acht flache Wellen ringsum; an den Achsen reicht der Rand bis zum vollen Maß.
  const welle = (0.13 * (1 - Math.cos(8 * winkel))) / 2;
  const r = (Math.abs(x / 17.2) ** 2.4 + Math.abs(z / 13.2) ** 2.4) ** (1 / 2.4) / (1 - welle);
  if (r >= (y === 0 ? 0.9 : 1)) return null;
  const buckel = zufall(Math.floor((x + 40) / 3), 0, Math.floor((z + 40) / 3), 11);
  // Nach außen gewölbt, darauf Klumpen, die um ein oder zwei Würfel tiefer liegen.
  const hoch = Math.round(11 * (1 - (r / 1.08) ** 2.5) ** 0.45) - (buckel < 0.22 ? 2 : buckel < 0.5 ? 1 : 0);
  return y < Math.max(2, Math.min(10, hoch)) ? reiskorn(x, y, z) : null;
});

// Stufe 3: fast fertig, 32 x 20. Geschlossene Form mit runden Schultern, nur noch kleine Dellen oben und am Rand.
{
  const dellen = [[-7, -2], [3, 3], [8, -3], [-1, -5]];
  const kerben = [[-9, 10.5], [8, 10.5], [6, -10.5]];
  const einzug = [2, 1, 0, 0, 0, 0, 0, 1, 2, 4];
  baue('reis-fast-fertig', 1, 32, 10, 20, (x, y, z) => {
    if (!oval(x, z, 16 - einzug[y], 10 - 0.8 * einzug[y])) return null;
    if (y >= 2 && kerben.some(([kx, kz]) => abstand(x, z, kx, kz) < 2.6)) return null;
    // Eine Delle ist 1 tief, gemessen an der Oberfläche an dieser Stelle.
    const oben = y === 9 || !oval(x, z, 16 - einzug[y + 1], 10 - 0.8 * einzug[y + 1]);
    if (oben && y >= 7 && dellen.some(([dx, dz]) => abstand(x, z, dx, dz) < 2.1)) return null;
    return reiskorn(x, y, z);
  });
}

// Der fertige Ballen, 32 x 16 x 10, in drei Fassungen. Oben bei allen eine ebene Fläche für die Scheibe,
// unten schmaler wie im fertigen Nigiri, damit er gut steht.
{
  /** So viel ist jede Lage gegenüber der Mitte eingezogen, längs und quer. */
  const einzug = [[2, 1], [1, 0.6], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0.5, 0.2], [1.4, 0.7], [2, 1]];
  const rumpf = (x, y, z, a, b) => oval(x, z, a - einzug[y][0], b - einzug[y][1]);

  // Sauber: gleichmäßig gerundet, spiegelgleich, keine Delle.
  baue('reisballen-sauber', 1, 32, 10, 16, (x, y, z) => (rumpf(x, y, z, 16, 8) ? reiskorn(x, y, z) : null));

  // Ordentlich: der Rumpf ringsum 1 schmaler, dafür stehen vier einzelne Körner bis zum vollen Maß vor.
  // Sie sitzen hoch, wo der Umriss sich gegen den dunklen Lack abhebt, und enden bündig mit der Oberseite.
  // [x von, x bis, z von, z bis, unterste Lage]. Jedes Korn ist zwei Würfel lang und zwei hoch.
  const koerner = [
    [-9, -7, -8, -6, 7],
    [14, 16, -2, 0, 7],
    [-16, -14, 1, 3, 6],
    [6, 8, 6, 8, 5],
  ];
  baue('reisballen-ordentlich', 1, 32, 10, 16, (x, y, z) => {
    if (rumpf(x, y, z, 15, 7)) return reiskorn(x, y, z);
    const imKorn = koerner.some(([x0, x1, z0, z1, h]) => x > x0 && x < x1 && z > z0 && z < z1 && (y === h || y === h + 1));
    return imKorn ? 'reis' : null;
  });

  // Eigenwillig: schief, aber geschlossen. Zwei rundliche Beulen von rund 2, vorn links und rechts hinten.
  const beule = (x, y, z, mx, mz, rx, rz) =>
    ((x - mx) / rx) ** 2 + ((z - mz) / rz) ** 2 + ((y + 0.5 - 4.5) / 5.2) ** 2 <= 1;
  baue('reisballen-eigenwillig', 1, 32, 10, 16, (x, y, z) => {
    const inBeule = beule(x, y, z, -9, 3.6, 7, 4.6) || beule(x, y, z, 11, -3.4, 5.4, 4.8);
    // Der Rumpf ist in der Aufsicht geschert: vorn nach links, hinten nach rechts.
    return rumpf(x + z / 8, y, z, 15, 6.4) || inBeule ? reiskorn(x, y, z) : null;
  });
}

// ---------------------------------------------------------------------------
// Ablage (voxel 1): das Brettchen rechts, 32 x 30 x 3, mit zwei Mulden, 1 tief
// ---------------------------------------------------------------------------

// Hinten die Mulde für 1 Nigiri (16 x 10, Mitte 8 hinter der Brettmitte), vorn die für 8 Maki
// (28 x 14, Mitte 6 davor). Der Boden der Mulden ist dunkel: So sieht man sie auch leer, und das Sushi hebt sich ab.
{
  const inMulde = (x, z, mz, halbeBreite, halbeTiefe) => {
    const [dx, dz] = [Math.abs(x), Math.abs(z - mz)];
    // Die Ecken sind um einen Würfel gebrochen.
    return dx < halbeBreite && dz < halbeTiefe && !(dx > halbeBreite - 1 && dz > halbeTiefe - 1);
  };
  const mulde = (x, z) => inMulde(x, z, -8, 8, 5) || inMulde(x, z, 6, 14, 7);
  baue('ablage', 1, 32, 3, 30, (x, y, z) => {
    if (Math.hypot(Math.max(0, Math.abs(x) - 13), Math.max(0, Math.abs(z) - 12)) > 3.1) return null;
    if (mulde(x, z)) return y === 0 ? 'holz-hell' : y === 1 ? 'holz-dunkel' : null;
    return 'holz-hell';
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

// Helles Schneidebrett, 72 breit, 48 tief, 4 dick. Liegt nur bei den Schneide-Handgriffen da.
baue('schneidebrett', 1, 72, 4, 48, (x, y, z) =>
  Math.hypot(Math.max(0, Math.abs(x) - 31), Math.max(0, Math.abs(z) - 19)) <= 5.2 ? 'holz-hinoki' : null,
);

// Lachsblock, 60 breit und 30 tief (Design 2.4, N1), oben mit gebrochenen Kanten.
// Die Streifen laufen schräg durch den ganzen Block, damit auch eine Schnittfläche gemasert ist.
baue('lachsblock', 1, 60, 11, 30, (x, y, z) => {
  const fase = Math.max(0, y - 8);
  if (Math.abs(x) > 30 - fase || Math.abs(z) > 15 - fase) return null;
  if (Math.abs(x) > 28 && Math.abs(z) > 13) return null;
  const s = rest(x + 0.6 * z + 0.015 * z * z - 0.5 * y, 9);
  if (s < 1.2) return 'lachs-fett';
  return s < 2.6 ? 'lachs-hell' : 'lachs';
});

// Sushi-Messer, liegt flach, Spitze hinten (-z), Griff vorn (+z).
// Die Schneide liegt auf der Längsachse durch den Ursprung: Wird das Messer um z aufgestellt, bleibt sie auf der Linie.
// Die leere linke Hälfte des Rasters sorgt dafür.
baue('messer', 1, 16, 4, 68, (x, y, z) => {
  if (z > -18 && z < 16) {
    // Zur Spitze hin läuft die Schneide in einem Bogen zum Rücken.
    const spitze = 7.5 * Math.max(0, (-z - 8) / 10) ** 2;
    if (y > 1 || x <= spitze || x >= 8) return null;
    // Der helle Anschliff an der Schneide macht aus der grauen Fläche eine Klinge.
    return x < spitze + 2 ? 'porzellan-rand' : 'stahl';
  }
  if (z > 16 && z < 34 && x > 1 && x < 7) {
    if ((y === 0 || y === 3) && (x < 2 || x > 6)) return null;
    return z < 19 ? 'nacht' : 'holz-hinoki';
  }
  return null;
});

// ---------------------------------------------------------------------------
// Zutatenreihe und Lagertür (voxel 1), Design-Dokument 2.9 und 5
// ---------------------------------------------------------------------------

// Leere Schüssel, 18 im Durchmesser, 5 hoch. Innen liegt der Boden bei 1: Darauf stellt `ansicht` den Inhalt.
baue('schuessel', 1, 18, 5, 18, (x, y, z) => {
  const d = abstand(x, z);
  if (y === 0) return d > 6.5 ? null : d > 3.4 && d <= 4.6 ? 'porzellan-hell' : 'porzellan';
  if (y === 1) return d > 6.5 && d <= 8.1 ? 'porzellan' : null;
  if (y < 4) return d > 7.1 && d <= 9 ? 'porzellan' : null;
  return d > 7.4 && d <= 9 ? 'porzellan-rand' : null;
});

// Inhalt der Schüssel, ohne die Schüssel selbst: höchstens 14 x 14, das Raster eng um den Inhalt. Unten höchstens Radius 6,5, darüber 7, sonst
// steckte er in der Wand. Vier Stufen, die man am Umriss und an der Höhe auseinanderhält.
const inDerSchuessel = (x, y, z) => abstand(x, z) <= (y === 0 ? 6.5 : 7.1);

// Reis: kleiner Fleck, Boden bedeckt, bis zum Rand, gehäuft darüber. [Radius, Höhe in der Mitte, Breite, Tiefe]
[[3.8, 2, 8, 8], [5.4, 3, 10, 10], [6.8, 4, 12, 14], [7.4, 10, 14, 14]].forEach(([radius, hoch, breit, tief], i) => {
  baue(`schuessel-reis-${i + 1}`, 1, breit, hoch, tief, (x, y, z) => {
    if (!inDerSchuessel(x, y, z)) return null;
    const r = abstand(x, z) / radius;
    if (r >= 1) return null;
    const korn = zufall(Math.floor((x + 8) / 2), 0, Math.floor((z + 8) / 2), 13 + i);
    // Die unteren Stufen sind flach gestrichen, die volle ist ein Berg.
    const form = i === 3 ? (1 - r ** 1.6) ** 0.75 : (1 - r ** 4) ** 0.4;
    const saeule = Math.round(hoch * form - (korn < 0.35 ? 1 : 0));
    return y < Math.max(1, saeule) ? reiskorn(x, y, z) : null;
  });
});

// Lachs: kleine Scheiben, schräg gestreift, die Längskante hell. Lage für Lage quer zueinander, so liest man
// einen Stapel aus Scheiben. Eine Lage ist 2 hoch. [Mitte x, Mitte z, längs in x?]
// [Mitte x, Mitte z, längs in x?, halbe Breite, halbe Länge]
const HAEUFCHEN = [
  [[[0, 0, false, 3.5, 5.5]]],
  [[[-4.5, 0, false, 2, 5], [0, 0.5, false, 2, 5], [4.5, -0.5, false, 2, 5]]],
  [
    [[-4.5, 0, false, 2.5, 5.5], [0, 0, false, 2.5, 5.5], [4.5, 0, false, 2.5, 5.5]],
    [[-0.5, -1, true, 2.5, 4.5]],
    [[0.5, 1, false, 2.5, 4]],
  ],
  [
    [[-4.5, 0, false, 2.5, 5.5], [0, 0, false, 2.5, 5.5], [4.5, 0, false, 2.5, 5.5]],
    [[0, -4.5, true, 2.5, 5.5], [0, 0, true, 2.5, 5.5], [0, 4.5, true, 2.5, 5.5]],
    [[-2.5, 0.5, false, 2.5, 5.5], [2.5, -0.5, false, 2.5, 5.5]],
    [[0, 0, true, 2.5, 5.5]],
  ],
];
HAEUFCHEN.forEach((lagen, i) => {
  const [breit, tief] = [[6, 10], [12, 10], [14, 10], [14, 14]][i];
  baue(`schuessel-lachs-${i + 1}`, 1, breit, 2 * lagen.length, tief, (x, y, z) => {
    if (!inDerSchuessel(x, y, z)) return null;
    for (const [mx, mz, quer, halb, lang] of lagen[Math.floor(y / 2)]) {
      // Quer zur Scheibe und längs zu ihr.
      const [q, l] = quer ? [z - mz, x - mx] : [x - mx, z - mz];
      if (Math.abs(q) >= halb || Math.abs(l) >= lang || (Math.abs(l) > lang - 1 && Math.abs(q) > halb - 1)) continue;
      // Eine helle Längskante trennt die Scheiben voneinander.
      if (q < 1.2 - halb) return 'lachs-fett';
      return rest(l + 0.8 * q + mx, 4) < 1 ? 'lachs-hell' : 'lachs';
    }
    return null;
  });
});

// Lagertür: kleine Holztür mit Schild "LAGER", zusammen 22 x 24. Liegt flach wie alles auf der Theke.
// Das Schild ist 4 breiter als die Tür, schmaler ließe sich das Wort nicht lesen.
{
  const BUCHSTABEN = [
    ['#..', '#..', '#..', '#..', '###'],
    ['.#.', '#.#', '###', '#.#', '#.#'],
    ['.###', '#...', '#.##', '#..#', '.###'],
    ['###', '#..', '##.', '#..', '###'],
    ['##.', '#.#', '##.', '#.#', '#.#'],
  ];
  const wort = [0, 1, 2, 3, 4].map((zeile) => BUCHSTABEN.map((b) => b[zeile]).join('.'));
  baue('lagertuer', 1, 22, 3, 24, (x, y, z) => {
    const spalte = x + 10.5;
    const zeile = z + 11.5;
    // Schild, hinten: 7 tief, Ecken gebrochen.
    if (zeile < 7) {
      if (Math.abs(x) > 10 && (zeile === 0 || zeile === 6)) return null;
      return y === 2 && wort[zeile - 1]?.[spalte - 1] === '#' ? 'nacht' : 'stoff-creme';
    }
    // Tür darunter, 18 breit: Rahmen, darin eine Lage tiefer die Bretter mit zwei Riegeln und einem Knauf.
    const seite = Math.abs(x);
    if (seite > 9) return null;
    if (seite > 7 || zeile < 9 || zeile > 22) return 'holz-dunkel';
    if (x > 3 && x < 6 && zeile >= 15 && zeile <= 16) return 'stahl';
    if (y === 2) return null;
    if (zeile === 11 || zeile === 20) return 'holz-hinoki';
    return rest(x - 0.5, 5) === 0 ? 'holz-dunkel' : 'holz-hell';
  });
}

// ---------------------------------------------------------------------------
// Lager: Regal und was darin liegt (voxel 1)
// ---------------------------------------------------------------------------

// Das offene Regal, 70 x 76 (4 schmaler als im Design, sonst liefe der rechte Rahmen vorn aus dem Bild), mit drei Fächern, von hinten nach vorn Nori, Reis, Lachs. Die Mitten der Fächer
// liegen 25 auseinander. Innen 2 hoch (darauf stellt `ansicht` den Vorrat), Rahmen und Bretter 5.
// Die Rückwand ist dunkel, unter jedem Brett liegt ein Schatten: So liest es sich als Regal und nicht als Kasten.
baue('regal', 1, 70, 5, 76, (x, y, z) => {
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  if (ax > 34 && az > 37) return null;
  if (ax > 33) return 'holz-hell';
  if (z < -36) return 'holz-dunkel';
  // Die Bretter, jeweils an der Vorderkante eines Fachs: hinten die helle Kante, davor die Stirnseite.
  if ((az > 11 && az < 13) || z > 36) return z === -11.5 || z === 12.5 || z === 36.5 ? 'holz-hinoki' : 'holz-hell';
  if (y > 1) return null;
  const schatten = (z > -36 && z < -33) || (z > -11 && z < -8) || (z > 13 && z < 16);
  return schatten ? 'nacht' : 'holz-nacht';
});

// Reisvorrat, 60 x 18: in der Mitte ein kleiner Zuber mit Reis (so kommt er auch heraus), links und rechts ein Sack.
baue('regal-reis', 1, 60, 9, 18, (x, y, z) => {
  const d = abstand(x, z);
  if (d <= 9) {
    if (d > 7.2) return y > 4 ? null : y === 1 ? 'holz-dunkel' : 'holz-hinoki';
    return y < Math.max(2, Math.round(9 * (1 - (d / 7.6) ** 2) ** 0.5)) ? reiskorn(x, y, z) : null;
  }
  const sack = Math.abs(x) - 21.5;
  const bauch = y === 0 || y === 6 ? 1 : 0;
  if (y > 6 || Math.abs(sack / (8.5 - bauch)) ** 4 + Math.abs(z / (8.2 - bauch)) ** 4 > 1) return null;
  // Ein rotes Band mit hellem Reiszeichen quer über jeden Sack.
  if (Math.abs(sack) < 3.5) return y === 6 && Math.abs(sack) < 1 && Math.abs(z) < 3 ? 'reis' : 'lack-rot';
  return 'stoff-creme';
});

// Lachsvorrat, 60 x 18: eine Platte aus Porzellan mit zwei Stücken Lachs.
baue('regal-lachs', 1, 60, 8, 18, (x, y, z) => {
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  if (ax > 28 && az > 7) return null;
  if (y === 0) return 'porzellan';
  if (y === 1 && (ax > 28 || az > 8)) return 'porzellan-rand';
  const stueck = ax - 14;
  const fase = Math.max(0, y - 5);
  if (Math.abs(stueck) > 11 - fase || az > 7 - fase) return null;
  const s = rest(x + 0.6 * z - 0.5 * y, 6);
  return s < 1.1 ? 'lachs-fett' : s < 2 ? 'lachs-hell' : 'lachs';
});

// ---------------------------------------------------------------------------
// Was geholt vor dem Chef liegt (voxel 1)
// ---------------------------------------------------------------------------

// Holzzuber, 30 im Durchmesser, 8 hoch, Dauben und zwei dunkle Reifen. Innen liegt der Boden bei 2.
baue('holzzuber', 1, 30, 8, 30, (x, y, z) => {
  const d = abstand(x, z);
  if (y < 2) return d > (y === 0 ? 14.2 : 15) ? null : d > 13 && y === 1 ? 'holz-dunkel' : 'holz-hinoki';
  if (d > 15 || d <= 13) return null;
  if (y === 5) return 'holz-dunkel';
  if (y === 7) return 'holz-hinoki';
  return rest(Math.floor((Math.atan2(z, x) / Math.PI) * 12), 2) ? 'holz-hell' : 'holz-hinoki';
});

// Der Reis darin, 24 im Durchmesser, ein lockerer Berg, der über den Rand schaut.
baue('zuberreis', 1, 24, 10, 24, (x, y, z) => {
  const winkel = Math.atan2(z, x);
  const r = (abstand(x, z) / 12) * (1 + 0.03 * Math.sin(5 * winkel + 2));
  if (r >= 1) return null;
  const klumpen = zufall(Math.floor((x + 40) / 3), 0, Math.floor((z + 40) / 3), 21);
  const hoch = Math.round(10 * (1 - r ** 2) ** 0.55 + (klumpen - 0.5) * 2.4);
  return y < Math.max(1, Math.min(10, hoch)) ? reiskorn(x, y, z) : null;
});

// ---------------------------------------------------------------------------
// Lachs schneiden (voxel 1)
// ---------------------------------------------------------------------------

// Eine Scheibe des Blocks, 6 x 11 x 30. `ansicht` setzt 8 davon dicht an dicht. Die Streifen wiederholen sich
// alle 6 Einheiten in x: So laufen sie schräg durch den ganzen Block, ohne Sprung an den Fugen.
baue('lachsblock-scheibe', 1, 6, 11, 30, (x, y, z) => {
  if (Math.abs(z) > 15 - Math.max(0, y - 8)) return null;
  const s = rest(x + 0.6 * z + 0.015 * z * z - 0.5 * y, 6);
  return s < 1.1 ? 'lachs-fett' : s < 2 ? 'lachs-hell' : 'lachs';
});

// Eine abgeschnittene Scheibe, 14 x 18. `ansicht` legt bis zu 8 davon je 2 weiter vorn auf dieselbe Höhe.
// Darum ist die Scheibe selbst schräg, hinten hoch und alle 2 Reihen eine Stufe tiefer: So liegt jede vordere
// überall genau 1 über der hinteren, nichts flimmert, und es steht ein Fächer da. Die hellen Hinterkanten
// zählen die Scheiben. Die äußeren Spalten sind einfarbig, dort fallen die Seitenflächen zusammen.
baue('lachs-geschnitten', 1, 14, 11, 18, (x, y, z) => {
  const reihe = z + 8.5;
  const fuss = Math.floor((17 - reihe) / 2);
  if (y < fuss || y > fuss + 2) return null;
  if (Math.abs(x) > 6) return (reihe < 1 || reihe > 16) ? null : 'lachs';
  if (reihe === 0) return 'lachs-fett';
  if (reihe === 1) return 'lachs';
  return lachsfarbe(x, z);
});

// ---------------------------------------------------------------------------
// Raum und Figuren (voxel 2), große glatte Flächen (voxel 4)
// ---------------------------------------------------------------------------

// Theke: schwarzroter Lack, hinten eine schmale Holzleiste als Gästeplatz. Oberseite der Lackfläche bei Höhe 4.
baue('theke', 4, 32, 2, 36, (x, y, z) => {
  if (y === 0) return 'lack';
  return z < -17 ? 'holz-dunkel' : null;
});

// Arbeits-Theke: ein ganzes Möbel, damit es auch aus der Sicht schräg von oben stimmt.
// Von unten: Korpus mit Latten (zurückgesetzt), Lackfläche, hinten die Holzleiste. Höhe 40 bis zur Lackfläche.
baue('arbeitstheke', 4, 32, 11, 36, (x, y, z) => {
  if (y === 9) return 'lack';
  if (y === 10) return z < -17 ? 'holz-dunkel' : null;
  // Hinten ist mehr Platz für die Knie der Gäste als vorn.
  if (Math.abs(x) > 15 || z < -15 || z > 16) return null;
  if (y === 8) return 'holz-dunkel';
  const latte = Math.abs(x) > 14 || z < -14 || z > 15 ? Math.floor(x + z) : 1;
  return rest(latte, 3) === 0 ? 'holz-dunkel' : 'holz-nacht';
});

// Hocker: vier Beine mit Fußring, runde Holzplatte, rotes Lackpolster. Sitzfläche 32 über dem Boden.
baue('hocker', 2, 18, 16, 18, (x, y, z) => {
  const d = abstand(x, z);
  if (y >= 14) return d <= (y === 14 ? 8 : 7.3) ? 'lack-rot' : null;
  if (y >= 12) return d <= 9 ? 'holz-hell' : null;
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  if (ax > 4 && ax < 6 && az > 4 && az < 6) return 'holz-hell';
  const ring = y === 6 && Math.max(ax, az) > 4 && Math.max(ax, az) < 6;
  return ring ? 'holz-dunkel' : null;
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

// Derselbe Vorhang über der Tür der Theke: Die mittlere Bahn ist breiter als die Tür und endet höher,
// der Fisch rückt mit. Die Fugen liegen außerhalb der Tür. Die Stange ist eine Lage höher und verdeckt
// so die Oberkante der Wand.
baue('noren-eingang', 2, 62, 16, 2, (x, y, z) => {
  if (y >= 13) return z < 0 ? 'holz-dunkel' : null;
  if (z < 0) return null;
  const seite = Math.abs(x);
  if (seite < 15) {
    if (y < 4) return null;
    return FISCH[11 - y]?.[Math.floor(x + 7)] === '#' ? 'stoff-creme' : 'stoff-indigo';
  }
  if (seite < 16 && y < 9) return null;
  if (y === 0 && (seite < 17 || seite > 29)) return null;
  return y === 2 ? 'stoff-creme' : 'stoff-indigo';
});

// Eingang in der Rückwand, 56 breit und 80 hoch: Pfosten und Sturz, obenauf ein überstehendes Brett.
// Von hinten nach vorn drei Lagen: das Dunkel, ein kurzer, geteilter Vorhang, davor nur der Rahmen.
// Die Öffnung ist 40 breit, ein Gast rund 30. Der Vorhang endet 56 über dem Boden, so läuft auch ein
// hoppelnder Gast darunter durch.
baue('tuer', 4, 14, 20, 3, (x, y, z) => {
  const seite = Math.abs(x);
  if (y === 19) return z < -0.5 ? null : 'holz-dunkel';
  if (seite > 6) return null;
  if (y === 18 || seite > 5) return 'holz-hell';
  if (z < -0.5) return 'nacht';
  if (z > 0.5 || y < 14 || (y < 17 && seite < 1)) return null;
  return y === 15 ? 'porzellan-rand' : 'stoff-indigo';
});

// Boden hinter der Theke, damit die Gäste nicht über das Dunkel laufen. Liegt auf Höhe der Hockerbeine.
baue('boden', 8, 20, 1, 12, () => 'holz-nacht');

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

// Je Art drei Haltungen mit demselben Raster und demselben Sitz: gewöhnlich (ohne Zusatz), `-satt` (beide Pfoten
// am Bauch, Augen zufrieden zu) und `-winkt` (eine Pfote neben dem Kopf). Die Pfoten am Bauch liegen hoch, auf
// Höhe des Halstuchs: Tiefer verdeckten sie Teller und Holzleiste.
const HALTUNGEN = ['', '-satt', '-winkt'];

/** Zufrieden geschlossene Augen als Bogen, drei Würfel breit: `dx` ab der Augenmitte, `oben` die Lage des Scheitels. */
const bogen = (dx, y, oben) => (Math.abs(dx) < 0.5 && y === oben) || (Math.abs(Math.abs(dx) - 1) < 0.5 && y === oben - 1);

for (const haltung of HALTUNGEN) {
  baue(`gast-katze${haltung}`, 2, 16, 24, 12, (x, y, z) => {
    const seite = Math.abs(x);
    // Winkt mit der Pfote an der Außenseite (bei ihr links): heller Ballen mit rosa Mitte, hoch neben dem Ohr,
    // darunter der dunkle Arm.
    if (haltung === '-winkt' && x < 0) {
      if (seite > 5 && z > 2 && z < 5 && y >= 17 && y <= 21 && !(y === 21 && seite === 6.5)) {
        if (z < 4) return 'fell';
        return seite === 6.5 && y === 18 ? 'wange' : 'reis';
      }
      if (seite > 6 && z > 2 && z < 5 && y >= 9 && y <= 16) return 'fell-dunkel';
    }
    // Beide Pfoten liegen flach auf dem Bauch, die dunklen Arme kommen von den Seiten.
    if (haltung === '-satt') {
      if (z === 4.5 && seite > 1 && seite < 4 && y >= 8 && y <= 10) return 'fell';
      if (seite > 3.5 && seite < 6 && z > 2 && z < 5 && y >= 7 && y <= 8) return 'fell-dunkel';
    }
    const ohr = y >= 21 && y <= 23 && Math.abs(z) < 1.5 && Math.abs(Math.abs(x) - 4) <= (23 - y) + 0.6;
    if (ohr) return z > 0 && y < 22 && Math.abs(Math.abs(x) - 4) < 1 ? 'wange' : 'fell';
    if (rund(x, y - 16.5, z, 6.8, 5.6, 5.4)) {
      const vorn = z > 3.5;
      if (haltung === '-satt') {
        if (vorn && bogen(seite - 2.5, y, 17)) return 'nacht';
      } else if (vorn && y >= 16 && y <= 17 && Math.abs(Math.abs(x) - 2.5) < 0.6) return 'nacht';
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
  baue(`gast-frosch${haltung}`, 2, 16, 24, 12, (x, y, z) => {
    const seite = Math.abs(x);
    // Winkt mit der Hand an der Außenseite (bei ihm rechts): heller Ballen mit rosa Mitte wie bei der Katze, zwei
    // gespreizte Finger, unter dem Augenhöcker, damit sie nicht mit dem Augenweiß zusammenläuft.
    if (haltung === '-winkt' && x > 0 && seite > 5 && z > 2 && z < 5) {
      const ballen = y >= 14 && y <= 16;
      if (ballen || (y >= 17 && y <= 18 && seite !== 6.5)) {
        if (z < 4) return 'gast-gruen';
        return seite === 6.5 && y === 15 ? 'wange' : 'reis';
      }
      if (seite > 6 && y >= 8 && y <= 13) return 'gast-gruen';
    }
    if (haltung === '-satt') {
      // Helle Handflächen, oben zwei Finger: Grüne Hände verschmölzen mit dem Kinn.
      if (z === 4.5 && seite > 1 && seite < 4 && y >= 8 && y <= 10 && !(y === 10 && seite === 2.5)) return 'reis';
      if (seite > 3.5 && seite < 6 && z > 2 && z < 5 && y >= 7 && y <= 8) return 'gast-gruen';
    }
    if (rund(seite - 4, y - 20.7, z - 1.6, 3, 3, 3.3, 2.6)) {
      // Vorderste Lage des Höckers: weißer Augenring mit dunkler Pupille, satt mit geschlossenem Bogen.
      if (z > 3.5 && Math.abs(seite - 3.5) <= 1 && y >= 20 && y <= 22) {
        if (haltung === '-satt') return bogen(seite - 3.5, y, 21) ? 'nacht' : 'gast-gruen';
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
}

// ---------------------------------------------------------------------------
// Maki (voxel 1), Design-Dokument 2.5
// ---------------------------------------------------------------------------

// Querschnitt der Rolle, 11 rund: außen eine Lage Nori, darin Reis, in der Mitte die Füllung. (p, q) sind ganze
// Zahlen von -5 bis 5. Rolle, Hälfte, Viertel und Stück haben alle denselben.
const imRund = (p, q) => Math.hypot(p, q) <= 5.4;
const aussen = (p, q) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dp, dq]) => !imRund(p + dp, q + dq));

/**
 * Die Modelle einer Sorte. `kern(p, q)` färbt die Füllung im Querschnitt (oder liefert nichts, dann ist dort Reis).
 * Eine neue Sorte ist ein weiterer Aufruf, dazu die Modelle ihrer Einlage.
 */
function maki(sorte, { kern }) {
  // `l` zählt die Lage längs der Rolle und wiederholt sich alle 15: So sind vier Viertel und zwei Hälften
  // Würfel für Würfel die ganze Rolle.
  const querschnitt = (p, q, l) => {
    if (!imRund(p, q)) return null;
    if (aussen(p, q)) {
      // Ein heller Streif auf der Schulter: Ohne ihn liest sich die dunkle Walze von oben als flaches Brett,
      // und hintereinanderliegende Teile verschmelzen.
      const streif = q === 5 && (p === -1 || p === -2);
      return streif || zufall(l, p, q, 31) < 0.06 ? 'nori-glanz' : 'nori';
    }
    return kern(p, q) ?? reiskorn(l, p, q);
  };
  // Liegende Teile, längs in x.
  for (const [teil, laenge] of [['rolle', 60], ['haelfte', 30], ['viertel', 15]]) {
    baue(`${sorte}-maki-${teil}`, 1, laenge, 11, 11, (x, y, z) =>
      querschnitt(z, y - 5, rest(Math.round(x + laenge / 2 - 0.5), 15)),
    );
  }
  // Das einzelne Stück steht auf einer Schnittfläche, die andere zeigt nach oben.
  baue(`${sorte}-maki`, 1, 11, 7, 11, (x, y, z) => querschnitt(x, z, y));
}

maki('lachs', {
  // Ein Stab aus Lachs, 5 x 5 mit gebrochenen Ecken, quer darüber ein Fettstreifen.
  kern: (p, q) =>
    Math.abs(p) > 2 || Math.abs(q) > 2 || Math.abs(p) + Math.abs(q) > 3 ? null : p + q === 1 ? 'lachs-fett' : 'lachs',
});

// Noriblatt, 60 x 48, eine Lage. Kurze helle Striche längs der Rolle, sonst läse es sich als Loch.
baue('noriblatt', 1, 60, 1, 48, (x, y, z) => {
  if (Math.abs(x) > 29 && Math.abs(z) > 23) return null;
  return zufall(Math.floor((x + 30) / 3), 0, z, 33) < 0.09 ? 'nori-glanz' : 'nori';
});

// Bambusmatte, 72 x 60 x 2: Stäbe längs der Rolle, 3 tief, dazwischen eine Fuge, und zwei Fäden außerhalb
// des Noriblatts. In der Mitte liegt ein Stab, darauf stellt `ansicht` das Blatt.
baue('bambusmatte', 1, 72, 2, 60, (x, y, z) => {
  if (y === 0) return 'holz-hell';
  if (Math.abs(Math.abs(x) - 33) < 1) return 'stoff-creme';
  const k = Math.round(z + 29.5);
  if (k % 4 === 3) return null;
  // Die Stabenden sind abwechselnd um 1 kürzer.
  if (Math.abs(x) > 35 && Math.floor(k / 4) % 2) return null;
  return 'bambus';
});

// Der ausgestrichene Reis, 60 x 38 x 3. Die unterste Lage ist dicht, damit kein Nori durchscheint, die beiden
// darüber geben ihm Rand und Korn. Die Ansicht zeigt davon, was schon bestrichen ist.
baue('reisfeld', 1, 60, 3, 38, (x, y, z) => {
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  if (ax > 29 && az > 18) return null;
  if (y === 1 && (ax > 29 || az > 18)) return null;
  if (y === 2) {
    // Körnerhäufchen von 2 x 2, je Doppelspalte um 1 in der Tiefe versetzt, sonst stünden sie in Reihen.
    const i = Math.floor((x + 30) / 2);
    const klumpen = zufall(i, 0, Math.floor((z + 19 + (i % 2)) / 2), 35);
    if (ax > 28 || az > 17 || klumpen > 0.42) return null;
  }
  return reiskorn(x, y, z);
});

// Die Bambusmatte im Rollen, 72 x 14 x 14: eine Walze aus Stäben mit zwei Fäden. Die Enden sind 4 tief offen,
// darin sieht man die Lagen Matte, Nori, Reis und Lachs.
baue('mattenrolle', 1, 72, 14, 14, (x, y, z) => {
  const q = y - 6.5;
  const r = Math.hypot(z, q);
  if (r > 7.1) return null;
  if (Math.abs(x) > 32 && r <= 4.3) return null;
  if (r > 5.6) {
    if (Math.abs(Math.abs(x) - 24) < 1) return 'stoff-creme';
    // Zwölf Stäbe ringsum, abwechselnd getönt.
    return Math.floor((Math.atan2(q, z) / Math.PI) * 8 + 8) % 2 ? 'holz-hinoki' : 'bambus';
  }
  if (r > 4.3) return 'holz-hinoki';
  if (r > 3) return 'nori';
  return r > 1.6 ? 'reis' : 'lachs';
});

// ---------------------------------------------------------------------------
// Nori: Platz, Stapel, Vorrat (voxel 1), Design-Dokument 2.9 und 5
// ---------------------------------------------------------------------------

// Der quadratische Platz links unter den Schüsseln, 18 x 18 x 2. Innen liegt der Boden bei 1.
baue('nori-platz', 1, 18, 2, 18, (x, y, z) => {
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  if (ax > 8 && az > 8) return null;
  if (y === 0) return ax > 8 || az > 8 ? 'holz-hell' : 'holz-hinoki';
  return ax > 8 || az > 8 ? 'holz-hell' : null;
});

// Der Stapel, 14 x 14, je Blatt eine Lage: Die Ränder wechseln den Ton, so sieht man die Blätter.
for (let n = 1; n <= 10; n++) {
  baue(`nori-stapel-${n}`, 1, 14, n, 14, (x, y, z) => {
    // Vom obersten Blatt aus gezählt: So hat jeder Stapel oben denselben hellen Rand.
    if (Math.abs(x) > 6 || Math.abs(z) > 6) return (n - 1 - y) % 2 ? 'nori' : 'nori-glanz';
    return zufall(Math.floor((x + 7) / 3), y, z, 33) < 0.09 ? 'nori-glanz' : 'nori';
  });
}

// Norivorrat im obersten Fach, 58 x 18 x 7: drei Stapel mit Banderole auf einem Bambustablett.
baue('regal-nori', 1, 58, 7, 18, (x, y, z) => {
  if (y === 0) return Math.abs(x) > 28 && Math.abs(z) > 8 ? null : 'bambus';
  const stapel = x - Math.round(x / 19) * 19;
  if (Math.abs(x) > 27 || Math.abs(stapel) > 8 || Math.abs(z) > 8) return null;
  // Die Banderole liegt über Deckel und Vorderseite, darauf ein rotes Siegel.
  if (Math.abs(stapel) < 3 && (y === 6 || Math.abs(z) > 7)) {
    return y === 6 && Math.abs(stapel) < 2 && Math.abs(z) < 2 ? 'lack-rot' : 'stoff-creme';
  }
  return y % 2 ? 'nori' : 'nori-glanz';
});

// ---------------------------------------------------------------------------
// Bedienen (voxel 1), Design-Dokument 2.7 und 5
// ---------------------------------------------------------------------------

// Teller des Gasts, quadratisch aus Keramik, 22 x 22, Ecken gebrochen. Oben bei 2 ist er bis zum Rand eben: Darauf
// liegen Stücke und Zahlschale. Nur der helle Rand steht 1 höher. Der Fuß ist eingerückt, sein Schatten hebt ihn an.
const ecke = (ax, az, halb) => ax > halb - 1 && az > halb - 1;

function gaesteteller(id, reste) {
  baue(id, 1, 22, 3, 22, (x, y, z) => {
    const [ax, az] = [Math.abs(x), Math.abs(z)];
    const rand = Math.max(ax, az);
    if (y === 0) return rand > 10 ? null : 'porzellan';
    if (ecke(ax, az, 11)) return null;
    // Auch die Ecke innen ist gefüllt, so läuft der Rand rund.
    if (y === 1) return rand === 8.5 && Math.min(ax, az) < 8 ? 'porzellan-hell' : 'porzellan';
    if (rand > 10 || ecke(ax, az, 10)) return 'porzellan-rand';
    return reste[`${x + 10.5},${z + 10.5}`] ?? null;
  });
}
gaesteteller('gaesteteller', {});
// Benutzt: derselbe Teller mit ein paar liegengebliebenen Reiskörnern und zwei Krümeln Lachs. Spalte und Zeile ab
// der hinteren linken Ecke.
gaesteteller(
  'gaesteteller-benutzt',
  Object.fromEntries(
    [
      ['reis', ['4,5', '5,5', '8,11', '8,12', '13,7', '14,8', '16,14', '6,16', '12,15', '11,15']],
      ['reis-schatten', ['5,6', '9,12', '17,14', '15,4']],
      ['lachs', ['11,9', '12,9', '7,15']],
    ].flatMap(([farbe, orte]) => orte.map((ort) => [ort, farbe])),
  ),
);

// Tellerstapel, 16 x 16: drei Teller. Jeder hat einen eingerückten Fuß in Blau und darüber eine helle Kante, so
// zählt man sie von vorn. Obenauf der Rand wie beim Teller des Gasts.
baue('tellerstapel', 1, 16, 7, 16, (x, y, z) => {
  const [ax, az] = [Math.abs(x), Math.abs(z)];
  const rand = Math.max(ax, az);
  if (y < 6 && y % 2 === 0) return rand > 6 ? null : 'porzellan';
  if (ecke(ax, az, 8)) return null;
  const aussen = rand > 7 || ecke(ax, az, 7);
  if (y === 6) return aussen ? 'porzellan-rand' : null;
  if (aussen) return 'porzellan-rand';
  return y === 5 && rand === 5.5 && Math.min(ax, az) < 5 ? 'porzellan-hell' : 'porzellan';
});

// Mülleimer aus Holz, 16 breit, 8 tief: von schräg oben ein runder Eimer. Dauben, zwei dunkle Reifen, an den Seiten
// zwei Ösen. Zu liegt ein dunkler Deckel mit hellem Knopf darauf. Offen steht der Deckel hinten, innen ist es dunkel.
// Das offene Modell ist im Raster um 2 nach hinten und vorn größer, so bleibt der Eimer am selben Ort.
{
  const oval = (x, z, a, b) => (x / a) ** 2 + (z / b) ** 2 <= 1;
  const eimer = (x, y, z) => {
    const schmal = y < 2 ? 1 : 0;
    const [a, b] = [7.6 - schmal, 4.2 - schmal / 2];
    if (Math.abs(x) === 7.5 && Math.abs(z) < 1 && (y === 4 || y === 5)) return 'nacht';
    if (!oval(x, z, a, b)) return null;
    if (y === 1 || y === 5) return 'holz-dunkel';
    return rest(Math.floor((x + 8) / 2), 2) ? 'holz-hell' : 'holz-hinoki';
  };
  baue('muell', 1, 16, 10, 8, (x, y, z) => {
    if (y < 7) return eimer(x, y, z);
    if (y === 7) return oval(x, z, 8, 4.5) ? (oval(x, z, 6, 3) ? 'holz-hell' : 'holz-dunkel') : null;
    return Math.abs(x) < (y === 8 ? 1 : 2) && Math.abs(z) < 1 ? 'holz-hinoki' : null;
  });
  baue('muell-offen', 1, 16, 14, 12, (x, y, z) => {
    // Der Deckel, hochgeklappt: seine helle Unterseite schaut zum Spieler.
    if (z === -4.5 || z === -3.5) {
      const imDeckel = oval(x, y - 10, 7.6, 3.8);
      if (imDeckel && y >= 7) {
        if (z === -4.5) return 'holz-dunkel';
        return oval(x, y - 10, 6, 2.6) ? 'holz-hinoki' : 'holz-dunkel';
      }
    }
    if (y >= 7) return null;
    if (y >= 3 && oval(x, z, 6, 3)) return y === 3 ? 'nacht' : null;
    return eimer(x, y, z);
  });
}

// Zahlschale, 12 x 8 x 3: ein rotes Lacktablett mit ein paar Münzen, flach, damit das Gesicht darüber frei bleibt.
// Auf der großen Münze liegt das Pfotentaler-Zeichen, verkürzt auf 5 x 6. Zwischen ihr und den kleinen bleibt eine
// Spalte Rot, sonst liefe alles Gold zusammen.
{
  const ZEICHEN = ['..#..', '####.', '#.#.#', '####.', '#.#..', '..#..'];
  baue('zahlschale', 1, 12, 3, 8, (x, y, z) => {
    const [ax, az] = [Math.abs(x), Math.abs(z)];
    if (y === 0) return ax > 5 && az > 3 ? null : 'lack-rot';
    // Die große Münze: 7 x 8 mit gebrochenen Ecken, links.
    const mx = x + 1.5;
    if (Math.abs(mx) <= 3 && !(Math.abs(mx) === 3 && az === 3.5)) {
      if (y === 1) return 'muenze';
      return ZEICHEN[z + 2.5]?.[x + 3.5] === '#' ? 'nacht' : 'muenze';
    }
    // Rechts vorn ein kleiner Münzstapel.
    if (x > 3 && x < 5 && z > -1 && z < 3) return 'muenze';
    return y === 1 && (ax > 5 || az > 3) && !(ax > 5 && az > 3) ? 'lack-rot' : null;
  });
}

// Flache Bilder für Sprechblase und Geldanzeige: eine Lage, die Zeilen von oben nach unten sind das Bild.
// `grafik/bedienen.ts` und die Oberfläche zeichnen daraus, als Körper stehen sie nirgends.
function bild(id, zeilen, farben) {
  baue(id, 1, zeilen[0].length, 1, zeilen.length, (x, y, z) => {
    const zeichen = zeilen[z + zeilen.length / 2 - 0.5][x + zeilen[0].length / 2 - 0.5];
    return zeichen === '.' ? null : farben[zeichen];
  });
}

// Das Zeichen der Währung Pfotentaler: ein normales P (Stamm 2 breit, ein Bogen) und ein dünner Strich von oben nach
// unten mitten durch den Bogen, der wie beim Dollarzeichen oben und unten übersteht. Eine Farbe, die Oberfläche darf
// sie ersetzen. Der interne Name heißt weiter `bild-pfoetchen`.
bild(
  'bild-pfoetchen',
  [
    '....#....',
    '....#....',
    '########.',
    '##..#..##',
    '##..#..##',
    '##..#..##',
    '########.',
    '##..#....',
    '##..#....',
    '##..#....',
    '##..#....',
    '....#....',
    '....#....',
  ],
  { '#': 'nacht' },
);
bild('bild-herz', ['.##.##.', '#o#####', '#######', '.#####.', '..###..', '...#...'], { '#': 'wange', o: 'lachs-fett' });
// Von der Seite: breit und niedrig, der Lachs hängt über den Reis.
bild(
  'bild-lachs-nigiri',
  ['..llfll..', '.lfllflf.', 'lflllflll', 'lrrrrrrrl', '.rrrrrrr.', '..sssss..'],
  { l: 'lachs', f: 'lachs-fett', r: 'reis', s: 'reis-schatten' },
);
// Von oben: rund, dunkler Ring, heller Reis, in der Mitte der Lachs.
bild(
  'bild-lachs-maki',
  ['.nnnnn.', 'nrrrrrn', 'nrlllrn', 'nrlllrn', 'nrrrrrn', '.nnnnn.'],
  { n: 'nori', r: 'reis', l: 'lachs' },
);
