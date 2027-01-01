# Sprint 5, Etappe 1: Daten und Aufträge fürs Bedienen (B-103)

Vorlage des Architekten. Der Vertrag steht in [architektur-bedienen.md](../architektur-bedienen.md), die Gründe in [0015](../entscheidungen/0015-gaeste-und-geld-im-spielstand.md).
Die Daten unten bestehen das Schema und „Inhalte prüfen" auf dem Stand dieses Zweigs.

## `game/content/balancing/balancing.json`

**`gaeste` ganz ersetzen.** Es entfallen `karte`, `neuerGastNach` als einzelne Zahl, `reaktion` (jetzt `freuen`) und `gehen` (jetzt `winken` und `hinausgehen`).

```json
"gaeste": {
  "hocker": [{ "brett": [-20, 46] }, { "brett": [20, 46] }],
  "arten": ["gast-katze", "gast-frosch"],
  "ersterGastNach": 0.5,
  "eingangAbstand": 1,
  "hereinkommen": 2,
  "hinsetzen": 0.5,
  "schritt": 0.5,
  "ersterNachbarNach": 1,
  "neuerGastNach": { "von": 5, "bis": 15 },
  "ersteBestellungen": [
    [{ "rezept": "lachs-nigiri", "stuecke": 2 }],
    [{ "rezept": "lachs-maki", "stuecke": 2 }]
  ],
  "bestellungen": [
    [{ "rezept": "lachs-nigiri", "stuecke": 1 }, { "rezept": "lachs-maki", "stuecke": 2 }],
    [{ "rezept": "lachs-nigiri", "stuecke": 1 }, { "rezept": "lachs-maki", "stuecke": 3 }],
    [{ "rezept": "lachs-nigiri", "stuecke": 1 }, { "rezept": "lachs-maki", "stuecke": 4 }],
    [{ "rezept": "lachs-nigiri", "stuecke": 2 }, { "rezept": "lachs-maki", "stuecke": 2 }],
    [{ "rezept": "lachs-maki", "stuecke": 2 }],
    [{ "rezept": "lachs-maki", "stuecke": 3 }],
    [{ "rezept": "lachs-maki", "stuecke": 4 }],
    [{ "rezept": "lachs-nigiri", "stuecke": 2 }]
  ],
  "hinuebergleiten": 0.6,
  "essen": 3,
  "freuen": 1.5,
  "falsches": { "hoechstens": 2, "anteil": { "von": 10, "bis": 30 }, "blockade": 10 },
  "winken": 0.5,
  "hinausgehen": 2,
  "servierbrett": {
    "modell": "servierbrett",
    "breite": 30,
    "hoehe": 16,
    "plaetze": [
      { "sushi": "nigiri", "stuecke": [[-7, 4], [-7, -4]] },
      { "sushi": "maki", "stuecke": [[4, 3.5], [11, 3.5], [4, -3.5], [11, -3.5], [-3, 3.5], [-3, -3.5]] }
    ],
    "schale": { "modell": "zahlschale", "ort": [0, 3] }
  },
  "abkassieren": { "breite": 32, "bis": 97, "tippweg": 5 }
}
```

**Neu daneben `geld`, `qualitaetsstufen` ersetzen:**

```json
"geld": { "sockel": 90, "trinkgeld": { "wuensche": 10, "zufall": { "von": 0, "bis": 10 } } },
"qualitaetsstufen": [
  { "id": "hausgemacht", "ab": 0, "blueten": 1, "trinkgeld": 0 },
  { "id": "schoener-teller", "ab": 70, "blueten": 2, "trinkgeld": 5 },
  { "id": "prachtstueck", "ab": 90, "blueten": 3, "trinkgeld": 10 }
]
```

**In `gesten` und `bewegung` ergänzen:**

```json
"gesten": { "servierenMitte": 10 },
"bewegung": { "abwinken": 0.5, "geldFlug": 0.6, "betragStehen": 1 }
```

## Rezepte und Texte

In `ergibt` der beiden Rezepte ergänzen, die übrigen Felder bleiben:

```json
"lachs-nigiri": { "bild": "bild-lachs-nigiri", "grundpreis": 40 },
"lachs-maki": { "bild": "bild-lachs-maki", "grundpreis": 10 }
```

Neue Texte braucht Etappe 1 nicht: Sprechblase, Zahlschale und Geldanzeige zeigen nur Bilder und Zahlen.

## Zahlen, die der game-designer bestätigt

| Zahl | Platzhalter | Grund |
|---|---|---|
| `brett` | (±20, 46) | 30 × 16, hinten bündig mit der Theke, reicht bis y = 38 |
| Orte auf dem Brett | Nigiri links hintereinander, Maki rechts | Nigiri und vier Maki sind zusammen 28 breit. Die letzten zwei Maki-Orte liegen auf der Nigiri-Seite. Gebraucht werden sie nur, wenn dort kein Nigiri liegt |
| `schale.ort` | (0, 3) | ergibt y = 49 |
| `abkassieren.bis` | 97 | Kopf bei y = 81 (gerechnet für beide Tiere), 2 Abstand, 14 Sprechblase |
| `tippweg` | 5 | eigener Wert, damit er sich nicht mit dem Mindestweg beim Ablegen ändert |

