# Backlog

Gepflegt vom product-owner. Reihenfolge innerhalb eines Abschnitts ist die Priorität, oben zuerst.

## Format eines Eintrags

```
### B-012 Spieler kann springen
- Art: Feature | Fehler | Aufräumen | Vorschlag
- Bereich: gameplay | ui | engine | level | grafik | design | architektur | test | build
- Status: offen | in Arbeit | erledigt (v0.3.0)
- Herkunft: E-007 (Nummer aus dem Stakeholder-Eingang) oder Vision/Design/Team
- Hängt ab von: B-009
- Akzeptanzkriterien:
  - Mit der Sprungtaste hebt die Figur ab und landet nach höchstens einer Sekunde.
  - In der Luft ist kein zweiter Sprung möglich.
```

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-134**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`), je Eintrag einen davon.
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.4" verweist auf `docs/game-design.md`, Abschnitt 2.4.

## In Arbeit

Nichts. Sprint 2 ist abgeschlossen (Version 0.2.0).

## Wartet auf den Stakeholder

### Fragen und Entscheidungen

Nach Wichtigkeit, je mit dem Eintrag, der daran hängt.

| Nr. | Frage | Hängt daran |
|---|---|---|
| 1 | Macht das Hoppeln Spaß und wirkt es gemütlich, läuft es auf seinem Handy flüssig, und stört das Warten auf den zweiten Gast? Sollen Höhe und Strecken einstellbar werden (heute fest im Code, als Stil eingestuft)? Unter 10 Bildern je Sekunde läuft der Auftritt langsamer als die Uhr. | B-110 (gebaut), B-106, B-090 |
| 2 | Wie soll das Bild im kurzen Format seines Chrome-Browsers aussehen? Die geplante Kamerakorrektur schneidet dort Fisch, Vorhang, Türoberkante und knapp die Hälfte der Laternen ab (simuliert). | B-075 (Sprint 3), damit B-008 und B-009 |
| 3 | Stört es ihn, dass sich die Gäste erst beim Hinsetzen im Lack spiegeln? Gefällt ihm (und der Playtesterin) die Theke samt Spiegelbildern? | B-102, B-101 (gebaut) |
| 4 | Erscheint am iPhone das Nigiri-Symbol statt des „C", und welche iOS-Version hat es? | B-099, B-098 |
| 5 | Darf die geplante Handgriffleiste oben Türoberkante und einen Teil des Fischs verdecken, solange gearbeitet wird? | B-023 (Sprint 6), B-014 |
| 6 | Später, sobald er einen Teller sieht: Durch den Ausgleich der schrägen Kamera erscheinen Teller rund statt oval. Passt das? | B-012, Entscheidung 0011 |
| 7 | Was soll gelten, falls ein frei stehendes App-Symbol nicht geht (E-030)? | B-097 |
| 8 | Vor Phase 2: Bleibt das Kühlhaus im ersten Restaurant klein, ist besseres Werkzeug dort erlaubt, und heißt „mieten" einmal bezahlen? | B-041, B-056, B-046 (Roadmap „Offen") |

E-027 („nur ein Standbild") steht noch auf Rückfrage; seine Antwort zu Frage 1 und 3 klärt sie mit.

### B-099 Auf dem iPhone zeigt der Startbildschirm unser Symbol statt eines „C"
- Art: Fehler
- Bereich: ui (`game/index.html`)
- Status: offen (gebaut in v0.2.0, wartet auf den Stakeholder)
- Frage an ihn: Erscheint auf dem iPhone jetzt das Nigiri-Symbol, und welche iOS-Version läuft dort?
- Herkunft: E-031 (gemeldeter Fehler), E-026, E-029
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Legt die Spielerin das Spiel in Safari über Teilen und „Zum Home-Bildschirm" ab, sieht sie dort das Lachs-Nigiri wie auf dem Android-Handy, kein „C".
  - Auf Android sehen Symbol und Installieren aus wie bisher.
  - Nach der Veröffentlichung erfährt der Stakeholder, dass der alte Eintrag auf dem iPhone vermutlich entfernt und neu abgelegt werden muss, und wird gefragt, ob jetzt das Symbol erscheint. Erledigt ist der Eintrag erst mit diesem Beleg vom Gerät.
- Vermerk (Sprint 2): Die Ursache ist nicht sicher. Nach fremden Berichten (nicht belegt) laden frühe Stände von iOS 27 auch den Verweis nicht, behoben angeblich mit 27.2. Bleibt das „C", wird das Einbetten des Symbols in die Seite ein eigener Eintrag (die Seite wächst gepackt von 0,4 auf 25 kB; ob ein iPhone das annimmt, ist nicht belegt).

### B-098 Die Version aus Sprint 2 auch auf dem iPhone ansehen lassen
- Art: Aufräumen
- Bereich: build
- Status: offen (Prüfliste geht mit v0.2.0 an ihn, wartet auf den Stakeholder)
- Frage an ihn: Was zeigt das iPhone bei den Punkten der Prüfliste?
- Herkunft: E-031 („mit ziehen wäre gut, aber ist nicht oberstes credo"), E-026, E-029
- Hängt ab von: B-099, B-101, B-110, B-111
- Ausgangslage: Android bleibt das Ziel (E-005). Das iPhone der Playtesterin läuft mit, ohne Vorrang. Eigene automatische Tests fürs iPhone gibt es vorerst nicht. Nach Kenntnis des Teams (nicht geprüft) kann eine Webseite das iPhone nicht vibrieren lassen.
- Akzeptanzkriterien:
  - Mit der Veröffentlichung bekommt der Stakeholder eine kurze Prüfliste fürs iPhone: Symbol auf dem Startbildschirm, Start ohne Browserleisten, Bild beim Drehen der installierten App, Theke mit beiden Gästen vollständig, beide hoppeln herein.
  - Er erfährt, was auf dem iPhone nicht geprüft ist.
  - Was er oder die Playtesterin meldet, wird festgehalten (offen, bis er sich meldet). Mit wenig Aufwand Behebbares bekommt einen eigenen Eintrag; beim Rest erfährt er, warum es wartet. Die Version für Android wartet nicht darauf.

## Als Nächstes

Alles für Phase 1.

**Vorschlag an den Stakeholder, Sprint 3 ist nicht gestartet.** Start erst auf sein Wort.
Jeder Sprint bringt etwas, das Spaß macht (E-036, Roadmap „Regeln").

**Sprint 3** (B-126, B-127, B-114, B-115, B-116, B-075, B-076, B-006, B-007, B-078, B-008, B-009).
Ziel: Du schneidest auf deinem Handy mit dem Finger den Lachs und sagst uns, ob es sich ruhig, genau und flüssig anfühlt.
Das macht Spaß: der erste eigene Handgriff, mit Messer am Finger, kippender Scheibe, Glanzstreifen und Vibration bei „Sauber". Dazu treten die Gäste sauber aus der Tür (E-025).

Reihenfolge und was gleichzeitig geht:

1. B-114 (architekt), dann gleichzeitig B-115 (game-designer) und B-116 (gameplay-entwickler). Alle drei werden zusammen übernommen. Gleichzeitig dazu B-126 mit B-127 (technical-artist, ein Auftrag) und B-006 (engine-entwickler).
2. Gleichzeitig: B-075 und danach B-076 (technical-artist), B-007 (gameplay-entwickler, nach B-116), B-078 (architekt, blockiert das Ziel nicht).
3. B-008 (gameplay-entwickler), nach B-007, B-075, B-076, B-077 und B-101.
4. B-009 (engine-entwickler), zuletzt Veröffentlichung (build-release).

Wird es eng, rutscht zuerst B-078, dann B-127. B-126 wird nicht gestrichen.
B-129 bis B-132 gehören nicht zum Sprintumfang; die Rolle nimmt sie mit, wenn sie die Datei ohnehin anfasst.

**Für alle künftigen Änderungen am Auftritt:** `game/tests/auftritt.test.ts` und `game/src/main.test.ts` werden nicht ausgedünnt (der Bildtest am Build allein merkt Gangart, Aufblitzen und Zeitumrechnung nicht). Wer die Zeiten ändert, zieht Design 2.7 und `game/tests/auftritt.test.ts` mit.

**Grober Ausblick, noch nicht geschnitten.** Die Reihenfolge „erst die Nigiri-Runde, dann Maki" ist die Empfehlung des game-designers (V). Jeder Sprint wird vor seinem Start neu geschnitten.

| Sprint | Ziel aus Spielersicht | Einträge (grob) |
|---|---|---|
| 4 | Du machst dein erstes ganzes Nigiri vom Lachsblock bis auf den Teller, mit Klang, und die Theke wirkt durch Schatten plastischer. | B-010 bis B-012, B-024 bis B-026, B-050, B-079 |
| 5 | Du legst dir einen kleinen Nigiri-Vorrat an und schiebst Katze und Frosch ihre zwei Stück hinüber, die sie dann essen. | B-103, B-104, B-117, B-013, B-118, B-015, B-121, B-122, B-080, B-017, B-018, B-119, B-120, B-087, B-106 (damit das Hereinhoppeln nicht wegfällt, wenn die Vorstufe endet) |
| 6 | Deine Gäste freuen sich, hoppeln satt hinaus und neue kommen herein, so lange du magst, auch nach dem Schließen. | B-107, B-014, B-016, B-023, B-019, B-027, B-028 |
| 7 | Du rollst dein erstes Maki, halbierst es mit drei Schnitten zu 8 Stück und legst sie in den Vorrat. | B-020, B-021, B-082, B-083, B-022 |
| 8 | Deine Gäste bestellen jedes Mal etwas anderes, auch gemischt, und du bedienst sie aus beiden Brettern. | B-123, B-029 bis B-032 |

### B-126 Die Gäste treten aus dem Dunkel der Tür, statt aufzuploppen
- Art: Fehler
- Bereich: grafik (technical-artist; `game/assets/` oder `game/src/grafik/`, je nach Ursache)
- Status: offen
- Herkunft: Team (qa-tester, Gesamttest Sprint 2, Befund „störend"), E-025, E-032, B-105
- Hängt ab von: nichts
- Ausgangslage: Bei rund 0,69 Sekunden (Katze) und 1,68 Sekunden (Frosch) schweben zuerst einzelne Teile in der dunklen Türfläche (Gesicht und Bauchfleck, beim Frosch Augen und Maul), rund 0,05 Sekunden später steht die ganze, voll beleuchtete Figur da. Vermutung, nicht belegt: Die vorderen Modellteile stoßen zuerst durch die Fläche. Das Material kennt keine Durchsichtigkeit.
- Akzeptanzkriterien:
  - Der Spieler sieht jeden Gast als zusammenhängende Figur aus dem Dunkel der Tür treten. In keinem Moment schweben nur Gesicht, Bauchfleck, Augen oder Maul ohne den Körper darin, und die ganze Figur erscheint nicht schlagartig.
  - Bilder in dichten Abständen um beide Eintritte (höchstens 0,05 Sekunden) zeigen das vorher und nachher.
  - Ein Test schlägt ohne die Korrektur fehl.
  - Zeiten, Weg und die Tür, die er in Ordnung findet (E-038), bleiben. Braucht die Lösung Änderungen in Schema oder Ansicht, meldet der technical-artist das dem Lead.

### B-127 Kein Fleck unter der Tür, kein Bauch in der Holzleiste
- Art: Fehler
- Bereich: grafik (`game/assets/`; liegt die Ursache des Flecks in `game/src/grafik/`, meldet der technical-artist das dem Lead)
- Status: offen
- Herkunft: Team (qa-tester, Gesamttest Sprint 2, code-reviewer), E-025
- Hängt ab von: nichts (ein Auftrag mit B-126)
- Akzeptanzkriterien:
  - Bei leerer Theke sieht der Spieler auf dem Boden rechts unter der Tür keinen dunklen ovalen Fleck (vermutlich ein Laternenschatten, nicht belegt).
  - Der Bauch der sitzenden Gäste ragt nicht mehr in die Holzleiste der Theke (heute 1 bis 2 helle Bildpunkte an ihrer Oberkante).
  - Die Referenzbilder zeigen den neuen Stand.

### B-114 Schema: Durchgang statt Teller, Stücke je Durchgang, Schritte
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-034, E-035, E-037, Team (architekt: kleiner Umbau 1)
- Hängt ab von: nichts (wird mit B-115 und B-116 übernommen)
- Akzeptanzkriterien:
  - Der Spielstand kennt `durchgang` (Rezept, Handgriffe, Zwischenstand) statt `teller`; `platz` entfällt. Ein Durchgang gehört zu keinem Gast.
  - Die Eingabe `durchgangBeginnen` mit Rezept ersetzt `bestellungWaehlen`; `platzBei(ort)` und „Karte angetippt" entfallen.
  - Ein Rezept nennt die Stücke je Durchgang. Die Geste `linie` hat `schritte`, jeder mit eigenem Aufbau und eigenen Linien.
  - Die Architektur beschreibt den neuen Stand.

### B-115 Datendateien: Stücke je Durchgang und Schneideschritte in den Rezepten
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: E-035, E-037, Design 2.4 und 2.5
- Hängt ab von: B-114 (wird zusammen übernommen)
- Akzeptanzkriterien:
  - `lachs-nigiri` ergibt 1 Stück, „Fisch schneiden" hat genau einen Schritt mit der Linie bei x = 12.
  - `gurken-maki` ergibt 8 Stücke. „Gurke legen" hat einen Schritt, „Schneiden" drei Halbierungen mit je einem Wisch (E-037: ganz, Hälften, Viertel, jeweils alles mit einem Schnitt), nach Design 2.5.
  - Das Brett liegt bei M5 mit der Mitte bei [0, −7] (Vorschlag aus dem Design (V)); Rolle, Teile, Linien und Messstrecken bleiben um (0, 0). Heute steht im Rezept noch [0, 0] mit den alten Schnitten.
  - Die Prüfungen der Datendateien laufen durch.

### B-116 Regeln: Spielstand auf Durchgänge umstellen
- Art: Aufräumen
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-034, E-035, Team (architekt: kleiner Umbau 1)
- Hängt ab von: B-114 (wird mit B-114 und B-115 übernommen)
- Akzeptanzkriterien:
  - Der Spielstand hält einen Durchgang ohne Platz, die Eingaben folgen B-114. Stücke je Durchgang und Schritte kommen aus den Rezeptdaten.
  - Die Tests zum Spielstand sind angeglichen und laufen durch. `version` bleibt 1, es ist noch nichts gespeichert worden.
  - Für den Spieler ändert sich nichts.

### B-075 Die Arbeitsfläche sitzt bei jedem Hochformat richtig
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Design 2.1, Team (technical-artist, architekt), E-033 (Tür höher und weiter hinten)
- Hängt ab von: B-074 (gleiche Datei), B-101 (Lage von Gästen, Tür und Laternen)
- Ausgangslage: Die Kamera passt nur bei hohen Formaten. Bei 360 × 640 sind 100 Welteinheiten nur 82 % der Breite, die Mitte sitzt 29 Pixel zu tief. Vorschlag: waagerechten Bildwinkel festhalten und das Bild versetzen. Braucht es dafür auch `game/src/ansicht/szene.ts`, meldet der technical-artist das dem Lead. Der Fehler stört erst, wenn der Finger etwas treffen muss, deshalb Sprint 3 statt 2.
- Akzeptanzkriterien:
  - Bei 360 × 640, 390 × 844, 412 × 915 und 430 × 932 füllen 100 Welteinheiten auf der Theke die Bildschirmbreite, und die Mitte der Arbeitsfläche liegt dort, wo Design 2.1 sie nennt, jeweils auf höchstens 1 %B genau. Ein Test belegt das.
  - Bei allen vier Formaten sieht der Spieler von beiden Gästen Kopf, Halstuch und Brust wie in B-101, die Türöffnung und einen Gast, der in der Tür steht. Die Oberkante der Tür darf angeschnitten sein (nach der Rechnung des architekt ist sie bei 360 × 640 sonst nicht mit „höher und weiter hinten" vereinbar).
  - Beide Laternen sieht er ganz. Lässt sich das nicht zugleich mit der Arbeitsfläche halten, meldet der technical-artist das dem Lead mit Bild.
  - Bei allen vier Formaten ist unter dem freien Rand Platz für die obere Leiste (14 %B) und zwischen ihr und den Köpfen für eine Sprechblase von mindestens 14 × 12 %B (Design 5).
- Vermerk (E-029): Im normalen Browser bleibt auf seinem Handy eine Bildfläche von rund 1080 × 1915 Bildpunkten, also rund 9:16 wie bei 360 × 640. Dort kann die Türoberkante angeschnitten sein, in der installierten App nicht. Er erfährt das vor dem Start. Querformat gehört nicht dazu (E-031).
- Vermerk (Sprint 2): Simuliert mit der neuen Theke schneidet die Korrektur bei 360 × 640 Fisch, Vorhang, Türoberkante und knapp die Hälfte der Laternen ab; tiefer hängen löst es nicht. Vor dem Bau braucht es seine Antwort (Frage 2 oben), sonst zeigt der technical-artist das Ergebnis am Bild. Hinweis des architekt: Kamera nicht drehen oder verschieben, waagerechten Bildwinkel auf 14,08° festhalten und das Bild mit `setViewOffset` versetzen, nur für Szenen mit Arbeitsfläche.

### B-076 Modelle für den zerlegten Lachsblock
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: Design 2.4 (N1), Team (product-owner: stand weder in B-005 noch in B-011)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Es gibt Restblock und Scheibe als eigene Modelle, je drei Fassungen für die Noten: Die Kante ist gerade, leicht schräg oder deutlich schräg, und der Spieler erkennt den Unterschied.
  - Aneinandergelegt sehen Rest und Scheibe wie der ganze Lachsblock aus, mit dem Schnitt bei x = 12.
  - Ein Test belegt, dass die Schneide des Messers auf seiner Achse liegt (heute fällt ein Fehler dort nicht auf).
- Hinweis (architekt): nicht tiefer bauen; Rest und Scheibe je im vollen Raster 60 × 11 × 30, der fehlende Teil bleibt leer.

### B-006 Das Spiel spürt den Finger
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: E-002 (selbst Hand anlegen), Design 2.2
- Hängt ab von: B-001 (gebaut)
- Akzeptanzkriterien:
  - Aufsetzen, Ziehen und Absetzen des Fingers kommen sofort und an der richtigen Stelle der Arbeitsfläche an (`LeseFinger` laut Architektur).
  - Legt der Spieler weitere Finger auf, ändert sich nichts.
  - Nimmt er einen Anruf an oder wechselt die App, gilt die Geste als abgebrochen.

### B-007 Regeln: Lachs schneiden (Linie folgen)
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.2, 2.3, 2.4 (N1), E-037, Team (architekt)
- Hängt ab von: B-116
- Akzeptanzkriterien:
  - Fährt der Spieler die Linie ab, entsteht der Schnitt und er bekommt eine der drei Noten nach Design 2.3 und 2.4.
  - Er darf absetzen und am erreichten Ende weitermachen; eine zu kurze oder weit entfernte Geste löst nichts aus.
  - Wie schnell er wischt, ändert die Note nicht.
  - „Linie folgen" ist ein eigener Baustein, der weder Durchgang noch Note voraussetzt (später für Vorbereiten).
  - Die Grenzwerte kommen aus den Balancing- und Rezeptdaten; Tests belegen jede Note.
  - Damit später auch das Maki-Halbieren sauber geht: (1) Der Baustein nimmt eine Liste von Linien samt Maßen entgegen, nie „die eine Linie" oder fest x = 12. (2) „Alle Linien fertig" heißt nicht „Handgriff fertig"; das entscheidet die Ebene darüber, die auch die Schritte weiterschaltet. (3) Er liefert je Linie den ungerundeten mittleren Abstand; die Note bildet die Ebene darüber, beim Maki als einfaches Mittel der Schnittwerte, nicht nach Strecke gewichtet. (4) Die Pause zwischen den Halbierungen mit neuem Aufsetzen gehört in den Ablauf, nicht in den Baustein. (5) Linien dürfen senkrecht oder waagerecht liegen. (6) Der Zwischenstand bleibt eine flache Liste über alle Schritte.
  - Eine Auswahl zwischen mehreren offenen Linien braucht es nicht: Beim Maki gibt es je Schnitt nur eine Linie (E-037).

### B-008 Ansicht: Nahansicht mit Lachsschnitt
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-002, Design 2.1, 2.2, 2.4, 5
- Hängt ab von: B-005, B-007, B-075, B-076, B-077, B-101
- Akzeptanzkriterien:
  - Auch beim Schneiden bleiben beide Gäste am Tresen zu sehen, nichts von der Arbeit verdeckt Gesicht oder Halstuch (E-032).
  - Gegenstände und Linie erscheinen auf dem Bildschirm genau dort, wo die Regeln sie erwarten (Koordinaten nach Design 2.1, trotz schräger Kamera, nach B-077). Ein Test belegt das für mehrere Punkte am Rand und in der Mitte.
  - Brett und Lachsblock erscheinen in den Maßen aus Design 2.4, auch in der Tiefe.
  - Als Ausgangswert dient die Kamera für 1 Welteinheit = 1 %B: Ort (0, 348, 212), Ziel (0, 0, -60), Bildwinkel 30.
  - Der Lachsblock liegt auf dem 4 dicken Brett, nicht darin; das Anheben verschiebt keine Messung. Das Messer liegt flach, sein Ursprung ist die Schneide.
  - Die gestrichelte Linie ist zu sehen, das Messer folgt dem Finger, der Schnitt öffnet sich dahinter, die Scheibe kippt je nach Note.
  - Bei „Sauber" vibriert das Handy kurz und ein Glanzstreifen läuft über das Werkstück (Design 2.2).
  - Fehlt ein Modell, sieht der Spieler einen einfachen Platzhalter, und das Spiel läuft weiter (heute bricht `ladeModell` ab).
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Ansicht den richtigen Stand.
- Hinweise (architekt, code-reviewer, Sprint 2): je Werkstück eine `Group`, gedreht und gekippt wird das Netz darin; der Fuß steht auf der wirklichen Auflage, nur x und z kommen aus der Arbeitshöhe; Toleranz im Test Orte 0,5 %B, Maße von Brett und Block 1 %B; die Breite in der Mitte der Oberseite messen; der Ursprung der Scheibe ist die Mitte des ganzen Blocks, die Kippachse wird eigens gesetzt; der Platzhalter braucht eine angenommene Höhe.

### B-009 Lachs schneiden ist auf dem Handy spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), E-001, E-005, E-006, E-010, E-020
- Hängt ab von: B-002 (erledigt), B-006, B-008, B-074
- Akzeptanzkriterien:
  - Er wird gefragt, ob auf seinem Handy Doppeltippen oder Herunterziehen etwas auslösen (Zoomen, Neuladen). Beim Schneiden löst beides nichts aus. (Aus B-001 übernommen; belegt ist das Wischen bisher nur im Browsertest, das Doppeltippen gar nicht.)
  - Falls noch unbeantwortet (B-101): Er wird gefragt, ob ihm die Theke gefällt und ob es passt, dass keine Sojaschale und Stäbchen darauf liegen (aus B-002). Die Sitzordnung hat er mit E-032 und E-033 beantwortet.
  - Mit der Veröffentlichung bekommt er auch fürs iPhone den Prüfpunkt: Lachs schneiden mit dem Finger, ohne dass die Seite scrollt oder zoomt (E-031).
  - Der Spieler öffnet das Spiel, der Lachsblock liegt ohne weiteres Antippen bereit, und er schneidet ihn mit dem Daumen.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich das Schneiden weder hakelig noch kompliziert anfühlt.
  - Er urteilt außerdem, ob es ruhig und genau ist: Der Schnitt sitzt dort, wo der Finger fährt, und reagiert sofort. Was nicht trägt, wird nachgebessert, bevor der nächste Handgriff als gut gilt (E-010).
  - Er sagt nach seinem Eindruck, ob es für ihn flüssig läuft, ja oder nein. Bei Nein folgt B-090.
  - Er wird gefragt, ob der Finger die Linie so verdeckt, dass „Sauber" Glückssache ist (Design 6, „Am Handy zu prüfen"). Wenn ja, ändert sich nur der Grenzwert.
  - Er wird gefragt, ob beim Bewegen Kanten flimmern oder feine Risse in Flächen zu sehen sind (Entscheidung 0007) und ob die Lichtbahnen im Lack gestreift wirken (B-089).
  - Solange der nächste Handgriff fehlt, kann er nach erneutem Öffnen wieder schneiden.
  - Er meldet für sein Android-Handy, ob es bei „Sauber" vibriert.
  - Er wird gefragt, ob die Tür im Browser passt, auch wenn ihre Oberkante dort angeschnitten sein kann (B-075).

### B-078 Schattierung in Ecken und Fugen: Verfahren festlegen
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-024, Entscheidung 0007
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Eine Entscheidung sagt, wie die Schattierung vorab eingerechnet wird, obwohl es keine Texturen gibt, die Farben an den Eckpunkten stehen und seit B-003 gleichfarbige Flächen verschmolzen sind. Sie wird nicht bei jedem Bild neu berechnet.
  - Sie sagt, ob nur innerhalb eines Modells schattiert wird oder auch zwischen feststehenden Dingen (Hocker, Theke, Wand), und was bei bewegten Dingen geschieht.
  - Sie nennt die Folgen für Dreiecke und Aufbauzeit gegen die Grenzen für das Handy und welche Bereiche etwas ändern müssen (B-050, B-079).

*Ende Sprint 3.*

**Direkt nach dem Lachsschneiden: Schattierung.** Reihenfolge für Sprint 4 vorgeschlagen: zuerst B-050 und B-079, parallel das Nigiri ab B-010.

### B-050 Schattierung in Ecken und Fugen, vorab eingerechnet
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: E-024 (Wunsch), E-001, E-023; Idee vom technical-artist („der größte Gewinn fürs Aussehen")
- Hängt ab von: B-078
- Akzeptanzkriterien:
  - Ecken, Fugen und Aufstandsflächen wirken für den Spieler sichtbar plastischer (Vergleichsbild vorher und nachher).
  - Die Schattierung wird beim Aufbau oder davor eingerechnet, nicht bei jedem Bild.
  - Die Szene bleibt innerhalb der Grenzen für das Handy; Zeichenaufrufe, Dreiecke und Aufbauzeit werden vorher und nachher gemeldet.
  - Bewegte Werkstücke ziehen keinen falschen Schatten mit.

### B-079 Schattierung im Stil abstimmen
- Art: Feature
- Bereich: grafik (`game/src/grafik/`, Stilvorgabe)
- Status: offen
- Herkunft: E-024, E-023
- Hängt ab von: B-050
- Akzeptanzkriterien:
  - Die Stärke ist so abgestimmt, dass Spiegelung und Leuchten der Blickfang bleiben und keine Fläche schmutzig wirkt. Das Material ist angepasst, falls B-078 das verlangt.
  - Die Stilvorgabe beschreibt die Schattierung als gebaut.
  - Der Stakeholder sieht vorher und nachher und wird gefragt, ob es ihm gefällt.

**Danach, der Rest von Phase 1.**

### B-010 Regeln: Lachs-Nigiri vollständig
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-006, E-010, Design 2.2, 2.3, 2.4 (N2 bis N5)
- Hängt ab von: B-007, B-061, B-116
- Akzeptanzkriterien:
  - Ein Durchgang ergibt genau 1 Nigiri (E-035).
  - Nach dem Schnitt formt der Spieler den Reis durch Kreisen, legt den Fisch auf, drückt durch Tippen an und richtet auf dem Teller an, in fester Reihenfolge mit kurzem Übergang.
  - Beim Reisformen zählt jedes Kreisen um den Reis, bis insgesamt 720 Grad erreicht sind. Der Abstand zur Führung bestimmt nur die Note.
  - Beim Andrücken tippt der Spieler zwei Markierungen je einmal an. Ein Tipp auf schon Gedrücktes lässt das Nigiri nur federn.
  - Ablegen, Tippen und Kreisen werden nach Design 2.3 und 2.4 gemessen und benotet, je mit Tests.
  - Die Gesten Ablegen, Tippen und Linie folgen sind wiederverwendbar, auch ohne Teller und Note.

### B-011 Modelle für das Lachs-Nigiri
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: Design 2.4, Vision (Platzhaltergrafik genügt)
- Hängt ab von: B-005
- Akzeptanzkriterien:
  - Der Spieler erkennt Reishäufchen, Reisballen und Lachsscheibe; die Modellnamen passen zum Rezept `lachs-nigiri`.

### B-012 Ansicht: Nigiri von Reis formen bis Anrichten
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.3, 2.4
- Hängt ab von: B-008, B-010, B-011
- Akzeptanzkriterien:
  - Der Spieler sieht bei N2 bis N5 die Führung, das Ziel und die sofortige Reaktion wie in Design 2.4 beschrieben.
  - Gezogene Gegenstände schweben über dem Finger, sodass der Daumen sie nicht verdeckt (Design 2.3).
  - Er kann am Handy ein Nigiri vom Block bis auf den Teller machen.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Ansicht den richtigen Stand.

### B-024 Ansicht: Rückmeldung und Hilfe-Hand
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.2, E-010
- Hängt ab von: B-012
- Akzeptanzkriterien:
  - Jede Note zeigt ihre sichtbare Reaktion und Vibration nach Design 2.2, sofort beim Handgriff.
  - Die Hilfe-Hand macht die Geste nach den Regeln in Design 2.2 vor und verschwindet, sobald der Finger aufsetzt.

### B-025 Klänge für Noten und Handgriffe
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: Design 2.2 und 2.4, E-010, Stilvorgabe „Klang" (Richtung nur Vorschlag, Stakeholder hat sich noch nicht geäußert)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Jede Note hat einen eigenen freundlichen Ton, dazu kommen die im Design genannten Geräusche (Aufsetzen, Knistern). Es gibt keinen Fehlerton.
  - Die Klänge werden im Browser erzeugt (`SpieleKlang` in `game/src/klang/`), ohne fremde Dateien und ohne Musik.

### B-026 Ansicht: Klänge abspielen
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.2, E-010
- Hängt ab von: B-024, B-025
- Akzeptanzkriterien:
  - Der Spieler hört am Handy zu jeder Note und zu den genannten Handgriffen den passenden Klang.
  - Der Stakeholder spielt das Nigiri an und urteilt, ob es sich meditativ, genau, zuverlässig und cozy anfühlt. Was nicht trägt, wird zuerst nachgebessert, vor Gästen und Maki.

### B-013 Regeln: Qualität je Durchgang berechnen
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-003 (beides zählt), E-034, Design 2.6
- Hängt ab von: B-010, B-117
- Akzeptanzkriterien:
  - Jeder fertige Durchgang bekommt Qualität, Stufe und Blüten nach Design 2.6, berechnet an einer Stelle. Jedes Stück daraus trägt diese Qualität (V).
  - Die vier Rechenbeispiele aus Design 2.6 bestehen als Tests.
  - Die Qualität einer Bestellung ist der Durchschnitt ihrer Stücke (V, Design 2.6).

### B-014 Bildschirmaufteilung und Blüten-Anzeige
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.6 und 5
- Hängt ab von: B-013
- Akzeptanzkriterien:
  - Die Anzeigen halten die Aufteilung aus Design 5 ein; oben und unten bleibt der freie Rand.
  - Handgriffleiste und Gästezähler haben ihren Platz in der oberen Leiste direkt unter dem freien Rand (Folge aus E-032; Lage der Handgriffleiste ist Vorschlag des Teams (V)). Keine Anzeige verdeckt Gesicht, Halstuch oder Brust eines Gasts, auch nicht während der Arbeit.
  - Nach dem letzten Handgriff erscheinen nacheinander 1 bis 3 Blüten mit dem Namen der Stufe, ohne Zahl und ohne leere Plätze.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Anzeige das Richtige.

### B-103 Schema: Vorrat, Plätze und Bestellungen (großer Umbau 2)
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-032 bis E-037, Design 2.7, 2.8, Team (architekt)
- Hängt ab von: B-108, B-114 (wird mit B-104 und B-117 übernommen)
- Enthält den Rest des früheren „Gäste, die kommen und gehen" (der Sprint-2-Teil ist B-108). Der servierte Teller entfällt, es gibt ein Servierbrett.
- Akzeptanzkriterien (Einzelheiten beim Schneiden des Sprints, Grundlage Vorbereitungsblatt Abschnitt B):
  - Spielstand: Vorrat (Rezept und Qualität, älteste zuerst), Plätze leer, kommt, sitzt, bedient, geht samt Bestellung, Serviertem und Essfortschritt, gleitende Stücke, Gästezähler, letzte Bestellung und Zahl der Bestellungen, Zufall.
  - Eingaben, Ereignisse, Rezept (Modell des einzelnen Stücks) und Daten (Bretter, Texte der Knöpfe, Zeiten) kennen, was dafür nötig ist.
  - Das Schema weist in `gaeste.arten` Namen ab, die nicht mit `gast-` beginnen (an der Namensregel hängt das Spiegelbild, B-102).
  - Die Architektur beschreibt, dass der Weg eines Gasts an der Spielzeit hängt. Zwei Entscheidungen sind protokolliert: Vorrat und Zufall im Spielstand; gleiche Stücke gemeinsam zeichnen (Grenze 150 Zeichenaufrufe, gerechnet rund 159 bei vollem Vorrat).

### B-104 Datendateien: Vorrat, Bestellungen und Zeiten
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: E-033 bis E-037, Design 2.7, 5
- Hängt ab von: B-103 (wird mit B-103 und B-117 übernommen)
- Enthält den Rest der früheren „Zeiten für Kommen und Gehen" (der Sprint-2-Teil ist B-109).
- Akzeptanzkriterien:
  - In den Daten stehen die Werte aus Design 2.7: nächster Gast nach 1 Sekunde, Gehen 2,5 (davon Winken 0,5 (V)), Essen je Stück 3 (V), Platz für 6 Nigiri und 16 Maki, die 12 möglichen Bestellungen und die ersten zwei festen, Lage und Platz der Bretter, Texte der Knöpfe.
  - Die Prüfungen der Datendateien laufen durch.

### B-117 Regeln: Spielstand auf Vorrat und Bestellungen umstellen
- Art: Aufräumen
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-034, E-035, E-037, Team (architekt: großer Umbau 2)
- Hängt ab von: B-103, B-104, B-116 (wird mit B-103 und B-104 übernommen)
- Akzeptanzkriterien:
  - Der Spielstand folgt B-103, die Tests sind angeglichen und laufen durch. `version` bleibt 1.
  - Weitere Kriterien werden ausgearbeitet, wenn der Sprint ansteht.

### B-118 Regeln: Vorrat fertiger Stücke
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-034, E-035, E-037, Design 2.7 „Vorrat"
- Hängt ab von: B-013, B-117
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Fertige Stücke kommen in den Vorrat, der Spieler darf ohne Bestellung vorarbeiten, nichts verdirbt.
  - Passen nicht alle Stücke eines Durchgangs hinein, beginnt er nicht; es wird nichts weggeworfen und es gibt keinen Fehlerton.

### B-015 Regeln: Gäste, Bestellungen und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-001, E-002 (kein Druck), E-009, E-018, E-032 bis E-037, Design 2.7
- Hängt ab von: B-013, B-117, B-118
- Neu nach E-033 bis E-037: Gäste bestellen Stückzahlen statt eines Tellers und werden aus dem Vorrat bedient. Zuerst die Nigiri-Runde, in der jeder Gast 2 Nigiri bestellt (V); Zufall und gemischt folgen mit B-123.
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Gäste kommen, bestellen, bekommen ihre Stücke auch in Teilen (E-037), essen, was hinübergereicht wird, und hoppeln zufrieden hinaus; sie warten unbegrenzt.
  - Die Katze tritt beim allerersten Start herein, der Frosch nach dem ersten Servieren (Design 2.7). Die Vorstufe aus B-110 endet.
  - Niemand bekommt mehr oder etwas anderes, als er bestellt hat.
  - Ein Zeitschritt von 10 Sekunden ergibt dieselben Ereignisse in derselben Reihenfolge wie 100 Schritte von 0,1 Sekunden (Test). Die Zahl der Hocker kommt aus den Daten.

### B-016 Bestellkarten und Gästezähler
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: E-033, E-034, Design 2.7 und 5
- Hängt ab von: B-014, B-015
- Neu nach E-034: Karten zeigen je Sorte die noch fehlenden Stücke und werden nicht mehr angetippt; statt Tellern werden bediente Gäste gezählt.
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Zwischen zwei Durchgängen sieht der Spieler je Gast eine Karte an fester Stelle (Design 5) mit Bild und Zahl der fehlenden Stücke, bei Erledigtem ein Häkchen.
  - Rechts oben steht der Gästezähler (V), auch vor der Laterne gut lesbar.
  - Es gibt keine Uhr, keine Warteanzeige, kein Geld. Auch nur aus dem Spielstand zeigt die Anzeige das Richtige.

### B-080 „Inhalte prüfen" erkennt falsche Gäste und fehlende Plätze
- Art: Aufräumen
- Bereich: engine (`game/tools/`)
- Status: offen
- Herkunft: Team (architekt)
- Hängt ab von: B-104 (für die Prüfung der Bestellungen)
- Akzeptanzkriterien:
  - Es meldet einen Fehler, wenn eine mögliche Bestellung nicht erfüllbar ist oder nicht aufs Servierbrett passt.
  - „Inhalte prüfen" meldet einen Fehler, wenn `gaeste.arten` ein Modell nennt, das es nicht gibt.
  - Es meldet einen Fehler, wenn die Spielszene weniger Plätze nennt als `gaeste.hocker`.

### B-017 Tiergäste als Modelle
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-005, E-018, Design 2.7, Stilvorgabe
- Hängt ab von: B-003, B-005
- Akzeptanzkriterien:
  - An der Theke sitzen Tiere, keine Menschen; mindestens drei sind gut unterscheidbar, weil Gäste wechseln. Gleichzeitig sitzen zwei.
  - Dass die Tiere nicht mehr fest in der Szene `theke` stehen, ist schon mit B-105 erledigt (Sprint 2); ab B-018 kommen sie aus dem Spielstand.
  - Mit zwei Gästen bleibt die Szene innerhalb der Grenzen für das Handy.

### B-068 Sitzregel für ein drittes Tier
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-005, Design 2.7, Team (code-reviewer)
- Hängt ab von: B-017
- Ausgangslage: Nach Design 2.7 behält jeder Hocker sein Tier. Bei zwei Hockern käme ein drittes Tier nie.
- Akzeptanzkriterien:
  - Design 2.7 enthält eine neue Sitzregel ohne Zufall, nach der an den zwei Hockern mindestens drei verschiedene Tiere auftauchen und nie zwei gleiche nebeneinander sitzen.
  - Die Datendatei nennt mindestens drei Tiere (`gaeste.arten`).

### B-086 Regeln: Neue Sitzregel für die Tiere
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-005, Design 2.7
- Hängt ab von: B-015, B-068
- Akzeptanzkriterien:
  - Der Spieler bekommt an der Theke mindestens drei verschiedene Tiere zu sehen, nach der Regel aus B-068. Ein Test belegt die Reihenfolge.
  - Nach einer Unterbrechung sitzt dasselbe Tier am selben Platz.

### B-018 Ansicht: Gäste und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-005, E-009, E-018, E-032 bis E-037, Design 2.7
- Hängt ab von: B-012, B-015, B-017, B-024, B-080, B-101, B-102, B-119, B-121, B-122
- Neu nach E-034: Statt eines Tellers kommen die Stücke auf ein Servierbrett vor dem Gast; Antippen eines Gasts bewirkt nichts.
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Der Spieler sieht über jedem Gast die Sprechblase mit den fehlenden Stücken, die Stücke auf dem Servierbrett landen und den Gast eines nach dem anderen essen. Halstuch und Gesicht bleiben frei. Es gibt kein Laufband.
  - Ist die Bestellung bedient, freut sich der Gast, immer erfreut, je nach Blütenzahl.
  - Die Hilfe-Hand macht das Hinüberschieben vor.
  - Der Spieler sieht unter jedem Gast sein Spiegelbild, und es verzieht sich nicht, auch wenn der Gast gestreckt wird oder sich bewegt.
  - Auch nur aus dem Spielstand sitzen die richtigen Gäste an ihrem Platz.
  - Sprechblase, Herzen und anderes, das zu einem Gast gehört, erscheinen im Lack nicht gegen ihn versetzt (Netze, die nicht `gast-…` heißen, werden nach Abstand angehoben; `Sprite`, `Points` und `Line` gar nicht).
- Vermerk (Sprint 2): `theke-gaeste.test.ts` zählt jedes Netz namens `gast-…` als Gast, und `buehne.test.ts` braucht ein stillstehendes Bild; weitere Gast-Netze oder eine Daueranimation ziehen die Tests mit.

### B-119 Ansicht: Vorratsbretter und Hinüberschieben
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-034, E-037, Design 2.7 und 5
- Hängt ab von: B-118, B-015, B-121, B-122
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Der Spieler sieht seine fertigen Stücke auf dem Brett liegen, setzt den Finger darauf und schiebt dem Gast die fehlenden Stücke hinüber.
  - Zu kurz geschoben gleiten sie zurück; nichts geht verloren.
  - Was zu einem Gast gehört (Sprechblase, Herzen, Teller, Stücke vor ihm), erscheint im Lack nicht gegen ihn versetzt.

### B-120 Knöpfe „Nigiri machen" und „Maki machen"
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: E-034, Design 2.7 und 5 (Knöpfe: Vorschlag des Teams (V))
- Hängt ab von: B-118, B-104
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Ein Tipp beginnt einen Durchgang der Sorte, auch ohne Bestellung. Solange es nur Nigiri gibt, sieht der Spieler einen Knopf.
  - Ist das Brett voll, sagt der Knopf das freundlich; ein Tipp lässt nur das Brett wippen.

### B-121 Modelle für Vorrat und Servieren
- Art: Feature
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: offen
- Herkunft: E-034, E-037, Design 2.7 und 5
- Hängt ab von: B-101, B-011
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Der Spieler erkennt zwei Vorratsbretter und das Servierbrett vor jedem Gast; Nigiri sind im Vorrat und beim Gast klar zu erkennen. Halstuch und Gesicht bleiben frei.
  - Die Stilvorgabe ist angeglichen (Teller beim Gast, Tellerzähler, „Arbeitsfläche bleibt leer" gilt nur während eines Durchgangs). Zwei Zeilen in der Sprechblase sind auch klein lesbar.
  - Servierbrett und was zu einem Gast gehört, erscheinen im Lack nicht gegen ihn versetzt. „Nicht angehoben" gilt nur für Dinge, deren Vorderkante vor z = −57 liegt (die Theke reicht bis z = −62).

### B-122 Gleiche Stücke gemeinsam zeichnen
- Art: Aufräumen
- Bereich: grafik (`game/src/grafik/`; sagt die Entscheidung aus B-103 etwas anderes, zieht der Eintrag um)
- Status: offen
- Herkunft: E-034, Team (architekt)
- Hängt ab von: B-103
- Akzeptanzkriterien:
  - Mit vollem Vorrat und vollen Servierbrettern bleibt die Szene bei höchstens 150 Zeichenaufrufen (gemessen), damit das Handy flüssig bleibt. Er ist vor B-018 fertig.

### B-106 Ansicht: Neue Gäste hoppeln herein, gesteuert vom Spiel
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-032, E-033, Design 2.7, Stilvorgabe „Animation"
- Hängt ab von: B-015, B-018, B-110
- Rest nach Sprint 2: Bewegung, Weg und Zeiten sind mit B-110 gebaut. Hier ersetzt der Spielstand die Quelle der Zeit.
- Akzeptanzkriterien:
  - Jeder neue Gast hoppelt herein, wenn ein Platz frei wird. Die Sprechblase zeigt er erst, wenn er sitzt, und unterwegs verdeckt er keine Sprechblase und nicht den Gästezähler.
  - Nach dem Schließen und Öffnen geht ein Gast an derselben Stelle weiter; wer saß, kommt nicht noch einmal herein.

### B-107 Ansicht: Gäste hoppeln wieder hinaus
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-033 („wenn er fertig ist hoppelt er raus"), Design 2.7; das Winken ist Vorschlag des Teams (V)
- Hängt ab von: B-106
- Akzeptanzkriterien:
  - „Fertig" heißt: Bestellung bedient und alles aufgegessen (Design 2.7).
  - Ist ein Gast fertig, hoppelt er in 2 Sekunden auf demselben Weg durch die Tür hinaus, satt und zufrieden. Dann ist der Platz frei.
  - Davor winkt er 0,5 Sekunden (V).

### B-087 Test für die Gäste an der Theke anpassen
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: offen
- Herkunft: Team (qa-tester)
- Hängt ab von: B-017, B-018, B-112 (wird zusammen mit B-018 übernommen)
- Akzeptanzkriterien:
  - `theke-gaeste.test.ts` belegt, dass je Hocker der Gast aus dem Spielstand zu sehen ist, nicht mehr das fest in der Szene sitzende Tier.

### B-019 Nigiri-Runde mit Gästen und Anzeigen spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), Design 1, E-006, E-009, E-010, E-034, E-037
- Hängt ab von: B-009, B-016, B-018, B-026, B-119, B-120
- Akzeptanzkriterien:
  - Der Spieler macht Nigiri, auf Bestellung oder auf Vorrat, schiebt sie hinüber und macht weiter, ohne Ende.
  - Er urteilt, ob sich das Aufbauen eines kleinen Vorrats und das Bedienen daraus befriedigend anfühlt (E-037).
  - Nach dem Anspielen urteilt er, dass sich kein Handgriff des Nigiri hakelig oder kompliziert anfühlt und das Ganze ruhig und cozy ist.
  - Der vorläufige Sofortstart aus B-009 ist entfallen.

### B-020 Regeln: Gurken-Maki
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.5 (M1 bis M6), E-006, E-010, E-035, E-037
- Hängt ab von: B-010, B-117
- Akzeptanzkriterien:
  - Der Spieler legt das Noriblatt, verteilt den Reis, legt die Gurke, rollt, schneidet dreimal (ganz, Hälften, Viertel, jeweils alles mit einem Schnitt) und richtet an. Es werden immer 8 Stücke.
  - Die Note fürs Schneiden ist das einfache Mittel der drei Schnittwerte.
  - Beim Rollen wird die Schräge einmal über den ganzen Rollweg gemessen: Sauber bis 15 Grad, Ordentlich bis 25 Grad.
  - „Reis verteilen" und „Rollen" werden nach Design 2.5 gemessen und benotet, je mit Tests.

### B-021 Modelle für das Gurken-Maki
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: Design 2.5, Vision (Platzhaltergrafik genügt)
- Hängt ab von: B-003, B-005
- Akzeptanzkriterien:
  - Der Spieler erkennt Bambusmatte, Noristapel, Noriblatt, Blatt mit Reis, belegtes Blatt und Makirolle; die Modellnamen passen zum Rezept `gurken-maki`.
  - Neu nach E-035, E-037: Er erkennt Hälften, Viertel und 8 einzelne Maki (das heutige Modell zeigt vier). Vier Viertel hintereinander sind 56 %B hoch, das Brett 58; am Bild wird geprüft, ob das zu knapp wirkt.
  - Am Bild wird auch angesehen, ob bei M5 mit dem Brett bei (0, −7) das hinterste Viertel (rund 7 %B über der hinteren Brettkante) und der schmale Lack vorn (eher rund 4 %B) gut aussehen.
  - Die Bambusmatte hält mit der übrigen Szene die Grenzen für das Handy ein.

### B-081 „Inhalte prüfen" meldet Tippfehler bei Modellen in Rezepten
- Art: Aufräumen
- Bereich: engine (`game/tools/`)
- Status: offen
- Herkunft: Team (code-reviewer)
- Hängt ab von: B-011, B-021, B-076 (erst wenn alle Modelle da sind)
- Akzeptanzkriterien:
  - Nennt ein Rezept ein Modell, das es nicht gibt, meldet „Inhalte prüfen" einen Fehler statt eines Hinweises.

### B-082 Schema: Feld für die nähere Sicht beim Maki-Schneiden
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: Design 2.5 (M5), Team (architekt)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Die Datendateien können den Faktor nennen, auf den die Sicht bei M5 heranrückt. Er steht nirgends fest im Code.

### B-083 Datendateien: Faktor 1,2 für M5 eintragen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: Design 2.5 (M5)
- Hängt ab von: B-082 (wird zusammen übernommen)
- Akzeptanzkriterien:
  - Der Faktor 1,2 steht in den Datendateien, der Vermerk bei M5 im Design-Dokument ist entsprechend entfernt.

### B-022 Ansicht: Gurken-Maki
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.5 und 5, E-006, E-010, E-035, E-037
- Hängt ab von: B-019, B-020, B-021, B-083, B-119, B-120
- Akzeptanzkriterien:
  - Mit dem Maki sieht er das zweite Vorratsbrett und den Knopf „Maki machen"; die 8 Stücke gleiten in den Vorrat.
  - Er urteilt, ob sich das Aufbauen und Bedienen aus beiden Brettern befriedigend anfühlt (E-037).
  - Noten, Vibration, Klang und Hilfe-Hand sind beim Maki so vollständig wie beim Nigiri.
  - Der Spieler sieht bei M1 bis M6 Führung und Reaktion wie in Design 2.5; die Matte rollt sich mit seinem Finger.
  - Beim Schneiden rückt die Sicht näher und danach zurück; die Schnitte liegen weiter genau unter dem Finger.
  - Er kann eine Maki-Bestellung am Handy vollständig erfüllen.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich das Maki wie echtes Sushi-Machen anfühlt und kein Handgriff hakelig oder kompliziert ist.
  - Er wird zu den Punkten aus Design 6, „Am Handy zu prüfen", gefragt: Sucht er beim Reisverteilen die letzten Lücken? Verdirbt der Bogen des Daumens beim Gurkelegen die Note? Verdeckt der Finger beim Schneiden die Linie? Wenn ja, ändern sich nur Zahlen.

### B-023 Handgriffleiste
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.2 und 5
- Hängt ab von: B-016
- Akzeptanzkriterien:
  - Während eines Durchgangs sieht der Spieler den Namen des Handgriffs und je Handgriff ein Symbol: Note, pulsierend oder kommend.
  - Es gibt kein Rot und kein Kreuz.
  - Die Leiste sitzt oben unter dem freien Rand, 60 × 14 %B, mittig (Vorschlag des Teams (V), Folge aus E-032). Sie verdeckt keinen Gast und keine Sprechblase.
  - Name und Symbole sind auf eigenem dunklem Grund lesbar, auch vor Laternen und Vorhang.
  - Beim ersten Anspielen wird der Stakeholder gefragt, ob die Leiste oben passt, obwohl sie Teile von Vorhang und Laternen verdeckt.

### B-027 Regeln: Unterbrechen mitten im Durchgang
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Vision (jederzeit unterbrechbar), Design 2.8, Architektur „Spielstände", E-034
- Hängt ab von: B-015, B-118 (Maki-Zwischenstände kommen mit B-020 dazu)
- Akzeptanzkriterien:
  - Aus einem gespeicherten Stand geht es mitten im Handgriff mit allen Zwischenständen, Vorrat, Gästen, Bestellungen und Gästezähler weiter.
  - Gerade geschobene Stücke liegen wieder im Vorrat; schon gleitende gelten als angekommen.
  - War ein Gast gerade unterwegs, setzt er seinen Weg an derselben Stelle fort; eine Pause am freien Platz läuft mit der Restzeit weiter (E-032, Design 2.8).
  - Ein beim Abbruch gezogener Gegenstand liegt wieder an seinem Ausgangsort.
  - Ein unlesbarer Stand wird erkannt und führt nicht zum Absturz.
  - Als unlesbar gilt auch ein Stand ohne Plätze.
  - Nennt ein Stand einen Gast, zu dem es kein Modell (mehr) gibt, stürzt nichts ab und Vorrat und Zähler bleiben erhalten; was der Spieler stattdessen sieht, ist vorher festgelegt und getestet.

### B-028 Spielstand auf dem Handy speichern und laden
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision, Design 2.8, Architektur „Spielstände"
- Hängt ab von: B-019, B-027
- Akzeptanzkriterien:
  - Der Spieler schließt das Spiel mitten im Durchgang, öffnet es wieder und macht genau dort weiter; die Hilfe-Hand erscheint sofort.
  - Während seiner Abwesenheit ist niemand gekommen oder gegangen.
  - Ein unlesbarer Stand (Prüfung aus B-027) wird nicht gelöscht, sondern beiseitegelegt, und das Spiel beginnt neu.

### B-029 Gesamtdurchlauf und Beispielstand prüfen
- Art: Feature
- Bereich: test
- Status: offen
- Herkunft: Architektur „Spielstände", Arbeitsregeln
- Hängt ab von: B-022, B-028
- Akzeptanzkriterien:
  - Ein Test spielt Nigiri- und Maki-Durchgänge mit Vorrat und Gästen durch, unterbricht dabei und setzt fort.
  - Zur ausgelieferten Version liegt ein Beispielstand in `game/tests/spielstaende/`, der sich laden lässt.

### B-030 Regeln: Messwerte je Handgriff, Durchgang und Bestellung liefern
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 6
- Hängt ab von: B-015, B-020
- Akzeptanzkriterien:
  - Je Handgriff, Durchgang und Bestellung liegen die Werte vor, die Design 6 nennt (auch der Vorrat zu Beginn eines Durchgangs). Der Spieler sieht davon nichts.

### B-031 Messwerte auf dem Handy festhalten
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Design 6
- Hängt ab von: B-028, B-030
- Akzeptanzkriterien:
  - Die Messwerte bleiben nach Schließen und Öffnen erhalten, getrennt vom Spielstand, ohne dass der Spieler ein Stocken bemerkt.

### B-032 Auswertung gegen die Zielwerte
- Art: Feature
- Bereich: test
- Status: offen
- Herkunft: Design 6 (spielspass-analyst)
- Hängt ab von: B-031
- Akzeptanzkriterien:
  - Aus aufgezeichneten Messwerten entsteht ein Vergleich mit den Zielwerten aus Design 6, mit Hinweisen, worauf beim Anspielen zu achten ist.
  - Der Vergleich nimmt die Punkte „Am Handy zu prüfen" aus Design 6 mit auf (auch Hinüberschieben und Wiederholung bei den Bestellungen) und die neuen Zielwerte je Durchgang.

### B-123 Regeln: Zufällige und gemischte Bestellungen
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-033, E-034, E-037, Design 2.7 „Bestellung" und „Zufall"
- Hängt ab von: B-015, B-022
- Akzeptanzkriterien:
  - Gäste bestellen zusammen 2 bis 6 Stücke, auch gemischt, aus 12 gleich wahrscheinlichen Bestellungen (V); zuerst fest 2 Nigiri für die Katze und 2 Maki für den Frosch (V). Nie zweimal dieselbe hintereinander (V), nichts, was der Spieler noch nicht machen kann.
  - Eine sichtbare Bestellung ändert sich nicht mehr, auch nicht durch Schließen und Öffnen.
  - Für die Umsetzung gelten die sechs Regeln für den Zufall im Vorbereitungsblatt (wiederholbar testbar).

**Kleines und Aufräumen in Phase 1.** Passt neben größere Einträge oder in den Aufräum-Sprint.

### B-128 Bei verlorenem Grafikkontext bleibt die Fläche dunkel statt weiß
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`; liegt die Lösung in `game/index.html` oder in `engine`, meldet der technical-artist das dem Lead)
- Status: offen (nach E-025 früh: in Sprint 3 mit B-075 mitnehmen, wenn Luft ist, sonst Sprint 4)
- Herkunft: Team (qa-tester, Gesamttest Sprint 2), E-025
- Hängt ab von: nichts
- Ausgangslage: Während des Verlusts ist die Fläche weiß. Kommt der Kontext nicht zurück, bliebe sie vermutlich so. Ob das in 0.1.0 auch so war, ist nicht geprüft.
- Akzeptanzkriterien:
  - Entzieht das Handy den Grafikkontext, sieht der Spieler eine dunkle Fläche, nie eine weiße, auch wenn der Kontext nicht zurückkommt.
  - Ein Test belegt das.

