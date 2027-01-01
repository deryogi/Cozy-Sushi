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

IDs werden fortlaufend vergeben und nie wiederverwendet. Die nächste freie ID ist **B-195**.

Bereiche und Dateibereiche (siehe `docs/architektur.md`): `gameplay` meint je Eintrag entweder die Regeln
(`game/src/gameplay/`, Titel „Regeln:") oder die 3D-Darstellung (`game/src/ansicht/`, Titel „Ansicht:").
`grafik` meint die Bereiche des technical-artist (`game/assets/`, `game/src/grafik/`, `game/src/klang/`).
`test` meint `game/tests/` oder `game/tools/analyse/`. `build` ist der Bereich von build-release.
„Design 2.9" verweist auf `docs/game-design.md`. N1 bis N5 und M1 bis M6 sind dort die Handgriffe.

## Wartet auf den Stakeholder

| Nr. | Frage | Hängt daran |
|---|---|---|
| 12 | Wohin sollen die benutzten Teller? (Vorschlag: in eine kleine Wanne am Rand, daraus wird später das Spülen) | B-188, B-191 |
| 13 | Erst mehr Sushi-Sorten (Gurke, Avocado), dann Upgrades, dann das Inventar, und Version 0.5.0 gleich nach dem Feinschliff? (Vorschlag: ja) | Etappe 4, Sprint 6 bis 8 |
| 14 | Was verstehst du unter Upgrades: besseres Werkzeug, mehr Ablageplatz, dritter Hocker, Deko? | Sprint 7 |
| 4 | Erscheint am iPhone das Nigiri-Symbol statt eines „C", und welche iOS-Version läuft dort? | B-099, B-098 |
| 5 | Was soll gelten, falls ein frei stehendes App-Symbol nicht geht (E-030)? | B-097 |
| 6 | Vor Phase 2: Bleibt das Kühlhaus im ersten Restaurant klein, ist besseres Werkzeug dort erlaubt, heißt „mieten" einmal bezahlen, und lässt sich das Brettchen schon dort vergrößern? | B-041, B-046, B-056, B-142 |
| 7 | Nach dem Bedienen gleich Speichern, damit Pfötchen und Vorräte beim Schließen bleiben? (Vorschlag des Leads) | B-027, B-028 |

## Sprint 4: Rest

### B-162 Das Maki bekommt Lachsstreifen
- Art: Feature
- Bereich: je ein Auftrag an design, gameplay (Regeln, Ansicht) und grafik, soweit nötig
- Status: erledigt (v0.4.0), vom Stakeholder abgenommen (E-061)
- Herkunft: E-055, E-057
- Hängt ab von: nichts
- Akzeptanzkriterien:
  - Der Spieler legt eine Lachsscheibe vor die Matte, teilt sie mit einem Längsschnitt in zwei Streifen und schiebt beide in einem Zug auf den Reis.
  - Eine Rolle verbraucht 1 statt 2 Scheiben Lachs. Er urteilt am Probierstand.

## Sprint 5: Bedienen

**Ziel:** Du bedienst deine Gäste auf eigenen Tellern, wirst Übriges mit einem Zug los und siehst, wie sie sich freuen.

**Testplan:** Stufe 1, ein Probierstand je Etappe. Vorschlag: Der Sprint endet nach Etappe 3 mit v0.5.0 (mit Etappe 4 erst danach, falls er das Inventar vorziehen will).
Vorlage ist Design 2.7 und 2.9, was wegfällt steht in 2.10. Zahlen dort sind Vorschläge des Teams, außer sie tragen eine E-Nummer.

### Etappe 1: Bedienen (gebaut, Probierstand 0.5.0-probe.1, abgenommen bis auf E-065 und E-066, E-067)

Wandert am Sprintende ins Archiv: B-103 Vertrag, B-104 Daten, B-015 Regeln, B-018 Ansicht, B-140 Modelle, B-016 Geldanzeige, B-019 Verbinden.
Servierbrett, Teller in der Mitte und die Ausnahme beim Abwinken daraus ersetzt Etappe 2.

### Etappe 2: Ohne Teller

Gebaut, abgenommen (E-081), Probierstand 0.5.0-probe.2. B-171 bis B-177 stehen im Archiv.

### Etappe 3: Feinschliff am Bedienen (als Nächstes, startklar)

