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

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-171**.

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
| 3 | Bestellkarten und Gästezähler gibt es nicht, nur die Sprechblase und das Geld. In Ordnung? (geplant so, hält nichts auf) | B-016 |
| 4 | Erscheint am iPhone das Nigiri-Symbol statt eines „C", und welche iOS-Version läuft dort? | B-099, B-098 |
| 5 | Was soll gelten, falls ein frei stehendes App-Symbol nicht geht (E-030)? | B-097 |
| 6 | Vor Phase 2: Bleibt das Kühlhaus im ersten Restaurant klein, ist besseres Werkzeug dort erlaubt, heißt „mieten" einmal bezahlen, und lässt sich das Brettchen schon dort vergrößern? | B-041, B-046, B-056, B-142 |
| 7 | Nach dem Bedienen gleich Speichern, damit Pfötchen und Vorräte beim Schließen bleiben? (Vorschlag des Leads) | B-027, B-028 |

## Sprint 4: Rest

### B-162 Das Maki bekommt Lachsstreifen
- Art: Feature
- Bereich: je ein Auftrag an design, gameplay (Regeln, Ansicht) und grafik, soweit nötig
- Status: gebaut (v0.4.0), wartet auf Rückmeldung des Stakeholders
- Herkunft: E-055, E-057
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Spieler legt eine Lachsscheibe vor die Matte, teilt sie mit einem Längsschnitt in zwei Streifen und schiebt beide in einem Zug auf den Reis.
  - Eine Rolle verbraucht 1 statt 2 Scheiben Lachs. Er urteilt am Probierstand.

## Sprint 5: Bedienen

**Ziel:** Katze und Frosch bestellen, du schiebst ihnen ihr Sushi hinüber, sie essen, zahlen mit Pfötchen und hoppeln satt hinaus, und neue Gäste kommen nach.

**Testplan:** Stufe 1, ein Probierstand je Etappe. Zuerst der durchgehende Faden (Katze bestellt 2 Nigiri, du schiebst, sie isst), dann füllen.
Vorlage ist Design 2.7, dazu 2.6, 3, 5 und 6. Zahlen dort sind Vorschläge des Teams, außer sie tragen eine E-Nummer.

### Etappe 1: Bedienen

Reihenfolge: B-103, dann B-104; gleichzeitig B-015, B-018, B-140 und B-016; dann B-019.

### B-103 Vertrag: Plätze, Gäste, Bestellungen, Geld
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-058, E-060, Design 2.7 und 2.8
- Hängt ab von: B-162 (Sprint 4 abgeschlossen)
- Akzeptanzkriterien:
  - Nach App-Wechsel oder Anruf sitzt jeder Gast wie vorher: Bestellung, Essen, Blockade, falsche Stücke, Servierbrett, Weg oder Pause, Geld.
  - Eine Bestellung und ein feststehendes Trinkgeld ändern sich nie von selbst; der Zufall folgt aus dem Zufallsstart des Spiels.
  - Preise, Zeiten, Prozente und Bestellungen sind Datenfelder; weitere Sorten passen ohne Umbau dazu.
  - Architektur und eine Entscheidung beschreiben den Vertrag.

### B-104 Daten: Bestellungen, Preise, Zeiten, Texte
- Art: Feature
- Bereich: design (`game/content/`)
- Status: offen
- Herkunft: E-058, E-060, Design 2.7
- Hängt ab von: B-103
- Akzeptanzkriterien:
  - Gäste bestellen eine der 8 Mengen von 2 bis 5 Stücken; zuerst die Katze 2 Nigiri, dann der Frosch 2 Maki.
  - Ein Nigiri kostet 40, ein Maki 10 Pfötchen mal Qualitätsanteil; dazu Trinkgeld (Wünsche, Qualität, Zufall), nie abhängig von der Wartezeit.
  - Falsches Essen bringt 10 bis 30 %, blockiert 10 Sekunden, nach 2 falschen Stücken wird abgewunken.
  - Gäste essen 3 Sekunden je Stück; ein freier Platz wird nach 5 bis 15 Sekunden neu besetzt.
  - „Inhalte prüfen" läuft durch.

