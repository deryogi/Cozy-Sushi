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

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-108**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`), je Eintrag einen davon.
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.4" verweist auf `docs/game-design.md`, Abschnitt 2.4.

## In Arbeit

Nichts.

## Als Nächstes

Alles für Phase 1.

**Vorschlag an den Stakeholder nach E-032, kein Sprint ist gestartet.** Das bisherige Sprint 2 wird geteilt: erst die neue Theke mit den Kinderkrankheiten, dann das Lachsschneiden.
Gründe: Kamera (B-075) und Nahansicht (B-008) hängen davon ab, wo Gäste, Laternen und obere Leiste liegen. Er soll die neue Theke sehen, bevor darauf gebaut wird. Und das bisherige Sprint 2 wäre mit der Theke zu groß (allein beim technical-artist fünf Einträge).
Preis: Die nächste Version ist noch einmal ein Bild ohne Handgriff (vergleiche E-027), das Lachsschneiden kommt einen Sprint später.
Will er lieber zuerst schneiden, bleibt es ein großes Sprint 2: B-101 und B-102 kommen dann darin vor B-075 und B-008.

**Sprint 2** (B-074, B-099, B-100, B-077, B-101, B-102, B-075, B-098).
Ziel: Du öffnest das Spiel, Katze und Frosch sitzen direkt vor dir am Tresen, und das Bild passt auf deinem Handy auch im Browser.

Reihenfolge und was gleichzeitig geht:

1. Gleichzeitig: B-074 (technical-artist), B-077 (architekt), B-099 (ui-entwickler) zusammen mit B-100 (qa-tester).
2. Danach nacheinander beim technical-artist: B-101, B-102, B-075. Seine Antwort zum Aussehen liegt vor (E-033: Fassung A). Die Laternenhöhe wird mit B-075 im kurzen Browserbild geprüft, B-101 und B-075 werden deshalb zusammen übernommen.
3. Zuletzt Veröffentlichung unter derselben Adresse nach Entscheidung 0005 (build-release), dazu B-098 (build-release): das iPhone mit ansehen lassen.

**Sprint 3** (B-076, B-006 bis B-009, nebenbei B-078).
Ziel: Du schneidest auf deinem Handy mit dem Finger den Lachs und sagst uns, ob es sich ruhig, genau und flüssig anfühlt.

Reihenfolge und was gleichzeitig geht:

1. Gleichzeitig: B-076 (technical-artist), B-006 (engine-entwickler), B-007 (gameplay-entwickler), B-078 (architekt, blockiert das Ziel nicht).
2. B-008 (gameplay-entwickler), nach B-007, B-075, B-076, B-077 und B-101.
3. B-009 (engine-entwickler), zuletzt Veröffentlichung (build-release).

**Grober Ausblick, noch nicht geschnitten:** Sprint 4 Schattierung (B-050, B-079) und das Nigiri ab B-010. Danach die Gäste mit Bestellungen und Servieren (B-103 bis B-105, B-015 bis B-019), nach B-018 auch das Herein- und Hinaushoppeln (B-106, B-107). Das Hereinkommen ist „idealerweise" gewünscht und hält nichts auf. Offen ist davor seine Antwort, wie viel ein Gast isst (Vermerk bei B-015).

### B-074 Nach Verlust des Grafikkontexts bleibt das Bild dunkel
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Team (qa-tester, Gesamttest Sprint 1)
- Hängt ab von: nichts
- Nachstellen: Build öffnen, in der Konsole `const x = document.querySelector('#bild').getContext('webgl2').getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), 1000)`. Gemessen: mittlere Helligkeit 32,7 statt 68,4, auch nach 18 Sekunden. Neuladen hilft. Vermutete Ursache in `buehne.ts`: Das Umgebungsbild wird nur einmal erzeugt, `webglcontextrestored` wird nicht behandelt. Android kann den Kontext beim App-Wechsel oder bei knappem Speicher verlieren.
- Akzeptanzkriterien:
  - Kommt der Spieler zurück, nachdem das Handy den Grafikkontext entzogen hat, sieht die Theke ohne Neuladen wieder so hell aus wie vorher, samt Spiegelung und Leuchten.
  - Das gilt auch beim zweiten Verlust hintereinander.
  - Ein Test vergleicht die Helligkeit vor dem Verlust und nach der Wiederherstellung und schlägt ohne die Korrektur fehl.
- Vermerk (E-029): Auf dem echten Handy sah das Bild nach einem App-Wechsel aus wie vorher. Das widerlegt den Fehler nicht, ein kurzer Wechsel entzieht den Grafikkontext nicht unbedingt. Er bleibt nachgestellt und offen.

### B-099 Auf dem iPhone zeigt der Startbildschirm unser Symbol statt eines „C"
- Art: Fehler
- Bereich: ui (`game/index.html`)
- Status: offen
- Herkunft: E-031 (gemeldeter Fehler), E-026, E-029
- Hängt ab von: nichts
- Ausgangslage: `game/index.html` hat keinen Verweis `apple-touch-icon`; das iPhone zeigt stattdessen ein „C" auf dunklem Grund. Das deckende `symbol-192.png` wird schon ausgeliefert. Nach Kenntnis des Teams genügt ein Verweis darauf, weil das iPhone die Größe selbst anpasst; belegt ist das erst am Gerät. Eine neue Datei ist dafür nicht vorgesehen. Wirkt das Symbol dort unscharf oder falsch, meldet der ui-entwickler das dem Lead.
- Akzeptanzkriterien:
  - Legt die Spielerin das Spiel in Safari über Teilen und „Zum Home-Bildschirm" ab, sieht sie dort das Lachs-Nigiri wie auf dem Android-Handy, kein „C".
  - Auf Android sehen Symbol und Installieren aus wie bisher.
  - Nach der Veröffentlichung erfährt der Stakeholder, dass der alte Eintrag auf dem iPhone vermutlich entfernt und neu abgelegt werden muss, und wird gefragt, ob jetzt das Symbol erscheint. Erledigt ist der Eintrag erst mit diesem Beleg vom Gerät.

### B-100 Test: Die Seite nennt dem iPhone ein Symbol
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: offen
- Herkunft: E-031, Arbeitsregeln (jeder behobene Fehler bekommt einen Test)
- Hängt ab von: B-099 (wird zusammen mit ihm übernommen)
- Akzeptanzkriterien:
  - Damit die Spielerin nicht wieder ein „C" sieht: Ein Test schlägt fehl, wenn die gebaute Seite keinen Verweis `apple-touch-icon` hat, die genannte Datei nicht ausgeliefert wird oder durchsichtige Stellen hat.
- Anmerkung: Er prüft nur die ausgelieferten Dateien und läuft wie bisher ohne iPhone und ohne Safari.

### B-077 Vorgaben für die Nahansicht: Tiefen und Höhen auf dem Bildschirm
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: Design 2.1, 5, Architektur „Maßstab", Team (technical-artist)
- Hängt ab von: nichts
- Ausgangslage: Die schräge Kamera staucht Tiefen. Das Brett (48 tief) sieht rund 41 %B hoch aus, der Lachsblock (30 tief) rund 26 %B. Design 2.1 sagt, die Maße gelten auf dem Bildschirm. Empfehlung: `ansicht` streckt in der Tiefe (rund 1,17); die Alternativen sind tiefere Modelle oder eine begründete Änderung an Design 2.1 durch den game-designer.
- Akzeptanzkriterien:
  - Die Architektur sagt eindeutig, wie erreicht wird, dass der Spieler Brett (72 × 48) und Block (60 × 30) in diesen Maßen sieht.
  - Sie sagt, wie ein Ort in %B zu einem Ort in der Welt wird (Design y = +44 bis −44 entspricht z = −56 bis +47) und wie die Höhe eines Gegenstands sein Bild verschiebt (die Oberseite des Blocks erscheint bei y = +8), damit Linie und Finger trotzdem auf dem Werkstück liegen.

### B-101 Die Gäste sitzen direkt am Tresen
- Art: Feature
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: offen
- Herkunft: E-032, E-033 (Fassung A; Tür, Boden, tiefere Laternen bestätigt); Design 2.7 und 5, Stilvorgabe „Theke, Hocker und Sitzordnung"
- Hängt ab von: nichts (geht ohne die Gästelogik)
- Akzeptanzkriterien:
  - Die Theke sieht aus wie die gewählte Fassung A: Der Spieler sieht beide Gäste direkt vor sich am Tresen, zwischen Gast und Theke keinen freien Boden.
  - Über der Thekenkante sieht er Kopf, Halstuch und einen Streifen Brust. Die Hocker bleiben Modell und Platz, in der Nahansicht sind sie verdeckt. Keine Laterne verdeckt ein Gesicht.
  - Jeder Gast sitzt über seiner Bestellkarte (x = −20 und 20, höchstens 2 %B daneben), die Arbeitsfläche bleibt frei.
  - In der Mitte der Rückwand ist eine Tür mit kurzem Vorhang, davor dunkler Boden; die Laternen hängen tiefer und hinter den Gästen.
  - Die Tür sitzt sichtbar höher und weiter hinten als auf dem Vorschaubild („bisschen tief und nah", E-033). Der technical-artist zeigt das am Bild, und der Stakeholder wird gefragt, ob es jetzt passt.
  - Die Referenzbilder und die Stilvorgabe zeigen den gebauten Stand (Tür, Boden und Laternen nicht mehr als Vorschlag); Zeichenaufrufe und Dreiecke werden gemeldet und bleiben in den Grenzen für das Handy.
  - Nach der Veröffentlichung wird er gefragt, ob ihm (und der Playtesterin) die Theke so gefällt, samt den Spiegelbildern im Lack.

### B-102 Das Spiegelbild bleibt am Gast, am Tresen und in Bewegung
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: E-032, E-023, Stilvorgabe „Spiegelung in der Theke", Team (technical-artist)
- Hängt ab von: B-101, B-074 (gleicher Bereich)
- Ausgangslage: Das Anheben fürs Spiegelbild hängt vom Abstand zur Theke ab (am Tresen 13 bis 16 Einheiten, an der Tür 84). Beim Hereinkommen rutschte das Spiegelbild, beim Hoppeln hüpfte es übertrieben. Vorschlag des technical-artist: in Weltkoordinaten anheben. Der Spiegeltest in `theke.test.ts` rechnet mit vollem Anheben und prüft den Fall am Tresen nicht richtig.
- Akzeptanzkriterien:
  - Der Spieler sieht unter jedem sitzenden Gast sein Spiegelbild im Lack; die Spiegelbilder der Laternen und die Lichtbahnen sehen aus wie in der bestätigten Fassung.
  - Bewegt sich ein Gast zwischen Eingang und Platz oder hüpft er, rutscht sein Spiegelbild nicht gegen ihn, springt nicht und hüpft nicht höher als er. Ein Test belegt das, auch bevor die Bewegung im Spiel zu sehen ist.
  - Der Spiegeltest prüft den Fall am Tresen mit dem dort wirklichen Anheben und schlägt fehl, wenn das Spiegelbild dort verrutscht.

### B-075 Die Arbeitsfläche sitzt bei jedem Hochformat richtig
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Design 2.1, Team (technical-artist)
- Hängt ab von: B-074 (gleiche Datei), B-101 (Lage von Gästen, Tür und Laternen)
- Ausgangslage: Die Kamera passt nur bei hohen Formaten. Bei 360 × 640 sind 100 Welteinheiten nur 82 % der Breite, die Mitte sitzt 29 Pixel zu tief. Vorschlag: waagerechten Bildwinkel festhalten und das Bild versetzen. Braucht es dafür auch `game/src/ansicht/szene.ts`, meldet der technical-artist das dem Lead.
- Akzeptanzkriterien:
  - Bei 360 × 640, 390 × 844, 412 × 915 und 430 × 932 füllen 100 Welteinheiten auf der Theke die Bildschirmbreite, und die Mitte der Arbeitsfläche liegt dort, wo Design 2.1 sie nennt, jeweils auf höchstens 1 %B genau. Ein Test belegt das.
  - Bei allen vier Formaten sieht der Spieler von beiden Gästen Kopf, Halstuch und Brust wie in B-101, beide Laternen ganz und die Tür samt Oberkante.
  - Bei allen vier Formaten ist unter dem freien Rand Platz für die obere Leiste (14 %B) und zwischen ihr und den Köpfen für eine Sprechblase von mindestens 14 × 12 %B (Design 5).
- Vermerk (E-029): Im normalen Browser bleibt auf seinem Handy eine Bildfläche von rund 1080 × 1915 Bildpunkten, also rund 9:16 wie bei 360 × 640. Der Fall betrifft ihn dort vermutlich. Querformat gehört nicht zu diesem Eintrag und wird nicht gebaut (E-031).
- Vermerk (E-032, E-033): Nach Einschätzung des technical-artist sind bei 9:16 heute Laternen und Türoberkante angeschnitten, und die Tür soll noch höher. Höhe von Tür und Laternen werden hier zusammen mit B-101 festgelegt.

### B-098 Die Version aus Sprint 2 auch auf dem iPhone ansehen lassen
- Art: Aufräumen
- Bereich: build
- Status: offen
- Herkunft: E-031 („mit ziehen wäre gut, aber ist nicht oberstes credo"), E-026, E-029
- Hängt ab von: B-099, B-101, B-075
- Ausgangslage: Android bleibt das Ziel (E-005). Das iPhone der Playtesterin läuft mit, ohne Vorrang; die Regel für jede Version steht in der Roadmap. Eigene automatische Tests fürs iPhone gibt es vorerst nicht, solange das Team sie nicht begründet vorschlägt. Nach Kenntnis des Teams (nicht geprüft) kann eine Webseite das iPhone nicht vibrieren lassen.
- Akzeptanzkriterien:
  - Mit der Veröffentlichung bekommt der Stakeholder eine kurze Prüfliste fürs iPhone: Symbol auf dem Startbildschirm, Start ohne Browserleisten, Bild beim Drehen der installierten App, Theke mit beiden Gästen vollständig.
  - Er erfährt, was auf dem iPhone nicht geprüft ist.
  - Was er oder die Playtesterin meldet, wird festgehalten. Mit wenig Aufwand Behebbares bekommt einen eigenen Eintrag; beim Rest erfährt er, warum es wartet. Die Version für Android wartet nicht darauf.

*Ende Sprint 2.*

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
- Herkunft: Design 2.2, 2.3, 2.4 (N1)
- Hängt ab von: B-062 (erledigt)
- Akzeptanzkriterien:
  - Fährt der Spieler die Linie ab, entsteht der Schnitt und er bekommt eine der drei Noten nach Design 2.3 und 2.4.
  - Er darf absetzen und am erreichten Ende weitermachen; eine zu kurze oder weit entfernte Geste löst nichts aus.
  - Wie schnell er wischt, ändert die Note nicht.
  - „Linie folgen" ist ein eigener Baustein, der weder Teller noch Note voraussetzt (später für Vorbereiten).
  - Die Grenzwerte kommen aus den Balancing- und Rezeptdaten; Tests belegen jede Note.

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
- Hängt ab von: B-007, B-061, B-062
- Akzeptanzkriterien:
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

### B-013 Regeln: Tellerqualität berechnen
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-003 (beides zählt), Design 2.6
- Hängt ab von: B-010
- Akzeptanzkriterien:
  - Jeder fertige Teller bekommt Qualität, Stufe und Blüten nach Design 2.6, berechnet an einer Stelle (`bewerteTeller`, rechnet mit Punkten).
  - Die vier Rechenbeispiele aus Design 2.6 bestehen als Tests.

### B-014 Bildschirmaufteilung und Blüten-Anzeige
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.6 und 5
- Hängt ab von: B-013
- Akzeptanzkriterien:
  - Die Anzeigen halten die Aufteilung aus Design 5 ein; oben und unten bleibt der freie Rand.
  - Handgriffleiste und Tellerzähler haben ihren Platz in der oberen Leiste direkt unter dem freien Rand (Folge aus E-032; Lage der Handgriffleiste ist Vorschlag des Teams (V)). Keine Anzeige verdeckt Gesicht, Halstuch oder Brust eines Gasts, auch nicht während der Arbeit.
  - Nach dem letzten Handgriff erscheinen nacheinander 1 bis 3 Blüten mit dem Namen der Stufe, ohne Zahl und ohne leere Plätze.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Anzeige das Richtige.

### B-103 Schema: Gäste, die kommen und gehen
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-032, E-033, Design 2.7, 2.8
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Damit der Spieler Gäste kommen und gehen sehen kann, kennen die Balancing-Daten die Dauern für Eintreten nach freiem Platz, Winken, Gehen, Hereinkommen, Hinsetzen und Schritt sowie den Durchmesser des servierten Tellers (Feldnamen legt der architekt fest).
  - Eine Szene kann den Ort des Eingangs nennen.
  - Der Spielstand hält je Platz auch „Gast ist unterwegs" (kommt oder geht) samt Fortschritt fest, auch beim allerersten Gast, und es gibt ein Ereignis für „tritt ein". Ältere Stände bleiben behandelbar.

### B-104 Datendateien: Zeiten für Kommen und Gehen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: E-032, E-033, Design 2.7
- Hängt ab von: B-103 (wird zusammen übernommen)
- Akzeptanzkriterien:
  - In `balancing.json` stehen die Werte aus Design 2.7: nächster Gast tritt 1 Sekunde nach Freiwerden ein, Hereinkommen 2, Hinsetzen 0,5, Schritt 0,5, Gehen 2,5 davon Winken 0,5 (Winken: Vorschlag des Teams (V)), servierter Teller 18 %B (V).
  - Wann die Katze beim allerersten Start eintritt, ist im Design-Dokument festgelegt und steht in den Daten (E-033).
  - Die Prüfungen der Datendateien laufen durch.

### B-105 Die Szene nennt den Eingang
- Art: Aufräumen
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: E-032, E-033, Design 5
- Hängt ab von: B-101, B-103
- Akzeptanzkriterien:
  - Die Szene `theke` nennt die Tür als den Ort, an dem die Gäste für den Spieler auftauchen und verschwinden. Am Bild der Theke ändert sich nichts.

### B-015 Regeln: Gäste, Bestellungen und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-001, E-002 (kein Druck), E-009, E-018, E-032, E-033, Design 2.7
- Hängt ab von: B-013, B-061, B-062, B-103, B-104
- **Wartet (E-033):** auf seine Antwort, ob ein Gast mehrere Teller nacheinander isst oder einen Teller mit mehreren Stücken (die Anzahl soll zufällig sein), und danach auf den game-designer (Design 2.7). Die Kriterien „ein Teller je Gast" und „ohne Zufall" gelten bis dahin nicht als gesichert; der Eintrag wird vorher nicht gebaut.
- Akzeptanzkriterien:
  - Ein neuer Gast tritt durch den Eingang, braucht zum Hocker 2 Sekunden und zum Hinsetzen 0,5 Sekunden. Erst wenn er sitzt, stehen seine Sorte, Sprechblase und Karte fest; vorher bewirkt Antippen nichts. Der Platz ist vergeben, sobald er im Eingang steht.
  - Beim allerersten Start sitzt noch niemand: Auch die Katze kommt durch den Eingang herein (E-033). Der Frosch tritt 1 Sekunde nach dem ersten Servieren ein.
  - Das Kommen und Gehen unterbricht keinen Handgriff und sperrt keine Eingabe. Die Zeiten kommen aus den Daten.
  - Gäste kommen an zwei Hockern, bestellen, werden bedient und gehen nach dem Ablauf in Design 2.7; sie warten unbegrenzt.
  - Die erste Bestellung links ist ausdrücklich `lachs-nigiri`, unabhängig von der Reihenfolge der Rezeptdateien. Danach wechseln sich Nigiri und Maki nach Design 2.7 ab, ohne Zufall.
  - Der Spieler sucht die Bestellung selbst aus und serviert mit einem Wisch nach oben.
  - Der Tellerzähler steigt mit jedem servierten Teller. Tests belegen Ablauf und Sortenwahl.
  - Ein Zeitschritt von 10 Sekunden ergibt dieselben Ereignisse in derselben Reihenfolge wie 100 Schritte von 0,1 Sekunden (Test).
  - Die Zahl der Hocker kommt aus den Daten und steht nirgends fest im Code.
  - Die Testdaten in `spielstand.test.ts` sind angeglichen: Gast-Kennungen `gast-katze` und `gast-frosch`, und im Fall mit zwei Hockern zeigt der Teller auf einen besetzten Platz.

### B-016 Bestellkarten und Tellerzähler
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.7 und 5
- Hängt ab von: B-014, B-015
- Akzeptanzkriterien:
  - Zwischen zwei Tellern sieht der Spieler die offenen Bestellkarten an zwei festen Stellen (x = −20 und 20) und kann mit dem Daumen eine antippen; während der Arbeit sind sie ausgeblendet.
  - Jede Karte ist 28 %B breit und 36 %B hoch (Design 5). Diese Größe steht in keiner Datendatei und wird in `ui` festgelegt; braucht es ein Feld, meldet der ui-entwickler das.
  - Eine einzelne Karte bleibt an ihrer Stelle.
  - Rechts oben steht der Tellerzähler auf einer eigenen dunklen Fläche und ist auch vor der leuchtenden Laterne gut lesbar. Er sitzt in der oberen Leiste rechts neben der Handgriffleiste (ab x = 32, höchstens 16 %B breit, Design 5).
  - Es gibt keine Uhr, keine Warteanzeige, kein Geld.
  - Schrift, Farben und Größen folgen der Stilvorgabe.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Anzeige das Richtige.

### B-080 „Inhalte prüfen" erkennt falsche Gäste und fehlende Plätze
- Art: Aufräumen
- Bereich: engine (`game/tools/`)
- Status: offen
- Herkunft: Team (architekt)
- Hängt ab von: nichts
- Akzeptanzkriterien:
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
  - Die vorläufig fest in der Szene `theke` sitzenden Tiere sind entfernt, die Gäste kommen ab B-018 aus dem Spielstand. Veröffentlicht wird das erst zusammen mit B-018.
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
- Herkunft: E-005, E-009, E-018, E-032, Design 2.7
- Hängt ab von: B-012, B-015, B-017, B-024, B-080, B-101, B-102
- Akzeptanzkriterien:
  - Bis zu zwei Gäste sitzen direkt am Tresen, und der Spieler reicht ihnen den Teller über die Theke. Es gibt kein Laufband.
  - Die Hilfe-Hand macht auch das Servieren vor.
  - Der Spieler sieht einen Gast an seinem Platz erscheinen, eine Sprechblase mit der Sorte zeigen, den Teller bekommen, sich je nach Blütenzahl freuen, essen und wieder verschwinden. Das Hereinkommen folgt mit B-106, das Hinausgehen mit B-107.
  - Die Sprechblase ist 16 × 14 %B groß (samt Zipfel), sitzt 2 %B über dem Kopf und verdeckt weder Gesicht noch Laterne; auf kurzen Bildschirmen wird sie nicht kleiner als 14 × 12 %B.
  - Der servierte Teller schrumpft samt Sushi von 44 auf 18 %B (V) und steht vor seinem Gast, hinten bündig mit der Theke, nirgends unter y = 36. Halstuch und Gesicht bleiben frei, und am Bild wirkt er nicht schwebend. Braucht er dafür eine kleine Ablage, wird das dem Lead gemeldet.
  - Beim gewählten Gast leuchtet die Sprechblase. Die Ansicht sagt über `platzBei(ort)`, welcher Gast angetippt wurde.
  - Der Teller gleitet in 0,6 Sekunden zum Gast; bei drei Blüten leuchtet er kurz.
  - Jeder Gast spiegelt sich im Lack an der richtigen Stelle. Seine Teile liegen in einer `Group`, nie als Netz in einem Netz (sonst wird er im Spiegelbild doppelt angehoben). Wird ein Gast beim Hüpfen in der Höhe gestaucht, rutscht sein Spiegelbild nicht sichtbar.
  - Auch nur aus dem Spielstand, ohne Ereignisse, sitzen die richtigen Gäste an ihrem Platz.

### B-106 Ansicht: Gäste kommen zur Tür herein und setzen sich
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-032 („idealerweise"; im Schrittrhythmus lang und kurz ziehen), E-033 (auch der erste Gast), Design 2.7, Stilvorgabe „Animation"
- Hängt ab von: B-015, B-018, B-102, B-105
- Vorrang: nach B-018. Hält B-019 und alles Weitere nicht auf; bis dahin erscheint der Gast erst an seinem Platz.
- Akzeptanzkriterien:
  - Jeder neue Gast, auch der erste beim allerersten Start, taucht in der Tür auf, hoppelt in 2 Sekunden mit 4 Schritten zu seinem Hocker und hüpft in 0,5 Sekunden auf den Sitz. Erst dann zeigt er die Sprechblase.
  - Beim Hoppeln wird das ganze Modell im Schrittrhythmus etwas länger und kürzer (höchstens 10 %), ohne Skelett und ohne verformte Teile.
  - Der Spieler sieht mindestens die letzten 3 Schritte. Kein Gast läuft zwischen Theke und sitzendem Gast hindurch oder verdeckt unterwegs eine Sprechblase oder den Tellerzähler.
  - Nach einer Unterbrechung geht ein Gast an derselben Stelle weiter; wer saß, kommt nicht noch einmal herein.
  - Der Stakeholder wird gefragt, ob das Hoppeln gemütlich wirkt und ob sich das Warten auf den ersten und zweiten Gast nach Warten anfühlt. Falls ja, ändern sich nur Zahlen (Design 6).

### B-107 Ansicht: Gäste hoppeln wieder hinaus
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-033 („wenn er fertig ist hoppelt er raus"), Design 2.7; das Winken ist Vorschlag des Teams (V)
- Hängt ab von: B-106
- Akzeptanzkriterien:
  - Ist ein Gast fertig, hoppelt er in 2 Sekunden auf demselben Weg durch die Tür hinaus, satt und zufrieden. Dann ist der Platz frei.
  - Davor winkt er 0,5 Sekunden (V).

### B-087 Test für die Gäste an der Theke anpassen
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: offen
- Herkunft: Team (qa-tester)
- Hängt ab von: B-017, B-018 (wird zusammen mit ihnen übernommen)
- Akzeptanzkriterien:
  - `theke-gaeste.test.ts` belegt, dass je Hocker der Gast aus dem Spielstand zu sehen ist, nicht mehr das fest in der Szene sitzende Tier.

### B-019 Nigiri-Runde mit Gästen und Anzeigen spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), Design 1, E-006, E-009, E-010
- Hängt ab von: B-009, B-016, B-018, B-026
- Akzeptanzkriterien:
  - Der Spieler wählt eine Bestellung, macht den Teller, sieht die Blüten, serviert und wählt die nächste, ohne Ende.
  - Antippen eines Gasts wirkt wie Antippen seiner Karte.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich kein Handgriff des Nigiri hakelig oder kompliziert anfühlt.
  - Nach dem Anspielen urteilt der Stakeholder, ob das Sushi-Machen und das Reichen über die Theke ruhig und cozy sind.
  - Beim Anspielen wird darauf geachtet: Nach einem Teller liegt meist nur eine Karte bereit. Reicht das dem Spieler?
  - Der vorläufige Sofortstart aus B-009 ist entfallen.

### B-020 Regeln: Gurken-Maki
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.5 (M1 bis M6), E-006, E-010
- Hängt ab von: B-010, B-061, B-062
- Akzeptanzkriterien:
  - Der Spieler legt das Noriblatt, verteilt den Reis, legt die Gurke, rollt, schneidet dreimal und richtet an.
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
- Herkunft: Design 2.5 und 5, E-006, E-010
- Hängt ab von: B-019, B-020, B-021, B-083
- Akzeptanzkriterien:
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
  - Während ein Teller entsteht, sieht der Spieler den Namen des Handgriffs und je Handgriff ein Symbol: Note, pulsierend oder kommend.
  - Es gibt kein Rot und kein Kreuz.
  - Die Leiste sitzt oben unter dem freien Rand, 60 × 14 %B, mittig (Vorschlag des Teams (V), Folge aus E-032). Sie verdeckt keinen Gast und keine Sprechblase.
  - Name und Symbole sind auf eigenem dunklem Grund lesbar, auch vor Laternen und Vorhang.
  - Beim ersten Anspielen wird der Stakeholder gefragt, ob die Leiste oben passt, obwohl sie Teile von Vorhang und Laternen verdeckt.

### B-027 Regeln: Unterbrechen mitten im Teller
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Vision (jederzeit unterbrechbar), Design 2.8, Architektur „Spielstände"
- Hängt ab von: B-015, B-020
- Akzeptanzkriterien:
  - Aus einem gespeicherten Stand geht es mitten im Handgriff mit allen Zwischenständen, Gästen und dem Tellerzähler weiter.
  - War ein Gast gerade unterwegs, setzt er seinen Weg an derselben Stelle fort; eine Pause am freien Platz läuft mit der Restzeit weiter (E-032, Design 2.8).
  - Ein beim Abbruch gezogener Gegenstand liegt wieder an seinem Ausgangsort.
  - Ein unlesbarer Stand wird erkannt und führt nicht zum Absturz.
  - Als unlesbar gilt auch ein Stand ohne Plätze oder mit einem Teller, der auf keinen vorhandenen Platz zeigt.
  - Nennt ein Stand einen Gast, zu dem es kein Modell (mehr) gibt, stürzt nichts ab und Teller und Zähler bleiben erhalten; was der Spieler stattdessen sieht, ist vorher festgelegt und getestet.

### B-028 Spielstand auf dem Handy speichern und laden
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision, Design 2.8, Architektur „Spielstände"
- Hängt ab von: B-019, B-027
- Akzeptanzkriterien:
  - Der Spieler schließt das Spiel mitten im Teller, öffnet es wieder und macht genau dort weiter; die Hilfe-Hand erscheint sofort.
  - Während seiner Abwesenheit ist niemand gekommen oder gegangen.
  - Ein unlesbarer Stand (Prüfung aus B-027) wird nicht gelöscht, sondern beiseitegelegt, und das Spiel beginnt neu.

### B-029 Gesamtdurchlauf und Beispielstand prüfen
- Art: Feature
- Bereich: test
- Status: offen
- Herkunft: Architektur „Spielstände", Arbeitsregeln
- Hängt ab von: B-022, B-028
- Akzeptanzkriterien:
  - Ein Test spielt Nigiri- und Maki-Teller mit Gästen durch, unterbricht dabei und setzt fort.
  - Zur ausgelieferten Version liegt ein Beispielstand in `game/tests/spielstaende/`, der sich laden lässt.

### B-030 Regeln: Messwerte je Handgriff und Teller liefern
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 6
- Hängt ab von: B-015, B-020
- Akzeptanzkriterien:
  - Je Handgriff liegen Sorte, Note, Abweichung und Dauer vor, je Teller Nummer, Qualität und Dauer. Der Spieler sieht davon nichts.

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
  - Der Vergleich nimmt die Punkte „Am Handy zu prüfen" aus Design 6 mit auf (Reis verteilen, Gurke legen, die Schnitte).

**Kleines und Aufräumen in Phase 1.** Passt neben größere Einträge oder in den Aufräum-Sprint.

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
- Anmerkung: Braucht es Änderungen am Manifest, an `game/index.html` oder an `game/tests/`, meldet der technical-artist das dem Lead. Seit B-099 nutzt auch das iPhone `symbol-192.png`. Nach Kenntnis des Teams füllt es durchsichtige Stellen dunkel; wird die durchsichtige Fassung gewählt, braucht das iPhone vermutlich eine eigene deckende Datei (sonst schlägt B-100 an).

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
  - `game/assets/referenz/stil-referenz.png` ist neu gerendert (das Bild ist älter als B-003).

### B-092 Nur benutzte Szenen ausliefern
- Art: Aufräumen
- Bereich: engine
- Status: offen
- Herkunft: Team (Befund aus Sprint 1: alle Szenen werden mit ausgeliefert)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Build für den Spieler enthält nur Szenen, die das Spiel benutzt. Der Bild-Befehl kann weiter alle Szenen rendern, das Spiel sieht unverändert aus.

### B-091 Szene ohne Gäste als Bild rendern
- Art: Aufräumen
- Bereich: engine (`game/tools/`)
- Status: offen
- Herkunft: Team (technical-artist)
- Hängt ab von: nichts (nach B-017 sitzen in `theke` keine festen Gäste mehr, dann vor dem Bau prüfen, ob es noch gebraucht wird)
- Akzeptanzkriterien:
  - Ein Aufruf des Bild-Befehls rendert eine Szene ohne ihre Gäste.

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
- Akzeptanzkriterien: noch offen. Leitplanke: Ein Tipp genügt in beide Richtungen, jederzeit, auch mitten im Teller, ohne Nachfrage und ohne Ladebildschirm. Derselbe Raum, dieselben Gäste, derselbe Teller. Für die Sicht von oben müssen neben `rueckwand` vermutlich auch `noren`, `laternen` und die Tür ausgeblendet werden. Hier sind die Hocker unter den Gästen zu sehen (E-032).

### B-039 Geld für Teller (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-018, E-021, E-022, Design 1
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen. Leitplanken: Geld kommt aus der Arbeit als Chef. Es wird für jeden Teller nach derselben Regel berechnet, egal wer ihn gemacht hat: mindestens 90 Prozent, die Qualität entscheidet über die letzten 10 Prozent (Startwert fürs Balancing).

### B-040 Erfahrungsleiste (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-003, E-021, E-022
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen. Leitplanke: Erfahrung wird für jeden Teller nach derselben Regel berechnet wie das Geld (B-039), auch für Teller und Handgriffe des Chefs: mindestens 90 Prozent, die Qualität entscheidet über die letzten 10 Prozent (Startwert fürs Balancing).

### B-069 Weitere Hocker an der Theke (Phase 2, weitere in Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-018, Design 3 „Mehr Plätze"
- Hängt ab von: B-034, B-039
- Akzeptanzkriterien: noch offen. Leitplanken: Der dritte Hocker ist der erste Kauf beim Planen (Vorschlag des Teams), Zielwert rund 10 Minuten an der Theke. Damit er spürbar ist, essen Gäste länger (Startwert 45 statt 6 Sekunden). Bestellkarten für mehr als drei Hocker passen nicht nebeneinander und brauchen eine neue Anordnung. Alle Gäste warten geduldig.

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
- Akzeptanzkriterien: noch offen. Leitplanken: Hat der Spieler die Theke verlassen, macht der Chef den angefangenen Teller fertig und beginnt von selbst neue. Er braucht deutlich länger als der Spieler und ist höchstens halb so schnell und halb so gut wie von Hand. Die Qualität eines Tellers ist das nach Anteil gewichtete Mittel aus den Handgriffen des Spielers und des Chefs. Geld und Erfahrung folgen für jeden Teller derselben Regel, egal wer ihn gemacht hat (B-039, B-040); einen eigenen Abzug für Automatik gibt es nicht. Ein Teller ganz vom Chef trägt keine Blüte (bisherige Festlegung des game-designer). Er gibt nichts aus und macht nie ein Minus. Er ist bevorzugt der eigene Avatar (vom Stakeholder als „vielleicht" genannt). Die Phase ist ein Vorschlag des Teams.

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
- Akzeptanzkriterien: noch offen. Leitplanken: Kommt in einfacher Form zusammen mit dem ersten Einkauf. Solange kein Helfer dafür eingestellt ist, räumt der Spieler selbst: Er zieht Kisten ins Kühlhaus oder in die Vorräte, am falschen Ort gleiten sie sanft zurück. Es gibt keine Note und keine Uhr.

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
- Herkunft: E-001, E-003
- Hängt ab von: B-039
- Akzeptanzkriterien: noch offen. Leitplanke: einmal gekauft (E-016, endgültig im Balancing).
- **Offene Frage an den Stakeholder, vor der Ausarbeitung** (am 2026-12-31 gestellt, Antwort steht aus): Mit der 90-Prozent-Regel bringen Geschick und Ausrüstung kaum noch Geld. Soll bessere Ausrüstung vor allem schönere Teller und mehr Blüten bringen, oder noch etwas anderes können?

### B-042 Weitere Rezepte (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: Vision, Design 4, E-006 (Zutaten nach und nach)
- Hängt ab von: B-040
- Akzeptanzkriterien: noch offen

### B-043 Restaurant einrichten (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, Vision
- Hängt ab von: B-034, B-039
- Akzeptanzkriterien: noch offen

### B-056 Mehr Platz: Kühlhaus ausbauen (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-008
- Hängt ab von: B-036, B-039
- Akzeptanzkriterien: noch offen. Leitplanke: Der Ausbau ist ein Gewinn (mehr Vorrat, mehr Auswahl, seltener einkaufen); ohne ihn geht alles weiter, nur in kleineren Mengen.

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

### B-049 Personal automatisiert Arbeiten (Phase 4a)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-015, E-016, Design 3 „Automatik" und 4
- Hängt ab von: B-059, B-037, B-048
- Akzeptanzkriterien: noch offen. Leitplanken: Personal wird einmal gekauft, ohne Löhne (endgültig im Balancing), ist sehr teuer und nie nötig. Höchstens halb so schnell und halb so gut wie von Hand. Vor dem Kauf sieht der Spieler, welche Arbeit übernommen wird und wie schnell. Jede Reihenfolge funktioniert. Rollen (Vorschlag des Teams): Küchenhilfe, Einkäufer, Lagerhilfe, Servicekraft; die Servicekraft kommt erst mit dem Laufband (B-038).

### B-047 Minispiel: Einkauf im Großhandel (Phase 4a)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-011
- Hängt ab von: B-035
- Akzeptanzkriterien: noch offen

### B-046 Umzug in größere Räume (Phase 4b)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-016
- Hängt ab von: B-043
- Akzeptanzkriterien: noch offen. Leitplanke: Es bleibt dasselbe Restaurant, alles Gekaufte kommt mit.

### B-038 Laufband: mehr Gäste im Restaurant (Phase 4b)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-009, E-014
- Hängt ab von: B-046
- Akzeptanzkriterien: noch offen. Leitplanke: später Ausbau, mit dem mehr Gäste Platz finden; die Theke bleibt, alle Gäste warten geduldig.

### B-070 Mehrere Restaurants (Endgame)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-016
- Hängt ab von: B-046
- Akzeptanzkriterien: noch offen. Wird erst ausgearbeitet, wenn das eine Restaurant rund ist.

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

### B-073 Tische für mehr Gäste (ab Phase 3)
- Art: Vorschlag
- Bereich: design
- Status: offen
- Herkunft: Design 3 „Mehr Plätze"
- Hängt ab von: B-043, B-069
- Akzeptanzkriterien:
  - Beschreibung im Design-Dokument.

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
  - Ein Tester kann seine Messwerte aus B-030 (Noten, Abweichungen, Dauer je Handgriff und Teller) mit einem Tipp kopieren und weitergeben, ohne dass im normalen Spiel ein Menü erscheint. Eine Bildrate gehört nicht dazu (E-020).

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
