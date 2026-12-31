import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';

const paket = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };

export default defineConfig({
  // Relative Pfade, damit derselbe Build unter jeder Adresse läuft, auch in einem Unterordner.
  base: './',
  define: { __VERSION__: JSON.stringify(paket.version) },
  optimizeDeps: { entries: ['index.html', 'tools/werkstatt/index.html'] },
  build: { target: 'es2022', chunkSizeWarningLimit: 1500 },
  test: {
    projects: [
      { extends: true, test: { name: 'schnell', include: ['src/**/*.test.ts', 'tests/**/*.test.ts'] } },
      { extends: true, test: { name: 'browser', include: ['tests/**/*.browser.ts'], testTimeout: 120_000, hookTimeout: 120_000 } },
    ],
  },
});
