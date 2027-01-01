# Sprint 002

- Datum: 2027-01-01
- Art: normal
- Version: v0.2.0
- Roadmap-Phase: 1 (Prototyp)

## Ziel

Du öffnest das Spiel, und Katze und Frosch hoppeln zur Tür herein und setzen sich direkt vor dir an den Tresen.

Der Auftritt ist reine Ansicht: kein Spielstand, noch keine Bestellung, kein Servieren.
Dazu die neue Theke (Fassung A aus E-033: Tür höher und weiter hinten, Boden, tiefer hängende Laternen) und zwei Kinderkrankheiten (dunkles Bild nach Kontextverlust, Symbol auf dem iPhone).

## Plan

Vom Stakeholder gestartet am 2027-01-01 („Abfahrt mit Sprint 2! Freue mich aufs Ergebnis"). Zuschnitt des product-owner nach E-032 bis E-037, Grundlage `docs/sprints/sprint-002-vorbereitung.md`.

| Eintrag | Rolle | Läuft parallel zu | Ergebnis |
|---|---|---|---|
| B-108 Schema: Zeiten und Orte für das Hereinhoppeln | architekt | B-074, B-099 | |
| B-109 Datendateien: Zeiten für das Hereinhoppeln | game-designer | B-074, B-099 | |
| B-074 Nach Verlust des Grafikkontexts bleibt das Bild dunkel | technical-artist | B-108, B-099 | |
| B-099 Auf dem iPhone zeigt der Startbildschirm unser Symbol statt eines „C" | ui-entwickler | B-108, B-074 | |
| B-100 Test: Die Seite nennt dem iPhone ein Symbol | qa-tester | B-108, B-074 | |
| B-077 Vorgaben für die Nahansicht: Tiefen und Höhen auf dem Bildschirm | architekt | B-101, B-110 | |
| B-101 Die Gäste sitzen direkt am Tresen | technical-artist | B-110, B-112 | |
| B-105 Die Szene nennt Eingang und Absprungpunkte, die Tiere stehen nicht mehr fest darin | technical-artist | B-110, B-112 | |
| B-110 Ansicht: Katze und Frosch hoppeln herein und setzen sich | gameplay-entwickler | B-101, B-105, B-112 | |
| B-112 Test: Der Auftritt rechnet richtig, die Gäste stehen nicht mehr fest in der Szene | qa-tester | B-101, B-105, B-110 | |
| B-111 Die Zeit läuft ins Bild, und der Bild-Befehl kennt `--zeit` | engine-entwickler | B-102 | |
| B-102 Das Spiegelbild bleibt am Gast, am Tresen und in Bewegung | technical-artist | B-111 | |
| B-113 Test: Der Auftritt ist im fertigen Spiel zu sehen | qa-tester | – | |
| B-098 Die Version aus Sprint 2 auch auf dem iPhone ansehen lassen | build-release | – | |

So wird gearbeitet:

- **Eigene Arbeitskopien:** Jede Gruppe entsteht in einer eigenen Arbeitskopie (vom Lead von Hand angelegt, `git worktree`) und kommt erst nach der Freigabe des code-reviewer in den Hauptzweig.
- **Zusammen übernommen werden:** B-108 mit B-109 (neue Pflichtfelder lassen sonst die Prüfung der Daten scheitern); B-099 mit B-100; B-101, B-105, B-110 und B-112 (sonst sitzen die Tiere doppelt oder gar nicht da).
- **Reihenfolge:** (1) B-108 mit B-109, B-074, B-099 mit B-100, danach B-077. (2) B-101 mit B-105, B-110, B-112. (3) B-111 und B-102. (4) B-113, Gesamttest, Veröffentlichung mit B-098.
- **Wird es eng,** rutscht zuerst B-077 nach Sprint 3, danach `--zeit` aus B-111. B-102 wird nicht gestrichen.

## Laufende Notizen des Leads

Wird am Sprintende in Bericht und Backlog überführt.

- **Vor dem Start:** Arbeitsstand sauber, `pruefen` im Hauptzweig grün (92 schnelle Tests, Build, 11 Browsertests). Sprints seit dem letzten Aufräum-Sprint: 1.
- **B-108 gebaut** (Zweig `b-108`, Commit `4975bf3`, Review steht aus). Neue Pflichtfelder unter `gaeste`: `ersterGastNach`, `eingangAbstand`, `hereinkommen`, `hinsetzen`, `schritt` (Sekunden, größer als 0; `hereinkommen` ist ein ganzes Vielfaches von `schritt`). Szene, beide freiwillig: `eingang` und `plaetze[].absprung`; mit `eingang` braucht jeder Platz einen `absprung`. Die Architektur hat den neuen Abschnitt „Auftritt der Gäste (Sprint 2)" mit der vereinbarten Schnittstelle (`kommen`, `auftritt`, `Haltung`, `zeigeAuftritt(sekunden)`). Bis B-109 ist der Zweig rot (vier Testdateien lesen `balancing.json`); mit Probewerten lief `pruefen` beim architekt grün (95 schnelle Tests, 11 Browsertests).
- **Vom architekt für B-105 (technical-artist):** Richtwerte `eingang` [0, −40, −170], `absprung` [±22, −40, −104], falls die Plätze bei z = −72 liegen (gerechnet, nicht im Bild geprüft). Katze und Frosch im selben Schritt aus `modelle` nehmen, sonst schlägt in `theke.test.ts` der Test „setzt jedes fest aufgestellte Tier auf den Hocker seiner Art" fehl. In `theke.test.ts` prüfen, dass die Punkte hinter Tür und Hocker und auf dem Boden liegen. **Türbreite:** Der Gast ist 32 breit, die geplante Tür samt Pfosten rund 40, das ist knapp.
- **Vom architekt für B-110 (gameplay-entwickler):** Weg als Bogen, der erst geradeaus führt (Stützpunkt bei x des Eingangs und z des Absprungs); auf gerader Linie ragt der Gast durch den Türpfosten. Den Bogen nach Weglänge teilen, dann rund 19 Einheiten je Schritt (Stilvorgabe: 14 bis 18). `stelleSzeneAuf` gibt weiter eine `Buehne` zurück, ergänzt um `zeigeAuftritt(sekunden)`.
- **Vom architekt für B-111 (engine-entwickler):** `main.ts` zählt die Sekunden der Bildschleife und ruft `zeigeAuftritt` vor jedem `zeichne()` auf, auch vor dem allerersten, sonst blitzen kurz sitzende Gäste auf. `--zeit 0` ist eine gültige Angabe und nicht dasselbe wie keine.
- **B-109 eingetragen** (Zweig `b-108`, Commit `f0f4242`): die fünf Werte 0,5 / 1 / 2 / 0,5 / 0,5. Katze tritt bei 0,5 s ein und sitzt bei 3 s, Frosch tritt bei 1,5 s ein und sitzt bei 4 s, wie in Design 2.7. Der game-designer hat kein Werkzeug für Befehle; `pruefen` und den Commit hat der Lead ausgeführt: grün, 95 schnelle Tests, Build, 11 Browsertests. B-108 und B-109 liegen beim code-reviewer.
- **B-099 gebaut** (Zweig `b-099`, Commit `fde75ec`, B-100 und Review stehen aus): eine Zeile in `game/index.html`, `<link rel="apple-touch-icon" href="./symbol-192.png" />`. `pruefen` beim ui-entwickler grün; in `game/dist/` liegt die Datei bytegleich.
- **Zweifel des ui-entwicklers an der Ursache des „C" (nachgeschlagen, nicht belegt):** Seit Safari 15.4 nimmt das iPhone ohne diesen Verweis die Manifest-Symbole mit `purpose: any`, die es bei uns gibt; das „C" hätte also nicht erscheinen dürfen. Mehrere Berichte (ein Blog, fremde Pull Requests, nichts von Apple) beschreiben für frühe Stände von iOS 27 einen Fehler, bei dem „Zum Home-Bildschirm" weder Manifest-Symbol noch `apple-touch-icon` lädt und den Anfangsbuchstaben zeigt; behoben angeblich mit 27.2. Die iOS-Version der Playtesterin ist unbekannt. **Folge:** Der Verweis allein hilft dort womöglich nicht. Eine Datei in 180 × 180 ist nicht nötig und änderte daran nichts.
- **Ausweichlösung, nicht eingebaut:** das Symbol als `data:`-Adresse in die Seite einbetten (`href="./assets/symbol/symbol-192.png?inline"`, in einer Wegwerfkopie gebaut, bytegleich eingebettet); `index.html` wächst von 0,8 auf 33,5 kB (gepackt 0,4 auf 25 kB). Entscheidung des Leads: zuerst den Stakeholder nach der iOS-Version fragen und den Verweis ausliefern; bleibt das „C", wird die Einbettung ein eigener Eintrag. B-100 soll, wenn es leicht geht, auch eine `data:`-Adresse auswerten können.
- **Für die Anleitung nach der Veröffentlichung (B-099, B-098):** auf dem iPhone das alte „C" entfernen, die Seite in Safari neu laden (unten rechts muss die neue Version stehen), über Teilen → „Zum Home-Bildschirm" neu ablegen; iOS-Version unter Einstellungen → Allgemein → Info nachsehen.
- **B-108 und B-109: vom code-reviewer ohne Nachbesserung freigegeben und übernommen** (Merge `59d8d26`). Er hat 19 Fehler probeweise eingebaut, 15 wurden bemerkt. Nicht bemerkt: eine auf 0,3 gelockerte Toleranz der Vielfaches-Regel (echte kleine Lücke, ein Fall wie `[2, 0.51]` schließt sie; geht an den architekt mit B-077), zwei Änderungen ohne Wirkung, und ein anderer Datenwert für `eingangAbstand` (belegt B-112). `pruefen` im Hauptzweig nach dem Merge grün (95 schnelle Tests, 11 Browsertests).
- **Tests unter Last:** Der erste Lauf von `pruefen` im Hauptzweig nach dem Merge schlug im Browsertest „passt sich an, wenn sich die Fenstergröße ändert" mit Zeitüberschreitung fehl, während in drei Arbeitskopien gleichzeitig Tests liefen. Der zweite Lauf allein war grün. Kein Fehler der Änderung; laufen mehrere Testläufe zugleich, können Browsertests an der Wartezeit scheitern. Für den qa-tester im Gesamttest: prüfen, ob die Wartezeit dieses Tests großzügiger sein sollte.
- **Vom code-reviewer für B-110, B-111, B-112:** (1) „Sitzt nach `hereinkommen + hinsetzen`" heißt ab, einschließlich, sonst scheitert ein Test genau bei 4,0. (2) Welche `ort`-Werte vor dem Eintritt gelten, steht nirgends; „nichts springt" nur vergleichen, solange `sichtbar` wahr ist. (3) Szene ohne Plätze: `auftritt` liefert eine leere Liste. (4) `Haltung` nennt das Tier nicht; die Zuordnung lässt sich über die Netznamen belegen (`baueModell` setzt `netz.name` auf die Modell-ID), dafür braucht es die aufgebaute Bühne in Chrome. (5) Gestreckt wird das Netz selbst, Breite und Tiefe gehen je halb so viel dagegen (Stilvorgabe). (6) `absprung` ist im Typ freiwillig, `kommen` muss den fehlenden Fall behandeln. (7) `main.ts` ruft `zeigeAuftritt` in jedem Bild vor `zeichne()` auf.
- **Für den architekt, mit B-077:** Zwei Stellen in `docs/architektur.md` nennen für das Aufstellen der Gäste noch B-018 statt B-110 („Teile eines Gasts in eine `Group` legen", „Ansicht offen (B-018)"). Nach der Übernahme von B-074: Der Punkt „Tests in `game/src/grafik/`" nennt `buehne.test.ts` noch nicht.
- **B-074 gebaut** (Zweig `b-074`, Commit `306b5da`, Review läuft): Die Vermutung stimmt, das Umgebungsbild lag nur auf der Grafikkarte und wurde nach der Rückkehr des Kontexts nicht neu erzeugt. `buehne.ts` erzeugt es jetzt auch bei `webglcontextrestored`. Neuer Test `game/src/grafik/buehne.test.ts`: öffnet das Spiel in Chrome, entzieht den Kontext zweimal, vergleicht Helligkeit und Bildpunkte. Mit Korrektur 69,98 vorher und nachher, 0 abweichende Bildpunkte; ohne Korrektur 32,96, der Test schlägt fehl. `pruefen` beim technical-artist grün (93 schnelle Tests, 11 Browsertests). **Annahmen des Tests:** Der Auftritt ist nach 5 s Bildzeit vorbei und das Bild steht danach still; mit einer Daueranimation (atmende Gäste) meldet er „Das Bild steht nicht still" und muss angepasst werden. Nicht geprüft: echtes Handy; gibt der Browser den Kontext gar nicht zurück, hilft die Korrektur nicht.
- **B-100 gebaut** (Zweig `b-099`, Commit `eea28e2`, Review läuft): Test in `game/tests/start.browser.ts`, Gruppe Browser. Er prüft an der ausgelieferten Seite: Verweis vorhanden, Adresse nicht mit `/`, unter `/Cozy-Sushi/` oder `data:image/png;`, Status 200, kein Bildpunkt mit Alpha unter 255. Acht Gegenproben, alle wie erwartet. `pruefen` beim qa-tester grün (92 schnelle Tests, 12 Browsertests). Wertet auch eine eingebettete `data:`-Adresse aus.
- **Schnitt für B-101, B-105 und B-110 (Lead):** Der technical-artist baut in `b-101` die neue Theke samt `eingang` und `absprung`, lässt Katze und Frosch aber vorerst fest unter `modelle` stehen, damit sein Zweig für sich grün ist und die Bilder stimmen. Der gameplay-entwickler baut in `b-110` die Ansicht gegen erfundene Punkte. Der Lead führt beide zusammen; erst dann nimmt der technical-artist die festen Tiere aus der Szene (letztes Kriterium von B-105), der qa-tester schreibt B-112, und alles wird zusammen geprüft und übernommen.
- **B-074: vom code-reviewer ohne Nachbesserung freigegeben und übernommen** (Merge `5e6a6cc`). Er hat sechs Fehler probeweise eingebaut (ohne Korrektur, Korrektur wirkt nur einmal, Glow fehlt, Spiegelung fehlt, Schatten fehlt, Umgebungslicht 0,44 statt 0,45), alle bemerkt. Sechs Verluste hintereinander: jedes Mal 69,98; nichts sammelt sich an (10 Geometrien, 18 Texturen, 12 Shaderprogramme, 39 Zeichenaufrufe). Hinweise: Der Test hat `AUFTRITT = 5` fest stehen (geplant sind 4 s) und scheitert bei einer Daueranimation mit „Das Bild steht nicht still"; der erste Eintrag mit Daueranimation muss das einplanen. Chrome meldet nach Verlust und Größenwechsel Warnungen „delete: object does not belong to this context", das Bild stimmt. Die fehlende Zeile in der Architektur trägt der architekt mit B-077 nach.
- **B-099 und B-100: vom code-reviewer ohne Nachbesserung freigegeben und übernommen** (Merge `0863b9d`). 13 Gegenproben, alle bemerkt. B-099 bleibt offen mit „gebaut, wartet auf den Stakeholder", bis das Symbol am iPhone zu sehen ist. Hinweis für später (qa-tester, spätestens mit B-097): Der Zweig für `data:image/png;` im Test ist ungenutzt; laut Reviewer bettet Vite `apple-touch-icon` von sich aus nie ein (der ui-entwickler hatte es mit `?inline` in einer Wegwerfkopie gebaut). Ob ein iPhone ein eingebettetes Symbol annimmt, ist nicht belegt.
- **Maschine überlastet, Regel für den Rest des Sprints:** Die Umgebung hat 2 Kerne. Bei fünf gleichzeitigen Rollen stieg die Last auf über 40, Browsertests scheiterten reihenweise an Wartezeiten (beim Review von B-074 3 von 11, beim Review von B-099 bis zu 9 von 12; allein wiederholt jeweils grün), und das System beendete wegen Speichermangel einen Chrome-Prozess. Seitdem laufen Tests mit Chrome nur noch nacheinander: `flock /tmp/cozy-sushi-tests.lock npm --prefix game run pruefen`. Der Lead gibt das in jedem Auftrag mit.
- **Hauptzweig nach B-074, B-099 und B-100:** `pruefen` mit Sperre grün in einem Durchgang (96 schnelle Tests, Build, 12 Browsertests). Gepusht (`cdcbc6c`).
- **B-077 gebaut** (Zweig `b-077`, Commits `878f744`, `3ab5c19`, `0604056`, `4c9b6c6`, Review läuft). **Entscheidung 0011:** `ansicht` gleicht die schräge Kamera allein aus. Orte rechnet sie über den Sehstrahl der Kamera um, auf die Höhe der Fläche, auf die der Finger zeigt; was auf der Theke liegt, streckt sie in der Tiefe um 1,163. Modelle, Rezepte, Regeln und Design-Maße bleiben. Verworfen: tiefere Modelle, Änderung an Design 2.1, nur strecken ohne Sehstrahl, eigene Streckung je Werkstück, andere Kamera. Alles gerechnet, Bildwinkel und Versatz mit three.js nachgeprüft, Höhe des Bretts an Probebildern in vier Formaten gemessen; nichts am Handy. Dazu die Nacharbeiten: zwei Stellen mit B-018 berichtigt, `buehne.test.ts` eingetragen, Gegenbeispiel `[2, 0.51]` im Schematest.
- **Vom architekt für Sprint 3:** B-075: Kamera nicht drehen oder verschieben, waagerechten Bildwinkel auf 14,08° festhalten und das Bild mit `setViewOffset` versetzen, nur für Szenen mit Arbeitsfläche (die Szene `symbol` und die Modellbilder behalten ihren Ausschnitt); bei 360 × 640 sind die Laternen in der heutigen Szene oben abgeschnitten, mit der neuen Theke neu prüfen. B-076: nicht tiefer bauen; Rest und Scheibe je im vollen Raster 60 × 11 × 30, der fehlende Teil bleibt leer. B-008: je Werkstück eine `Group`, gedreht und gekippt wird das Netz darin; der Fuß steht auf der wirklichen Auflage, nur x und z kommen aus der Arbeitshöhe; Toleranz im Test Orte 0,5 %B, Maße von Brett und Block 1 %B. B-007 braucht nichts davon und bleibt in %B.
- **Vom architekt für game-designer und technical-artist:** Design 2.1 könnte ergänzen, dass die Maße für die Oberseite gelten. **M5, vor B-021 und B-022 zu entscheiden:** Das vorderste der vier Viertel ragt nach seiner Rechnung 5 Einheiten über die Brettkante; Vorschlag: Die Mitte des Bretts liegt bei M5 bei etwa (0, −6) statt (0, 0). Stilvorgabe: Der Satz „`groesse` ist immer 1, skaliert wird nur kurz" sollte die dauerhafte Streckung durch `ansicht` erwähnen.
- **Geschmacksfrage für später (Stakeholder):** Durch die Streckung erscheinen Teller rund statt oval. Zu fragen, sobald er einen Teller im Spiel sieht.
- **B-077: vom code-reviewer ohne Nachbesserung freigegeben und übernommen** (Merge `08e5613`), `pruefen` im Hauptzweig mit Sperre grün (96 schnelle Tests, 12 Browsertests). Der Reviewer hat mit eigener Rechnung (three.js, echte Kamera) alle Zahlen bestätigt: Brett 72,0 × 48,1, Block 60,0 × 30,0, Restfehler an den Rändern bis 7,8 % in der Breite und 16,2 % in der Tiefe. **Hinweise:** M5: Der Überstand des vordersten Viertels ist eher 5,6 als 5; das Brett sollte bei M5 7 %B tiefer liegen statt 6, und der Satz in Design 2.5 „passen mit je 1 %B Rand auf das Brett" gilt erst damit (game-designer, vor B-021 und B-022). B-008: die Breite in der Mitte der Oberseite messen (der Umriss des Bretts misst vorn 75,2); der Ursprung der Scheibe ist die Mitte des ganzen Blocks, die Kippachse muss eigens gesetzt werden; der Platzhalter für ein fehlendes Modell braucht eine angenommene Höhe. Phase 2: Beim Wechsel in die Sicht von oben reicht es nicht, die Streckung zurückzunehmen, der Ort bleibt verschoben. Product-owner: Das Kriterium in B-018 „seine Teile liegen in einer `Group`" passt nicht mehr zu „ein Gast ist ein einziges Netz"; `architektur.md` nennt noch „Gast angetippt … `platzBei`", obwohl Antippen laut Design nichts mehr bewirkt (architekt, mit dem großen Umbau).
- **B-110 gebaut** (Zweig `b-110`, Commit `13315a8`, Review läuft): `kommen`, `auftritt`, `Haltung` in `game/src/ansicht/auftritt.ts`; `stelleGaesteAuf` in `gaeste.ts`; `stelleSzeneAuf` gibt `Buehne & { zeigeAuftritt(sekunden) }` zurück. Weg als Bogen, nach Weglänge in vier gleiche Schritte geteilt; Schritt 4 hoch, in der Luft 8 % länger, am Boden 8 % kürzer; Hüpfer auf den Hocker 0,3 s Wurfparabel bis 12 über die Sitzfläche, 0,2 s Landung mit einmal 10 % Stauchung; beim Gehen höchstens 15° in Laufrichtung gedreht. `pruefen` mit Sperre grün (122 schnelle Tests, 11 Browsertests). 13 kaputte Varianten probiert, 12 machen Tests rot. **Fest im Code, weil es kein Datenfeld gibt:** Schritthöhe 4, Streckung 0,08, Scheitel 12, Landestauchung 0,1, Gegenskalierung zur Hälfte (aus der Stilvorgabe); Fluganteil 0,6, Laufdrehung 15°, weiches An- und Auslaufen (von ihm gewählt). Der Reviewer beurteilt, ob dafür Datenfelder nötig sind. Probebild der Bewegung mit erfundenen Punkten vom Lead angesehen.
- **B-101 und erster Teil von B-105 gebaut** (Zweig `b-101`, Commits `4392e04`, `48068ee`, Review läuft). Neue Modelle `tuer` (56 breit, 80 hoch, Öffnung 40), `noren-eingang`, `boden`. Plätze [±22, −8, −72], `eingang` [0, −40, −184] (nicht −170, weil die Tür weiter hinten sitzt und der Gast sonst nicht verdeckt wäre), `absprung` [±22, −40, −106]. Tür gegenüber der Vorschau: Oberkante 12 höher, Front 10 und Wand 16 weiter hinten. 43 Zeichenaufrufe (vorher 39), 14.154 Dreiecke (vorher 14.800). `pruefen` mit Sperre grün (107 schnelle Tests, 11 Browsertests). Bilder vom Lead angesehen und dem Stakeholder geschickt (Frage: Passt die Tür jetzt?).
- **Vom technical-artist, zu wissen:** Damit die Tür höher konnte, endet die mittlere Vorhangbahn mit dem Fisch höher als in Vorschau A und hat in der Mitte keinen weißen Streifen mehr. **Leere Hocker sind zu sehen:** Die hintere Hälfte des roten Polsters schaut über die Theke, bis der Gast sitzt. Der Weg ist rund 20 je Schritt (Stilvorgabe jetzt 20 bis 23). Der Vorhang endet bei y = 16; mit Hüpfer 4 und Strecken 8 % passt der Gast knapp darunter. Beim Sprung auf den Hocker kann ein Ohr die Laternenunterseite minimal durchdringen (gerechnet), am Bild ansehen. Sitzend werden die Gäste fürs Spiegelbild um 11 bis 13 angehoben, ab dem Absprung nach hinten um volle 84 (B-102).
- **Für B-075 in Sprint 3, Entscheidung des Stakeholders nötig:** Im kurzen Format (360 × 640, das Bild seines Chrome-Browsers) schneidet die geplante Kamerakorrektur Fisch, Vorhang, Türoberkante und knapp die Hälfte der Laternen ab (simuliert, `sim-b075-360x640.png`, nur in dieser Sitzung unter `/tmp/cozy-sushi/b101/`). Tiefer hängen löst es nicht, die Laternen müssten auf Kopfhöhe. Auch bei 390 × 844 würde die oben geplante Handgriffleiste (y 128 bis 142) Türoberkante und einen Teil des Fischs verdecken, solange gearbeitet wird. Köpfe reichen bis y = 83,9 (Katze) und 83,0 (Frosch), Laternen 100,7 bis 135,1, Thekenkante 50,9.
- **Zusammengeführt für den Auftritt (Lead):** Zweig `auftritt` = `main` + B-110 + B-101/B-105, ohne Konflikte. Dort nimmt der technical-artist die festen Tiere aus der Szene (zweiter Schritt von B-105), danach folgt B-112. B-111 (engine-entwickler) baut auf `b-110` auf und kommt nach seinem Review dazu.
- **FA-005:** Die Regel „Testläufe mit Browser nur nacheinander" steht jetzt in `docs/team/arbeitsregeln.md`, markiert „für alle", nach der Frage des Stakeholders, ob das an die Factory zurückgemeldet werden soll.
- **Für den product-owner, vor B-112:** Die Stilvorgabe erlaubt beim Landen genau 10 % Stauchung, B-112 verlangt „unter 10 %", B-110 „höchstens 10 %". Empfehlung des architekt: „höchstens 10 %" für alle.

## Ergebnis

**Erreicht:**

**Nicht erreicht, und warum:**

## Prüfung

- Review:
- QA:
- Spielspaß-Analyse:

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
