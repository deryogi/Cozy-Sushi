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
Die nächste freie Nummer ist **FA-009**.

## Einträge

### FA-008 · 2027-01-01 · für alle
- Was: Testen in drei Stufen nach Aufwand, Testplan je Sprint, Probierstand. Stufe 1 (Tests des Entwicklers am Feature, sein eigener Blick, ein automatischer Komplettlauf vor jeder Veröffentlichung) läuft immer; danach bekommt der Stakeholder einen Probierstand. Stufe 2 (gezieltes Review, Sonderfälle) nur, wenn seine Rückmeldung es nahelegt. Stufe 3 (gründliches Review, Gesamttest, Analyse des Spielgefühls) nur auf gemeinsamen Beschluss; der Lead schlägt sie vor, wenn etwas nicht nachträglich reparierbar ist. Der Gesamttest am Sprintende ist keine Pflicht mehr. Geht über FA-007 (Prüfen nach Risiko) hinaus und ersetzt dessen Grundsatz, dass jedes Code-Paket ein Review bekommt.
- Anlass: Sprint 3. Der Stakeholder (E-047, E-048): Qualität gut, Tempo „sehr ernüchternd"; „Statt selber auswendig alles dreifach abzusichern"; „Du gibst mir erstmal eine Testversion mit den billigen basic tests. Ich feedbacke Qualität. Damit entscheiden wir, ob wir weitere Tests fahren". Erster Probierstand: 0.3.0-probe.1, veröffentlicht vor dem Gesamttest.
- Auf Probe wie FA-007; der Stakeholder dreht den Testplan je Sprint hoch oder herunter.
- Für build-release gelernt: Vorab-Version `-probe.N` vorher gegen Tests abgleichen, die eine feste Form der Version erwarten; Nachsehen auf der Seite braucht rund 2 Minuten.
- Dateien: docs/team/arbeitsregeln.md, .claude/skills/sprint/SKILL.md, .claude/agents/build-release.md (Abschnitt „Probierstand")
- Zurückgemeldet: nein (erst nach Bewährung)

### FA-007 · 2027-01-01 · für alle
- Was: Der Ablauf wird schlanker, in acht Punkten. (1) Ein Paket je Rolle und Sprintziel statt vieler kleiner Einträge. (2) Prüfen nach Risiko in vier Stufen: gründlich (Regeln, Spielstand, Verträge, Eingabe, schwer Umkehrbares), normal (übriger Code), leicht (Modelle, Aussehen, Texte: Tests und Blick des Leads aufs Bild, kein code-reviewer), ohne (Dokumente). (3) Der volle Testlauf einmal durch den Entwickler vor der Übergabe und einmal durch den Lead nach dem Zusammenführen; wer prüft, führt nur betroffene Tests aus. (4) Zuerst der durchgehende Faden: Am Sprintanfang werden die Teile dünn verbunden, sodass das Neue im laufenden Spiel zu sehen ist. (5) Berichte höchstens etwa 25 Zeilen; die Architektur wird einmal am Sprintende nachgezogen (Verträge sofort); Stände stehen nur im Backlog. (6) Meldungen an den Stakeholder nur bei Sichtbarem, bei Entscheidungen und am Sprintende. (7) Dokumente klein halten: Aufträge nennen Abschnitte statt ganzer Dokumente, erledigte Backlog-Einträge wandern nach `docs/backlog-erledigt.md`, Dokumente über etwa 400 Zeilen werden nach Bereichen geteilt. (8) Während der Arbeit laufen nur die betroffenen Tests.
- Anlass: Sprint 3. Der Stakeholder fragte: „Auch wenn vermutlich die Qualität stimmt - können wir den Prozess schlanker gestalten nach allem was wir bisher wissen?" Befund: Jedes Paket wurde dreimal voll getestet (Entwickler, Reviewer, Lead) und staute sich an der Sperre für Browserläufe; die Reviews kosteten grob ein Viertel des Verbrauchs, eines von drei fand nichts; das Sprintziel war in rund 20 Einträge geschnitten, jeder mit Auftrag, Bericht und Prüfung; zu sehen war im Spiel erst am Ende etwas; jede Rolle las vor jeder Aufgabe Architektur (834 Zeilen), Design (1253) und Backlog (1664). Der Stakeholder hat die acht Punkte bestätigt („Ja wende die Änderungen an").
- Auf Probe: Der Stakeholder: „Wir schauen und wenn das geil ist ziehen wir es hoch ins template, wenn nicht, machen wir es wieder rückgängig." Die Änderung steht in einem einzigen Commit und lässt sich mit `git revert` zurücknehmen. Ab sofort gelten 2, 3, 6 und 8; 1, 4, 5 und 7 greifen ab Sprint 4 (das Auslagern und Teilen der Dokumente zum Abschluss von Sprint 3).
- Worauf wir schauen: Verbrauch und Dauer von Sprint 4 gegen Sprint 3; wie viele Fehler erst im Gesamttest oder beim Stakeholder auffallen, die ein volles Review gefunden hätte.
- Dateien: docs/team/arbeitsregeln.md, .claude/skills/sprint/SKILL.md, CLAUDE.md, .claude/agents/code-reviewer.md
- Zurückgemeldet: nein (erst nach Bewährung in Sprint 4)

