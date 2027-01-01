# Backlog

Gepflegt vom product-owner. Nur Offenes; Erledigtes und Gestrichenes steht in `docs/backlog-erledigt.md`.
Reihenfolge innerhalb eines Abschnitts ist die Priorität, oben zuerst.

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
```

Kleines und Späteres steht als Tabellenzeile und bekommt das volle Format, wenn es in einen Sprint kommt.

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-162**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`).
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.9" verweist auf `docs/game-design.md`. N1 bis N5 und M1 bis M6 sind dort die Handgriffe.

## Wartet auf den Stakeholder

| Nr. | Frage | Hängt daran |
|---|---|---|
| 1 | Beim Prachtstück leuchtet der Teller milchig und verliert sein Blau. Schön so, oder soll er blau bleiben? | Nachbesserung an B-147 |
| 2 | Das Namensschild der Stufe verdeckt den Tellerrand. Stört das? | B-149 |
| 3 | Bestellkarten streichen? Die Sprechblase über dem Gast zeigt dasselbe (Vorschlag des game-designer). | B-016 |
| 4 | Erscheint am iPhone das Nigiri-Symbol statt eines „C", und welche iOS-Version läuft dort? | B-099, B-098 |
| 5 | Was soll gelten, falls ein frei stehendes App-Symbol nicht geht (E-030)? | B-097 |
| 6 | Vor Phase 2: Bleibt das Kühlhaus im ersten Restaurant klein, ist besseres Werkzeug dort erlaubt, heißt „mieten" einmal bezahlen, und lässt sich das Brettchen schon dort vergrößern? | B-041, B-046, B-056, B-142 |

## Sprint 4: Zutaten und erstes Maki

Startfreigabe für Etappe 1 mit E-052. Etappe 2 folgt nach der Rückmeldung zum Probierstand.
**Testplan:** Stufe 1, ein Probierstand je Etappe. **Zuerst der durchgehende Faden,** dann füllen.

### Etappe 1: Zutaten

**Ziel:** Du holst Reis und Lachs aus dem Lager, schneidest den Lachs, füllst deine Schüsseln und beginnst dein Nigiri, indem du den Reis zu dir ziehst.

Reihenfolge: B-144, dann B-145; gleichzeitig B-146, B-147 und B-148; dann B-149 und B-150.
Er soll vorher wissen: Ohne Gäste ist weiter nach zwei Nigiri Schluss (E-046), nichts wird gespeichert, es gibt keinen Klang. Nori kommt mit Etappe 2.

### B-144 Vertrag: Lager, Vorrat, Schneiden, erste Zutat
- Art: Aufräumen
- Bereich: architektur
- Status: in Arbeit (Sprint 4)
- Herkunft: E-049 bis E-051, Design 2.9 und 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Alles, was der Spieler sieht, steht im Spielstand: Schüsseln mit Inhalt, geholte Zutat samt Schnittfortschritt, offenes Regal.
  - Ein Durchgang beginnt durch das Nehmen der ersten Zutat; die Eingabe vom Knopf entfällt.
  - Mengen, Orte und Zeiten sind als Datenfelder vorgesehen; Nori und Maki passen ohne Umbau dazu.
  - Architektur und eine Entscheidung beschreiben den Vertrag.

### B-145 Daten: Zutaten, Mengen, neue Lage, Texte
- Art: Feature
- Bereich: design (`game/content/`)
- Status: offen
- Herkunft: E-050, Design 2.9 und 5
- Hängt ab von: B-144
- Akzeptanzkriterien:
  - Einmal Lachs holen ergibt 8 Scheiben (höchstens 16), Reis füllt auf 20 Portionen; ein Nigiri braucht je 1.
  - Schüsseln, Teller, Lagergriff, Regal, Ablage und Brett liegen dort, wo Design 5 sie nennt.
  - Die Schüsseln zeigen die Füllstufen aus Design 2.9.
  - Alle sichtbaren Wörter stehen in den Textdaten; „Nigiri machen" ist entfernt; „Inhalte prüfen" läuft durch.

