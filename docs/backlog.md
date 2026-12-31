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

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-074**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`), je Eintrag einen davon.
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.4" verweist auf `docs/game-design.md`, Abschnitt 2.4.

## In Arbeit

**Sprint 1** (B-060 bis B-065, B-004, B-003, B-005, B-001, B-002).
Ziel: Du öffnest die neue Sushi-Theke mit zwei Hockern auf deinem Android-Handy und sagst uns, ob dir das Bild dort gefällt.
In diesem Stand bewegt sich noch nichts. Ob es flüssig läuft, beurteilt der Stakeholder beim Anspielen ab Sprint 2 (E-020). Am Arbeitsplatz belegt der Bild-Befehl, dass die Szene sparsam genug ist.

Reihenfolge und was gleichzeitig geht:

1. Gleichzeitig: B-060 (architekt), B-062 (gameplay-entwickler), B-004 (game-designer), B-064 (technical-artist).
2. Nach B-060 gleichzeitig: B-061 (game-designer, nach B-004) und B-063 (technical-artist, nach B-064). B-060 und B-061 werden zusammen übernommen.
3. B-003 (engine-entwickler).
4. Nacheinander beim technical-artist: B-065, dann B-005.
5. B-001 (engine-entwickler), zuletzt B-002 (build-release).

### B-060 Schema für die neue Theke und die entschärften Handgriffe
- Art: Aufräumen
- Bereich: architektur
- Status: in Arbeit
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
- Status: in Arbeit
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
- Status: in Arbeit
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
- Status: in Arbeit
- Herkunft: Entscheidung 0007
- Hängt ab von: B-060
- Akzeptanzkriterien:
  - `game/assets/palette.json` nennt für jede Farbe, die heute gewölbt glänzt, das Feld `woelbung` mit dem heutigen Wert. Für den Spieler ändert sich nichts.

### B-064 Ein gemeinsames Material für alle Voxel
- Art: Aufräumen
- Bereich: grafik
- Status: in Arbeit
- Herkunft: Entscheidung 0007
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - `erzeugeVoxelmaterial()` in `game/src/grafik/` liefert das eine Material, das Farbe, Rauheit, Metall, Leuchten und Wölbung aus den Eckpunkten liest (Architektur „Ein Netz je Modell").
  - Das bisherige Material bleibt bis B-003 bestehen, damit das Spiel lauffähig bleibt.

### B-004 Schneidebrett oder Lack: Arbeitsfläche festlegen
- Art: Aufräumen
- Bereich: design
- Status: in Arbeit
- Herkunft: Team (Stilvorschlag), Design 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Das Design-Dokument sagt eindeutig, ob der Spieler auf einem dauerhaften Brett arbeitet oder direkt auf dem Lack, mit einem hellen Brett nur bei den Schneide-Handgriffen (Vorschlag des technical-artist, damit die Spiegelung sichtbar bleibt).

### B-003 Die Theke braucht weniger Rechenleistung
- Art: Feature
- Bereich: engine
- Status: in Arbeit
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy), Entscheidung 0007
- Hängt ab von: B-060, B-063, B-064
- Zuschnitt: `game/src/ansicht/szene.ts` muss im selben Zug mitziehen, gehört aber dem gameplay-entwickler. Der Lead erlaubt dem engine-entwickler diese eine Stelle für diesen Eintrag ausdrücklich. `game/tools/werkstatt/werkstatt.ts` zieht ebenfalls mit.
- Akzeptanzkriterien:
  - Je Modell entsteht ein Netz, alle Modelle teilen sich ein Material, benachbarte Flächen gleicher Farbe und Richtung sind verschmolzen.
  - Die Szene `stil-referenz` sieht für den Spieler unverändert aus (Vergleichsbild).
  - Sie braucht laut Bild-Befehl höchstens 60 Zeichenaufrufe und 45.000 Dreiecke; vorher und nachher werden gemeldet.

### B-065 Altes Material je Farbe entfernen
- Art: Aufräumen
- Bereich: grafik
- Status: in Arbeit
- Herkunft: Entscheidung 0007, Arbeitsregeln
- Hängt ab von: B-003
- Akzeptanzkriterien:
  - `erzeugeMaterialien` gibt es in `game/src/grafik/` nicht mehr, Spiel und Bild-Befehl laufen unverändert.

### B-005 Arbeits-Theke mit zwei Hockern, Lachsblock und Messer
- Art: Feature
- Bereich: grafik
- Status: in Arbeit
- Herkunft: E-001, E-005, E-018, Design 2.4, 2.7 und 5, Stilvorgabe, Entscheidung 0008
- Hängt ab von: B-003, B-004, B-060
- Akzeptanzkriterien:
  - Der Spieler sieht in der neuen Szene `theke` eine Theke mit freier Arbeitsfläche, spiegelndem Lack und zwei als solche erkennbaren Hockern links und rechts dahinter, im Stil der Referenzszene (Abendstimmung).
  - Vorläufig sitzen dort Katze und Frosch aus der Referenzszene. Die Szene nennt unter `plaetze` je Hocker Ort und Drehung des Gasts.
  - Die Rückwand ist ein eigenes, ausblendbares Modell.
  - Lachsblock (Maße nach Design 2.4, N1), Messer und das Brett nach B-004 liegen als Modelle im Maßstab der Architektur vor. Lachsblock und Messer stehen nicht fest in der Szene.
  - Die Szene bleibt innerhalb der Grenzen für das Handy; Zeichenaufrufe und Dreiecke werden gemeldet.

### B-001 Startbild ist die Sushi-Theke im Hochformat
- Art: Feature
- Bereich: engine
- Status: in Arbeit
- Herkunft: E-001, E-002, E-018, Design 5
- Hängt ab von: B-005
- Akzeptanzkriterien:
  - Beim Öffnen sieht der Spieler die Theke mit zwei Hockern (Szene `theke`) statt der Beispielszene, ohne Titelbild und ohne Text vorab.
  - Das Bild füllt den Bildschirm im Hochformat. Wischen scrollt, zoomt oder lädt die Seite nicht neu.
  - Vom Home-Bildschirm gestartet dreht sich das Bild nicht mit, wenn der Spieler das Handy dreht. Ob das im normalen Browser ebenfalls geht, wird ehrlich gemeldet.

### B-002 Die Theke aufs Handy bringen
- Art: Feature
- Bereich: build
- Status: in Arbeit
- Herkunft: E-001, E-005, E-020, Entscheidung 0005
- Hängt ab von: B-001
- Schon erledigt (Stand 2026-12-31): Version 0.0.0 liegt auf dem Zweig `gh-pages`. Sie zeigt noch die Beispielszene. GitHub Pages ist aktiv, GitHub hat den Zweig von selbst veröffentlicht; unter `https://deryogi.github.io/Cozy-Sushi/` werden Startseite und Manifest ausgeliefert. Der Stakeholder muss nichts einschalten. Ob das Bild auf seinem Handy erscheint, hat noch niemand gesehen. Der Git-Tag ließ sich nicht übertragen, maßgeblich ist die Kennung im CHANGELOG.
- Akzeptanzkriterien:
  - Der Spieler öffnet die feste Web-Adresse auf seinem Android-Handy und sieht die Theke; unten rechts steht die Version.
  - Er hat die kurze Anleitung bekommen (Adresse am Handy öffnen, zum Home-Bildschirm hinzufügen und immer von dort starten), siehe README.
  - Er wird gefragt, ob das Bild erscheint, richtig im Hochformat sitzt und ihm gefällt.
  - Jede weitere Version, spätestens am Ende jedes Sprints, erscheint nach Entscheidung 0005 unter derselben Adresse.

