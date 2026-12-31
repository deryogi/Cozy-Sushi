# Architektur

> **Gültig seit dem Kickoff, 2026-12-31.** Gepflegt vom architekt.
> Dieses Dokument legt fest, wo was liegt, wer wo schreibt und wie gebaut und getestet wird. Alle Rollen richten sich danach.
> Was vereinbart, aber noch nicht gebaut ist, ist so gekennzeichnet.

## Technik

| Thema | Wahl | Entscheidung |
|---|---|---|
| Engine / Framework | three.js 0.188.0 mit `WebGLRenderer`, Oberfläche in HTML und CSS | [0001](entscheidungen/0001-browserspiel-mit-threejs.md) |
| Spiegelungen und Glow | Umgebungsbild, eine Spiegelfläche je Szene, Bloom | [0002](entscheidungen/0002-spiegelungen-und-glow.md) |
| Sprache | TypeScript 7, strenger Modus | [0001](entscheidungen/0001-browserspiel-mit-threejs.md) |
| Inhalte | JSON, geprüft mit `zod` | [0003](entscheidungen/0003-inhalte-als-json.md) |
| Testwerkzeug | Vitest, dazu Chrome ohne Bildschirm über playwright-core | [0004](entscheidungen/0004-werkzeuge-fuer-build-und-test.md) |
| Build | Vite, Ergebnis in `game/dist/` | [0004](entscheidungen/0004-werkzeuge-fuer-build-und-test.md) |
| Weg aufs Handy | GitHub Pages, Zweig `gh-pages` | [0005](entscheidungen/0005-weg-aufs-handy.md) |

Voraussetzungen: Node ab 22.18 und Chrome. Liegt Chrome nicht unter `/usr/bin/google-chrome`, den Pfad in `CHROME_PFAD` angeben.

## Befehle

Alle Befehle laufen per Kommandozeile ohne Bildschirm und werden im Wurzelordner des Repos eingegeben.

| Zweck | Befehl |
|---|---|
| Abhängigkeiten installieren | `npm --prefix game ci` |
| **Alles prüfen** (Tests, Build, Browsertest) | `npm --prefix game run pruefen` |
| Tests ausführen | `npm --prefix game test` |
| Browsertest gegen den letzten Build | `npm --prefix game run test:browser` |
| Nur Typen prüfen | `npm --prefix game run typen` |
| Inhalte prüfen (Schemata und Verweise) | `npm --prefix game run inhalte` |
| Spiel lokal starten | `npm --prefix game run dev` |
| Build erzeugen (prüft vorher Typen und Inhalte) | `npm --prefix game run build` |
| Fertigen Build lokal ansehen | `npm --prefix game run vorschau` |
| Modell als Bild rendern | `npm --prefix game run bild -- --modell <id>` |
| Szene als Bild rendern | `npm --prefix game run bild -- --szene <id>` |

Der Bild-Befehl kennt `--aus <datei.png>`, `--breite`, `--hoehe` und für Modelle `--drehung` und `--neigung` in Grad.
Ohne `--aus` landet das Bild in `/tmp/cozy-sushi/<id>.png`. Modelle sind 700 × 700 groß, Szenen 390 × 844, jeweils mit doppelter Pixeldichte.
Er nennt außerdem Zeichenaufrufe und Dreiecke. Das Bild benutzt Licht, Spiegelung und Glow des Spiels.

Der Browsertest legt sein Bild unter `/tmp/cozy-sushi/start.png` ab.

Den Befehl „Level prüfen" gibt es nicht: Das Spiel hat keine Level. An seine Stelle tritt „Inhalte prüfen".

## Module und Dateibereiche

Jeder Bereich gehört genau einer Rolle. Steht ein engerer Pfad in der Tabelle, gilt der engere.
Tests zu einem Modul liegen neben dem Code (`name.test.ts`) und gehören der Rolle des Moduls.

