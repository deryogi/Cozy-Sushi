# Architektur

> **Gültig seit dem Kickoff, geprüft gegen die Richtung aus E-006 bis E-018 am 2026-12-31.** Gepflegt vom architekt.
> Dieses Dokument legt fest, wo was liegt, wer wo schreibt und wie gebaut und getestet wird. Alle Rollen richten sich danach.
> Was vereinbart, aber noch nicht gebaut ist, ist so gekennzeichnet. Der Auftritt der Gäste und die Szene `theke` sind auf dem Stand von Version 0.2.0 beschrieben (Sprint 2).

## Technik

| Thema | Wahl | Entscheidung |
|---|---|---|
| Engine / Framework | three.js 0.188.0 mit `WebGLRenderer`, Oberfläche in HTML und CSS | [0001](entscheidungen/0001-browserspiel-mit-threejs.md) |
| Spiegelungen und Glow | Umgebungsbild, eine Spiegelfläche je Szene, Bloom | [0002](entscheidungen/0002-spiegelungen-und-glow.md) |
| Sprache | TypeScript 7, strenger Modus | [0001](entscheidungen/0001-browserspiel-mit-threejs.md) |
| Inhalte | JSON, geprüft mit `zod` | [0003](entscheidungen/0003-inhalte-als-json.md) |
| Modelle zeichnen | Ein Netz je Modell, ein gemeinsames Material | [0007](entscheidungen/0007-ein-netz-je-modell.md) |
| Zwei Sichten | Eine Szene, eine bewegte Kamera (ab Phase 2) | [0008](entscheidungen/0008-zwei-sichten-ein-raum.md) |
| Nahansicht | Fingerort und Bild über den Sehstrahl, `ansicht` streckt Tiefen | [0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md) |
| Chef und Personal | In denselben Spielregeln (ab Phase 2) | [0009](entscheidungen/0009-automatik-in-denselben-regeln.md) |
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
| Tests ausführen (einige brauchen Chrome, siehe unten) | `npm --prefix game test` |
| Browsertest gegen den letzten Build | `npm --prefix game run test:browser` |
| Nur Typen prüfen | `npm --prefix game run typen` |
| Inhalte prüfen (Schemata und Verweise) | `npm --prefix game run inhalte` |
| Spiel lokal starten | `npm --prefix game run dev` |
| Build erzeugen (prüft vorher Typen und Inhalte) | `npm --prefix game run build` |
| Fertigen Build lokal ansehen | `npm --prefix game run vorschau` |
| Modell als Bild rendern | `npm --prefix game run bild -- --modell <id>` |
| Szene als Bild rendern | `npm --prefix game run bild -- --szene <id>` |
| Einen Moment aus dem Auftritt der Gäste rendern | `npm --prefix game run bild -- --szene theke --zeit 2.2` |
| Modelle neu erzeugen | `node game/assets/erzeuger/baue-modelle.mjs` |
| App-Symbole neu erzeugen (braucht Chrome) | `node game/assets/erzeuger/baue-symbole.mjs` |

Der Bild-Befehl kennt `--aus <datei.png>`, `--breite`, `--hoehe` und für Modelle `--drehung` und `--neigung` in Grad.
Ohne `--aus` landet das Bild in `/tmp/cozy-sushi/<id>.png`. Modelle sind 700 × 700 groß, Szenen 390 × 844, jeweils mit doppelter Pixeldichte.
Er nennt außerdem Zeichenaufrufe und Dreiecke. Das Bild benutzt Licht, Spiegelung und Glow des Spiels.

`--zeit <sekunden>` zeigt eine Szene so viele Sekunden nach dem Beginn des Auftritts:

| Angabe | Ergebnis |
|---|---|
| keine | Die Gäste sitzen. So entstehen die Referenzbilder. |
| `0` | Die leere Theke. Das ist nicht dasselbe wie keine Angabe. |
| `2.2` | Der Moment nach 2,2 Sekunden. Erlaubt sind Ziffern, wahlfrei mit Punkt und weiteren Ziffern. Bei zwei Angaben gilt die letzte. |
| leer, negativ, `1,5`, `.5`, `1e3`, `abc` und Ähnliches | Abbruch mit Meldung und Code 1, ebenso `--zeit` zusammen mit `--modell` |
| bei einer Szene ohne `eingang` | Ohne Wirkung und ohne Meldung |

Der Bild-Befehl rendert die Werkstattseite, am Entwicklungsserver unter `tools/werkstatt/index.html?szene=theke&zeit=0` auch von Hand zu öffnen. Sie prüft den Wert nicht: `zeit=` wirkt wie 0, ein Tippfehler ergibt kein brauchbares Bild.

**Tests mit Chrome:** Auch in der schnellen Gruppe (`npm test`) starten manche Testdateien Chrome. Zu erkennen sind sie daran, dass sie `game/tools/browser.ts` benutzen, darunter `voxelmaterial.test.ts`, `buehne.test.ts` und `bild-befehl.test.ts`.
Für alle Läufe mit Browser gilt die Regel zur Sperre in den [Arbeitsregeln](team/arbeitsregeln.md), Abschnitt „Tests".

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
| Modelle, Szenen, Palette, App-Symbole | `game/assets/` | technical-artist | Schemata |
| Erzeuger der Modelle | `game/assets/erzeuger/baue-modelle.mjs` | technical-artist | nichts |
| Erzeuger der App-Symbole | `game/assets/erzeuger/baue-symbole.mjs` | technical-artist | Bild-Befehl (`game/tools/bild.ts`), Palette, Szene `symbol` |
| Kontrollbilder | `game/assets/referenz/` | technical-artist | nichts |
| Werkzeuge | `game/tools/` | engine-entwickler | alles unter `game/src/` |
| Analyse | `game/tools/analyse/` | spielspass-analyst | Schemata, Gameplay, `game/tools/inhalte-lesen.ts` |
| Übergreifende Tests | `game/tests/` | qa-tester | alles |
| Test der Modulgrenzen | `game/tests/modulgrenzen.test.ts` | architekt | nichts |
| Projekt- und Build-Konfiguration | `game/package.json`, `game/package-lock.json`, `game/tsconfig.json`, `game/vite.config.ts`, `game/public/`, `.github/workflows/` | build-release | nichts |
| Hinweis im Spielordner | `game/README.md` | architekt | nichts |

- **`main.ts`** darf alle Module benutzen. Dort werden sie verbunden, Spielregeln stehen dort nicht.
- **Der Bereich „Level" ist gestrichen.** Phase 1 spielt an einer festen Theke mit zwei Hockern. Räume und Einrichtung brauchen ab Phase 3 ein eigenes Schema.
- **Erzeuger und Kontrollbilder** gehören nicht zum ausgelieferten Spiel. Modelle aus dem Erzeuger nie in der JSON-Datei ändern ([0010](entscheidungen/0010-modelle-aus-dem-erzeuger.md)).
- **App-Symbole** entstehen in `game/assets/symbol/`. Der Erzeuger rendert sie mit dem Bild-Befehl, sie hängen also mittelbar am ganzen Spielcode:
  Ändern sich Licht, Material, Spiegelung oder das Modell `lachs-nigiri`, sehen sie beim nächsten Lauf anders aus. Ausgeliefert werden die Kopien in `game/public/`, die build-release einträgt.
