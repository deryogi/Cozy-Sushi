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

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-060**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`), je Eintrag einen davon.
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.4" verweist auf `docs/game-design.md`, Abschnitt 2.4.

## In Arbeit

*(leer)*

## Als Nächstes

Alles für Phase 1. B-001 bis B-009 sind der Vorschlag für Sprint 1.

**Sprintziel 1:** Du öffnest die Sushi-Theke auf deinem Android-Handy, schneidest mit dem Finger den Lachs, und wir wissen, ob es dort flüssig läuft.

### B-001 Startbild ist die Sushi-Theke im Hochformat
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: E-001, E-002, Design 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Beim Öffnen sieht der Spieler die Theke (zunächst die Szene `stil-referenz`) statt der Beispielszene, ohne Titelbild und ohne Text vorab.
  - Das Bild füllt den Bildschirm im Hochformat. Wischen scrollt, zoomt oder lädt die Seite nicht neu.
  - Vom Home-Bildschirm gestartet dreht sich das Bild nicht mit, wenn der Spieler das Handy dreht. Ob das im normalen Browser ebenfalls geht, wird ehrlich gemeldet.

### B-002 Die Theke aufs Handy bringen
- Art: Feature
- Bereich: build
- Status: offen
- Herkunft: E-001, E-005, Entscheidung 0005
- Hängt ab von: B-001
- Schon erledigt (Kickoff, 2026-12-31): Version 0.0.0 liegt auf dem Zweig `gh-pages`. Sie zeigt noch die Beispielszene, nicht die Theke. Die Anleitung für die einmaligen Schritte steht in der README. Der Git-Tag ließ sich nicht übertragen, maßgeblich ist die Kennung im CHANGELOG.
- Noch offen beim Stakeholder: GitHub Pages einmalig selbst einschalten (das Team hat auf diese Einstellung keinen Zugriff). Die Seite hat das Team noch nicht gesehen.
- Akzeptanzkriterien:
  - Der Spieler öffnet die feste Web-Adresse auf seinem Android-Handy und sieht die Theke; unten rechts steht die Version.
  - Er hat die kurze Anleitung bekommen (GitHub Pages einschalten, zum Home-Bildschirm hinzufügen), siehe Entscheidung 0005.
  - Er wird gebeten zu melden, ob das Bild erscheint und ob Bewegungen flüssig wirken, soweit schon welche zu sehen sind.
  - Jede weitere Version, spätestens am Ende jedes Sprints, erscheint nach Entscheidung 0005 unter derselben Adresse.

### B-003 Die Theke braucht weniger Rechenleistung
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy, Architektur „Grenzen für das Handy")
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Netze gleicher Farbe sind zusammengefasst, Unterseiten weggelassen und ebene Flächen verschmolzen.
  - Die Szene `stil-referenz` sieht für den Spieler unverändert aus (Vergleichsbild).
  - Zeichenaufrufe und Dreiecke laut Bild-Befehl liegen so weit unter den Grenzen, dass ein dritter Gast und eine Bambusmatte Platz haben; vorher und nachher werden gemeldet.

### B-004 Schneidebrett oder Lack: Arbeitsfläche festlegen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: Team (Stilvorschlag), Design 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Das Design-Dokument sagt eindeutig, ob der Spieler auf einem dauerhaften Brett arbeitet oder direkt auf dem Lack, mit einem hellen Brett nur bei den Schneide-Handgriffen (Vorschlag des technical-artist, damit die Spiegelung sichtbar bleibt).

### B-005 Arbeits-Theke mit Lachsblock und Messer
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-001, E-005, Design 2.4 und 5, Stilvorgabe
- Hängt ab von: B-003, B-004
- Akzeptanzkriterien:
  - Der Spieler sieht eine Theke mit freier Arbeitsfläche, spiegelndem Lack und drei leeren Plätzen dahinter, im Stil der Referenzszene (Abendstimmung).
  - Lachsblock (Maße nach Design 2.4, N1), Messer und das Brett nach B-004 liegen als Modelle im Maßstab der Architektur vor.
  - Die Szene bleibt innerhalb der Grenzen für das Handy.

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
- Hängt ab von: nichts (Typen in `spiel.ts` sind vereinbart)
- Akzeptanzkriterien:
  - Fährt der Spieler die Linie ab, entsteht der Schnitt und er bekommt eine der drei Noten nach Design 2.3 und 2.4.
  - Er darf absetzen und am erreichten Ende weitermachen; eine zu kurze oder weit entfernte Geste löst nichts aus.
  - Wie schnell er wischt, ändert die Note nicht.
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

### B-009 Lachs schneiden ist auf dem Handy spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), E-001, E-005, E-006, E-010
- Hängt ab von: B-002, B-006, B-008
- Akzeptanzkriterien:
  - Der Spieler öffnet das Spiel, der Lachsblock liegt ohne weiteres Antippen bereit, und er schneidet ihn mit dem Daumen.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich das Schneiden weder hakelig noch kompliziert anfühlt.
  - Er urteilt außerdem, ob es ruhig und genau ist: Der Schnitt sitzt dort, wo der Finger fährt, und reagiert sofort. Was nicht trägt, wird nachgebessert, bevor der nächste Handgriff als gut gilt (E-010).
  - Solange der nächste Handgriff fehlt, kann er nach erneutem Öffnen wieder schneiden.
  - Der Stakeholder meldet für sein Android-Handy: läuft es flüssig, vibriert es bei „Sauber", bleibt das Bild beim Drehen hochkant.

*Ende Sprint 1.*

### B-010 Regeln: Lachs-Nigiri vollständig
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.2, 2.3, 2.4 (N2 bis N5)
- Hängt ab von: B-007
- Akzeptanzkriterien:
  - Nach dem Schnitt formt der Spieler den Reis durch Kreisen, legt den Fisch auf, drückt durch Tippen an und richtet auf dem Teller an, in fester Reihenfolge mit kurzem Übergang.
  - Ablegen, Tippen und Kreisen werden nach Design 2.3 und 2.4 gemessen und benotet, je mit Tests.
  - Die Gesten Ablegen, Tippen und Linie folgen sind für andere Rezepte wiederverwendbar.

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
  - Jeder fertige Teller bekommt Qualität und Stufe nach Design 2.6.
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

### B-015 Regeln: Gäste, Bestellungen und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-001, E-002 (kein Druck), E-009, Design 2.7
- Hängt ab von: B-013
- Akzeptanzkriterien:
  - Gäste kommen, bestellen, werden bedient und gehen nach dem Ablauf in Design 2.7; sie warten unbegrenzt.
  - Der Spieler sucht die Bestellung selbst aus und serviert mit einem Wisch nach oben.
  - Der Tellerzähler steigt mit jedem servierten Teller. Tests belegen Ablauf und Sortenwahl.

### B-016 Bestellkarten und Tellerzähler
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: Design 2.7 und 5
- Hängt ab von: B-014, B-015
- Akzeptanzkriterien:
  - Zwischen zwei Tellern sieht der Spieler die offenen Bestellkarten und kann mit dem Daumen eine antippen; während der Arbeit sind sie ausgeblendet.
  - Rechts oben steht der Tellerzähler. Es gibt keine Uhr, keine Warteanzeige, kein Geld.
  - Schrift, Farben und Größen folgen der Stilvorgabe.

### B-017 Tiergäste als Modelle
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-005, Design 2.7, Stilvorgabe
- Hängt ab von: B-003
- Akzeptanzkriterien:
  - An der Theke sitzen Tiere, keine Menschen; mindestens drei sind gut unterscheidbar.
  - Mit drei Gästen bleibt die Szene innerhalb der Grenzen für das Handy.

### B-018 Ansicht: Gäste und Servieren
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: E-005, E-009, Design 2.7
- Hängt ab von: B-012, B-015, B-017, B-024
- Akzeptanzkriterien:
  - Die Gäste sitzen an der Theke, und der Spieler reicht ihnen den Teller über die Theke. Es gibt kein Laufband.
  - Die Hilfe-Hand macht auch das Servieren vor.
  - Der Spieler sieht, wie sich ein Gast setzt, eine Sprechblase mit der Sorte zeigt, den Teller bekommt, sich je nach Blütenzahl freut, isst, winkt und geht.
  - Antippen eines Gasts wirkt wie Antippen seiner Karte; beim gewählten Gast leuchtet die Sprechblase.
  - Der Teller gleitet zum Gast; bei drei Blüten leuchtet er kurz.

### B-019 Nigiri-Runde mit Gästen und Anzeigen spielbar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: Vision (erste spielbare Version), Design 1, E-006, E-009, E-010
- Hängt ab von: B-009, B-016, B-018, B-026
- Akzeptanzkriterien:
  - Der Spieler wählt eine Bestellung, macht den Teller, sieht die Blüten, serviert und wählt die nächste, ohne Ende.
  - Nach dem Anspielen urteilt der Stakeholder, dass sich kein Handgriff des Nigiri hakelig oder kompliziert anfühlt.
  - Nach dem Anspielen urteilt der Stakeholder, ob das Sushi-Machen und das Reichen über die Theke ruhig und cozy sind.
  - Der vorläufige Sofortstart aus B-009 ist entfallen.

### B-020 Regeln: Gurken-Maki
- Art: Feature
- Bereich: gameplay
- Status: offen
- Herkunft: Design 2.5 (M1 bis M6), E-006
- Hängt ab von: B-010
- Akzeptanzkriterien:
  - Der Spieler legt das Noriblatt, verteilt den Reis, legt die Gurke, rollt, schneidet dreimal und richtet an.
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
  - Die Messwerte bleiben nach Schließen und Öffnen erhalten, getrennt vom Spielstand, ohne dass das Spiel stockt.

### B-032 Auswertung gegen die Zielwerte
- Art: Feature
- Bereich: test
- Status: offen
- Herkunft: Design 6 (spielspass-analyst)
- Hängt ab von: B-031
- Akzeptanzkriterien:
  - Aus aufgezeichneten Messwerten entsteht ein Vergleich mit den Zielwerten aus Design 6, mit Hinweisen, worauf beim Anspielen zu achten ist.

### B-033 Zahlentabellen im Design-Dokument durch Verweise ersetzen
- Art: Aufräumen
- Bereich: design
- Status: offen
- Herkunft: Team (game-designer)
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Wo Zahlen bereits in `balancing.json` oder `game/content/rezepte/` stehen, verweist das Design-Dokument darauf. Die Zielwerte in Abschnitt 6 bleiben.

## Später

Je Teil ein Eintrag. Kriterien werden ausgearbeitet, wenn die Phase ansteht. Alle beginnen mit der Beschreibung im Design-Dokument.

### B-034 Restaurant-Sicht schräg von oben (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-002, E-012, Vision
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen. Leitplanke: Der Spieler kann jederzeit aus der Nahansicht heraus, ohne etwas zu verlieren.

### B-057 Einkaufszettel schreiben (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-011
- Hängt ab von: B-034
- Akzeptanzkriterien: noch offen. Leitplanke: eigener, ruhiger Schritt vor dem Einkauf, als Auflockerung neben dem Sushi-Machen.

### B-035 Zutaten einkaufen (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-011, Vision
- Hängt ab von: B-057
- Akzeptanzkriterien: noch offen. Leitplanke: Auflockerung, nicht Hauptsache.

### B-036 Lager: Kühlhaus und Vorräte (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-007, E-008, Vision
- Hängt ab von: B-035
- Akzeptanzkriterien: noch offen. Leitplanken: Gekühltes kommt ins Kühlhaus, der Rest in die Vorräte. Am Anfang ist der Platz klein und wächst später (B-056); wenig Platz kostet nichts und lässt nichts verfallen.

### B-048 Minispiel: Lieferung ins Lager räumen (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-007, E-011
- Hängt ab von: B-036
- Akzeptanzkriterien: noch offen. Leitplanke: Einkäufe werden ins Kühlhaus oder in die Vorräte geräumt, je nachdem, was gekühlt werden muss. Auflockerung, nicht Hauptsache.

### B-037 Vorbereiten: Reis kochen, Fisch zerteilen, Zutaten klein schneiden (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-006, E-014, Design 1
- Hängt ab von: B-036
- Akzeptanzkriterien: noch offen. Leitplanke: realistisch, aber cozy, nicht hakelig oder kompliziert; meditativ wie das Sushi-Machen (E-010).

### B-039 Geld für Teller (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, Vision
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen

### B-040 Erfahrungsleiste (Phase 2)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-003
- Hängt ab von: B-032
- Akzeptanzkriterien: noch offen

### B-041 Ausrüstung verbessert die Qualität (Phase 2 und 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-003
- Hängt ab von: B-039
- Akzeptanzkriterien: noch offen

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

### B-044 Lichtstimmung nach der Uhrzeit des Handys (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-005 (tagsüber hell, abends Abendatmosphäre)
- Hängt ab von: nichts
- Akzeptanzkriterien: noch offen. Zuerst legt das Design die Umschaltzeiten fest; danach folgen eigene Einträge für Schema, Grafik und Engine.

### B-045 Endgültiger Stil für Modelle und Oberfläche (Phase 3)
- Art: Feature
- Bereich: grafik
- Status: offen
- Herkunft: E-001, Stilvorgabe
- Hängt ab von: B-042
- Akzeptanzkriterien: noch offen

### B-056 Mehr Platz: Kühlhaus ausbauen (Phase 3)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-008
- Hängt ab von: B-036, B-039
- Akzeptanzkriterien: noch offen. Leitplanke: Der Ausbau ist ein Zuwachs, auf den man sich freut; ohne ihn geht nichts verloren.

### B-046 Umzug in größere Restaurants (Phase 4)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001
- Hängt ab von: B-043
- Akzeptanzkriterien: noch offen

### B-038 Laufband: mehr Gäste im Restaurant (Phase 4)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-001, E-009, E-014
- Hängt ab von: B-046
- Akzeptanzkriterien: noch offen. Leitplanke: später Ausbau, mit dem mehr Gäste Platz finden; bis dahin wird über die Theke serviert.

### B-058 Restaurant-Management wie bei Pizza Syndicate (Phase 4)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-013
- Hängt ab von: B-043
- Akzeptanzkriterien: noch offen. Der Zuschnitt folgt mit dem Vorschlag des game-designer und der Antwort des Stakeholders. Leitplanke: ohne Druck und ohne Scheitern.

### B-047 Minispiel: Einkauf im Großhandel (Phase 4)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003, E-011
- Hängt ab von: B-035
- Akzeptanzkriterien: noch offen

### B-049 Personal automatisiert Arbeiten (Phase 4)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-003
- Hängt ab von: B-037
- Akzeptanzkriterien: noch offen

### B-059 Sushi-Chef macht sehr langsam von allein weiter (Phase offen)
- Art: Feature
- Bereich: design
- Status: offen
- Herkunft: E-012 (Idee des Stakeholders, als „vielleicht" genannt)
- Hängt ab von: B-034
- Akzeptanzkriterien: noch offen. Wird erst eingeplant, wenn der Vorschlag des game-designer vorliegt, wie das zu „Kein Spiel, das sich von allein spielt" passt.

## Vorschläge des Teams

Ideen, die nicht vom Stakeholder kommen. Sie werden erst eingeplant, wenn er zustimmt.

### B-050 Schattierung in den Würfelecken
- Art: Vorschlag
- Bereich: engine
- Status: offen
- Herkunft: Team (technical-artist), passt zum Wunsch nach guten Shadern (E-001)
- Hängt ab von: B-003
- Akzeptanzkriterien:
  - Ecken und Fugen wirken für den Spieler plastischer, ohne die Grenzen für das Handy zu überschreiten.

### B-051 Bildrate neben der Version anzeigen (Prüfhilfe)
- Art: Vorschlag
- Bereich: ui
- Status: offen
- Herkunft: Team (Risiko Geschwindigkeit auf dem Handy)
- Hängt ab von: B-002
- Akzeptanzkriterien:
  - In Testversionen steht neben der Version die Zahl der Bilder je Sekunde, die der Stakeholder ablesen kann.

### B-052 Messwerte vom Handy ans Team schicken
- Art: Vorschlag
- Bereich: ui
- Status: offen
- Herkunft: Team (ohne das erreicht die Auswertung aus B-032 keine Daten vom Handy)
- Hängt ab von: B-031
- Akzeptanzkriterien:
  - Ein Tester kann seine Messwerte mit einem Tipp kopieren und weitergeben, ohne dass im normalen Spiel ein Menü erscheint.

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

*(leer)*