*Ende Sprint 1.*

## Als Nächstes

Alles für Phase 1.

**Sprint 2** (B-006 bis B-009). Ziel: Du schneidest auf deinem Handy mit dem Finger den Lachs und sagst uns, ob es sich ruhig, genau und flüssig anfühlt.

### B-006 Das Spiel spürt den Finger
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: E-002 (selbst Hand anlegen), Design 2.2
- Hängt ab von: B-001
- Akzeptanzkriterien:
  - Aufsetzen, Ziehen und Absetzen des Fingers kommen sofort und an der richtigen Stelle der Arbeitsfläche an (`LeseFinger` laut Architektur).
  - Legt der Spieler weitere Finger auf, ändert sich nichts.
  - Nimmt er einen Anruf an oder wechselt die App, gilt die Geste als abgebrochen.

### B-007 Regeln: Lachs schneiden (Linie folgen)
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.2, 2.3, 2.4 (N1)
- Hängt ab von: B-062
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
- Hängt ab von: B-005, B-007
- Akzeptanzkriterien:
  - Gegenstände und Linie erscheinen auf dem Bildschirm genau dort, wo die Regeln sie erwarten (Koordinaten nach Design 2.1, trotz schräger Kamera). Ein Test belegt das für mehrere Punkte am Rand und in der Mitte.
  - Als Ausgangswert dient die Kamera für 1 Welteinheit = 1 %B: Ort (0, 348, 212), Ziel (0, 0, -60), Bildwinkel 30.
  - Die gestrichelte Linie ist zu sehen, das Messer folgt dem Finger, der Schnitt öffnet sich dahinter, die Scheibe kippt je nach Note.
  - Bei „Sauber" vibriert das Handy kurz und ein Glanzstreifen läuft über das Werkstück (Design 2.2).
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Ansicht den richtigen Stand.

