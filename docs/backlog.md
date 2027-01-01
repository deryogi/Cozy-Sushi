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

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-144**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`), je Eintrag einen davon.
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.4" verweist auf `docs/game-design.md`, Abschnitt 2.4. N1 bis N5 und M1 bis M6 sind dort die Handgriffe (nicht die Meilensteine der Roadmap).

## In Arbeit

**Sprint 3 läuft** („Ja starte sprint 3!"), Version v0.3.0. Die Einträge stehen weiter unten unter „Sprint 3: Einträge".

**Ziel:** Du formst auf deinem Handy mit dem Finger dein erstes Lachs-Nigiri, bekommst Blüten und legst es rechts aufs Brettchen.
**Das macht Spaß (E-036):** Reis formen und Lachs auflegen reagieren sofort auf den Finger, Blüten zeigen, wie schön es wurde, und du legst dein Nigiri selbst aufs Brettchen.

Bauschritte und was gleichzeitig geht (schon gestartet: B-006, B-126 mit B-127, B-114; B-134 ist erledigt):

1. B-006 (engine), B-114 (architekt), B-126 und B-127 (technical-artist). Danach beim technical-artist B-011, B-121 und B-135; sie warten nicht auf B-114.
2. Nach B-114: B-115 (game-designer) und B-116 (gameplay). B-114, B-115 und B-116 werden zusammen übernommen.
3. Gleichzeitig: Regeln B-010, B-013, B-118; Ansicht (zweiter gameplay-entwickler, gegen von Hand geschriebene Spielstände) B-008, B-012, B-024, B-119; ui B-014, B-120.
4. B-009 (engine), Gesamttest, Veröffentlichung (build-release).

**Stufen:** Stufe 1 (Nigiri machen mit Knopf) und Stufe 2 (Ablage) bleiben als Bauschritte, gehen aber **zusammen** an den Stakeholder. Stufe 2 ist mit der kleinen Ablage klein geworden, und ein Probierstand mit nur einem Nigiri je Öffnen, für das er die App ganz schließen müsste, erreicht das Sprintziel nicht; allein geht Stufe 1 nur an ihn, wenn Stufe 2 hängt.

**Wird es eng,** fällt in dieser Reihenfolge weg: (1) die Zugabe B-128; (2) die Zwischenstufen beim Reis (B-011, B-012); (3) Stufe 2 als Ganzes (B-118, B-121, B-119), sie rückt dann an den Anfang von Sprint 4. Nichts davon wird halb gebaut. Nicht gestrichen: Knopf, Hilfe-Hand, Blüten, B-126.

**Er muss vorher wissen (E-046):** Ohne Gäste gehen zwei Nigiri (eines auf dem Brettchen, eines vor ihm), dann ist Schluss, bis er die App ganz schließt und neu öffnet. Noch kein Klang, noch nichts wird gespeichert.

## Wartet auf den Stakeholder

### Fragen und Entscheidungen

Nach Wichtigkeit, je mit dem Eintrag, der daran hängt.

| Nr. | Frage | Hängt daran |
|---|---|---|
| 1 | Erscheint am iPhone das Nigiri-Symbol statt des „C", und welche iOS-Version hat es? („iOS checken wir", E-041) | B-099, B-098 |
| 2 | Sobald er einen Teller sieht (Sprint 3): Durch den Ausgleich der schrägen Kamera erscheinen Teller rund statt oval. Passt das? | B-009, Entscheidung 0011 |
| 3 | Darf die geplante Handgriffleiste oben Türoberkante und einen Teil des Fischs verdecken, solange gearbeitet wird? | B-023 (Sprint 5) |
| 4 | Was soll gelten, falls ein frei stehendes App-Symbol nicht geht (E-030)? | B-097 |
| 5 | Vor Phase 2: Bleibt das Kühlhaus im ersten Restaurant klein, ist besseres Werkzeug dort erlaubt, und heißt „mieten" einmal bezahlen? | B-041, B-056, B-046 (Roadmap „Offen") |
| 6 | Nicht eilig, zusammen mit Nr. 5: Kann man das Brettchen schon im ersten Restaurant vergrößern, oder erst im nächsten? | B-142 |

Erledigt: Den Zuschnitt hat er mit dem Start von Sprint 3 angenommen. Er spielt über das App-Symbol (E-044). Ein Leeren des Bretts gibt es nicht (E-046). Dass Gäste ohne Maki 2 bis 4 Nigiri bestellen, hat der Lead ihm im Plan genannt; er hat nicht widersprochen, ausdrücklich zugestimmt aber auch nicht (bleibt (V), B-104, B-015).

Beantwortet mit E-041: Das Hoppeln macht Spaß und bleibt, wie es ist; auf seinem Android-Handy läuft es flüssig; ihm gefällt die Theke. Dass sich die Gäste erst beim Hinsetzen spiegeln, stört nicht (Lesart des Leads, er hat es nicht eigens genannt). Höhe und Strecken beim Hoppeln werden nicht einstellbar gemacht.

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
- Status: offen (Prüfliste ging mit v0.2.0 an ihn, wartet auf den Stakeholder)
- Frage an ihn: Was zeigt das iPhone bei den Punkten der Prüfliste?
- Herkunft: E-031 („mit ziehen wäre gut, aber ist nicht oberstes credo"), E-026, E-029, E-041
- Hängt ab von: B-099, B-101, B-110, B-111
- Ausgangslage: Android bleibt das Ziel (E-005). Das iPhone der Playtesterin läuft mit, ohne Vorrang. Eigene automatische Tests fürs iPhone gibt es vorerst nicht. Eine Webseite kann das iPhone nach Angabe des architekt nicht vibrieren lassen (nicht selbst geprüft).
- Akzeptanzkriterien:
  - Mit der Veröffentlichung bekommt der Stakeholder eine kurze Prüfliste fürs iPhone: Symbol auf dem Startbildschirm, Start ohne Browserleisten, Bild beim Drehen der installierten App, Theke mit beiden Gästen vollständig, beide hoppeln herein.
  - Er erfährt, was auf dem iPhone nicht geprüft ist.
  - Was er oder die Playtesterin meldet, wird festgehalten (offen, bis er sich meldet). Mit wenig Aufwand Behebbares bekommt einen eigenen Eintrag; beim Rest erfährt er, warum es wartet. Die Version für Android wartet nicht darauf.

## Sprint 3: Einträge (in Arbeit)

### Sprint 3, Stufe 1

### B-134 Vorarbeit: Was das Design vor dem ersten Nigiri noch festlegen muss
- Art: Aufräumen
- Bereich: design
- Status: erledigt (Sprint 3, Commit `b8197de`)
- Herkunft: Team (architekt, Vorbereitungsblatt Abschnitt 5), E-042, E-044 bis E-046
- Hängt ab von: nichts (vor B-114)
- Akzeptanzkriterien:
  - Das Design sagt, wie weit der Lachs sichtbar höchstens versetzt auf dem Reis liegt und was davon bleibt.
  - Es sagt, wie viele sichtbare Stufen der Reis beim Kreisen hat.
  - Es sagt, was bei belegten Plätzen geschieht, solange niemand bestellt.
  - Es sagt, wie ein Durchgang beginnt.
- Ergebnis (im Design festgelegt, Maße gerechnet, nicht am Handy geprüft): Versatz höchstens 4 %B, vor dem Chef bleibt er, auf der Ablage und beim Gast liegt das Nigiri gerade. Reis in vier Stufen, Ballen in drei Fassungen. Kein Leeren (E-046). Jeder Durchgang beginnt über den Knopf, auch der erste (V). Dazu Ablage, Platz vor dem Chef und Ablegen (Design 2.7 und 5). Alles „(V)" ist Vorschlag des Teams.

### B-114 Schema: Durchgang, Ablaufzeit, Platz vor dem Chef und Ablage
- Art: Aufräumen
- Bereich: architektur
- Status: in Arbeit (Sprint 3)
- Herkunft: E-034, E-035, E-042, E-044 bis E-046, Team (architekt: kleiner Umbau, Vorabklärungen)
- Hängt ab von: B-134 (wird mit B-115 und B-116 übernommen)
- Akzeptanzkriterien:
  - Der Spielstand kennt `durchgang` (Rezept, Handgriffe, Zwischenstand) statt `teller`; `platz` entfällt. Die Eingabe `durchgangBeginnen` ersetzt `bestellungWaehlen`; `platzBei` und „Karte angetippt" entfallen.
  - Der Spielstand hält die Ablaufzeit (Übergang 0,4 Sekunden, Blüten, Gleiten des Tellers an den Ruheplatz), weil währenddessen Eingaben gesperrt sind.
  - Die Ansicht erfährt beim Kreisen während der Bewegung Fingerort und Fortschritt.
  - Der Spielstand hält, was vor dem Chef liegt, mit Qualität, Fassung und Versatz samt Richtung (Design 2.4), sodass die Ansicht es auch nur aus dem Spielstand zeigen kann.
  - Er hält die Ablage mit einem Platz je Sorte (1 Nigiri, die 8 Stücke einer geschnittenen Rolle), mit Qualität und Reihenfolge der Stücke. Solange vor dem Chef etwas liegt, beginnt kein Durchgang. Es gibt keine Eingabe zum Leeren (E-046). Das Ablegen auf die Ablage kann gemeldet werden.
  - Lage und Plätze der Ablage, Ruheplatz des Tellers und Lage der Knöpfe stehen in den Daten.
  - Ein Rezept nennt die Stücke je Durchgang. `ui` kann `durchgangBeginnen` melden.
  - Die Architektur nennt die Arbeitshöhen für N2 bis N5 und beschreibt den neuen Stand; eine Entscheidung zu Durchgang, Ablaufzeit, Platz vor dem Chef und Ablage ist protokolliert. `schritte` kommt erst mit dem Maki (B-082).

### B-115 Datendateien: Nigiri ohne Schneiden, Stücke je Durchgang, Ablage
- Art: Aufräumen
- Bereich: design
- Status: in Arbeit (Sprint 3)
- Herkunft: E-035, E-042, E-044, E-045, Design 2.4, 2.7, 5
- Hängt ab von: B-114 (wird zusammen übernommen)
- Akzeptanzkriterien:
  - `lachs-nigiri` hat vier Handgriffe ohne `fisch-schneiden` und ergibt 1 Stück. Bei `reis-formen` liegt `lachsscheibe` im `aufbau` bei [0, −30]; Schale (−39, 18) und Stapel (39, 18) sind wahlfrei.
  - `gurken-maki` nennt 8 Stücke (Schnitte und Brettlage folgen mit B-083).
  - In den Daten stehen nach Design 2.7 und 5: Lage und Plätze der Ablage (1 Nigiri, 8 Maki), ihr Fangbereich, Ruheplatz des Tellers, Lage und Text des Knopfs „Nigiri machen" und die zugehörigen Zeiten. Es gibt keinen Text für ein volles Brett.
  - Die Prüfungen der Datendateien laufen durch.

### B-116 Regeln: Spielstand auf Durchgang und Ablage umstellen
- Art: Aufräumen
- Bereich: gameplay (`game/src/gameplay/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-034, E-035, E-044, Team (architekt)
- Hängt ab von: B-114 (wird mit B-114 und B-115 übernommen)
- Akzeptanzkriterien:
  - Der Spielstand hält einen Durchgang ohne Platz, den Platz vor dem Chef und die Ablage, die Eingaben folgen B-114. Stücke je Durchgang kommen aus den Rezeptdaten.
  - Die Tests zum Spielstand sind angeglichen und laufen durch. `version` bleibt 1, es ist noch nichts gespeichert worden.
  - Für den Spieler ändert sich nichts.

