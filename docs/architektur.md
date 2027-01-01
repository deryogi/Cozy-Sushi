# Architektur

> **Gültig seit dem Kickoff, geprüft gegen die Richtung aus E-006 bis E-018 am 2026-12-31.** Gepflegt vom architekt.
> Dieses Dokument legt fest, wo was liegt, wer wo schreibt und wie gebaut und getestet wird. Alle Rollen richten sich danach.
> Was vereinbart, aber noch nicht gebaut ist, ist so gekennzeichnet. „In Prüfung" heißt: gebaut, aber noch nicht im Hauptzweig (Stand 2027-01-01, Sprint 3). Der Auftritt der Gäste und die Szene `theke` sind auf dem Stand von Version 0.2.0 beschrieben (Sprint 2).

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
| Zustand des Spiels | Durchgang, Ablaufzeit und Fertiges im Spielstand, Vertrag im Schema | [0012](entscheidungen/0012-durchgang-ablauf-und-ablage-im-spielstand.md) |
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

**Tests mit Chrome:** Auch in der schnellen Gruppe (`npm test`) starten manche Testdateien Chrome. Zu erkennen sind sie daran, dass sie `game/tools/browser.ts` benutzen, darunter `voxelmaterial.test.ts`, `buehne.test.ts`, `bild-befehl.test.ts` und `eingabe-chrome.test.ts`.
Für alle Läufe mit Browser gilt die Regel zur Sperre in den [Arbeitsregeln](team/arbeitsregeln.md), Abschnitt „Tests".

Der Browsertest legt sein Bild unter `/tmp/cozy-sushi/start.png` ab.

Den Befehl „Level prüfen" gibt es nicht: Das Spiel hat keine Level. An seine Stelle tritt „Inhalte prüfen".

## Module und Dateibereiche

Jeder Bereich gehört genau einer Rolle. Steht ein engerer Pfad in der Tabelle, gilt der engere.
Tests zu einem Modul liegen neben dem Code (`name.test.ts`) und gehören der Rolle des Moduls.

| Bereich | Pfad | Rolle | Darf abhängen von |
|---|---|---|---|
| Schemata und Vertrag zwischen den Modulen | `game/src/schema/` | architekt | nichts |
| Engine | `game/src/engine/`, `game/src/main.ts`, `game/src/umgebung.d.ts` | engine-entwickler | Schemata |
| Grafik (Licht, Material, Effekte) | `game/src/grafik/` | technical-artist | Schemata, Engine |
| Klang | `game/src/klang/` | technical-artist | nichts |
| Gameplay (Regeln) | `game/src/gameplay/` | gameplay-entwickler | Schemata |
| Ansicht (3D-Darstellung des Spiels) | `game/src/ansicht/` | gameplay-entwickler | Schemata, Engine, Grafik, Klang |
| UI | `game/src/ui/`, `game/index.html` | ui-entwickler | Schemata, Engine |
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
- **`ansicht` und `ui` benutzen `gameplay` nicht.** Was sie vom Spiel wissen müssen, steht in den Schemata ([0012](entscheidungen/0012-durchgang-ablauf-und-ablage-im-spielstand.md), [0013](entscheidungen/0013-zutaten-im-spielstand.md), [0014](entscheidungen/0014-maki-im-spielstand.md)).
- **Der Bereich „Level" ist gestrichen.** Phase 1 spielt an einer festen Theke mit zwei Hockern. Räume und Einrichtung brauchen ab Phase 3 ein eigenes Schema.
- **Erzeuger und Kontrollbilder** gehören nicht zum ausgelieferten Spiel. Modelle aus dem Erzeuger nie in der JSON-Datei ändern ([0010](entscheidungen/0010-modelle-aus-dem-erzeuger.md)).
- **App-Symbole** entstehen in `game/assets/symbol/`. Der Erzeuger rendert sie mit dem Bild-Befehl, sie hängen also mittelbar am ganzen Spielcode:
  Ändern sich Licht, Material, Spiegelung oder das Modell `lachs-nigiri`, sehen sie beim nächsten Lauf anders aus. Ausgeliefert werden die Kopien in `game/public/`, die build-release einträgt.
- **Ein neues Paket** braucht erst eine Entscheidung des architekt, dann trägt build-release es ein.
- Der Test der Modulgrenzen erzwingt die letzte Spalte für die Module unter `game/src/`, dazu welche Pakete ein Modul benutzt und dass nur `engine` Datendateien lädt, auch über `import.meta.glob`. Ausgenommen sind `main.ts` und Testdateien (`*.test.ts`). Ändert sich die Tabelle, ändert sich der Test mit.
- **Testdateien** dürfen zusätzlich zwei Werkzeuge benutzen: `game/tools/browser.ts`, um in Chrome zu prüfen, was nur dort sichtbar ist, und `game/tools/inhalte-lesen.ts`: `leseInhalte()`, um mit den echten Daten zu prüfen, `leseDatenbestand()` und `pruefeVerweise()`, um „Inhalte prüfen" selbst zu prüfen (`game/src/engine/inhalte-pruefen.test.ts`).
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
| schema | `Palette`, `Modell`, `Szene`, `Rezept`, `Handgriff`, `Zutaten`, `Zutat`, `Balancing`, `Texte`, `Note`, `Ort`, `Sushi` | Schema und gleichnamiger Typ |
| schema | `Kennung` | Nur Schema: erlaubte Form von Kennungen und Dateinamen, im Typ ein `string` |
| schema | `Spielstand`, `lage(stand)`, `Lage` | Gespeicherter Zustand und die Frage, in welcher Lage das Spiel ist. Siehe „Der Spielstand" |
| schema | `passendePlaetze(stand, inhalte)`, `nimmtAuf(reihe, zutat, plaetze)`, `schnitteOffen(geholt, zutat)`, `rezeptDesDurchgangs(durchgang, rezepte)` | Was Regeln und Ansicht gleich beantworten müssen: welche Plätze jetzt dran sind, wohin eine Zutat darf, wie viele Schnitte fehlen, welche Handgriffe gelten |
| schema | `nimmtZutat(handgriff)`, `sortenhandgriff(rezept)`, `kaestchen(handgriff)` | Was ein Handgriff aus der Zutatenreihe nimmt, welcher die Sorte bestimmt, und wo die Kästchen beim Ausstreichen liegen |
| schema | `Spiel`, `ErzeugeSpiel`, `Eingabe`, `MeldeEingabe`, `Ereignis`, `Gezogen`, `Anzeige`, `ErzeugeOberflaeche` | Nur Typen: der Vertrag zwischen Regeln, Ansicht und Oberfläche |
| schema | `ARBEITSFLAECHE`, `inArbeitsflaeche(ort)` | Breite und Höhe der Arbeitsfläche in %B, und ob ein Ort darin liegt (Rand eingeschlossen) |
| schema | `Inhalte` | Nur Typ: Rezepte, Zutaten und Balancing zusammen, so wie `engine` sie liefert |
| engine | `palette`, `inhalte`, `texte`, `ladeModell(id)`, `ladeSzene(id)` | Geprüfte Daten. Nur engine liest JSON-Dateien |
| engine | `baueModell(modell, palette, material)`, `baueSzene(szene, holeModell, palette, material)` | Voxel-Bauplan zu einem Netz, Szenendatei zu einer Gruppe solcher Netze. Siehe „Ein Netz je Modell" |
| engine | `starteBildschleife(schritt)` | Ruft je Bild mit den vergangenen Sekunden auf, höchstens 0,1 |
| engine | `leseFinger(flaeche, melde)`, Typen `LeseFinger` und `Fingereingabe` | Meldet die Bewegungen des einen zählenden Fingers. Siehe „Vom Finger zu den Regeln" |
| engine | `zuFlaeche(px, py, bildschirm)`, `zuBildschirm(ort, bildschirm)` | Umrechnung zwischen Pixeln und %B der Arbeitsfläche |
| grafik | `erzeugeBuehne(canvas, hintergrund)`, `erzeugeSpiegelflaeche(breite, tiefe, staerke)` | Zeichenfläche mit Licht, Schatten und Glow, dazu die Spiegelung |
| grafik | `erzeugeVoxelmaterial()` | Das eine Material für alle Modelle. Welche Werte es aus den Eckpunkten liest, steht unter „Ein Netz je Modell" |
| gameplay | `neuerSpielstand(inhalte, zufall)` | Der Stand eines neuen Spiels (B-116) |
| gameplay | `erzeugeSpiel(inhalte, geladen, zufallsstart)` | Die Regeln, siehe „Der Spielstand" und „Vom Finger zu den Regeln" |
| grafik (in Prüfung, B-135) | `erzeugeFuehrungsellipse(breite, hoehe)`, `erzeugeZielumriss(modelle, breite?)`, `erzeugeMarkierung()`, `erzeugeHilfeHand()`, Typ `Hinweis` | Flache Bilder über der Arbeitsfläche, siehe „Hinweise aufstellen" |
| ansicht | `stelleSzeneAuf(canvas, id)` | Baut eine Szenendatei fertig auf, samt sitzenden Gästen. Ergibt die `Buehne`, ergänzt um `zeigeAuftritt(sekunden)` |
| ansicht (in Prüfung, B-008, B-012) | `erzeugeArbeitsplatz(buehne, holeModell?): Anzeige` | Hängt den Arbeitsplatz in die Szene der Bühne ein und stellt ihn bei jedem `aktualisiere` nach dem Spielstand auf. Braucht von der Bühne nur `szene` und `kamera`. Die Kamera muss schon gestellt sein, also die Bühne aus `stelleSzeneAuf`. Zeichnet nicht selbst. `holeModell` ist ohne Angabe `ladeModell`, Tests geben eigene Modelle hinein |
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
- **Zweiter Name mit Bedeutung (B-126):** Das Netz `tuer` ist die Tür. Daran erkennt sie das Material (`TUER` in `voxelmaterial.ts`) und macht es in ihrer Öffnung hinten dunkel.
  - **Wirkung:** Was dort weit hinten steht, ist unsichtbar, taucht weiter vorn als einfarbiger Umriss auf und bekommt dann seine Farben. Es zählt der Ort des ganzen Netzes, nicht der einzelne Bildpunkt. Betroffen ist jedes Netz mit diesem Material, nicht nur Gäste.
  - **Ausgenommen ist nur die Tür selbst:** Als Tür gilt, was genau wie das Netz `tuer` steht, also am selben Ort, gleich gedreht und gleich groß.
  - **Bedingungen:** höchstens eine Tür je Szene, ungedreht, in `groesse` 1, mit Blick nach +z. Ihre Maße stehen in `OEFFNUNG`, `tuer.test.ts` vergleicht sie mit dem Modell und mit `eingang` und `absprung` in `theke`.
  - **Modulgrenzen:** passt. `grafik` darf `engine` benutzen und liest darüber die Palettenfarben `nacht` und `holz-hell`. Fehlt eine davon, bricht das Spiel beim Aufbau ab.
  - **Bekannte Grenzen:** Blendet die Sicht von oben (B-034) die Tür nur aus, bleibt ein Gast an ihrer Stelle dunkel. Ein Gehweg hinter der Tür (Design-Dokument 4, ohne Phase) würde ebenfalls verdunkelt und braucht eine andere Lösung.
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