- **Ein neues Paket** braucht erst eine Entscheidung des architekt, dann trägt build-release es ein.
- Der Test der Modulgrenzen erzwingt die letzte Spalte für die Module unter `game/src/`. Ausgenommen sind `main.ts` und Testdateien (`*.test.ts`). Ändert sich die Tabelle, ändert sich der Test mit.
- **Testdateien** dürfen zusätzlich `game/tools/browser.ts` benutzen, um in Chrome zu prüfen, was nur dort sichtbar ist.
- **Tests in `game/src/grafik/`:** `voxelmaterial.test.ts` vergleicht das Material in Chrome mit dem gewöhnlichen von three.js, das Probebild dafür baut `voxelmaterial.probe.ts` (nicht Teil des Spiels).
  `buehne.test.ts` öffnet das Spiel in Chrome, entzieht den Grafikkontext, gibt ihn wieder und vergleicht das Bild vorher und nachher.
  `spiegelflaeche.test.ts` prüft den gewöhnlichen und den tiefen Spiegel, auch die Ausnahme für Gäste. Dafür ruft `spiegelflaeche.probe.ts` (nicht Teil des Spiels) die Spiegelfläche ohne Grafikkarte so auf wie der Zeichner; `theke.test.ts` benutzt sie ebenfalls.
  `theke.test.ts` prüft die Szene `theke` (Plätze, Hocker, Bildausschnitt, Spiegelbild, Tür und Weg der Gäste) und die Maße von Schneidebrett, Lachsblock und Messer.
- **Tests zu Zeitquelle und Bild-Befehl:** `game/src/main.test.ts` prüft ohne Browser, wie `main.ts` die Zeit des Auftritts zählt.
  `game/src/engine/bild-befehl.test.ts` ruft den echten Bild-Befehl in einer Wegwerfkopie des Spielordners auf und braucht Chrome.

## Öffentliche Schnittstellen

Öffentlich ist nur, was die `index.ts` eines Moduls ausgibt. Kein Modul greift in die Dateien eines anderen.
Fachbegriffe heißen im Code wie im Design-Dokument, deutsch und ohne Umlaute (`handgriff`, `gaeste`).

### Gebaut

| Modul | Angebot | Zweck |
|---|---|---|
| schema | `Palette`, `Modell`, `Szene`, `Rezept`, `Handgriff`, `Zutaten`, `Balancing`, `Texte`, `Note`, `Ort` | Schema und gleichnamiger Typ |
| schema | `Kennung` | Nur Schema: erlaubte Form von Kennungen und Dateinamen, im Typ ein `string` |
| schema | `Inhalte` | Nur Typ: Rezepte, Zutaten und Balancing zusammen, so wie `engine` sie liefert |
| engine | `palette`, `inhalte`, `texte`, `ladeModell(id)`, `ladeSzene(id)` | Geprüfte Daten. Nur engine liest JSON-Dateien |
| engine | `baueModell(modell, palette, material)`, `baueSzene(szene, holeModell, palette, material)` | Voxel-Bauplan zu einem Netz, Szenendatei zu einer Gruppe solcher Netze. Siehe „Ein Netz je Modell" |
| engine | `starteBildschleife(schritt)` | Ruft je Bild mit den vergangenen Sekunden auf, höchstens 0,1 |
| engine | `zuFlaeche(px, py, bildschirm)`, `zuBildschirm(ort, bildschirm)` | Umrechnung zwischen Pixeln und %B der Arbeitsfläche |
| grafik | `erzeugeBuehne(canvas, hintergrund)`, `erzeugeSpiegelflaeche(breite, tiefe, staerke)` | Zeichenfläche mit Licht, Schatten und Glow, dazu die Spiegelung |
| grafik | `erzeugeVoxelmaterial()` | Das eine Material für alle Modelle. Welche Werte es aus den Eckpunkten liest, steht unter „Ein Netz je Modell" |
| gameplay | `Spielstand` | Schema und Typ des gespeicherten Zustands. Die Regeln selbst fehlen noch |
| ansicht | `stelleSzeneAuf(canvas, id)` | Baut eine Szenendatei fertig auf, samt sitzenden Gästen. Ergibt die `Buehne`, ergänzt um `zeigeAuftritt(sekunden)` |
| ansicht | `kommen`, `auftritt`, `Haltung` | Bewegung der Gäste, siehe „Auftritt der Gäste" |
| ui | `zeigeVersion(ziel, version)` | Versionsangabe unten rechts |

#### Ein Netz je Modell

Gründe und Messwerte stehen in [0007](entscheidungen/0007-ein-netz-je-modell.md).

- **Netz:** `baueModell` macht aus einem Modell genau ein `Mesh`. Verdeckte Innenflächen entfallen, benachbarte Flächen gleicher Farbe und Richtung sind zu Rechtecken verschmolzen.
- **Szene:** `baueSzene` ruft `baueModell` je Eintrag der Szenendatei auf und gibt alle Netze in einer `Group` zurück.
- **Material:** Alle Modelle einer Szene teilen sich ein Material aus `erzeugeVoxelmaterial()`. `engine` darf `grafik` nicht benutzen, darum übergibt es der Aufrufer.
  Aufrufer sind `game/src/ansicht/szene.ts` und `game/tools/werkstatt/werkstatt.ts` (Bild-Befehl).
- **Vertrag zwischen Netz und Material:** Farbe und Oberfläche kommen aus der Palette und stehen je Eckpunkt im Netz. Wer ein Attribut ändert, ändert `voxel.ts` und `voxelmaterial.ts` zusammen.

  | Attribut | Werte | Inhalt |
  |---|---|---|
  | `position` | 3 | Welteinheiten ab der Mitte der Unterseite des Modells. Daran hängt die Wölbung. |
  | `normal` | 3 | gerade Flächennormale, ohne Wölbung |
  | `color` | 3 | Farbe im linearen Farbraum, also `new Color(farbe)` |
  | `eigen` | 4 | Rauheit, Metall, Leuchten, Wölbung |