### B-129 Test: Die Schrittzahl folgt aus den Daten
- Art: Aufräumen
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: Team (code-reviewer, Review B-110)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Ein Test mit `hereinkommen: 2.1, schritt: 0.7` schlägt fehl, wenn ein fest eingebautes 0,5 oder eine feste Schrittzahl 4 im Code steht.

### B-130 Tests zur Theke: Gäste schauen zum Spieler und sitzen, wo sie sollen
- Art: Aufräumen
- Bereich: grafik (`game/src/grafik/`, vor allem `theke.test.ts`)
- Status: offen
- Herkunft: Team (code-reviewer, Reviews B-101 und B-112)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Je ein Test schlägt fehl, wenn ein sitzender Gast um mehr als 15 Grad vom Spieler weggedreht ist, wenn die Laternen auf der alten Höhe (62) oder vor den Gästen hängen, wenn ein Gast 10 Einheiten in die Theke geschoben ist oder ein Absprungpunkt seitlich hinausliegt (x = ±60).

### B-131 Tests im fertigen Spiel: aussagekräftig bei Rot und unter Last
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: offen
- Herkunft: Team (qa-tester, code-reviewer)
- Hängt ab von: B-127 (ändert die Referenzbilder)
- Akzeptanzkriterien:
  - `start.browser.ts` schreibt jedes Bild gleich nach der Aufnahme, damit bei Rot die Bilder dieses Laufs daliegen.
  - Der Test „passt sich an, wenn sich die Fenstergröße ändert" wartet mit `expect.poll` etwa 15 Sekunden statt 1.
  - Ein Test am Build mit echter Uhr wartet, bis sich das Bild vom ersten unterscheidet.
  - Ein Bildvergleich der Szene `theke` mit `referenz/theke.png` schlägt fehl, wenn das Spiegelbild seitlich versetzt ist oder der Spiegel bei y = −6 oder −100 liegt.
  - Ein Test schlägt fehl, wenn ein Gast samt Hüpfer höher als 56 wird (Stilvorgabe).

