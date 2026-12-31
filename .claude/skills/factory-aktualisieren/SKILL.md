---
name: factory-aktualisieren
description: Zeigt dem Stakeholder, was in der Vorlage oder in der Factory eines anderen Projekts neu ist, und übernimmt die ausgewählten Neuerungen in die Factory dieses Projekts, ohne dessen eigene Zuschnitte zu überschreiben. Verwenden, wenn der Stakeholder Neuerungen aus der Vorlage oder einem anderen Projekt holen will.
---

# Neuerungen in dieses Projekt holen

Ziel: Das Projekt profitiert von Verbesserungen anderswo und behält, was es für sich angepasst hat.

## 1. Quelle bestimmen

Standard ist das Vorlagen-Repo aus dem Steckbrief in `FACTORY.md`. Der Stakeholder kann auch ein anderes Projekt nennen.
Hänge die Quelle lesend an die Sitzung an und klone sie in einen eigenen Ordner.
Geht das nicht, sage dem Stakeholder, dass die Claude-GitHub-App Zugriff auf dieses Repo braucht.

## 2. Unterschiede ermitteln

1. Vergleiche die Factory-Dateien (Liste in `FACTORY.md`) der Quelle mit denen dieses Projekts.
2. Bei der Vorlage als Quelle: Lies dort `docs/team/factory-versionen.md` ab dem Factory-Stand dieses Projekts. Das erklärt, warum sich etwas geändert hat.
3. Ordne jeden Unterschied ein:
   - **Neu in der Quelle:** Hier unverändert, dort verbessert. Kann übernommen werden.
   - **Hier angepasst:** Unterschied stammt aus einer eigenen Änderung (Eintrag in `docs/factory-aenderungen.md`). Bleibt, wie es ist.
   - **Beides:** Hier angepasst und dort verbessert. Muss zusammengeführt werden.

Gibt es nichts Neues, sage das in einem Satz und beende den Ablauf.

## 3. Dem Stakeholder vorlegen

Eine kurze Liste ohne Fachjargon, pro Neuerung: was sie bringt und ob sie mit einem eigenen Zuschnitt des Projekts kollidiert.
Gib eine Empfehlung ab. Er entscheidet pro Punkt.

## 4. Übernehmen

1. Arbeitsstand muss sauber und alle Tests müssen grün sein. Kein Sprint darf gerade laufen.
2. Übernimm die bestätigten Neuerungen. Bei „Beides" führst du von Hand zusammen: Der Zuschnitt des Projekts bleibt erhalten, die Verbesserung kommt dazu.
3. Überschreibe keine Projekt-Dateien. Hat sich in der Quelle die Ausgangsfassung einer Projekt-Datei geändert
   (`.factory/vorlagen/`), übernimm die Vorlage und passe die gefüllte Projekt-Datei nur an, wenn die Neuerung es verlangt, etwa ein neuer Abschnitt.
4. Prüfe: Rollendateien und Skills haben gültige Kopfdaten, Dateibereiche in `docs/team/rollen.md` und `docs/architektur.md` stimmen überein,
   kein Bereich gehört zwei Rollen.

## 5. Vermerken

- Factory-Stand im Steckbrief anpassen: bei vollständiger Übernahme auf den Stand der Quelle, bei teilweiser auf `<alter Stand> + ausgewählte Neuerungen aus <Stand>`.
- In `docs/factory-aenderungen.md` einen Eintrag „Aktualisierung aus <Quelle> <Stand>" anlegen: was übernommen, was bewusst ausgelassen wurde.
- Committen, pushen.

Sage dem Stakeholder, was sich für die Arbeit des Teams ändert.

## Regeln

- Die Quelle wird nur gelesen.
- Ein Zuschnitt des Projekts wird nie stillschweigend durch den Stand der Quelle ersetzt.
- Entfällt in der Quelle eine Rolle, die dieses Projekt nutzt, bleibt sie hier bestehen, bis der Stakeholder anders entscheidet.