## Reihenfolge: der Faden zuerst

1. **game-designer:** Daten übernehmen. Danach ist alles andere baubar.
2. **Faden, gleichzeitig:** gameplay (Regeln), gameplay (Ansicht), technical-artist, ui und engine, jeweils nur der Teil „Faden" unten. Der technical-artist liefert als Erstes `bild-pfoetchen`, denn darauf wartet die ui, dann `erzeugeSprechblase`.
3. **engine führt zusammen.** Der Lead sieht im Spiel: Die Katze bestellt, du schiebst ein Nigiri hinüber, sie isst, nach dem zweiten möchte sie zahlen, ein Tipp, die Pfötchen zählen hoch, sie hoppelt hinaus, eine neue kommt. Roh genügt.
4. **Füllen, gleichzeitig:** jeweils der Teil „Danach".
5. **engine:** Spieltest und „Inhalte prüfen" vollständig.

Nach dem Zusammenführen dieses Zweigs übersetzen nicht: in `gameplay` `spiel.ts`, `neuer-spielstand.ts` und zwei Tests, in `ansicht` `ablage.ts`, `proben.probe.ts` und fünf Tests, in `grafik` `theke.test.ts`. Bis Schritt 1 lädt außerdem das ganze Spiel nicht, weil die Daten noch das alte Schema haben.

## Aufträge je Rolle

### game-designer (B-104)

Übernimm die Daten von oben und bestätige oder ändere die Zahlen der Tabelle. Prüfe mit `npm --prefix game run inhalte`: Gemeldet werden nur die noch fehlenden Bilder und Modelle. Im Design-Dokument 2.7 stimmt der Satz nicht mehr, dass die Werte zu Bestellungen, Essen und Gehen in `balancing.json` noch fehlen: Nenne dort `gaeste` und `geld`. Dass Tests anderer Module danach rot sind, ist erwartet.

### gameplay-entwickler, Regeln (B-015)

Lies `docs/architektur-bedienen.md` bis einschließlich „Preis und Trinkgeld". **Faden:** `neuerSpielstand` mit den neuen Feldern: Platz 0 mit `gastIn` = `ersterGastNach`, alle anderen null, alles Übrige 0, null oder false. Den Zufall als eigene Datei. Die Uhr der Gäste in `vergehen` von Zeitpunkt zu Zeitpunkt, samt Eingang. Servieren vom Teller und von der Ablage, zunächst nur Bestelltes: Wer bekommt es, wie viele, `gezogen.stuecke` und `ziel`. Essen, freuen, `zahlt` mit Preis und `trinkgeld: 0`, Abkassieren, Gehen, neuer Gast. **Danach:** falsches Essen mit Anteil, Blockade, Abwinken, `sitztFest`, Trinkgeld. Tests: `vergehen(200)` ergibt dieselben Ereignisse und denselben Stand wie 2000-mal `vergehen(0.1)`, auch mit Servieren dazwischen. Gleicher Zufallsstart und gleiche Eingaben ergeben dasselbe Spiel. Jeder Stand unterwegs besteht das Schema. `nie-erzeugen.test.ts` spielt mit Gästen, zählt jedes Stück von der Herstellung bis zum Gast und kommt nie in einen Stand, aus dem nichts mehr geht. Ein Tipp auf den Gast mitten im Handgriff und mitten im Übergang ändert nur Geld und Platz.

### gameplay-entwickler, Ansicht (B-018)

Lies `docs/architektur-bedienen.md`, „Was die Ansicht zeigt", und die Stilvorgabe, „Animation". Gearbeitet wird gegen von Hand geschriebene Stände, die Regeln brauchst du nicht. **Faden:** `zeigeGaeste(plaetze)` an der Bühne, aufgerufen aus dem Arbeitsplatz. Dazu `gehen` neben `kommen`: derselbe Weg rückwärts, `auftritt` und `zeigeAuftritt` bleiben für den Bild-Befehl. Servierbrett mit Stücken, das Hinübergleiten, `gezogen.stuecke` statt aller Stücke, `vorrat` am Finger, die Sprechblase, beim Zahlen Schale und Pfötchen-Bild. Solange Modelle fehlen, steht der gewohnte Platzhalter da. **Danach:** Leuchten und blasse Sprechblase, Freude nach Blüten mit Herzen, Kauen, Winken, `-satt` und `-winkt`, Preis und Trinkgeld nach dem Tipp, fliegende Pfötchen, die Hilfe-Hand nach Design 2.7 in ihrer neuen Reihenfolge (Abkassieren, Hinüberschieben, Ablegen, `sitztFest`, Zutaten). Tests: An jedem Hocker sitzt das Tier aus dem Spielstand, auch wenn es ein anderes ist als in `gaeste.arten`. Die Sprechblase liegt ganz im Tippbereich und verdeckt kein Gesicht. Im Spiegelbild fehlt sie. Bilder von jeder Zeile der Tabelle.