### B-132 Bild-Befehl und Bildschleife: Fehlermeldungen und Untergrenze
- Art: Aufräumen
- Bereich: engine (`game/tools/`, `game/src/engine/`)
- Status: offen
- Herkunft: Team (code-reviewer, Review B-111)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - `--zeit -1` und `--zeit` ohne Wert enden mit unserer Meldung statt einer englischen von Node.
  - Die Werkstattseite weist einen leeren oder unlesbaren Wert für `zeit` ab, statt ihn still als 0 oder NaN zu nehmen.
  - Ein Test schlägt fehl, wenn die Untergrenze 0 in der Bildschleife wegfällt.

### B-133 Stoff sieht aus wie Stoff, und die Stilvorgabe widerspricht sich nicht
- Art: Aufräumen
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: offen
- Herkunft: Team (technical-artist, code-reviewer, architekt)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Spieler sieht am Vorhang in `tuer` keinen Glasurglanz; dasselbe gilt für `noren` in `stil-referenz`. Die Referenzbilder zeigen das.
  - In der Stilvorgabe sagt der Abschnitt „Spiegelung in der Theke" nicht mehr zugleich „zeigt nur die Laternen" und „zeigt auch die Köpfe".
  - Der Satz „`groesse` ist immer 1" nennt die dauerhafte Streckung in der Tiefe durch `ansicht` (Entscheidung 0011).

