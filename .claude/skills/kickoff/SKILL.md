---
name: kickoff
description: Einmaliger Start eines Spiels. Klärt mit dem Stakeholder Spielidee, Stil, Plattform und Technik und füllt Vision, Design-Dokument, Stilvorgabe, Architektur, Roadmap und das erste Backlog. Verwenden in einem eingerichteten Projekt, solange die Roadmap Phase 0 zeigt.
---

# Kickoff

Ziel: Aus dem eingerichteten, leeren Projekt wird ein Spielvorhaben mit klarer Richtung und einem ersten, kleinen Backlog.

## 0. Voraussetzung

Der Steckbrief in `FACTORY.md` zeigt „Projekt". Zeigt er „Vorlage", läuft hier kein Kickoff:
In einer frischen Kopie zuerst `/neues-projekt`, in der Vorlage selbst gar nicht.

## 1. Mit dem Stakeholder klären

Frage nur, was noch nicht in `docs/vision.md` oder `docs/stakeholder/eingang.md` steht. Höchstens vier Fragen auf einmal:

- Worum geht es, und was soll sich beim Spielen gut anfühlen?
- Welche Spiele sind Vorbild, und was genau daran?
- Wo soll es laufen (Browser, PC, Handy), allein oder mit mehreren? Will er Builds am Handy anspielen können?
- Wie soll es aussehen und klingen?
- Wie groß soll die erste spielbare Version sein?

Halte die Antworten im Wortlaut in `docs/stakeholder/eingang.md` fest.

## 2. Dokumente füllen, in dieser Reihenfolge

1. **game-designer:** `docs/vision.md` und die Kernschleife in `docs/game-design.md`.
2. **Stakeholder bestätigt die Vision.** Ohne Bestätigung nicht weiter.
3. Parallel:
   - **architekt:** Technikwahl, `docs/architektur.md`, Entscheidungseinträge, Ordnergerüst in `game/`, Befehle für Test, Build und Start.
   - **technical-artist:** `docs/stilvorgabe.md` mit zwei, drei Beispielmodellen und Screenshots.
4. **Stakeholder bestätigt Stil und Plattform.** Die Technikwahl wird ihm in zwei Sätzen erklärt, nicht zur Entscheidung vorgelegt.
5. **product-owner:** `docs/roadmap.md` an das Spiel anpassen und das Backlog für Phase 1 (Prototyp) anlegen.

## 3. Factory auf das Spiel zuschneiden

Prüfe mit dem **architekt**, ob Rollen und Dateibereiche zum Spiel passen:

- Braucht das Spiel eine Rolle nicht (etwa level-designer bei rein generierten Welten), bleibt sie bestehen, wird aber nicht eingesetzt. Gestrichen wird erst, wenn sie sich als überflüssig erwiesen hat.
- Fehlt eine Rolle (etwa Netzwerk bei Mehrspieler, Autor bei viel Text), lege sie an wie in `docs/team/rollen.md` beschrieben.
- Passe die Dateibereiche in den Rollendateien an die gewählte Technik an.

Jede Änderung bekommt einen Eintrag in `docs/factory-aenderungen.md`, in der Regel mit **nur hier**.

## 4. Fundament prüfen

Bevor der erste Sprint startet, muss gelten:

- Ein leeres Projekt baut, startet und zeigt ein Fenster oder eine Seite.
- Der Testbefehl läuft und hat mindestens einen Test.
- Der Dateibereich jeder eingesetzten Rolle existiert und steht in `docs/architektur.md`.
- Der Stakeholder weiß, wie er einen Build anspielt.

## 5. Abschluss

- In `docs/roadmap.md` Phase 0 als erledigt markieren, Phase 1 als aktuell.
- Den Stand in `README.md` anpassen.
- Committen, pushen und den Stand als Version `0.0.0` mit Commit-Kennung in `CHANGELOG.md` eintragen.
- Dem Stakeholder in wenigen Sätzen sagen: was das Spiel wird, was der erste Sprint liefern soll, und dass er mit `/sprint` startet.
