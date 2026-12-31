# Rollen und Zuständigkeiten

Jede Rolle hat eine Datei in `.claude/agents/`. Diese Übersicht zeigt, wer wofür zuständig ist und wo er schreiben darf.
Die Pfade sind im Kickoff an die Technik dieses Projekts angepasst (FA-001). Maßgeblich ist `docs/architektur.md`.

| Rolle | Aufgabe | Schreibt in |
|---|---|---|
| Lead (Hauptsitzung) | Ablauf steuern, Arbeit verteilen, zusammenführen, berichten. Übernimmt die Scrum-Master-Funktion. | `docs/sprints/`, `docs/stakeholder/eingang.md` |
| product-owner | Anweisungen in Aufgaben übersetzen, priorisieren, Sprints schneiden | `docs/backlog.md`, `docs/roadmap.md`, in `docs/stakeholder/eingang.md` nur Status und „Daraus wurde" |
| architekt | Technik, Modulgrenzen, Schnittstellen, Entscheidungen | `docs/architektur.md`, `docs/entscheidungen/`, `game/src/schema/`, `game/tests/modulgrenzen.test.ts`, `game/README.md` |
| game-designer | Regeln, Mechaniken, Progression, Zielwerte | `docs/vision.md`, `docs/game-design.md`, `game/content/balancing/`, `game/content/rezepte/`, `game/content/zutaten.json` |
| level-designer | Ruht: Das Spiel hat keine Level. Frühestens gebraucht für Räume und Einrichtung. | nichts, bis der architekt einen Bereich festlegt |
| technical-artist | Stil, Modelle, Shader, Effekte, einfache Klänge | `docs/stilvorgabe.md`, `game/assets/`, `game/src/grafik/`, `game/src/klang/` |
| gameplay-entwickler | Spielregeln und ihre 3D-Darstellung | `game/src/gameplay/`, `game/src/ansicht/` |
| ui-entwickler | Menüs, Anzeigen, Texte (ohne Fingergesten auf der Arbeitsfläche) | `game/src/ui/`, `game/index.html`, `game/content/texte/` |
| engine-entwickler | Voxel-Aufbau, Fingereingabe, Speichern, Performance, Werkzeuge | `game/src/engine/`, `game/src/main.ts`, `game/src/umgebung.d.ts`, `game/tools/` (ohne `analyse/`) |
| code-reviewer | Unabhängige Prüfung jeder Änderung | nichts (nur Urteil) |
| qa-tester | Gesamttest, übergreifende Tests | `game/tests/` (ohne `modulgrenzen.test.ts`) |
| spielspass-analyst | Balancing messen, Bots, Anspiel-Hinweise | `game/tools/analyse/`, eigene Berichte in `docs/sprints/` |
| build-release | Build, Version, Änderungsliste | `game/package.json`, `game/package-lock.json`, `game/tsconfig.json`, `game/vite.config.ts`, `game/public/`, `.github/workflows/`, `CHANGELOG.md` |

## Wer wann arbeitet

- **Bei jeder Anweisung:** product-owner, bei Bedarf game-designer, technical-artist oder architekt.
- **In jedem Sprint:** product-owner, die betroffenen Entwickler, code-reviewer, qa-tester, build-release.
- **Nur bei Bedarf:** architekt, game-designer, level-designer, technical-artist, spielspass-analyst.

Nicht jede Rolle läuft in jedem Sprint. Jeder Agent kostet Zeit und Tokens, also startet der Lead nur, wen die Aufgabe braucht.

## Bewusst keine eigene Rolle

- **Scrum Master:** Die Koordination macht der Lead. Ein eigener Agent würde nur Nachrichten weiterreichen.
- **Audio:** Musik und hochwertige Klänge kann kein Agent erzeugen. Einfache Effekte per Code übernimmt der technical-artist, das Einbinden der gameplay-entwickler. Wird Audio wichtig, kommt eine Rolle dazu.
- **Autor:** Erst sinnvoll, wenn das Spiel nennenswert Story oder Dialoge hat.

## Eine Rolle hinzufügen oder ändern

1. Datei in `.claude/agents/` anlegen oder anpassen (Aufbau wie die bestehenden).
2. Diese Tabelle und `docs/team/modelle.md` nachziehen.
3. Dateibereich in `docs/architektur.md` eintragen. Zwei Rollen dürfen nie denselben Bereich haben.
4. Änderung mit Anlass in `docs/factory-aenderungen.md` eintragen, markiert als „nur hier" oder „für alle".