### B-090 Weniger Rechenleistung für den Lack, nur falls es ruckelt
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen (wird nur gebaut, wenn der Stakeholder Ruckeln meldet, dann sofort nach oben)
- Herkunft: E-020, Architektur „Tiefer Spiegel"
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Gespart wird in dieser Reihenfolge, nach jedem Schritt urteilt der Stakeholder: zuerst die Lichtbahn, dann der tiefe Spiegel aus.
  - Wird der tiefe Spiegel abgeschaltet (in `theke.json` y = 0,05; am Tresen blieben dann nur die Köpfe der Gäste im Lack), zieht `theke.test.ts` im selben Zug mit, und der Stakeholder wird vorher gefragt.

### B-097 App-Symbol mit durchsichtigem Hintergrund, soweit das Handy es zeigt
- Art: Feature
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: offen
- Herkunft: E-030 (Verfeinerung, „wäre noch geil"), ändert die mit E-025 bestätigte Festlegung „Hintergrund `nacht`, deckend"
- Hängt ab von: B-099 (zuerst der Fehler; er nutzt die vorhandene Datei, dadurch entsteht nichts doppelt)
- Ausgangslage: Nach Kenntnis des Leads machen Android-Starter aus einem durchsichtigen Hintergrund meist eine weiße oder selbst gewählte Fläche; geprüft ist das nicht. Der Lead hat gefragt, was er will, falls frei stehend nicht geht; die Antwort steht aus.
- Akzeptanzkriterien:
  - Zuerst ist geklärt und belegt, was der Spieler bei durchsichtigem Hintergrund auf seinem Android-Startbildschirm und auf einem iPhone tatsächlich sieht. Was ohne Gerät nicht prüfbar ist, ist so benannt.
  - Der Stakeholder sieht Fassungen nebeneinander (mindestens die heutige und die durchsichtige, so wie das Handy sie zeigen würde) und wählt, bevor etwas veröffentlicht wird.
  - Nach der Veröffentlichung sieht das Symbol auf seinem Startbildschirm aus wie die gewählte Fassung. Er erfährt, ob er dafür neu installieren muss. Die Stilvorgabe beschreibt den gebauten Stand.
  - Bleibt er bei der heutigen Fassung, endet der Eintrag ohne Änderung am Spiel.
- Anmerkung: Braucht es Änderungen am Manifest, an `game/index.html` oder an `game/tests/`, meldet der technical-artist das dem Lead. Seit B-099 nutzt auch das iPhone `symbol-192.png`. Nach Kenntnis des Teams füllt es durchsichtige Stellen dunkel; wird die durchsichtige Fassung gewählt, braucht das iPhone vermutlich eine eigene deckende Datei (sonst schlägt B-100 an). Der Zweig für `data:image/png;` im Test aus B-100 ist heute ungenutzt.

### B-089 Streifen und ausgefranste Ränder im Lack glätten
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Team (qa-tester, technical-artist), E-023
- Hängt ab von: B-009 (zuerst am Handy ansehen)
- Akzeptanzkriterien:
  - Die Lichtbahnen zeigen auch vergrößert keine Querstreifen, die Spiegelbilder der Laternen keine ausgefransten Ränder.
- Vermerk (E-029): Die stufigen Ränder der Laternenspiegelungen sind auf dem Screenshot vom echten Gerät zu sehen. Er hat sie nicht bemängelt, die Reihenfolge bleibt. Vorschlag: zusammen mit B-079 (gleicher Bereich) erledigen, damit es nach E-025 nicht liegen bleibt. Der Streifen im Querformat gehört nicht dazu; er wird nicht gebaut (E-031, B-096).

### B-088 Tests für Tiefenwirkung und Verkleinerungsstufen
- Art: Aufräumen
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Team (code-reviewer, qa-tester)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Fällt die Tiefenwirkung im Shader aus oder fehlen die Verkleinerungsstufen des Spiegelbilds, schlägt je ein Test fehl.

### B-066 Beispielszene entfernen und Stilbild erneuern
- Art: Aufräumen
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: Architektur „Modell", Team (code-reviewer)
- Hängt ab von: B-001
- Akzeptanzkriterien:
  - Die Szene `beispiel` und die Modelle `beispiel-*` sind entfernt, alle Prüfungen laufen durch.
  - `game/assets/referenz/stil-referenz.png` ist neu gerendert (das Bild ist älter als B-003 und weicht vom frischen Rendern in 4.776 Bildpunkten ab, 73 davon deutlich).

### B-092 Nur benutzte Szenen ausliefern
- Art: Aufräumen
- Bereich: engine
- Status: offen
- Herkunft: Team (Befund aus Sprint 1: alle Szenen werden mit ausgeliefert)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Build für den Spieler enthält nur Szenen, die das Spiel benutzt. Der Bild-Befehl kann weiter alle Szenen rendern, das Spiel sieht unverändert aus.

### B-067 Test: Erzeuger und Modelldateien stimmen überein
- Art: Aufräumen
- Bereich: test
- Status: offen
- Herkunft: Entscheidung 0010
- Hängt ab von: B-005
- Akzeptanzkriterien:
  - Ein Test schlägt fehl, wenn eine Modelldatei von dem abweicht, was der Erzeuger liefert.
- Anmerkung: Die ausgelieferten Kopien der App-Symbole prüft schon `game/tests/symbole.test.ts`, sie gehören nicht mehr dazu.

### B-033 Zahlentabellen im Design-Dokument durch Verweise ersetzen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: Team (game-designer)
- Hängt ab von: B-061
- Akzeptanzkriterien:
  - Wo Zahlen bereits in `balancing.json` oder `game/content/rezepte/` stehen, verweist das Design-Dokument darauf. Die Zielwerte in Abschnitt 6 bleiben.
  - Der Satz „Tabelle zieht in die Balancing-Datendatei um" steht an keiner Tabelle mehr, deren Werte dort längst liegen.
  - Der Vermerk bei M5 sagt genau, was offen ist (nur der Faktor 1,2, siehe B-082 und B-083), oder ist mit B-083 entfallen.

## Später

Je Teil ein Eintrag. Kriterien werden ausgearbeitet, wenn die Phase ansteht. Alle beginnen mit der Beschreibung im Design-Dokument.

### B-084 Schema: eigenes Feld für den tiefen Spiegel (vor der zweiten Spiegelfläche, spätestens Phase 2)
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: Architektur „Tiefer Spiegel", Team (code-reviewer, architekt)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Eine Spiegelfläche sagt in einem eigenen Feld, ob sie tief spiegelt. Die Höhe in `ort` hat keine zweite Bedeutung mehr.
  - Aussehen des Lacks und Anheben lassen sich getrennt schalten, weil die Szene `symbol` nur das Aussehen nutzt.

### B-085 Tiefer Spiegel über das eigene Feld (vor der zweiten Spiegelfläche, spätestens Phase 2)
- Art: Aufräumen
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Architektur „Tiefer Spiegel"
- Hängt ab von: B-084
- Zuschnitt: Die Szenendateien `theke` und `symbol` ziehen im selben Zug mit (auch technical-artist).
- Akzeptanzkriterien:
  - Theke und App-Symbol sehen für den Spieler unverändert aus (Vergleichsbild).
  - Eine zweite Spiegelfläche, etwa am Boden, erscheint nicht als Schleier vor den Gästen.

### B-034 Restaurant-Sicht schräg von oben mit nahtlosem Wechsel (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-002, E-012, E-015, Design 1, Entscheidung 0008
- Hängt ab von: B-032, B-085
- Akzeptanzkriterien: noch offen. Leitplanke: Ein Tipp genügt in beide Richtungen, jederzeit, auch mitten im Teller, ohne Nachfrage und ohne Ladebildschirm. Derselbe Raum, dieselben Gäste, derselbe Vorrat und dasselbe angefangene Sushi (E-034). Für die Sicht von oben müssen neben `rueckwand` vermutlich auch `noren`, `laternen` und die Tür ausgeblendet werden. Hier sind die Hocker unter den Gästen zu sehen (E-032). Zu beachten (Sprint 2): Blenden Rückwand und Tür aus, steht ein Gast am Eingang sichtbar im Freien; beim Wechsel genügt es nicht, die Streckung zurückzunehmen, der Ort bleibt verschoben (Entscheidung 0011).

### B-039 Geld für Sushi (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-018, E-021, E-022, Design 1
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen. Leitplanken: Geld kommt aus der Arbeit als Chef. Es wird für jedes Stück (V, seit E-034; vorher je Teller) nach derselben Regel berechnet, egal wer es gemacht hat: mindestens 90 Prozent, die Qualität entscheidet über die letzten 10 Prozent (Startwert fürs Balancing).

### B-040 Erfahrungsleiste (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-003, E-021, E-022
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen. Leitplanke: Erfahrung wird je Stück (V, seit E-034) nach derselben Regel berechnet wie das Geld (B-039), auch für Sushi und Handgriffe des Chefs: mindestens 90 Prozent, die Qualität entscheidet über die letzten 10 Prozent (Startwert fürs Balancing).

### B-069 Der dritte Hocker: erster Kauf und erstes Aufstellen (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-018, E-039, Design 3 „Ausbau des ersten Restaurants" und „Mehr Plätze"
- Hängt ab von: B-034, B-039
- Akzeptanzkriterien: noch offen. Leitplanken: Kommt das Planen dazu, lässt sich zuerst nur dieser eine Gegenstand kaufen, alles andere ist ausgegraut. Der Spieler kauft den Hocker, stellt ihn selbst auf und lernt daran das Platzieren (ein einfaches Aufstellen gehört deshalb schon in Phase 2; „vielleicht" später als Tutorial). Danach hat die Theke drei Plätze, mehr werden es dort nie, und Deko wird frei (B-043). Der Kauf eilt nicht. Zielwert rund 10 Minuten an der Theke. Damit er spürbar ist, essen Gäste länger (Startwert 75 Sekunden je Bestellung statt 3 je Stück, Design 3). Bestellkarten für mehr als drei Hocker passen nicht nebeneinander und brauchen eine neue Anordnung. Alle Gäste warten geduldig.

### B-043 Deko und Einrichten (Phase 2 erste Stücke, Phase 3 Auswahl)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-038, E-039, Vision
- Hängt ab von: B-034, B-039, B-069
- Akzeptanzkriterien: noch offen. Leitplanken: Deko wird frei, sobald der dritte Hocker steht. Im ersten Restaurant gibt es außer Hocker und Deko nichts einzurichten; Möbel und Tische kommen in größeren Restaurants (B-046, B-073). Die Aufteilung auf Phase 2 und 3 ist Vorschlag des Teams (V).

### B-093 Schema: Qualitätsstufe ohne Blüte (Phase 2)
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-021, Design 3 „Der Chef", Team (game-designer)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Die Datendateien können eine Stufe mit 0 Blüten nennen („Schlichter Teller" für Teller vom Chef). Der Gast freut sich auch darüber.

### B-059 Der Chef macht langsam weiter (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-012, E-015, E-021, E-022, Design 3 „Automatik", Entscheidung 0009
- Hängt ab von: B-034, B-039, B-040, B-093
- Akzeptanzkriterien: noch offen. Leitplanken: Hat der Spieler die Theke verlassen, macht der Chef den angefangenen Durchgang fertig, beginnt von selbst neue und füllt den Vorrat (E-034). Er braucht deutlich länger als der Spieler und ist höchstens halb so schnell und halb so gut wie von Hand. Die Qualität eines Durchgangs ist das nach Anteil gewichtete Mittel aus den Handgriffen des Spielers und des Chefs. Geld und Erfahrung folgen für jedes Stück derselben Regel, egal wer es gemacht hat (B-039, B-040); einen eigenen Abzug für Automatik gibt es nicht. Sushi ganz vom Chef trägt keine Blüte (bisherige Festlegung des game-designer). Er gibt nichts aus und macht nie ein Minus. Er ist bevorzugt der eigene Avatar (vom Stakeholder als „vielleicht" genannt). Die Phase ist ein Vorschlag des Teams.

### B-036 Lager: Kühlhaus und Vorräte (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-007, E-008, E-016, Vision, Design 3 und 4
- Hängt ab von: B-034
- Akzeptanzkriterien: noch offen. Leitplanken: Gekühltes kommt ins Kühlhaus, der Rest in die Vorräte. Am Anfang ist der Platz klein und wächst später (B-056). Volles Lager (bestätigt, E-016): Man kann nur so viel kaufen, wie hineinpasst, und sieht das vor dem Kauf. Nichts wird weggeworfen. Einfache Zutaten ohne Geld brauchen keinen Lagerplatz.

### B-057 Einkaufszettel schreiben (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-011, Design 1
- Hängt ab von: B-036
- Akzeptanzkriterien: noch offen. Leitplanke: eigener, ruhiger Schritt vor dem Einkauf, als Auflockerung neben dem Sushi-Machen. Der Zettel zeigt Vorrat und freien Platz.

### B-035 Zutaten einkaufen (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-011, Vision, Design 1
- Hängt ab von: B-057, B-039
- Akzeptanzkriterien: noch offen. Leitplanke: Gekauft wird, was auf dem Zettel steht. Auflockerung, nicht Hauptsache.

### B-048 Einkäufe ins Lager räumen (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-007, E-011, Design 3
- Hängt ab von: B-035, B-036
- Akzeptanzkriterien: noch offen. Leitplanken: Kommt in einfacher Form zusammen mit dem ersten Einkauf. Solange kein Helfer dafür eingestellt ist, räumt der Spieler selbst: Er zieht Kisten ins Kühlhaus oder in die Vorräte, am falschen Ort gleiten sie sanft zurück. Es gibt keine Note und keine Uhr. Im ersten Restaurant räumt er immer selbst ein, dort ist für Helfer kein Platz (E-038).

### B-037 Vorbereiten: Reis kochen, Fisch zerteilen, Zutaten klein schneiden (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-006, E-014, Design 1
- Hängt ab von: B-036
- Akzeptanzkriterien: noch offen. Leitplanke: realistisch, aber cozy, nicht hakelig oder kompliziert; meditativ wie das Sushi-Machen (E-010).

### B-041 Ausrüstung verbessert die Qualität (Phase 2 und 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-003, E-039
- Hängt ab von: B-039
- Akzeptanzkriterien: noch offen. Leitplanke: einmal gekauft (E-016, endgültig im Balancing).
- **Offene Frage an den Stakeholder, vor Phase 2** (E-039): Ist besseres Werkzeug, etwa ein schärferes Messer, im ersten Restaurant auch ausgegraut, oder ging es nur um Dinge, die Platz brauchen? Vorschlag des Teams (V): Werkzeug erlauben, das Kühlhaus bleibt dort klein. Bei „ausgegraut" kommt dieser Eintrag erst nach dem ersten Umzug (B-046).
- **Offene Frage an den Stakeholder, vor der Ausarbeitung** (am 2026-12-31 gestellt, Antwort steht aus): Mit der 90-Prozent-Regel bringen Geschick und Ausrüstung kaum noch Geld. Soll bessere Ausrüstung vor allem schönere Teller und mehr Blüten bringen, oder noch etwas anderes können?

### B-042 Weitere Rezepte (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: Vision, Design 4, E-006 (Zutaten nach und nach)
- Hängt ab von: B-040
- Akzeptanzkriterien: noch offen

### B-044 Lichtstimmung nach der Uhrzeit des Handys (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-005 (tagsüber hell, abends Abendatmosphäre), Architektur „Lichtstimmung nach Uhrzeit"
- Hängt ab von: nichts
- Akzeptanzkriterien: noch offen. Zuerst legt das Design die Umschaltzeiten in `balancing.json` fest. Danach folgen eigene Einträge: Schema mit `tagfarben` (architekt), Licht mit `setzeStimmung` und Referenzbild Tag (technical-artist), weicher Übergang über 8 Sekunden (ansicht), Uhr und `--stimmung` im Bild-Befehl (engine). Zu beachten: Die Farbe `laterne` färbt auch Funken und Blüten; sie dürfen tagsüber nicht mit abgesenkt werden.

### B-045 Endgültiger Stil für Modelle und Oberfläche (Phase 3)
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-001, E-023, Stilvorgabe
- Hängt ab von: B-042
- Akzeptanzkriterien: noch offen. Leitplanke: Der Blickfang entsteht aus Spiegelung, Glanz und Leuchten, nicht aus mehr Geometrie (E-023).

### B-046 Ein anderes Restaurant mieten und mitnehmen, was man hat (Phase 4a)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-016, E-038, Design 3 „Hocharbeiten statt anbauen"
- Hängt ab von: B-043, B-069
- Akzeptanzkriterien: noch offen. Leitplanken: Statt anzubauen mietet der Spieler ein anderes Restaurant mit eigenen Gegebenheiten, jedes weitere hat etwas mehr Platz. Freigeschaltetes nimmt er mit und stellt es dort auf, auch die Küchengeräte („vielleicht"). Es bleibt ein Restaurant zur Zeit. Der Umzug ist nie Pflicht, und nichts geht dabei verloren (V für Gekauftes).
- **Offene Frage an den Stakeholder, vor Phase 2** (E-038): Heißt „mieten" einmal bezahlen, ohne laufende Miete? Vorschlag des Teams (V): ja, es bleibt bei „keine Miete" (E-003).
- Ebenfalls offen (Design 3): was aus dem bisherigen Restaurant wird, bis im Endgame alle offenstehen.

### B-124 Neue Restaurants mit der Stufe des Sushi-Chefs freischalten (Phase 4a)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-038, Design 3 „Hocharbeiten statt anbauen"
- Hängt ab von: B-040, B-046
- Akzeptanzkriterien: noch offen. Leitplanken: Weitere Restaurants muss man freischalten, „vielleicht" über eine Stufe des Sushi-Chefs. Die höchste Stufe gehört zum Chef, nicht zum Restaurant. Freigeschaltetes geht nie verloren.

### B-073 Tische für mehr Gäste in größeren Restaurants (Phase 4a)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-038, Design 3 „Mehr Plätze"
- Hängt ab von: B-046
- Akzeptanzkriterien: noch offen. Leitplanke: nur in größeren Restaurants, nie im ersten. Die Phase ist Vorschlag des Teams (V).

### B-056 Mehr Platz: Kühlhaus ausbauen (Phase 4a)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-008, E-039
- Hängt ab von: B-036, B-039, B-046
- Akzeptanzkriterien: noch offen. Leitplanken: Der Ausbau ist ein Gewinn (mehr Vorrat, mehr Auswahl, seltener einkaufen); ohne ihn geht alles weiter, nur in kleineren Mengen. Nicht im ersten Restaurant (Lesart des Teams (V) aus E-039, offene Frage bei B-041).

### B-049 Personal nimmt in größeren Restaurants Arbeiten ab (Phase 4b)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-015, E-016, E-038, Design 3 „Automatik" und 4
- Hängt ab von: B-046, B-059, B-037, B-048
- Akzeptanzkriterien: noch offen. Leitplanken: Personal gibt es erst in größeren Restaurants, nie im ersten. Es wird einmal gekauft, ohne Löhne (endgültig im Balancing), ist sehr teuer und nie nötig. Höchstens halb so schnell und halb so gut wie von Hand; alles geht auch selbst und dann schneller. Vor dem Kauf sieht der Spieler, welche Arbeit übernommen wird und wie schnell. Jede Reihenfolge funktioniert. Denkbare Helfer (Auswahl offen): Küchenhilfe (etwa Gurken schneiden), Lagerhilfe (räumt ein, wenn der Laster vorfährt), „vielleicht" Einkäufer, Servierer und Backoffice. Was Servierer und Backoffice tun, ist offen. Es geht nicht darum, viel zu automatisieren, sondern Lästiges abgeben zu können.

### B-047 Minispiel: Einkauf im Großhandel (Phase 4b)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-011
- Hängt ab von: B-035
- Akzeptanzkriterien: noch offen

### B-038 Laufband (Running Sushi) in großen Restaurants (Phase 4c)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-009, E-014, E-038
- Hängt ab von: B-046
- Akzeptanzkriterien: noch offen. Leitplanken: nur in Restaurants, die groß genug sind, nie im ersten. Der Spieler legt Stücke aufs Band, die Gäste nehmen sie sich herunter. Mehr Gäste finden Platz, die Theke bleibt, alle Gäste warten geduldig.

### B-070 Alle Restaurants gleichzeitig (Endgame)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-016, E-017, E-038
- Hängt ab von: B-046, B-124, B-049
- Akzeptanzkriterien: noch offen. Leitplanken: Wird frei, sobald der Chef im letzten Restaurant ganz aufgelevelt ist. Der Spieler wechselt zwischen den Restaurants („vielleicht" per Wischen). Wo er nicht ist, arbeitet ein Chef weiter, den er für jedes Restaurant zuerst einstellt.

### B-125 Draußen vor dem Restaurant: Gehweg und Leben an der Straße (später, nicht eingeplant)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-038 (nicht dringend), Design 4 „Draußen vor dem Restaurant"
- Hängt ab von: nichts
- Akzeptanzkriterien: noch offen. Leitplanken: Hinter der Tür ist „vielleicht" ein Gehweg zu sehen. Leute oder Tiere gehen am Fenster vorbei, in Abständen fährt ein Fahrzeug vorbei, Gäste kommen von dort herein. Reine Stimmung: nichts anzutippen, nichts zu zählen, keine Eile. Offen ist, ob draußen nur Tiere unterwegs sind.
- Anmerkung: Heute tritt der Gast aus einer dunklen Türfläche, weil das Material keine Durchsichtigkeit kennt (B-105). Ein sichtbarer Gehweg braucht dafür eine andere Lösung.

### B-072 Gästewünsche (später, nicht eingeplant)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-019, Design 3 „Restaurant planen"
- Hängt ab von: B-039, B-043
- Akzeptanzkriterien: noch offen. Leitplanke: Wer einen Wunsch erfüllt, verdient schnell und einmalig ein wenig Geld. Ein unerfüllter Wunsch hat keine Folgen.

### B-071 Spiel läuft im Hintergrund weiter (langfristig, nicht eingeplant)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-015 (als Möglichkeit genannt), Design 3 „Hintergrundlauf"
- Hängt ab von: B-059, B-049
- Akzeptanzkriterien: noch offen. Leitplanken: 5 bis 10 Prozent des Automatik-Tempos; beim Öffnen wartet nur Gutes, keine Erinnerungen. Zu klären ist dann auch, wie der angefangene Teller des Spielers liegen bleibt, während der Chef einen anderen macht.

## Vorschläge des Teams

Ideen, die nicht vom Stakeholder kommen oder auf sein Ja warten. Sie werden erst eingeplant, wenn er zustimmt.

### B-058 Planen: Speisekarte und Einnahmen-Überblick (Phase 4a)
- Art: Vorschlag
- Bereich: design
- Status: offen
- Herkunft: E-013 (Wunsch nach Management wie bei Pizza Syndicate); die beiden Teile sind vom game-designer vorgeschlagen, Design 3
- Hängt ab von: B-043
- Akzeptanzkriterien:
  - Beschreibung im Design-Dokument: Der Spieler stellt die Speisekarte zusammen und sieht, was hereinkam und welcher Teller beliebt ist. Nie rote Zahlen, keine Preisgestaltung, keine Konkurrenz.

### B-052 Messwerte zum Sushi-Machen vom Handy ans Team schicken
- Art: Vorschlag
- Bereich: ui
- Status: offen
- Herkunft: Team (ohne das erreicht die Auswertung aus B-032 keine Daten vom Handy)
- Hängt ab von: B-031
- Akzeptanzkriterien:
  - Ein Tester kann seine Messwerte aus B-030 (Noten, Abweichungen, Dauer je Handgriff und Durchgang) mit einem Tipp kopieren und weitergeben, ohne dass im normalen Spiel ein Menü erscheint. Eine Bildrate gehört nicht dazu (E-020).

### B-053 Ruhige Musik
- Art: Vorschlag
- Bereich: grafik
- Status: offen
- Herkunft: Team (Stilvorgabe „Klang"); hochwertige Musik kann das Team nicht selbst herstellen
- Hängt ab von: B-025
- Akzeptanzkriterien:
  - Leise, abschaltbare Musik ohne Gesang, mit geklärter Lizenz.

### B-054 Stammgäste mit Lieblingssushi
- Art: Vorschlag
- Bereich: design
- Status: offen
- Herkunft: Design 7 (Idee)
- Hängt ab von: B-015
- Akzeptanzkriterien:
  - Beschreibung im Design-Dokument, ohne Druck und ohne Strafe.

### B-055 Fotomodus für Teller und Restaurant
- Art: Vorschlag
- Bereich: design
- Status: offen
- Herkunft: Design 7 (Idee)
- Hängt ab von: B-034
- Akzeptanzkriterien:
  - Beschreibung im Design-Dokument.

## Erledigt

### B-074 Nach Verlust des Grafikkontexts bleibt das Bild dunkel
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: erledigt (v0.2.0)
- Herkunft: Team (qa-tester, Gesamttest Sprint 1)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Kommt der Spieler zurück, nachdem das Handy den Grafikkontext entzogen hat, sieht die Theke ohne Neuladen wieder so hell aus wie vorher, samt Spiegelung und Leuchten.
  - Das gilt auch beim zweiten Verlust hintereinander.
  - Ein Test vergleicht die Helligkeit vor dem Verlust und nach der Wiederherstellung und schlägt ohne die Korrektur fehl, beide Male mit sitzenden Gästen.
- Ergebnis: Belegt per Test (`buehne.test.ts`), nicht am echten Handy. Gibt der Browser den Kontext nicht zurück, hilft die Korrektur nicht (B-128). Der Test nimmt an, dass das Bild nach 5 Sekunden still steht; der erste Eintrag mit Daueranimation muss ihn anpassen.

### B-100 Test: Die Seite nennt dem iPhone ein Symbol
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-031, Arbeitsregeln
- Hängt ab von: B-099
- Akzeptanzkriterien:
  - Damit die Spielerin nicht wieder ein „C" sieht: Ein Test schlägt fehl, wenn die gebaute Seite keinen Verweis `apple-touch-icon` hat, die genannte Datei nicht ausgeliefert wird oder durchsichtige Stellen hat.

### B-108 Schema: Zeiten und Orte für das Hereinhoppeln
- Art: Aufräumen
- Bereich: architektur
- Status: erledigt (v0.2.0)
- Herkunft: E-036, E-033, E-032
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Die Balancing-Daten kennen unter `gaeste` fünf Zeiten: erster Gast, Mindestabstand im Eingang, Hereinkommen, Hinsetzen, Schritt.
  - Eine Szene kann `eingang` nennen und je Platz den Punkt, von dem der Gast auf den Hocker hüpft.
  - Die Architektur ist ergänzt: Der Auftritt ist reine Ansicht ohne Spielstand und Ereignisse; später ersetzen die Regeln nur die Quelle der Zeit.
  - Spielstand und Ereignisse bleiben unverändert (Rest in B-103).

### B-109 Datendateien: Zeiten für das Hereinhoppeln
- Art: Aufräumen
- Bereich: design
- Status: erledigt (v0.2.0)
- Herkunft: E-036, E-033, Design 2.7
- Hängt ab von: B-108
- Akzeptanzkriterien:
  - In `balancing.json` stehen: erster Gast nach 0,5 Sekunden, Abstand im Eingang 1, Hereinkommen 2, Hinsetzen 0,5, Schritt 0,5.
  - Die Werte passen zur Vorstufe in Design 2.7: Der Frosch tritt 1 Sekunde nach der Katze ein, ab 4 Sekunden sitzen beide. Zeiten sind Vorschlag des Teams (V).
  - Die Prüfungen der Datendateien laufen durch.

### B-077 Vorgaben für die Nahansicht: Tiefen und Höhen auf dem Bildschirm
- Art: Aufräumen
- Bereich: architektur
- Status: erledigt (v0.2.0)
- Herkunft: Design 2.1, 5, Architektur „Maßstab", Team (technical-artist)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Die Architektur sagt eindeutig, wie erreicht wird, dass der Spieler Brett (72 × 48) und Block (60 × 30) in diesen Maßen sieht.
  - Sie sagt, wie ein Ort in %B zu einem Ort in der Welt wird und wie die Höhe eines Gegenstands sein Bild verschiebt, damit Linie und Finger auf dem Werkstück liegen.
- Ergebnis: Entscheidung 0011. Alles gerechnet und an Probebildern geprüft, nicht am Handy.

### B-101 Die Gäste sitzen direkt am Tresen
- Art: Feature
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: erledigt (v0.2.0)
- Herkunft: E-032, E-033; Design 2.7 und 5, Stilvorgabe „Theke, Hocker und Sitzordnung"
- Hängt ab von: B-108
- Akzeptanzkriterien:
  - Die Theke sieht aus wie die gewählte Fassung A: Der Spieler sieht beide Gäste direkt vor sich am Tresen, zwischen Gast und Theke keinen freien Boden.
  - Über der Thekenkante sieht er Kopf, Halstuch und einen Streifen Brust. Die Hocker bleiben Modell und Platz; solange ein Gast darauf sitzt, sind sie bis auf einen schmalen Rand an den Seiten verdeckt, leer schaut die hintere Hälfte des Polsters über die Theke. Keine Laterne verdeckt ein Gesicht.
  - Jeder Gast sitzt über seiner Bestellkarte (x = −20 und 20, höchstens 2 %B daneben), die Arbeitsfläche bleibt frei.
  - In der Mitte der Rückwand ist eine Tür mit kurzem Vorhang, davor dunkler Boden; die Laternen hängen tiefer und hinter den Gästen.
  - Die Tür sitzt sichtbar höher und weiter hinten als auf dem Vorschaubild (E-033), und der Stakeholder wird gefragt, ob es passt.
  - Die Referenzbilder und die Stilvorgabe zeigen den gebauten Stand; Zeichenaufrufe und Dreiecke bleiben in den Grenzen für das Handy.
  - Nach der Veröffentlichung wird er gefragt, ob ihm die Theke so gefällt, samt den Spiegelbildern im Lack.
- Ergebnis: Tür bestätigt (E-038: „Die Tür ist okay, ich denke"). Die Frage zum Gefallen steht oben unter „Wartet auf den Stakeholder".

### B-105 Die Szene nennt Eingang und Absprungpunkte, die Tiere stehen nicht mehr fest darin
- Art: Aufräumen
- Bereich: grafik (`game/assets/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-032, E-033, E-036, Design 2.7 und 5
- Hängt ab von: B-101, B-108
- Akzeptanzkriterien:
  - Die Szene `theke` nennt `eingang` hinter der dunklen Türfläche (gebaut: z = −184), ohne Einblenden. Dass der Gast dabei nicht aufploppt, ist noch nicht erreicht und steht bei B-126.
  - Sie nennt je Platz den Absprungpunkt. Der Weg dorthin führt hinter den Hockern entlang, nie zwischen Theke und einem sitzenden Gast.
  - Katze und Frosch stehen nicht mehr fest unter `modelle`; ihre Plätze stehen unter `plaetze`.

### B-110 Ansicht: Katze und Frosch hoppeln herein und setzen sich
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-036, E-032, E-033, Design 2.7, Stilvorgabe „Animation"
- Hängt ab von: B-108, B-109
- Akzeptanzkriterien:
  - Beim Öffnen ist zuerst niemand da. Nach 0,5 Sekunden tritt die Katze durch die Tür, hoppelt in 2 Sekunden mit 4 Schritten zu ihrem Hocker und hüpft in 0,5 Sekunden auf den Sitz. Der Frosch tritt 1 Sekunde nach ihr ein. Nach 4 Sekunden sitzen beide.
  - Beim Hoppeln wird der Gast im Schrittrhythmus etwas länger und kürzer (höchstens 10 %); gestreckt wird das Netz selbst.
  - Reine Ansicht: kein Spielstand, keine Ereignisse, keine Bestellung, keine Sprechblase, keine Karte.
  - Die Bewegung ist eine reine Funktion der Zeit seit dem ersten Bild. Ohne Zeitangabe sitzen die Gäste.
  - Tier und Ort kommen aus den Daten, die Zeiten aus `balancing.json`.
  - Bei jedem neuen Öffnen kommen die Gäste neu herein; nach einem App-Wechsel ohne Neuladen geht es an derselben Stelle weiter.
  - Niemand steht wieder auf, und der Auftritt sperrt keine Eingabe.
  - Das ist die „Vorstufe" aus Design 2.7; sie endet mit den Bestellungen (B-015).
  - Nach der Veröffentlichung wird der Stakeholder gefragt, ob das Hoppeln Spaß macht und gemütlich wirkt und ob das Warten stört.
- Ergebnis: Der App-Wechsel ist nicht am Handy belegt. Die Frage steht oben unter „Wartet auf den Stakeholder".

### B-112 Test: Der Auftritt rechnet richtig, die Gäste stehen nicht mehr fest in der Szene
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-036, Arbeitsregeln
- Hängt ab von: B-108, B-109
- Akzeptanzkriterien:
  - Ein Rechentest belegt: Bei Zeit 0 ist niemand zu sehen. Am Ende stimmen Ort, Drehung und Größe genau mit `plaetze` überein. Dazwischen springt nichts, die Streckung beträgt höchstens 10 %, im Eingang liegt 1 Sekunde zwischen den beiden.
  - `theke-gaeste.test.ts` belegt, dass je Hocker ein Gast aus den Daten aufgestellt wird und keiner mehr fest in der Szene steht.

### B-111 Die Zeit läuft ins Bild, und der Bild-Befehl kennt `--zeit`
- Art: Feature
- Bereich: engine (`game/src/main.ts`, `game/tools/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-036, Team (architekt)
- Hängt ab von: B-110
- Akzeptanzkriterien:
  - Im Spiel sieht der Spieler die Gäste hereinhoppeln; die Bildschleife ruht nicht.
  - Der Bild-Befehl rendert mit `--zeit` einen beliebigen Moment des Auftritts, ohne die Angabe die fertige Theke mit sitzenden Gästen.

### B-102 Das Spiegelbild bleibt am Gast, am Tresen und in Bewegung
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-032, E-023, Stilvorgabe „Spiegelung in der Theke"
- Hängt ab von: B-101, B-110, B-074
- Akzeptanzkriterien:
  - Der Spieler sieht unter jedem sitzenden Gast sein Spiegelbild im Lack; Laternenspiegel und Lichtbahnen sehen aus wie in der bestätigten Fassung.
  - Bewegt sich ein Gast oder hüpft er, rutscht sein Spiegelbild nicht gegen ihn, springt nicht und hüpft nicht höher als er. Ein Test belegt das.
  - Der Spiegeltest prüft den Fall am Tresen mit dem dort wirklichen Anheben und schlägt fehl, wenn das Spiegelbild dort verrutscht.
- Ergebnis: Gäste werden fest um 12 angehoben. Beim Hoppeln ist kein Spiegelbild zu sehen, es kommt erst beim Hüpfer auf den Hocker (Frage an den Stakeholder oben).

### B-113 Test: Der Auftritt ist im fertigen Spiel zu sehen
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: erledigt (v0.2.0)
- Herkunft: E-036, Team (architekt)
- Hängt ab von: B-111
- Akzeptanzkriterien:
  - Ein Bildtest am Build wartet, bis das Bild mit dem Werkstattbild der sitzenden Gäste übereinstimmt. Ein Bild bei Zeit 0 muss davon abweichen.
  - Der Startbildtest wartet auf das passende Bild statt eine feste Zeit.

### B-091 Szene ohne Gäste als Bild rendern
- Art: Aufräumen
- Bereich: engine (`game/tools/`)
- Status: erledigt (v0.2.0, durch B-111 erfüllt)
- Herkunft: Team (technical-artist)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Ein Aufruf des Bild-Befehls rendert eine Szene ohne ihre Gäste.
- Ergebnis: Für `theke` leistet das `--zeit 0`. Szenen ohne `eingang` lässt die Angabe unverändert; das wird nicht weiterverfolgt, weil `theke` die einzige Szene mit Plätzen ist und in `stil-referenz` die Tiere fest zum Bild gehören.

### B-001 Startbild ist die Sushi-Theke im Hochformat
- Art: Feature
- Bereich: engine
- Status: erledigt (v0.1.0)
- Herkunft: E-001, E-002, E-018, Design 5
- Hängt ab von: B-005
- Akzeptanzkriterien:
  - Beim Öffnen sieht der Spieler die Theke mit zwei Hockern (Szene `theke`) statt der Beispielszene, ohne Titelbild und ohne Text vorab.
  - Das Bild füllt den Bildschirm im Hochformat. Wischen scrollt, zoomt oder lädt die Seite nicht neu.
  - Vom Home-Bildschirm gestartet dreht sich das Bild nicht mit, wenn der Spieler das Handy dreht. Ob das im normalen Browser ebenfalls geht, wird ehrlich gemeldet.
- Ergebnis:
  - Kriterium 1: Browsertest; auf seinem Android-Handy erscheint die Theke vollständig (E-029).
  - Kriterium 2: Das Bild füllt den Bildschirm (Browsertest, E-029). Dass Wischen nicht scrollt, zoomt oder neu lädt, belegt der Browsertest (Chrome ohne Bildschirm; beim Neuladen durch Herunterziehen prüft er die Sperre in der Seite, nicht die Geste am Gerät). Die Nachfrage am echten Handy, auch zum Doppeltippen, steht bei B-009.
  - Kriterium 3: In der installierten App auf seinem Android-Handy dreht sich das Bild nicht mit (E-031). Im normalen Browser dreht es sich mit; das ist gemeldet und ihm egal (E-031).

### B-094 Drehen: klären, wo es sich sperren lässt und was dabei kaputtgeht (entfallen, nichts gebaut)
- Art: Aufräumen
- Bereich: architektur
- Status: erledigt (beantwortet mit E-031, keine Version)
- Herkunft: E-029, E-025, B-001 (Kriterium 3)
- Hängt ab von: nichts
- Ergebnis: Die installierte App auf Android dreht sich nicht mit, der normale Browser ist ihm egal (E-031). Fürs Drehen ist auf Android nichts zu bauen. Ob die installierte App auf dem iPhone hochkant bleibt, ist ungeprüft und wird bei B-098 erfragt.

### B-095 Das Bild bleibt beim Drehen hochkant, wo es sich sperren lässt (entfallen, nichts gebaut)
- Art: Fehler
- Bereich: engine
- Status: erledigt (entfallen mit E-031, keine Version)
- Herkunft: E-029, E-025, B-001 (Kriterium 3)
- Hängt ab von: B-094
- Ergebnis: Die Sperre wirkt in der installierten App schon seit v0.1.0 (`orientation: portrait` im Manifest, vom Browsertest geprüft; am Gerät bestätigt mit E-031). Kein neuer Code.

### B-096 Querformat sieht ordentlich aus, wo sich das Drehen nicht sperren lässt (gestrichen)
- Art: Vorschlag
- Bereich: grafik (`game/src/grafik/`)
- Status: erledigt (abgelehnt mit E-031, keine Version)
- Herkunft: E-029, Team (qa-tester, Gesamttest Sprint 1)
- Hängt ab von: nichts
- Ergebnis: „Dass der Browser nicht gut dreht ist auch egal" (E-031). Bekannt bleibt: Im Querformat im Browser steht die Szene klein in der Mitte, ein heller Streifen verbindet die Laternenspiegelungen.

### B-002 Die Theke aufs Handy bringen
- Art: Feature
- Bereich: build
- Status: erledigt (v0.1.0)
- Herkunft: E-001, E-005, E-020, Entscheidung 0005
- Hängt ab von: B-001 (gebaut)
- Akzeptanzkriterien:
  - Der Spieler öffnet die feste Web-Adresse auf seinem Android-Handy und sieht die Theke; unten rechts steht die Version.
  - Er hat die kurze Anleitung bekommen (Adresse am Handy öffnen, im Chrome-Menü „Installieren" oder „Zum Startbildschirm hinzufügen", nicht „Verknüpfung erstellen", und immer von dort starten), siehe README.
  - Er wird gefragt, ob das Bild erscheint, richtig im Hochformat sitzt und ihm gefällt.
  - Jede weitere Version, spätestens am Ende jedes Sprints, erscheint nach Entscheidung 0005 unter derselben Adresse.
- Ergebnis:
  - Theke und `v0.1.0` auf seinem Android-Handy gesehen (E-028, E-029).
  - Anleitung steht im README; die Installation klappt, auf seinem Startbildschirm liegt die App mit unserem Symbol (E-029, E-030).
  - Gefragt wurde er (Sprintbericht 001, E-027, E-028). Das Kriterium verlangt die Frage, nicht die Antwort. „Erscheint" und „sitzt richtig" hat er bejaht; ob es ihm gefällt, ist offen und wird mit den Abweichungen von der Stilvorgabe bei B-009 weitergeführt. Das App-Symbol ist bestätigt (E-025), Wunsch dazu in B-097.
  - v0.1.0 liegt unter derselben Adresse wie zuvor v0.0.0. Die Pflicht für spätere Versionen gilt nach Entscheidung 0005 bei jedem Sprint weiter.

### B-060 Schema für die neue Theke und die entschärften Handgriffe
- Art: Aufräumen
- Bereich: architektur
- Status: erledigt (v0.1.0)
- Herkunft: E-006, E-010, E-018, Design 2.3, 2.4 (N2), 2.5 (M4), 2.7, Architektur „Balancing", Entscheidung 0007
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - „Reis formen" verlangt keine `abschnitte` mehr.
  - `kreisenGreifabstand` heißt `kreisenHoechstabstand` (Abstände darüber zählen als 15 %B), neu ist `kreisenToteZone` (3 %B um die Mitte zählen nichts).
  - Der Kommentar zu `rollen` beschreibt die eine Schräge über den ganzen Rollweg.
  - Jede Palettenfarbe kennt das Feld `woelbung`, ohne Angabe 0.
  - Die Balancing-Daten kennen `gaeste.hocker` (Kartenposition je Hocker) und `gaeste.arten` (Gast-Modelle), eine Szene kennt `plaetze` (Ort und Drehung des Gasts je Hocker).
  - Keine Stelle schreibt eine feste Zahl von Hockern vor.
  - Wird zusammen mit B-061 übernommen, damit Spiel und Tests nie auf einem halben Stand stehen.

### B-061 Datendateien auf die neue Theke und die entschärften Handgriffe bringen
- Art: Aufräumen
- Bereich: design
- Status: erledigt (v0.1.0)
- Herkunft: E-006, E-010, E-018, Design 2.3, 2.4 (N2, N4), 2.5 (M4), 2.7, 5
- Hängt ab von: B-060
- Akzeptanzkriterien:
  - In `lachs-nigiri.json` hat „Andrücken" zwei Markierungen bei (−10, 0) und (10, 0), und bei „Reis formen" ist `abschnitte` entfallen.
  - In `balancing.json` gilt beim Rollen Sauber bis 15 und Ordentlich bis 25 Grad; die Felder zum Kreisen folgen B-060.
  - `gaeste.hocker` hat zwei Einträge mit den Bestellkarten bei x = −20 und 20; `gaeste.arten` nennt die vorhandenen Tiere (Katze, Frosch).
  - Das Design-Dokument sagt, welches Tier sich wann setzt, ohne Zufall in der ersten Version.
  - Die Prüfungen der Datendateien laufen durch.

### B-062 Regeln: Spielstand für beliebig viele Hocker und die neuen Handgriffe
- Art: Aufräumen
- Bereich: gameplay
- Status: erledigt (v0.1.0)
- Herkunft: E-006, E-010, E-015, E-018, Design 2.8, Architektur „Vereinbarungen, die der spätere Ausbau braucht", Entscheidung 0009
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Spielstand hält beim Reisformen den gekreisten Winkel fest, beim Rollen neben dem Weg eine Summe der seitlichen Bewegung.
  - Je fertigem Handgriff steht fest, wer ihn gemacht hat (`handgriffe` mit `von`, in Phase 1 immer der Spieler).
  - `plaetze` ist eine Liste ohne feste Länge, auch `teller.platz` hat keine Obergrenze.
  - Je Platz sind der Gast (welches Tier) und bei bedienten Plätzen die Blüten festgehalten; `tellerFertig` nennt die Blüten.
  - Tests belegen, dass ein Stand mit zwei und mit mehr Hockern gültig ist.

### B-063 Palette: Glanzwölbung je Farbe
- Art: Aufräumen
- Bereich: grafik
- Status: erledigt (v0.1.0)
- Herkunft: Entscheidung 0007
- Hängt ab von: B-060
- Akzeptanzkriterien:
  - `game/assets/palette.json` nennt für jede Farbe, die heute gewölbt glänzt, das Feld `woelbung` mit dem heutigen Wert. Für den Spieler ändert sich nichts.

### B-064 Ein gemeinsames Material für alle Voxel
- Art: Aufräumen
- Bereich: grafik
- Status: erledigt (v0.1.0)
- Herkunft: Entscheidung 0007
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - `erzeugeVoxelmaterial()` in `game/src/grafik/` liefert das eine Material, das Farbe, Rauheit, Metall, Leuchten und Wölbung aus den Eckpunkten liest (Architektur „Ein Netz je Modell").
  - Das bisherige Material bleibt bis B-003 bestehen, damit das Spiel lauffähig bleibt.

### B-004 Schneidebrett oder Lack: Arbeitsfläche festlegen
- Art: Aufräumen
- Bereich: design
- Status: erledigt (v0.1.0)
- Herkunft: Team (Stilvorschlag), Design 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Das Design-Dokument sagt eindeutig, ob der Spieler auf einem dauerhaften Brett arbeitet oder direkt auf dem Lack, mit einem hellen Brett nur bei den Schneide-Handgriffen (Vorschlag des technical-artist, damit die Spiegelung sichtbar bleibt).
- Ergebnis: direkt auf dem Lack, Brett nur bei N1 und M5.

### B-003 Die Theke braucht weniger Rechenleistung
- Art: Feature
- Bereich: engine
- Status: erledigt (v0.1.0)
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy), Entscheidung 0007
- Hängt ab von: B-060, B-063, B-064
- Akzeptanzkriterien:
  - Je Modell entsteht ein Netz, alle Modelle teilen sich ein Material, benachbarte Flächen gleicher Farbe und Richtung sind verschmolzen.
  - Die Szene `stil-referenz` sieht für den Spieler unverändert aus (Vergleichsbild).
  - Sie braucht laut Bild-Befehl höchstens 60 Zeichenaufrufe und 45.000 Dreiecke; vorher und nachher werden gemeldet.
- Ergebnis: 51 statt 144 Zeichenaufrufe, 34.924 statt 146.272 Dreiecke.

### B-065 Altes Material je Farbe entfernen
- Art: Aufräumen
- Bereich: grafik
- Status: erledigt (v0.1.0)
- Herkunft: Entscheidung 0007, Arbeitsregeln
- Hängt ab von: B-003
- Akzeptanzkriterien:
  - `erzeugeMaterialien` gibt es in `game/src/grafik/` nicht mehr, Spiel und Bild-Befehl laufen unverändert.

### B-005 Arbeits-Theke mit zwei Hockern, Lachsblock und Messer
- Art: Feature
- Bereich: grafik
- Status: erledigt (v0.1.0)
- Herkunft: E-001, E-005, E-018, E-023, Design 2.4, 2.7 und 5, Stilvorgabe, Entscheidung 0008
- Hängt ab von: B-003, B-004, B-060
- Akzeptanzkriterien:
  - Der Spieler sieht in der neuen Szene `theke` eine Theke mit freier Arbeitsfläche, spiegelndem Lack und zwei als solche erkennbaren Hockern links und rechts dahinter, im Stil der Referenzszene (Abendstimmung).
  - Vorläufig sitzen dort Katze und Frosch aus der Referenzszene. Die Szene nennt unter `plaetze` je Hocker Ort und Drehung des Gasts.
  - Die Rückwand ist ein eigenes, ausblendbares Modell.
  - Lachsblock (Maße nach Design 2.4, N1), Messer und das Brett nach B-004 liegen als Modelle im Maßstab der Architektur vor. Lachsblock und Messer stehen nicht fest in der Szene.
  - Die Szene bleibt innerhalb der Grenzen für das Handy; Zeichenaufrufe und Dreiecke werden gemeldet.
- Ergebnis: Nach E-023 spiegeln sich auch die Gäste im Lack (tiefer Spiegel, dazu Lichtbahnen). Ob es gefällt und die Abweichungen von der Stilvorgabe passen, wird bei B-009 gefragt.

### B-051 Bildrate neben der Version anzeigen (abgelehnt, nicht gebaut)
- Art: Vorschlag
- Bereich: ui
- Status: erledigt (abgelehnt mit E-020, keine Version)
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy)
- Hängt ab von: nichts
- Ergebnis: Der Stakeholder will keine Messung der Bildrate. Ob es flüssig läuft, beurteilt er beim Anspielen.
