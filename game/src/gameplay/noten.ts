import type { Balancing, Note } from '../schema/index.ts';

/** Die Grenzen gelten einschließlich, und gemessen wird ungerundet (Design-Dokument 2.2). */
export function noteFuer(abweichung: number, grenzwert: Balancing['grenzwerte']['ablegen']): Note {
  if (abweichung <= grenzwert.sauber) return 'sauber';
  return abweichung <= grenzwert.ordentlich ? 'ordentlich' : 'eigenwillig';
}