### Vereinbart für Phase 1

Die Typen stehen im Code. Entwickler können gegen sie arbeiten, auch wo die Umsetzung noch fehlt.

| Typ | Ort | Umsetzung durch |
|---|---|---|
| `Spiel`, `ErzeugeSpiel`, `Eingabe`, `Ereignis`, `Gezogen` | `game/src/schema/spiel.ts` | gameplay-entwickler: `erzeugeSpiel` in `gameplay` |
| `Anzeige` in 3D | `game/src/schema/spiel.ts` | gameplay-entwickler: `erzeugeArbeitsplatz` in `ansicht` |
| `Anzeige` als Oberfläche, `ErzeugeOberflaeche` | `game/src/schema/spiel.ts` | ui-entwickler: `erzeugeOberflaeche(ziel)` in `ui` |
| `Speicher` | `game/src/engine/speicher.ts` | engine-entwickler |
| `SpieleKlang` | `game/src/klang/index.ts` | technical-artist |

So greift es ineinander:

```
Finger → engine (leseFinger, Pixel zu %B) → main → gameplay (Spiel.eingabe) → Ereignisse
Bildschleife → main → gameplay (Spiel.vergehen) → Ereignisse
Spiel.stand, finger, gezogen + Ereignisse → ansicht (3D, Klang, Vibration) und ui (Leiste, Blüten)
```

`main.ts` verbindet das so (B-009). `zeigeAuftritt` bleibt, bis die Gäste im Spielstand stehen (B-103):

```ts
const wartend: Ereignis[] = [];
const melde: MeldeEingabe = (eingabe) => void wartend.push(...spiel.eingabe(eingabe));
leseFinger(canvas, melde);
const anzeigen = [erzeugeArbeitsplatz(buehne), erzeugeOberflaeche(oberflaeche)];
starteBildschleife((vergangen) => {
  wartend.push(...spiel.vergehen(vergangen));
  const ereignisse = wartend.splice(0);
  for (const anzeige of anzeigen) anzeige.aktualisiere(spiel, ereignisse, vergangen);
  // dann zeigeAuftritt und zeichne wie bisher
});
```

- **Aufteilung der Anzeige:** `ui` zeigt Blüten, Stufenname, Handgriffleiste, später Bestellkarten und Gästezähler.
  `ansicht` zeigt Werkstücke, Teller, Ablage, Zutatenreihe, Lagertür, Regal, Führungslinien, Hilfe-Hand, Gäste, später Sprechblasen, dazu Funken und Glanzstreifen, und löst Klang und Vibration aus.
- **Karten, Gäste und Sprechblasen anzutippen bewirkt nichts** (Design-Dokument 5). Dafür gibt es keine Eingabe.

#### Der Spielstand

Maßgeblich ist `game/src/schema/spielstand.ts`. Von vier Feldern ist höchstens eines gefüllt: `regalOffen`, `geholt`, `durchgang`, `vorDemChef`. Dazu kommt `ablauf` für alles, was von selbst läuft. Andere Kombinationen weist das Schema ab. `lage(stand)` nennt den Namen, niemand fragt die Felder einzeln ab:

| Lage | Gefüllt | Dauer | Danach | Der Finger zählt |
|---|---|---|---|---|
| `frei` | – | bis zur ersten Zutat oder zur Tür | `uebergang` oder `regalAuf` | auf Zutatenreihe, Tür, Ablage |
| `regalAuf` | `regalOffen` | `regalAuf` | `regal` | nein |
| `regal` | `regalOffen` | bis zum Tipp | `regalZu` | auf Brettern und daneben |
| `regalZu` | `geholt` oder – | `regalZu` | `geholt` oder `frei` | nein |
| `geholt` | `geholt` | bis zum Schnitt oder Einräumen | `nachruecken`, `faechern`, `eingeraeumt` | ja |
| `nachruecken` | `geholt` | `nachruecken` | `geholt` | nein |
| `faechern` | `geholt` | `faechern` | `geholt` | nein |
| `eingeraeumt` | `geholt` | `eingeraeumt` | `frei`, `geholt` wird null | nein |
| `uebergang` | `durchgang` | `uebergang` | `handgriff` | nein |
| `handgriff` | `durchgang` | bis erledigt | `uebergang`, nach dem letzten `blueten` | ja |
| `umlegen` | `durchgang` | `umlegen` | `handgriff`, derselbe | nein |
| `blueten` | `vorDemChef` | `blueten` × `bluetenAbstand` + `bluetenStehen` | `ablageHerein` | nein |
| `ablageHerein` | `vorDemChef` | `ablageHerein` | `bereit` | nein |
| `bereit` | `vorDemChef` | bis alles weg ist | `tellerHinaus` | auf Teller, Zutatenreihe, Tür, Ablage |
| `tellerHinaus` | – | `tellerHinaus` | `frei` | auf der Ablage |

Die Lagen mit Dauer stehen in `ablauf`. Ihre Dauer hat in den Balancing-Daten denselben Namen, nur die der Blüten wird gerechnet.

- **`zutatenreihe`** hat je Platz einen Eintrag, in der Reihenfolge von `zutatenreihe.plaetze` in den Balancing-Daten. Leer ist null, nie Menge 0. Eine Zutat liegt nie auf zwei Plätzen. Nori liegt immer auf dem Platz, der in den Daten `nur: "nori"` nennt.
- **`geholt`** nennt Zutat, Zahl der fertigen Schnitte (`schnitte`) und den laufenden (`angeschnitten`, null solange unberührt). Nötig sind `holen` − 1 Schnitte, ohne `schneiden` keiner. `schnitteOffen` rechnet das aus.
- **Einräumen:** Die Menge steigt sofort um `holen`, höchstens bis `fasst`. Die Zutat kommt in `bekannteZutaten`, `angeschnitten` ist null. `geholt` bleibt bis zum Ende von `eingeraeumt` stehen, damit die Ansicht weiß, welche Unterlage hinausgleitet.
- **Ein Durchgang beginnt nur aus `frei`,** mit der ersten Zutat eines Rezepts und nur, wenn für mindestens eine Sorte alles daliegt (`passendePlaetze`). Der Platz auf der Ablage spielt dabei keine Rolle.
  Das Nigiri beginnt mit `handgriffe: []`. Beim Maki ist das Hinlegen des Blatts schon der erste Handgriff, es beginnt mit einem Eintrag in `handgriffe` und `seit: 0`.
- **Art und Sorte:** `durchgang.sushi` steht von Anfang an fest, `durchgang.rezept` ist null, bis der Handgriff `sortenhandgriff` erledigt ist, also Belag oder Füllung aus der Schüssel genommen ist und liegt. Beim Lachs-Maki ist das die Scheibe vor der Matte, noch vor dem Schnitt. Der Reis setzt es nicht. Welche Handgriffe gelten, sagt `rezeptDesDurchgangs`, nie `durchgang.rezept` selbst.
- **Abgezogen** wird die Menge aus dem Rezept, sobald die Zutat liegt: beim Ablegen mit dem erledigten Handgriff, beim Ausstreichen schon mit dem Haufen auf dem Feld. Bei 0 wird der Platz null.
- **Aktiver Handgriff:** der mit der Nummer `durchgang.handgriffe.length`, gezählt ab 0. Ist einer erledigt, kommt sein Eintrag dazu, `zwischenstand` wird null, `seit` wird 0 und `ablauf` steht auf `uebergang`.
- **`zwischenstand`** stimmt auch mitten in der Geste. Beim Ablegen ändert er sich erst beim Loslassen, sonst mit jeder Fingerbewegung.
  Beim Schneiden sagt die Länge von `abstaende`, wie viele Schnitte fertig sind, und damit, welcher Eintrag aus `schnitte` im Rezept gerade daliegt.
- **`versatz`** am fertigen Handgriff ist das, was zu sehen ist: Richtung wie gemessen, Länge nach Note aus `versatz` in den Balancing-Daten, bei Sauber [0, 0]. Die Grenzen für den Betrag stehen nur dort.
  Nennt ein Tippen-Handgriff `rueckt`, verkleinert jeder gezählte Tipp den Versatz jenes Handgriffs. Nach dem n-ten ist er noch `versatz.<Zeile>.<Note>` × (1 − n · `jeTipp`) lang, nie unter 0, in derselben Richtung. Nach zwei Tipps ist die Hälfte übrig, [0, 0] bleibt [0, 0].
  Gerechnet wird immer aus der Länge in den Daten, nie aus dem schon verkleinerten Wert, sonst teilte die Rechnung bei manchen Werten durch null. Das Schema verlangt `jeTipp` unter 1, die Zahl der Tipps steht aber im Rezept und damit außerhalb seiner Sicht.
