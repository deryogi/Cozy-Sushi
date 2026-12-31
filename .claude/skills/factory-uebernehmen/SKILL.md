---
name: factory-uebernehmen
description: Liest in der Vorlage die Vorschläge eines Projekts, bespricht sie mit dem Stakeholder und trägt die bestätigten als neue Version in die Vorlage ein. Verwenden nur im Chat der Vorlage, wenn der Stakeholder Verbesserungen aus einem Projekt übernehmen will.
---

# Vorschläge aus einem Projekt in die Vorlage übernehmen

Ziel: Die Vorlage wird besser, ohne dass Zuschnitte eines einzelnen Spiels hineingeraten.
Die Vorlage ändert sich nur hier, und nur nach Besprechung mit dem Stakeholder.

## 0. Voraussetzung

Der Steckbrief in `FACTORY.md` zeigt „Vorlage" und dieses Repo ist das Vorlagen-Repo. Sonst nicht ausführen.

## 1. Vorschläge holen

1. Frage nach dem Projekt-Repo, falls der Stakeholder es nicht genannt hat.
2. Hänge es lesend an die Sitzung an und klone es in einen eigenen Ordner.
   Geht das nicht, sage dem Stakeholder, dass die Claude-GitHub-App Zugriff auf dieses Repo braucht.
3. Lies dort `docs/factory-aenderungen.md`. Vorschläge sind Einträge mit „Zurückgemeldet: vorgeschlagen".
   Gibt es keine, aber Einträge „für alle" mit „nein", sage dem Stakeholder, dass im Projekt zuerst `/factory-rueckmelden` laufen sollte,
   und biete an, diese Einträge trotzdem durchzugehen.
4. Sieh dir zu jedem Vorschlag die tatsächliche Änderung in den Factory-Dateien des Projekts an, nicht nur die Beschreibung.

## 2. Besprechen

Lege dem Stakeholder die Vorschläge einzeln und ohne Fachjargon vor: was sich ändern würde, welches Problem der Anlass war,
was es für künftige Projekte bedeutet. Gib zu jedem eine eigene Einschätzung ab, auch eine ablehnende:

- Nützt es wirklich jedem Projekt, oder ist es ein Zuschnitt auf dieses Spiel?
- Verträgt es sich mit dem, was seither in der Vorlage geändert wurde?
- Macht es die Factory einfacher oder nur umfangreicher?

Er entscheidet pro Punkt: übernehmen, ablehnen, später. Ohne seine ausdrückliche Zustimmung wird nichts eingetragen.

## 3. Eintragen

1. Trage die bestätigten Änderungen in die Factory-Dateien ein, eingepasst in den aktuellen Stand der Vorlage.
   Betrifft eine Änderung die Ausgangsfassung einer Projekt-Datei, ändere sie in `.factory/vorlagen/` und in der gleichnamigen Datei an der Wurzel.
2. Erhöhe den Factory-Stand im Steckbrief (Regeln in `FACTORY.md`) und in `README.md`.
3. Ergänze `docs/team/factory-versionen.md` oben um die neue Version: Datum, jede Änderung in einem Satz,
   aus welchem Projekt und welchem Eintrag (FA-Nummer) sie stammt. Führe auch die abgelehnten Vorschläge mit Grund auf,
   damit das Projekt sie bei sich nachtragen kann.
4. Prüfe: Alle Rollendateien und Skills haben gültige Kopfdaten, der Steckbrief zeigt weiter „Vorlage",
   die Ausgangsfassungen in `.factory/vorlagen/` stimmen mit den Dateien an der Wurzel überein (außer `README.md`).
5. Committen mit einer Nachricht, die mit `Factory <Stand>:` beginnt, pushen.

Sage dem Stakeholder, welche Version die Vorlage jetzt hat und was neu darin ist.

## Regeln

- Das Projekt-Repo wird nur gelesen.
- Bestehende Projekte ändern sich hierdurch nicht. Sie holen Neuerungen bei Bedarf mit `/factory-aktualisieren`.
- Änderungen, die der Stakeholder direkt hier anstößt, ohne dass sie aus einem Projekt stammen, laufen genauso ab Schritt 2.
