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
| B-060 Schema für die neue Theke und die entschärften Handgriffe | architekt | B-062, B-004, B-064 | |
| B-062 Spielstand für beliebig viele Hocker und die neuen Handgriffe | gameplay-entwickler | B-060, B-004, B-064 | |
| B-004 Schneidebrett oder Lack | game-designer | B-060, B-062, B-064 | |
| B-064 Ein gemeinsames Material für alle Voxel | technical-artist | B-060, B-062, B-004 | |
| B-061 Datendateien nachziehen | game-designer | B-063 | |
| B-063 Palette: Glanzwölbung je Farbe | technical-artist | B-061 | |
| B-003 Die Theke braucht weniger Rechenleistung | engine-entwickler | – | |
| B-065 Altes Material je Farbe entfernen | technical-artist | – | |
| B-005 Arbeits-Theke mit zwei Hockern, Lachsblock und Messer | technical-artist | – | |
| B-001 Startbild ist die Sushi-Theke im Hochformat | engine-entwickler | – | |
| B-002 Die Theke aufs Handy bringen | build-release | – | |

So wird gearbeitet:

- **Eigene Arbeitskopien:** B-060, B-062, B-003 und B-001 entstehen in eigenen Arbeitskopien und kommen erst nach der Freigabe des code-reviewer in den Hauptzweig.
- **B-060 und B-061 zusammen:** Der game-designer zieht die Datendateien in der Arbeitskopie von B-060 nach. Beide werden gemeinsam geprüft und übernommen, damit der Hauptzweig nie auf halbem Stand steht.
- **Ausnahme vom Dateibereich, nur für B-003:** Der engine-entwickler darf `game/src/ansicht/szene.ts` anfassen (Bereich des gameplay-entwicklers), weil der Umbau sonst nicht in einem Zug geht.
- **Mitzunehmen aus der Planrunde** (Eingang, E-017): Der game-designer fasst mit B-004 auch den Ertrag der Automatik neu (E-021, E-022), trägt E-019 bei den Gästewünschen nach und legt fest, welches Tier sich wann setzt. Der architekt berichtigt mit B-060 den Satz zur Bildrate in der Architektur (E-020) und den Stand von Entscheidung 0005 (GitHub Pages ist aktiv). Der technical-artist zieht mit B-005 die Stilvorgabe nach (Zeichenaufrufe je Farbe, Messwerte).

## Laufende Notizen des Leads

Wird am Sprintende in Bericht und Backlog überführt.

- **B-062:** vom code-reviewer ohne Nachbesserung freigegeben und zusammengeführt (27 schnelle Tests grün).
- **B-004:** entschieden, direkt auf dem Lack, Brett nur bei N1 und M5.
- **Für den product-owner, als Einträge oder Kriterien:**
  - B-028 (Laden): Ein Stand, dessen Teller auf keinen vorhandenen Platz zeigt oder der keine Plätze hat, gilt als unlesbar. Auch festlegen, was bei einem Gast ohne vorhandenes Modell passiert. (code-reviewer)
  - „Inhalte prüfen" erkennt weder Tippfehler in `gaeste.arten` noch eine Szene mit weniger Plätzen als Hockern. Kleiner Eintrag für den engine-entwickler, vor B-018. (architekt)
  - Der Faktor 1,2 für die Sicht bei M5 braucht ein Feld in den Datendateien, bevor M5 gebaut wird. (architekt)
  - Testdaten in `game/src/gameplay/spielstand.test.ts` bei der nächsten Berührung angleichen: Gast-Kennungen `gast-katze` und `gast-frosch`; im Fall mit zwei Hockern zeigt der Teller auf einen leeren Platz. (code-reviewer)
  - B-072 verweist für die Gästewünsche noch auf Abschnitt 7 des Design-Dokuments, sie stehen jetzt in Abschnitt 3. (game-designer)
