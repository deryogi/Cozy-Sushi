/**
 * Die Geste „Linie folgen" (Design-Dokument 2.3) ohne Durchgang und Note: die Messstrecke einer Linie überstreichen.
 * Im `Linienstand` zählt 0 für `messVon` und 1 für `messBis`.
 */
import type { Linie, Linienstand, Ort } from '../../schema/index.ts';
import { abstand, abstandZurStrecke } from '../geometrie.ts';
import { TOLERANZ } from '../toleranz.ts';

/** Anteil an der Messstrecke, auch unter 0 und über 1, und Abstand quer zur Linie mit Vorzeichen. */
function anDerLinie([x, y]: Ort, { messVon, messBis }: Linie): [anteil: number, quer: number] {
  const [dx, dy] = [messBis[0] - messVon[0], messBis[1] - messVon[1]];
  const [px, py] = [x - messVon[0], y - messVon[1]];
  return [(px * dx + py * dy) / (dx * dx + dy * dy), (dx * py - dy * px) / Math.hypot(dx, dy)];
}

/**
 * Darf der Schnitt hier ansetzen? Ein neuer höchstens `radius` neben der sichtbaren Linie, ein angefangener
 * höchstens `radius` neben einem erreichten Ende, hinter dem noch etwas fehlt.
 */
export function greiftLinie(finger: Ort, linie: Linie, stand: Linienstand | null, radius: number): boolean {
  if (!stand) return abstandZurStrecke(finger, linie.von, linie.bis) <= radius;
  const { messVon, messBis } = linie;
  return [stand.von, stand.bis]
    .filter((anteil) => anteil > TOLERANZ && anteil < 1 - TOLERANZ)
    .some((anteil) => {
      const ende: Ort = [messVon[0] + anteil * (messBis[0] - messVon[0]), messVon[1] + anteil * (messBis[1] - messVon[1])];
      return abstand(finger, ende) <= radius;
    });
}

/**
 * Der Stand nach dem Fingerweg von `von` nach `nach`, null solange nichts überstrichen ist. Jede Stelle zählt nur
 * beim ersten Mal. Eine Lücke zum bisher Überstrichenen wird mit dem Abstand von `von` gewertet: Wer neu ansetzt,
 * ruft darum zuerst mit `von` gleich `nach` auf.
 */
export function ueberstreiche(
  von: Ort,
  nach: Ort,
  linie: Linie,
  stand: Linienstand | null,
  hoechstabstand: number,
): Linienstand | null {
  const [t0, quer0] = anDerLinie(von, linie);
  const [t1, quer1] = anDerLinie(nach, linie);
  const aufDerStrecke = (anteil: number) => Math.max(0, Math.min(1, anteil));
  const abstandBei = (anteil: number) => {
    const u = t1 === t0 ? 0 : (anteil - t0) / (t1 - t0);
    return Math.min(Math.abs(quer0 + u * (quer1 - quer0)), hoechstabstand);
  };

  const anfang = aufDerStrecke(t0);
  let { von: a, bis: b, abstandssumme } = stand ?? { von: anfang, bis: anfang, abstandssumme: 0 };
  abstandssumme += Math.max(a - anfang, anfang - b, 0) * Math.min(Math.abs(quer0), hoechstabstand);
  a = Math.min(a, anfang);
  b = Math.max(b, anfang);

  const [unten, oben] = [aufDerStrecke(Math.min(t0, t1)), aufDerStrecke(Math.max(t0, t1))];
  if (oben > b) {
    abstandssumme += ((oben - b) * (abstandBei(b) + abstandBei(oben))) / 2;
    b = oben;
  }
  if (unten < a) {
    abstandssumme += ((a - unten) * (abstandBei(unten) + abstandBei(a))) / 2;
    a = unten;
  }
  return b > a ? { von: a, bis: b, abstandssumme } : stand;
}

export function istUeberstrichen({ von, bis }: Linienstand): boolean {
  return von <= TOLERANZ && bis >= 1 - TOLERANZ;
}

/** Über die überstrichene Strecke gemittelt, ungerundet. */
export function mittlererAbstand({ von, bis, abstandssumme }: Linienstand): number {
  return abstandssumme / (bis - von);
}
