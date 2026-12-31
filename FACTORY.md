# Factory

Die Factory ist das Agententeam mit seinen Rollen, Abläufen und Regeln. Sie ist vom Spiel getrennt,
damit sie wiederverwendet, pro Projekt angepasst und über die Zeit verbessert werden kann.

## Steckbrief

| Feld | Wert |
|---|---|
| Rolle dieses Repos | Projekt |
| Vorlagen-Repo | deryogi/Spiele-Factory |
| Factory-Stand | 1.0 |
| Abstammung | deryogi/Spiele-Factory @ 1.0 |
| Projektname | Cozy Sushi (Arbeitstitel) |

**Rolle dieses Repos** ist entweder *Vorlage* (hier wird nur die Factory gepflegt, kein Spiel gebaut)
oder *Projekt* (Factory und Spiel liegen zusammen, die Factory darf auf das Projekt zugeschnitten werden).

**Abstammung** nennt in einem Projekt, woher seine Factory kopiert wurde: Repo und Stand,
zum Beispiel `deryogi/Spiele-Factory @ 1.2` oder `deryogi/voxel-spiel @ Commit abc1234`.

## Das Modell

```
Vorlage (dieses Repo, versioniert)
   │  kopieren                      ▲  allgemein Nützliches zurückmelden
   ▼                                │
Projekt A (Factory + Spiel) ────────┘
   │  Factory ohne Spiel kopieren
   ▼
Projekt C (startet von der gereiften Factory aus A)
```

- Jedes Projekt hat seine eigene Kopie der Factory. Projekte teilen sich nichts zur Laufzeit.
- Ein Projekt darf seine Factory jederzeit ändern. Jede Änderung wird in `docs/factory-aenderungen.md` protokolliert.
- Nichts fließt automatisch. Ein Projekt bereitet Vorschläge auf (`/factory-rueckmelden`), übernommen werden sie
  im Chat der Vorlage nach Besprechung mit dem Stakeholder (`/factory-uebernehmen`).
  Ein laufendes Projekt holt Neuerungen der Vorlage nur auf Zuruf (`/factory-aktualisieren`).

## Was zur Factory gehört und was zum Projekt

Diese Trennung macht es möglich, eine Factory ohne ihr Spiel zu kopieren.

**Factory-Dateien** (werden kopiert, zurückgemeldet und aktualisiert):

| Pfad | Inhalt |
|---|---|
| `CLAUDE.md` | Arbeitsregeln für den Lead |
| `AGENTS.md` | Einstieg für andere Konten und Werkzeuge, Regeln für die Übergabe |
| `FACTORY.md` | Diese Datei |
| `.claude/agents/` | Rollen |
| `.claude/skills/` | Abläufe |
| `docs/team/` | Rollenübersicht, Modellwahl, Arbeitsregeln, Bedienung, Versionen und Entscheidungen der Factory |
| `.factory/vorlagen/` | Leere Ausgangsfassungen aller Projekt-Dateien |
| `docs/entscheidungen/0000-vorlage.md`, `docs/sprints/sprint-vorlage.md` | Vorlagen für Einträge |
| `.gitignore` | |

**Projekt-Dateien** (gehören zu genau einem Spiel, werden bei einer Kopie auf die Ausgangsfassung zurückgesetzt):

| Pfad | Inhalt |
|---|---|
| `README.md` | Name und Stand des Projekts |
| `docs/vision.md`, `docs/game-design.md`, `docs/stilvorgabe.md`, `docs/architektur.md` | Was gebaut wird |
| `docs/roadmap.md`, `docs/backlog.md`, `docs/backlog-archiv.md` | Planung |
| `docs/stakeholder/eingang.md` | Anweisungen des Stakeholders |
| `docs/sprints/sprint-NNN.md` | Sprintberichte |
| `docs/entscheidungen/0001…` | Entscheidungen zum Spiel |
| `docs/factory-aenderungen.md` | Was dieses Projekt an seiner Factory geändert hat |
| `CHANGELOG.md` | Versionen des Spiels |
| `game/` | Das Spiel |

Kommt eine neue Datei dazu, wird sie hier einer der beiden Gruppen zugeordnet.

## Versionen der Vorlage

- Der Stand steht im Steckbrief, die Geschichte in `docs/team/factory-versionen.md`.
- Zweite Stelle hochzählen (1.0 → 1.1) bei Verbesserungen, die bestehende Projekte ohne Umbau übernehmen können.
- Erste Stelle hochzählen (1.x → 2.0) bei Änderungen an der Struktur: Rollen entfallen, Dateien ziehen um, Abläufe ändern ihren Zuschnitt.
- Jede Version der Vorlage ist ein Commit, dessen Nachricht mit `Factory <Stand>:` beginnt. Versionen des Spiels stehen mit Commit-Kennung in `CHANGELOG.md`.

## Abläufe rund um die Factory

| Befehl | Wo | Zweck |
|---|---|---|
| `/neues-projekt` | in einem frisch angelegten Projekt-Repo | Kopie einrichten, Abstammung eintragen, Projekt-Dateien zurücksetzen |
| `/factory-rueckmelden` | im Projekt | allgemein nützliche Änderungen als Vorschläge für die Vorlage aufbereiten |
| `/factory-uebernehmen` | in der Vorlage | Vorschläge eines Projekts besprechen und die bestätigten als neue Version eintragen |
| `/factory-aktualisieren` | im Projekt | Neuerungen aus der Vorlage ansehen und ausgewählte übernehmen |
