# Sprint 001

- Datum: 2026-12-31
- Art: normal
- Version: v0.1.0
- Roadmap-Phase: 1 (Prototyp)

## Ziel

Du öffnest die neue Sushi-Theke mit zwei Hockern auf deinem Android-Handy und sagst uns, ob dir das Bild dort gefällt.

In diesem Stand bewegt sich noch nichts. Ob es flüssig läuft, beurteilt der Stakeholder ab Sprint 2 (E-020).
Am Arbeitsplatz belegt der Bild-Befehl, dass die Szene sparsam genug ist.

## Plan

Vom Stakeholder gestartet am 2026-12-31 („Ja, Sprint 1 starten!"). Zuschnitt des product-owner aus der Planrunde.

| Eintrag | Rolle | Läuft parallel zu | Ergebnis |
|---|---|---|---|
| B-060 Schema für die neue Theke und die entschärften Handgriffe | architekt | B-062, B-004, B-064 | erledigt, eine Nachbesserung am Architektur-Dokument |
| B-062 Spielstand für beliebig viele Hocker und die neuen Handgriffe | gameplay-entwickler | B-060, B-004, B-064 | erledigt |
| B-004 Schneidebrett oder Lack | game-designer | B-060, B-062, B-064 | erledigt: direkt auf dem Lack, Brett nur bei N1 und M5 |
| B-064 Ein gemeinsames Material für alle Voxel | technical-artist | B-060, B-062, B-004 | erledigt |
| B-061 Datendateien nachziehen | game-designer | B-063 | erledigt |
| B-063 Palette: Glanzwölbung je Farbe | technical-artist | B-061 | erledigt |
| B-003 Die Theke braucht weniger Rechenleistung | engine-entwickler | – | erledigt |
| B-065 Altes Material je Farbe entfernen | technical-artist | – | erledigt |
| B-005 Arbeits-Theke mit zwei Hockern, Lachsblock und Messer | technical-artist | – | erledigt, nach E-023 im Sprint nachgebessert |
| B-001 Startbild ist die Sushi-Theke im Hochformat | engine-entwickler | – | gebaut und veröffentlicht, wartet auf den Stakeholder |
| B-002 Die Theke aufs Handy bringen | build-release | – | gebaut und veröffentlicht, wartet auf den Stakeholder |
| ohne eigene ID: App-Symbole und Eintrag im Manifest | technical-artist, build-release | – | erledigt, im Sprint dazugenommen (gehört zu B-001) |

So wurde gearbeitet:

- **Eigene Arbeitskopien:** B-060 mit B-061, B-062, B-003 mit B-063 sowie B-065 mit B-005 und B-001 entstanden in eigenen Arbeitskopien und kamen erst nach der Freigabe des code-reviewer in den Hauptzweig.
- **Zwei Ausnahmen vom Dateibereich,** jeweils nur für einen Eintrag: Für B-003 durfte der engine-entwickler `game/src/ansicht/szene.ts` anfassen (Bereich des gameplay-entwicklers), weil der Umbau sonst nicht in einem Zug ging. Für B-065 durfte der technical-artist den Typ `Materialquelle` aus `game/src/engine/voxel.ts` und `game/src/engine/index.ts` entfernen.
- **Im Sprint dazugekommen:** die App-Symbole (ohne sie stuft Chrome das Spiel als nicht installierbar ein) und die Nachbesserung der Spiegelung nach der Rückmeldung E-023.

## Ergebnis

**Erreicht:**

- **Version 0.1.0 ist veröffentlicht** unter `https://deryogi.github.io/Cozy-Sushi/`. Der Lead hat nachgesehen, dass die Seite das Manifest dieser Version ausliefert.
- **Das Startbild ist die Theke am Abend:** zwei Hocker, links die Katze, rechts der Frosch, darüber zwei Laternen. Gäste und Laternen spiegeln sich im Lack, unter den Laternen liegen Lichtbahnen. Die untere Bildhälfte ist die freie Arbeitsfläche.
- **Modelle für Sprint 2 liegen bereit:** Hocker, Lachsblock, Messer und Schneidebrett.
- **Das Bild braucht deutlich weniger Rechenleistung:** Jedes Modell ist ein einziges Netz mit einem gemeinsamen Material. An der Szene `stil-referenz` gemessen: 51 statt 144 Zeichenaufrufe, 34.924 statt 146.272 Dreiecke, das Bild sieht gleich aus. Die Theke kommt auf 39 Zeichenaufrufe und 14.800 Dreiecke.
- **Regeln und Daten passen zur neuen Richtung:** Start mit zwei Hockern statt drei Plätzen, die entschärften Handgriffe, Schneidebrett nur bei den beiden Schneide-Handgriffen.
- **Das Spiel lässt sich als App installieren:** eigenes Symbol (Lachs-Nigiri mit Spiegelbild im Lack), Chrome stuft den Build als installierbar ein.
- **Tests:** 92 schnelle Tests und 11 Browsertests, alle grün (beim Kickoff 9 und 1).

**Nicht erreicht, und warum:**

- **Der zweite Teil des Sprintziels steht aus:** Ob die Theke auf dem Android-Handy des Stakeholders erscheint und ihm gefällt, kann nur er sagen. Das Team hat keinen Bildschirm und kein Handy.
- **B-001, Kriterium 3, ist nicht belegt:** Ob das Bild als installierte App hochkant bleibt, lässt sich ohne Handy nicht zeigen. Im normalen Browser dreht es sich mit. Ebenfalls nur am Handy zu sehen: ob Doppeltippen zoomt und Herunterziehen neu lädt.
- B-001 und B-002 bleiben deshalb im Backlog offen, mit dem Vermerk „wartet auf den Stakeholder". Sie halten Sprint 2 nicht auf.

## Prüfung

- **Review:** Jede Änderung am Spielcode ist vom code-reviewer freigegeben. Es gab eine Nachbesserungsrunde. Sie betraf nur das Architektur-Dokument zu B-060 (drei Stellen beschrieben den Spielstand noch mit genau drei Plätzen). Am Code gab es keine Nachbesserung.
  - Der code-reviewer hat in jeder Runde absichtlich Fehler eingebaut, um zu sehen, ob ein Test sie bemerkt: 8 von 8 bei B-064, 11 von 11 bei B-003 (dazu 400 Zufallsmodelle), 10 von 15 bei B-065, B-005 und B-001.
  - Von den fünf unbemerkten Fehlern deckt der Gesamttest inzwischen zwei ab (falsche Startszene, fehlende Gäste). Drei stehen im Backlog: Schneide des Messers neben der Achse (B-076), Tiefenwirkung im Shader aus und Verkleinerungsstufen aus (B-088).
  - Die Spiegelung der Gäste („tiefer Spiegel") ist ein Kunstgriff. Der Reviewer hält ihn für vertretbar, verlangt aber ein eigenes Feld im Schema vor der zweiten Spiegelfläche (B-084, B-085).
  - Ohne Code-Review, weil kein Spielcode: die App-Symbole im Manifest. Der Lead hat nachgesehen, dass der Commit nur drei Dateien ändert und die ausgelieferten Symbole bytegleich mit den erzeugten sind. Der Gesamttest prüft die Installierbarkeit.
- **QA:** auslieferbar, kein blockierender Befund. `pruefen` grün mit 92 schnellen Tests und 11 Browsertests, Dauer rund 2 min 20 s. Zwölf Gegenproben mit eingebautem Fehler schlugen jeweils fehl.
  - Neue Tests in `game/tests/`: richtige Startszene (Bildvergleich gegen die gerenderte Szene), kein Text vorab, Bild füllt das Fenster, Gesten scrollen und zoomen nicht, Build läuft im Unterordner `/Cozy-Sushi/`, installierbar laut Chrome, Symbole bytegleich, je Hocker der richtige Gast.
  - **Störend:** Nach Verlust des Grafikkontexts bleibt das Bild dunkel, bis man neu lädt (mittlere Helligkeit 32,7 statt 68,4). Android kann den Kontext beim App-Wechsel oder bei knappem Speicher entziehen. Steht als B-074 am Anfang von Sprint 2.
  - **Störend:** Die Anleitung in der README nannte noch Version 0.0.0 und nicht „Installieren statt Verknüpfung erstellen". Mit der Veröffentlichung berichtigt.
  - **Kosmetisch:** Im Querformat verbindet ein heller Streifen die beiden Laternenspiegelungen. Die Ränder der Laternenspiegelungen sind ausgefranst, die Lichtbahnen vergrößert quer gestreift (B-089).
  - **Nicht prüfbar ohne Handy:** Hochformat in der installierten App, Doppeltipp-Zoom, Neuladen durch Herunterziehen, und wie viel Rechenzeit der tiefe Spiegel dort kostet (25 statt 9 Bildproben je Punkt).
- **Spielspaß-Analyse:** nicht durchgeführt, in diesem Sprint kam keine Mechanik dazu.

## Für den Stakeholder

- **Neu im Spiel:** Beim Öffnen siehst du deine Theke am Abend mit zwei Hockern, Katze und Frosch und zwei Laternen. Gäste und Laternen spiegeln sich im Lack. Das Spiel hat ein eigenes App-Symbol. Zu spielen gibt es noch nichts, es bewegt sich auch noch nichts.
- **So startest du den Build:** Am Android-Handy in Chrome `https://deryogi.github.io/Cozy-Sushi/` öffnen. Im Menü (drei Punkte) „App installieren" oder „Zum Startbildschirm hinzufügen" wählen, nicht „Verknüpfung erstellen". Danach über das Symbol starten. Unten rechts muss v0.1.0 stehen. Ein früher angelegtes Symbol vorher entfernen.
- **Achte beim Anspielen auf:**
  - Erscheint das Bild, und gefallen dir Spiegelung und Leuchten?
  - Bleibt das Bild hochkant, wenn du die installierte App startest und das Handy drehst?
  - Sieht es nach einem App-Wechsel dunkler aus als vorher? Das ist ein bekannter Fehler (B-074). Ganz schließen und neu öffnen hilft.
  - Die untere Bildhälfte ist absichtlich leer, dort machst du ab Sprint 2 Sushi.
- **Offene Fragen an dich:**
  1. Gefallen dir die Theke (jetzt mit den Gästen im Lack) und das App-Symbol?
  2. Anders als im ersten Stilbild sieht man die Gäste samt Hocker ganz, die Hocker sind feiner gerastert, und auf der Theke liegen keine Sojaschale und keine Stäbchen. Passt das so?
  3. Nicht eilig: Soll bessere Ausrüstung vor allem schönere Teller und mehr Blüten bringen, oder noch etwas anderes können? Mehr Geld bringt sie nach deiner 90-Prozent-Regel kaum (zu klären vor B-041).
  4. Nicht eilig: Ist der Sushi-Chef sicher deine eigene Spielfigur? Du hattest „vielleicht" gesagt (E-015).
- **Auf Wunsch zu zeigen:** eine zweite Fassung der Theke, bei der die Laternen die Szene wirklich beleuchten, statt nur zu leuchten. Der technical-artist hat sie als Alternative genannt, gebaut ist sie nicht.

## Für das Team

- **Modell-Eskalationen:** keine.
- **Was gut lief:**
  - Vier Einträge in vier Dateibereichen liefen gleichzeitig an, ohne sich zu berühren.
  - Der code-reviewer baut absichtlich Fehler ein. Das hat fünf Lücken in den Tests gezeigt, die sonst niemand bemerkt hätte.
  - Die Rückmeldung E-023 kam mitten im Sprint und ließ sich noch einarbeiten, weil der Bereich `grafik` gerade frei war.
  - Jede Rolle hat ihre Hinweise für andere Rollen in der Rückmeldung genannt, der Lead hat sie hier gesammelt, der product-owner hat am Ende 20 Einträge daraus gemacht (B-074 bis B-093).
- **Was gebremst hat:**
  - Getrennte Arbeitskopien über das Agenten-Werkzeug waren in dieser Sitzung gesperrt. Der Lead hat sie von Hand angelegt (`git worktree add -b <zweig> /home/claude/wt/<zweig> main`), die Aufträge nannten den Ordner, zusammengeführt wurde mit `--no-ff` nach der Freigabe.
  - Das Material je Farbe aus dem Kickoff musste gleich wieder umgebaut werden (B-064, B-065, B-003), weil die Grenzen fürs Handy erst danach feststanden.
  - Dass dem Manifest die App-Symbole fehlten, fiel erst bei B-001 auf. Seitdem prüft ein Browsertest die Installierbarkeit.
  - B-063 lag zunächst ungeprüft im Hauptzweig und musste in die Arbeitskopie von B-003 umziehen.
  - Ein Nachtrag an einen laufenden Agenten kam nicht an, weil er vorher fertig war. Nachträge gehen seitdem als neue Nachricht an den beendeten Agenten.
  - Die Umgebung darf weder Git-Tags übertragen (HTTP 403) noch die Einstellungen des Repos ändern. Maßgeblich bleibt die Kennung im CHANGELOG.
  - Beim Nachsehen der veröffentlichten Seite lieferte der Abruf zunächst eine alte Kopie. Ein Anhang an der Adresse (`?v=0.1.0`) holt den frischen Stand.
- **Daraus folgende Regeländerung:** FA-004 in `docs/factory-aenderungen.md`. Kann ein Kriterium nur der Stakeholder an seinem Gerät belegen, bleibt der Eintrag offen mit „gebaut, wartet auf den Stakeholder" und steht im CHANGELOG getrennt von den erledigten (`docs/team/arbeitsregeln.md`, `.claude/agents/build-release.md`).
- **Vorschläge für die Vorlage, nicht umgesetzt** (für `/factory-rueckmelden`):
  - Im Kickoff legt der architekt die Grenzen fürs Zielgerät fest, bevor der technical-artist die Stil-Referenz baut.
  - Der Sprint-Ablauf sagt, wie Arbeitskopien von Hand angelegt werden, wenn das Werkzeug keine hergibt.
  - Der qa-tester prüft im Gesamttest die Anleitung in der README mit.

## Festgehalten für später

**Sprint 2** ist vom product-owner geschnitten, steht im Backlog unter „Als Nächstes" und wartet auf das Ja des Stakeholders.
Ziel: Du schneidest auf deinem Handy mit dem Finger den Lachs und sagst uns, ob es sich ruhig, genau und flüssig anfühlt.
Einträge: B-074, B-077, B-076, B-075, B-006, B-007, B-008, B-009, nebenbei B-078.
Vorab entscheidet das Team die Tiefen auf der Arbeitsfläche (B-077).

**Wohin die Hinweise aus dem Sprint gewandert sind:**

| Hinweis | Backlog |
|---|---|
| Bild bleibt nach Kontextverlust dunkel | B-074 |
| Kamera sitzt nur bei hohen Formaten genau (bei 360 × 640 nur 82 % der Breite, Mitte 29 px zu tief) | B-075 |
| Zerlegter Lachsblock fehlt (Rest und Scheibe, je drei Fassungen), Test für die Messerschneide | B-076 |
| Tiefen wirken gestaucht (Brett rund 41 %B statt 48, Block rund 26 %B statt 30), Umrechnung Bildschirm zu Welt | B-077 |
| Schattierung in Ecken und Fugen, vorab eingerechnet (E-024) | B-078, B-050, B-079 |
| „Inhalte prüfen" für Gäste, Platzzahl und Modellnamen in Rezepten | B-080, B-081 |
| Feld für die nähere Sicht bei M5 (Faktor 1,2) | B-082, B-083 |
| Eigenes Feld für den tiefen Spiegel | B-084, B-085 |
| Drittes Tier braucht eine neue Sitzregel | B-068, B-086 |
| Gäste-Test anpassen, wenn die Gäste aus dem Spielstand kommen | B-087 |
| Tests für Tiefenwirkung und Verkleinerungsstufen | B-088 |
| Streifen und ausgefranste Ränder im Lack | B-089 |
| Sparmaßnahmen für den Lack, nur falls es ruckelt (zuerst die Lichtbahn, dann der tiefe Spiegel) | B-090 |
| Szene ohne Gäste rendern, nur benutzte Szenen ausliefern | B-091, B-092 |
| Qualitätsstufe ohne Blüte für Teller vom Chef | B-093 |
| Kriterien ergänzt | B-008, B-015, B-016, B-018, B-027, B-028, B-033, B-066 |

**Nicht im Backlog, aber wissenswert:**

- **Tiefer Spiegel:** Liegt eine Spiegelfläche in der Szenendatei mit y unter 0, bleibt die Lackschicht auf der Theke, und was hinter der Theke steht, wird nur fürs Spiegelbild um 84 Einheiten angehoben. Abschaltbar in der Szenendatei (y = 0,05 ergibt den gewöhnlichen Spiegel). Auch die Szene `symbol` nutzt ihn, dort nur wegen des Aussehens.
- **Schwache Risse an verschmolzenen Flächen** (T-Stöße) sind seit B-003 möglich. Bei fester Kamera unsichtbar, in Bewegung laut Reviewer wahrscheinlich nicht auffällig, am ehesten bei `teller` und `gurken-maki`. Ab Sprint 2 am Handy beobachten.
- **Der erste Aufbau der Szene** dauert seit B-003 einmalig etwa doppelt so lang (in Chrome 43 bis 50 ms statt 20 bis 25 ms). Für Phase 1 unkritisch; B-050 muss die Aufbauzeit neu melden.
- **Theke mit Brett, Lachsblock und Messer** laut Reviewer: 48 Zeichenaufrufe, 23.662 Dreiecke.
- **Abweichungen von der ersten Stilvorgabe,** dort eingetragen, vom Stakeholder noch nicht bestätigt: Gäste samt Hocker ganz zu sehen statt ab der Brust; Hocker mit Voxelgröße 2 statt 4; in `theke` keine Sojaschale und Stäbchen. In `theke` sitzt die Katze links und der Frosch rechts, in `stil-referenz` umgekehrt.
- **Für den technical-artist bei der nächsten Berührung:** Der Satz in `docs/stilvorgabe.md`, der Stakeholder habe das App-Symbol noch nicht gesehen, ist überholt: Er hat es gezeigt bekommen, seine Antwort steht aus.
- **Git:** Beim Push meldet Git, das Repo sei nach `deryogi/Cozy-Sushi` umgezogen (die Adresse im Klon schreibt den Namen klein). Die Pushes gehen durch.
