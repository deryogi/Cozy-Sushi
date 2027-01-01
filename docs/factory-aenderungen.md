# Änderungen an der Factory in diesem Projekt

Jede Änderung an einer Factory-Datei (Liste in `FACTORY.md`) bekommt hier einen Eintrag. Neueste oben.
Was „für alle" gilt, kann der Vorlage vorgeschlagen werden. Übernommen wird dort, nach Besprechung mit dem Stakeholder.

## Format

```
### FA-003 · 2027-02-10 · für alle
- Was: Der code-reviewer prüft zusätzlich, ob neue Datendateien dem Schema entsprechen.
- Anlass: In Sprint 4 und 6 kamen fehlerhafte Leveldateien erst in der QA auf.
- Dateien: .claude/agents/code-reviewer.md
- Zurückgemeldet: nein | vorgeschlagen | ja (Vorlage 1.2) | abgelehnt | zurückgestellt
```

Markierung: **nur hier** (Zuschnitt auf dieses Spiel) oder **für alle** (würde jedem Projekt nützen).
Die nächste freie Nummer ist **FA-006**.

## Einträge

### FA-005 · 2027-01-01 · für alle
- Was: Zwei neue Regeln unter „Tests": Testläufe, die einen Browser starten, laufen nie gleichzeitig; der Lead gibt in jedem Auftrag den Befehl mit, der auf eine gemeinsame Sperre wartet (hier `flock /tmp/cozy-sushi-tests.lock npm --prefix game run pruefen`). Ein Test, der an einer Zeitüberschreitung scheitert, wird zuerst allein wiederholt.
- Anlass: Sprint 2. Fünf Rollen arbeiteten gleichzeitig in eigenen Arbeitskopien und ließen jeweils alle Tests laufen. Die Umgebung hat 2 Kerne: Die Last stieg auf über 40, Browsertests scheiterten reihenweise an Wartezeiten (bis zu 9 von 12), und das System beendete wegen Speichermangel einen Chrome-Prozess. Kein einziger dieser Fehlschläge lag an einer Änderung. Der Stakeholder hat gefragt, ob das an die Factory zurückgemeldet werden soll.
- Für die Vorlage (Vorschlag, dort zu besprechen): Die Regel gehört allgemein gefasst in `docs/team/arbeitsregeln.md` der Vorlage, der konkrete Befehl in den Kickoff (der architekt nennt ihn zusammen mit den Testbefehlen in der Architektur), und der Ablauf `sprint` sollte im Schritt „Bauen" daran erinnern, dass parallele Rollen dieselbe Maschine teilen.
- Dateien: docs/team/arbeitsregeln.md
- Zurückgemeldet: nein

### FA-004 · 2026-12-31 · für alle
- Was: Neue Regel unter „Fertig heißt": Kann ein Kriterium nur der Stakeholder an seinem eigenen Gerät belegen, bleibt der Eintrag nach der Veröffentlichung offen mit dem Vermerk „gebaut, wartet auf den Stakeholder" und hält den nächsten Sprint nicht auf. build-release führt solche Einträge im `CHANGELOG.md` in einer eigenen Zeile statt unter den erledigten.
- Anlass: Sprint 1. B-001 und B-002 waren gebaut und veröffentlicht, aber ob die Theke auf dem Handy des Stakeholders erscheint und hochkant bleibt, konnte das Team nicht belegen. Das CHANGELOG nannte beide trotzdem als erledigt, das Backlog führte sie als offen.
- Dateien: docs/team/arbeitsregeln.md, .claude/agents/build-release.md
- Zurückgemeldet: nein

### FA-003 · 2026-12-31 · für alle
- Was: Die Übersicht in `docs/team/rollen.md` nennt jetzt zwei Schreibrechte, die bisher nur in den Rollendateien standen: Der product-owner setzt im Stakeholder-Eingang Status und „Daraus wurde", der spielspass-analyst legt seine Berichte in `docs/sprints/` ab.
- Anlass: Planrunde vor Sprint 1. Der architekt hat beim Abgleich von Architektur, Rollenübersicht und Rollendateien diese beiden Lücken gefunden. Sie stammen aus der Vorlage.
- Dateien: docs/team/rollen.md
- Zurückgemeldet: nein

### FA-002 · 2026-12-31 · nur hier
- Was: Ablauf von build-release an Technik und Auslieferung angepasst. Die Version wird zuerst in `game/package.json` und `game/package-lock.json` eingetragen, weil das Spiel sie anzeigt. Gebaut und geprüft wird mit `npm --prefix game run pruefen`. Neu ist Schritt 6: Jede Version wird auf dem Zweig `gh-pages` veröffentlicht.
- Anlass: Kickoff. Entscheidung 0005 (Weg aufs Handy), vom Stakeholder freigegeben in E-005.
- Dateien: .claude/agents/build-release.md
- Zurückgemeldet: nein

### FA-001 · 2026-12-31 · nur hier
- Was: Dateibereiche der Rollen an die gewählte Technik angepasst (Browserspiel mit three.js und TypeScript). Neu verteilt: Schemata und Test der Modulgrenzen beim architekt; Licht, Material, Effekte und Klang beim technical-artist; 3D-Darstellung der Handgriffe beim gameplay-entwickler; Fingereingabe im Engine-Bereich statt beim ui-entwickler; Rezepte, Zutaten und Balancing als Datendateien beim game-designer. Der level-designer ruht, weil das Spiel keine Level hat. Die Rolle bleibt bestehen.
- Anlass: Kickoff Schritt 3, Empfehlung des architekt nach der Technikwahl (Entscheidungen 0001 bis 0006, Tabelle in `docs/architektur.md`).
- Dateien: .claude/agents/architekt.md, .claude/agents/engine-entwickler.md, .claude/agents/technical-artist.md, .claude/agents/gameplay-entwickler.md, .claude/agents/ui-entwickler.md, .claude/agents/game-designer.md, .claude/agents/level-designer.md, .claude/agents/qa-tester.md, .claude/agents/build-release.md, docs/team/rollen.md
- Zurückgemeldet: nein