- **Nach dem letzten Handgriff** wandern `rezept` und `handgriffe` nach `vorDemChef`, dazu Stückzahl aus dem Rezept, Qualität, Stufe und Blüten. Das Rezept kommt in `bekannteRezepte`.
- **`ablage`** ist eine Liste für alle Sorten, das älteste Stück zuerst. Nigiri und Maki haben je einen Platz, egal welche Sorte. Das i-te Stück einer Art liegt am i-ten Ort ihres Platzes. Nimmt später ein Gast eines weg, rücken die übrigen dadurch von selbst auf.
- **Ablauf der Zeit:** Ein Abschnitt ist zu Ende, sobald `seit` seine Dauer bis auf 0,000001 Sekunden erreicht. So stört kein Rundungsfehler. Was von `sekunden` übrig ist, zählt für den nächsten Abschnitt, mindestens aber 0: `seit` wird nie negativ.
- **Kreisen** ist fertig, sobald `winkel` die nötigen Grad (`runden` × 360) bis auf 0,000001 erreicht. Diese Toleranz und die für die Zeit sind eine Konstante in `gameplay`, keine Stellschraube. Abstände und Noten werden ohne Toleranz verglichen.
- **Reihenfolge der Ereignisse:** Schließt eine Eingabe einen Handgriff ab, kommen sie so: `teilschritt`, `handgriffFertig`, `durchgangFertig`. Was nicht zutrifft, fehlt. Ablegen, Kreisen und Ausstreichen haben keinen Teilschritt, `durchgangFertig` kommt nur nach dem letzten Handgriff. Der zweite gezählte Tipp beim Andrücken und der letzte Schnitt eines Handgriffs ergeben also `teilschritt` und `handgriffFertig`. Das Noriblatt ergibt `durchgangBegonnen` und `handgriffFertig`.
  Das gilt für alle Gesten. `stand` ist dann schon der neue, Ansicht und Oberfläche sehen nie den Stand zwischen zwei Ereignissen.
- **Überbleibsel:** `plaetze`, `tellerzaehler` und `zuletztServiert` benutzt niemand, B-103 ersetzt sie.

**Was die Regeln nie erzeugen dürfen.** Das Schema prüft nur, was es ohne Rezept und Balancing-Daten sehen kann. Diese Stände lässt es durch, die Tests in `gameplay` müssen sie ausschließen:

- ein Rezept oder eine Zutat, die es nicht gibt, oder mehr Stücke einer Art auf der Ablage, als ihr Platz Orte hat
- mehr in einer Schüssel, als die Zutat `fasst`, oder mehr Schnitte als `holen` − 1
- `rezept: null`, obwohl Belag oder Füllung schon liegt, ein `rezept`, bevor das so ist, oder eines von anderer Art als `sushi`
- ein Maki ohne fertigen Handgriff, oder Nori auf einem anderen als seinem Platz
- alle Handgriffe fertig, aber noch ein `durchgang`
- ein Zwischenstand, der nicht zur Geste des aktiven Handgriffs passt, oder mit falscher Zahl von Markierungen, mit allen Schnitten fertig oder mit `noetig` bedeckten Kästchen
- `umlegen` ohne einen Zwischenstand mit fertigem Schnitt
- `winkel` unter 0 oder über dem nötigen Winkel
- die Note Sauber mit einem Versatz
- `ablauf.seit` über der Dauer des Abschnitts

Dazu gilt:

- **Unberührt heißt `zwischenstand: null`,** nie ein Zwischenstand aus lauter Nullen. Wer beim Kreisen nur aufsetzt, hat den Handgriff nicht berührt. Ausnahme ist das Ausstreichen: Dort heißt null, dass der Reis noch in der Schüssel ist. Liegt er, gibt es den Zwischenstand, auch mit leerem `bedeckt`.
- **Beim Laden (B-028)** prüft `gameplay` zusätzlich zum Schema, denn die Daten können sich seit dem Speichern geändert haben. Abgewiesen wird ein Stand mit unbekanntem Rezept oder unbekannter Zutat, mit zu vielen Stücken auf der Ablage, mit anderer Zahl von Plätzen in der Zutatenreihe oder mit einem `durchgang`, dessen Handgriffe alle fertig sind.
  Heute prüft `erzeugeSpiel` das nicht: Ein solcher Durchgang stürzt beim ersten Aufsetzen ab. Das schadet nicht, solange nichts geladen wird.

#### Vom Finger zu den Regeln

`leseFinger` (B-006) meldet, `main.ts` reicht jede Meldung sofort weiter, nichts wird bis zum nächsten Bild gesammelt. `Fingereingabe` passt ohne Umwandlung auf `Eingabe`.

- **Es zählt ein Finger:** der erste, der in der Arbeitsfläche aufsetzt, Rand eingeschlossen, bis er abhebt, auch wenn er sie unterwegs verlässt (Design-Dokument 2.2).
  Wer außerhalb aufsetzt, zählt nie und sperrt niemanden, auch wenn er später hineinrutscht. Hebt der zählende ab, zählt erst der nächste, der neu aufsetzt.
- **Ausgewählt wird allein in `leseFinger`,** mit `inArbeitsflaeche` aus dem Schema. Die Regeln könnten es nicht nachholen, denn vom zweiten Finger erfahren sie nie. Sie prüfen ein `aufsetzen` darum nicht noch einmal.
- **%B richten sich nach der Zeichenfläche.** Wer umgekehrt `zuBildschirm` aufruft, übergibt ebenfalls deren Größe.
- **Beim `ziehen` können Orte außerhalb der Arbeitsfläche liegen,** jenseits von ±50 und ±44. Die Regeln grenzen dort selbst ab: Beim Kreisen zählt draußen nichts, Abgelegtes gleitet an den nächsten Rand.
- **Hebt der Finger woanders ab als zuletzt gemeldet,** kommt vor `absetzen` noch ein `ziehen`. Beim Absetzen gilt also der zuletzt gemeldete Ort.
- **`abbrechen`** kommt statt `absetzen` bei Anruf, App-Wechsel, neuer Bildgröße und verlorenem Grafikkontext. Gezogenes liegt danach dort, wo es aufgenommen wurde, egal wie weit der Weg war, und wird nicht bewertet. Ein Kreis behält seinen Fortschritt. Von dieser Berührung kommt danach nichts mehr, das nächste `aufsetzen` kann sofort folgen.
- **Eingaben und Zeit:** `eingabe` lässt keine Zeit vergehen. Ein Ablauf, den eine Eingabe auslöst, beginnt bei 0 und zählt ab dem nächsten `vergehen`. Der Fehler ist höchstens ein Bild lang.
- **Je Bild** können mehrere `ziehen` kommen, direkt vor `absetzen` noch eines. Ein Tipp kann ganz ohne `ziehen` sein. Alle Eingaben kommen vor dem `vergehen` desselben Bilds an.
- **Abmelden** (die Funktion, die `leseFinger` zurückgibt) mitten in einer Geste meldet kein Ende. Wer abmeldet, gibt danach selbst `{ art: 'abbrechen' }` an das Spiel (B-009), sonst bleibt Gezogenes am Finger hängen.
- **Neu aufsetzen:** `ziehen` und `absetzen` wirken nur, wenn das `aufsetzen` davor etwas ergriffen hat und der Handgriff noch derselbe ist. Endet das Kreisen bei 720 Grad unter dem Finger, bewirkt dieser bis zum nächsten Aufsetzen nichts mehr. `Spiel.finger` nennt seinen Ort trotzdem weiter.

Was die Regeln beim `aufsetzen` ergreifen:

| Lage | Wo | Was |
|---|---|---|
| `frei` | höchstens `reiheGreifradius` neben einem gefüllten Platz, der nächste zählt | Beginnt ein Rezept mit dieser Zutat: `gezogen: { was: 'zutat', platz }`. Sonst `platzWippt` |
| `frei` | Rechteck der Tür | `regalGeoeffnet`, Lage `regalAuf` |
| `regal` | Brett einer Zutat (Rechteck `lager.brett` um `regal.ort`) | Hat `nimmtAuf` einen Platz: `geholt`, Lage `regalZu`. Sonst `platzWippt` mit ihrer Schüssel, das Regal bleibt offen |
| `regal` | außerhalb des Regals | `regalGeschlossen`, Lage `regalZu`. Im Regal neben den Brettern geschieht nichts |
| `geholt`, noch zu schneiden | höchstens `linieGreifabstand` neben der Linie, beim angefangenen Schnitt neben dessen Ende | nichts wird gezogen, der Schnitt zählt ab hier |
| `geholt`, fertig | höchstens `durchmesser` / 2 neben `unterlage.ort` | `gezogen: { was: 'geholtes' }` |
| `handgriff`, kreisen | überall in der Arbeitsfläche | nichts wird gezogen, der Winkel zählt ab hier |
| `handgriff`, ablegen von einem Ort | höchstens `ablegenGreifradius` neben der Mitte des Gegenstands. Er liegt bei `zwischenstand.ort`, sonst bei `start`. Weiter weg greift der Finger nichts, auch wenn er danach darüberfährt | `gezogen: { was: 'gegenstand' }` |
| `handgriff`, ablegen aus der Schüssel | wie bei `frei` | Steht der Platz in `passendePlaetze`: `gezogen: { was: 'zutat', platz }`. Sonst `platzWippt` |
| `handgriff`, tippen | höchstens `tippenRadius` neben einer Markierung | `teilschritt` oder `federt` |
| `handgriff`, ausstreichen ohne Zwischenstand | wie bei `frei` | wie beim Ablegen aus der Schüssel |
| `handgriff`, ausstreichen mit Zwischenstand, und rollen | überall in der Arbeitsfläche | nichts wird gezogen, der Weg zählt ab hier |
| `handgriff`, linie | wie beim Schneiden in `geholt` | nichts wird gezogen, der Schnitt zählt ab hier |
| `bereit` | höchstens `teller.durchmesser` / 2 neben `teller.ort` | `gezogen: { was: 'fertiges' }` |
| `bereit` | gefüllter Platz der Zutatenreihe oder Tür | `fertigesWippt` |
| `frei`, `bereit`, `tellerHinaus` | im Rechteck der Ablage, Rand eingeschlossen | nichts. Liegt etwas darauf, kommt `ablageWippt` mit der Art des Stücks, dessen Ort dem Finger am nächsten ist |

- **Tür und Bretter** wirken beim Aufsetzen, wie jeder Tipp. Danach muss der Finger neu aufsetzen.
- **Linie folgen** ist ein eigener Baustein aus einer `Linie` und einem `Linienstand`. Er weiß nicht, ob er zu einem Handgriff oder zu `geholt` gehört.
  Ein fertiger Schnitt meldet `geschnitten`, erhöht `schnitte`, setzt `angeschnitten` auf null und beginnt `nachruecken`, der letzte `faechern`. Die Note kommt aus `grenzwerte.schnitt` und wird nicht gespeichert.
  Im Handgriff kommt sein mittlerer Abstand ans Ende von `abstaende`, dazu `teilschritt` und der Ablauf `umlegen`. Nach dem letzten ist stattdessen der Handgriff fertig, mit dem einfachen Mittel aller Abstände.
