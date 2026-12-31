// Erzeugt die App-Symbole unter assets/symbol/ aus der Szene "symbol". Aufruf: node game/assets/erzeuger/baue-symbole.mjs
// Die PNG-Dateien sind das Ergebnis und werden nicht von Hand geändert.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { crc32, deflateSync, inflateSync } from 'node:zlib';

const SPIEL = join(import.meta.dirname, '..', '..');
const ZIEL = join(SPIEL, 'assets', 'symbol');
// Vielfaches beider Zielgrößen: Jeder Bildpunkt ist der Mittelwert aus 3 x 3 (512) oder 8 x 8 (192) Bildpunkten.
const VORLAGE = 1536;
const GROESSEN = [512, 192];
/** Bis zu diesem Abstand je Farbkanal gilt ein Bildpunkt als leerer Hintergrund. */
const RAUSCHEN = 2;

/** Liest ein PNG mit 8 Bit je Kanal (RGB oder RGBA, ohne Zeilensprung), wie es der Bild-Befehl schreibt. */
function liesPng(pfad) {
  const datei = readFileSync(pfad);
  const teile = [];
  let breite, hoehe, kanaele;
  for (let ab = 8; ab < datei.length; ) {
    const laenge = datei.readUInt32BE(ab);
    const art = datei.toString('latin1', ab + 4, ab + 8);
    const inhalt = datei.subarray(ab + 8, ab + 8 + laenge);
    if (art === 'IHDR') {
      breite = inhalt.readUInt32BE(0);
      hoehe = inhalt.readUInt32BE(4);
      kanaele = { 2: 3, 6: 4 }[inhalt[9]];
      if (inhalt[8] !== 8 || !kanaele || inhalt[12] !== 0) throw new Error(`${pfad}: PNG-Art wird nicht unterstützt`);
    }
    if (art === 'IDAT') teile.push(inhalt);
    ab += laenge + 12;
  }
  const roh = inflateSync(Buffer.concat(teile));
  const zeile = breite * kanaele;
  const punkte = Buffer.alloc(zeile * hoehe);
  for (let y = 0; y < hoehe; y++) {
    const filter = roh[y * (zeile + 1)];
    for (let i = 0; i < zeile; i++) {
      const links = i >= kanaele ? punkte[y * zeile + i - kanaele] : 0;
      const oben = y > 0 ? punkte[(y - 1) * zeile + i] : 0;
      const schraeg = y > 0 && i >= kanaele ? punkte[(y - 1) * zeile + i - kanaele] : 0;
      const p = links + oben - schraeg;
      const [pl, po, ps] = [Math.abs(p - links), Math.abs(p - oben), Math.abs(p - schraeg)];
      const paeth = pl <= po && pl <= ps ? links : po <= ps ? oben : schraeg;
      const vorhersage = [0, links, oben, (links + oben) >> 1, paeth][filter];
      punkte[y * zeile + i] = roh[y * (zeile + 1) + 1 + i] + vorhersage;
    }
  }
  return { breite, hoehe, kanaele, punkte };
}

/** Schreibt ein quadratisches, deckendes RGB-PNG. */
function schreibePng(pfad, kante, punkte) {
  const block = (art, inhalt) => {
    const kopf = Buffer.concat([Buffer.from(art, 'latin1'), inhalt]);
    const laenge = Buffer.alloc(4);
    laenge.writeUInt32BE(inhalt.length);
    const pruefsumme = Buffer.alloc(4);
    pruefsumme.writeUInt32BE(crc32(kopf));
    return Buffer.concat([laenge, kopf, pruefsumme]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(kante, 0);
  ihdr.writeUInt32BE(kante, 4);
  ihdr.set([8, 2, 0, 0, 0], 8);
  const zeilen = Buffer.alloc((kante * 3 + 1) * kante);
  for (let y = 0; y < kante; y++) punkte.copy(zeilen, y * (kante * 3 + 1) + 1, y * kante * 3, (y + 1) * kante * 3);
  writeFileSync(
    pfad,
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      block('IHDR', ihdr),
      block('IDAT', deflateSync(zeilen, { level: 9 })),
      block('IEND', Buffer.alloc(0)),
    ]),
  );
}

/** Mittelt Quadrate aus der Vorlage zu einem RGB-Bild der gewünschten Kante. */
function verkleinere({ breite, kanaele, punkte }, kante) {
  const schritt = breite / kante;
  const klein = Buffer.alloc(kante * kante * 3);
  for (let y = 0; y < kante; y++) {
    for (let x = 0; x < kante; x++) {
      for (let k = 0; k < 3; k++) {
        let summe = 0;
        for (let v = 0; v < schritt; v++) {
          for (let u = 0; u < schritt; u++) summe += punkte[((y * schritt + v) * breite + x * schritt + u) * kanaele + k];
        }
        klein[(y * kante + x) * 3 + k] = Math.round(summe / schritt ** 2);
      }
    }
  }
  return klein;
}

/**
 * Die Tonwertkurve des Spiels dunkelt den Hintergrund ab. Das Symbol soll ihn genau in der Palettenfarbe zeigen,
 * damit auf dem Startbildschirm des Handys (Hintergrundfarbe aus dem Manifest) keine Kante entsteht.
 * Darum werden die Tiefen angehoben: Die gerenderte Hintergrundfarbe wird zur Palettenfarbe, Weiß bleibt Weiß.
 */
function hebeHintergrund(punkte, soll) {
  const ist = [punkte[0], punkte[1], punkte[2]];
  for (let i = 0; i < punkte.length; i += 3) {
    const leer = ist.every((wert, k) => Math.abs(punkte[i + k] - wert) <= RAUSCHEN);
    for (let k = 0; k < 3; k++) {
      const wert = punkte[i + k];
      punkte[i + k] = leer ? soll[k] : Math.round(wert + ((soll[k] - ist[k]) * (255 - wert)) / (255 - ist[k]));
    }
  }
}

const lies = (datei) => JSON.parse(readFileSync(join(SPIEL, 'assets', datei), 'utf8'));
const hintergrund = lies('palette.json').farben[lies('szenen/symbol.json').hintergrund].farbe;
const soll = [1, 3, 5].map((ab) => Number.parseInt(hintergrund.slice(ab, ab + 2), 16));

const ablage = mkdtempSync(join(tmpdir(), 'cozy-symbol-'));
try {
  const bild = join(ablage, 'vorlage.png');
  // Der Bild-Befehl rendert mit doppelter Pixeldichte, darum die halbe Kante.
  const kante = String(VORLAGE / 2);
  execFileSync(
    process.execPath,
    [join(SPIEL, 'tools', 'bild.ts'), '--szene', 'symbol', '--breite', kante, '--hoehe', kante, '--aus', bild],
    { cwd: SPIEL, stdio: 'inherit' },
  );
  const vorlage = liesPng(bild);
  mkdirSync(ZIEL, { recursive: true });
  for (const groesse of GROESSEN) {
    const punkte = verkleinere(vorlage, groesse);
    hebeHintergrund(punkte, soll);
    const pfad = join(ZIEL, `symbol-${groesse}.png`);
    schreibePng(pfad, groesse, punkte);
    console.log(`${pfad} (${groesse} x ${groesse}, Hintergrund ${hintergrund})`);
  }
} finally {
  rmSync(ablage, { recursive: true, force: true });
}