### B-146 Regeln: Holen, Schneiden, Schüsseln, erste Zutat
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-049 bis E-051, Design 2.3 und 2.9
- Hängt ab von: B-144, B-145
- Akzeptanzkriterien:
  - Der Spieler holt Lachs oder Reis aus dem Lager und zieht ihn in eine freie Schüssel seiner Wahl; liegt die Zutat schon in einer, geht nur diese.
  - Siebenmal über den Block wischen ergibt 8 Scheiben; jeder Schnitt bekommt sofort eine Note, die nicht für die Blüten zählt.
  - Reis vor sich gezogen beginnt ein Nigiri und verbraucht eine Portion; Lachs zuerst federt nur.
  - Fehlt Lachs, gleitet der Reis zurück und der Lagergriff wippt; beim Auflegen kommt der Lachs aus der Schüssel.
  - Liegt fertiges Sushi vor ihm, geht weder Holen noch Nehmen; eine leere Schüssel ist wieder für jede Zutat frei.
- Hinweis: „Linie folgen" ist ein eigener Baustein für eine Liste von Linien (senkrecht oder waagerecht), ohne Durchgang und Note vorauszusetzen; er liefert je Linie den ungerundeten mittleren Abstand. Das Maki nutzt ihn in Etappe 2.

### B-147 Ansicht: Regal, Schneiden, Schüsseln
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-049 bis E-051, Design 2.9 und 5
- Hängt ab von: B-144, B-145; Modelle aus B-148 (bis dahin Platzhalter)
- Akzeptanzkriterien:
  - Ein Tipp auf die Lagertür lässt das Regal hereingleiten; ein Tipp auf eine Zutat legt sie vor den Chef.
  - Beim Schneiden sieht er Brett, Block und Linie; jede Scheibe kippt zu den anderen und der Block rückt nach.
  - Links stehen drei Schüsseln, ihr Inhalt wird sichtbar weniger; passende leuchten beim Ziehen.
  - Teller und Ablage liegen an der neuen Stelle, nichts verdeckt Gesicht oder Halstuch der Gäste.
  - Die Hilfe-Hand zeigt Holen, Schneiden, Einräumen und Nehmen (Design 2.9, ohne Maki-Fall).

### B-148 Modelle: Lachsblock, Schüsseln, Regal
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: E-050, Design 2.9 und 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Spieler erkennt den Lachsblock (48 breit) und die 8 Scheiben als Fächer.
  - Er erkennt drei Schüsseln mit Reis oder Lachs in vier Füllstufen und leer.
  - Er erkennt die Holztür „Lager", das offene Regal mit Reis und Lachs und den Reiszuber.
  - Die Szene bleibt in den Grenzen fürs Handy.

### B-149 Oberfläche: Knopf ausbauen, Blüten zur neuen Tellerlage
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: E-050
- Hängt ab von: B-144, B-145
- Akzeptanzkriterien:
  - Es gibt keinen Knopf „Nigiri machen" mehr.
  - Blüten und Stufenname erscheinen am verschobenen Teller, ohne Gesicht oder Halstuch zu verdecken.