- **Ausstreichen:** Ein Kästchen ist bedeckt, sobald der Fingerweg, nicht nur sein Ende, seiner Mitte auf `ausstreichenFingerradius` nahe kommt. Fertig bei `noetig`. Gemessen wird der Anteil von `wegAussen` am ganzen Weg, in Prozent.
- **Rollen:** Es zählt nur neuer Weg nach oben, jeder Zug beginnt dort, wo er aufsetzt. Geht der Finger zurück, zählt er erst wieder über seiner höchsten Stelle in diesem Zug. Seitliches zählt nur zusammen mit gezähltem Weg, also nicht beim Zurückgehen.
  Je `weg` / `abschnitte` kommt ein `teilschritt`, bei einem schnellen Zug auch mehrere auf einmal. Was über `weg` hinausgeht, zählt nicht mehr.
- **`gezogen.ort`** ist die Mitte des Gegenstands, also der Finger plus `ablegenSchwebehoehe` in y, und gilt sofort. Das Hinaufgleiten zeigt nur die Ansicht. Solange etwas gezogen wird, ändert sich `stand` nicht.
- **Mindestweg:** Bei jedem `absetzen` mit Gezogenem prüfen die Regeln zuerst die gerade Strecke vom Aufsetzpunkt zum letzten Fingerort. Ist sie kürzer als `gesten.ablegenMindestweg`, ist nichts geschehen: `gezogen` wird null, `stand` bleibt unverändert, es gibt kein Ereignis. Ist sie genau so lang, zählt der Zug schon.
  Der zurückgelegte Weg spielt keine Rolle. Den Aufsetzpunkt merken sich die Regeln neben dem Spielstand, er wird nicht gespeichert.
  Das Zurückgleiten ist weder `ablauf` noch Ereignis und sperrt nichts: Der Spieler darf sofort wieder zugreifen. Dabei zählt der Ort im Spielstand, nicht der, den das Bild gerade zeigt.
- **Ablegen beim Handgriff,** ab dem Mindestweg. Es zählt der Abstand von `gezogen.ort` zu `ziel`:

| Beim Loslassen | Im Spielstand | Ereignis |
|---|---|---|
| höchstens `ablegenZielradius` daneben | Der Handgriff ist fertig, mit Note und `versatz` | `handgriffFertig`, beim letzten danach `durchgangFertig` |
| weiter daneben | `zwischenstand.ort` ist `gezogen.ort`, auf die Arbeitsfläche begrenzt | keines |

  Kam der Gegenstand aus einer Schüssel, bleibt er im zweiten Fall nicht liegen, sondern gleitet zurück: Der Stand bleibt unverändert, es gibt keinen `zwischenstand`. Im ersten Fall wird dazu die Zutat abgezogen und beim `sortenhandgriff` das `rezept` gesetzt.

- **Die erste Zutat, der Haufen und die geholte,** ebenfalls ab dem Mindestweg und ohne Note:

| Gezogen | Beim Loslassen | Im Spielstand | Ereignis |
|---|---|---|---|
| erste Zutat, erster Handgriff kreisen | höchstens `beginnenZielradius` neben `mitte`, der Platz steht in `passendePlaetze` | Zutat abgezogen, neuer `durchgang`, Lage `uebergang` | `durchgangBegonnen` |
| erste Zutat, erster Handgriff ablegen | höchstens `ablegenZielradius` neben `ziel`, der Platz steht in `passendePlaetze` | ebenso, und der Handgriff ist fertig, mit Note und `versatz` | `durchgangBegonnen`, `handgriffFertig` |
| erste Zutat | ebenso nah, aber es fehlt etwas | unverändert | `tuerWippt` |
| erste Zutat | weiter daneben | unverändert | keines |
| Haufen zum Ausstreichen | höchstens `beginnenZielradius` neben der Mitte des Felds | Zutat abgezogen, `zwischenstand` mit leerem `bedeckt`, kein Ablauf | keines |
| Haufen zum Ausstreichen | weiter daneben | unverändert | keines |
| geholte Zutat | höchstens `ablegenZielradius` neben einem Platz aus `passendePlaetze`, der nächste zählt | eingeräumt, Lage `eingeraeumt` | `eingeraeumt` |
| geholte Zutat | sonst irgendwo | unverändert | keines |

- **Ablegen auf die Ablage** ist keine eigene Eingabe, sondern `aufsetzen`, `ziehen`, `absetzen` in der Lage `bereit`. Ab dem Mindestweg zählt beim Loslassen der Abstand von `gezogen.ort` zu `ablage.ort`:

| Beim Loslassen | Im Spielstand | Ereignis |
|---|---|---|
| höchstens `fangbereich` daneben, für alle Stücke ist Platz | Stücke kommen ans Ende von `ablage`, `vorDemChef` wird null, Lage `tellerHinaus`, `kenntAblage` wird true | `abgelegt` |
| ebenso, aber nur für einige ist Platz | So viele wie passen kommen auf die Ablage, der Rest bleibt in `vorDemChef`, Lage bleibt `bereit` | `abgelegt` |
| ebenso, der Platz ist voll | unverändert | `ablageWippt` |
| sonst irgendwo | unverändert | keines |

- **Hinüberschieben** zum Gast passt ohne Umbau dazu: `Gezogen.ziel` bekommt neben `{ art: 'ablage' }` einen Gast, `was` bekommt die Stücke von der Ablage, und aus „sonst irgendwo" wird bei genug Weg nach oben das Servieren.

#### Was die Ansicht zeigt

Die Ansicht rechnet keine Regel nach. Je Bild stellt sie alles nach `stand`, `finger` und `gezogen` auf, Ereignisse lösen nur Zusätzliches aus (Funken, Glanz, Wackeln, Federn, Wippen, Klang, Vibration).

| Lage | Was zu sehen ist |
|---|---|
| `uebergang`, `handgriff` | `aufbau` des aktiven Handgriffs, dazu was der Finger bewegt (nächste Tabelle). Beim ersten Übergang gleiten Ablage und Tür nach rechts hinaus, danach sind sie weg. Der erste ist der mit 0 fertigen Handgriffen, beim Maki der mit 1 |
| `umlegen` | wie `handgriff`. Die Teile gleiten von dort, wo der letzte Schnitt sie getrennt hat, auf die `orte` des nächsten, siehe „M5: Maki schneiden" |
| `blueten` | Teller bei `teller.ort`, darauf der `gegenstand` des letzten Handgriffs, um dessen `versatz` daneben. Beim Prachtstück leuchtet der Teller, siehe unten |
| `ablageHerein` | ebenso, ohne Leuchten. Ablage und Tür gleiten von rechts herein |
| `bereit` | Teller mit Sushi, Ablage mit ihren Stücken, Tür |
| `tellerHinaus` | Der leere Teller gleitet nach unten hinaus. Ablage, Tür |
| `frei` | Ablage, Tür |
| `regalAuf`, `regal` | Regal mit `regal.modell` jeder Zutat auf ihrem Brett. In `regalAuf` gleitet es von rechts herein, Ablage und Tür hinaus |
| `regalZu` | Das Regal gleitet nach rechts hinaus. Mit `geholt` kommt die Unterlage mit der Zutat von rechts, sonst Ablage und Tür |
| `geholt`, `nachruecken`, `faechern` | `unterlage`, darauf die Zutat (unten) |
| `eingeraeumt` | Die leere `unterlage` gleitet nach rechts hinaus, Ablage und Tür herein |

- **Die Zutatenreihe** ist zu sehen, solange der Handgriff nicht `reiheWeg` nennt: je Platz sein `modell`, darin der letzte Füllstand mit `ab` ≤ `menge`. Die Plätze aus `passendePlaetze` leuchten, aber nur in `geholt` und `handgriff`.
  Im Übergang zum ersten Handgriff mit `reiheWeg` gleitet sie nach links hinaus. Nennt der letzte Handgriff es, fehlt sie auch in `blueten` und kommt in `ablageHerein` zurück.
- **Die geholte Zutat:** Was nicht geschnitten wird, liegt als `modell` bei `unterlage.ort`. Beim Schneiden besteht der Block aus `holen` − `schnitte` Scheiben (`block.modell`), jede `block.breite` / `holen` breit, die rechte Kante immer an derselben Stelle.
  Die übrigen liegen als `faecher.modell` um `faecher.ort`, von einer zur nächsten um `abstand` versetzt. Nach dem letzten Schnitt liegt der Fächer mit allen Scheiben bei `unterlage.ort` und wird als Ganzes gezogen.
- **Die erste Zutat am Finger** sieht aus wie im ersten Handgriff ihres Rezepts: beim Kreisen die erste Stufe, beim Ablegen der `gegenstand`. Dessen Umriss liegt am `ziel`, solange sie am Finger hängt. Sie ist dasselbe Teil wie danach das Werkstück, so gleitet sie ohne Sprung an ihren Ort.
- **Was aus einer Schüssel kommt,** wächst in `bewegung.wachsen` auf seine Größe und schrumpft auf dem Rückweg.

| Geste | Woher die Ansicht es weiß |
|---|---|
| Kreisen | Modell bei `mitte`: die letzte Stufe mit `ab` ≤ `zwischenstand.winkel`, ohne Zwischenstand die erste. Gedreht um `zwischenstand.drehung`, links herum zählt dazu, also `rotation.y` mit demselben Vorzeichen. Fortschritt: `winkel` / (`runden` × 360). Fingerort: `Spiel.finger` |
| Ablegen | Der Gegenstand liegt bei `gezogen.ort`, sonst bei `zwischenstand.ort`, sonst bei `start`. Nennt `start` eine Zutat, ist er nur am Finger zu sehen |
| Linie folgen | Der Schnitt reicht von `von` bis `bis` der Messstrecke, aus `angeschnitten`. Im Handgriff liegt dazu der Eintrag aus `schnitte` mit der Nummer `abstaende.length` da, ohne Zwischenstand der erste: `modell` an jedem seiner `orte` |
| Ausstreichen | Ohne Zwischenstand ist `haufen` nur am Finger zu sehen. Danach liegt er in der Mitte des Felds und wird kleiner, je mehr bedeckt ist. Von `wird` ist zu sehen, was in den Kästchen aus `bedeckt` liegt, in der Mitte des Felds |
| Rollen | `rolle` liegt bei `kante`, um `zwischenstand.weg` nach hinten gerückt, und wächst dabei auf volle Größe. Was im `aufbau` flach daliegt, endet vorn an ihr |
| Tippen | Markierung i ist zu sehen, solange `abstaende[i]` null ist oder es noch keinen Zwischenstand gibt |
| Fertiges ziehen | Alle Stücke schweben bei `gezogen.ort`, klein und gerade. Nennen seine Teile `neben`, schrumpfen die Abstände mit. Ist `gezogen.ziel` gesetzt, leuchten auf der Ablage die nächsten freien Orte, so viele wie `ziel.stuecke` |

