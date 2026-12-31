import { expect, test } from 'vitest';
import { inhalte, ladeSzene } from '../src/engine/index.ts';

/** Bis die Gäste aus dem Spielstand kommen (B-018), stehen sie fest in der Szene (B-005). */
test('am Startbild sitzt je Hocker der Gast seiner Art', () => {
  const szene = ladeSzene('theke');
  const { hocker, arten } = inhalte.balancing.gaeste;
  const sitzen = szene.modelle.filter((eintrag) => eintrag.modell.startsWith('gast-'));
  expect(sitzen.map((eintrag) => eintrag.modell)).toEqual(hocker.map((_, nummer) => arten[nummer % arten.length]));
});