### B-150 Verbinden: Zutaten sind am Handy spielbar
- Art: Feature
- Bereich: engine (samt Spieltest am gebauten Stand und „Inhalte prüfen")
- Status: offen
- Herkunft: E-052, Arbeitsregeln
- Hängt ab von: B-146 bis B-149
- Akzeptanzkriterien:
  - Der Spieler kommt vom ersten Öffnen über Holen, Schneiden und Einräumen zu zwei Nigiri auf Teller und Ablage.
  - Ein automatischer Lauf spielt genau diesen Weg mit Berührungen durch.
  - Mit dem Probierstand wird er gefragt, ob Holen und Schneiden Spaß macht und ob die Mengen passen.

### Etappe 2: erstes Maki mit Lachs (nach dem Probierstand ausformulieren)

**Ziel:** Du legst ein Noriblatt hin, rollst dein erstes Lachs-Maki und halbierst es dreimal.

| ID | Paket | Bereich | Ein Satz |
|---|---|---|---|
| B-082 | Vertrag | architektur | Schneiden in mehreren Schritten und nähere Sicht beim Schneiden (Faktor aus den Daten). |
| B-151 | Daten | design | Rezept Lachs-Maki statt Gurke, Nori-Platz und Mengen, drei Halbierungen, Brett bei (0, −7), Faktor 1,2, Grenze zwischen den Plätzen der Ablage. |
| B-152 | Regeln | gameplay | Noriblatt zuerst beginnt das Maki; Reis verteilen, einlegen, rollen, dreimal halbieren, 8 Stücke auf Teller und Ablage (Design 2.5; ältestes Stück zuerst). |
| B-153 | Ansicht | gameplay | Nori-Platz, Matte, Rollen unter dem Finger, Schnitte mit näherer Sicht, Maki in der Mulde, Hilfe-Hand. |
| B-154 | Modelle | grafik | Noristapel, Blatt, Matte, Rolle, Hälften, Viertel, 8 Maki; ein Test hält die Messerschneide auf ihrer Achse. |

Dazu je ein kleines Verbinden (engine) wie in Etappe 1.

## Bedienen (nach Sprint 4, vor dem Start neu schneiden)

**Ziel:** Katze und Frosch bestellen, du schiebst ihnen ihr Sushi hinüber, sie essen, freuen sich und hoppeln satt hinaus. Erst dann lässt sich ohne Ende spielen.

| ID | Paket | Bereich | Inhalt |
|---|---|---|---|
| B-143 | Vorab: nie festsitzen | design | Über Gäste und Bestellungen geht es immer weiter, ohne Leeren (E-046). |
| B-103 | Vertrag: Plätze, Bestellungen, Gäste | architektur | Bestellung als Sorte und Zahl, gemischt; Gäste- und Essfortschritt und Zufall im Spielstand. |
| B-104 | Daten: Bestellungen und Zeiten | design | Nigiri und Maki (Design 2.7), ohne Knopf; die meisten wünschen eine bestimmte Sorte (E-051). |
| B-015 | Regeln: Gäste, Bestellungen, Servieren | gameplay | Gäste warten unbegrenzt, bekommen auch Teillieferungen (E-037), nie mehr als bestellt; Schieben von Teller oder Ablage (E-044). |
| B-140 | Modelle: Servierbrett, Sprechblase, Herzen | grafik | Halstuch und Gesicht bleiben frei. |
| B-018 | Ansicht: Gäste kommen, essen, gehen | gameplay | Hereinhoppeln aus dem Spielstand, Hinüberschieben, Essen, Freude, Winken (V), Hinaushoppeln (E-033). |
| B-016 | Bestellkarten und Gästezähler | ui | Vorschlag: Karten streichen (Frage 3); der Zähler bleibt (V). |
| B-080 | „Inhalte prüfen" für Gäste und Rezepte | engine | Meldet unerfüllbare Bestellungen, fehlende Gäste, Plätze und Modelle als Fehler. |
| B-087 | Test der Gäste an der Theke | test | Je Hocker ist der Gast aus dem Spielstand zu sehen. |
| B-019 | Runde mit Gästen spielbar | engine | Er urteilt, ob Bedienen ruhig ist und sich befriedigend anfühlt (E-037). |

## Danach in Phase 1

| ID | Titel | Bereich | Kern | Hängt ab von |
|---|---|---|---|---|
| B-025 | Klänge | grafik | Freundlicher Ton je Note und Handgriff, kein Fehlerton, keine Musik. | |
| B-026 | Ansicht: Klänge abspielen | gameplay | Er urteilt, ob es sich cozy anfühlt. | B-025 |
| B-160 | Ansicht: Vibration je Note | gameplay | Sofort beim Handgriff (Design 2.2), zusammen mit dem Klang; Rest aus B-024. | B-025 |
| B-027 | Regeln: Unterbrechen und Prüfung beim Laden | gameplay | Es geht mitten im Handgriff weiter. Unmögliche Stände (unbekanntes Rezept, alle Handgriffe fertig, zu viele Stücke, fehlendes Gastmodell) werden erkannt, nie Absturz oder Vermehrung. | B-015 |
| B-028 | Speichern und Laden | engine | Nach dem Öffnen dort weiter; Unlesbares wird beiseitegelegt, nicht gelöscht. Vor Veröffentlichung Prüfstufe 3 vorschlagen. | B-019, B-027 |
| B-023 | Handgriffleiste | ui | Name und Symbole oben, kein Rot; er wird gefragt, ob die Lage passt. | |
| B-078 | Schattierung: Verfahren festlegen | architektur | Vorab eingerechnet (E-024), Entscheidung. | |
| B-050 | Schattierung in Ecken und Fugen | engine | Sichtbar plastischer, in den Grenzen fürs Handy. | B-078 |
| B-079 | Schattierung abstimmen | grafik | Er sieht vorher und nachher. | B-050 |
| B-029 | Gesamtdurchlauf und Beispielstand | test | Nigiri, Maki, Gäste mit Unterbrechung; Beispielstand liegt bei. | B-028 |
| B-030 | Regeln: Messwerte | gameplay | Werte aus Design 6, unsichtbar. | B-015 |
| B-031 | Messwerte festhalten | engine | Überstehen das Schließen, ohne Stocken. | B-028, B-030 |
| B-032 | Auswertung gegen Zielwerte | test | Vergleich mit Design 6. | B-031 |
| B-017 | Mindestens drei Tiergäste | grafik | Gut unterscheidbar (E-005, E-018). | |
| B-068 | Sitzregel für ein drittes Tier | design | Ohne Zufall, nie zwei gleiche nebeneinander. | B-017 |
| B-086 | Regeln: neue Sitzregel | gameplay | Nach Unterbrechung sitzt dasselbe Tier da. | B-015, B-068 |

## Kleines und Aufräumen

Passt neben größere Pakete, wenn die Rolle die Datei ohnehin anfasst, oder in den Aufräum-Sprint.

| ID | Titel | Bereich | Fertig, wenn |
|---|---|---|---|
| B-099 | iPhone zeigt unser Symbol (gebaut v0.2.0) | ui | Er bestätigt das Symbol am Gerät (Frage 4); sonst Symbol in die Seite einbetten. |
| B-098 | Version am iPhone ansehen | build | Seine Rückmeldung zur Prüfliste ist festgehalten. |
| B-075 | Arbeitsfläche sitzt bei jedem Hochformat (eilt nicht, E-044; spätestens Ende Phase 1) | grafik | Bei 360 × 640 bis 430 × 932 füllt sie die Breite auf 1 %B, Gäste und Laternen bleiben sichtbar; er sieht das Bild vorher. Blüten neu messen (`GAESTE_BIS` in `ui/blueten.ts`, Auftrag an ui). |
| B-161 | Zahlen der Ansicht in die Daten | architektur | Zeiten und Hub der Hilfe-Hand, Kippwinkel und Stauchung stehen als Datenfelder; Umstellung der Ansicht folgt. |
| B-127 | Kein dunkler Fleck unter der Tür (Bauch erledigt v0.3.0) | grafik | Fleck weg; er sieht vorher den etwas helleren Laternenschein am Bild. |
| B-128 | Dunkle statt weiße Fläche bei Kontextverlust | grafik | Nie weiß, per Test. |
| B-090 | Weniger Rechenleistung für den Lack | grafik | Nur falls er Ruckeln meldet, dann sofort nach oben. |
| B-089 | Streifen und Ränder im Lack glätten | grafik | Auch vergrößert keine Streifen; mit B-079. |
| B-097 | App-Symbol frei stehend (E-030) | grafik | Er wählt aus Fassungen, wie das Handy sie zeigt. |
| B-122 | Gleiche Stücke gemeinsam zeichnen | grafik | Laut architekt für Phase 1 nicht nötig; Ziel höchstens 150 Zeichenaufrufe. |
| B-129 | Test: Schrittzahl folgt aus Daten | gameplay | Fest eingebaute Werte machen den Test rot. |
| B-130 | Tests zur Theke | grafik | Falsch gedrehte oder verschobene Gäste und Laternen machen sie rot. |
| B-131 | Tests im fertigen Spiel | test | Bilder liegen auch bei Rot vor; Spiegel, leere Theke und Gasthöhe sind geprüft. |
| B-132 | Bild-Befehl: Fehlermeldungen | engine | `--zeit` ohne oder mit negativem Wert meldet auf Deutsch. |
| B-133 | Stoff ohne Glasurglanz, Stilvorgabe widerspruchsfrei | grafik | Vorhang matt, Referenzbilder neu. |
| B-088 | Tests für Tiefenwirkung und Spiegelstufen | grafik | Ausfall macht je einen Test rot. |
| B-066 | Beispielszene entfernen | grafik | Weg, Stilbild neu gerendert. |
| B-092 | Nur benutzte Szenen ausliefern | engine | Spiel sieht unverändert aus. |
| B-067 | Test: Erzeuger und Modelldateien | test | Abweichung macht ihn rot. |
| B-033 | Zahlentabellen im Design durch Verweise ersetzen | design | Werte stehen nur noch in den Daten; Zielwerte bleiben. |

## Später

Kriterien werden ausgearbeitet, wenn die Phase ansteht; alle beginnen im Design-Dokument.

### Wünsche zu Zutaten und Gästen (E-051)

| ID | Titel | Leitplanke | Hängt ab von |
|---|---|---|---|
| B-155 | Weitere Zutaten: Gurke, Avocado, Paprika und mehr | Neue Füllungen und Sorten, schneiden wie beim Lachs. | Etappe 2 |
| B-156 | Schüsseln frei machen | Nötig ab der vierten Zutat, also vor oder mit B-155; ohne dass sich der Spieler festsetzt. | Etappe 1 |
| B-157 | Unbestimmter Maki-Wunsch mit Bonus | Gast wünscht nur „Maki"; verschiedene Sorten bringen einen Bonus (Abwechslung, Kreativität). Worin der Bonus besteht, ist offen. | B-015, B-155 |
| B-158 | Viele Gäste wünschen eine bestimmte Sorte | Bleibt neben dem unbestimmten Wunsch der häufigere Fall. | B-015, B-155 |
| B-159 | Ingwer, Wasabi, Sojasauce rüberreichen | Beim Bedienen dazureichen; wann und wie ist offen. | B-015 |

### Phase 2 bis Endgame

| ID | Titel | Leitplanke | Hängt ab von |
|---|---|---|---|
| B-136 | Reis zubereiten (E-042, E-051) | Waschen, kochen, würzen, abkühlen; keine Uhr, nichts verdirbt. | Sprint 4 |
| B-034 | Sicht schräg von oben (E-012, E-015) | Ein Tipp in beide Richtungen, derselbe Raum und Stand; Tür und Rückwand ausblenden (Entscheidung 0011, Gast am Türort würde dunkel). | B-032, B-085 |
| B-084 | Schema: Feld für den tiefen Spiegel | Vor der zweiten Spiegelfläche. | |
| B-085 | Tiefer Spiegel über das Feld | Theke und Symbol unverändert. | B-084 |
| B-039 | Geld für Sushi (E-021, E-022) | Je Stück, egal wer es machte: mindestens 90 Prozent, Qualität über den Rest. | B-032 |
| B-040 | Erfahrungsleiste | Dieselbe Regel wie beim Geld, auch für den Chef. | B-032 |
| B-069 | Dritter Hocker, erster Kauf (E-039) | Zuerst nur dieser kaufbar, selbst aufstellen; Ziel rund 10 Minuten an der Theke, Gäste essen dann länger; höchstens drei Plätze. | B-034, B-039 |
| B-142 | Ablage aufwerten (E-044) | Mehr Plätze; ob schon im ersten Restaurant, ist offen (Frage 6). | B-039 |
| B-043 | Deko und Einrichten | Wird mit dem dritten Hocker frei; erste Stücke Phase 2, Auswahl Phase 3 (V). | B-069 |
| B-093 | Schema: Stufe ohne Blüte | „Schlichter Teller"; der Gast freut sich auch. | |
| B-059 | Der Chef macht langsam weiter | Höchstens halb so schnell und gut, nutzt dieselbe Ablage (bei zwei Plätzen neu zu denken), nie ein Minus; vielleicht der eigene Avatar (Entscheidung 0009). | B-039, B-040, B-093 |
| B-036 | Kühlhaus und Vorräte (E-008, E-016) | Anfangs wenig Platz; man kauft nur, was hineinpasst; nichts wird weggeworfen. Baut auf dem Lager aus Sprint 4 auf. | B-034 |
| B-057 | Einkaufszettel (E-011) | Ruhiger eigener Schritt. | B-036 |
| B-035 | Zutaten einkaufen | Auflockerung, nicht Hauptsache. | B-057, B-039 |
| B-048 | Einkäufe einräumen | Ohne Helfer selbst, ohne Note und Uhr; im ersten Restaurant immer selbst. | B-035 |
| B-041 | Ausrüstung | Einmal gekauft. Offen: im ersten Restaurant erlaubt (Frage 6)? Und was bringt sie außer Geld: schönere Teller, mehr Blüten? | B-039 |
| B-042 | Weitere Rezepte (Phase 3) | Zutaten nach und nach. | B-040 |
| B-044 | Lichtstimmung nach Uhrzeit (Phase 3) | Umschaltzeiten in den Daten; Funken und Blüten nicht abdunkeln. | |
| B-045 | Endgültiger Stil (Phase 3) | Blickfang durch Spiegelung, Glanz, Leuchten (E-023). | B-042 |
| B-046 | Anderes Restaurant mieten (E-038, Phase 4a) | Statt anbauen; Freigeschaltetes kommt mit, Umzug nie Pflicht. | B-043, B-069 |
| B-124 | Restaurants freischalten (4a) | Vielleicht über die Stufe des Chefs; nie wieder verloren. | B-040, B-046 |
| B-073 | Tische (4a) | Nur in größeren Restaurants. | B-046 |
| B-056 | Kühlhaus ausbauen (4a) | Gewinn, nie Pflicht; nicht im ersten Restaurant (V). | B-036, B-046 |
| B-049 | Personal (4b) | Erst in größeren Restaurants, sehr teuer, einmal gekauft, höchstens halb so schnell und gut, nie nötig. | B-046, B-059 |
| B-047 | Minispiel Großhandel (4b) | Offen. | B-035 |
| B-038 | Laufband (4c) | Nur in großen Restaurants; Gäste nehmen sich Stücke, Theke bleibt. | B-046 |
| B-070 | Alle Restaurants gleichzeitig (Endgame) | Nach ganz aufgeleveltem Chef im letzten; je Restaurant ein eingestellter Chef. | B-124, B-049 |
| B-125 | Gehweg und Straße (nicht eingeplant) | Reine Stimmung; braucht eine andere Lösung als die dunkle Türfläche. | |
| B-072 | Gästewünsche als kleiner Verdienst (E-019, nicht eingeplant) | Unerfüllt ohne Folgen. | B-039 |
| B-071 | Spiel läuft im Hintergrund (nicht eingeplant) | 5 bis 10 Prozent; beim Öffnen wartet nur Gutes. | B-059 |

## Vorschläge des Teams

Nicht vom Stakeholder oder ohne sein Ja; erst nach Zustimmung eingeplant.

| ID | Titel | Bereich | Kern |
|---|---|---|---|
| B-058 | Speisekarte und Einnahmen-Überblick (4a, E-013) | design | Nie rote Zahlen, keine Preise, keine Konkurrenz. |
| B-052 | Messwerte vom Handy ans Team | ui | Mit einem Tipp kopieren, ohne Menü im Spiel. |
| B-053 | Ruhige Musik | grafik | Abschaltbar, Lizenz geklärt. |
| B-054 | Stammgäste mit Lieblingssushi | design | Ohne Druck und Strafe. |
| B-055 | Fotomodus | design | Erst im Design beschreiben. |
