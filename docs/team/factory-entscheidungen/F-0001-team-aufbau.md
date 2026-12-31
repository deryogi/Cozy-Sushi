# F-0001 Aufbau des Agententeams

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: Stakeholder und Lead

## Kontext

Das Spiel soll über Wochen und Monate von einem KI-Agententeam entwickelt werden.
Der Stakeholder gibt in unregelmäßigen Abständen Anweisungen, oft vom Handy aus.

## Entscheidung

- Das Team besteht aus Subagenten, die eine Hauptsitzung (der Lead) pro Arbeitsrunde startet. Die Agenten laufen nicht dauerhaft.
- Das Repo ist das Gedächtnis: Rollen, Regeln, Backlog, Design, Architektur, Entscheidungen und Sprintberichte liegen als Dateien vor.
- Zwölf Rollen mit getrennten Dateibereichen und je eigenem Modell (siehe `docs/team/rollen.md` und `docs/team/modelle.md`).
- Der Lead übernimmt die Scrum-Master-Funktion. Es gibt dafür keinen eigenen Agenten.
- Gearbeitet wird in Sprints auf Zuruf. Ein fester Takt per geplanter Aufgabe ist später möglich.

## Alternativen

- **Experimentelle „Agent Teams" in Claude Code** (Teammitglieder schreiben sich direkt): verworfen, weil das Feature laut Dokumentation Schwächen beim Wiederaufnehmen von Sitzungen hat. Für ein Projekt mit langen Pausen ist das der falsche Schwerpunkt.
- **Ein einzelner Agent ohne Rollen:** für einen Prototyp schneller, verliert aber bei wachsendem Projekt die unabhängige Prüfung und die getrennten Zuständigkeiten.
- **Eigener Scrum-Master-Agent:** würde nur Nachrichten zwischen Lead und Team weiterreichen.

## Folgen

- Einfacher: Jede Sitzung kann nahtlos weitermachen, auch nach Wochen und auf einem anderen Gerät.
- Schwieriger: Dokumente müssen diszipliniert gepflegt werden. Veraltete Doku führt das Team in die Irre.
- Überholt wäre die Entscheidung, wenn dauerhaft laufende Teams stabil verfügbar werden oder das Projekt so klein bleibt, dass die Rollen mehr kosten als nützen.