### technical-artist (B-140)

Die Namen sind Vertrag. Maße Breite × Höhe × Tiefe. Flache Bilder haben wie `hilfe-hand` genau eine Lage, Zeilen von oben nach unten.

| Modell | Maße | Was |
|---|---|---|
| `bild-pfoetchen` | höchstens 9 × 1 × 11 | Ein P mit doppeltem senkrechtem Strich, der wie beim Dollarzeichen oben und unten übersteht. Die ui zeichnet daraus die Geldanzeige, es muss auch 20 Pixel hoch lesbar sein |
| `bild-herz` | höchstens 7 × 1 × 7 | vor dem Trinkgeld, und einzeln beim Freuen |
| `bild-lachs-nigiri`, `bild-lachs-maki` | höchstens 9 × 1 × 6, als Umriss klar verschieden | Zeile in der Sprechblase |
| `servierbrett` | 30 × 2 × 16, Stücke stehen bei Höhe 2 | vor jedem sitzenden Gast, auf der Holzleiste |
| `zahlschale` | 12 × höchstens 5 × 8 | mit ein paar Münzen |
| `gast-katze-satt`, `gast-frosch-satt` | wie das Modell ohne Zusatz, gleicher Sitz | hält sich mit beiden Pfoten den Bauch, Augen zufrieden zu. Die Pfoten liegen so hoch, dass sie über der Theke zu sehen sind |
| `gast-katze-winkt`, `gast-frosch-winkt` | ebenso | eine Pfote neben dem Kopf erhoben, freundlich. Für den Abschied und fürs Abwinken, im Spiel wiegt sich die Figur dazu |

In `game/src/grafik/` dazu `erzeugeSprechblase(zeilen, leuchtet?)` und `erzeugeBild(modell)`, Typen in `docs/architektur-bedienen.md`. Flach, unbeleuchtet, nur eine Seite, ohne Schatten, wie die Hinweise. Die Ziffern 0 bis 9 zeichnest du im Code. Es passen zwei Zeilen hinein, auch dreistellige Beträge wie 124 über 30. Leuchten heißt ein heller Rand, kein Blinken. **Faden:** `bild-pfoetchen`, `erzeugeSprechblase` mit den beiden Sushi-Bildern, `servierbrett`, `zahlschale`. **Danach:** `bild-herz`, die vier Haltungen, `erzeugeBild`, Stilvorgabe. `theke.test.ts` vergleicht die Gäste mit `hocker[].karte`: Das ist jetzt `hocker[].brett`.

### ui-entwickler (B-016)

**Faden:** Oben rechts die Geldanzeige nach Design 5: das Zeichen aus dem Modell `bild-pfoetchen` als SVG und `stand.geld`, am Anfang 0, auf eigenem dunklem Grund wie in der Stilvorgabe. Nach `abkassiert` bleibt die alte Zahl `bewegung.geldFlug` lang stehen und zählt dann hoch. Kommt währenddessen noch ein `abkassiert`, zählt sie ohne Sprung zur neuen Summe weiter. Oben links und in der Mitte bleibt frei. Sie lässt jede Berührung durch. Wie es geht, steht in `docs/architektur.md`, „Was die Oberfläche zeigt". Vierstellige Beträge passen hinein. Ein Teil „Danach" entfällt. In `blueten.test.ts` und `oberflaeche-chrome.test.ts` stehen noch die alten Felder des Spielstands.

### engine-entwickler (B-019)

**Faden:** `leseFinger` bekommt als drittes Argument `zaehlt(ort)`, ohne Angabe gilt `inArbeitsflaeche`. Gefragt wird nur beim Aufsetzen, und nur, wenn gerade kein Finger zählt. `main.ts` nach dem Muster in `docs/architektur.md`: `zaehlt` aus `inArbeitsflaeche` und `kassierplatz`, kein `zeigeAuftritt` und keine eigene Bildzeit mehr. Tests: Ein Finger auf einem essenden Gast zählt nicht und sperrt niemanden. Auf einem zahlenden zählt er. Während eines Zugs wird er überhört, der Zug läuft weiter. **Danach:** „Inhalte prüfen" mit den Fehlern aus `docs/architektur-bedienen.md`, „Daten". Die neuen Modelle werden gesammelt: `ergibt.bild`, `servierbrett`, `schale`, die Haltungen und die festen Bilder. Der Spieltest mit Berührungen: von der leeren Theke bis zum neuen Gast nach dem Abkassieren, samt einem falschen Stück, einem Tipp zum Abkassieren mitten im Handgriff und einem App-Wechsel, während ein Gast isst. Welche Bestellung nach den ersten beiden kommt, liest der Test aus dem Spielstand und nimmt sie nicht an.