| Bereich | Pfad | Rolle | Darf abhängen von |
|---|---|---|---|
| Schemata | `game/src/schema/` | architekt | nichts |
| Engine | `game/src/engine/`, `game/src/main.ts`, `game/src/umgebung.d.ts` | engine-entwickler | Schemata |
| Grafik (Licht, Material, Effekte) | `game/src/grafik/` | technical-artist | Schemata, Engine |
| Klang | `game/src/klang/` | technical-artist | nichts |
| Gameplay (Regeln) | `game/src/gameplay/` | gameplay-entwickler | Schemata |
| Ansicht (3D-Darstellung des Spiels) | `game/src/ansicht/` | gameplay-entwickler | Schemata, Engine, Grafik, Klang, Gameplay |
| UI | `game/src/ui/`, `game/index.html` | ui-entwickler | Schemata, Engine, Gameplay (nur lesend) |
| Texte | `game/content/texte/` | ui-entwickler | Schemata |
| Rezepte und Zutaten | `game/content/rezepte/`, `game/content/zutaten.json` | game-designer | Schemata |
| Balancing-Daten | `game/content/balancing/` | game-designer | Schemata |
| Modelle, Szenen, Palette | `game/assets/` | technical-artist | Schemata |
| Werkzeuge | `game/tools/` | engine-entwickler | alles unter `game/src/` |
| Analyse | `game/tools/analyse/` | spielspass-analyst | Schemata, Gameplay, `game/tools/inhalte-lesen.ts` |
| Übergreifende Tests | `game/tests/` | qa-tester | alles |
| Test der Modulgrenzen | `game/tests/modulgrenzen.test.ts` | architekt | nichts |
| Projekt- und Build-Konfiguration | `game/package.json`, `game/package-lock.json`, `game/tsconfig.json`, `game/vite.config.ts`, `game/public/`, `.github/workflows/` | build-release | nichts |
| Hinweis im Spielordner | `game/README.md` | architekt | nichts |

- **`main.ts`** darf alle Module benutzen. Dort werden sie verbunden, Spielregeln stehen dort nicht.
- **Der Bereich „Level" ist gestrichen.** Phase 1 spielt an einer festen Theke. Räume und Einrichtung brauchen später ein eigenes Schema.
- **Ein neues Paket** braucht erst eine Entscheidung des architekt, dann trägt build-release es ein.
- Der Test der Modulgrenzen erzwingt die letzte Spalte für alles unter `game/src/`. Ändert sich die Tabelle, ändert sich der Test mit.

## Öffentliche Schnittstellen

Öffentlich ist nur, was die `index.ts` eines Moduls ausgibt. Kein Modul greift in die Dateien eines anderen.
Fachbegriffe heißen im Code wie im Design-Dokument, deutsch und ohne Umlaute (`handgriff`, `gaeste`).

### Gebaut

| Modul | Angebot | Zweck |
|---|---|---|
| schema | `Palette`, `Modell`, `Szene`, `Rezept`, `Handgriff`, `Zutaten`, `Balancing`, `Texte`, `Note`, `Ort`, `Inhalte` | Schema und gleichnamiger Typ |
| engine | `palette`, `inhalte`, `texte`, `ladeModell(id)`, `ladeSzene(id)` | Geprüfte Daten. Nur engine liest JSON-Dateien |
| engine | `baueModell(modell, material)`, `baueSzene(...)` | Voxel-Bauplan zu 3D-Objekt |
| engine | `starteBildschleife(schritt)` | Ruft je Bild mit den vergangenen Sekunden auf, höchstens 0,1 |
| engine | `zuFlaeche(px, py, bildschirm)`, `zuBildschirm(ort, bildschirm)` | Umrechnung zwischen Pixeln und %B der Arbeitsfläche |
| grafik | `erzeugeBuehne(canvas, hintergrund)`, `erzeugeMaterialien(palette)`, `erzeugeSpiegelflaeche(...)` | Zeichenfläche mit Licht, Schatten und Glow, Materialien, Spiegelung |
| ansicht | `stelleSzeneAuf(canvas, id)` | Baut eine Szenendatei fertig auf |
| ui | `zeigeVersion(ziel, version)` | Versionsangabe unten rechts |

### Vereinbart für Phase 1, noch nicht gebaut