### B-006 Das Spiel spürt den Finger
- Art: Feature
- Bereich: engine
- Status: in Arbeit (Sprint 3)
- Herkunft: E-002 (selbst Hand anlegen), Design 2.2
- Hängt ab von: B-001 (gebaut)
- Akzeptanzkriterien:
  - Aufsetzen, Ziehen und Absetzen des Fingers kommen sofort und an der richtigen Stelle der Arbeitsfläche an (`LeseFinger` laut Architektur).
  - Legt der Spieler weitere Finger auf, ändert sich nichts.
  - Nimmt er einen Anruf an, wechselt die App oder ändert sich mitten in der Geste die Bildgröße, gilt die Geste als abgebrochen.

### B-011 Modelle für das Lachs-Nigiri
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: Design 2.3, 2.4, E-042, Team (architekt, game-designer)
- Hängt ab von: B-005
- Akzeptanzkriterien:
  - Der Spieler erkennt Reishäufchen, zwei Zwischenstufen, Reisballen in drei Fassungen je Note (glatt, leicht uneben, knubbelig; Maße nach Design 2.4) und die Lachsscheibe; die Modellnamen passen zum Rezept `lachs-nigiri`.
  - Ab N3 besteht das Nigiri auf dem Bild aus Ballen und Scheibe, der Fisch kann einzeln nachgeben und versetzt liegen. Das fertige Modell `lachs-nigiri` wird auf der Ablage und beim Gast benutzt; `teller` ist vorhanden.
  - Wahlfrei, zuerst verzichtbar: Reisschale und Lachsstapel am Rand.

### B-135 Führungen und Hilfe-Hand
- Art: Feature
- Bereich: grafik (`game/src/grafik/`; braucht es Modelldateien in `game/assets/`, meldet der technical-artist das dem Lead)
- Status: in Arbeit (Sprint 3)
- Herkunft: Design 2.2 bis 2.4, 2.7, Team (architekt: hatte keinen Eintrag)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Spieler erkennt die Führungsellipse ums Reishäufchen, den hellen Zielumriss (auch auf dem Brettchen) und die zwei Markierungen zum Andrücken, jeweils deutlich auf dem Lack.
  - Die Hilfe-Hand ist durchscheinend und verdeckt das Ziel nicht ganz (das heutige Material kennt keine Durchsichtigkeit, sie braucht ein eigenes).