- **B-064:** vom code-reviewer ohne Nachbesserung freigegeben und übernommen. Er hat das Material achtmal absichtlich gebrochen, jedes Mal schlug ein Test fehl. Eigene Messung des Reviewers an `stil-referenz`: 144 auf 51 Zeichenaufrufe, 4 von 1.316.640 Bildpunkten weichen um mehr als 3 Stufen ab.
- **B-060 und B-061:** B-061 freigegeben, B-060 eine Nachbesserungsrunde, nur im Architektur-Dokument (drei Stellen beschrieben den Spielstand noch als Vorhaben mit genau drei Plätzen). Danach zusammen übernommen, `pruefen` im Hauptzweig grün (33 schnelle Tests, 1 Browsertest).
- **B-063 und B-003:** beide vom code-reviewer ohne Nachbesserung freigegeben und zusammen übernommen. Gemessen im Hauptzweig: `stil-referenz` 51 Zeichenaufrufe und 34.924 Dreiecke (vorher 144 und 146.272), `beispiel` 30 und 5.800. Bildvergleich: 112 von rund 1,3 Mio. Bildpunkten über 3 Stufen, 16 über 30; der Reviewer hat die stärksten vergrößert angesehen, es sind verschobene Kantenglättungen, keine Löcher. `pruefen` im Hauptzweig grün (70 schnelle Tests, 1 Browsertest). Der Reviewer hat elf Fehler einzeln eingebaut und 400 Zufallsmodelle geprüft.
- **Bekannte Folgen von B-003, am Handy zu beobachten:** schwache Risse an T-Stößen verschmolzener Flächen (bei fester Kamera unsichtbar, in Bewegung laut Reviewer wahrscheinlich nicht auffällig, am häufigsten bei `teller` und `gurken-maki`); der erste Aufbau der Szene dauert einmalig etwa doppelt so lang (in Chrome 43 bis 50 ms statt 20 bis 25 ms).
- **Zweite Ausnahme vom Dateibereich, nur für B-065:** Der technical-artist darf den Typ `Materialquelle` aus `game/src/engine/voxel.ts` und `game/src/engine/index.ts` entfernen. Er blieb nach B-003 nur stehen, weil das alte Material ihn importierte.
- **B-065 und B-005** entstehen zusammen in einer Arbeitskopie und werden zusammen geprüft. Der architekt gleicht parallel die Architektur und die Entscheidungen 0004 und 0007 an den gebauten Stand von B-003 an.
- **B-065 und B-005 gebaut** (Zweig `b-005`, Review steht aus): altes Material entfernt, Bilder bytegleich. Szene `theke` mit 37 Zeichenaufrufen und 13.944 Dreiecken, Katze links, Frosch rechts, `plaetze` bei (−22, −8, −116) und (22, −8, −116). Modelle `lachsblock` 60 × 11 × 30, `messer` 8 × 4 × 52, `schneidebrett` 72 × 4 × 48.
- **Abweichungen des technical-artist von der bisherigen Stilvorgabe, dort jetzt eingetragen, vom Stakeholder noch nicht gesehen:** Gäste sind samt Hocker ganz zu sehen statt ab der Brust; Hocker mit Voxelgröße 2 statt 4; in `theke` fehlen Sojaschale und Stäbchen, damit die Arbeitsfläche frei bleibt; im Lack spiegeln sich nur die Laternen, nicht die Gäste (sie sitzen dafür zu weit hinten).
- **Vor Sprint 2 zu klären (product-owner, game-designer, architekt):**
  - Die Kamera sitzt nur bei hohen Formaten genau (390 × 844, 430 × 932). Bei 360 × 640 sind 100 Welteinheiten nur 82 % der Breite, die Mitte sitzt 29 px zu tief. Braucht einen eigenen Eintrag vor B-008 (Bereich grafik; Vorschlag des technical-artist: waagerechten Bildwinkel festhalten und das Bild versetzen).
  - Der zerlegte Lachsblock fehlt: Für „Schnitt öffnet sich, Scheibe kippt" braucht es eigene Modelle (Rest und Scheibe, je drei Varianten für die Kantennoten). Steht weder in B-005 noch in B-011. Eintrag für den technical-artist vor B-008.
  - Tiefen erscheinen durch die schräge Kamera gestaucht: Das Brett (48 tief) sieht rund 41 %B hoch aus, der Block (30 tief) rund 26 %B. Entscheiden: in der Tiefe strecken (rund 1,17), tiefere Modelle oder so lassen.
  - Für B-008: Design y = +44 bis −44 entspricht z = −56 bis +47; die Höhe eines Gegenstands verschiebt sein Bild (Oberseite des Blocks erscheint bei y = +8); das Messer liegt flach, Ursprung auf der Schneide; für die Sicht von oben müssen neben `rueckwand` vermutlich auch `noren` und `laternen` ausgeblendet werden.
  - Für B-016 (ui): Der Tellerzähler braucht eine eigene dunkle Fläche, weil rechts oben eine Laterne leuchtet. Die Beinenden der Hocker liegen hinter der Handgriffleiste.
