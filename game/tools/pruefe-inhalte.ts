import { pruefeInhalte } from './inhalte-lesen.ts';

try {
  const { anzahl, fehler, fehlendeModelle } = pruefeInhalte();
  if (fehlendeModelle.length > 0) console.log(['Noch ohne Modell:', ...fehlendeModelle].join('\n  '));
  if (fehler.length > 0) throw new Error(fehler.join('\n'));
  console.log(`Inhalte in Ordnung: ${anzahl}`);
} catch (fehler) {
  console.error(`Inhalte fehlerhaft:\n${(fehler as Error).message}`);
  process.exitCode = 1;
}
