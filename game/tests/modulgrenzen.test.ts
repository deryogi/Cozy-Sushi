import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { expect, test } from 'vitest';

const src = join(import.meta.dirname, '../src');

/** Muss mit der Modultabelle in docs/architektur.md übereinstimmen. Änderungen nur mit dem architekt. */
const ERLAUBT: Record<string, { module: string[]; pakete: string[] }> = {
  schema: { module: [], pakete: ['zod'] },
  engine: { module: ['schema'], pakete: ['three'] },
  grafik: { module: ['schema', 'engine'], pakete: ['three'] },
  klang: { module: [], pakete: [] },
  gameplay: { module: ['schema'], pakete: [] },
  ansicht: { module: ['schema', 'engine', 'grafik', 'klang'], pakete: ['three'] },
  ui: { module: ['schema', 'engine'], pakete: [] },
};

const dateien = readdirSync(src, { recursive: true, encoding: 'utf8' }).filter(
  (datei) => datei.endsWith('.ts') && !datei.endsWith('.test.ts') && datei.includes('/'),
);

function verstoesse(datei: string): string[] {
  const modul = datei.split('/')[0]!;
  const regel = ERLAUBT[modul];
  if (!regel) return [`${datei}: Modul "${modul}" steht nicht in der Modultabelle`];
  const quelltext = readFileSync(join(src, datei), 'utf8');
  const importe = [...quelltext.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map((treffer) => treffer[1]!);
  const sammelt = modul !== 'engine' && quelltext.includes('import.meta.glob');
  const gesammelt = sammelt ? [`${datei}: import.meta.glob, Dateien lädt nur engine`] : [];
  const importiert = importe.flatMap((ziel) => {
    if (!ziel.startsWith('.')) return regel.pakete.includes(ziel.split('/')[0]!) ? [] : [`${datei}: Paket "${ziel}"`];
    if (ziel.endsWith('.json')) return modul === 'engine' ? [] : [`${datei}: Datendatei "${ziel}" gehört über engine geladen`];
    const pfad = relative(src, resolve(src, dirname(datei), ziel));
    const zielmodul = pfad.split('/')[0]!;
    if (zielmodul === modul) return [];
    if (!regel.module.includes(zielmodul)) return [`${datei}: Modul "${zielmodul}"`];
    return pfad === `${zielmodul}/index.ts` ? [] : [`${datei}: "${pfad}" statt ${zielmodul}/index.ts`];
  });
  return [...gesammelt, ...importiert];
}

test('jedes Modul benutzt nur, was die Architektur erlaubt', () => {
  expect(dateien.length).toBeGreaterThan(0);
  expect(dateien.flatMap(verstoesse)).toEqual([]);
});
