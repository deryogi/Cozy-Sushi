# 0003 Modelle und Inhalte als JSON mit geprüftem Schema

- Datum: 2026-12-31
- Status: gültig, in zwei Punkten abgelöst: Zeichenaufrufe je Farbe durch [0007](0007-ein-netz-je-modell.md), Maßgeblichkeit der Modelldateien durch [0010](0010-modelle-aus-dem-erzeuger.md)
- Entschieden von: architekt

## Kontext

Agenten sehen beim Schreiben kein Bild und haben kein Zeichenprogramm. Modelle, Rezepte und Zahlenwerte müssen Textdateien sein,
deren Änderungen im Review lesbar sind. Fehler darin sollen vor dem Spielen auffallen.

## Entscheidung

- Alle Inhalte sind JSON-Dateien unter `game/content/` und `game/assets/`.
- Ein Voxel-Modell ist ein Bauplan aus Textzeilen: Schicht für Schicht von unten nach oben, ein Zeichen je Voxel.
- Farben stehen nur in `game/assets/palette.json`, samt Glanz und Leuchten. Modelle nennen Farbnamen.
- Die Schemata stehen als `zod`-Definitionen in `game/src/schema/`. Daraus entstehen auch die TypeScript-Typen, es gibt keine zweite Beschreibung.
- `npm --prefix game run inhalte` prüft Schemata und Verweise zwischen den Dateien. Der Build bricht bei Fehlern ab.

## Alternativen

- **Modelle aus MagicaVoxel (`.vox`):** Binärdateien, im Review nicht lesbar, von Agenten nicht zu schreiben.
- **Modelle als Code:** Kürzer bei runden Formen, vermischt aber Inhalt und Programm.
  Ein Agent darf sich die JSON-Datei mit einem Wegwerf-Skript erzeugen. Maßgeblich ist die Datei.
- **JSON Schema mit `ajv`:** Verbreiteter Standard, verlangt aber getrennt gepflegte Typen.

## Folgen

- Jeder Inhalt lässt sich ohne Programmierkenntnis lesen und ändern (Beleg: `belege/0003-modell-beispiel.png`).
- Große Modelle ergeben lange Dateien. Deshalb gilt eine Obergrenze von 96 Voxeln je Kante.
- Je Farbe und Modell entsteht ein Zeichenaufruf. Zu viele davon bremsen das Handy. Dann fasst der engine-entwickler Netze zusammen, die Dateien bleiben gleich.
- `zod` ist auch im ausgelieferten Spiel enthalten, weil es den Spielstand prüft.