### B-126 Die Gäste treten aus dem Dunkel der Tür, statt aufzuploppen
- Art: Fehler
- Bereich: grafik (technical-artist; `game/assets/` oder `game/src/grafik/`, je nach Ursache)
- Status: in Arbeit (Sprint 3)
- Herkunft: Team (qa-tester, Gesamttest Sprint 2, Befund „störend"), E-025, E-032, B-105
- Hängt ab von: nichts
- Ausgangslage: Bei rund 0,69 Sekunden (Katze) und 1,68 Sekunden (Frosch) schweben zuerst einzelne Teile in der dunklen Türfläche (Gesicht und Bauchfleck, beim Frosch Augen und Maul), rund 0,05 Sekunden später steht die ganze, voll beleuchtete Figur da. Vermutung, nicht belegt: Die vorderen Modellteile stoßen zuerst durch die Fläche. Das Material kennt keine Durchsichtigkeit. Muss vor Sprint 4 fertig sein, dann gehen Gäste ständig durch die Tür.
- Akzeptanzkriterien:
  - Der Spieler sieht jeden Gast als zusammenhängende Figur aus dem Dunkel der Tür treten. In keinem Moment schweben nur Gesicht, Bauchfleck, Augen oder Maul ohne den Körper darin, und die ganze Figur erscheint nicht schlagartig.
  - Bilder in dichten Abständen um beide Eintritte (höchstens 0,05 Sekunden) zeigen das vorher und nachher.
  - Ein Test schlägt ohne die Korrektur fehl.
  - Zeiten, Weg und die Tür, die er in Ordnung findet (E-038), bleiben. Braucht die Lösung Änderungen in Schema oder Ansicht, meldet der technical-artist das dem Lead.

### B-008 Ansicht: Nahansicht, Grundgerüst
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-002, E-042, Design 2.1, 2.2, 5, Entscheidung 0011
- Hängt ab von: B-114
- Akzeptanzkriterien:
  - Auch beim Arbeiten bleiben beide Gäste am Tresen zu sehen, nichts von der Arbeit verdeckt Gesicht oder Halstuch (E-032).
  - Gegenstände erscheinen auf dem Bildschirm genau dort, wo die Regeln sie erwarten (Koordinaten nach Design 2.1, trotz schräger Kamera, nach Entscheidung 0011). Ein Test belegt das für mehrere Punkte am Rand und in der Mitte (Toleranz Orte 0,5 %B).
  - Reis, Scheibe und Teller erscheinen in den Maßen aus Design 2.4, auch in der Tiefe.
  - Fehlt ein Modell, sieht der Spieler einen einfachen Platzhalter, und das Spiel läuft weiter (heute bricht `ladeModell` ab).
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Ansicht den richtigen Stand.
- Hinweise (architekt, code-reviewer, Sprint 2): je Werkstück eine `Group`, gedreht und gekippt wird das Netz darin; der Fuß steht auf der wirklichen Auflage, nur x und z kommen aus der Arbeitshöhe; der Platzhalter braucht eine angenommene Höhe. Die Kriterien zu Brett, Messer und Linie stehen jetzt bei B-022.

### B-010 Regeln: Lachs-Nigiri, vier Handgriffe
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-006, E-010, E-042, Design 2.2, 2.3, 2.4 (N2 bis N5)
- Hängt ab von: B-061, B-116
- Akzeptanzkriterien:
  - Ein Durchgang ergibt genau 1 Nigiri (E-035). Geschnitten wird nicht, Reis und Lachsscheibe liegen bereit.
  - Der Spieler formt den Reis durch Kreisen, legt den Fisch auf, drückt durch Tippen an und richtet auf dem Teller an, in fester Reihenfolge mit 0,4 Sekunden Übergang; Eingaben darin werden ignoriert.
  - Beim Reisformen zählt jedes Kreisen um den Reis, bis 720 Grad erreicht sind; der Abstand zur Führung bestimmt nur die Note. Liegt der Finger danach noch auf, muss er neu aufsetzen (eigener Test).
  - Beim Andrücken tippt er zwei Markierungen je einmal an. Ein Tipp auf schon Gedrücktes lässt das Nigiri nur federn.
  - Ablegen, Tippen und Kreisen werden nach Design 2.3 und 2.4 gemessen und benotet, je mit Tests. Ablegen und Tippen sind wiederverwendbar, auch ohne Teller und Note.
  - Beim Unterbrechen bleibt der Kreisfortschritt, Gezogenes kehrt zurück.

### B-013 Regeln: Qualität je Durchgang berechnen
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-003 (beides zählt), E-034, E-042, Design 2.6
- Hängt ab von: B-010, B-116
- Akzeptanzkriterien:
  - Jeder fertige Durchgang bekommt Qualität, Stufe und Blüten nach Design 2.6, berechnet an einer Stelle. Jedes Stück daraus trägt diese Qualität (V).
  - Die vier Rechenbeispiele aus Design 2.6 (Nigiri mit vier Handgriffen) bestehen als Tests.

### B-012 Ansicht: Nigiri von Reis formen bis Anrichten
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: Design 2.3, 2.4, E-042
- Hängt ab von: B-008, B-010, B-011, B-135
- Akzeptanzkriterien:
  - Beim Anfang eines Durchgangs sieht der Spieler Reishäufchen und fertige Lachsscheibe bereitliegen.
  - Beim Kreisen sieht er den Reis in vier Stufen fester werden (zwei davon Zwischenstufen), am Ende einen von drei Ballen je nach Note.
  - Ein ungenau aufgelegter oder angerichteter Fisch liegt sichtbar versetzt, in der Richtung des Loslassens, nach Design 2.3 und 2.4; er liegt nie daneben.
  - Er sieht bei N2 bis N5 die Führung, das Ziel und die sofortige Reaktion wie in Design 2.4: Der Reis dreht sich und wird kompakter, der Fisch schmiegt sich an, er gibt beim Tippen nach.
  - Gezogene Gegenstände schweben über dem Finger, sodass der Daumen sie nicht verdeckt (Design 2.3).
  - Er kann am Handy ein Nigiri vom Reis bis auf den Teller machen.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Ansicht den richtigen Stand.

### B-014 Blüten und Stufenname
- Art: Feature
- Bereich: ui
- Status: in Arbeit (Sprint 3)
- Herkunft: Design 2.6 und 5
- Hängt ab von: B-013, B-114
- Akzeptanzkriterien:
  - Nach dem letzten Handgriff erscheinen nacheinander 1 bis 3 Blüten mit dem Namen der Stufe, ohne Zahl und ohne leere Plätze. 1 Sekunde nach der letzten verblassen sie (V).
  - Die Anzeige hält den freien Rand oben und unten ein und verdeckt kein Gesicht und kein Halstuch.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Anzeige das Richtige.

### B-024 Ansicht: Rückmeldung und Hilfe-Hand
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: Design 2.2, E-010
- Hängt ab von: B-012, B-135
- Akzeptanzkriterien:
  - Jede Note zeigt ihre sichtbare Reaktion (Glanzstreifen, Funken, Wackeln) und Vibration nach Design 2.2, sofort beim Handgriff. „Sauber" hat immer auch ein sichtbares Zeichen, weil nicht jedes Handy vibriert.
  - Die Hilfe-Hand macht die Geste nach den Regeln in Design 2.2 vor und verschwindet, sobald der Finger aufsetzt.

### B-009 Nigiri machen ist auf dem Handy spielbar
- Art: Feature
- Bereich: engine
- Status: in Arbeit (Sprint 3)
- Herkunft: E-001, E-005, E-006, E-010, E-020, E-042, E-044, E-046
- Hängt ab von: B-006, B-012, B-014, B-024, B-120, B-074 (erledigt); für den Abschluss auch B-119
- Akzeptanzkriterien:
  - Stufe 1: Jeder Durchgang beginnt über den Knopf „Nigiri machen", auch der erste. Nach den Blüten bleibt das Nigiri vor dem Spieler liegen; nichts verschwindet und nichts beginnt von selbst. Katze und Frosch hoppeln herein und schauen zu.
  - Abschluss: Er legt sein Nigiri mit dem Finger rechts aufs Brettchen und macht das nächste. Dann ist Schluss: Er sieht beide Nigiri, keinen Knopf, keinen Text und keinen Fehlerton (E-046). Nach ganzem Schließen und Öffnen beginnt er neu.
  - Er erfährt vorher, dass ohne Gäste nach zwei Nigiri Schluss ist und ein App-Wechsel zum Neubeginn nicht genügt.
  - Beim Arbeiten lösen Doppeltippen, Herunterziehen und Kreisen weder Zoomen noch Neuladen aus. Er wird gefragt, ob auf seinem Handy etwas davon passiert, auch ob die Zurück-Geste am Rand beim großen Kreisen auslöst.
  - Nach dem Anspielen urteilt er, dass sich das Nigiri weder hakelig noch kompliziert anfühlt, ruhig und genau reagiert und flüssig läuft (E-010). Bei Ruckeln folgt B-090.
  - Er wird gefragt, ob der Daumen beim Reisformen den Reis so verdeckt, dass es stört (größtes Risiko), ob er zuerst die Lachsscheibe ziehen will, ob Kanten flimmern und ob die Lichtbahnen gestreift wirken (B-089).
  - Er meldet, ob es auf seinem Android-Handy bei „Sauber" vibriert, und wird gefragt, ob die runden Teller passen.
  - Mit der Veröffentlichung bekommt er den Prüfpunkt fürs iPhone: Nigiri machen, ohne dass die Seite scrollt oder zoomt (E-031).
  - Er erfährt, dass es noch keinen Klang gibt und nichts gespeichert wird.

### B-120 Knopf „Nigiri machen"
- Art: Feature
- Bereich: ui
- Status: in Arbeit (Sprint 3)
- Herkunft: E-034, E-044, Design 2.7 und 5 (Knopf: Vorschlag des Teams (V))
- Hängt ab von: B-114, B-115, B-116
- Akzeptanzkriterien:
  - Ein Tipp beginnt nach 0,4 Sekunden ein Nigiri, auch ohne Bestellung und auch, wenn auf dem Brettchen schon eines liegt.
  - Der Knopf ist nur zu sehen, wenn vor dem Chef nichts liegt, an der Stelle, wo sonst der Teller liegt (Design 5). Er ist während eines Durchgangs ausgeblendet. Es gibt keinen gesperrten oder blassen Knopf.

### Sprint 3, Stufe 2

### B-118 Regeln: Platz vor dem Chef und Ablage
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-034, E-044 bis E-046, Design 2.7
- Hängt ab von: B-010, B-013, B-116
- Akzeptanzkriterien:
  - Ein fertiges Nigiri bleibt vor dem Spieler liegen; nichts kommt von selbst auf die Ablage. Solange dort etwas liegt, beginnt kein Durchgang.
  - Der Spieler legt es selbst auf die Ablage (Ablegen ohne Note, Design 2.7). Dort ist Platz für 1 Nigiri; danach ist der Platz vor dem Chef frei. Nichts verdirbt.
  - Ist der Nigiri-Platz belegt oder lässt er zu weit daneben los, bleibt das Nigiri auf dem Teller. Auf den Maki-Platz passt kein Nigiri.
  - Eine Regel zum Leeren gibt es nicht (E-046); ein Test belegt, dass mit zwei belegten Plätzen nichts beginnt und nichts verschwindet.

### B-121 Modell: kleines Brettchen als Ablage
- Art: Feature
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-044, E-045, Design 2.7 und 5
- Hängt ab von: B-101, B-011
- Akzeptanzkriterien:
  - Der Spieler erkennt rechts auf der Theke ein kleines Brettchen (Maße und Lage nach Design 5) mit zwei flachen Mulden, hinten für 1 Nigiri, vorn für 8 Maki, auch wenn sie leer sind. Halstuch und Gesicht der Gäste bleiben frei.
  - Die Stilvorgabe ist angeglichen („Arbeitsfläche bleibt leer" gilt nur während eines Durchgangs).

### B-119 Ansicht: Teller am Ruheplatz und Ablegen aufs Brettchen
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: in Arbeit (Sprint 3)
- Herkunft: E-044, E-046, Design 2.7 und 5
- Hängt ab von: B-012, B-118, B-121, B-135
- Akzeptanzkriterien:
  - 1 Sekunde nach der letzten Blüte gleitet der Teller mit dem Nigiri ein Stück näher zum Spieler, und das Brettchen gleitet herein.
  - Er zieht das Nigiri nach rechts: Es wird kleiner, schwebt über dem Finger, der freie Platz leuchtet, und es setzt gerade und mittig auf. Der leere Teller gleitet hinaus, erst dann ist der Knopf da.
  - Daneben oder auf den belegten Platz gezogen, gleitet es auf den Teller zurück.
  - Das Nigiri auf dem Brettchen erscheint in der Größe aus Design 2.7 (14 breit, 7 hoch).
  - Beginnt ein Durchgang, gleitet das Brettchen nach rechts hinaus und die Arbeitsfläche ist frei.
  - Die Hilfe-Hand zeigt den ersten Knopf und das Ablegen nach Design 2.7.
  - Auch nur aus dem Spielstand liegen die richtigen Stücke auf Teller und Brettchen.

### B-127 Kein Fleck unter der Tür, kein Bauch in der Holzleiste
- Art: Fehler
- Bereich: grafik (`game/assets/`; liegt die Ursache des Flecks in `game/src/grafik/`, meldet der technical-artist das dem Lead)
- Status: in Arbeit (Sprint 3)
- Herkunft: Team (qa-tester, Gesamttest Sprint 2, code-reviewer), E-025
- Hängt ab von: nichts (ein Auftrag mit B-126)
- Akzeptanzkriterien:
  - Bei leerer Theke sieht der Spieler auf dem Boden rechts unter der Tür keinen dunklen ovalen Fleck (vermutlich ein Laternenschatten, nicht belegt).
  - Der Bauch der sitzenden Gäste ragt nicht mehr in die Holzleiste der Theke (heute 1 bis 2 helle Bildpunkte an ihrer Oberkante).
  - Die Referenzbilder zeigen den neuen Stand.

### Nicht mehr in Sprint 3: kurzes Hochformat

Er spielt über das App-Symbol (E-044). B-075 trifft damit vor allem den Browser und kurze Bildschirme und eilt nicht; dort stimmen Orte und Gesten, nur erscheint alles kleiner. Dass die installierte App auf seinem Handy hoch genug ist, ist angenommen, nicht gemessen. Vorschlag: im ersten Aufräum-Sprint, spätestens vor Ende von Phase 1.

### B-075 Die Arbeitsfläche sitzt bei jedem Hochformat richtig
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: Design 2.1, Team (technical-artist, architekt), E-033 (Tür höher und weiter hinten)
- Hängt ab von: B-074 (erledigt), B-101 (erledigt)
- Ausgangslage: Die Kamera passt nur bei hohen Formaten. Bei 360 × 640 sind 100 Welteinheiten nur 82 % der Breite, die Mitte sitzt 29 Pixel zu tief. Ohne die Korrektur stimmen Orte und Gesten, nur erscheint dort alles rund 18 % kleiner. Vorschlag: waagerechten Bildwinkel festhalten und das Bild versetzen. Braucht es dafür auch `game/src/ansicht/szene.ts`, meldet der technical-artist das dem Lead.
- Akzeptanzkriterien:
  - Bei 360 × 640, 390 × 844, 412 × 915 und 430 × 932 füllen 100 Welteinheiten auf der Theke die Bildschirmbreite, und die Mitte der Arbeitsfläche liegt dort, wo Design 2.1 sie nennt, jeweils auf höchstens 1 %B genau. Ein Test belegt das.
  - Bei allen vier Formaten sieht der Spieler von beiden Gästen Kopf, Halstuch und Brust wie in B-101, die Türöffnung und einen Gast, der in der Tür steht. Die Oberkante der Tür darf angeschnitten sein (nach der Rechnung des architekt ist sie bei 360 × 640 sonst nicht mit „höher und weiter hinten" vereinbar).
  - Beide Laternen sieht er ganz. Lässt sich das nicht zugleich mit der Arbeitsfläche halten, meldet der technical-artist das dem Lead mit Bild.
  - Bei allen vier Formaten ist unter dem freien Rand Platz für die obere Leiste (14 %B) und zwischen ihr und den Köpfen für eine Sprechblase von mindestens 14 × 12 %B (Design 5).
- Vermerk (E-029): Im normalen Browser bleibt auf seinem Handy eine Bildfläche von rund 1080 × 1915 Bildpunkten, also rund 9:16 wie bei 360 × 640. Querformat gehört nicht dazu (E-031).
- Vermerk (Sprint 2): Simuliert schneidet die Korrektur bei 360 × 640 Fisch, Vorhang, Türoberkante und knapp die Hälfte der Laternen ab; tiefer hängen löst es nicht. Sein „passt alles" (E-041) galt der Version ohne Korrektur. Er bekommt das Ergebnis am Bild gezeigt, bevor es veröffentlicht wird. Hinweis des architekt: Kamera nicht drehen oder verschieben, waagerechten Bildwinkel auf 14,08° festhalten und das Bild mit `setViewOffset` versetzen, nur für Szenen mit Arbeitsfläche.

### Zugabe in Sprint 3

Nur wenn Luft ist, nicht zugesagt. Sonst Sprint 4.

### B-128 Bei verlorenem Grafikkontext bleibt die Fläche dunkel statt weiß
- Art: Fehler
- Bereich: grafik (`game/src/grafik/`; liegt die Lösung in `game/index.html` oder in `engine`, meldet der technical-artist das dem Lead)
- Status: offen
- Herkunft: Team (qa-tester, Gesamttest Sprint 2), E-025
- Hängt ab von: nichts
- Ausgangslage: Während des Verlusts ist die Fläche weiß. Kommt der Kontext nicht zurück, bliebe sie vermutlich so. Ob das in 0.1.0 auch so war, ist nicht geprüft.
- Akzeptanzkriterien:
  - Entzieht das Handy den Grafikkontext, sieht der Spieler eine dunkle Fläche, nie eine weiße, auch wenn der Kontext nicht zurückkommt.
  - Ein Test belegt das.

## Als Nächstes

Alles für Phase 1. Reihenfolge der Inhalte nach E-042, bestätigt mit E-043: Nigiri machen (ohne Schneiden), dann bedienen, dann Maki (hier wird zum ersten Mal geschnitten), später Zutaten vorbereiten, später Reis zubereiten.

Für jeden Zuschnitt: Jeder Sprint bringt etwas, das Spaß macht (E-036), und es wird nichts gebaut, was später zurückgebaut werden muss (E-046), auch nicht als Zwischenstand.

### Sprint 4: Bedienen

**Soll direkt auf Sprint 3 folgen:** Erst wenn Gäste abnehmen, kann man beliebig lange spielen.

**Ziel:** Katze und Frosch bestellen Nigiri, du schiebst sie hinüber, sie essen, freuen sich und hoppeln satt hinaus.
**Das macht Spaß:** Ein Schub vom Teller oder vom Brettchen über die Theke, der Gast freut sich und isst sofort los.

Einträge: B-103, B-104, B-117, B-140, B-015, B-138, B-106, B-018, B-139, B-016, B-080, B-107, B-087, B-019.

Reihenfolge und was gleichzeitig geht:

1. B-103, B-104 und B-117 zusammen übernehmen (nur die Nigiri-Runde), gleichzeitig B-140 (technical-artist).
2. Gleichzeitig: Regeln B-015, dann B-138; Ansicht B-106, dann B-018 und B-139; B-016 (ui); B-080 (engine).
3. B-107, B-087, B-019, Gesamttest, Veröffentlichung.

**Wird es eng:** (1) B-016 (die Sprechblase zeigt dasselbe), (2) B-107 (der Gast bestellt dann vorerst am Platz neu), (3) der Zufall in B-015 (dann reihum 2, 3, 4; er erfährt das). Bei (2) und (3) zuerst prüfen, ob dabei etwas entsteht, das später zurückgebaut werden muss (E-046); dann lieber verschieben als ersetzen. Größtes Risiko: Hier laufen zum ersten Mal Regeln, Zeit, Gäste und Finger zusammen.

### Danach, grob und noch nicht geschnitten

Jeder Sprint wird vor seinem Start neu geschnitten. 5 und 6 lassen sich tauschen, falls er Maki früher will; Speichern vor Maki ist technisch günstiger.

| Sprint | Ziel aus Spielersicht | Einträge (grob) |
|---|---|---|
| 5 | Die Runde klingt, sieht plastischer aus und geht nach dem Schließen weiter. | B-025, B-026, B-027, B-028, B-023, B-078, B-050, B-079 |
| 6 | Du rollst dein erstes Maki und schneidest es mit drei Wischern in 8 Stücke. | B-143 (vorab), B-082, B-083, B-141, B-007, B-020, B-021, B-022, B-122, B-081 (eventuell zwei Sprints) |
| 7 | Deine Gäste bestellen gemischt, und du bedienst sie von Teller und Brettchen. | B-123, B-029 bis B-032 |
| später (Phase 2) | Du schneidest den Lachs selbst und bereitest den Reis zu. | B-037, B-136, B-137, B-076 |

**Für alle Änderungen am Auftritt:** `game/tests/auftritt.test.ts` und `game/src/main.test.ts` werden nicht ausgedünnt (der Bildtest am Build allein merkt Gangart, Aufblitzen und Zeitumrechnung nicht). Wer die Zeiten ändert, zieht Design 2.7 und `game/tests/auftritt.test.ts` mit.
B-129 bis B-132 gehören zu keinem Sprintumfang; die Rolle nimmt sie mit, wenn sie die Datei ohnehin anfasst.

### Sprint 4

### B-103 Schema: Plätze, Bestellungen und Gäste (großer Umbau)
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-032 bis E-037, Design 2.7, 2.8, Team (architekt)
- Hängt ab von: B-108, B-114 (wird mit B-104 und B-117 übernommen)
- Akzeptanzkriterien (Einzelheiten beim Schneiden des Sprints, Grundlage Vorbereitungsblatt Sprint 2, Abschnitt B):
  - Spielstand: Plätze leer, kommt, sitzt, bedient, geht samt Bestellung, Serviertem und Essfortschritt, gleitende Stücke, Gästezähler, letzte Bestellung, Zufall. Die Bestellung ist eine Liste aus Sorte und Zahl und trägt später gemischte. Bei „kommt" zählt die Zeit seit Eintritt mit.
  - Eingaben (Schieben vom Teller oder von der Ablage, E-044), Ereignisse und Daten (Servierbrett, Zeiten) kennen, was dafür nötig ist; der Umgang mit Rundung in `vergehen` ist festgelegt.
  - Das Schema weist in `gaeste.arten` Namen ab, die nicht mit `gast-` beginnen (an der Namensregel hängt das Spiegelbild, B-102).
  - Die Architektur beschreibt, dass der Weg eines Gasts an der Spielzeit hängt. Entscheidungen zu diesem Weg und zum Zufall im Spielstand sind protokolliert.

### B-104 Datendateien: Nigiri-Runde und Zeiten
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: E-033 bis E-037, E-042, Design 2.7 „Nigiri-Runde"
- Hängt ab von: B-103 (wird mit B-103 und B-117 übernommen)
- Akzeptanzkriterien:
  - In den Daten stehen: nächster Gast nach 1 Sekunde, Gehen 2,5 (davon Winken 0,5 (V)), Essen je Stück 3 (V), Bestellungen 2, 3 oder 4 Nigiri (V), fest zuerst 2 (Katze) und 3 (Frosch) (V).
  - Die Prüfungen der Datendateien laufen durch. Die Werte für die Maki-Runde folgen mit B-141.

### B-117 Regeln: Spielstand auf Plätze und Bestellungen umstellen
- Art: Aufräumen
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-034, E-037, Team (architekt: großer Umbau)
- Hängt ab von: B-103, B-104, B-116 (wird mit B-103 und B-104 übernommen)
- Akzeptanzkriterien:
  - Der Spielstand folgt B-103, die Tests sind angeglichen und laufen durch. `version` bleibt 1.
  - Für den Spieler ändert sich nichts. Weitere Kriterien, wenn der Sprint ansteht.

### B-140 Modelle: Servierbrett, Sprechblase, Herzen
- Art: Feature
- Bereich: grafik (`game/assets/`, Stilvorgabe)
- Status: offen
- Herkunft: E-034, E-037, Design 2.7 und 5
- Hängt ab von: B-101, B-121
- Akzeptanzkriterien:
  - Der Spieler erkennt vor jedem Gast ein Servierbrett für bis zu 4 Nigiri, ohne dass Halstuch oder Gesicht verdeckt sind, sowie Sprechblase und Herzen.
  - Zwei Zeilen in der Sprechblase wären auch klein lesbar; über der Katze passt im kurzen Format die kleine Fassung (12 hoch, direkt am Kopf).
  - Servierbrett und was zu einem Gast gehört, erscheinen im Lack nicht gegen ihn versetzt („Nicht angehoben" gilt nur für Dinge, deren Vorderkante vor z = −57 liegt; die Theke reicht bis z = −62).
  - Die Stilvorgabe ist angeglichen („Gästezähler" statt „Tellerzähler").

### B-015 Regeln: Gäste, Bestellungen, Essen und Gehen
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-001, E-002 (kein Druck), E-009, E-018, E-032 bis E-037, E-042, Design 2.7
- Hängt ab von: B-013, B-117, B-118
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Gäste kommen, bestellen Nigiri, bekommen ihre Stücke auch in Teilen (E-037), essen, was hinübergereicht wird, freuen sich und gehen; sie warten unbegrenzt.
  - Bestellt werden 2, 3 oder 4 Nigiri (V), zufällig, nie zweimal nacheinander dieselbe Zahl (V); die ersten zwei sind fest 2 und 3. Der Zufall folgt den Regeln in Design 2.7 „Zufall" und ist wiederholbar testbar; eine sichtbare Bestellung ändert sich nie.
  - Die Katze tritt beim allerersten Start herein, der Frosch nach dem ersten Servieren (Design 2.7). Die Vorstufe aus B-110 endet.
  - Niemand bekommt mehr oder etwas anderes, als er bestellt hat. Die Qualität einer Bestellung ist der Durchschnitt ihrer Stücke (V, Design 2.6).
  - Ein Zeitschritt von 10 Sekunden ergibt dieselben Ereignisse in derselben Reihenfolge wie 100 Schritte von 0,1 Sekunden (Test). Die Zahl der Hocker kommt aus den Daten.

### B-138 Regeln: Nigiri hinüberschieben
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-034, E-037, E-044, E-046, Design 2.7 „Servieren"
- Hängt ab von: B-015, B-118
- Akzeptanzkriterien:
  - Ein Schub vom Teller oder von der Ablage nach oben (mindestens 12 %B) gibt dem Gast, was ihm fehlt und an diesem Ort liegt; ist es weniger, bekommt er, was da ist.
  - Beim Loslassen vom Teller entscheidet sich Ablage oder Gast nach Design 2.7: über der Ablage wird abgelegt, sonst bei genug Weg nach oben serviert. Vorher sieht man am Leuchten, was geschieht.
  - Zu kurz geschoben bleibt alles, wo es lag; wollen beide Nigiri, entscheidet die Seite des Fingers.
  - Ist das letzte Stück vom Teller genommen, ist der Platz vor dem Chef wieder frei.

### B-106 Ansicht: Neue Gäste hoppeln herein, gesteuert vom Spiel
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-032, E-033, Design 2.7, Stilvorgabe „Animation"
- Hängt ab von: B-015, B-110
- Rest nach Sprint 2: Bewegung, Weg und Zeiten sind mit B-110 gebaut. Hier ersetzt der Spielstand die Quelle der Zeit.
- Akzeptanzkriterien:
  - Jeder neue Gast hoppelt herein, wenn ein Platz frei wird. Die Sprechblase zeigt er erst, wenn er sitzt, und unterwegs verdeckt er keine Sprechblase und nicht den Gästezähler.
  - Nach dem Schließen und Öffnen geht ein Gast an derselben Stelle weiter; wer saß, kommt nicht noch einmal herein (soweit es schon einen Spielstand gibt).
- Hinweise (architekt): `kommen` bleibt; `auftritt`, `zeigeAuftritt` und die Zeitzählung in `main.ts` entfallen (das meldet der gameplay-entwickler für `main.ts` dem Lead). Daran hängen `--zeit` im Bild-Befehl (braucht eine neue Quelle) und die Tests zu Gästen, Auftritt, Hauptprogramm und Theke.

### B-018 Ansicht: Gäste essen und freuen sich
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-005, E-009, E-018, E-032 bis E-037, Design 2.7
- Hängt ab von: B-012, B-015, B-024, B-080, B-101, B-102, B-106, B-140
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Der Spieler sieht über jedem Gast die Sprechblase mit den fehlenden Stücken, die Stücke auf dem Servierbrett und den Gast eines nach dem anderen essen. Halstuch und Gesicht bleiben frei. Es gibt kein Laufband.
  - Ist die Bestellung bedient, freut sich der Gast, immer erfreut, je nach Blütenzahl.
  - Der Spieler sieht unter jedem Gast sein Spiegelbild, und es verzieht sich nicht, auch wenn der Gast gestreckt wird oder sich bewegt.
  - Auch nur aus dem Spielstand sitzen die richtigen Gäste an ihrem Platz.
  - Sprechblase, Herzen und anderes, das zu einem Gast gehört, erscheinen im Lack nicht gegen ihn versetzt (Netze, die nicht `gast-…` heißen, werden nach Abstand angehoben; `Sprite`, `Points` und `Line` gar nicht).
- Vermerk (Sprint 2): `theke-gaeste.test.ts` zählt jedes Netz namens `gast-…` als Gast, und `buehne.test.ts` braucht ein stillstehendes Bild; weitere Gast-Netze oder eine Daueranimation ziehen die Tests mit.

### B-139 Ansicht: Hinüberschieben
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-034, E-037, E-044, Design 2.7
- Hängt ab von: B-119, B-138, B-140
- Akzeptanzkriterien:
  - Setzt der Spieler den Finger auf seinen Teller oder aufs Brettchen, schweben die Stücke über dem Finger; er schiebt sie hinüber und sieht sie auf dem Servierbrett landen. Zu kurz geschoben gleiten sie zurück, nichts geht verloren.
  - Vom Teller sieht er vor dem Loslassen, ob abgelegt (Umriss leuchtet) oder serviert (Sprechblase leuchtet) wird.
  - Die Hilfe-Hand macht das Hinüberschieben vor, zuerst vom Teller.
  - Stücke vor dem Gast erscheinen im Lack nicht gegen ihn versetzt.

### B-016 Bestellkarten und Gästezähler
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: E-033, E-034, Design 2.7 und 5
- Hängt ab von: B-015
- Akzeptanzkriterien (weitere, wenn der Sprint ansteht):
  - Zwischen zwei Durchgängen sieht der Spieler je Gast eine Karte an fester Stelle (Design 5) mit Bild und Zahl der fehlenden Stücke, bei Erledigtem ein Häkchen. Karten reagieren nicht auf den Finger.
  - Rechts oben in der oberen Leiste steht der Gästezähler (V), auch vor der Laterne gut lesbar; er verdeckt kein Gesicht.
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

### B-107 Ansicht: Gäste hoppeln wieder hinaus
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-033 („wenn er fertig ist hoppelt er raus"), Design 2.7; das Winken ist Vorschlag des Teams (V)
- Hängt ab von: B-106
- Akzeptanzkriterien:
  - „Fertig" heißt: Bestellung bedient und alles aufgegessen (Design 2.7).
  - Ist ein Gast fertig, dreht er sich um und hoppelt in 2 Sekunden vorwärts auf demselben Weg durch die Tür hinaus (nicht rückwärts), satt und zufrieden. Dann ist der Platz frei.
  - Davor winkt er 0,5 Sekunden (V).

### B-087 Test für die Gäste an der Theke anpassen
- Art: Aufräumen
- Bereich: test (`game/tests/`)
- Status: offen
- Herkunft: Team (qa-tester)
- Hängt ab von: B-018, B-106, B-112 (wird zusammen mit B-018 übernommen)
- Akzeptanzkriterien:
  - `theke-gaeste.test.ts` belegt, dass je Hocker der Gast aus dem Spielstand zu sehen ist, nicht mehr das fest in der Szene sitzende Tier.

### B-019 Nigiri-Runde mit Gästen spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), Design 1 und 2.7, E-009, E-010, E-034, E-037, E-042
- Hängt ab von: B-009, B-018, B-139
- Akzeptanzkriterien:
  - Der Spieler macht Nigiri, auf Bestellung oder auf Vorrat, schiebt sie vom Teller oder Brettchen hinüber und macht weiter, ohne Ende.
  - Er urteilt, ob sich das Aufbauen eines kleinen Vorrats und das Bedienen daraus befriedigend anfühlt (E-037), ob ihm ein Platz je Sorte reicht, ob Stücke beim richtigen Gast landen und ob es eintönig wird.
  - Nach dem Anspielen urteilt er, dass das Ganze ruhig und cozy ist.

### Sprint 5: Klang, Speichern, Schattierung

### B-025 Klänge für Noten und Handgriffe
- Art: Feature
- Bereich: grafik (`game/src/klang/`)
- Status: offen
- Herkunft: Design 2.2 und 2.4, E-010, Stilvorgabe „Klang" (Richtung nur Vorschlag, Stakeholder hat sich noch nicht geäußert)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Jede Note hat einen eigenen freundlichen Ton, dazu kommen die im Design genannten Geräusche (Aufsetzen, Knistern). Es gibt keinen Fehlerton.
  - Die Klänge werden im Browser erzeugt (`SpieleKlang` in `game/src/klang/`), ohne fremde Dateien und ohne Musik.

### B-026 Ansicht: Klänge abspielen
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: Design 2.2, E-010
- Hängt ab von: B-024, B-025
- Akzeptanzkriterien:
  - Der Spieler hört am Handy zu jeder Note und zu den genannten Handgriffen den passenden Klang.
  - Der Stakeholder urteilt, ob sich das Nigiri meditativ, genau, zuverlässig und cozy anfühlt. Was nicht trägt, wird zuerst nachgebessert, vor dem Maki.

### B-027 Regeln: Unterbrechen mitten im Durchgang
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: Vision (jederzeit unterbrechbar), Design 2.8, Architektur „Spielstände", E-034
- Hängt ab von: B-015, B-118 (Maki-Zwischenstände kommen mit B-020 dazu)
- Akzeptanzkriterien:
  - Aus einem gespeicherten Stand geht es mitten im Handgriff mit allen Zwischenständen, Ablage, Platz vor dem Chef, Gästen, Bestellungen und Gästezähler weiter.
  - Gerade geschobene Stücke liegen wieder dort, wo er sie aufgenommen hat (Teller oder Ablage); schon gleitende gelten als angekommen.
  - War ein Gast gerade unterwegs, setzt er seinen Weg an derselben Stelle fort; eine Pause am freien Platz läuft mit der Restzeit weiter (E-032, Design 2.8).
  - Ein beim Abbruch gezogener Gegenstand liegt wieder an seinem Ausgangsort.
  - Ein unlesbarer Stand wird erkannt und führt nicht zum Absturz. Als unlesbar gilt auch ein Stand ohne Plätze.
  - Nennt ein Stand einen Gast, zu dem es kein Modell (mehr) gibt, stürzt nichts ab und Ablage und Zähler bleiben erhalten; was der Spieler stattdessen sieht, ist vorher festgelegt und getestet.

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

### B-023 Handgriffleiste
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.2 und 5
- Hängt ab von: B-014
- Akzeptanzkriterien:
  - Während eines Durchgangs sieht der Spieler den Namen des Handgriffs und je Handgriff ein Symbol: Note, pulsierend oder kommend.
  - Es gibt kein Rot und kein Kreuz.
  - Die Leiste sitzt oben unter dem freien Rand, 60 × 14 %B, mittig (Vorschlag des Teams (V), Folge aus E-032). Sie verdeckt keinen Gast und keine Sprechblase.
  - Name und Symbole sind auf eigenem dunklem Grund lesbar, auch vor Laternen und Vorhang.
  - Beim ersten Anspielen wird der Stakeholder gefragt, ob die Leiste oben passt, obwohl sie Teile von Vorhang und Laternen verdeckt.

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

### Sprint 6: Maki

### B-082 Schema: Schneideschritte und nähere Sicht beim Maki
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: Design 2.5 (M5), E-037, Team (architekt)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Die Geste `linie` hat `schritte`, jeder mit eigenem Aufbau und eigenen Linien.
  - Die Datendateien können den Faktor nennen, auf den die Sicht bei M5 heranrückt. Er steht nirgends fest im Code.

### B-083 Datendateien: Schnitte, Brettlage und Faktor für M5
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: Design 2.5 (M5), E-035, E-037
- Hängt ab von: B-082 (wird zusammen übernommen)
- Akzeptanzkriterien:
  - `gurken-maki`: „Gurke legen" hat einen Schritt, „Schneiden" drei Halbierungen mit je einem Wisch (ganz, Hälften, Viertel) nach Design 2.5; die alten Schnitte sind weg.
  - Das Brett liegt bei M5 mit der Mitte bei [0, −7] (V); Rolle, Teile, Linien und Messstrecken bleiben um (0, 0).
  - Der Faktor 1,2 steht in den Datendateien, der Vermerk bei M5 im Design-Dokument ist entsprechend entfernt.

### B-143 Vor dem Maki: Der Spieler kann sich nicht festsetzen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: E-046, Team (game-designer), Design 2.7 „Noch zu lösen, bevor das Maki kommt"
- Hängt ab von: nichts (vor B-141 und B-123)
- Ausgangslage: Liegt vor dem Chef und auf der Ablage je ein Nigiri und warten beide Gäste nur noch auf Maki, nimmt niemand etwas ab, und Maki kann er nicht machen. In der Nigiri-Runde kann das nicht geschehen.
- Akzeptanzkriterien:
  - Das Design legt fest, wie es über die Gäste und ihre Bestellungen immer weitergeht, ohne Leeren und ohne etwas, das wieder zurückgebaut werden muss (E-046).
  - Widerspricht die Lösung einer Vorgabe des Stakeholders, wird er vorher gefragt.

### B-141 Datendateien: Maki-Runde (Knopf „Maki machen", gemischte Bestellungen)
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: E-037, E-044, E-045, Design 2.7 und 5
- Hängt ab von: B-104, B-143
- Akzeptanzkriterien:
  - Der Knopf „Maki machen" und die 12 möglichen Bestellungen samt den ersten zwei festen stehen in den Daten. Die Ablage mit dem Maki-Platz steht schon aus B-115; ein zweites Brett gibt es nicht.

### B-007 Regeln: Linie folgen (Gurke legen und Maki schneiden)
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: Design 2.2, 2.3, 2.5, E-037, E-042, Team (architekt)
- Hängt ab von: B-082, B-116
- Akzeptanzkriterien:
  - Fährt der Spieler die Linie ab, entsteht das Ergebnis und er bekommt eine der drei Noten nach Design 2.3 und 2.5.
  - Er darf absetzen und am erreichten Ende weitermachen; eine zu kurze oder weit entfernte Geste löst nichts aus.
  - Wie schnell er wischt, ändert die Note nicht.
  - „Linie folgen" ist ein eigener Baustein, der weder Durchgang noch Note voraussetzt (später für das Vorbereiten, B-137).
  - Die Grenzwerte kommen aus den Balancing- und Rezeptdaten; Tests belegen jede Note.
  - Damit das Maki-Halbieren sauber geht: (1) Der Baustein nimmt eine Liste von Linien samt Maßen entgegen, nie „die eine Linie" oder fest x = 12. (2) „Alle Linien fertig" heißt nicht „Handgriff fertig"; das entscheidet die Ebene darüber, die auch die Schritte weiterschaltet. (3) Er liefert je Linie den ungerundeten mittleren Abstand; die Note bildet die Ebene darüber, beim Maki als einfaches Mittel der Schnittwerte, nicht nach Strecke gewichtet. (4) Die Pause zwischen den Halbierungen mit neuem Aufsetzen gehört in den Ablauf, nicht in den Baustein. (5) Linien dürfen senkrecht oder waagerecht liegen. (6) Der Zwischenstand bleibt eine flache Liste über alle Schritte.
  - Eine Auswahl zwischen mehreren offenen Linien braucht es nicht: Beim Maki gibt es je Schnitt nur eine Linie (E-037).

### B-020 Regeln: Gurken-Maki
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: Design 2.5 (M1 bis M6), 2.7, E-006, E-010, E-035, E-037, E-044, E-045
- Hängt ab von: B-007, B-010, B-083, B-117
- Akzeptanzkriterien:
  - Die 8 Stücke bleiben vor dem Chef liegen; auf den Maki-Platz kommen nur geschnittene, höchstens 8, was nicht passt, bleibt auf dem Teller (Design 2.7).
  - Der Spieler legt das Noriblatt, verteilt den Reis, legt die Gurke, rollt, schneidet dreimal (ganz, Hälften, Viertel, jeweils alles mit einem Schnitt) und richtet an. Es werden immer 8 Stücke.
  - Die Note fürs Schneiden ist das einfache Mittel der drei Schnittwerte.
  - Beim Rollen wird die Schräge einmal über den ganzen Rollweg gemessen: Sauber bis 15 Grad, Ordentlich bis 25 Grad.
  - „Reis verteilen" und „Rollen" werden nach Design 2.5 gemessen und benotet, je mit Tests.

### B-021 Modelle für das Gurken-Maki
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: Design 2.5, Vision (Platzhaltergrafik genügt)
- Hängt ab von: B-003, B-005
- Akzeptanzkriterien:
  - Der Spieler erkennt Bambusmatte, Noristapel, Noriblatt, Blatt mit Reis, belegtes Blatt und Makirolle; die Modellnamen passen zum Rezept `gurken-maki`.
  - Er erkennt Hälften, Viertel und 8 einzelne Maki (das heutige Modell zeigt vier). Vier Viertel hintereinander sind 56 %B hoch, das Brett 58; am Bild wird geprüft, ob das zu knapp wirkt.
  - Am Bild wird auch angesehen, ob bei M5 mit dem Brett bei (0, −7) das hinterste Viertel (rund 7 %B über der hinteren Brettkante) und der schmale Lack vorn (eher rund 4 %B) gut aussehen.
  - Ein Test belegt, dass die Schneide des Messers auf seiner Achse liegt (heute fällt ein Fehler dort nicht auf).
  - Die Bambusmatte hält mit der übrigen Szene die Grenzen für das Handy ein.

### B-122 Gleiche Stücke gemeinsam zeichnen
- Art: Aufräumen
- Bereich: grafik (`game/src/grafik/`)
- Status: offen
- Herkunft: E-034, Team (architekt)
- Hängt ab von: B-103
- Akzeptanzkriterien:
  - Mit voller Ablage, vollem Teller und vollen Servierbrettern bleibt die Szene bei höchstens 150 Zeichenaufrufen (gemessen), damit das Handy flüssig bleibt. Vor B-022 fertig. Eine Entscheidung dazu ist protokolliert (architekt).
- **Offen beim architekt:** Der Eintrag stammt aus der Zeit mit Platz für 6 Nigiri und 16 Maki. Mit der kleinen Ablage (E-044) ist er vermutlich kleiner oder unnötig; der architekt rechnet neu und sagt, ob er bleibt.

### B-022 Ansicht: Gurken-Maki
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: Design 2.5 und 5, E-006, E-010, E-035, E-037, E-042
- Hängt ab von: B-019, B-020, B-021, B-083, B-122, B-139, B-141
- Akzeptanzkriterien:
  - Hier schneidet der Spieler zum ersten Mal mit dem Finger: Er sieht die gestrichelte Linie, das Messer folgt dem Finger, der Schnitt öffnet sich dahinter.
  - Das Brett erscheint in den Maßen aus Design 2.5, das Werkstück liegt darauf und nicht darin, das Messer liegt flach (Arbeitshöhen nach Entscheidung 0011; Maße auf 1 %B).
  - Mit dem Maki sieht er den Knopf „Maki machen"; die 8 Stücke liegen auf seinem Teller, und er legt sie selbst auf den Maki-Platz rechts (der Knopf braucht ggf. einen eigenen Auftrag an ui).
  - Noten, Vibration, Klang und Hilfe-Hand sind beim Maki so vollständig wie beim Nigiri.
  - Der Spieler sieht bei M1 bis M6 Führung und Reaktion wie in Design 2.5; die Matte rollt sich mit seinem Finger.
  - Beim Schneiden rückt die Sicht näher und danach zurück; die Schnitte liegen weiter genau unter dem Finger.
  - Er kann eine Maki-Bestellung am Handy vollständig erfüllen.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich das Maki wie echtes Sushi-Machen anfühlt und kein Handgriff hakelig oder kompliziert ist.
  - Er wird zu den Punkten aus Design 6, „Am Handy zu prüfen", gefragt: Sucht er beim Reisverteilen die letzten Lücken? Verdirbt der Bogen des Daumens beim Gurkelegen die Note? Verdeckt der Finger beim Schneiden die Linie? Wenn ja, ändern sich nur Zahlen.

### B-081 „Inhalte prüfen" meldet Tippfehler bei Modellen in Rezepten
- Art: Aufräumen
- Bereich: engine (`game/tools/`)
- Status: offen
- Herkunft: Team (code-reviewer)
- Hängt ab von: B-011, B-021 (erst wenn alle Modelle da sind)
- Akzeptanzkriterien:
  - Nennt ein Rezept ein Modell, das es nicht gibt, meldet „Inhalte prüfen" einen Fehler statt eines Hinweises.

### Sprint 7 und Rest von Phase 1

### B-123 Regeln: Gemischte Bestellungen mit Maki
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-033, E-034, E-037, Design 2.7 „Bestellung" und „Zufall"
- Hängt ab von: B-015, B-022, B-141, B-143
- Akzeptanzkriterien:
  - Gäste bestellen zusammen 2 bis 6 Stücke, auch gemischt, aus 12 gleich wahrscheinlichen Bestellungen (V). Nie zweimal dieselbe hintereinander (V), nichts, was der Spieler noch nicht machen kann.
  - Eine sichtbare Bestellung ändert sich nicht mehr, auch nicht durch Schließen und Öffnen.

### B-029 Gesamtdurchlauf und Beispielstand prüfen
- Art: Feature
- Bereich: test
- Status: offen
- Herkunft: Architektur „Spielstände", Arbeitsregeln
- Hängt ab von: B-022, B-028
- Akzeptanzkriterien:
  - Ein Test spielt Nigiri- und Maki-Durchgänge mit Ablage und Gästen durch, unterbricht dabei und setzt fort.
  - Zur ausgelieferten Version liegt ein Beispielstand in `game/tests/spielstaende/`, der sich laden lässt.

### B-030 Regeln: Messwerte je Handgriff, Durchgang und Bestellung liefern
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: Design 6
- Hängt ab von: B-015, B-020
- Akzeptanzkriterien:
  - Je Handgriff, Durchgang und Bestellung liegen die Werte vor, die Design 6 nennt (auch was zu Beginn eines Durchgangs auf der Ablage liegt). Der Spieler sieht davon nichts.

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

### B-017 Tiergäste als Modelle
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-005, E-018, Design 2.7, Stilvorgabe
- Hängt ab von: B-003, B-005
- Akzeptanzkriterien:
  - An der Theke sitzen Tiere, keine Menschen; mindestens drei sind gut unterscheidbar, weil Gäste wechseln. Gleichzeitig sitzen zwei.
  - Mit zwei Gästen bleibt die Szene innerhalb der Grenzen für das Handy.
- Anmerkung: Für Sprint 4 reichen Katze und Frosch.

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
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-005, Design 2.7
- Hängt ab von: B-015, B-068
- Akzeptanzkriterien:
  - Der Spieler bekommt an der Theke mindestens drei verschiedene Tiere zu sehen, nach der Regel aus B-068. Ein Test belegt die Reihenfolge.
  - Nach einer Unterbrechung sitzt dasselbe Tier am selben Platz.

**Kleines und Aufräumen in Phase 1.** Passt neben größere Einträge oder in den Aufräum-Sprint.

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
- Akzeptanzkriterien: noch offen. Leitplanke: Ein Tipp genügt in beide Richtungen, jederzeit, auch mitten im Teller, ohne Nachfrage und ohne Ladebildschirm. Derselbe Raum, dieselben Gäste, dieselbe Ablage und dasselbe angefangene Sushi (E-034, E-044). Für die Sicht von oben müssen neben `rueckwand` vermutlich auch `noren`, `laternen` und die Tür ausgeblendet werden. Hier sind die Hocker unter den Gästen zu sehen (E-032). Zu beachten (Sprint 2): Blenden Rückwand und Tür aus, steht ein Gast am Eingang sichtbar im Freien; beim Wechsel genügt es nicht, die Streckung zurückzunehmen, der Ort bleibt verschoben (Entscheidung 0011).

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

### B-142 Die Ablage aufwerten (später)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-044 („das kann man später upgraden"), Design 2.7 und 3
- Hängt ab von: B-039
- Akzeptanzkriterien: noch offen. Leitplanke: Die Ablage bekommt mehr Plätze für fertiges Sushi. Wie viele, in welchen Schritten und womit, ist offen. Die Phase ist Vorschlag des Teams (V: Phase 2).
- **Offene Frage an den Stakeholder, vor Phase 2:** Geht das schon im ersten Restaurant, oder erst im nächsten? Nach E-039 gibt es dort nur den dritten Hocker und Deko; zur Ablage hat er dazu nichts gesagt.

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
- Akzeptanzkriterien: noch offen. Leitplanken: Hat der Spieler die Theke verlassen, macht der Chef den angefangenen Durchgang fertig, beginnt von selbst neue und legt auf dieselbe Ablage (E-034, E-044; Design 3). Mit nur zwei Plätzen kann er kaum vorarbeiten, das ist dann neu zu denken. Er braucht deutlich länger als der Spieler und ist höchstens halb so schnell und halb so gut wie von Hand. Die Qualität eines Durchgangs ist das nach Anteil gewichtete Mittel aus den Handgriffen des Spielers und des Chefs. Geld und Erfahrung folgen für jedes Stück derselben Regel, egal wer es gemacht hat (B-039, B-040); einen eigenen Abzug für Automatik gibt es nicht. Sushi ganz vom Chef trägt keine Blüte (bisherige Festlegung des game-designer). Er gibt nichts aus und macht nie ein Minus. Er ist bevorzugt der eigene Avatar (vom Stakeholder als „vielleicht" genannt). Die Phase ist ein Vorschlag des Teams.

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

### B-037 Vorbereiten: Zutaten aus dem Lager klein schneiden (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-006, E-014, E-042, Design 1 und 3
- Hängt ab von: B-036
- Akzeptanzkriterien: noch offen. Kommt erst, wenn Nigiri, Bedienen und Maki stehen (E-042). Leitplanke: realistisch, aber cozy, nicht hakelig oder kompliziert; meditativ wie das Sushi-Machen (E-010). Lachs und Reis haben eigene Einträge (B-137, B-136).

### B-137 Lachs in Scheiben schneiden als Vorbereitung (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-042, E-043, Design 3 (N1)
- Hängt ab von: B-037, B-007
- Akzeptanzkriterien: noch offen. Leitplanken: Das Schneiden gehört nicht zu jedem Nigiri, sondern geschieht vorab auf Vorrat. Maße und Geste stehen in Design 3 unter N1. Offen: wie viele Scheiben ein Block ergibt, wo sie liegen, ob die Note beim Nigiri zählt.

### B-136 Reis zubereiten in vier Schritten (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-042 („Später machen wir auch Reiszubereitung : waschen, im Reiskocher kochen, würzen, abkühlen lassen."), Design 3
- Hängt ab von: B-037
- Akzeptanzkriterien: noch offen. Leitplanken: die vier Schritte in dieser Reihenfolge: waschen, im Reiskocher kochen, würzen, abkühlen lassen. Keine Uhr gegen den Spieler, nichts brennt an oder verdirbt. Die Handgriffe sind noch nicht ausgearbeitet.

### B-076 Modelle für den zerlegten Lachsblock (mit B-137)
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: Design 3 (N1), E-042, Team (product-owner: stand weder in B-005 noch in B-011)
- Hängt ab von: B-037
- Akzeptanzkriterien:
  - Es gibt Restblock und Scheibe als eigene Modelle, je drei Fassungen für die Noten: Die Kante ist gerade, leicht schräg oder deutlich schräg, und der Spieler erkennt den Unterschied.
  - Aneinandergelegt sehen Rest und Scheibe wie der ganze Lachsblock aus, mit dem Schnitt bei x = 12.
- Hinweis (architekt): nicht tiefer bauen; Rest und Scheibe je im vollen Raster 60 × 11 × 30, der fehlende Teil bleibt leer.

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
- Ergebnis: Tür bestätigt (E-038: „Die Tür ist okay, ich denke"). Die Theke gefällt ihm (E-041).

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
- Ergebnis: Der App-Wechsel ist nicht am Handy belegt. Er findet das Hoppeln gut und flüssig (E-041).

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
- Ergebnis: Gäste werden fest um 12 angehoben. Beim Hoppeln ist kein Spiegelbild zu sehen, es kommt erst beim Hüpfer auf den Hocker. Das stört ihn nach Lesart des Leads nicht (E-041).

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
  - Gefragt wurde er (Sprintbericht 001, E-027, E-028). „Erscheint" und „sitzt richtig" hat er bejaht; dass es ihm gefällt, mit E-041 (Stand 0.2.0). Das App-Symbol ist bestätigt (E-025), Wunsch dazu in B-097.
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
- Ergebnis: direkt auf dem Lack, Brett nur zum Schneiden (M5, später Vorbereiten).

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
  - Lachsblock (Maße nach Design, N1), Messer und das Brett nach B-004 liegen als Modelle im Maßstab der Architektur vor. Lachsblock und Messer stehen nicht fest in der Szene.
  - Die Szene bleibt innerhalb der Grenzen für das Handy; Zeichenaufrufe und Dreiecke werden gemeldet.
- Ergebnis: Nach E-023 spiegeln sich auch die Gäste im Lack (tiefer Spiegel, dazu Lichtbahnen). Die Theke gefällt ihm (E-041).

### B-051 Bildrate neben der Version anzeigen (abgelehnt, nicht gebaut)
- Art: Vorschlag
- Bereich: ui
- Status: erledigt (abgelehnt mit E-020, keine Version)
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy)
- Hängt ab von: nichts
- Ergebnis: Der Stakeholder will keine Messung der Bildrate. Ob es flüssig läuft, beurteilt er beim Anspielen.
