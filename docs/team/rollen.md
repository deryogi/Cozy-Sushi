# Rollen und Zuständigkeiten

Jede Rolle hat eine Datei in `.claude/agents/`. Diese Übersicht zeigt, wer wofür zuständig ist und wo er schreiben darf.
Die Pfade unter `game/` sind Standardwerte. Maßgeblich ist nach dem Kickoff `docs/architektur.md`.

| Rolle | Aufgabe | Schreibt in |
|---|---|---|
| Lead (Hauptsitzung) | Ablauf steuern, Arbeit verteilen, zusammenführen, berichten. Übernimmt die Scrum-Master-Funktion. | `docs/sprints/`, `docs/stakeholder/eingang.md` |
| product-owner | Anweisungen in Aufgaben übersetzen, priorisieren, Sprints schneiden | `docs/backlog.md`, `docs/roadmap.md` |
| architekt | Technik, Modulgrenzen, Schnittstellen, Entscheidungen | `docs/architektur.md`, `docs/entscheidungen/` |
| game-designer | Regeln, Mechaniken, Progression, Zielwerte | `docs/vision.md`, `docs/game-design.md`, Balancing-Daten |
| level-designer | Level, Welten, Begegnungen | `game/content/levels/` |
| technical-artist | Stil, Modelle, Shader, Effekte | `docs/stilvorgabe.md`, `game/assets/` |
| gameplay-entwickler | Spielregeln und Spielsysteme | `game/src/gameplay/` |
| ui-entwickler | Menüs, Anzeigen, Steuerung | `game/src/ui/` |
| engine-entwickler | Rendering, Weltverwaltung, Performance, Werkzeuge | `game/src/engine/`, `game/tools/` |
| code-reviewer | Unabhängige Prüfung jeder Änderung | nichts (nur Urteil) |
| qa-tester | Gesamttest, übergreifende Tests | `game/tests/` |
| spielspass-analyst | Balancing messen, Bots, Anspiel-Hinweise | `game/tools/analyse/` |
| build-release | Build, Version, Änderungsliste | Build-Skripte, `CHANGELOG.md` |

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