- **Leuchten beim Prachtstück (B-024):** Der Teller leuchtet, solange die Lage `blueten` ist, `vorDemChef.stufe` die letzte Stufe aus `qualitaetsstufen` ist und `ablauf.seit` ≥ `vorDemChef.blueten` × `bluetenAbstand`. Das ist von der dritten Blüte bis zum Verblassen, 1 Sekunde lang, und kommt ohne Ereignis aus.
  Alle Modelle teilen sich ein Material. Zum Leuchten braucht der Teller darum eine eigene Kopie davon (`clone`), deren `emissive` zusätzlich leuchtet.
- **Kein Ereignis** gibt es für „daneben losgelassen", „Mindestweg nicht erreicht", „abgebrochen" und „zurück auf den Teller" (nur beim belegten Platz kommt `ablageWippt`). Die Ansicht erkennt alle daran, dass `gezogen` null wird: Der Gegenstand gleitet dann in `bewegung.absinken` dorthin, wo er nach `stand` liegt, eine Zutat in ihre Schüssel.
- **Wippen:** `platzWippt`, `tuerWippt`, `fertigesWippt` und `ablageWippt` dauern alle `bewegung.federn`.
- **`gezogen.ziel`** sagt nur, ob auf der Ablage Platz ist, nicht ob der Finger richtig steht.
- **Nach dem Kreisen** ist die Drehung des Reises nicht mehr im Spielstand, denn `zwischenstand` ist null. Fürs Querdrehen im Übergang zählt das zuletzt gezeigte Bild. Gibt es keines, liegt der Ballen gleich quer.
- **Werkstück oder Modell:** Ein Name aus `aufbau` oder `gegenstand` wird zuerst in `werkstuecke` des Rezepts gesucht. Steht er dort, besteht das Werkstück aus diesen Teilen, sonst ist es ein Modell dieses Namens.
  `fassungNach` hängt die Note jenes Handgriffs an den Modellnamen (`reisballen-sauber`), `versatzNach` verschiebt das Teil um dessen `versatz`. Beides steht in `durchgang.handgriffe` und danach in `vorDemChef.handgriffe`, an der Stelle, die der Handgriff im Rezept hat.
  Teile mit `neben` liegen auf gleicher Höhe nebeneinander: fertige Stücke oder Abgeschnittenes wie die Lachsstreifen. Vom letzten `gegenstand` sind dann nur so viele zu sehen, wie `vorDemChef.stuecke` sagt, die ersten zuerst.
- **Übergänge:** Alles gleitet von dort, wo es im Bild davor stand, an seinen neuen Ort. Der Anteil ist `ablauf.seit` geteilt durch die Dauer. Dasselbe Teil erkennt sie am Modellnamen ohne Note, beim Kreisen an `wird`.
  Neues kommt von `von`, ohne Angabe vom Bildrand: bei x bis 0 von links, sonst von rechts. Was im neuen `aufbau` fehlt, geht dorthin zurück, wenn es ein `von` hat, etwa Bambusmatte und Schneidebrett. Alles andere ist im neuen Werkstück aufgegangen und verschwindet.
  Gibt es kein Bild davor, etwa nach dem Laden, steht alles gleich am neuen Ort.
- **Loslassen:** Im Spielstand ist es sofort geschehen, die Ansicht gleitet in Bildzeit nach (`bewegung`). Ein neuer Übergang beginnt dort, wo das Teil gerade zu sehen ist.
- **Größe auf der Ablage:** Dort und am Finger liegt das Modell `ergibt.modell`, verkleinert auf `ergibt.breite`. Siehe „Kleine Stücke".
- **Fehlt ein Modell,** steht ein Platzhalter da, 20 × 10 × 20, beim Teller in seinem Durchmesser aus den Daten. Ausnahme: Fehlt eine spätere Stufe beim Kreisen, bleibt die vorige stehen.
- **Hilfe-Hand:** Sie zählt selbst in Bildzeit, wie lange `finger` null ist (`hilfeNach`). Sofort erscheint sie, wenn das Rezept nicht in `bekannteRezepte` steht. Beim Holen, Schneiden und Einräumen erscheint sie sofort, wenn die Zutat nicht in `bekannteZutaten` steht. Was sie dort und in der Lage `frei` zeigt, steht im Design-Dokument 2.9: Ist `passendePlaetze` nicht leer, zieht sie von dort, sonst tippt sie auf die Tür. In der Lage `bereit` zeigt sie das Ablegen, wenn auf der Ablage Platz ist, sofort bei `kenntAblage: false`.
  Nach dem Laden eines Spielstands erscheint sie ebenfalls sofort (Design-Dokument 2.8). Woran die Ansicht das erkennt, legt B-028 fest, bis dahin wird nichts geladen.

#### Hinweise aufstellen (in Prüfung, B-135)

`grafik` baut Führung, Zielumriss, Markierung und Hilfe-Hand als flache Netze in der Ebene y = 0, Maße in %B. Wohin sie kommen, bestimmt `ansicht`:

- **Je Netz eine eigene `Group`** auf der Arbeitshöhe h + 0,2, Ort nach Regel 1 und Streckung nach Regel 2 für diese Höhe (siehe „Vom Bildschirm in die Welt"). Ausnahme ist der Umriss auf der Ablage, siehe Regel 3.
- **Nicht über `lege()` und nicht in die Liste der Unterlagen.** Sonst sucht der Hinweis selbst eine Auflage, oder ein Werkstück stellt sich auf ihn.
- **Der Umriss bei N3** gehört nicht in die `Group` des Ballens. Sie hat eine andere Arbeitshöhe.
- **Ein- und ausblenden** über `material.opacity`, jedes Netz hat sein eigenes Material.
- **Die Hilfe-Hand** hat ihren Ursprung in der Fingerkuppe: Wo sie steht, tippt sie.

#### Was die Oberfläche zeigt

Sie meldet nichts und lässt jede Berührung durch: Tür, Regal und Schüsseln sind Gegenstände im Bild, die Regeln erkennen den Finger darauf. Das Wort „Lager" gehört zum Modell der Tür.

- **Blüten:** In der Lage `blueten` ist Blüte n (ab 1) zu sehen, sobald `ablauf.seit` ≥ n × `bluetenAbstand` ist, höchstens `vorDemChef.blueten`. Der Name `stufe.<vorDemChef.stufe>` kommt mit der ersten. In `ablageHerein` verblassen beide, danach sind sie weg. Ort: über dem Teller bei `teller.ort`.
- **Handgriffleiste:** aus `durchgang` und `rezeptDesDurchgangs`, Noten aus `durchgang.handgriffe`.
- **Orte:** `zuBildschirm` mit der Größe der Zeichenfläche, neu gerechnet, wenn sie sich ändert. CSS-Einheiten wie `vh` weichen auf manchen Handys davon ab.

#### Vereinbarungen, die der spätere Ausbau braucht

Sie kosten jetzt wenig. Nachgerüstet träfen sie Regeln, Ansicht, Oberfläche und gespeicherte Stände zugleich.
Die letzte Spalte sagt, was davon steht. Was als gebaut gilt, ist im Code maßgeblich und wird nicht noch einmal umgebaut.

| Vereinbarung | Wo | Stand |
|---|---|---|
| **Wer hat den Handgriff gemacht:** `durchgang.handgriffe` und `vorDemChef.handgriffe` haben je fertigem Handgriff einen Eintrag `{ von: 'spieler', note, versatz }`. In Phase 2 kommt `{ von: 'chef', punkte }` dazu. | `spielstand.ts` | gebaut (B-062, B-114), der Chef fehlt |
| **Beliebig viele Hocker:** `plaetze` ist eine Liste ohne feste Länge. Die Länge der Liste im Spielstand sagt, wie viele Hocker es gibt. Kein Modul nimmt eine feste Zahl an. | `spielstand.ts` | gebaut (B-062) |
| **Welches Tier sitzt da:** `wartet` und `bedient` nennen unter `gast` das Modell des Gasts, etwa `gast-katze`, damit nach dem Öffnen derselbe Gast dasitzt. | `spielstand.ts` | gebaut (B-062) |
| **Qualität an einer Stelle:** `gameplay` rechnet Qualität, Stufe und Blüten in einer Funktion aus, mit Punkten, nicht mit Noten. Alle drei stehen in `vorDemChef` und `durchgangFertig`. Niemand leitet die Blüten selbst aus der Zahl ab, denn ein Durchgang ganz vom Chef trägt nie eine Blüte. | `gameplay` | gebaut (B-114, B-013) |
| **Schrittweite egal:** `vergehen(10)` ergibt dieselben Ereignisse in derselben Reihenfolge wie 100-mal `vergehen(0.1)`. Ein Test belegt das. | `gameplay` | gebaut (B-010), mit Gästen offen (B-015) |
| **Anzeigen aus dem Stand:** `ansicht` und `ui` zeigen das Richtige auch dann, wenn sie nur `Spiel.stand` bekommen und keine Ereignisse. Ereignisse lösen nur Bewegung, Klang und Vibration aus. | `ansicht`, `ui` | in Prüfung oder Arbeit (B-008, B-012, B-014, B-120), offen (B-016, B-018, B-119) |
| **Gesten ohne Teller:** Ablegen, Linie folgen und Tippen sind eigene Bausteine, die weder Teller noch Note voraussetzen. Ablage, Schneiden und Einräumen benutzen sie so. | `gameplay` | `game/src/gameplay/gesten/` |
| **Hocker stehen in der Szenendatei:** Eine Szene nennt unter `plaetze` je Hocker Ort und Drehung des Gasts. | Schema `Szene` | gebaut (B-060, B-005, B-110) |

**Zwei Arten von Zeit.** Spielzeit vergeht nur über `Spiel.vergehen` und steuert den `ablauf`, dann Gäste, später Chef und Personal.
Bildzeit ist der Wert `sekunden` in `Anzeige.aktualisiere` und steuert Bewegungen, Kamerafahrt und Licht. Eine Regel hängt nie an der Bildzeit. Eine Bewegung hängt nur dann an der Spielzeit, wenn sie im Spielstand steht, also bei `ablauf`.
In Phase 1 laufen beide gleich schnell.
Der Auftritt aus Sprint 2 hängt an der Bildzeit, die `main.ts` für `zeigeAuftritt` zusammenzählt. Keine Regel darf diese Zeit lesen.
Der Weg eines Gasts kommt dazu, sobald er im Spielstand steht (B-103): Er muss nach dem Laden weitergehen und hängt dann an der Spielzeit.

### Maßstab

In der Nahansicht gilt: **1 Welteinheit = 1 %B**, gemessen auf dem Lack in der Mitte der Arbeitsfläche. Maße aus dem Design-Dokument sind damit Modellmaße.
Ein Lachsblock mit 60 %B Breite ist bei `"voxel": 1` genau 60 Zeichen breit, bei `"voxel": 2` sind es 30.
Achsen: x nach rechts, y nach oben, z zum Spieler. Die Höhe „auf dem Bildschirm" ist auf der Theke die Tiefe.

Derselbe Maßstab gilt später für den ganzen Raum ([0008](entscheidungen/0008-zwei-sichten-ein-raum.md)).

### Vom Bildschirm in die Welt

Gilt für B-008, B-012, B-119 und B-075, später B-022 und B-076. Regel 1 und 2 stehen in `game/src/ansicht/umrechnung.ts`, das Auflegen in `werkstueck.ts` (B-008, in Prüfung). Gründe und verworfene Wege stehen in [0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md).

Die Kamera schaut schräg. Das hat zwei Folgen, und beide gleicht allein `ansicht` aus:

- **Tiefen erscheinen kürzer.** Eine Einheit nach hinten ist auf dem Bildschirm nur 0,86 %B hoch. Das 48 tiefe Brett erschiene 41 hoch, der 30 tiefe Block 26.
- **Höhe schiebt das Bild nach oben,** gut 0,5 %B je Einheit. Die Oberseite des Blocks liegt auf Höhe 15 und erschiene mit ihrer Mitte bei y = +8 statt 0.

Regeln, Rezepte und Modelle wissen davon nichts. Sie rechnen in %B, und Modelle werden so tief gebaut, wie das Design-Dokument sie hoch nennt.

#### Regel 1: Orte über den Sehstrahl

Ein Ort (x, y) in %B gehört immer zu einer **Arbeitshöhe** h. Das ist die Höhe der Fläche, auf die der Finger zeigt, in Welteinheiten über dem Lack.
`ansicht` rechnet `zuBildschirm` aus `engine` und schickt von dort einen Strahl durch die Kamera bis zur waagerechten Ebene auf Höhe h. Der Treffer ist der Ort in der Welt.
Es zählt nur das Seitenverhältnis, als Bildschirm genügt darum `{ breite: kamera.aspect, hoehe: 1 }`. Das stimmt auch nach einer neuen Bildgröße von selbst.
Diese Rechnung läuft nur vom Spiel zum Bild. Den Weg vom Finger zu %B geht allein `engine`, ohne Kamera und ohne Höhe. `ansicht` meldet den Regeln nie einen Ort.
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
- **Gilt für** alles, was auf der Theke liegt und dessen Maße das Design-Dokument in %B nennt, auch Teller, Ablage, Servierbretter und Messer. **Gilt nicht für** Theke, Raum, Hocker und Gäste.

#### Regel 3: Welche Arbeitshöhe

- **Ein Werkstück** hat seine Oberseite als Arbeitshöhe: die Höhe seines Fußes plus seine eigene Höhe. Das Brett hat also 4, der Lachsblock darauf 15 und das Nigiri auf dem Lack 14. `ansicht` liest die Höhe aus dem Modell.
- **Der Fuß** steht auf dem obersten Voxel dessen, was an dieser Stelle darunterliegt, sonst auf dem Lack bei 0. Auf dem Teller ist das 2, nicht sein Rand bei 3, auf der Ablage der Boden der Mulde, ebenfalls 2.
  Maßgeblich ist die Stelle unter seiner Mitte. Überdeckt er etwas nur am Rand, etwa die daneben losgelassene Scheibe den Ballen, steht er auf dessen höchstem Voxel. Sonst steckten beide ineinander.
- **Linie, Führung, Markierungen, Zielumriss, Hilfe-Hand und Messer** liegen auf der Arbeitshöhe des Werkstücks, das bearbeitet wird, auch neben ihm. Bei N2 ist das 10, bei N1 überall 15. Damit nichts flimmert, dürfen sie 0,2 darüber liegen. Auf dem Lack läge die Führung bei N2 vorn unter dem Reis.
- **Der Zielumriss** hat die Arbeitshöhe, die der Gegenstand nach dem Absinken hat.
- **Was der Spieler zieht,** hat die Höhe, auf der seine Oberseite gerade schwebt. So bleibt es genau über dem Finger. Sein Fuß schwebt 2 über dem Höchsten, was sonst auf der Arbeitsfläche liegt.
- **Teile eines Werkstücks** teilen sich eine `Group` mit einem Ort, so passen sie lückenlos aneinander. Auch die Teile bei M5 liegen in einer, die vier Viertel schöben sich sonst um 0,5 ineinander. In der `Group` liegen ihre Mitten höchstens 0,7 %B neben dem Design-Dokument.
- **Stücke auf der Ablage** stehen in der `Group` der Ablage, als wären sie Teile von ihr. Ein Ort (x, y) aus `ablage.plaetze[].stuecke` liegt dort bei x − `ablage.ort[0]` nach rechts und y − `ablage.ort[1]` nach hinten (−z), beim Nigiri also 0 und 8. Das ist die Mitte seiner Mulde. Der Fuß steht auf dem Boden der Mulde, y = 2.
  Regel 1 und die Streckung aus Regel 2 gelten nur für die Ablage selbst, das Stück bekommt dazu bloß seinen Faktor aus „Kleine Stücke". So gleitet es auch von selbst mit ihr herein und hinaus.
  Ort und Streckung der Ablage kommen immer aus dem **leeren** Brettchen, h = 3. Wer die Höhe an der gefüllten `Group` misst, erhält 7,8, und das ganze Brettchen verrutscht, sobald etwas darauf liegt.
  Grund: Legte man die Oberseite nach Regel 1 auf die Mitte der Mulde, stünde das Nigiri rund 1 Einheit über den vorderen Rand der Mulde hinaus. So hat es ringsum Luft, und seine Oberseite erscheint 3 %B höher, bei (29,8, −13,0). Das ist gewollt.
  Die 8 Maki stehen nach derselben Regel ganz in ihrer Mulde, mit 0,5 Luft zum Rand und 1 untereinander.
- **Die Orte in `ablage.plaetze`** sagen damit, wo ein Stück auf dem Brettchen steht, nicht wo seine Oberseite im Bild erscheint. Die Regeln benutzen nur ihre Zahl, `fangbereich` misst zu `ablage.ort`. Dass unter jedem Ort Muldenboden liegt, prüft `game/src/grafik/ablage.test.ts` (B-121, in Prüfung).
- **Der leuchtende Umriss auf der Ablage** liegt in derselben `Group` am selben Ort, 0,2 über dem Boden der Mulde, also bei y = 2,2. Das ist die Ausnahme von der Regel zum Zielumriss.
  `erzeugeZielumriss(modelle, breite)` bekommt `ergibt.breite` und ist dann schon klein, der Faktor aus „Kleine Stücke" kommt nicht noch einmal dazu. So rahmt er genau die Stelle, auf der das Stück aufsetzt. Im Probebild ist er für 1 Nigiri und 8 Maki gut zu erkennen, bei den Maki verdeckt die Wand der Mulde nur den äußeren Saum.
- **Der Lachsblock** ist eine Reihe gleicher Scheiben in einer `Group`, dicht an dicht. Eine Scheibe ist so breit, wie `block.breite` / `holen` sagt.
- **Wird etwas Teil eines Werkstücks,** gleitet es beim Absinken auf die Mitte des unteren Teils, plus `versatz`. Die Scheibe rückt bei N3 dadurch im Bild um 2,2 %B nach oben. In der `Group` ist ein Versatz von (x, y) %B die Strecke x nach rechts und y nach hinten.
- **Wird es nur daraufgestellt,** bleibt es nach Regel 1 dort, wo der Spieler es losgelassen hat: das Nigiri bei N5 auf dem Teller. In der Welt steht es dann 8,6 vor der Tellermitte, im Bild liegt seine Oberseite mitten über dem Teller. Auf die Tellermitte geschoben, spränge es beim Loslassen um 7 %B nach oben. Beides ist an Probebildern verglichen.

#### Arbeitshöhen und Orte für N2 bis N5 und die Ablage

Höhen der Modelle (Reis, Scheibe, Ballen und Ablage aus B-011 und B-121, in Prüfung): Reis in allen Stufen und Ballen 10, Scheibe 4, Ablage 3 mit Muldenboden bei 2, Teller 3, `lachs-nigiri` 14.
Gerechnet mit Regel 1, für Tests auf 0,5 genau. Werden die Modelle anders, ändern sich nur h und damit Welt x und z:

| Was | Ort in %B | Fuß | Arbeitshöhe h | Welt x | Welt z |
|---|---|---|---|---|---|
| N2 Reis, Führung | (0, 0) | 0 | 10 | 0 | 6,1 |
| N3 Ballen | (0, 10) | 0 | 10 | 0 | −5,4 |
| N3 Scheibe schwebt über dem Ziel | (0, 10) | 12 | 16 | 0 | −1,6 |
| N3 Scheibe liegt auf dem Ballen | erscheint bei (0, 12,2) | 10 | 14 | 0 | −5,4 |
| N4 Nigiri | (0, 0) | 0 | 14 | 0 | 8,5 |
| N4 Markierungen | (±10, 0) | – | 14 | ±9,6 | 8,5 |
| N5 Teller | (0, 16) | 0 | 3 | 0 | −17,2 |
| N5 Nigiri wartet | (0, −26) | 0 | 14 | 0 | 36,3 |
| N5 Nigiri schwebt über dem Ziel | (0, 16) | 5 | 19 | 0 | −6,5 |
| N5 Nigiri auf dem Teller | (0, 16) | 2 | 16 | 0 | −8,5 |
| Ablage | (30, −24) | 0 | 3 | 28,5 | 28,4 |
| Kleines Nigiri darauf, 5,8 hoch | erscheint bei (29,8, −13,0) | 2 | 7,8 | 28,5 | 19,2 |

So weit reicht es im Bild, mit der Vorderseite, die unter der Oberseite dazukommt:

| | Oberseite von y bis y | Vorderseite bis |
|---|---|---|
| Reis, Stufe 1 | 15 bis −15 | −21 |
| Nigiri wartet bei N5 | −17 bis −35 | −42 |
| Teller bei N5 | 36 bis −6 | −7 |
| Kleines Nigiri auf der Ablage | −10 bis −16 | −19 |

Nichts davon ragt unten aus der Arbeitsfläche.

#### Kleine Stücke

Auf der Ablage und später beim Gast liegen fertige Stücke verkleinert. Es ist dasselbe Modell wie groß, eigene kleine Modelle gibt es nicht:

- **Wert:** `ergibt.breite` im Rezept, 14 beim Nigiri, 6 beim Maki. Der Faktor ist `ergibt.breite` geteilt durch die Breite der gefärbten Voxel, beim Nigiri 14 / 34 = 0,41. Er gilt für alle drei Achsen und kommt zu Regel 2 dazu.
- **Wo:** nur in `ansicht`, an der `Group` des Stücks. `groesse` in Szenendateien bleibt 1, das Schema braucht keine Ausnahme.
- **Grund:** Das Nigiri schrumpft beim Aufnehmen vor den Augen des Spielers. Ein zweites Modell müsste dabei sichtbar wechseln. Im Probebild ist das verkleinerte Nigiri gut zu erkennen, auf dem Handy ist es nicht geprüft.
- **Maki:** `lachs-maki` ist ein einzelnes Stück, auf dem Teller liegt es achtmal. Das alte Modell `gurken-maki` zeigt mehrere auf einmal und taugt dafür nicht.

#### Was der Spieler bei N1 sieht

Gerechnet, bei allen vier Formaten gleich. Die Höhe des Bretts ist an Probebildern in allen vier Formaten nachgemessen:

| | Bild in %B |
|---|---|
| Brett, Oberseite | 72 breit, 48 hoch, Mitte (11, 0), von y = 23 bis −25. Darunter die Vorderkante bis −27 |
| Lachsblock, Oberseite | zu Beginn 48 breit, 30 hoch, von y = 15 bis −15. Darunter die Vorderseite bis −21 |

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

#### M3: Lachs in Streifen schneiden

Drei Handgriffe mit vorhandenen Gesten, kein neues Feld im Spielstand:

| Handgriff | Geste | Von, nach | Danach |
|---|---|---|---|
| `lachs-hinlegen` | ablegen | Lachsschüssel, (11, −34) | 1 Scheibe ist verbraucht, die Sorte steht fest |
| `lachs-schneiden` | linie, 1 Schnitt | waagerecht bei y = −34 | zwei Streifen |
| `lachs-einlegen` | ablegen | (11, −34), (11, −2) | beide Streifen liegen auf dem Reis |

- **Ort:** Zwischen der vorderen Kante der Matte (y = −24) und dem Ende der Arbeitsfläche (−44) sind 20 frei, die Scheibe ist 16 tief. Sie liegt auf dem Lack. Der Finger ist beim Hinlegen bei y = −44. Er darf die Arbeitsfläche dabei verlassen, denn aufgesetzt hat er an der Schüssel.
- **Die Streifen** liegen nach dem Schnitt versetzt, der vordere nach rechts, der hintere nach links. So sind sie zusammen 56 breit, und fast die ganze Rolle bekommt Lachs. Sie sind ein Werkstück mit `neben` und werden als eines gezogen.
- **Noten:** Alle drei Handgriffe zählen wie jeder andere, auch der Schnitt. Nur das Schneiden im Lager zählt nicht, denn es gehört zu keinem Durchgang.
- **Abbrechen:** Die Scheibe gleitet in die Schüssel zurück und ist nicht verbraucht. Ein halber Schnitt bleibt stehen, gezogene Streifen liegen wieder vor der Matte.
- **Kein `geholt`:** Dieser Schnitt ist ein Handgriff. Darum gilt [0013](entscheidungen/0013-zutaten-im-spielstand.md) weiter.

#### M5: Maki schneiden

- **Was daliegt,** steht im Rezept unter `schnitte`, je Schnitt mit Linie, Modell und den Mitten der Teile. Aus Teil n wird links der Linie Teil 2n des nächsten Schnitts, rechts Teil 2n + 1. Ansicht und Regeln brauchen darum keine eigene Liste, wohin eine Hälfte geht.
- **Umlegen:** Die Teile gleiten erst nach hinten oder vorn, dann zur Mitte, je die halbe Dauer. So schiebt sich keines durch ein anderes.
- **Lage des Bretts:** Mitte bei (0, −6), Teile und Linien bleiben um (0, 0). Die Teile sind 11 hoch und rücken nach Regel 1 nach vorn. Mit dem Brett bei (0, 0) stünde das vorderste Viertel über die Kante, so bleiben vorn und hinten rund 3 Einheiten Rand.
- **Keine nähere Sicht:** Die Rolle ist 60 breit und damit ohne Heranrücken gut zu treffen. Das Design-Dokument sieht das 1,2-Fache vor. Soll es kommen, bleibt die Kamera stehen, nur der Bildausschnitt wird enger (`kamera.zoom`), der Versatz wird neu berechnet, und die Orte im Rezept werden mit 1,2 malgenommen. Regel 1 rechnet dann von selbst richtig.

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
- **Nigiri machen (Sprint 3):** Teller, Ablage und zwei Nigiri gemessen 55 Aufrufe und 31.704 Dreiecke (Probebild). Mit Ballen und Scheibe statt des fertigen Modells, Schale und Stapel gerechnet rund 65, dazu einzelne für Führung und Hand.
- **Bedienen und Maki, gerechnet:** Höchstens 17 fertige Stücke gibt es auf einmal, 9 auf der Ablage und 8 auf dem Teller. Jeder Schub verteilt sie nur um, und bis ein neuer Durchgang fertig ist, haben die Gäste das meiste aufgegessen.

  | Lage | Aufrufe |
  |---|---|
  | Startbild mit zwei Gästen | 43 |
  | dazu Teller, Ablage, zwei Servierbretter | 12 |
  | dazu 17 Stücke zu je 3 | 51 |
  | dazu zwei Sprechblasen mit Bild und Zahl, geschätzt | 24 |
  | **Summe** | **130** |

  Das bleibt unter 150. Gleiche Stücke gemeinsam zu zeichnen (B-122) ist mit der kleinen Ablage also nicht nötig. Nötig wird es, wenn die Ablage aufgewertet wird oder ein dritter Hocker dazukommt: Ab sieben weiteren Modellen ist die Grenze überschritten.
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
| `game/content/rezepte/<id>.json` | `Rezept` | Zutaten, Ertrag, zusammengesetzte Werkstücke und Handgriffe in Reihenfolge, mit Aufbau und Maßen |
| `game/content/zutaten.json` | `Zutaten` | Was im Lager liegt: Mengen, Ort im Regal, Unterlage, Schnitte, Füllstände |
| `game/content/balancing/balancing.json` | `Balancing` | Noten, Grenzwerte, Gesten, Versatz, Abläufe, Bewegungen, Teller, Zutatenreihe, Lager, Ablage, Gäste, Qualitätsstufen |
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
| `plaetze` in der Szene | Wo der Gast sitzt, Mitte seiner Unterseite in Welteinheiten, und seine Drehung in Grad (ohne Angabe 0). Dazu `absprung`, siehe unten | `[{ "ort": [-22, -8, -73], "drehung": 8, "absprung": [-22, -40, -106] }]` |
| `plaetze` im Spielstand | Wie viele Hocker es jetzt gibt, und wer dort sitzt | siehe `game/src/schema/spielstand.ts` |

- Kein Schema begrenzt die Zahl nach oben, weder `Balancing` noch `Szene` noch `Spielstand`.
- Eine Szene darf mehr Plätze nennen, als das Spiel gerade Hocker hat, aber nicht weniger.
- Für `theke` prüft das `game/src/grafik/theke.test.ts`. „Inhalte prüfen" kennt diese Regel nicht. Fehlt ein Modell aus `gaeste.arten`, nennt es das als Hinweis.

**Der Weg zum Platz** steht ebenfalls in der Szene, als zwei Punkte in Welteinheiten. Beide meinen die Mitte der Unterseite des Gasts, und beide liegen auf dem Boden:

| Feld | Sagt |
|---|---|
| `eingang` | Wo jeder Gast auftaucht, in `theke` bei `[0, -40, -184]`. Das Material kennt keine Durchsichtigkeit, Einblenden geht nicht. Der Punkt muss also verdeckt liegen, hier hinter der dunklen Türfläche. |
| `plaetze[].absprung` | Von wo der Gast auf seinen Hocker hüpft. Er liegt hinter dem Hocker, damit niemand zwischen Theke und Gast hindurchläuft. |

- Beide sind freiwillig, gehören aber zusammen: Mit `eingang` braucht jeder Platz einen `absprung`, ohne `eingang` darf keiner einen haben. Das prüft das Schema.
- Ob die Punkte gut liegen (verdeckt, auf dem Boden, hinter dem Hocker), prüft das Schema nicht. Für `theke` prüft das `theke.test.ts`.
- Die Szene legt nur Anfang und Ende fest. Wie der Gast dazwischen läuft, bestimmt `ansicht`.

### Zutaten

Eine neue Zutat ist ein Eintrag in `zutaten.json`, dazu ihre Modelle. Alles, was dort steht, liegt im Regal und lässt sich holen.

| Feld | Bedeutung |
|---|---|
| `holen`, `fasst` | So viel kommt je Holen dazu, so viel passt höchstens in die Schüssel. Geschnittenes muss ganz hineinpassen, alles andere füllt auf |
| `modell` oder `schneiden` | Genau eines: wie es fertig auf der Unterlage liegt, oder wie daraus Scheiben werden |
| `unterlage` | Worauf die geholte Zutat liegt. Beim Nori ist es dasselbe Modell wie sein Platz links |
| `schneiden` | `block` und `faecher` nennen je eine Scheibe als Modell. Es sind `holen` Scheiben, also `holen` − 1 Schnitte. Die Linie liegt eine Scheibe neben der rechten Kante des Blocks, das prüft das Schema |
| `fuellstaende` | Aussehen des Inhalts einer Schüssel, ab Menge 1 |

### Rezept

Jeder Handgriff nennt seine `geste`: `ablegen`, `linie`, `kreisen`, `tippen`, `ausstreichen` oder `rollen`. Die Geste bestimmt, welche Maße dazugehören.
Neue Rezepte mit diesen Gesten brauchen keinen neuen Code in `gameplay`. Eine neue Geste braucht Schema, Regel und Ansicht.

Weitere Felder, deren Name allein nicht reicht:

| Feld | Bedeutung |
|---|---|
| `sushi` | Die Art, Nigiri oder Maki |
| `zutaten` | Was ein Durchgang verbraucht, in der Reihenfolge des Nehmens. Die erste beginnt ihn, die letzte bestimmt die Sorte. Jede nimmt genau ein Handgriff, nur vor `kreisen` liegt die erste schon da |
| `start` (ablegen, ausstreichen) | `{ "zutat": … }` für den Platz mit dieser Zutat, beim Ablegen auch ein Ort |
| `ergibt` | Stücke je Durchgang, Modell eines einzelnen fertigen Stücks und seine Breite auf der Ablage |
| `werkstuecke` | Was mehr ist als ein Modell, je Name eine Liste von Teilen von unten nach oben. `reisballen` hat drei Fassungen je Note, `nigiri` besteht aus Ballen und Scheibe, `maki-bluete` aus 8 Stücken mit `neben`. Siehe „Was die Ansicht zeigt" |
| `von` | Woher etwas hereingleitet, das vorher nicht da war, und wohin es wieder geht |
| `reiheWeg` | Bei diesem Handgriff ist die Zutatenreihe nicht zu sehen |
| `stufen` (kreisen) | Aussehen je gekreistem Winkel |
| `wird` (kreisen, ausstreichen, rollen) | Wie das Werkstück danach heißt. Der nächste Handgriff muss es nennen |
| `schnitte` (linie) | Siehe „M5: Maki schneiden". Was der letzte ergibt, legt der nächste Handgriff ab, jedes Teil mit `neben` |
| `kante`, `rolle`, `abschnitte` (rollen) | Wo die Rolle beginnt, wie sie unterwegs aussieht, und wie oft das Blatt knistert. Das zählt nicht für die Note |
| `versatz` (ablegen) | Welche Zeile aus `versatz` in `balancing.json` gilt: `auflegen` oder `anrichten` |
| `rueckt` (tippen) | Der frühere Handgriff, dessen Versatz die Tipps verkleinern |

Der letzte Handgriff ist immer `ablegen`, denn er bringt das Fertige auf den Teller. Das und die Verweise zwischen den Handgriffen prüft das Schema, auch dass sich das Rezept beginnen lässt, dass jeder Schnitt alle Teile halbiert, dass der nächste Handgriff genau diese Teile ablegt und dass am Ende so viele Stücke daliegen, wie `ergibt` sagt.
**Eine neue Sorte** muss bis vor ihrem `sortenhandgriff` dieselben Zutaten, Mengen und Handgriffe haben wie die erste Sorte ihrer Art. Das prüft „Inhalte prüfen".

`aufbau` und `gegenstand` nennen Werkstücke oder Modelle. „Inhalte prüfen" listet auf, welche Modelle noch fehlen. Das ist ein Hinweis, kein Fehler.
Berücksichtigt sind auch `werkstuecke` mit ihren Fassungen, `stufen`, `ergibt`, Zutaten, Schüsseln, Lager, Teller, Ablage und Gäste. Ein Fehler ist es, wenn ein Rezept eine unbekannte Zutat oder mehr davon verlangt, als eine Schüssel fasst, wenn für seine Art der Platz auf der Ablage fehlt, oder wenn sein letzter Handgriff nicht bei `teller.ort` endet.
Das Schema sieht immer nur eine Datei. Was zwei Dateien verbindet, gehört in dieses Werkzeug.
Solange ein Modell fehlt, zeigt `ansicht` einen einfachen Platzhalter (B-008, in Prüfung). `ladeModell` bricht bei einem fehlenden Modell mit einem Fehler ab.

`aufbau` kennt nur x und y in %B, keine Höhe. Überdecken sich zwei Einträge, liegt der spätere auf dem früheren: der Lachsblock auf dem 4 dicken Schneidebrett, das Noriblatt auf der Bambusmatte.
Das Anheben übernimmt `ansicht` (B-008, in Prüfung). Positionen und Messungen auf dem Bildschirm verschiebt es nicht, siehe „Vom Bildschirm in die Welt".

### Balancing

`balancing.json` ist der einzige Ort für diese Zahlen. Die Startwerte und die Maße in den Rezepten stammen aus dem Design-Dokument vom Kickoff.
Die Zielwerte (Design-Dokument, Abschnitt 6) bleiben dort, weil das Spiel sie nicht liest.

Felder, deren Name allein nicht reicht:

| Feld | Bedeutung |
|---|---|
| `gesten.kreisenHoechstabstand` | Größere Abstände zwischen Finger und Führung zählen als dieser Wert. Den Fortschritt begrenzt er nicht. |
| `gesten.kreisenToteZone` | Näher an der Mitte zählt nichts, weder Fortschritt noch Note |
| `gesten.ablegenMindestweg` | Kürzer gezogen ist nichts geschehen, gemessen als gerade Strecke vom Aufsetzen zum Loslassen. Gilt für jedes Ablegen, auch auf die Ablage |
| `versatz.jeTipp` | Anteil des ursprünglichen Versatzes, um den ein gezählter Tipp zurechtrückt. Kleiner als 1 |
| `ablauf` | Spielzeit, siehe „Der Spielstand". `bluetenAbstand` liegt auch vor der ersten Blüte |
| `bewegung` | Bildzeit, nur für `ansicht` |
| `gesten.reiheGreifradius`, `gesten.beginnenZielradius` | Wie nah der Finger an einer Schüssel aufsetzen muss, und wie nah an der Mitte landen muss, was danach geknetet oder verteilt wird |
| `teller.ort` | Dort wird angerichtet, und dort bleibt der Teller liegen. Gleich dem `ziel` des letzten Handgriffs |
| `zutatenreihe.plaetze` | Ein neues Spiel hat so viele Plätze. Neue kommen ans Ende, damit Platz n im Spielstand Platz n bleibt. `nur` macht aus einer Schüssel für alles den eigenen Platz einer Zutat |
| `ablage.plaetze[].stuecke` | Ein Ort je Stück, in der Reihenfolge des Hinlegens: von hinten links nach vorn rechts. Ihre Zahl ist zugleich, wie viele hinpassen. Gemeint ist die Stelle auf dem Brettchen, siehe „Regel 3" |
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
| Einkaufszettel, Einkauf, Lager mit begrenztem Vorrat | 2 | `gameplay` und `ui`, Lagerort als Feld in `zutaten.json` | Der Vorrat im Lager ist ein eigenes Feld im Spielstand, nicht die Zutatenreihe. |
| Reis zubereiten | 2 | `zutaten.json` und `gameplay`, vor dem Einräumen | Gesten hängen weder an einem Teller noch an einer Bestellung. |
| Lichtstimmung nach Uhrzeit | 3 | siehe unten | Die Regeln erfahren die Uhrzeit nie. |
| Einrichten | 3 | eigenes Schema, eigener Dateibereich | Vom Spieler aufgestellte Dinge stehen im Spielstand, nicht in Szenendateien. |
| Personal | 4 | `gameplay`, über `vergehen` | Mehrere arbeiten gleichzeitig, auch während der Spieler schneidet. Das trägt, weil Finger und Zeit getrennt in die Regeln gehen. |
| Ablage aufwerten | offen | `balancing.json` nennt Orte und Plätze je Ausbaustufe, der Spielstand die Stufe | Nirgends eine feste Zahl von Plätzen. Vorher die Zeichenaufrufe prüfen (B-122). |
| Laufband | 4 | `gameplay` und `ansicht` | Fertige Stücke liegen dann in einer weiteren Liste, wie heute auf der Ablage. |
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

- **Inhalt:** Der vollständige Zustand der Regeln, Schema `Spielstand` in `game/src/schema/spielstand.ts`. Einen zweiten Zustand gibt es nicht ([0006](entscheidungen/0006-spielregeln-ohne-bildschirm.md)).

Das Schema ist gebaut. Gespeichert und geladen wird noch nichts, das kommt mit B-028. Vereinbart ist dafür:

- **Ort:** `localStorage` des Browsers, Eintrag `cozy-sushi/spielstand`, als JSON. Er wird sofort geschrieben und passt so zum plötzlichen App-Wechsel.
- **Wann:** nach jedem Absetzen, nach jedem Ereignis und wenn die Seite in den Hintergrund geht. Im letzten Fall erhält gameplay zuerst `abbrechen`.
- **Laden:** `main.ts` liest, `gameplay` prüft gegen das Schema. Steht `ablauf` auf `blueten` oder `ablageHerein`, wird er beim Laden null: Das Sushi liegt dann gleich bereit (Design-Dokument 2.8).
- **Mitten in der Geste:** Der Stand ist immer gültig, denn Gezogenes steht nicht darin. Auch ohne vorheriges `abbrechen` geht nichts verloren.
- **Versionen:** Das Feld `version` zählt hoch, sobald sich der Aufbau ändert. Für jeden Schritt gibt es in `gameplay` eine Funktion von n nach n+1.
  Das gilt ab dem ersten ausgelieferten Build, der speichert (B-028). Bis dahin darf sich Version 1 noch ändern, ohne dass alte Stände umgewandelt werden.
- **Test:** Zu jeder ausgelieferten Version liegt ein Beispielstand in `game/tests/spielstaende/`, der sich weiter laden lassen muss.
- **Unlesbarer Stand:** nie löschen, sondern unter `cozy-sushi/spielstand-defekt` ablegen und neu beginnen.
- **Grenze:** Der Stand liegt nur auf diesem Handy. Getestet wird auf Android (E-005). Auf einem iPhone schützt der Start über den Home-Bildschirm vor dem Löschen nach sieben Tagen ([0005](entscheidungen/0005-weg-aufs-handy.md)).