### B-009 Lachs schneiden ist auf dem Handy spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), E-001, E-005, E-006, E-010, E-020
- Hängt ab von: B-002, B-006, B-008
- Akzeptanzkriterien:
  - Der Spieler öffnet das Spiel, der Lachsblock liegt ohne weiteres Antippen bereit, und er schneidet ihn mit dem Daumen.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich das Schneiden weder hakelig noch kompliziert anfühlt.
  - Er urteilt außerdem, ob es ruhig und genau ist: Der Schnitt sitzt dort, wo der Finger fährt, und reagiert sofort. Was nicht trägt, wird nachgebessert, bevor der nächste Handgriff als gut gilt (E-010).
  - Er sagt nach seinem Eindruck, ob es für ihn flüssig läuft, ja oder nein.
  - Er wird gefragt, ob der Finger die Linie so verdeckt, dass „Sauber" Glückssache ist (Design 6, „Am Handy zu prüfen"). Wenn ja, ändert sich nur der Grenzwert.
  - Er wird gefragt, ob Kanten beim Bewegen flimmern (Entscheidung 0007).
  - Solange der nächste Handgriff fehlt, kann er nach erneutem Öffnen wieder schneiden.
  - Er meldet für sein Android-Handy: vibriert es bei „Sauber", bleibt das Bild beim Drehen hochkant.

*Ende Sprint 2.*

### B-066 Beispielszene und Beispielmodelle entfernen
- Art: Aufräumen
- Bereich: grafik
- Status: offen
- Herkunft: Architektur „Modell"
- Hängt ab von: B-001
- Akzeptanzkriterien:
  - Die Szene `beispiel` und die Modelle `beispiel-*` sind entfernt, alle Prüfungen laufen durch.

### B-067 Test: Erzeuger und Modelldateien stimmen überein
- Art: Aufräumen
- Bereich: test
- Status: offen
- Herkunft: Entscheidung 0010
- Hängt ab von: B-005
- Akzeptanzkriterien:
  - Ein Test schlägt fehl, wenn eine Modelldatei von dem abweicht, was der Erzeuger liefert.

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
  - Nach dem letzten Handgriff erscheinen nacheinander 1 bis 3 Blüten mit dem Namen der Stufe, ohne Zahl und ohne leere Plätze.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Anzeige das Richtige.

### B-015 Regeln: Gäste, Bestellungen und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-001, E-002 (kein Druck), E-009, E-018, Design 2.7
- Hängt ab von: B-013, B-061, B-062
- Akzeptanzkriterien:
  - Gäste kommen an zwei Hockern, bestellen, werden bedient und gehen nach dem Ablauf in Design 2.7; sie warten unbegrenzt.
  - Beim allerersten Start sitzt links ein Gast mit Lachs-Nigiri. Danach wechseln sich Nigiri und Maki nach Design 2.7 ab, ohne Zufall.
  - Der Spieler sucht die Bestellung selbst aus und serviert mit einem Wisch nach oben.
  - Der Tellerzähler steigt mit jedem servierten Teller. Tests belegen Ablauf und Sortenwahl.
  - Ein Zeitschritt von 10 Sekunden ergibt dieselben Ereignisse in derselben Reihenfolge wie 100 Schritte von 0,1 Sekunden (Test).
  - Die Zahl der Hocker kommt aus den Daten und steht nirgends fest im Code.

### B-016 Bestellkarten und Tellerzähler
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.7 und 5
- Hängt ab von: B-014, B-015
- Akzeptanzkriterien:
  - Zwischen zwei Tellern sieht der Spieler die offenen Bestellkarten an zwei festen Stellen (x = −20 und 20) und kann mit dem Daumen eine antippen; während der Arbeit sind sie ausgeblendet.
  - Eine einzelne Karte bleibt an ihrer Stelle.
  - Rechts oben steht der Tellerzähler. Es gibt keine Uhr, keine Warteanzeige, kein Geld.
  - Schrift, Farben und Größen folgen der Stilvorgabe.
  - Auch nur aus dem Spielstand, ohne Ereignisse, zeigt die Anzeige das Richtige.

### B-017 Tiergäste als Modelle
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-005, E-018, Design 2.7, Stilvorgabe
- Hängt ab von: B-003, B-005
- Akzeptanzkriterien:
  - An der Theke sitzen Tiere, keine Menschen; mindestens drei sind gut unterscheidbar, weil Gäste wechseln. Gleichzeitig sitzen zwei.
  - Die vorläufig fest in der Szene `theke` sitzenden Tiere sind entfernt, die Gäste kommen ab B-018 aus dem Spielstand.
  - Mit zwei Gästen bleibt die Szene innerhalb der Grenzen für das Handy.