### FA-006 · 2027-01-01 · für alle
- Was: Neue Regel unter „Code": „Nichts zum Wegwerfen." Es wird nichts gebaut, was absehbar wieder ausgebaut werden muss, auch nicht als Übergang für eine Zwischenversion. Fehlt einer Version noch ein Teil, zeigt sie weniger, nicht etwas anderes.
- Anlass: Sprint 3. In der ersten Version mit Sushi-Machen bestellt noch kein Gast; nach zwei Nigiri ist die Ablage voll. Der Lead hatte als Übergang ein Leeren per Tipp vorgeschlagen, das mit dem Bedienen im nächsten Sprint wieder entfallen wäre. Der Stakeholder hat das abgelehnt (E-046: „Du brauchst keine Funktionalität bauen, die wir dann rückbauen müssen. … Wenn's Brett voll ist, ist's voll").
- Vorschlag für die Vorlage:
  - In `docs/team/arbeitsregeln.md` unter „Code", nach „Nichts Halbes": „**Nichts zum Wegwerfen.** Es wird nichts gebaut, was absehbar wieder ausgebaut werden muss, auch nicht als Übergang für eine Zwischenversion. Fehlt einer Version noch ein Teil, zeigt sie weniger, nicht etwas anderes."
  - Im Ablauf `sprint`, Schritt „Planen": Schlägt eine Rolle für eine Zwischenversion eine Übergangsregel vor, fragt der Lead, ob sie im Endstand bleibt; wenn nicht, wird sie nicht gebaut.
- Reife: neu, noch kein Sprint damit abgeschlossen. Nicht zurückmelden, bevor Sprint 3 und 4 gezeigt haben, ob die Regel bei Zwischenständen trägt.
- Dateien: docs/team/arbeitsregeln.md
- Zurückgemeldet: nein

### FA-005 · 2027-01-01 · für alle
- Was: Zwei neue Regeln unter „Tests": Testläufe, die einen Browser starten, laufen nie gleichzeitig; der Lead gibt in jedem Auftrag den Befehl mit, der auf eine gemeinsame Sperre wartet (hier `flock /tmp/cozy-sushi-tests.lock npm --prefix game run pruefen`). Ein Test, der an einer Zeitüberschreitung scheitert, wird zuerst allein wiederholt.
- Anlass: Sprint 2. Fünf Rollen arbeiteten gleichzeitig in eigenen Arbeitskopien und ließen jeweils alle Tests laufen. Die Umgebung hat 2 Kerne: Die Last stieg auf über 40, Browsertests scheiterten reihenweise an Wartezeiten (bis zu 9 von 12), und das System beendete wegen Speichermangel einen Chrome-Prozess. Kein einziger dieser Fehlschläge lag an einer Änderung. Der Stakeholder hat gefragt, ob das an die Factory zurückgemeldet werden soll.
- Vorschlag für die Vorlage:
  - In `docs/team/arbeitsregeln.md` unter „Tests": „Testläufe, die viel Rechenleistung brauchen (etwa mit Browser oder Engine), laufen nie gleichzeitig: Mehrere Rollen arbeiten zwar parallel, aber auf derselben Maschine. Der Lead gibt in jedem Auftrag den Befehl mit, der von selbst wartet, bis kein anderer Testlauf mehr läuft. Der Befehl steht in `docs/architektur.md`." und „Scheitert ein Test an einer Zeitüberschreitung, wird er zuerst allein wiederholt, bevor jemand daraus einen Fehler ableitet. Beides wird gemeldet."
  - Im Ablauf `kickoff`: Der architekt nennt zusammen mit den Testbefehlen auch den Befehl, der Testläufe nacheinander ausführt (gemeinsame Sperre), und trägt ihn in die Architektur ein.
  - Im Ablauf `sprint`, Schritt „Bauen": ein Satz, dass parallele Rollen dieselbe Maschine teilen und der Lead den Sperrbefehl in jeden Auftrag schreibt.
- Reife: Die Regel ist jünger als ein Sprint; nach dem Ablauf `factory-rueckmelden` wäre sie zurückzustellen. Sie ist auf ausdrücklichen Wunsch des Stakeholders schon jetzt vorgeschlagen. Beleg bisher: Seit die Sperre gilt, liefen fünf vollständige Testläufe bei paralleler Arbeit in einem Durchgang grün (Hauptzweig zweimal, drei Arbeitskopien); davor scheiterten sechs Läufe an Wartezeiten.
- Dateien: docs/team/arbeitsregeln.md
- Zurückgemeldet: vorgeschlagen

### FA-004 · 2026-12-31 · für alle
- Was: Neue Regel unter „Fertig heißt": Kann ein Kriterium nur der Stakeholder an seinem eigenen Gerät belegen, bleibt der Eintrag nach der Veröffentlichung offen mit dem Vermerk „gebaut, wartet auf den Stakeholder" und hält den nächsten Sprint nicht auf. build-release führt solche Einträge im `CHANGELOG.md` in einer eigenen Zeile statt unter den erledigten.
- Anlass: Sprint 1. B-001 und B-002 waren gebaut und veröffentlicht, aber ob die Theke auf dem Handy des Stakeholders erscheint und hochkant bleibt, konnte das Team nicht belegen. Das CHANGELOG nannte beide trotzdem als erledigt, das Backlog führte sie als offen.
- Vorschlag für die Vorlage:
  - In `docs/team/arbeitsregeln.md` nach der Liste „Fertig heißt": „Kann ein Kriterium nur der Stakeholder an seinem eigenen Gerät belegen, bleibt der Eintrag nach der Veröffentlichung offen, mit dem Vermerk ‚gebaut, wartet auf den Stakeholder' und der genauen Frage an ihn. Ein solcher Eintrag hält den nächsten Sprint nicht auf. In der Änderungsliste steht er getrennt von den erledigten Einträgen."
  - In `.claude/agents/build-release.md`, beim Schritt zur Änderungsliste: „Einträge, die gebaut sind, aber noch auf die Rückmeldung des Stakeholders warten (der Lead nennt sie dir), stehen in einer eigenen Zeile ‚Gebaut, wartet auf Rückmeldung', nicht unter den erledigten."
- Reife: einmal vollständig durchlaufen. Zwei Einträge aus Sprint 1 standen so offen und wurden geschlossen, nachdem der Stakeholder am Handy bestätigt hatte; in Sprint 2 gilt es für einen weiteren.
- Dateien: docs/team/arbeitsregeln.md, .claude/agents/build-release.md
- Zurückgemeldet: vorgeschlagen

### FA-003 · 2026-12-31 · für alle
- Was: Die Übersicht in `docs/team/rollen.md` nennt jetzt zwei Schreibrechte, die bisher nur in den Rollendateien standen: Der product-owner setzt im Stakeholder-Eingang Status und „Daraus wurde", der spielspass-analyst legt seine Berichte in `docs/sprints/` ab.
- Anlass: Planrunde vor Sprint 1. Der architekt hat beim Abgleich von Architektur, Rollenübersicht und Rollendateien diese beiden Lücken gefunden. Sie stammen aus der Vorlage.
- Vorschlag für die Vorlage: In der Tabelle von `docs/team/rollen.md` steht beim product-owner unter „Schreibt in" zusätzlich „in `docs/stakeholder/eingang.md` nur Status und ‚Daraus wurde'", beim spielspass-analyst zusätzlich „eigene Berichte in `docs/sprints/`". Beides steht in der Vorlage schon in den Rollendateien, nur nicht in der Übersicht.
- Reife: seit der Planrunde vor Sprint 1 in Gebrauch, nicht nachgebessert.
- Dateien: docs/team/rollen.md
- Zurückgemeldet: vorgeschlagen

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
