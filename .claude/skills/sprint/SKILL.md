---
name: sprint
description: Führt eine vollständige Arbeitsrunde des Teams durch, von der Planung über Bauen, Review und Test bis zum Build und Sprintbericht. Verwenden, wenn der Stakeholder bauen lassen will oder ein geplanter Sprint ansteht.
---

# Sprint

Ein Sprint liefert einen lauffähigen, getesteten Stand und einen Bericht. Lieber klein und fertig als groß und halb.

## 0. Voraussetzungen

- Die Roadmap ist über Phase 0 hinaus. Sonst auf `/kickoff` verweisen.
- Der Arbeitsstand ist sauber (nichts Uncommittetes), alle Tests sind grün. Sonst zuerst das klären.
- Zähle die Sprints seit dem letzten Aufräum-Sprint. Ab vier schlage dem Stakeholder `/aufraeumen` vor.

## 1. Planen

1. **product-owner:** offene Einträge im Eingang einsortieren, Sprintziel und Einträge vorschlagen.
2. Prüfe den Vorschlag: Passt er in einen Durchgang? Berühren Einträge mehrere Bereiche, dann **architekt** die Schnittstellen vorab klären lassen.
3. Lege `docs/sprints/sprint-<NNN>.md` nach der Vorlage an: Ziel, Einträge, wer was macht, was parallel läuft.
4. Nenne dem Stakeholder das Sprintziel in einem Satz. Warte nicht auf Freigabe, außer der Plan enthält eine Richtungsänderung.

## 2. Vorarbeit

Was die Entwickler brauchen, entsteht zuerst: Spezifikation (**game-designer**), Schnittstellen und Schemata (**architekt**), Stilfragen (**technical-artist**).

## 3. Bauen

- Verteile die Einträge an die zuständigen Rollen. Verschiedene Dateibereiche parallel, derselbe Bereich nacheinander.
- Jeder Auftrag enthält: Backlog-ID, Ziel, Akzeptanzkriterien, zu lesende Dokumente, betroffene Dateien, erwartete Rückmeldung.
- Setze den Status der Einträge im Backlog auf „in Arbeit".

## 4. Prüfen und zusammenführen

Für jede fertige Entwickleraufgabe:

1. **code-reviewer** prüft die Änderung.
2. Bei „Nachbessern": zurück an denselben Entwickler mit der Liste. Höchstens zwei Runden, danach den Eintrag kleiner schneiden lassen.
3. Bei „Freigegeben": zusammenführen, alle Tests ausführen.

## 5. Gesamttest

1. **qa-tester** prüft den zusammengeführten Stand.
2. Blockierende Befunde gehen sofort an die zuständige Rolle, danach erneut Review und QA.
3. Störende und kosmetische Befunde werden Backlog-Einträge.
4. Bei neuen Mechaniken oder Leveln: **spielspass-analyst** misst gegen die Zielwerte.

## 6. Ausliefern

1. **build-release** baut, vergibt die Version und hält sie mit Commit in `CHANGELOG.md` fest.
2. Setze erledigte Einträge im Backlog auf „erledigt" mit der Version.

## 7. Bericht

Vervollständige `docs/sprints/sprint-<NNN>.md`: was fertig wurde, was nicht und warum, Befunde, Modell-Eskalationen, Lehren für das Team.
Folgt aus einer Lehre eine dauerhafte Regel, trage sie in `docs/team/arbeitsregeln.md` oder die Rollendatei ein.

Sage dem Stakeholder dann, kurz und ohne Fachjargon:

- was sich im Spiel geändert hat,
- wie er den Build startet,
- worauf er beim Anspielen achten soll (Hinweise des Analysten),
- was als Nächstes geplant ist.

## Wenn etwas schiefgeht

- Wird das Sprintziel nicht erreicht, liefere den letzten funktionierenden Stand und sage offen, was fehlt.
- Niemals Tests abschalten oder Prüfungen überspringen, um den Sprint abzuschließen.
- Läuft der Sprint unbeaufsichtigt und braucht eine Entscheidung des Stakeholders: alles Vorbereitende erledigen, die Frage im Bericht festhalten, dort stoppen.