Die Typen stehen im Code, die Umsetzung fehlt. Entwickler können sofort gegeneinander arbeiten.

| Typ | Ort | Umsetzung durch |
|---|---|---|
| `Spiel`, `ErzeugeSpiel`, `Eingabe`, `Ereignis` | `game/src/gameplay/spiel.ts` | gameplay-entwickler |
| `Anzeige` (je einmal in `ansicht` und `ui`) | `game/src/gameplay/spiel.ts` | gameplay-entwickler, ui-entwickler |
| `LeseFinger`, `Fingereingabe` | `game/src/engine/eingabe.ts` | engine-entwickler |
| `Speicher` | `game/src/engine/speicher.ts` | engine-entwickler |
| `SpieleKlang` | `game/src/klang/index.ts` | technical-artist |

So greift es ineinander:

```
Finger → engine (LeseFinger, Pixel zu %B) → main → gameplay (Spiel.eingabe) → Ereignisse
Bildschleife → main → gameplay (Spiel.vergehen) → Ereignisse
Ereignisse + Spiel.stand → ansicht (3D, Klang, Vibration) und ui (Leiste, Karten, Zähler)
```

- **Fingerbewegungen gehen sofort an gameplay**, nicht erst zum nächsten Bild. Ereignisse sammelt `main.ts` bis zum nächsten Bild und gibt sie dann an beide Anzeigen.
- **Aufteilung der Anzeige:** `ui` zeigt Handgriffleiste, Bestellkarten, Tellerzähler, Blüten und Stufenname.
  `ansicht` zeigt Werkstücke, Führungslinien, Hilfe-Hand, Gäste, Sprechblasen, Funken und Glanzstreifen und löst Klang und Vibration aus.
- **Karte angetippt:** `ui` meldet das über eine Funktion, die `main.ts` übergibt. Daraus wird die Eingabe `bestellungWaehlen`.

### Maßstab

In der Nahansicht gilt: **1 Welteinheit = 1 %B** auf der Arbeitsfläche. Maße aus dem Design-Dokument sind damit Modellmaße.
Ein Lachsblock mit 60 %B Breite ist bei `"voxel": 1` genau 60 Zeichen breit, bei `"voxel": 2` sind es 30.
Achsen: x nach rechts, y nach oben, z zum Spieler. Die Höhe „auf dem Bildschirm" ist auf der Theke die Tiefe.
Die schräge Kamera staucht sie, das gleicht `ansicht` aus.

### Grenzen für das Handy

Startwerte des Teams, noch an keinem Handy gemessen. Der Bild-Befehl zeigt die Zahlen, gezählt über alle Durchläufe.

| Größe | Höchstens |
|---|---|
| Zeichenaufrufe je Bild | 150 |
| Dreiecke je Bild | 150.000 |
| Spiegelflächen je Szene | 1 |
| Kantenlänge eines Modells | 96 Voxel |
| Ausgelieferte Größe, gepackt | 1 MB (Stand jetzt: 0,17 MB) |

## Datenschemata

Maßgeblich sind die Dateien in `game/src/schema/`. Hier steht der Überblick. Die `id` ist immer der Dateiname ohne Endung.

| Datei | Schema | Inhalt |
|---|---|---|
| `game/assets/palette.json` | `Palette` | Je Farbname: `farbe`, `rauheit` (0 glatt bis 1 matt), `metall`, `leuchten` (0 aus, ab etwa 2 deutlicher Schein) |
| `game/assets/modelle/<id>.json` | `Modell` | Voxel-Bauplan, siehe unten |
| `game/assets/szenen/<id>.json` | `Szene` | Hintergrund, Kamera, Modelle mit Ort, Drehung, Größe, höchstens eine Spiegelfläche |
| `game/content/rezepte/<id>.json` | `Rezept` | Zutaten und Handgriffe in Reihenfolge, mit Aufbau und Maßen |
| `game/content/zutaten.json` | `Zutaten` | Kennung und Art |
| `game/content/balancing/balancing.json` | `Balancing` | Noten, Grenzwerte, Gesten, Abläufe, Gäste, Qualitätsstufen |
| `game/content/texte/de.json` | `Texte` | Alles, was der Spieler liest. Schlüssel: `rezept.<id>`, `handgriff.<id>`, `stufe.<id>` |

