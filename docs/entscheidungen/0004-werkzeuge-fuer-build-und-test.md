# 0004 Vite, Vitest und Chrome ohne Bildschirm

- Datum: 2026-12-31
- Status: gültig. Beschreibung der Testgruppe `schnell` am 2026-12-31 berichtigt (B-064) und am 2027-01-01 ergänzt (siehe Nachtrag), die Entscheidung ist unverändert
- Entschieden von: architekt

## Kontext

Bauen, Testen und Ansehen müssen per Kommandozeile gehen. Auch ein anderes Konto oder Werkzeug soll das Projekt mit wenigen Befehlen übernehmen können.

## Entscheidung

- **Vite** baut das Spiel und liefert es beim Entwickeln aus.
- **Vitest** führt zwei Testgruppen aus: `schnell` (`*.test.ts`) braucht keinen Build, `browser` (`*.browser.ts`) prüft den fertigen Build in Chrome.
  Auch in `schnell` startet ein Test Chrome: `game/src/grafik/voxelmaterial.test.ts`. Ob ein Material richtig zeichnet, zeigt sich nur dort. Alle anderen laufen ohne Browser (überholt, siehe Nachtrag).
- **playwright-core** steuert das installierte Chrome für Browsertest, Materialtest und Bild-Befehl. Das Paket lädt keinen eigenen Browser herunter.
  Liegt Chrome nicht unter `/usr/bin/google-chrome`, zeigt die Umgebungsvariable `CHROME_PFAD` darauf.
- Werkzeuge unter `game/tools/` sind TypeScript und laufen direkt mit Node ab 22.18, ohne Zwischenschritt.
- Alle Paketversionen sind genau festgelegt. Ein neues Paket braucht einen Eintrag in diesem Ordner.

## Alternativen

- **@playwright/test:** Eigener Testlauf neben Vitest, also zwei Werkzeuge mit zwei Berichten.
- **Das global installierte Playwright (1.63.0):** Fehlt in anderen Umgebungen.
- **ESLint und Prettier:** Vorerst weggelassen. Der strenge TypeScript-Modus und der Test der Modulgrenzen decken ab, was dem Projekt schadet.

## Folgen

- Ein Befehl prüft alles: `npm --prefix game run pruefen`, beim Kickoff in 19 Sekunden.
- Ohne Chrome schlägt auch `npm --prefix game test` fehl.
- Der Browsertest beweist, dass das Spiel startet und zeichnet. Über Geschwindigkeit und Touch-Gefühl auf dem Handy sagt er nichts.

## Nachtrag 2027-01-01 (Sprint 2)

Die Entscheidung bleibt. Nicht mehr richtig ist, dass in `schnell` nur ein Test Chrome startet. Dazugekommen sind:

- `game/src/grafik/buehne.test.ts` (B-074): Nach Verlust und Rückkehr des Grafikkontexts sieht das Spiel wieder aus wie vorher.
- `game/src/engine/bild-befehl.test.ts` (B-111): ruft den echten Bild-Befehl auf und braucht dafür rund 11 Sekunden.

Woran solche Tests zu erkennen sind, steht in der [Architektur](../architektur.md) unter „Befehle". Dort wird die Angabe künftig gepflegt, nicht hier.
Läufe mit Browser vertragen sich nicht gleichzeitig. Die Regel dazu steht in den [Arbeitsregeln](../team/arbeitsregeln.md), Abschnitt „Tests".
