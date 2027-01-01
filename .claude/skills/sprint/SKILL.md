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

1. **product-owner:** offene Einträge im Eingang einsortieren, Sprintziel und Einträge vorschlagen. Der Zuschnitt: ein Paket je Rolle und Sprintziel (siehe `docs/team/arbeitsregeln.md`, „Aufträge und Berichte").
2. Prüfe den Vorschlag: Passt er in einen Durchgang? Berühren Einträge mehrere Bereiche, dann **architekt** die Schnittstellen vorab klären lassen.
3. Lege `docs/sprints/sprint-<NNN>.md` nach der Vorlage an: Ziel, Einträge, wer was macht, was parallel läuft.
4. Schlage dem Stakeholder den **Testplan** des Sprints in zwei, drei Zeilen vor (`docs/team/arbeitsregeln.md`, „Testen in Stufen"). Ohne anderen Wunsch gilt Stufe 1 mit Probierstand.
5. Nenne dem Stakeholder das Sprintziel in einem Satz. Warte nicht auf Freigabe, außer der Plan enthält eine Richtungsänderung.

## 2. Vorarbeit

Was die Entwickler brauchen, entsteht zuerst: Spezifikation (**game-designer**), Schnittstellen und Schemata (**architekt**), Stilfragen (**technical-artist**).

## 3. Bauen

- **Zuerst der durchgehende Faden:** Der erste Schritt verbindet die Teile dünn, sodass das Neue im laufenden Spiel zu sehen ist. Erst danach wird gefüllt.
- Jeder Auftrag nennt die Prüfstufe (gründlich, normal, leicht, ohne) und die Abschnitte der Dokumente, die zu lesen sind.
- Während der Arbeit laufen nur die betroffenen Tests, der volle Lauf einmal vor der Übergabe.

- Verteile die Einträge an die zuständigen Rollen. Verschiedene Dateibereiche parallel, derselbe Bereich nacheinander.
- Jeder Auftrag enthält: Backlog-ID, Ziel, Akzeptanzkriterien, zu lesende Dokumente, betroffene Dateien, erwartete Rückmeldung.
- Setze den Status der Einträge im Backlog auf „in Arbeit".

## 4. Prüfen und zusammenführen

Für jede fertige Entwickleraufgabe:

1. Prüfung nach der Stufe des Pakets (`docs/team/arbeitsregeln.md`, „Prüfen nach Risiko"): gründlich und normal durch den **code-reviewer**, leicht durch Tests und den Blick des Leads aufs Bild, reine Dokumente ohne Prüfung.
2. Bei „Nachbessern": zurück an denselben Entwickler mit der Liste. Höchstens zwei Runden, danach den Eintrag kleiner schneiden lassen.
3. Bei „Freigegeben": zusammenführen, alle Tests ausführen.

## 5. Probierstand und Rückmeldung

Sobald das Neue spielbar ist und der automatische Komplettlauf grün ist, veröffentlicht **build-release** einen Probierstand (Version `<nächste Version>-probe.<N>`, im `CHANGELOG.md` als Probierstand gekennzeichnet). Der Lead nennt dem Stakeholder zwei, drei gezielte Fragen. Seine Rückmeldung entscheidet: passt, nachbessern oder eine höhere Teststufe. Die Schritte 4 (Review) und 5a (Gesamttest) laufen nur, wenn der Testplan oder dieser Beschluss sie vorsieht.

## 5a. Gesamttest (nur laut Testplan)

1. **qa-tester** prüft den zusammengeführten Stand.
2. Blockierende Befunde gehen sofort an die zuständige Rolle, danach erneut Review und QA.
3. Störende und kosmetische Befunde werden Backlog-Einträge.
4. Bei neuen Mechaniken oder Leveln: **spielspass-analyst** misst gegen die Zielwerte.

## 6. Ausliefern

1. **build-release** baut, vergibt die Version und hält sie mit Commit in `CHANGELOG.md` fest.
2. Setze erledigte Einträge im Backlog auf „erledigt" mit der Version.

## 7. Bericht

Vor dem Bericht: **architekt** gleicht die Architektur einmal an das Gebaute an, **product-owner** lagert erledigte Einträge nach `docs/backlog-erledigt.md` aus.

Vervollständige `docs/sprints/sprint-<NNN>.md`: was fertig wurde, was nicht und warum, Befunde, Modell-Eskalationen, Lehren für das Team.
Folgt aus einer Lehre eine dauerhafte Regel, trage sie in `docs/team/arbeitsregeln.md` oder die Rollendatei ein.

Sage dem Stakeholder dann, kurz und ohne Fachjargon:

- was sich im Spiel geändert hat,
- wie er den Build startet,
- worauf er beim Anspielen achten soll (Hinweise des Analysten),
- was als Nächstes geplant ist.

## Meldungen an den Stakeholder während des Sprints

Nur, wenn es etwas zu sehen gibt (Bild, spielbarer Zwischenstand), wenn eine Entscheidung von ihm gebraucht wird, und am Sprintende. Zwischenschritte stehen in den Notizen des Sprintberichts.

## Wenn etwas schiefgeht

- Wird das Sprintziel nicht erreicht, liefere den letzten funktionierenden Stand und sage offen, was fehlt.
- Niemals Tests abschalten oder Prüfungen überspringen, um den Sprint abzuschließen.
- Läuft der Sprint unbeaufsichtigt und braucht eine Entscheidung des Stakeholders: alles Vorbereitende erledigen, die Frage im Bericht festhalten, dort stoppen.
