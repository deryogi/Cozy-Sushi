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

## Ergebnis

## Für den Stakeholder

## Für das Team