**Ziel:** Reis, Wegwerfen, Abräumen und Kassieren liegen gut in der Hand, und deine Gäste freuen sich sichtbar.

Reihenfolge: B-188 (zuerst nur das Design-Dokument), B-187, B-188 (Daten); dann B-189 bis B-192; zuletzt B-193.
Offen ist nur Frage 12; ohne andere Antwort wird der Vorschlag gebaut.

### B-187 Vertrag: Feinschliff am Bedienen
- Art: Aufräumen
- Bereich: architektur
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: E-077 bis E-081
- Hängt ab von: Design-Teil von B-188
- Akzeptanzkriterien:
  - Nach App-Wechsel oder Anruf sitzt dasselbe Tier auf demselben Hocker, und saubere wie benutzte Teller sind, wo sie waren.
  - Vertrag für Reis ablegen und verstreichen, Wegwerfen ohne Eimer, Ort für benutzte Teller, Gast-Rückmeldung und zufällige Tiere steht; was Eimer und Reis direkt betraf, fällt weg (neue Entscheidung zu 0016).

### B-188 Design und Daten: Feinschliff am Bedienen
- Art: Feature
- Bereich: design (`docs/game-design.md`, `game/content/`)
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: E-077 bis E-081
- Hängt ab von: nichts (Daten: B-187)
- Akzeptanzkriterien:
  - Beim Maki holt der Spieler wie vor Etappe 2 Reis von links, legt ihn ab und verstreicht ihn (E-080, nimmt E-068 zurück).
  - Ziehen unten über den Rand der Arbeitsfläche hinaus wirft weg; normales Herumschieben löst nichts aus.
  - Festgelegt ist, wann ein Gast welches freundliche Smiley zeigt (Vorschlag: nach dem Essen, je nach Qualität), ohne traurige oder strafende.
  - Welches Tier auf welchem Hocker sitzt, ist Zufall (E-081); nie zwei gleiche nebeneinander (Vorschlag).
  - Ort der benutzten Teller (Frage 12) verdeckt keine Schüssel und ist auch auf sehr niedrigen Bildschirmen gut zu greifen.
  - „Inhalte prüfen" läuft durch.

### B-189 Regeln: Reis, Wegwerfen, Teller, Kassieren, Tiere
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: E-077 bis E-081
- Hängt ab von: B-187, B-188
- Akzeptanzkriterien:
  - Beim Maki muss der Reis erst abgelegt sein, bevor der Spieler ihn verstreicht.
  - Fertiges, Angefangenes und Schüsselinhalt verschwinden nur, wenn unten über dem Rand losgelassen wird; zurückziehen bricht ab.
  - Ein Tipp auf den Gast oder auf seinen Teller kassiert, genau einmal.
  - Der benutzte Teller kommt an seinen eigenen Ort; danach kommt der nächste Gast. Saubere Teller gehen nicht aus.
  - Neue Gäste sitzen mal links, mal rechts; Katze ist nicht immer links.

### B-190 Ansicht: Feinschliff am Bedienen
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: E-077 bis E-081, Spieltest Etappe 2
- Hängt ab von: B-187, B-188; Modelle aus B-191 (bis dahin Platzhalter)
- Akzeptanzkriterien:
  - Der Spieler sieht den Reisklumpen vom Finger aufs Blatt wandern und beim Streichen breiter werden.
  - Kein Mülleimer im Bild; vor dem Loslassen ist zu sehen, dass es gleich wegfliegt.
  - Über dem Kopf des Gasts erscheint eine Sprechblase mit Smiley.
  - Das Prachtstück leuchtet deutlich kräftiger, mit kleinem Funkeneffekt (E-077).
  - Die Hilfe-Hand zeigt Reis, Wegwerfen und Abräumen; im vollsten Bild höchstens 150 Zeichenaufrufe.

### B-191 Modelle: Tellerwanne, Smileys, Funken; Eimer weg
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: E-077, E-078, E-080
- Hängt ab von: Design-Teil von B-188
- Akzeptanzkriterien:
  - Der Spieler erkennt am Handy den Ort für benutzte Teller (Vorschlag: kleine Wanne) und darin liegende Teller.
  - Smiley und Funken sind klein am Handy gut zu erkennen; Augen und Mund der Gäste bleiben frei.
  - Die Eimer-Modelle `muell` und `muell-offen` sind entfernt.

### B-192 Oberfläche: nichts liegt übereinander
- Art: Fehler
- Bereich: ui
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: Spieltest Etappe 2
- Hängt ab von: B-188
- Akzeptanzkriterien:
  - Nach dem ersten Nigiri liegen Hilfe-Hand und Blüten nicht übereinander (Anteil der Hand: B-190).
  - Die Blüten über dem Maki stoßen weder an Tellerstapel noch an Sprechblasen.

### B-193 Verbinden und Spieltest: Feinschliff
- Art: Feature
- Bereich: engine
- Status: als Nächstes (Sprint 5, Etappe 3), startklar
- Herkunft: E-077 bis E-081
- Hängt ab von: B-189 bis B-192
- Akzeptanzkriterien:
  - Am Probierstand: Maki mit abgelegtem Reis, Wegwerfen nach unten, Kassieren am Teller, Abräumen in die Wanne, Smiley.
  - Ein automatischer Lauf spielt diesen Weg mit Berührungen durch, auch auf sehr niedrigem Bildschirm; Herumziehen wirft nichts weg.
  - Er wird gefragt, ob das Wegwerfen am Handy sicher ist und nie aus Versehen passiert.

### Etappe 4: Inventar mit Anzahlen und Nachkaufen

Bestätigt (E-076), Design 2.9. Vorschlag des product-owner: nicht mehr in Sprint 5, sondern nach seiner Reihenfolge (E-081, Frage 13) als eigener Sprint; dann endet Sprint 5 nach Etappe 3 mit v0.5.0.

### B-178 Vertrag: Bestand und Nachkaufen
- Art: Aufräumen
- Bereich: architektur
- Status: offen
- Herkunft: E-072, E-074, Design 2.9
- Hängt ab von: Etappe 3
- Akzeptanzkriterien:
  - Nach App-Wechsel oder Anruf stimmen Bestand, Schüsseln und Geld wie vorher.
  - Startmengen, Fassungsvermögen, Verbrauch und Preise sind Datenfelder.

### B-179 Daten: Mengen und Preise
- Art: Feature
- Bereich: design (`game/content/`)
- Status: offen
- Herkunft: E-072, E-073, E-075, Design 2.9
- Hängt ab von: B-178
- Akzeptanzkriterien:
  - Am Anfang 4 Packungen Nori zu 4 Blättern, 2 Filets Lachs, 100 Portionen Reis.
  - Ein Nigiri braucht 1 Portion Reis, eine Rolle 3; die Schüssel fasst 50.
  - „Inhalte prüfen" läuft durch.

### B-180 Regeln: Bestand und Nachkaufen
- Art: Feature
- Bereich: gameplay (`game/src/gameplay/`)
- Status: offen
- Herkunft: E-072, E-075, Design 2.9
- Hängt ab von: B-178, B-179
- Akzeptanzkriterien:
  - Jedes Holen verringert den Bestand; Weggeworfenes kommt nicht zurück.
  - Der Spieler kauft je Zutat mit einem Tipp für Pfotentaler nach; ist nichts mehr da und reicht das Geld nicht, gibt es eine Einheit aufs Haus.

### B-181 Ansicht: Regal zeigt den Bestand
- Art: Feature
- Bereich: gameplay (`game/src/ansicht/`)
- Status: offen
- Herkunft: E-072, E-074
- Hängt ab von: B-178, B-179; Modelle aus B-182
- Akzeptanzkriterien:
  - Im Regal liegt zählbar, was da ist, mit Zahl; ein leeres Brett zeigt 0, nichts blinkt.
  - Ein Tipp aufs Preisschild lässt die Ware ins Regal ploppen.

### B-182 Modelle: Vorräte und Schilder
- Art: Feature
- Bereich: grafik (`game/assets/`)
- Status: offen
- Herkunft: E-074
- Hängt ab von: B-179
- Akzeptanzkriterien:
  - Der Spieler erkennt Lachsfilet, Nori-Packung und Reis im offenen Zuber; die unklaren Reissäcke sind weg.
  - Zahl- und Preisschilder sind am Handy lesbar.

### B-183 Oberfläche: Geldanzeige beim Nachkaufen (nur falls nötig)
- Art: Feature
- Bereich: ui
- Status: offen
- Herkunft: E-072, Design 2.9
- Hängt ab von: B-178
- Akzeptanzkriterien:
  - Beim Nachkaufen zählt der Geldstand sichtbar herunter.

### B-184 Verbinden und Spieltest: Inventar
- Art: Feature
- Bereich: engine
- Status: offen
- Herkunft: E-072, E-074
- Hängt ab von: B-180 bis B-183
- Akzeptanzkriterien:
  - Ein automatischer Lauf holt, verbraucht, leert den Lachs und kauft nach, auch ohne Geld.
  - Er wird gefragt, ob sich das Nachkaufen wie Mangel oder lästiger Extraweg anfühlt (Design 6).

## Reihenfolge nach Sprint 5 (Vorschlag, folgt E-081)

1. **Sprint 6, mehr Sushi-Sorten:** B-155, B-158, B-157 (Tabelle unten).
2. **Sprint 7, Upgrades:** Kandidaten B-041 Ausrüstung, B-142 Ablage aufwerten, B-069 dritter Hocker, B-043 Deko. Erst klären, was er meint (Frage 14); B-069 braucht vorher die Sicht B-034.
3. **Sprint 8, Inventar mit Nachkaufen:** B-178 bis B-184 (oben als Etappe 4). Ist fertig entworfen und kann vorrücken, falls Frage 14 länger offen bleibt.

## Sprint 6: mehr Sushi-Sorten (Vorschlag)

Wird zu Sprintbeginn je Rolle geschnitten. Bestand im Regal für Gurke und Avocado kommt erst mit dem Inventar.

| ID | Titel | Bereich | Ein Satz | Herkunft |
|---|---|---|---|---|
| B-155 | Gurke und Avocado | design, gameplay, grafik | Du holst und schneidest Gurke und Avocado und machst daraus eigene Maki-Sorten; mit dem Inventar haben beide ihren Bestand im Regal. | E-051, E-072 |
| B-158 | Gäste wünschen bestimmte Sorten | design, gameplay | Die Sprechblase zeigt, welche Maki-Sorte der Gast möchte; das bleibt der häufigere Fall. | E-051 |
| B-157 | Wunsch nur „Maki" mit Bonus | design, gameplay | Verschiedene Sorten bringen dann 15 % mehr Trinkgeld für Abwechslung (Zahl ist Vorschlag). | E-051, Design 2.7 |

## Danach in Phase 1

B-027 und B-028 direkt nach Sprint 5 ist ein Vorschlag des Leads (Frage 7), ob vor oder mit Sprint 6, entscheidet sich mit seiner Antwort; vor der Veröffentlichung Prüfstufe 3.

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
| B-068 | Sitzregel für ein drittes Tier | design | Zufällig (E-081), nie zwei gleiche nebeneinander; baut auf B-188 auf. | B-017 |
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
| B-194 | Mehr Tiere mit mehr Vorlieben (E-081) | Nach Sorten, Upgrades und Inventar; Vorlieben ohne Strafe. Verwandt: B-017, B-054. | B-017, B-158 |
| B-163 | Avatar mit Level oben links, Wahl des Sushi-Chefs (E-060) | Aus vorgefertigten Tier-Avataren; kommt, sobald es Erfahrung gibt. | B-040 |
| B-164 | Abkassieren als gemütliches Minispiel (E-058) | Ersetzt den einfachen Tipp; ohne Druck. | B-015 |
| B-159 | Ingwer, Wasabi, Sojasauce rüberreichen (E-051) | Beim Bedienen dazureichen; wann und wie ist offen. | B-015 |
| B-170 | Paprika und weitere Zutaten (E-051) | Wie Gurke und Avocado. | B-155 |
| B-165 | Nähere Sicht beim Schneiden (Team, Sprint 4) | Nur falls er die Rolle zu klein findet. | |
| B-166 | Fassungen der Rolle je Note (Design 2.5) | Reisrand und konische Rolle; bei jeder Note schön. | |
| B-186 | Geschirr-Inventar: Teller und Gläser (E-065) | Start mit wenigen, z. B. 4 Tellern; mehr kaufen oder spülen. Im selben Inventar wie die Zutaten; noch ohne Phase. | B-180 |
| B-185 | Spül-Minispiel in der Küche (E-065) | „Vielleicht"; ohne Druck, noch ohne Phase. | B-186 |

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
| B-036 | Kühlhaus und Vorräte (E-008, E-016) | Anfangs wenig Platz; man kauft nur, was hineinpasst; nichts verdirbt (wegwerfen nur selbst, E-069). Baut auf dem Inventar aus B-180 auf. | B-034 |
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