- **B-001 gebaut** (Zweig `b-005`, Commit `c6532f3`, Review steht aus): eine Zeile in `main.ts`, Startbild ist `theke`. Kriterium 1 erfüllt (pixelgleich mit der Szene). Kriterium 2 im Chrome ohne Bildschirm erfüllt (Scrollen, Seitwärtswischen und Zoomen bleiben aus); Doppeltipp und Neuladen durch Herunterziehen ließen sich dort nicht beweisen, dafür sprechen nur die gesetzten CSS-Regeln. **Kriterium 3 nicht belegt:** Dem Manifest fehlen App-Symbole (192 und 512), Chrome stuft den Build deshalb als nicht installierbar ein. Im normalen Browser dreht sich das Bild mit.
- **Zusätzlich in diesen Sprint genommen (Lead):** App-Symbole. Der technical-artist liefert das Motiv, build-release trägt es ins Manifest ein, vor B-002. Ohne sie ist nicht gesichert, dass das Spiel vom Home-Bildschirm als App im Hochformat startet.
- **Nachbesserung B-005 nach E-023:** Der technical-artist überarbeitet Spiegelung und Leuchten der Theke (Gäste sollen sich im Lack spiegeln).
- **Für den qa-tester (Gesamttest), aus B-001:** In `game/tests/start.browser.ts` prüfen: (1) richtige Szene, Vergleich des Startbilds mit der gerenderten Szene `theke` ohne die untersten 5 %, höchstens 1 % abweichende Bildpunkte (gemessen: `theke` 0 %, `beispiel` 97,8 %); (2) sichtbarer Text ist nur die Version; (3) `#bild` füllt das Fenster bei 360 × 640 und 412 × 915; (4) Gesten über `Input.dispatchTouchEvent`, danach `scrollY` 0, Zoom 1, nicht neu geladen (Vorlage `/tmp/cozy-sushi/b001/skripte/probe.mjs`, nur in dieser Sitzung vorhanden); (5) nach Ergänzung der Symbole: `Page.getInstallabilityErrors` leer (nur mit `launchPersistentContext`).
- **Für B-002, Anleitung an den Stakeholder:** im Chrome-Menü „Installieren" oder „Zum Startbildschirm hinzufügen" wählen, nicht „Verknüpfung erstellen". Dazusagen, dass die untere Bildhälfte die leere Arbeitsfläche ist.
- **Für den architekt:** Der Satz im Abschnitt „Modell", `beispiel` sei das Startbild, stimmt nach B-001 nicht mehr.
- **B-065, B-005 und B-001:** alle drei vom code-reviewer ohne Nachbesserung am Code freigegeben und zusammengeführt. `pruefen` im Hauptzweig grün (89 schnelle Tests, 1 Browsertest). `theke` gemessen im Hauptzweig: 39 Zeichenaufrufe, 14.800 Dreiecke; mit Brett, Lachsblock und Messer laut Reviewer 48 und 23.662. Der Reviewer hat 15 Fehler einzeln eingebaut: 10 erkannt, 5 nicht (falsche Startszene, beide Gäste fehlen, Tiefenwirkung im Shader aus, Verkleinerungsstufen aus, Schneide des Messers neben der Achse).
- **Vor dem Abhaken noch offen:** B-005 braucht den Hinweis im Schema zum „tiefen Spiegel" (architekt, läuft). B-001 braucht den Test für die richtige Startszene (qa-tester), die App-Symbole im Manifest (build-release, läuft) und die Berichtigung der Architektur (architekt, läuft). Kriterium 3 von B-001 (dreht sich nicht mit) bleibt „nicht belegt", bis der Stakeholder es am Handy gesehen hat.
- **Tiefer Spiegel:** Die Spiegelung der Gäste ist ein Kunstgriff. Liegt die Spiegelfläche mit y unter 0, bleibt die Lackschicht auf der Theke, und was hinter der Theke steht, wird nur fürs Spiegelbild um 84 Einheiten angehoben. Vom Reviewer als vertretbar beurteilt, ein Backlog-Eintrag für ein eigenes Feld (etwa `hub`) reicht, spätestens mit der Sicht von oben. Abschaltbar in der Szenendatei (y = 0,05 ergibt den gewöhnlichen Spiegel). Die Lackschicht liest 25 statt 9 Bildproben je Punkt; die Zeit am Handy ist nicht belegt.
- **App-Symbol:** Lachs-Nigiri mit Spiegelbild im Lack, `game/assets/symbol/`, Erzeuger `game/assets/erzeuger/baue-symbole.mjs`. Dem Stakeholder gezeigt, Antwort steht aus.
- **Weitere Vorschläge aus dem letzten Review, für den product-owner:** Test, dass die Schneide des Messers auf der Achse liegt, vor B-008 (technical-artist). `game/assets/referenz/stil-referenz.png` neu rendern, das Bild ist älter als B-003 (technical-artist). Die Lichtbahnen unter den Laternen zeigen vergrößert feine Querstreifen, am Handy ansehen. Für B-018: Teile eines Gasts in eine `Group` legen, nicht als Netz in ein Netz, sonst hebt der tiefe Spiegel sie doppelt an. Ein Befehl, die Szene ohne Gäste zu rendern (engine-entwickler).
- **Gesamttest (qa-tester): auslieferbar, kein blockierender Befund.** `pruefen` grün mit 92 schnellen Tests und 11 Browsertests, Dauer jetzt rund 2 min 20 s. Neue Tests in `game/tests/`: richtige Startszene (Bildvergleich gegen die gerenderte Szene), kein Text vorab, Bild füllt das Fenster, Gesten scrollen und zoomen nicht, Build läuft im Unterordner `/Cozy-Sushi/`, installierbar laut Chrome, Symbole bytegleich, je Hocker der richtige Gast. Zwölf Gegenproben mit eingebautem Fehler schlugen jeweils fehl.
- **Befunde des qa-tester, für den product-owner:**
  - **Störend:** Nach Verlust des Grafikkontexts bleibt das Bild dunkel (mittlere Helligkeit 32,7 statt 68,4, auch nach 18 s; Neuladen behebt es). Vermuteter Bereich `game/src/grafik/buehne.ts`: Das Umgebungsbild wird nur einmal erzeugt, `webglcontextrestored` wird nicht behandelt. Nachstellen: Build öffnen, in der Konsole `const x = document.querySelector('#bild').getContext('webgl2').getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), 1000)`. Der Test dazu (Helligkeit vor und nach Verlust und Wiederherstellung) gehört zur Korrektur. Android kann den Kontext beim App-Wechsel oder bei knappem Speicher verlieren.
  - **Störend:** Die Anleitung im README nannte „Installieren, nicht Verknüpfung erstellen" nicht und noch Version 0.0.0. Vom Lead mit der Veröffentlichung nachgezogen.
  - **Kosmetisch:** Im Querformat verbindet ein heller waagerechter Streifen die beiden Laternenspiegelungen. Die Ränder der Laternenspiegelungen sind ausgefranst, die Lichtbahnen quer gestreift.
  - **Weiter ohne Test:** Tiefenwirkung im Shader aus, Verkleinerungsstufen aus, Schneide des Messers neben der Achse. Der Szenenvergleich merkt keine Fehler, die Spiel und Werkstatt gleich treffen.
  - `game/tests/theke-gaeste.test.ts` muss mit B-018 angepasst werden, wenn die Gäste aus dem Spielstand kommen.
