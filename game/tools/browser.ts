import { type Browser, chromium } from 'playwright-core';

/** Startet Chrome ohne Bildschirm mit Software-Rendering. Anderer Ort des Programms über CHROME_PFAD. */
export function starteBrowser(): Promise<Browser> {
  return chromium.launch({
    executablePath: process.env['CHROME_PFAD'] ?? '/usr/bin/google-chrome',
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  });
}
