# 0007 Jedes Modell ist ein Netz, alle Modelle teilen sich ein Material

- Datum: 2026-12-31
- Status: gültig, umgesetzt mit B-003 am 2026-12-31. Ersetzt in [0003](0003-inhalte-als-json.md) die Folge „Je Farbe und Modell entsteht ein Zeichenaufruf"
- Entschieden von: architekt

## Kontext

Vor dieser Entscheidung entstand je Modell und Farbe ein eigenes Netz. Jedes Netz wird dreimal gezeichnet: im Bild, in der Spiegelung und im Schatten.
Die Referenzszene mit zwei Gästen lag mit 144 Zeichenaufrufen schon knapp unter der Grenze von 150.
Das Restaurant beginnt mit zwei Hockern, wächst später aber weit darüber hinaus (E-018). Ein Gast allein kostete 15 bis 18 Aufrufe.

B-003 wollte ursprünglich Netze gleicher Farbe zusammenfassen, Unterseiten weglassen und ebene Flächen verschmelzen. Vor der Umsetzung gemessen in einer Wegwerfkopie, Szene `stil-referenz`:

| Variante | Zeichenaufrufe | Dreiecke |
|---|---|---|
| vorher, zwei Gäste | 144 | 146.272 |
| vorher, mit einem zweiten Frosch als drittem Gast | 159 | 155.416 |
| ebene Flächen verschmolzen, dritter Gast | 159 | 92.020 |
| dazu Wand, Vorhang und Theke je Farbe zusammengefasst, dritter Gast | 153 | 92.020 |
| **ein Netz je Modell, Flächen verschmolzen, zwei Gäste** | **51** | **34.924** |
| **ebenso, dritter Gast** | **54** | **37.414** |
| vorher, zehn weitere Gäste, jeder mit Teller und Sushi | 564 | 616.792 |
| **ein Netz je Modell, ebenso** | **141** | **170.764** |
| **ebenso, ohne Spiegelung** | **98** | **113.846** |

In den Zeilen 3 und 4 blieben die Farben mit Glanzwölbung unverschmolzen, in den fett gedruckten Zeilen sind auch sie verschmolzen.

## Entscheidung

- `baueModell` erzeugt **ein** Netz je Modell. Farbe, Rauheit, Metall, Leuchten und Glanzwölbung stehen in den Eckpunkten.
- Alle Modelle benutzen dasselbe Material aus `grafik`. Es liest diese Werte aus den Eckpunkten.
- Benachbarte Flächen gleicher Farbe und Richtung werden zu Rechtecken verschmolzen.
- Die Glanzwölbung steht in der Palette (Feld `woelbung`), weil `engine` sie in die Eckpunkte schreibt.

## Alternativen

- **Nur Netze gleicher Farbe zusammenfassen:** Spart zu wenig (Tabelle) und nur bei Dingen, die sich nie bewegen.
  Außerdem verändert es das Bild: Die Wölbung rechnet ab der Mitte des Modells. Zusammengefasst rechnet sie ab der Mitte der Szene, der Vorhang sah dadurch sichtbar anders aus.
- **Unterseiten weglassen:** Nach dem Verschmelzen nur noch 2.532 von 37.414 Dreiecken. Der Schatten wird aus den Rückseiten berechnet, dort fehlen sie dann. Lohnt nicht.
- **Gleiche Modelle in einem Aufruf zeichnen (Instanzen):** Hilft erst bei vielen gleichen Möbeln. Bleibt für Phase 3 möglich.

## Folgen

Nach der Umsetzung gemessen mit dem Bild-Befehl:

| Szene | Zeichenaufrufe | Dreiecke |
|---|---|---|
| `stil-referenz` | 51 (vorher 144) | 34.924 (vorher 146.272) |
| `beispiel` | 30 | 5.800 |

- Faustregel: 15 Aufrufe fest, dazu 3 je sichtbarem Modell, ohne Spiegelung 2. Unter die Grenze von 150 passen damit rund 45 Modelle.
- Die Zahl der Farben je Modell kostet keine Aufrufe mehr. Die Grenze von 6 Farben ist nur noch eine Stilfrage des technical-artist.
- Die Tagstimmung wird einfacher: Ein Szenen-Eintrag kann eine zweite Farbe für den Tag in seine Eckpunkte schreiben, ein gemeinsamer Regler blendet über.
- Schwieriger: Soll nur ein einzelner Gegenstand aufleuchten, braucht er eine eigene Kopie des Materials.
- Belegt: `stil-referenz` sieht aus wie vorher. Von rund 1,3 Mio. Bildpunkten weichen 112 um mehr als 3 von 255 Stufen ab, 16 um mehr als 30. Es sind verschobene Kantenglättungen, keine Löcher.
- **Bekannt, Risse:** Wo die Ecke eines Rechtecks auf die Kante eines größeren trifft (T-Stoß), entstehen schwache Risse, am häufigsten bei `teller` und `gurken-maki`.
  Bei fester Kamera sind sie unsichtbar, in Bewegung laut code-reviewer wahrscheinlich nicht auffällig.
- **Bekannt, Aufbauzeit:** Der erste Aufbau der Szene dauert einmalig etwa doppelt so lang, in Chrome 43 bis 50 ms statt 20 bis 25 ms. Für Phase 1 ist das kein Problem.
- **Nicht belegt:** die Geschwindigkeit auf dem Handy, und ob die Risse dort in Bewegung auffallen.
- Überholt wäre die Entscheidung, wenn Oberflächen gemalte Bilder oder Durchsichtigkeit brauchen. Dafür kommt dann ein zweites Material dazu.