- **Veröffentlicht (build-release): Version 0.1.0**, Commit `9768ee4`, Zweig `gh-pages` bei `b2ce396`. Die veröffentlichte Seite liefert das Manifest mit den vier Symbol-Einträgen aus (vom Lead abgerufen). Der Git-Tag `v0.1.0` ließ sich wieder nicht übertragen (HTTP 403); maßgeblich ist die Kennung im CHANGELOG. Git meldet beim Push, das Repo sei nach `deryogi/Cozy-Sushi` umgezogen (die Adresse im Klon schreibt den Namen klein), die Pushes gehen durch.
- **B-001 und B-002 sind gebaut und veröffentlicht, aber nicht in allen Kriterien belegt:** Ob der Stakeholder die Theke auf seinem Android-Handy sieht, ob das Bild als installierte App hochkant bleibt und ob es ihm gefällt, kann nur er sagen. Bis dahin bleiben diese Kriterien offen.
- **Weitere Punkte für den product-owner:**
  - B-068 (weitere Tiergäste): Nach Design 2.7 behält jeder Hocker sein Tier. Ein drittes Tier käme bei zwei Hockern nie. Braucht eine neue Sitzregel im Design und eine Änderung in `gameplay`. (code-reviewer)
  - B-008: Kriterien ergänzen für den Platzhalter bei fehlendem Modell (heute bricht `ladeModell` ab) und für das Anheben im `aufbau` (Lachsblock auf dem 4 dicken Brett, Noriblatt auf der Matte). (architekt, game-designer)
  - B-015: Die erste Bestellung ist ausdrücklich `lachs-nigiri`, unabhängig von der Reihenfolge der Dateien. (game-designer)
  - B-016: Die Kartengröße 28 × 36 steht in keiner Datendatei; gehört in `ui` oder braucht ein Feld. (game-designer)
  - Phase 2: Das Schema erlaubt nur Qualitätsstufen mit mindestens einer Blüte. Für Teller vom Chef braucht es eine Stufe ohne Blüte. (game-designer)
  - „Inhalte prüfen" soll Tippfehler bei Modellen in Rezepten als Fehler melden, sobald alle Modelle da sind. (code-reviewer)