### B-015 Regeln: Bestellen, Servieren, Essen, Zahlen
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-037, E-044, E-058, E-060, Design 2.7
- Hängt ab von: B-103, B-104
- Akzeptanzkriterien:
  - Ein Schub nach oben von Teller oder Ablage gibt dem Gast dieser Seite alle fehlenden Stücke einer Sorte, die dort liegen; Teillieferungen gehen.
  - Ein hungriger Gast nimmt auch Falsches („nie mehr als bestellt" entfällt): Er isst es, zahlt einen Anteil, ist blockiert, die Bestellung bleibt offen. Nach 2 falschen winkt er ab und das Stück gleitet zurück, außer der Spieler säße sonst fest.
  - Gäste warten unbegrenzt. Satt und bedient wollen sie zahlen; erst das Abkassieren per Tipp schreibt Preis und Trinkgeld gut, danach gehen sie.
  - Nach zufälliger Pause kommt auf den freien Platz ein neuer Gast; zwei gleiche Bestellungen folgen nie direkt aufeinander.
  - Der Spieler kann sich nie festsetzen, auch nicht mit vollem Teller und voller Ablage.

### B-018 Ansicht: Gäste bestellen, essen, zahlen, gehen
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-033, E-058, E-060, Design 2.7 und 5
- Hängt ab von: B-103, B-104; Modelle aus B-140 (bis dahin Platzhalter)
- Akzeptanzkriterien:
  - Über jedem sitzenden Gast zeigt die Sprechblase, welche Stücke noch fehlen; beim Schieben leuchtet das Ziel, und er sieht die Stücke hinübergleiten.
  - Er sieht den Gast essen und sich je nach Blüten freuen; nach falschem Essen hält sich der Gast den Bauch, die Blase ist blasser (keine Uhr).
  - Beim Zahlen steht eine Zahlschale da; ein Tipp lässt die Pfötchen zur Geldanzeige fliegen, Preis und Trinkgeld stehen kurz da, der Gast winkt und hoppelt hinaus.
  - Neue Gäste hoppeln herein; Gesicht und Halstuch bleiben frei; an jedem Hocker sitzt das Tier aus dem Spielstand (per Test).
  - Die Hilfe-Hand zeigt Hinüberschieben, Ablegen und Abkassieren.

### B-140 Modelle: Sprechblase, Zahlschale, Pfötchen
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: E-060, Design 2.7 und 5
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Am Handy sind in der Sprechblase Nigiri und Maki mit ihrer Zahl auf einen Blick zu unterscheiden.
  - Er erkennt Servierbrett, Zahlschale, Münze und Herzen.
  - Das Pfötchen-Zeichen ist ein P mit doppeltem senkrechtem Strich wie beim Dollarzeichen.
  - Halstuch und Gesicht bleiben frei; die Szene bleibt in den Grenzen fürs Handy.

### B-016 Oberfläche: Geldanzeige oben rechts
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: E-060, Design 5
- Hängt ab von: B-103, B-104
- Akzeptanzkriterien:
  - Oben rechts steht immer das Pfötchen-Zeichen mit dem Geldstand, am Anfang 0.
  - Beim Abkassieren zählt die Zahl sichtbar hoch.
  - Bestellkarten und Gästezähler gibt es nicht; oben links bleibt frei für den Avatar (B-163).
  - Die Anzeige verdeckt weder Gäste noch Sprechblasen.

### B-019 Verbinden: Bedienen ist am Handy spielbar
- Art: Feature
- Bereich: engine (samt Spieltest am gebauten Stand und „Inhalte prüfen")
- Status: offen
- Herkunft: E-037, E-058, E-060
- Hängt ab von: B-015, B-018, B-140, B-016
- Akzeptanzkriterien:
  - Der Spieler kommt vom ersten Öffnen über Sushi machen, Hinüberschieben und Essen zum Abkassieren, und danach kommt ein neuer Gast.
  - Ein automatischer Lauf spielt diesen Weg mit Berührungen durch, samt einem falschen Stück.
  - „Inhalte prüfen" meldet unerfüllbare Bestellungen, fehlende Gäste, Plätze und Modelle als Fehler.
  - Mit dem Probierstand wird er gefragt, ob Bedienen ruhig und befriedigend ist und ob 10 Sekunden Blockade passen.

### Etappe 2: mehr Zutaten (nach dem Probierstand von Etappe 1 ausformulieren und je Rolle schneiden)

| ID | Titel | Bereich | Ein Satz | Herkunft |
|---|---|---|---|---|
| B-155 | Gurke und Avocado | design, gameplay, grafik | Du holst und schneidest Gurke und Avocado und machst daraus eigene Maki-Sorten. | E-051 |
| B-156 | Schüssel mit Deckel zurück ins Lager | design, gameplay, grafik | Nicht mehr Benötigtes bekommt einen Deckel und wird ins Lager geschoben, nichts geht verloren. | E-059 |
| B-158 | Gäste wünschen bestimmte Sorten | design, gameplay | Die Sprechblase zeigt, welche Maki-Sorte der Gast möchte; das bleibt der häufigere Fall. | E-051 |
| B-157 | Wunsch nur „Maki" mit Bonus | design, gameplay | Verschiedene Sorten bringen dann 15 % mehr Trinkgeld für Abwechslung (Zahl ist Vorschlag). | E-051, Design 2.7 |

## Danach in Phase 1

B-027 und B-028 direkt nach Sprint 5 ist ein Vorschlag des Leads (Frage 7); vor der Veröffentlichung Prüfstufe 3.

| ID | Titel | Bereich | Kern | Hängt ab von |
|---|---|---|---|---|
| B-027 | Regeln: Unterbrechen und Prüfung beim Laden | gameplay | Es geht mitten im Handgriff weiter. Unmögliche Stände (unbekanntes Rezept, alle Handgriffe fertig, zu viele Stücke, fehlendes Gastmodell) werden erkannt, nie Absturz oder Vermehrung. | B-015 |
| B-028 | Speichern und Laden | engine | Nach dem Öffnen dort weiter, mit Pfötchen und Vorräten; Unlesbares wird beiseitegelegt, nicht gelöscht. | B-019, B-027 |
| B-025 | Klänge | grafik | Freundlicher Ton je Note und Handgriff, kein Fehlerton, keine Musik. | |
| B-026 | Ansicht: Klänge abspielen | gameplay | Er urteilt, ob es sich cozy anfühlt. | B-025 |
| B-160 | Ansicht: Vibration je Note | gameplay | Sofort beim Handgriff (Design 2.2), zusammen mit dem Klang; Rest aus B-024. | B-025 |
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
| B-167 | Browsertests kürzen | engine | Der Komplettlauf (heute 16 Minuten) ist deutlich kürzer, ohne weniger zu prüfen; zuerst der Nigiri-Test mit ruhendem Daumen. |
| B-168 | Schneidebrett beim Maki | design | Nach dem zweiten Schnitt ragt kein Viertel über die Brettkante. |
| B-169 | Eigener Mindestweg beim Einlegen der Streifen | design | Nur falls er das Einlegen als hakelig meldet. |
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

### Wünsche aus dem Spielen

| ID | Titel | Leitplanke | Hängt ab von |
|---|---|---|---|
| B-163 | Avatar mit Level oben links, Wahl des Sushi-Chefs (E-060) | Aus vorgefertigten Tier-Avataren; kommt, sobald es Erfahrung gibt. | B-040 |
| B-164 | Abkassieren als gemütliches Minispiel (E-058) | Ersetzt den einfachen Tipp; ohne Druck. | B-015 |
| B-159 | Ingwer, Wasabi, Sojasauce rüberreichen (E-051) | Beim Bedienen dazureichen; wann und wie ist offen. | B-015 |
| B-170 | Paprika und weitere Zutaten (E-051) | Wie Gurke und Avocado. | B-155 |
| B-165 | Nähere Sicht beim Schneiden (Team, Sprint 4) | Nur falls er die Rolle zu klein findet. | |
| B-166 | Fassungen der Rolle je Note (Design 2.5) | Reisrand und konische Rolle; bei jeder Note schön. | |

### Phase 2 bis Endgame

| ID | Titel | Leitplanke | Hängt ab von |
|---|---|---|---|
| B-136 | Reis zubereiten (E-042, E-051) | Waschen, kochen, würzen, abkühlen; keine Uhr, nichts verdirbt. | |
| B-034 | Sicht schräg von oben (E-012, E-015) | Ein Tipp in beide Richtungen, derselbe Raum und Stand; Tür und Rückwand ausblenden (Entscheidung 0011, Gast am Türort würde dunkel). | B-032, B-085 |
| B-084 | Schema: Feld für den tiefen Spiegel | Vor der zweiten Spiegelfläche. | |
| B-085 | Tiefer Spiegel über das Feld | Theke und Symbol unverändert. | B-084 |
| B-040 | Erfahrungsleiste | Dieselbe Regel wie beim Geld (E-021, E-022), auch für den Chef. | B-032 |
| B-069 | Dritter Hocker, erster Kauf (E-039) | Zuerst nur dieser kaufbar, selbst aufstellen; Ziel rund 10 Minuten an der Theke, Gäste essen dann länger; höchstens drei Plätze. | B-034, B-015 |
| B-142 | Ablage aufwerten (E-044) | Mehr Plätze; ob schon im ersten Restaurant, ist offen (Frage 6). | B-069 |
| B-043 | Deko und Einrichten | Wird mit dem dritten Hocker frei; erste Stücke Phase 2, Auswahl Phase 3 (V). | B-069 |
| B-093 | Schema: Stufe ohne Blüte | „Schlichter Teller"; der Gast freut sich auch. | |
| B-059 | Der Chef macht langsam weiter | Höchstens halb so schnell und gut, Geld je Stück nach derselben Regel, nutzt dieselbe Ablage (bei zwei Plätzen neu zu denken), nie ein Minus; vielleicht der eigene Avatar (Entscheidung 0009). | B-015, B-040, B-093 |
| B-036 | Kühlhaus und Vorräte (E-008, E-016) | Anfangs wenig Platz; man kauft nur, was hineinpasst; nichts wird weggeworfen. Baut auf dem Lager aus Sprint 4 auf. | B-034 |
| B-057 | Einkaufszettel (E-011) | Ruhiger eigener Schritt. | B-036 |
| B-035 | Zutaten einkaufen | Auflockerung, nicht Hauptsache. | B-057, B-015 |
| B-048 | Einkäufe einräumen | Ohne Helfer selbst, ohne Note und Uhr; im ersten Restaurant immer selbst. | B-035 |
| B-041 | Ausrüstung | Einmal gekauft. Offen: im ersten Restaurant erlaubt (Frage 6)? Und was bringt sie außer Geld: schönere Teller, mehr Blüten? | B-015 |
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
| B-072 | Gästewünsche als kleiner Verdienst (E-019, nicht eingeplant) | Unerfüllt ohne Folgen. | B-015 |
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
