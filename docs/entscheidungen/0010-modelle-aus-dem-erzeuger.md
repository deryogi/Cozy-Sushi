# 0010 Modelle entstehen im Erzeuger, nicht von Hand

- Datum: 2026-12-31
- Status: gültig. Löst in [0003](0003-inhalte-als-json.md) unter „Alternativen, Modelle als Code" den Satz „Maßgeblich ist die Datei" ab
- Entschieden von: architekt, auf Grundlage der Arbeitsweise des technical-artist

## Kontext

0003 erlaubt ein Wegwerf-Skript zum Erzeugen von Modellen und erklärt die JSON-Datei für maßgeblich.
Der technical-artist hat das Skript behalten: `game/assets/erzeuger/baue-modelle.mjs`. Wer jetzt eine Modelldatei von Hand ändert, verliert die Änderung beim nächsten Lauf.

## Entscheidung

Für jedes Modell, das im Erzeuger steht, ist der Erzeuger maßgeblich. Seine JSON-Datei wird nie von Hand geändert.
Das Spiel liest weiterhin nur die JSON-Dateien. Beides wird zusammen committet.

## Alternativen

- **Erzeuger wegwerfen:** Runde Formen ließen sich dann nur Zeile für Zeile ändern.
- **Modelle erst beim Bauen erzeugen:** Änderungen am Modell wären im Review nicht mehr zu sehen.

## Folgen

- Formen lassen sich über Maße ändern statt über Textzeilen.
- Geprüft am 2026-12-31: Ein Lauf des Erzeugers ergibt genau die vorhandenen Dateien. Einen Test, der das dauerhaft prüft, gibt es noch nicht.
- Die Modelle `beispiel-*` stehen nicht im Erzeuger. Für sie gilt weiter die Datei.
- Nachtrag 2027-01-01 (B-135): Auch `hilfe-hand` steht nicht im Erzeuger. Das Modell ist eine einzige, von Hand gezeichnete Lage, maßgeblich ist die Datei.
