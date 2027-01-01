# Arbeitsregeln

Diese Regeln gelten für alle Rollen. Sie sind der Grund, warum das Projekt auch nach Monaten noch änderbar bleibt.

## Fertig heißt

Ein Backlog-Eintrag ist erst erledigt, wenn alles davon zutrifft:

- [ ] Jedes Akzeptanzkriterium ist erfüllt und im laufenden Spiel oder per Test belegt.
- [ ] Es gibt Tests, die fehlschlagen würden, wenn die Funktion kaputtgeht.
- [ ] Alle bestehenden Tests sind grün.
- [ ] Die Tests der Stufe, die der Testplan des Sprints vorsieht, sind bestanden (siehe „Testen in Stufen").
- [ ] Zahlenwerte und Texte liegen in den Datendateien.
- [ ] Das Design-Dokument stimmt mit dem Gebauten überein. Die Architektur wird spätestens am Sprintende nachgezogen.
- [ ] Die Änderung ist committet, mit der Backlog-ID in der Commit-Nachricht.

Kann ein Kriterium nur der Stakeholder an seinem eigenen Gerät belegen (etwa: Bild erscheint auf seinem Handy, gefällt ihm), bleibt der Eintrag nach der Veröffentlichung offen, mit dem Vermerk „gebaut, wartet auf den Stakeholder" und der genauen Frage an ihn.
Ein solcher Eintrag hält den nächsten Sprint nicht auf. Im `CHANGELOG.md` steht er getrennt von den erledigten Einträgen.

## Testen in Stufen, Testplan je Sprint

Grundsatz des Stakeholders (E-048): neue Features effizient bauen; getestet wird nur, wo eine Änderung sinnvollerweise Seiteneffekte haben kann; Aussehen und Gefühl prüft, wer das Feature baut, am Feature selbst, nicht am ganzen Spiel.

| Stufe | Was | Wann |
|---|---|---|
| 1, billig | Tests, die der Entwickler zu seinem Feature schreibt; sein eigener Blick auf das Feature im Spiel; ein automatischer Komplettlauf vor jeder Veröffentlichung | immer; danach geht ein **Probierstand** an den Stakeholder |
| 2, mittel | gezieltes Review des Bereichs, den die Rückmeldung des Stakeholders nahelegt; Sonderfälle (App-Wechsel, Drehen, langsames Gerät) | nur, wenn seine Rückmeldung es nahelegt |
| 3, teuer | gründliches Review mit Gegenproben, Gesamttest des ganzen Spiels, Analyse von Spielgefühl und Balance | nur auf gemeinsamen Beschluss |

- Zu Beginn jedes Sprints schlägt der Lead dem Stakeholder den **Testplan** in zwei, drei Zeilen vor (welche Stufe wofür); der Stakeholder dreht ihn hoch oder herunter.
- Ablauf: bauen, Stufe 1, Probierstand, Rückmeldung des Stakeholders. Danach entscheiden beide: passt, nachbessern oder höhere Stufe.
- Der Lead schlägt von sich aus Stufe 3 vor, bevor etwas veröffentlicht wird, das sich nachträglich nicht reparieren lässt (etwa Speichern und Laden von Spielständen).
- Größere Fragen zum Aussehen gehen an den Stakeholder statt in interne Analysen.
- Die Tabelle „Prüfen nach Risiko" unten beschreibt, wie ein Review der Stufen 2 und 3 zugeschnitten wird.

## Prüfen nach Risiko

Nicht jede Änderung braucht dieselbe Prüfung. Der Lead ordnet jedes Paket einer Stufe zu und nennt sie im Auftrag.

| Stufe | Was | Prüfung |
|---|---|---|
| Gründlich | Spielregeln, Spielstand, Schemata und Verträge zwischen Modulen, Speichern und Laden, Eingabe, alles, was später schwer umkehrbar ist | Review durch den code-reviewer mit eigenen Gegenproben (Fehler einbauen, Test muss rot werden) |
| Normal | übriger Code: Ansicht, Oberfläche, Werkzeuge | ein Review je Paket: Code lesen, betroffene Tests ausführen, Gegenproben nur an heiklen Stellen |
| Leicht | Modelle, Farben, Effekte, Texte, Daten ohne Wirkung auf Regeln | Tests grün, und der Lead sieht sich das gerenderte Bild an. Kein code-reviewer |
| Ohne | reine Dokumente | keine Prüfung, der Lead führt zusammen |

Im Zweifel gilt die höhere Stufe. Was die leichte Stufe übersieht, fängt der Gesamttest am Sprintende oder der Stakeholder beim Anspielen; das ist der bewusste Preis.

## Aufträge und Berichte

- **Ein Paket je Rolle und Sprintziel.** Was eine Rolle für ein Sprintziel baut, ist ein Auftrag mit einem Bericht und einer Prüfung, nicht viele kleine. Geteilt wird nur, wenn ein anderer auf ein Teilstück wartet.
- **Zuerst der durchgehende Faden.** Am Anfang eines Sprints werden die Teile dünn miteinander verbunden, sodass das Neue im laufenden Spiel zu sehen ist, auch wenn es noch wenig kann. Danach wird es gefüllt. So fallen Fehler im Zusammenspiel früh auf, und der Stakeholder sieht früh etwas.
- **Nur lesen, was die Aufgabe braucht.** Der Auftrag nennt die Abschnitte der Dokumente, nicht die ganzen Dokumente.
- **Kurze Berichte.** Ein Bericht hat höchstens etwa 25 Zeilen: Ergebnis, Belege, Abweichungen vom Auftrag, Offenes für andere Rollen. Einzelheiten stehen im Commit und in den Tests.

## Code

- **Modulgrenzen einhalten.** Zugriff auf andere Bereiche nur über deren öffentliche Schnittstellen.
- **Inhalte sind Daten.** Level, Gegner, Gegenstände, Balancing und Texte stehen in Datendateien mit Schema, nicht im Code.
- **Einfach vor clever.** Keine Abstraktion, bevor es einen zweiten Anwendungsfall gibt.
- **Nichts Halbes.** Kein auskommentierter Code, keine leeren Funktionen „für später", keine abgeschalteten Tests.
- **Nichts zum Wegwerfen.** Es wird nichts gebaut, was absehbar wieder ausgebaut werden muss, auch nicht als Übergang für eine Zwischenversion. Fehlt einer Version noch ein Teil, zeigt sie weniger, nicht etwas anderes (Stakeholder, E-046).
- **Erst lesen, dann ändern.** Wer ein Modul anfasst, liest es vorher und folgt dem vorhandenen Stil.

## Tests

- Jede Mechanik hat Tests für ihre Regeln. Jeder behobene Fehler bekommt einen Test, der ihn künftig erkennt.
- Tests laufen per Kommandozeile ohne Bildschirm. Der Befehl steht in `docs/architektur.md`.
- Ein Test wird nie gelockert oder abgeschaltet, damit etwas durchgeht. Ist der Test falsch, wird das im Review begründet.
- Während der Arbeit laufen nur die Tests, die die Änderung betrifft. Den vollen Lauf macht der Entwickler einmal vor der Übergabe und der Lead einmal nach dem Zusammenführen. Wer prüft, führt nur die betroffenen Tests aus.
- Testläufe, die einen Browser starten, laufen nie gleichzeitig: Mehrere Rollen arbeiten zwar parallel, aber auf derselben Maschine. Der Lead gibt in jedem Auftrag den Befehl mit, der von selbst wartet, bis kein anderer Testlauf mehr läuft. In diesem Projekt: `flock /tmp/cozy-sushi-tests.lock npm --prefix game run pruefen`.
- Scheitert ein Test an einer Zeitüberschreitung, wird er zuerst allein wiederholt, bevor jemand daraus einen Fehler ableitet. Beides wird gemeldet.

## Versionsverwaltung

- Kleine Commits, je ein Thema, Nachricht im Format `<Backlog-ID>: <was sich ändert>`.
- Der Hauptzweig ist immer lauffähig. Entwickler arbeiten in eigenen Arbeitskopien, zusammengeführt wird nach der Freigabe.
- Jeder Sprint endet mit einer Version, deren Commit-Kennung in `CHANGELOG.md` steht. So ist jeder frühere Stand wiederherstellbar.
- Git-Tags sind kein Ersatz dafür: Nicht jede Arbeitsumgebung darf Tags übertragen. Wo es geht, wird zusätzlich der Tag `v<Version>` gesetzt.

## Dokumente

- Das Repo ist das Gedächtnis. Wissen, das nur in einer Sitzung existiert, ist verloren.
- Entscheidungen mit Langzeitfolgen stehen in `docs/entscheidungen/`, mit Begründung und verworfenen Alternativen.
- Dokumente beschreiben den Ist-Zustand. Pläne und Ideen stehen im Backlog oder sind klar als solche markiert.
- Der Stand einer Arbeit („in Arbeit", „in Prüfung", „noch offen bei …") steht nur im Backlog, nicht in Architektur oder Design. Sonst muss jedes Dokument nach jedem Schritt nachgezogen werden.
- Die Architektur wird einmal am Sprintende an das Gebaute angeglichen, außer ein Vertrag zwischen Modulen ändert sich: Der wird sofort festgehalten.
- Dokumente bleiben klein genug, dass eine Rolle nur ihren Teil lesen muss. Erledigte Backlog-Einträge wandern am Sprintende nach `docs/backlog-erledigt.md`. Wächst ein Dokument über etwa 400 Zeilen, wird es nach Bereichen geteilt.

## Ehrlichkeit

- Wer etwas nicht prüfen konnte, sagt das, statt es als geprüft zu melden.
- Wer eine Annahme treffen musste, nennt sie.
- Ein nicht erreichtes Sprintziel wird als solches berichtet, mit Grund.
