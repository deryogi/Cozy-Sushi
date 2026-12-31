# F-0002 Eine Vorlage, pro Projekt eine eigene Kopie

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: Stakeholder und Lead

## Kontext

Die Factory soll wiederverwendbar sein und über die Zeit besser werden. Später sollen zwei oder drei Projekte
parallel laufen können. Ein Projekt soll wahlweise von der Ausgangs-Factory oder von der gereiften Factory
eines anderen Projekts starten können.

## Entscheidung

- Es gibt ein Vorlagen-Repo, das nur die Factory enthält und versioniert wird.
- Jedes Projekt lebt in einem eigenen Repo mit einer eigenen Kopie der Factory und seinem Spiel.
- Ein Projekt darf seine Factory frei anpassen und protokolliert das, markiert als „nur hier" oder „für alle".
- Nichts wandert automatisch. Projekte bereiten Vorschläge auf, übernommen werden sie im Chat der Vorlage nach Besprechung mit dem Stakeholder. Projekte holen Neuerungen der Vorlage nur auf Zuruf.
- Factory-Dateien und Projekt-Dateien sind getrennt aufgelistet, damit eine Factory ohne ihr Spiel kopiert werden kann.

## Alternativen

- **Eine gemeinsame Factory für alle Projekte:** verworfen. Jeder Zuschnitt für ein Spiel würde alle anderen verändern,
  und eine misslungene Regeländerung träfe alle Projekte zugleich. Zudem hängt jede Arbeitssitzung an einem Repo.
- **Factory als eingebundenes Unter-Repo:** technisch möglich, aber für einen Stakeholder, der nicht programmiert, schwer zu durchschauen und fehleranfällig.

## Folgen

- Einfacher: Projekte sind unabhängig, Experimente an der Factory sind gefahrlos.
- Schwieriger: Kopien laufen auseinander. Verbesserungen kommen nur an, wenn jemand sie holt.
- Überholt wäre die Entscheidung, wenn die Projekte ihre Factory kaum je anpassen. Dann wäre eine gemeinsame Factory weniger Pflegeaufwand.