- **Vertrag über den Namen:** `baueModell` nennt das Netz wie die `id` des Modells. Modelle von Gästen heißen `gast-…`, und nur daran erkennt die Spiegelfläche einen Gast (`GAST` in `spiegelflaeche.ts`, siehe „Tiefer Spiegel").
  Die Abmachung bindet Daten (`gaeste.arten`), `engine`, `ansicht` und `grafik`. Wer ein Gastmodell anders nennt oder dem Netz einen anderen Namen gibt, bekommt keinen Fehler im Spiel, nur ein rutschendes Spiegelbild.
  Gesichert ist sie durch Tests: `grafik/theke.test.ts` (Namen in `gaeste.arten`, gleiches Anheben über den ganzen Auftritt), `ansicht/gaeste.test.ts` (Name des Netzes) und `game/tests/theke-gaeste.test.ts` (Namen auf der echten Bühne, in Chrome). „Inhalte prüfen" kennt sie nicht.
- **Bekannte Folge:** An verschmolzenen Flächen gibt es schwache Risse, am häufigsten bei `teller` und `gurken-maki`. Bei fester Kamera sind sie unsichtbar, auf einem Handy ist es nicht geprüft.

#### Tiefer Spiegel (bekannte Übergangslösung)

Die Szene `theke` benutzt einen Kunstgriff in `game/src/grafik/spiegelflaeche.ts`. Entstanden ist er, als die Gäste noch weit hinter der Theke saßen und ein gewöhnlicher Spiegel sie nicht zeigte.
Am Tresen zeigt auch ein gewöhnlicher Spiegel ihre Köpfe. Der tiefe Spiegel bleibt, weil sonst die Spiegelbilder der Laternen direkt hinter denen der Gäste lägen und weil die Lichtbahnen zu ihm gehören (Stilvorgabe, „Spiegelung in der Theke").
Eingeschaltet wird er allein über die Höhe der Spiegelfläche in der Szenendatei (`spiegelflaechen[].ort`):

| y | Wirkung |
|---|---|
| ab 0, üblich 0,05 | Gewöhnlicher Spiegel. Die Schicht liegt auf Höhe y. So in `stil-referenz` und `beispiel`. |
| unter 0, in `theke` −42 | Tiefer Spiegel. Die Schicht liegt immer bei 0,05, egal wie tief y ist. Was ganz hinter ihrer hinteren Kante steht, wird nur für das Spiegelbild angehoben, um das Doppelte der Tiefe (hier 84). Auf den ersten 20 Einheiten hinter der Kante wächst das Anheben von 0 auf den vollen Wert. Ausnahme: Gäste werden überall um 12 angehoben, höchstens um den vollen Wert für alles andere. Dazu kommen Lichtbahnen, Schimmer und Lampenflecken im Lack. |

**Was das für die Gäste heißt (seit B-102):** Ihr Anheben hängt nicht vom Ort ab, es sind immer 12. So läuft das Spiegelbild mit ihnen, statt beim Hereinkommen gegen sie zu rutschen.

- **Beim Hoppeln** ist im Lack kein Spiegelbild der Gäste zu sehen, es läge hinter der Spiegelfläche. Das ist kein Fehler.
- **Beim Hüpfer auf den Hocker** kommt es unter der Holzleiste hervor, bei der Katze ab etwa 2,6 Sekunden, beim Frosch ab etwa 3,6.
- **Sitzend** liegt es direkt unter dem Gast, fast wie vor B-102. Damals ergab der Abstand 13,2 (Katze) und 11,4 (Frosch).

`symbol` steht auf −0,01: Dort zählt nur das Aussehen des Lacks, angehoben wird praktisch nichts.

- **Keine Spiegelfläche für den Boden eintragen,** solange y diese Doppelbedeutung hat. Eine Fläche bei y = −39,9 erschiene ohne Fehlermeldung als Schleier bei 0,05 vor den Beinen der Gäste. Vor einer zweiten Art von Spiegelfläche braucht der tiefe Spiegel ein eigenes Feld im Schema.
- **Ein Gast ist ein einziges Netz.** So baut ihn `baueModell`, und so stellt ihn die Ansicht der Gäste auf (B-110).
- **Beim Hoppeln das Netz selbst strecken, nie eine `Group` darum.** Angehoben wird jedes Netz über seine eigene Position; Strecken, Drehen und Springen des Netzes ändern daran nichts. Eine `Group`, die auf 90 % gestaucht ist, staucht auch das Anheben, beim Gast von 12 auf 10,8: Das Spiegelbild rutscht dann kurz.
- **Nie ein Netz in ein Netz legen.** Das Kind-Netz bekäme das Anheben des Eltern-Netzes dazu, bei zwei Netzen namens `gast-…` also 24 statt 12. Besteht ein Gast später aus mehreren Teilen, liegen sie nebeneinander in einer ungestreckten `Group`, jedes heißt `gast-…`, und jedes Netz wird einzeln gestreckt.
- **Offen, vor B-118 bis B-122 zu klären: was zum Gast gehört, aber nicht `gast-…` heißt,** etwa Sprechblase und Herzen. Als eigenes Netz wird es weiter nach seinem Abstand angehoben und kann im Lack gegen den Gast versetzt erscheinen.
  `Sprite`, `Points` und `Line` von three.js sind keine Netze und werden gar nicht angehoben.
  Teller und Stücke auf dem Lack sind nicht betroffen: Sie reichen vor die Hinterkante der Spiegelfläche (in `theke` bei z = −57) und werden wie bisher nicht angehoben.
- **Kosten:** 25 statt 9 Bildproben je Bildpunkt der Lackfläche, dazu in jedem Bild Verkleinerungsstufen des Spiegelbilds. Zeichenaufrufe und Dreiecke zeigen das nicht, die Zeit auf dem Handy ist nicht belegt.
- **Abschalten:** in `game/assets/szenen/theke.json` y auf 0,05 setzen. Lichtbahnen, Schimmer und Lampenflecken entfallen dann, die Köpfe der Gäste spiegeln sich weiter. `theke.test.ts` verlangt einen tiefen Spiegel und schlägt fehl, der technical-artist muss ihn mit ändern. Werte im Vergleich stehen unter „Grenzen für das Handy".

#### Auftritt der Gäste (Sprint 2)

Beim Öffnen hoppeln die Gäste nacheinander zur Tür herein und setzen sich. Gebaut ist das in vier Teilen:

| Teil | Wo | Eintrag |
|---|---|---|
| Zeiten und Orte | `gaeste` in `balancing.json`; `eingang` und `absprung` in der Szene `theke`, siehe „Plätze der Gäste" | B-108, B-109, B-101, B-105 |
| Bewegung, nur gerechnet | `game/src/ansicht/auftritt.ts` | B-110 |
| Netze der Gäste aufstellen und bewegen | `game/src/ansicht/gaeste.ts`, aufgerufen in `szene.ts` | B-110 |
| Zeitquelle | `game/src/main.ts` im Spiel, `--zeit` beim Bild-Befehl | B-111 |

**Der Auftritt ist reine Ansicht.** Es gibt dafür weder Spielstand noch Ereignisse, gespeichert wird nichts.
Später ersetzen die Regeln nur die Quelle der Zeit (B-103, B-106); Bewegung, Weg und Daten bleiben. Darum sind die Bewegung und ihr Beginn getrennt:

| Angebot von `ansicht` | Zweck | Später |
|---|---|---|
| `kommen(eingang, platz, zeiten, seitEintritt): Haltung` | Der Weg eines Gasts. `platz` ist ein Eintrag aus `Szene.plaetze`, `zeiten` ist `Balancing['gaeste']`, `seitEintritt` sind Sekunden, seit er im Eingang steht. Unter 0 ist er unsichtbar, ab `hereinkommen + hinsetzen` (einschließlich) sitzt er. | bleibt, `seitEintritt` kommt dann aus dem Spielstand |
| `auftritt(szene, zeiten, sekunden?): Haltung[]` | Je Hocker eine Haltung, `sekunden` zählt ab dem ersten Bild. Gast Nummer n (ab 0) tritt bei `ersterGastNach + n * eingangAbstand` ein. | entfällt mit den Bestellungen (B-015) |
| `zeigeAuftritt(sekunden)` an der Bühne aus `stelleSzeneAuf` | Stellt die Gäste in die Haltungen für diesen Moment. | entfällt mit `auftritt` |

`Haltung` ist `{ sichtbar, ort, drehung, streckung }`: `ort` wie in der Szene, `drehung` in Grad, `streckung` als Faktor der Höhe (1 = unverändert). Breite und Tiefe ändert `gaeste.ts` halb so stark in die Gegenrichtung.

- **Rein:** `kommen` und `auftritt` rechnen nur. Sie haben keine Uhr und merken sich nichts. Derselbe Moment ergibt immer dieselbe Haltung.
- **Ohne Zeitangabe sitzen die Gäste.** Das gilt für `auftritt` ohne `sekunden`, für eine Bühne vor dem ersten `zeigeAuftritt` und für Szenen ohne `eingang`. So zeigt der Bild-Befehl die fertige Theke.
- **Wer sitzt, steht genau auf seinem Platz:** `ort` und `drehung` aus `plaetze`, `streckung` 1, ohne Rundungsrest.
- **Welche Gäste:** Hocker n bekommt Art n aus `gaeste.arten` und Platz n aus der Szene. Nennt eine Szene keine Plätze, stellt `ansicht` keine Gäste auf (`stil-referenz`, `symbol`, `beispiel`). Gäste gehören darum in `theke` nie unter `modelle`, sonst sitzen sie doppelt da.

**Die Zeit des Auftritts** ist Bildzeit der Ansicht, keine Spielzeit. `main.ts` zählt sie:

- Sie beginnt mit dem ersten Bild der Bildschleife. In jedem Bild kommt erst `zeigeAuftritt(sekunden)`, dann `zeichne()`. Vor der Schleife wird nichts gezeichnet, sonst blitzten sitzende Gäste auf.
- Je Bild zählt sie höchstens 0,1 Sekunden weiter. Unter 10 Bildern je Sekunde läuft der Auftritt deshalb langsamer als die Uhr. Tests dürfen nicht fest in Sekunden warten, sie zählen Bildzeit (Vorbild: `warteBildzeit` in `buehne.test.ts`) oder vergleichen Bilder.
- Im unsichtbaren Tab steht sie. Danach geht der Auftritt an derselben Stelle weiter. Belegt ist das mit nachgestellten Bildern in `main.test.ts`, nicht an einem echten Handy.
- Beim Neuladen beginnt sie von vorn.
- Ein Signal „Auftritt fertig" gibt es nicht. Die Schleife zeichnet auch danach weiter.

### Vereinbart für Phase 1, noch nicht gebaut

Die Typen stehen im Code, die Umsetzung fehlt. Entwickler können sofort gegeneinander arbeiten.

**Teilweise veraltet:** Teller, Tellerzähler und Bestellung je Platz stammen aus der Zeit vor Vorrat und Durchgängen (E-034, E-035). Typen und Text werden umgestellt, zuerst mit B-114 und B-116 (Durchgang), dann mit B-103 und B-117 (Vorrat, Bestellungen).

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
- **Karten, Gäste und Sprechblasen anzutippen bewirkt nichts** (Design-Dokument 5). `platzBei` und die Meldung „Karte angetippt" werden nicht gebaut.
  Veraltet ist damit die Eingabe `bestellungWaehlen`, die noch in `spiel.ts` steht. B-114 und B-116 ersetzen sie durch `durchgangBeginnen`.

#### Vereinbarungen, die der spätere Ausbau braucht

Sie kosten jetzt wenig. Nachgerüstet träfen sie Regeln, Ansicht, Oberfläche und gespeicherte Stände zugleich.
Die letzte Spalte sagt, was davon steht. Was als gebaut gilt, ist im Code maßgeblich und wird nicht noch einmal umgebaut.

| Vereinbarung | Wo | Stand |
|---|---|---|
| **Wer hat den Handgriff gemacht:** `teller.handgriffe` hat je fertigem Handgriff einen Eintrag `{ von: 'spieler', note }`. In Phase 2 kommt `{ von: 'chef', punkte }` dazu. | `spielstand.ts` | gebaut (B-062), der Chef fehlt |
| **Beliebig viele Hocker:** `plaetze` ist eine Liste ohne feste Länge, `teller.platz` hat keine Obergrenze. Die Länge der Liste im Spielstand sagt, wie viele Hocker es gibt. Kein Modul nimmt eine feste Zahl an. | `spielstand.ts` | gebaut (B-062) |
| **Welches Tier sitzt da:** `wartet` und `bedient` nennen unter `gast` das Modell des Gasts, etwa `gast-katze`, damit nach dem Öffnen derselbe Gast dasitzt. | `spielstand.ts` | gebaut (B-062) |
| **Qualität an einer Stelle:** `gameplay` bietet `bewerteTeller(handgriffe, balancing)` mit `qualitaet`, `stufe`, `blueten`. Es rechnet mit Punkten, nicht mit Noten. Die Blüten stehen auch in `tellerFertig` und bei `bedient`. Niemand leitet sie selbst aus der Zahl ab, denn ein Teller ganz vom Chef trägt nie eine Blüte. | `gameplay` | Felder `blueten` gebaut (B-062), `bewerteTeller` offen (B-013) |
| **Schrittweite egal:** `vergehen(10)` ergibt dieselben Ereignisse in derselben Reihenfolge wie 100-mal `vergehen(0.1)`. Ein Test belegt das. | `gameplay` | offen (B-015) |
| **Anzeigen aus dem Stand:** `ansicht` und `ui` zeigen das Richtige auch dann, wenn sie nur `Spiel.stand` bekommen und keine Ereignisse. Ereignisse lösen nur Bewegung, Klang und Vibration aus. | `ansicht`, `ui` | offen (B-008, B-012, B-014, B-016, B-018) |
| **Gesten ohne Teller:** Ablegen, Linie folgen und Tippen laufen als eigene Bausteine, die weder Teller noch Note voraussetzen. Einräumen und Vorbereiten benutzen sie später. | `gameplay` | offen (B-007, B-010) |
| **Hocker stehen in der Szenendatei:** Eine Szene nennt unter `plaetze` je Hocker Ort und Drehung des Gasts. | Schema `Szene` | gebaut (B-060, B-005, B-110) |

**Zwei Arten von Zeit.** Spielzeit vergeht nur über `Spiel.vergehen` und steuert Gäste, später Chef und Personal.
Bildzeit ist der Wert `sekunden` in `Anzeige.aktualisiere` und steuert Bewegungen, Kamerafahrt und Licht. Eine Regel hängt nie an der Bildzeit, eine Bewegung nie an der Spielzeit.
In Phase 1 laufen beide gleich schnell.
Der Auftritt aus Sprint 2 hängt an der Bildzeit, die `main.ts` für `zeigeAuftritt` zusammenzählt. Keine Regel darf diese Zeit lesen.
Der Weg eines Gasts wird die Ausnahme, sobald er im Spielstand steht (B-103): Er muss nach dem Laden weitergehen und hängt dann an der Spielzeit.

### Maßstab

In der Nahansicht gilt: **1 Welteinheit = 1 %B**, gemessen auf dem Lack in der Mitte der Arbeitsfläche. Maße aus dem Design-Dokument sind damit Modellmaße.
Ein Lachsblock mit 60 %B Breite ist bei `"voxel": 1` genau 60 Zeichen breit, bei `"voxel": 2` sind es 30.
Achsen: x nach rechts, y nach oben, z zum Spieler. Die Höhe „auf dem Bildschirm" ist auf der Theke die Tiefe.

Derselbe Maßstab gilt später für den ganzen Raum ([0008](entscheidungen/0008-zwei-sichten-ein-raum.md)).

### Vom Bildschirm in die Welt

Vereinbart für B-007, B-008, B-075 und B-076, noch nicht gebaut. Gründe und verworfene Wege stehen in [0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md).

Die Kamera schaut schräg. Das hat zwei Folgen, und beide gleicht allein `ansicht` aus:

- **Tiefen erscheinen kürzer.** Eine Einheit nach hinten ist auf dem Bildschirm nur 0,86 %B hoch. Das 48 tiefe Brett erschiene 41 hoch, der 30 tiefe Block 26.
- **Höhe schiebt das Bild nach oben,** gut 0,5 %B je Einheit. Die Oberseite des Blocks liegt auf Höhe 15 und erschiene mit ihrer Mitte bei y = +8 statt 0.

Regeln, Rezepte und Modelle wissen davon nichts. Sie rechnen in %B, und Modelle werden so tief gebaut, wie das Design-Dokument sie hoch nennt.

#### Regel 1: Orte über den Sehstrahl

Ein Ort (x, y) in %B gehört immer zu einer **Arbeitshöhe** h. Das ist die Höhe der Fläche, auf die der Finger zeigt, in Welteinheiten über dem Lack.
`ansicht` rechnet `zuBildschirm` aus `engine` und schickt von dort einen Strahl durch die Kamera bis zur waagerechten Ebene auf Höhe h. Der Treffer ist der Ort in der Welt.
Fingerort und Bild benutzen damit dieselbe Mitte der Arbeitsfläche und decken sich.

Zur Kontrolle dasselbe als Formel. Sie gilt für die Kamera in `theke` (Ort `[0, 348, 212]`, Ziel `[0, 0, -60]`), sobald B-075 erledigt ist:

```
t = (348 − h) / (348 − 0,616·y)
Welt: x·t,  h,  212 − (212 + 0,788·y)·t

Rückweg für einen Punkt (X, h, Z):
n = 0,788·(348 − h) + 0,616·(212 − Z)
%B: x = 404,74·X / n,  y = (348·(212 − Z) − 212·(348 − h)) / n
```

| y in %B | z bei h = 0 (Lack) | z bei h = 4 (Brett) | z bei h = 15 (Lachsblock) | x = 50 liegt bei h = 0 auf |
|---|---|---|---|---|
| +44 | −55,5 | −52,4 | −44,0 | 54,2 |
| +20 | −24,1 | −21,4 | −13,9 | 51,8 |
| +15 | −17,9 | −15,3 | −8,0 | 51,4 |
| 0 | 0 | 2,4 | 9,1 | 50 |
| −15 | 17,0 | 19,2 | 25,4 | 48,7 |
| −20 | 22,5 | 24,6 | 30,6 | 48,3 |
| −44 | 47,5 | 49,4 | 54,6 | 46,4 |

`ansicht` übernimmt keine dieser Zahlen in den Code, sie gehören in den Test. Ändert jemand die Kamera, stimmt die Ansicht weiter, und Tabelle und Test werden angepasst.

#### Regel 2: Größen über eine gestreckte Gruppe

Jedes Werkstück steckt in einer eigenen `Group`. Ihr Ort kommt aus Regel 1, ihre Streckung ist:

```
e = (348 − h) / 348           gleicht aus, dass Höheres näher an der Kamera liegt
Streckung = (e, 1, e · 1,163) Breite, Höhe, Tiefe
```

- 348 ist die Höhe der Kamera. 1,163 ist ihr Abstand zum Punkt (0, 0, 0) entlang der Blickrichtung geteilt durch diese Höhe, also 404,74 / 348. `ansicht` berechnet beides aus der Kamera.
- Der Fuß der `Group` steht dort, wo das Werkstück aufliegt: auf dem Lack bei 0, auf dem Brett bei 4. Nur x und z kommen aus der Arbeitshöhe.
- Gedreht und gekippt wird das Netz **in** der `Group`, nie sie selbst. Sonst dreht sich die Streckung mit.
- Die Höhe wird nicht gestreckt, das Spiegelbild bleibt also richtig.
- **Gilt für** alles, was auf der Theke liegt und dessen Maße das Design-Dokument in %B nennt, auch Teller, Vorratsbretter, Servierbretter und Messer. **Gilt nicht für** Theke, Raum, Hocker und Gäste.

#### Regel 3: Welche Arbeitshöhe

- **Ein Werkstück** hat seine Oberseite als Arbeitshöhe, das Brett also 4 und der Lachsblock darauf 15.
- **Linie, Markierungen, Hilfe-Hand und Messer** liegen auf der Arbeitshöhe des Werkstücks, das bearbeitet wird, auch neben ihm. Bei N1 ist das überall 15. Damit nichts flimmert, dürfen sie 0,2 darüber liegen.
- **Was der Spieler zieht,** hat die Höhe, auf der seine Oberseite gerade schwebt. So bleibt es genau über dem Finger.
- **Teile eines Werkstücks** teilen sich eine `Group` mit einem Ort, so passen sie lückenlos aneinander. Die vier Viertel bei M5 schöben sich sonst um 0,5 ineinander. In der `Group` liegen ihre Mitten höchstens 0,7 %B neben dem Design-Dokument.
- **Restblock und Scheibe (B-076)** werden im vollen Raster des Lachsblocks gebaut, 60 × 11 × 30, der fehlende Teil bleibt leer. Beide haben so denselben Ursprung wie der ganze Block, passen ohne Versatz aneinander und glänzen gleich.
- **Legt der Spieler etwas auf etwas anderes,** gleitet es beim Absinken auf die Mitte des unteren Teils. Der Versatz beträgt rund 0,6 je Einheit Dicke.

#### Was der Spieler bei N1 sieht

Gerechnet, bei allen vier Formaten gleich. Die Höhe des Bretts ist an Probebildern in allen vier Formaten nachgemessen:

| | Bild in %B |
|---|---|
| Brett, Oberseite | 72 breit, 48 hoch, von y = 23 bis −25. Darunter die Vorderkante bis −27 |
| Lachsblock, Oberseite | 60 breit, 30 hoch, von y = 15 bis −15. Darunter die Vorderseite bis −21 |
| Kante im Modell bei x = 12 | hinten 11,7, in der Mitte 12,0, vorn 12,3 |

- **Die Maße gelten für die Oberseite.** Die Vorderseite kommt darunter dazu, für den Finger zählt sie nicht.
- **Was bleibt:** Hinten erscheint alles etwas schmaler als vorn, das Brett 69 gegen 75. Das ist gewollt, sonst passte es nicht zum Raum. Am vorderen und hinteren Rand der Arbeitsfläche weichen Breiten darum um bis zu 8 % und Tiefen um bis zu 16 % ab, Orte nicht.
- **Toleranz für Tests:** Orte auf 0,5 %B genau, Breite und Höhe von Brett und Block auf 1 %B.

#### Die vier Formate

Die Umrechnung ist bei allen Formaten gleich, sobald B-075 zwei Dinge herstellt. Erstens bleibt der waagerechte Bildwinkel fest bei 14,08°.
Zweitens wird das Bild senkrecht versetzt, bis der Punkt (0, 0, 0) in der Mitte der Arbeitsfläche liegt (`setViewOffset`). Drehen oder verschieben darf B-075 die Kamera nicht, sonst ändern sich alle Zahlen oben.

| Format | 100 Einheiten heute | Mitte heute | Senkrechter Bildwinkel danach | Bild nach oben versetzt um | Oberer Bildrand danach bei y |
|---|---|---|---|---|---|
| 360 × 640 | 82,0 %B | 29,1 px zu tief | 24,77° | 59,8 px | 119,6 |
| 390 × 844 | 99,8 %B | 1,1 px zu tief | 29,94° | 1,5 px | 155,1 |
| 412 × 915 | 102,4 %B | 3,6 px zu hoch | 30,68° | −8,3 px | 160,3 |
| 430 × 932 | 99,9 %B | 0,9 px zu tief | 29,98° | 1,0 px | 155,4 |

- Regel 1 legt Orte auch ohne B-075 richtig unter den Finger. Größen stimmen erst damit: Bei 360 × 640 wäre das Brett sonst 59 statt 72 breit.
- Alles über dem oberen Bildrand ist abgeschnitten. Wo ein Punkt des Raums erscheint, sagt der Rückweg in Regel 1.
- Modellbilder und die Szene `symbol` haben keine Arbeitsfläche und behalten ihren Bildausschnitt.

#### M5: Maki schneiden

- **Heranrücken** heißt: Die Kamera bleibt stehen, nur der Bildausschnitt wird enger (`kamera.zoom` = 1,2). Der Versatz wird dafür neu berechnet, damit (0, 0) in der Mitte bleibt.
- Eine Einheit erscheint dann als 1,2 %B. Die Rolle wird 60 breit gebaut und erscheint 72 breit. Maße im Rezept und Fingerorte bleiben %B auf dem Bildschirm.
- Regel 1 teilt von selbst durch 1,2, weil der Strahl durch die herangerückte Kamera geht. `ansicht` rechnet immer mit der Kamera am Ende der Fahrt. Regel 2 bleibt unverändert.
- **Lage des Bretts:** Mitte bei (0, −7), als Vorschlag (V) im Design-Dokument 2.5. Rolle, Teile, Linien und Messstrecken bleiben um (0, 0).
  Grund: Die Teile sind rund 12 hoch und rücken nach Regel 1 nach vorn. Läge auch das Brett bei (0, 0), stünde das vorderste der vier Viertel rund 5,6 Einheiten über die Brettkante hinaus.
  `gurken-maki.json` nennt noch (0, 0) und die alten Schnitte, das Rezept wird mit B-115 angeglichen.

### Grenzen für das Handy

Startwerte des Teams, noch an keinem Handy erprobt. Der Bild-Befehl zeigt die Zahlen, gezählt über alle Durchläufe.

| Größe | Höchstens |
|---|---|
| Zeichenaufrufe je Bild | 150 |
| Dreiecke je Bild | 150.000 |
| Sichtbare Spiegelflächen je Bild | 1 |
| Kantenlänge eines Modells | 96 Voxel |
| Ausgelieferte Größe, gepackt | 1 MB (Stand jetzt: rund 0,3 MB, davon 0,12 MB App-Symbole) |

Gemessen mit dem Bild-Befehl:

| Szene | Modelle | Zeichenaufrufe | Dreiecke |
|---|---|---|---|
| `theke` (Startbild, zwei Gäste sitzen) | 10 | 43 | 14.154 |
| `theke` ohne Gäste | 8 | 37 | 9.378 |
| `stil-referenz` (zwei Gäste) | 12 | 51 | 34.924 |
| `beispiel` | 5 | 30 | 5.800 |

Diese Vergleiche stammen von der Theke aus Version 0.1.0 (Gäste weiter hinten, ohne Tür und Boden). Mit der neuen sind sie nicht wiederholt, es zählt nur der Abstand zur ersten Zeile:

| Theke aus 0.1.0 | Modelle | Zeichenaufrufe | Dreiecke |
|---|---|---|---|
| wie ausgeliefert, zwei Gäste | 8 | 39 | 14.800 |
| mit Schneidebrett, Lachsblock und Messer | 11 | 48 | 23.662 |
| mit gewöhnlichem Spiegel (y = 0,05) | 8 | 37 | 13.944 |
| ohne Spiegelfläche | 8 | 30 | 9.870 |

- **Faustregel:** 15 Aufrufe fest, dazu 3 je Modell, das im Bild, im Spiegelbild und im Schatten vorkommt. `stil-referenz` und `beispiel` passen genau dazu, `theke` liegt zwei darunter. Ein Gast kostet 3 Aufrufe. Rund 45 Modelle passen unter die Grenze.
- **Erste spielbare Version:** zwei Hocker, zwei Gäste, dazu Teller, Matte, Messer und Werkstücke. Geschätzt sind das 20 Modelle, also etwa 75 Aufrufe. Der Vorrat (E-034) ist darin nicht enthalten. Ist er voll, sind es gerechnet rund 159 und damit zu viele. Darum sollen gleiche Stücke gemeinsam gezeichnet werden (B-103, B-122).
- **Größeres Restaurant:** Zehn zusätzliche Gäste mit Teller und Sushi blieben im Probeaufbau vor dem Umbau ([0007](entscheidungen/0007-ein-netz-je-modell.md)) bei 141 Aufrufen, lagen mit 170.764 Dreiecken aber über der Grenze.
  Ohne Spiegelung waren es 98 und 113.846. In der Sicht schräg von oben ist die Spiegelung aus. Reicht das nicht, sind einfachere Speisen für die Ferne der nächste Schritt.
- **Erster Aufbau der Szene:** Er dauert einmalig 43 bis 50 ms, gemessen in Chrome vor dem Bau von `theke`, nicht auf einem Handy. Für Phase 1 ist das kein Problem.
- **Was die Zahlen nicht sagen:** wie lange das Handy für Glow, Spiegelung und Pixeldichte braucht. Eine Bildrate wird nicht gemessen (E-020). Ob es flüssig läuft, beurteilt der Stakeholder beim Anspielen auf seinem Android-Handy.

## Datenschemata

Maßgeblich sind die Dateien in `game/src/schema/`. Hier steht der Überblick. Die `id` ist immer der Dateiname ohne Endung.

| Datei | Schema | Inhalt |
|---|---|---|
| `game/assets/palette.json` | `Palette` | Je Farbname: `farbe`, `rauheit` (0 glatt bis 1 matt), `metall`, `leuchten` (0 aus, ab etwa 1,1 mit Lichtschein), wahlfrei `woelbung` (0 bis 1, ohne Angabe 0) |
| `game/assets/modelle/<id>.json` | `Modell` | Voxel-Bauplan, siehe unten |
| `game/assets/szenen/<id>.json` | `Szene` | Hintergrund, Kamera, Modelle mit Ort, Drehung, Größe, wahlfrei `plaetze` der Gäste und ihr `eingang`, höchstens eine Spiegelfläche |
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
- Der Ursprung ist die Mitte der Unterseite des Rasters, leere Zeichen zählen mit. Ein Modell ist starr. Was sich einzeln bewegt, ist ein eigenes Modell.

### Szenen

| Szene | Zweck |
|---|---|
| `theke` | Startbild in `main.ts` und Arbeitsplatz des Spielers. Die Arbeitsfläche ist leer, Werkstücke und Werkzeug stellt später `ansicht` auf. Auch die Gäste stellt `ansicht` auf, je Hocker einen. Die Szene nennt nur ihre Plätze und Wege. |
| `stil-referenz` | Vom Stakeholder bestätigtes Vorbild für den Stil, nicht im Spiel zu sehen |
| `symbol` | Vorlage für die App-Symbole |
| `beispiel` | Technikbeleg vom Kickoff, unbenutzt. Entfällt samt den Modellen `beispiel-*` mit B-066. |

### Plätze der Gäste

Ein Hocker kommt an drei Stellen vor. Überall steht er an derselben Stelle der Liste, gezählt ab 0. Diese Nummer ist `platz` in Eingaben und Ereignissen.
Die Hocker zu Beginn zählen von links nach rechts. Spätere kommen ans Ende der Liste, egal wo sie stehen. So behält jeder Hocker in gespeicherten Ständen seine Nummer.

| Stelle | Sagt | Form |
|---|---|---|
| `gaeste.hocker` in `balancing.json` | Wie viele Hocker ein neues Spiel hat, und wo ihre Bestellkarten liegen (in %B) | `[{ "karte": [-20, -10] }, { "karte": [20, -10] }]` |
| `plaetze` in der Szene | Wo der Gast sitzt, Mitte seiner Unterseite in Welteinheiten, und seine Drehung in Grad (ohne Angabe 0). Dazu `absprung`, siehe unten | `[{ "ort": [-22, -8, -72], "drehung": 8, "absprung": [-22, -40, -106] }]` |
| `plaetze` im Spielstand | Wie viele Hocker es jetzt gibt, und wer dort sitzt | siehe `spielstand.ts` |

- Kein Schema begrenzt die Zahl nach oben, weder `Balancing` noch `Szene` noch `Spielstand`.
- Eine Szene darf mehr Plätze nennen, als das Spiel gerade Hocker hat, aber nicht weniger.
- Für `theke` prüft das `game/src/grafik/theke.test.ts`. „Inhalte prüfen" prüft weder diese Regel noch die Modelle in `gaeste.arten`.

**Der Weg zum Platz** steht ebenfalls in der Szene, als zwei Punkte in Welteinheiten. Beide meinen die Mitte der Unterseite des Gasts, und beide liegen auf dem Boden:

| Feld | Sagt |
|---|---|
| `eingang` | Wo jeder Gast auftaucht, in `theke` bei `[0, -40, -184]`. Das Material kennt keine Durchsichtigkeit, Einblenden geht nicht. Der Punkt muss also verdeckt liegen, hier hinter der dunklen Türfläche. |
| `plaetze[].absprung` | Von wo der Gast auf seinen Hocker hüpft. Er liegt hinter dem Hocker, damit niemand zwischen Theke und Gast hindurchläuft. |

- Beide sind freiwillig, gehören aber zusammen: Mit `eingang` braucht jeder Platz einen `absprung`, ohne `eingang` darf keiner einen haben. Das prüft das Schema.
- Ob die Punkte gut liegen (verdeckt, auf dem Boden, hinter dem Hocker), prüft das Schema nicht. Für `theke` prüft das `theke.test.ts`.
- Die Szene legt nur Anfang und Ende fest. Wie der Gast dazwischen läuft, bestimmt `ansicht`.

### Rezept

Jeder Handgriff nennt seine `geste`: `ablegen`, `linie`, `kreisen`, `tippen`, `ausstreichen` oder `rollen`. Die Geste bestimmt, welche Maße dazugehören.
Neue Rezepte mit diesen Gesten brauchen keinen neuen Code in `gameplay`. Eine neue Geste braucht Schema, Regel und Ansicht.

`abschnitte` gibt es nur bei `rollen`. Es sagt, wie oft das Noriblatt über den Weg verteilt knistert, und zählt nicht für die Note.

`aufbau` und `gegenstand` nennen Modelle. „Inhalte prüfen" listet auf, welche davon noch fehlen. Das ist ein Hinweis, kein Fehler.
Solange ein Modell fehlt, soll `ansicht` einen einfachen Platzhalter zeigen (offen, B-008). `ladeModell` bricht bei einem fehlenden Modell mit einem Fehler ab.

`aufbau` kennt nur x und y in %B, keine Höhe. Überdecken sich zwei Einträge, liegt der spätere auf dem früheren: der Lachsblock auf dem 4 dicken Schneidebrett, das Noriblatt auf der Bambusmatte.
Das Anheben übernimmt `ansicht` (offen, B-008). Positionen und Messungen auf dem Bildschirm verschiebt es nicht, siehe „Vom Bildschirm in die Welt".

### Balancing

`balancing.json` ist der einzige Ort für diese Zahlen. Die Startwerte und die Maße in den Rezepten stammen aus dem Design-Dokument vom Kickoff.
Die Zielwerte (Design-Dokument, Abschnitt 6) bleiben dort, weil das Spiel sie nicht liest.

Felder, deren Name allein nicht reicht:

| Feld | Bedeutung |
|---|---|
| `gesten.kreisenHoechstabstand` | Größere Abstände zwischen Finger und Führung zählen als dieser Wert. Den Fortschritt begrenzt er nicht. |
| `gesten.kreisenToteZone` | Näher an der Mitte zählt nichts, weder Fortschritt noch Note |
| `grenzwerte.rollen` | Eine Schräge in Grad über den ganzen Rollweg, nicht je Abschnitt |
| `gaeste.ersterGastNach` | Vom ersten Bild, bis der erste Gast im Eingang steht |
| `gaeste.eingangAbstand` | So viel Zeit liegt mindestens zwischen zwei Gästen im Eingang. Im Auftritt aus Sprint 2 ist es genau der Abstand zwischen Katze und Frosch. |
| `gaeste.hereinkommen` | Vom `eingang` bis zum `absprung`, zu jedem Hocker gleich lang. Muss ein ganzes Vielfaches von `schritt` sein, sonst endet der Weg mitten im Sprung. |
| `gaeste.hinsetzen` | Vom `absprung` bis auf den Sitz, folgt auf `hereinkommen` und ist darin nicht enthalten |
| `gaeste.schritt` | Ein Schritt beim Hoppeln |
| `gaeste.ersterNachbarNach` | Wann der zweite Gast nach dem ersten Servieren kommt. Im Auftritt aus Sprint 2 zählt dieser Wert nicht. |
| `gaeste.hocker` | Die Hocker zu Beginn, siehe „Plätze der Gäste" |
| `gaeste.arten` | Modelle, die als Gast kommen. Die Reihenfolge zählt: Hocker 1 bekommt immer die erste Art, Hocker 2 die zweite. Bei mehr Hockern als Arten beginnt die Liste von vorn (Design-Dokument 2.7). Wann sich jemand setzt, entscheiden die Regeln in `gameplay` |

## Später: Leitplanken für die geplanten Teile

Nichts davon wird jetzt gebaut. Die Tabelle sagt, wo ein Teil hinkommt und was bis dahin nicht verbaut werden darf.
Schemata entstehen, wenn das Design-Dokument den Teil beschreibt. Die Aufteilung der Module bleibt.

| Teil | Phase | Wo es hinkommt | Leitplanke ab jetzt |
|---|---|---|---|
| Sicht schräg von oben, nahtloser Wechsel | 2 | Eingabe `sichtWechseln` und Feld `sicht` in `gameplay`, Kamerafahrt in `ansicht` | Eine Szene, eine Kamera, ein Maßstab ([0008](entscheidungen/0008-zwei-sichten-ein-raum.md)). Eine laufende Geste endet beim Wechsel wie bei `abbrechen`. |
| Der Chef macht weiter | 2 | `gameplay`, über `vergehen` | [0009](entscheidungen/0009-automatik-in-denselben-regeln.md). Sein Fortschritt steht neben dem Zwischenstand des Spielers, nie darin. |
| Güte unter 50, „Schlichter Teller" | 2 | neue Stufe in `balancing.json` | Der Spielstand erlaubt schon jede ganze Zahl. Das Schema der Stufen verlangt noch mindestens eine Blüte und muss dann 0 erlauben. Die Blüten-Anzeige kommt mit 0 zurecht. |
| Geld und Erfahrung | 2 | Spielstand, Werte in `balancing.json` | Nur `gameplay` ändert sie. Für jeden Teller gilt dieselbe Regel, egal wer ihn gemacht hat (E-021, E-022): Grundwert × (90 + Qualität / 10) Prozent. Die Qualität ist der Durchschnitt aller Handgriffe des Tellers. Wer einen Handgriff gemacht hat, bleibt trotzdem festgehalten, denn davon hängen Qualität und Blüten ab. |
| Mehr Hocker, später Tische | 2 und 3 | Liste `plaetze` im Spielstand, Orte in der Szene | Nirgends eine feste Zahl von Plätzen. Karten für mehr als drei Hocker passen nicht nebeneinander, das löst `ui` dann neu. |
| Einkaufszettel, Einkauf, Einräumen, Lager | 2 | `gameplay` und `ui`, Lagerort als Feld in `zutaten.json` | Ziehen von Kisten benutzt den Baustein Ablegen, ohne Teller und ohne Note. |
| Vorbereiten | 2 | eigene Abläufe aus Handgriffen in `game/content/` | Handgriffe hängen nicht fest an einem Teller. |
| Lichtstimmung nach Uhrzeit | 3 | siehe unten | Die Regeln erfahren die Uhrzeit nie. |
| Einrichten | 3 | eigenes Schema, eigener Dateibereich | Vom Spieler aufgestellte Dinge stehen im Spielstand, nicht in Szenendateien. |
| Personal | 4 | `gameplay`, über `vergehen` | Mehrere arbeiten gleichzeitig, auch während der Spieler schneidet. Das trägt, weil Finger und Zeit getrennt in die Regeln gehen. |
| Laufband | 4 | `gameplay` und `ansicht` | Fertige Teller warten dann in einer Liste. In Phase 1 bleibt es bei einem Teller. |
| Umzug in größere Räume | 4 | neue Szenendatei, gleicher Spielstand | Der Spielstand enthält keine Orte in Welteinheiten, die nur in einem Raum gelten. |
| Hintergrundlauf (vielleicht) | offen | `main.ts` und ein eigener Speichereintrag mit Uhrzeit | Jetzt nichts speichern. `vergehen` muss große Schritte vertragen ([0009](entscheidungen/0009-automatik-in-denselben-regeln.md)). |
| Mehrere Restaurants | Endgame | Spielstand, neue Version | Kein Zustand außerhalb des Spielstands. Alles Weitere erst dann. |

### Lichtstimmung nach Uhrzeit

So greift es in Phase 3 ineinander (B-044):

- **Uhr:** Nur `engine` liest die Uhr des Handys und sagt, ob Tag oder Abend gilt. Die Umschaltzeiten stehen in `balancing.json`, die Werte legt der game-designer fest.
- **Übergang:** `ansicht` gleitet in Bildzeit über 8 Sekunden. Beim Öffnen und Zurückkehren springt sie sofort auf den richtigen Wert.
- **Licht:** `grafik` bietet `Buehne.setzeStimmung(tag)`, von 0 (Abend) bis 1 (Tag), für Lichter, Hintergrund, Glow und das Leuchten der Laternen.
- **Farbtausch:** Ein Szenen-Eintrag nennt unter `tagfarben`, welche Farbe tagsüber durch welche ersetzt wird, etwa bei der Rückwand. So bleibt dieselbe Farbe an der Theke unverändert.
  Mit einem Netz je Modell ist das eine zweite Farbe in den Eckpunkten.
- **Werkzeug:** Der Bild-Befehl bekommt `--stimmung tag|abend` (engine-entwickler), damit die Tagstimmung als Referenzbild prüfbar ist.

## Spielstände

- **Inhalt:** Der vollständige Zustand der Regeln, Schema `Spielstand` in `game/src/gameplay/spielstand.ts`. Einen zweiten Zustand gibt es nicht ([0006](entscheidungen/0006-spielregeln-ohne-bildschirm.md)).

Das Schema ist gebaut. Gespeichert und geladen wird noch nichts, das kommt mit B-028. Vereinbart ist dafür:

- **Ort:** `localStorage` des Browsers, Eintrag `cozy-sushi/spielstand`, als JSON. Er wird sofort geschrieben und passt so zum plötzlichen App-Wechsel.
- **Wann:** nach jedem Absetzen, nach jedem Ereignis und wenn die Seite in den Hintergrund geht. Im letzten Fall erhält gameplay zuerst `abbrechen`.
- **Laden:** `main.ts` liest, `gameplay` prüft gegen das Schema.
- **Versionen:** Das Feld `version` zählt hoch, sobald sich der Aufbau ändert. Für jeden Schritt gibt es in `gameplay` eine Funktion von n nach n+1.
  Das gilt ab dem ersten ausgelieferten Build, der speichert (B-028). Bis dahin darf sich Version 1 noch ändern, ohne dass alte Stände umgewandelt werden.
- **Test:** Zu jeder ausgelieferten Version liegt ein Beispielstand in `game/tests/spielstaende/`, der sich weiter laden lassen muss.
- **Unlesbarer Stand:** nie löschen, sondern unter `cozy-sushi/spielstand-defekt` ablegen und neu beginnen.
- **Grenze:** Der Stand liegt nur auf diesem Handy. Getestet wird auf Android (E-005). Auf einem iPhone schützt der Start über den Home-Bildschirm vor dem Löschen nach sieben Tagen ([0005](entscheidungen/0005-weg-aufs-handy.md)).