- **Für den game-designer:** Der Vermerk bei M5 soll genau sagen, was offen ist (nur der Faktor 1,2). Der Satz „Tabelle zieht in die Balancing-Datendatei um" steht noch an Tabellen, deren Werte längst dort liegen.
- **Für den architekt:** Entscheidung 0004 nennt die Testgruppe `schnell` „ohne Browser"; seit B-064 startet einer ihrer Tests Chrome. Nach B-063, B-003 und B-065 die Zeile „Modelle zeichnen", den Abschnitt „Ein Netz je Modell" und die Messwerte nachziehen.
- **Für den technical-artist:** Mit B-065 die ungenutzten `bilder` und `groesste` in `voxelmaterial.probe.ts` entfernen oder nutzen. In der Szene `theke` sitzt die Katze links und der Frosch rechts (in `stil-referenz` ist es umgekehrt).
- **Frage an den Stakeholder, vor B-041, nicht für diesen Sprint:** Mit der 90-Prozent-Regel bringen Geschick und Ausrüstung kaum noch Geld. Soll bessere Ausrüstung vor allem schönere Teller und mehr Blüten bringen, oder noch etwas anderes können? (game-designer; am 2026-12-31 schon gestellt, Antwort steht aus)
- **Gebremst:** Getrennte Arbeitskopien über das Agenten-Werkzeug sind in dieser Sitzung gesperrt. Der Lead legt sie von Hand an (`git worktree`), die Aufträge nennen den Ordner.

## Ergebnis

**Erreicht:**

**Nicht erreicht, und warum:**

## Prüfung

- Review:
- QA:
- Spielspaß-Analyse: nicht vorgesehen, in diesem Sprint kommt keine Mechanik dazu.

## Für den Stakeholder

- **Neu im Spiel:**
- **So startest du den Build:**
- **Achte beim Anspielen auf:**
- **Offene Fragen an dich:**

## Für das Team

- Modell-Eskalationen:
- Was gut lief:
- Was gebremst hat:
- Daraus folgende Regeländerung:
