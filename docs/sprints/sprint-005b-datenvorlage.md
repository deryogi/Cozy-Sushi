# Sprint 5, Etappe 2: Datenvorlage und Aufträge

Vertrag: [Entscheidung 0016](../entscheidungen/0016-fertig-ohne-teller-gaesteteller-und-muell.md), Abläufe in [architektur-bedienen.md](../architektur-bedienen.md), Typen in `game/src/schema/`. Was der Spieler erlebt: Design 2.4 bis 2.7, 2.10.

**Der Faden, für alle zuerst:** Teller hinstellen → Nigiri machen, es ist ohne Teller fertig → zum Gast schieben → kassieren → Teller abräumen → ein Rest und ein angefangenes Nigiri in den Müll. Danach Maki mit direktem Reis, dann der Rest.

**Reihenfolge**

1. Gleichzeitig: **B-172** Daten, **B-175** Modelle (zuerst grobe Fassungen aller fünf Namen), und von **B-177** nur „Inhalte prüfen".
2. Sobald B-172 im Sammelzweig ist, gleichzeitig: **B-173** Regeln, **B-174** Ansicht, **B-176** Oberfläche. Ansicht und Oberfläche testen mit handgeschriebenen Ständen und Ereignissen, sie warten nicht auf die Regeln.
3. Zusammenführen, dann **B-177** Verbinden und Spieltest.

`npm run typen` ist erst nach Schritt 3 wieder ganz grün. Bis dahin prüft jede Rolle die Zeilen ihres Ordners: `npx tsc | grep src/gameplay`.

## Werte für B-172

**`content/rezepte/*.json`, beide**
- Der Handgriff `anrichten` entfällt, ebenso `versatz` an jedem `ablegen`.
- Neu ist `fertig`, neben `handgriffe`.

**`lachs-nigiri.json`**
- `andruecken`: `aufbau` mit `nigiri` bei `[0, 10]`, `markierungen` `[[-10, 10], [10, 10]]`

```json
"fertig": { "stueck": "nigiri", "breite": 34, "hoehe": 16, "orte": [[0, 10]] }
```

**`lachs-maki.json`**
- `zutaten`: Reis `menge` 3. Das Werkstück `maki-bluete` entfällt.
- `reis-verteilen`: statt `haufen` steht dort `"klumpen": { "modell": "reishaeufchen", "breite": 12 }`

```json
"fertig": {
  "stueck": "lachs-maki", "breite": 11, "hoehe": 11,
  "orte": [[-5.75, -5.75], [5.75, -5.75], [-5.75, -17.25], [5.75, -17.25], [-5.75, 5.75], [5.75, 5.75], [-5.75, 17.25], [5.75, 17.25]]
}
```

Die Reihenfolge folgt den Vierteln des letzten Schnitts, je eines links und eines rechts.

**`content/balancing/balancing.json`**
- Es entfallen: `teller` (ganz oben), `gaeste.servierbrett`, `gaeste.hocker[].brett`, und aus `ablauf`: `bluetenAbstand`, `bluetenStehen`, `ablageHerein`, `tellerHinaus`.
- `gesten` bekommt `"fertigesGreifrand": 5`, `gaeste` bekommt `"nachAbraeumen": 1`.
- `bewegung` bekommt `"hereingleiten": 0.4, "bluetenAbstand": 0.3, "bluetenStehen": 1, "bluetenVerblassen": 0.6, "bluetenAbbruch": 0.2, "umrissAufleuchten": 0.5`.

```json
"versatz": { "ordentlich": 2, "eigenwillig": 4, "jeTipp": 0.25 }
"muell": { "modell": "muell", "offen": "muell-offen", "ort": [-6, -50], "fangbereich": 10 }
```

In `gaeste`:

```json
"hocker": [{ "teller": [-20, 45.5] }, { "teller": [20, 45.5] }]
"teller": {
  "modell": "gaesteteller", "benutzt": "gaesteteller-benutzt",
  "plaetze": [
    { "sushi": "nigiri", "stuecke": [[-3, 3.6], [-3, -3.6]] },
    { "sushi": "maki", "stuecke": [[7, 3.5], [7, -3.5], [0.5, -3.5], [-6, -3.5], [0.5, 3.5], [-6, 3.5]] }
  ],
  "schale": { "modell": "zahlschale", "ort": [0, 3.5] },
  "greifen": { "breite": 28, "von": 37, "bis": 60 },
  "fangbereich": 20
}
"stapel": { "modell": "tellerstapel", "ort": [0, 45.5], "greifen": { "breite": 16, "von": 37, "bis": 56 } }
```

**`content/zutaten.json`** bleibt. 50 Portionen je Schüssel und Packungen zu 4 Blättern kommen mit dem Inventar in Etappe 3.

## Aufträge

### B-172 Daten (game-designer, `game/content/balancing/`, `game/content/rezepte/`)

- **Zu tun:** die Werte oben eintragen. Nichts Altes stehen lassen, das Schema weist unbekannte Felder ab.
- **Braucht:** nichts.
- **Fertig, wenn** `npm run inhalte` kein Schema mehr beanstandet. Fehlende Modelle meldet es, bis B-175 da ist.

### B-173 Regeln (gameplay-entwickler, `game/src/gameplay/`)

- **Dateien:** `spiel.ts`, `servieren.ts`, `gaeste.ts`, `ablauf.ts`, `ablage.ts`, `qualitaet.ts`, `neuer-spielstand.ts`, `spielen.probe.ts`, neu `muell.ts` und `teller.ts`, dazu die Tests.
- **Faden zuerst:** wie oben, als ein Test in `faden.test.ts`.
- **Fertig, wenn:**
  1. Nach dem letzten Handgriff ist die Lage ohne vergangene Zeit `bereit`, und das Sushi lässt sich greifen.
  2. Ohne Teller nimmt kein Gast etwas an (`tellerFehlt`), ein neuer kommt erst nach dem Abräumen. Hinstellen und Abräumen gehen mitten im Handgriff und im Übergang.
  3. Reis wird aus der Schüssel direkt verstrichen, auch in mehreren Griffen. Es sind immer 3 Portionen. Der Weg bis zum Feld zählt nicht.
  4. Aus jedem Handgriff, aus `geholt` (auch halb geschnitten), vom Platz vor dem Chef, der Ablage und jeder Schüssel führt ein Zug in den Müll. Wird der Handgriff im selben Zug fertig, fällt nichts hinein.
  5. Die Sackgasse aus E-070 löst ein Zug.
  6. `nie-erzeugen.test.ts` spielt mit Tellern und Müll, Zeit in großen und kleinen Schritten ergibt dasselbe.

### B-174 Ansicht (gameplay-entwickler, `game/src/ansicht/`)

- **Dateien:** `tresen.ts`, `aufstellung.ts`, `lager.ts`, `bewegung.ts`, `ablage.ts`, `hilfe.ts`, `rueckmeldung.ts`, `maki.ts`, `fuehrungen.ts`, `arbeitsplatz.ts`, `schilder.ts`, `proben.probe.ts`, dazu die Tests.
- **Faden zuerst:** Teller da, Fertiges auf dem Lack, Stücke auf dem Teller, Müll offen und zu.
- **Fertig, wenn:**
  1. Teller, Umrisse, Stapel und Müll sind zu sehen wie in `architektur-bedienen.md`, „Was die Ansicht zeigt".
  2. Ablage, Tür und Zutatenreihe gleiten in Bildzeit herein, ohne dass ein schneller Griff springt.
  3. Der Klumpen sitzt unter dem Finger. Über dem Müll hängt alles daran, auch Angefangenes. „Trägt" der Finger, schwebt es schon vorher mit.
  4. Das Prachtstück selbst leuchtet, auch am Finger.
  5. Ruhende Stücke auf den Gästetellern sind je Sorte **ein** `InstancedMesh`. Das gestellte vollste Bild hat höchstens 150 Zeichenaufrufe (zuletzt 156).
  6. Die Hilfe-Hand folgt Design 2.7 und 2.9.
- **Braucht:** Modellnamen aus B-175, bis dahin Platzhalter.

### B-175 Modelle (technical-artist, `game/assets/`, `game/src/grafik/`, `docs/stilvorgabe.md`)

- **Neu:** `gaesteteller` und `gaesteteller-benutzt` (22 × 22 im Raum, quadratisch, mit ein paar Reiskörnern), `tellerstapel` (drei Teller, 16 × 16), `muell` und `muell-offen` (Holzeimer, 16 breit, im Bild 14 hoch, gleicher Standort).
- **Ändern:** `regal-reis` ohne die beiden Säcke.
- **Löschen:** `servierbrett` samt Erzeuger und Tests. `teller` braucht das Spiel nicht mehr, nur noch die Szene `stil-referenz`.
- **Fertig, wenn:** Unter jedem Ort aus `teller.plaetze` und unter der Schale ist der Teller eben. Halstuch darf verdeckt sein, Augen und Mund nicht. Frisch und benutzt, offen und zu sind auf 390 × 844 zu unterscheiden.
- **Tests anpassen:** `bedienen.test.ts`, `theke.test.ts` (`hocker[].teller`), `hinweise.test.ts`, `nigiri-modelle.test.ts`.

### B-176 Oberfläche (ui-entwickler, `game/src/ui/`, `game/content/texte/de.json`)

- **Nötig,** denn `blueten.ts` liest Felder, die es nicht mehr gibt.
- **Zu tun:** Blüten und Name laufen in Bildzeit ab `durchgangFertig`, Zeiten aus `bewegung`. Ort aus `fertig`: Blüten 6 %B über der Oberkante aller Stücke, Name 4 %B unter der Unterkante. Text `handgriff.anrichten` löschen.
- **Fertig, wenn:** Die erste Blüte ist im selben Bild da. Nimmt der Spieler das Sushi weg, laufen sie zu Ende, beginnt er Neues oder öffnet das Regal, sind sie nach 0,2 Sekunden weg. Nur mit `stand` und ohne Ereignis ist nichts zu sehen. Sie verdecken weder Sushi noch Teller.

### B-177 Verbinden und Spieltest (engine-entwickler, `game/src/main.ts`, `game/src/engine/`, `game/tools/`, vom Lead erweitert um `game/tests/`)

- **Gleich zu Anfang, „Inhalte prüfen"** (`tools/inhalte-lesen.ts` und seine Tests in `src/engine/`): Modelle aus `fertig.stueck`, `klumpen`, `gaeste.teller`, `gaeste.stapel`, `muell` statt `teller`, `haufen`, `servierbrett`. Die letzten vier Gruppen fürs Bedienen sind nötig. Bestellungen passen auf den Teller, gerechnet mit `tellerorte` in beiden Reihenfolgen. Die Prüfung gegen `teller.ort` entfällt.
- **Danach:** `main.ts` fragt `griffAmTresen` statt `kassierplatz`. `tests/spieler.ts` und die Browsertests spielen den neuen Ablauf.
- **Fertig, wenn:** Ein Browsertest spielt den Faden und die Sackgasse aus E-070 mit Berührungen, der volle Lauf ist einmal am Ende grün, Zeichenaufrufe höchstens 150.
- **Braucht:** B-173 bis B-176.

## Was gelöscht wird

Niemand lässt davon etwas als Übergang stehen, auch nicht in Tests.

| Weg | Wo |
|---|---|
| Handgriff `anrichten`, Werkstück `maki-bluete`, `haufen`, `versatz` am Handgriff, Zeile `versatz.anrichten` | Daten, `aufstellung.ts`, `maki.ts`, `fuehrungen.ts`, Tests |
| Abläufe `blueten`, `ablageHerein`, `tellerHinaus` und ihre Sperren | `ablauf.ts`, `spiel.ts`, `lager.ts`, `aufstellung.ts`, `bewegung.ts`, `blueten.ts`, `spieler.ts` |
| `vorDemChef.stufe`, `vorDemChef.blueten` | `qualitaet.ts`, `rueckmeldung.ts`, `blueten.ts` |
| Der runde Teller: `balancing.teller`, `vomTeller`, sein Leuchten, sein Platzhalter | `ablage.ts`, `spiel.ts`, `aufstellung.ts`, `rueckmeldung.ts`, `arbeitsplatz.ts` |
| Reis auf die Mitte legen: `haeufeAuf` | `spiel.ts`, `aufstellung.ts`, `spieler.ts` |
| `servierbrett`, `hocker[].brett`, das Brett, das mit dem Gast kommt und geht | `servieren.ts`, `tresen.ts`, `hilfe.ts`, `arbeitsplatz.ts`, Modelle |
| `sitztFest`, die Ausnahme beim Abwinken, der Fall „falsch" der Hilfe-Hand | `servieren.ts`, `hilfe.ts`, Tests |
| `kassierplatz` | `spiel.ts`, `main.ts`, Tests |
| `ablageWippt`, wenn niemand hungrig ist. `platzWippt` beim Aufsetzen auf Lachs in `frei` | `spiel.ts`, Tests |
| `gegeben.von: 'teller'`, heißt jetzt `'vorDemChef'` | Regeln, Ansicht, Tests |
