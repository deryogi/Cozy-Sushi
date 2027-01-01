# Sprint 5

- Gestartet: 2027-01-01, vom Stakeholder („Okay pfleg den ganzen Input der Diskussion ein, dann starten wir den Sprint wenn du bereit bist!", E-060)
- Version am Ende: 0.5.0, davor je Etappe ein Probierstand (`0.5.0-probe.N`)

## Ziel

**Etappe 1, Bedienen:** Katze und Frosch bestellen, du schiebst ihnen ihr Sushi hinüber, sie essen, zahlen mit Pfötchen und hoppeln satt hinaus, und neue Gäste kommen nach.

**Etappe 2, ohne Teller (E-065 bis E-071):** Das Sushi ist mit dem letzten echten Handgriff fertig, der Teller in der Mitte entfällt. Du stellst jedem Gast einen quadratischen Teller hin und räumst ihn nach dem Kassieren ab. Übriges wirfst du in den Müll. Den Reis streichst du direkt aufs Nori-Blatt. Pakete B-171 bis B-177.

**Etappe 3, Inventar (E-072 bis E-075):** Vorräte mit Anzahlen im Lager, das Regal zeigt den Bestand, Nachkaufen für Pfotentaler (wartet auf die Antwort des Stakeholders). Pakete B-178 bis B-184.

Gurke und Avocado, bestimmte Sorten und „nur Maki" (B-155, B-158, B-157) wandern nach Vorschlag des product-owner in Sprint 6, damit Sprint 5 nach drei Etappen mit v0.5.0 schließt. Danach vorgeschlagen: Speichern und Laden (B-027, B-028) mit Teststufe 3.

## Testplan (FA-008)

Stufe 1: Tests des Entwicklers am Feature, sein eigener Blick, ein automatischer Komplettlauf vor jedem Probierstand; dann das Urteil des Stakeholders am Handy.

## Plan, Etappe 1 (ein Paket je Rolle)

| Paket | Rolle | Hängt ab von | Ergebnis |
|---|---|---|---|
| B-103 Vertrag | architekt | Design 2.7 | `233c011`, `0271c22`; Entscheidung 0015; `docs/architektur-bedienen.md` |
| B-104 Daten | game-designer | B-103 | fertig, im Sammelzweig |
| B-015 Regeln | gameplay-entwickler | B-103, B-104 | fertig, `2396060`, `90753cb`; 422 Tests der Regeln grün |
| B-018 Ansicht | gameplay-entwickler | B-103, B-104 | fertig, `d7cda52`, `0220478`, `dcea8c2`, `4cfd8b0`; 382 Tests der Ansicht grün |
| B-140 Modelle | technical-artist | B-103 | fertig, `bedb104`, `93f783e`, `f5cf7e7` |
| B-016 Geldanzeige | ui-entwickler | B-103, `bild-pfoetchen` | fertig, `610c168`; 23 Tests der ui grün |
| B-019 Verbinden und Spieltest | engine-entwickler | alle | fertig, `3d40431`, `aa0b101` |

Sammelzweig `s5` (vom Stand `s4` mit den Lachsstreifen). Reihenfolge laut architekt: Daten; dann gleichzeitig der Faden in Regeln, Ansicht, Modellen, Oberfläche, Eingabe; zusammenführen; dann alle auffüllen; Spieltest.

## Laufende Notizen des Leads

- Design (game-designer, im Sammelzweig): Bestellung 2 bis 5 Stücke per Sprechblase; Schieberichtung entscheidet, wer das Stück bekommt; Essen 3 s je Stück; falsches Essen: 10 bis 30 %, Blockade 10 s (sein Urteil am Probierstand), Abwinken nach zwei, außer man säße sonst fest; Abkassieren per Tipp auf den Gast; Nigiri 40, Maki-Stück 10 Pfötchen; Trinkgeld aus Wünschen, Qualität, Zufall (keine Wartezeit, „cozy = kein Stress"); neuer Gast nach 5 bis 15 s.
- B-103 Vertrag: `plaetze[]` je Hocker (`leer`, `kommt`, `sitzt`, `zahlt`, `geht`), `geld`, Zufall als eine Zahl im Stand; Eingaben unverändert; Ereignisse `gastKommt`, `bestellt`, `gegeben`, `serviert`, `bedient`, `aufgegessen`, `winktAb`, `moechteZahlen`, `abkassiert`; Abkassier-Tipp zählt über der Arbeitsfläche nur auf einem Gast, der zahlen möchte. Nachzutragen: `docs/architektur-bedienen.md` in `docs/team/rollen.md` beim architekt.
- Gestartet: B-104 Daten, B-140 Modelle (zuerst `bild-pfoetchen`).
- B-015 Regeln: alle fünf Kriterien durch Tests; 11 eingebaute Fehler erkannt. Beim dritten Falschen winkt der Gast ab (außer man säße fest). Der zweite Gast kommt 1 s nach Ankunft des ersten Stücks. Dauern: Gleiten 0,6, Essen 3, Freuen 1,5, Blockade 10, Winken 0,5, Hinausgehen 2 s.
- B-016 Geldanzeige: Zeichen und Zahl oben rechts, zählt nach `abkassiert` hoch. Offen fürs Design: ab 5 Stellen ragt die Zahl in den Bereich der künftigen Handgriffleiste.
- B-140 Modelle (Bilder `/tmp/cozy-sushi/s5-modelle/`, vom Lead angesehen: Sprechblase, Brett mit Stücken, Zahlschale und Münze gut lesbar): Abweichungen: winkende Figuren 15 statt 14 breit, neue Farbe `muenze`, Frosch mit hellen Händen. Schwach: Frosch-satt weniger klar als die Katze; dreistellige Beträge knapp. **Achtung Zeichenaufrufe:** beide Bretter voll mit zwei Blasen rechnerisch bis rund 160 von 150 → Ansicht: Stücke auf dem Brett ohne Schattenwurf; der Spieltest misst. `abkassieren.bis` 97 → 101 (game-designer), damit ein Tipp auf die Blase zählt. **Fragen an den Stakeholder:** Pfötchen-Zeichen so richtig? Sprechblase groß genug?
- B-018 Ansicht, Faden: `aktualisiere()` zeigt die Gäste selbst; Netze `gast-katze`/`gast-frosch`, `sprechblase-0`/`-1`, Gruppe `tresen` mit `brett-0`/`-1`.
- Sprint 4 geschlossen (v0.4.0, E-061); `s5` enthält den Hauptzweig.
- B-018 Ansicht vollständig (Bilder `/tmp/cozy-sushi/s5-ansicht/`, vom Lead angesehen): Kommen, Blase (leuchtet beim Ziel, blass bei Blockade), Gleiten aufs Brett, Essen, Freude, Abwinken, Zahlschale, Betrag und Münzflug, Hinausgehen, Hilfe-Hand. **Befund, behoben:** Auf niedrigen Bildschirmen (390×797 und kleiner) lagen die Servierbretter hinter den Gästen → Bretter bleiben in der Welt vor dem Hocker, unter 390×797 bis 5 Einheiten angehoben; an sechs Formaten im Bild geprüft (`dcea8c2`, Bilder `/tmp/cozy-sushi/s5-bretter/`). Offen: `kassierplatz` zählt erst ab y > 44, die Schalenmitte liegt bei 360×640 auf 36 (Tipp auf den Gast geht) → gameplay/schema, später. Konstanten in der Ansicht statt in den Daten: Bissenzahl 3, Anhebung 5.
- E-062 (Stakeholder): Währung heißt „Pfotentaler"; Zeichen ein normales P mit einem senkrechten Strich. Design nachgezogen (game-designer, `77570ee`), Zeichen neu (technical-artist, `1a43240`, 9×13); er wählte aus zwei Fassungen **A** (E-064). Interne Namen (`bild-pfoetchen`) bleiben. Alter Name noch in `vision.md`, `roadmap.md`, `architektur*.md`, `backlog.md`, Kommentaren → beim Aufräumen am Sprintende.
- E-063 (Stakeholder): Das gegessene Stück wird in drei Bissen kleiner (gebaut, `4cfd8b0`); Stücke dürfen das Halstuch leicht verdecken.
- `abkassieren.bis` 97 → 101 (game-designer, `67bdb8f`); Rechenbeispiel 3 in Design 2.7 berichtigt.
- B-019 Spieltest (engine-entwickler, `aa0b101`; Bilder `/tmp/cozy-sushi/s5-spiel/`): `bedienen.browser.ts` spielt am gebauten Stand leere Theke, Bestellen, Servieren, Essen, Zahlen, Kassieren, Gehen, nächster Gast; dazu falsches Stück, Kassieren mitten im Reisformen, App-Wechsel beim Essen. Zwei volle Läufe rot, beide wegen seiner eigenen Tests (Hilfe-Hand über dem gemessenen Teller; Stück schrumpft jetzt beim Essen); korrigiert, danach nur die betroffenen Dateien grün. **Lehre:** Der eine volle Lauf gehört ans Ende, nach dem letzten Zusammenführen, und erst nach grünem Einzellauf der eigenen neuen Tests; zwei volle Läufe kosteten 35 Minuten. Zeichenaufrufe im Spieltest höchstens 123; im gestellten vollsten Bild 156 von 150 (Abhilfe laut Ansicht: ruhende Brett-Stücke je Sorte als ein InstancedMesh, gerechnet 138) → Backlog. Unschön, offen: zweizeilige Blase eng; gehender und kommender Gast laufen in der Tür ineinander; eine Münze fliegt übers Gesicht. Blockade: liegt alles bereit, wartet man rund 13,6 s auf diesen Gast.
- Sammelzweig `s5` in den Hauptzweig zusammengeführt (`5ef8988`); der vollständige Lauf auf diesem Stand läuft bei build-release vor dem Probierstand 0.5.0-probe.1.
- **Probierstand 0.5.0-probe.1 veröffentlicht** (Hauptzweig `b531725`, `gh-pages` `85cd9b4`; voller Lauf davor grün: 1452 schnelle Tests, 19 Browsertests, 19 min 46 s; vom Lead nachgesehen). Etappe 1 ohne Review und ohne Gesamttest (Testplan Stufe 1); jetzt entscheidet das Urteil des Stakeholders.
- **Etappe 1 abgenommen** bis auf E-065 und E-066 (E-067: „Sonst alles toll, sehr cozy, so machen wir weiter!"); keine höhere Teststufe.
- Rückmeldung am Probierstand (E-065 bis E-075): Teller in der Mitte nervt wegen der Wartezeit → entfällt; Gästeteller hinstellen und abräumen; Müll statt Deckel und Einlagern (B-156 entfällt); Reis direkt aufs Blatt; Inventar mit Anzahlen. Seine Sackgasse (vor ihm Maki, Ablage Maki, Gäste wollten Nigiri): nach den Regeln hätten die Gäste weiter Falsches genommen, es wirkte trotzdem wie Festsitzen → Regel „nie festsitzen" entfällt, der Müll ersetzt sie.
- Design nachgezogen (game-designer, `963cbe5`): Nigiri 3 Handgriffe, Maki 7; Tellerstapel bei (0, 45,5), Müll bei (−6, −36); Inventar in 2.9; Liste „Entfällt" in 2.10. Einsortiert (product-owner): Etappe 2 B-171 bis B-177, Etappe 3 B-178 bis B-184, später B-185 Spülen, B-186 Geschirr-Inventar. **Fragen an den Stakeholder:** Nachkaufen per Tipp, ohne Geld aufs Haus? Prachtstück: Sushi selbst leuchtet 1 s warm? Müll leert die ganze Schüssel? Angefangenes Sushi in den Müll (Designer: nein, Lead: ja)?
- Gestartet: B-171 Vertrag (architekt), Sammelzweig `s5b` in `/home/claude/wt/s5b`.

### Etappe 2: ohne Teller, Gästeteller, Müll, Reis direkt

- E-076 (Stakeholder): Prachtstück leuchtet am Sushi selbst; Nachkaufen per Tipp im Regal, ohne Geld eine Einheit aufs Haus; ein Zug leert die ganze Schüssel; auch Angefangenes darf in den Müll („das Zeug was aufm Tisch liegt nicht wegräumen zu können wäre unnatürlich"). Design nachgezogen (`9cf5de3`), Müll bei (−6, −50).
- Er gab frei, die Etappe heute noch fertig zu bauen („Du kannst die Etappe noch abschließen"), mit Blick auf die Tokens; Etappe 3 (Inventar) beginnt erst in der nächsten Sitzung.
- B-171 Vertrag (architekt, `3119a74`, Entscheidung 0016): `plaetze[].teller` (null, `frisch`, `benutzt`), `kenntHinstellen`, `kenntAbraeumen`; Abläufe `blueten`, `ablageHerein`, `tellerHinaus` und `vorDemChef.stufe`/`.blueten` entfallen (Blüten, Leuchten, Hereingleiten sind nur noch Bildzeit); Ereignisse `tellerHingestellt`, `tellerAbgeraeumt`, `tellerFehlt`, `weggeworfen`; `griffAmTresen` ersetzt `kassierplatz`, `sitztFest` ist weg; Rezept mit `fertig` und `klumpen`. Vorgriff Inventar: Feld `lager` neben `zutatenreihe`, `geholt` bekommt `menge`. Aufträge in `docs/sprints/sprint-005b-datenvorlage.md`.
- B-172 Daten (game-designer, `41fa7d5`): Nigiri 3 Handgriffe, Maki 7; `gaeste.stapel.greifen.von` 29 statt 37 (kurze Bildschirme), Teller bleibt 37. Offen: Auf 360×640 ist der benutzte Teller fast nur oberhalb seines Bilds greifbar (Empfehlung des Designers: auch dort 29).
- B-177 Teil 1 (engine-entwickler, `17488c8`): „Inhalte prüfen" und `main.ts` nach dem neuen Vertrag. Sein Versäumnis, selbst gemeldet: dreimal Tests mit Chrome ohne die Sperre (FA-005).
- B-176 Oberfläche (ui-entwickler, `6ccfcb0`): Blüten und Name in Bildzeit ab `durchgangFertig`, ohne Sperre; 28 Tests grün.
- B-175 Modelle (technical-artist, `d1ab78a`, `47c1fd1`; Bild vom Lead angesehen): `gaesteteller`, `gaesteteller-benutzt`, `tellerstapel`, `muell`, `muell-offen`; Servierbrett gelöscht. Reissäcke im Regal bleiben bis Etappe 3.
- B-173 Regeln (gameplay-entwickler, `da772f3`, `5039dff`, `f4f5262`): alle sechs Kriterien, 446 Tests grün; die Sackgasse aus E-070 löst ein Zug.
- B-174 Ansicht (gameplay-entwickler, `5d3b624`, `52f183d`; Bilder `/tmp/cozy-sushi/s5b-ansicht/`, vom Lead angesehen): 378 Tests grün samt Chrome; gestelltes vollstes Bild 145 von 150 Zeichenaufrufen (ruhende Stücke je Sorte ein InstancedMesh).
- B-177 Teil 2 (engine-entwickler, `2d6c6e1`): Browsertest spielt Faden, Schieben ohne Teller, die Sackgasse E-070, Wurf mit halb verstrichenem Reis, geleerte Schüssel, App-Wechsel beim Essen. **Befund, behoben:** Die Hilfe-Hand kam nach dem ersten Teller und dem ersten Nigiri erst nach gut 4 s (`hilfe.ts`, Anlasswechsel im selben Bild; gameplay-entwickler, `faa86c3`). Die Lehre aus Etappe 1 hat gehalten: Dateien einzeln grün, dann **ein** voller Lauf, grün: 1506 schnelle Tests, 19 Browsertests, 22 min 17 s; höchstens 139 Zeichenaufrufe. Unschön, offen: Hilfe-Hand und Blüten liegen nach dem ersten Nigiri übereinander; die mittlere Blüte über dem Maki stößt an den Tellerstapel.
- Die Umgebung startete während des Spieltests einmal neu; der Agent wurde fortgesetzt, nichts ging verloren.
- E-077 bis E-079 (Stakeholder, am Bild der Ansicht): Prachtstück kräftiger, mit kleinem Partikeleffekt („Du entscheidest": ja, Funken); **Mülleimer wieder weg** („den finde ich störend"), stattdessen wegwischen, nach unten zum Betrachter, ohne versehentliches Auslösen (Vorschlag des Leads: zählt, wenn unten über den Rand der Arbeitsfläche hinausgezogen und losgelassen wird). Beides auf seinen Wunsch nicht mehr heute, sondern zu Beginn der nächsten Etappe.
- Sammelzweig `s5b` in den Hauptzweig zusammengeführt (`1528e49`).
- **Probierstand 0.5.0-probe.2 veröffentlicht** (Hauptzweig `b7d870d`, `gh-pages` `7e5e4c7`; Spielcode gleich dem Stand des grünen Komplettlaufs, davor Build und 19 Browsertests grün; vom Lead nachgesehen). Jetzt entscheidet das Urteil des Stakeholders.

## Hier geht es weiter (Stand Ende der Sitzung vom 2027-01-01)

Der Stakeholder hat die Sitzung beendet (Tokens für Montag). Nichts läuft mehr, alles ist im Hauptzweig und gepusht. Online: 0.5.0-probe.2. **Etappe 2 ist abgenommen** (E-081). **Etappe 3 „Feinschliff am Bedienen" ist startklar:** Er will nur noch „Start" sagen.

**Schon erledigt für Etappe 3:** Eingang E-077 bis E-083 festgehalten; Backlog geschnitten (product-owner): B-187 Vertrag, B-188 Design/Daten, B-189 Regeln, B-190 Ansicht, B-191 Modelle, B-192 Oberfläche, B-193 Verbinden und Spieltest; Design nachgezogen (game-designer, Abschnitte 2.5 bis 2.10, 4, 5, 6).

**Inhalt von Etappe 3 (Design steht):** Reis beim Maki wieder als Häufchen herüberholen und dann verstreichen (nimmt E-068 zurück); Mülleimer weg, wegwerfen durch Loslassen unter y = −46 und mindestens 8 %B tiefer als aufgesetzt, über die ganze Breite; benutzte Teller in eine Wanne bei (42, 46) rechts neben dem rechten Gast (Annahme, wartet auf sein Ja); Abkassieren per Tipp auf Gast, Blase, Schale oder Teller; vier freundliche Smileys nach jedem Stück und beim Zahlen; Tiere zufällig je Gast; Prachtstück 1,2 s kräftig mit 12 Funken; Hilfe-Hand wartet auf die Blüten, Maki-Blüten 4 %B tiefer.

**Bei „Start", in dieser Reihenfolge:**
1. Sammelzweig `s5c` vom Hauptzweig, Arbeitsbaum `/home/claude/wt/s5c`, `npm --prefix game ci`.
2. **B-187 Vertrag** (architekt): Entscheidung 0017 (überholt Teile von 0016: Müll als Eimer, Reis am Finger), Schema und Tests, `docs/architektur-bedienen.md`, Datenvorlage `docs/sprints/sprint-005c-datenvorlage.md` mit Auftrag je Rolle. Vom Designer für ihn: neu im Stand Tellerzahl der Wanne und die letzten zwei Tiere je Hocker, Tierwahl aus `stand.zufall`; Ereignis „Stück aufgegessen" (Platz, Stufe, falsch); Tellertipp mitten im Handgriff entscheidet sich beim Abheben oder ab 5 %B; abgebrochene Berührung wirft nie weg; auf 360×640 zählt das Bild von Teller und Wanne, nicht feste y; Funken als ein Netz; Zeichenaufrufe zuletzt 139 bis 145 von 150.
3. **B-188 Daten** (game-designer, der Lead prüft mit `npx vitest run src/schema` und `npm run inhalte` und committet), gleichzeitig **B-191 Modelle** (Wanne, vier Smileys, Funken; `muell`, `muell-offen` löschen) und „Inhalte prüfen" (engine, Teil 1).
4. Gleichzeitig in eigenen Arbeitsbäumen: **B-189 Regeln**, **B-190 Ansicht**, **B-192 Oberfläche**.
5. **B-193** Verbinden und Spieltest (Tests `inDenMuell` in `tests/spieler.ts`, `wirfWeg`/`MUELL` in `bedienen.browser.ts`, `MUELL` in `start.browser.ts` ändern sich): Dateien einzeln grün, dann genau ein voller Lauf.
6. Zusammenführen, build-release: Probierstand `0.5.0-probe.3`; nach seinem Urteil Version 0.5.0 und Sprintbericht (Ergebnis, Für den Stakeholder, Für das Team; Vergleich mit Sprint 3 und 4 für FA-007/FA-008, Vorschlag zu `/factory-rueckmelden`).

**Danach, von ihm bestätigt (E-082, E-083), vom product-owner noch einzutragen:** Sprint 6: Gurke und Avocado mit Sorten (B-155, B-158, B-157), dazu Schüsseln kaufen und größere Ablage (Upgrades; B-041, B-142, B-069, B-043 prüfen). Sprint 7: Inventar mit Nachkaufen (B-178 bis B-184, im Backlog noch „Etappe 4"). Später: mehr Tiere mit mehr Vorlieben (B-194), Spülen (B-185), Geschirr-Inventar (B-186), Speichern (B-027, B-028).

**Offene Geschmacksfragen an ihn (keine blockiert den Start):** Holzwanne mit Schaum rechts neben dem rechten Gast, immer sichtbar (Vorschlag: ja)? Dürfen zwei gleiche Tiere nebeneinander sitzen (Vorschlag: ja, bis es vier Arten gibt)? Smiley nach jedem Stück oder nur beim Zahlen (Vorschlag: nach jedem)?

**Aufräumen am Sprintende:** `docs/sprints/sprint-005b-datenvorlage.md` löschen; alter Name „Pfötchen" in `vision.md`, `roadmap.md`, `architektur*.md`; `docs/architektur.md` teilen; Browsertests kürzen (voller Lauf 22 Minuten); `docs/architektur-bedienen.md` in `docs/team/rollen.md` beim architekt nachtragen.

**Arbeitsweise, die sich bewährt hat:** Vertrag und Datenvorlage zuerst; ein Paket je Rolle in eigenem Arbeitsbaum vom Sammelzweig; Hinweise zwischen Rollen direkt weitergeben; neue Browsertests einzeln grün, dann genau ein voller Lauf nach dem letzten Zusammenführen; Etappe 2 brauchte so rund dreieinhalb Stunden.

## Ergebnis

## Für den Stakeholder

## Für das Team
