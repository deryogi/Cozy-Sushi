/**
 * Der einzige Zufall des Spiels (Entscheidung 0015). Er steckt ganz in der Zahl `zufall` im Spielstand: Jede Ziehung
 * liefert die nächste mit, und die kommt sofort in den Stand.
 */

/** Ein Wert ab 0 und unter 1, und die Zahl für die nächste Ziehung (mulberry32). */
export function ziehe(zufall: number): { wert: number; zufall: number } {
  const naechste = (zufall + 0x6d2b79f5) | 0;
  let t = Math.imul(naechste ^ (naechste >>> 15), 1 | naechste);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return { wert: ((t ^ (t >>> 14)) >>> 0) / 4294967296, zufall: naechste };
}

/** Eine ganze Zahl von `von` bis `bis`, jede gleich wahrscheinlich. */
export function ganzeZahl(bisher: number, { von, bis }: { von: number; bis: number }): { wert: number; zufall: number } {
  const { wert, zufall } = ziehe(bisher);
  return { wert: von + Math.floor(wert * (bis - von + 1)), zufall };
}
