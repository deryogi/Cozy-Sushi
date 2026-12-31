---
name: aufraeumen
description: Führt einen Aufräum-Sprint ohne neue Features durch, der Code vereinfacht, Altlasten entfernt, Tests stärkt und die Dokumentation an den tatsächlichen Stand angleicht. Verwenden etwa jeden vierten bis fünften Sprint oder wenn Änderungen zunehmend Fehler an anderer Stelle auslösen.
---

# Aufräum-Sprint

Ziel: Das Projekt ist danach leichter zu ändern als vorher. Der Spieler merkt keinen Unterschied, außer dass Fehler verschwinden.

## 1. Bestandsaufnahme (parallel)

- **architekt:** Wo werden Modulgrenzen verletzt, was ist doppelt, was unnötig kompliziert, welche Entscheidungen sind überholt?
- **qa-tester:** Welche Bereiche haben keine oder schwache Tests, welche Tests sind unzuverlässig?
- **code-reviewer:** Toter Code, fest eingebaute Zahlenwerte und Texte, liegengebliebene „Vorschläge für später" aus früheren Reviews.

## 2. Auswählen

**product-owner** macht aus den Befunden Backlog-Einträge und wählt die aus, die künftige Arbeit am stärksten erleichtern.
Nicht alles auf einmal: Ein Aufräum-Sprint hat denselben Umfang wie ein normaler.

## 3. Umsetzen

Wie im normalen Sprint (bauen, Review, zusammenführen, QA, Build), mit einer Zusatzregel:
**Das Verhalten des Spiels ändert sich nicht.** Alle bestehenden Tests bleiben unverändert grün. Wer einen Test anpassen muss, begründet das im Review.

## 4. Dokumentation angleichen

- `docs/architektur.md` beschreibt den tatsächlichen Aufbau.
- `docs/game-design.md` beschreibt das tatsächliche Spiel. Abweichungen klärt der **game-designer**: Dokument oder Spiel anpassen?
- Erledigte Backlog-Einträge, die älter als drei Sprints sind, wandern nach `docs/backlog-archiv.md`.
- Rollendateien und `docs/team/arbeitsregeln.md`: überholte Regeln streichen, Lehren aus den Sprintberichten einarbeiten.

## 5. Factory prüfen

- Stimmen `docs/team/rollen.md`, `docs/team/modelle.md` und die Rollendateien noch überein?
- Ist jede Änderung an Factory-Dateien seit dem letzten Aufräum-Sprint in `docs/factory-aenderungen.md` eingetragen? Fehlendes nachtragen.
- Gibt es bewährte Einträge „für alle", die noch nicht vorgeschlagen sind, schlage dem Stakeholder `/factory-rueckmelden` vor.

## 6. Bericht

Sprintbericht wie üblich. Dem Stakeholder genügen zwei Sätze: was aufgeräumt wurde und dass sich am Spiel nichts geändert hat.