### Modell

```json
{
  "id": "beispiel",
  "voxel": 2,
  "farben": { "r": "reis", "l": "lachs" },
  "schichten": [
    ["rrr", "rrr"],
    ["lll", ".l."]
  ]
}
```

- Schichten von unten nach oben, darin Zeilen von hinten nach vorn, darin Zeichen von links nach rechts. Ein Punkt ist leer.
- Alle Zeilen sind gleich lang, alle Schichten haben gleich viele Zeilen.
- `voxel` ist die Kantenlänge eines Voxels in Welteinheiten. Welche Werte erlaubt sind, legt die Stilvorgabe fest.
- Der Ursprung ist die Mitte der Unterseite. Ein Modell ist starr. Was sich einzeln bewegt, ist ein eigenes Modell.
- Die Modelle `beispiel-*` und die Szene `beispiel` belegen nur die Technik. Der technical-artist ersetzt sie.
  Die Szene `beispiel` ist zurzeit das Startbild in `main.ts` und fällt erst weg, wenn die Theke steht.

### Rezept

Jeder Handgriff nennt seine `geste`: `ablegen`, `linie`, `kreisen`, `tippen`, `ausstreichen` oder `rollen`. Die Geste bestimmt, welche Maße dazugehören.
Neue Rezepte mit diesen Gesten brauchen keinen neuen Code in `gameplay`. Eine neue Geste braucht Schema, Regel und Ansicht.

`aufbau` und `gegenstand` nennen Modelle. „Inhalte prüfen" listet auf, welche davon noch fehlen. Das ist ein Hinweis, kein Fehler.
Solange ein Modell fehlt, zeigt `ansicht` einen einfachen Platzhalter.

### Balancing

`balancing.json` ist der einzige Ort für diese Zahlen. Die Startwerte und die Maße in den Rezepten stammen aus dem Design-Dokument vom 2026-12-31.
Die Zielwerte (Design-Dokument, Abschnitt 6) bleiben dort, weil das Spiel sie nicht liest.

### Später

Preise, Lager, Laufband, Einrichtung, Erfahrung, Ausrüstung, Minispiele und Personal bekommen ihr Schema, wenn das Design-Dokument sie beschreibt.
Sie erweitern Spielstand und Inhalte, die Aufteilung der Module bleibt.

## Spielstände

- **Inhalt:** Der vollständige Zustand der Regeln, Schema `Spielstand` in `game/src/gameplay/spielstand.ts`. Einen zweiten Zustand gibt es nicht ([0006](entscheidungen/0006-spielregeln-ohne-bildschirm.md)).
- **Ort:** `localStorage` des Browsers, Eintrag `cozy-sushi/spielstand`, als JSON. Er wird sofort geschrieben und passt so zum plötzlichen App-Wechsel.

Vereinbart für Phase 1, noch nicht gebaut:

- **Wann:** nach jedem Absetzen, nach jedem Ereignis und wenn die Seite in den Hintergrund geht. Im letzten Fall erhält gameplay zuerst `abbrechen`.
- **Laden:** `main.ts` liest, `gameplay` prüft gegen das Schema.
- **Versionen:** Das Feld `version` zählt hoch, sobald sich der Aufbau ändert. Für jeden Schritt gibt es in `gameplay` eine Funktion von n nach n+1.
  Das gilt ab dem ersten Build, den der Stakeholder bekommt. Bis dahin darf sich Version 1 noch ändern.
- **Test:** Zu jeder ausgelieferten Version liegt ein Beispielstand in `game/tests/spielstaende/`, der sich weiter laden lassen muss.
- **Unlesbarer Stand:** nie löschen, sondern unter `cozy-sushi/spielstand-defekt` ablegen und neu beginnen.
- **Grenze:** Der Stand liegt nur auf diesem Handy. Auf dem iPhone schützt der Start über den Home-Bildschirm vor dem Löschen nach sieben Tagen ([0005](entscheidungen/0005-weg-aufs-handy.md)).