### B-068 Drittes Tier in die Gästeliste
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-005, Design 2.7
- Hängt ab von: B-017
- Akzeptanzkriterien:
  - Der Spieler bekommt an der Theke mindestens drei verschiedene Tiere zu sehen (`gaeste.arten`).

### B-018 Ansicht: Gäste und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-005, E-009, E-018, Design 2.7
- Hängt ab von: B-012, B-015, B-017, B-024
- Akzeptanzkriterien:
  - Bis zu zwei Gäste sitzen auf den zwei Hockern, und der Spieler reicht ihnen den Teller über die Theke. Es gibt kein Laufband.
  - Die Hilfe-Hand macht auch das Servieren vor.
  - Der Spieler sieht, wie sich ein Gast setzt, eine Sprechblase mit der Sorte zeigt, den Teller bekommt, sich je nach Blütenzahl freut, isst, winkt und geht.
  - Beim gewählten Gast leuchtet die Sprechblase. Die Ansicht sagt über `platzBei(ort)`, welcher Gast angetippt wurde.
  - Der Teller gleitet zum Gast; bei drei Blüten leuchtet er kurz.
  - Auch nur aus dem Spielstand, ohne Ereignisse, sitzen die richtigen Gäste an ihrem Platz.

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

### B-022 Ansicht: Gurken-Maki
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.5 und 5, E-006, E-010
- Hängt ab von: B-019, B-020, B-021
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

### B-027 Regeln: Unterbrechen mitten im Teller
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Vision (jederzeit unterbrechbar), Design 2.8, Architektur „Spielstände"
- Hängt ab von: B-015, B-020
- Akzeptanzkriterien:
  - Aus einem gespeicherten Stand geht es mitten im Handgriff mit allen Zwischenständen, Gästen und dem Tellerzähler weiter.
  - Ein beim Abbruch gezogener Gegenstand liegt wieder an seinem Ausgangsort.
  - Ein unlesbarer Stand wird erkannt und führt nicht zum Absturz.

### B-028 Spielstand auf dem Handy speichern und laden
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision, Design 2.8, Architektur „Spielstände"
- Hängt ab von: B-019, B-027
- Akzeptanzkriterien:
  - Der Spieler schließt das Spiel mitten im Teller, öffnet es wieder und macht genau dort weiter; die Hilfe-Hand erscheint sofort.
  - Während seiner Abwesenheit ist niemand gekommen oder gegangen.
  - Ein unlesbarer Stand wird nicht gelöscht, sondern beiseitegelegt, und das Spiel beginnt neu.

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

### B-033 Zahlentabellen im Design-Dokument durch Verweise ersetzen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: Team (game-designer)
- Hängt ab von: B-061
- Akzeptanzkriterien:
  - Wo Zahlen bereits in `balancing.json` oder `game/content/rezepte/` stehen, verweist das Design-Dokument darauf. Die Zielwerte in Abschnitt 6 bleiben.

## Später

Je Teil ein Eintrag. Kriterien werden ausgearbeitet, wenn die Phase ansteht. Alle beginnen mit der Beschreibung im Design-Dokument.

### B-034 Restaurant-Sicht schräg von oben mit nahtlosem Wechsel (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-002, E-012, E-015, Design 1, Entscheidung 0008
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen. Leitplanke: Ein Tipp genügt in beide Richtungen, jederzeit, auch mitten im Teller, ohne Nachfrage und ohne Ladebildschirm. Derselbe Raum, dieselben Gäste, derselbe Teller.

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

### B-059 Der Chef macht langsam weiter (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-012, E-015, E-021, E-022, Design 3 „Automatik", Entscheidung 0009
- Hängt ab von: B-034, B-039, B-040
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
- Herkunft: E-001, Stilvorgabe
- Hängt ab von: B-042
- Akzeptanzkriterien: noch offen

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
- Herkunft: E-019, Design 7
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

Ideen, die nicht vom Stakeholder kommen. Sie werden erst eingeplant, wenn er zustimmt.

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

### B-050 Schattierung in den Würfelecken
- Art: Vorschlag
- Bereich: engine
- Status: offen
- Herkunft: Team (technical-artist), passt zum Wunsch nach guten Shadern (E-001)
- Hängt ab von: B-003
- Akzeptanzkriterien:
  - Ecken und Fugen wirken für den Spieler plastischer, ohne die Grenzen für das Handy zu überschreiten.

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

### B-051 Bildrate neben der Version anzeigen (abgelehnt, nicht gebaut)
- Art: Vorschlag
- Bereich: ui
- Status: erledigt (abgelehnt mit E-020, keine Version)
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy)
- Hängt ab von: nichts
- Ergebnis: Der Stakeholder will keine Messung der Bildrate. Ob es flüssig läuft, beurteilt er beim Anspielen.
