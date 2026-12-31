---
name: neues-projekt
description: Richtet ein frisch angelegtes Repo als neues Projekt ein, indem die Factory aus der Vorlage oder aus einem anderen Projekt übernommen, die Abstammung eingetragen und alle Projekt-Dateien auf die leere Ausgangsfassung gesetzt werden. Verwenden als allererster Schritt in einem neuen Projekt-Repo, vor dem Kickoff.
---

# Neues Projekt einrichten

Ziel: Ein Repo mit einer eigenen Kopie der Factory, leeren Projekt-Dateien und klarer Abstammung. Danach kann `/kickoff` laufen.

Was Factory-Datei und was Projekt-Datei ist, steht in `FACTORY.md`.

## 1. Lage feststellen

- **Fall A, Kopie liegt schon vor:** Das Repo enthält die Factory (etwa über „Use this template" auf GitHub angelegt). Weiter bei Schritt 3.
- **Fall B, Repo ist leer:** Die Factory muss erst geholt werden. Weiter bei Schritt 2.

Frage den Stakeholder nur, was unklar ist: Wie heißt das Projekt? Von welcher Factory soll es starten
(von der Vorlage oder von der Factory eines bestimmten Projekts)?

## 2. Factory holen (nur Fall B)

1. Hänge das Quell-Repo lesend an die Sitzung an und klone es in einen eigenen Ordner.
   Geht das nicht, sage dem Stakeholder, dass die Claude-GitHub-App Zugriff auf dieses Repo braucht.
2. Kopiere ausschließlich die Factory-Dateien laut `FACTORY.md` der Quelle in dieses Repo. Keine Projekt-Dateien, kein `game/`.
3. Merke dir Repo und Stand der Quelle: bei der Vorlage den Factory-Stand, bei einem Projekt zusätzlich den Commit.
4. Lies in der Quelle `docs/factory-aenderungen.md`, falls vorhanden. Einträge „für alle", die noch nicht zurückgemeldet sind, brauchst du in Schritt 4.

## 3. Projekt-Dateien auf Ausgangsfassung setzen

1. Kopiere den Inhalt von `.factory/vorlagen/` an die Wurzel des Repos, sodass jede Projekt-Datei ihre leere Ausgangsfassung hat.
   Bestehende Projekt-Dateien werden dabei überschrieben.
2. Entferne alles, was zum Spiel der Quelle gehörte: Inhalt von `game/` außer `game/README.md`,
   Sprintberichte `docs/sprints/sprint-NNN.md`, Entscheidungen `docs/entscheidungen/0001…` und höher.
3. Stammt die Factory aus einem Projekt, prüfe die Factory-Dateien auf Reste des alten Spiels
   (Namen, Engine-Befehle, spielspezifische Regeln). Zugeschnittene Rollen bleiben, denn deshalb wurde diese Factory gewählt.
   Hinweise auf das konkrete alte Spiel werden entfernt oder verallgemeinert.

## 4. Steckbrief und Protokoll

1. In `FACTORY.md` den Steckbrief setzen:
   - Rolle dieses Repos: `Projekt`
   - Vorlagen-Repo: unverändert lassen
   - Factory-Stand: Stand der Quelle, bei Herkunft aus einem Projekt mit dem Zusatz `+ Änderungen aus <Repo>`
   - Abstammung: `<Quell-Repo> @ <Stand oder Commit>`
   - Projektname: der Name des Projekts
2. In `README.md` Projektname und Abstammung eintragen.
3. `docs/factory-aenderungen.md`: Übernimm aus Schritt 2 die noch nicht zurückgemeldeten Einträge „für alle" der Quelle,
   mit dem Vermerk, aus welchem Projekt sie stammen. Sonst bleibt die Datei leer.

## 5. Abschluss

- Prüfe: Jede Rollendatei und jeder Skill hat gültige Kopfdaten, `docs/roadmap.md` zeigt Phase 0, `game/` ist leer.
- Committen mit der Nachricht `Projekt eingerichtet aus <Abstammung>`, pushen.
- Sage dem Stakeholder in zwei Sätzen, dass das Projekt eingerichtet ist und von welcher Factory es abstammt,
  und frage, ob der Kickoff gleich starten soll.

## Regeln

- In der Vorlage selbst wird dieser Ablauf nie ausgeführt.
- Das Quell-Repo wird nur gelesen, nie verändert.
