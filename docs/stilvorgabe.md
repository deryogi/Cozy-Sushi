# Stilvorgabe

> **Bestätigt vom Stakeholder am 2026-12-31 (E-005).** Gepflegt vom technical-artist.
> Bestätigt sind der Stil und die Abendstimmung aus dem Referenzbild. Die Tagstimmung ist noch ein Vorschlag.
> Alle Rollen, die etwas Sichtbares bauen, halten sich daran. Konsistenz geht vor Detail.

## Stil in einem Satz

Eine warme Sushi-Theke aus kleinen Würfeln, an der Tiere zu Gast sind: tagsüber hell, abends im Schein der Papierlaternen, immer mit glänzenden Speisen und Glasuren und spiegelndem schwarzrotem Lack.

## Blickfang: Spiegelung und Leuchten

Vorgabe des Stakeholders (E-023). **Was das Auge fangen soll, entsteht aus Spiegelung, Glanz und Leuchten, nicht aus mehr Geometrie.**

- Wirkt eine Fläche leer, bekommt sie zuerst etwas zu spiegeln oder ein Licht, nicht mehr Würfel oder Gegenstände.
- Leuchten tun nur Dinge, die auch in Wirklichkeit leuchten, und ihr Widerschein auf Holz, Fell und Lack.
- Cozy ist die Grenze: warm und ruhig, nichts Grelles, nichts Flackerndes, keine weißen Glanzpunkte mit Lichtschein auf großen Flächen.

## Palette

Feste Farbwerte mit Verwendungszweck. Andere Farben kommen im Spiel nicht vor, auch nicht in der Oberfläche.
Maßgeblich ist `game/assets/palette.json`. Dort stehen je Farbe auch `rauheit`, `metall`, `leuchten` und, wo nötig, `woelbung`.

| Name | Wert | Verwendung |
|---|---|---|
| nacht | `#1d1512` | Hintergrund am Abend, Augen, Schrift auf hellen Karten, Zwinge am Messer, Dunkel hinter der Tür, Saum der Hinweise |
| holz-nacht | `#33211a` | Rückwand, Korpus der Theke, Boden hinter der Theke |
| holz-dunkel | `#5a3522` | Latten, Stange, Thekenkante, Brett über der Tür, Fußring der Hocker, Boden der Mulden in der Ablage, Schaltflächen |
| holz-hell | `#b57a48` | helles Holz (Hocker, Türrahmen, Brettchen der Ablage, Beispielmodelle, Wandlatten am Tag) |
| lack | `#2b1512` | Arbeitsfläche der Theke |
| lack-rot | `#8e3024` | Stäbchen, Laternenkappen, Halstuch der Katze, Polster der Hocker |
| reis | `#f1ebdf` | Reis, Schnauze und Bauch der Tiere, Augenweiß |
| reis-schatten | `#ddd2bd` | Reiskorn, etwa ein Fünftel der Reisvoxel |
| lachs | `#f2784b` | Lachs |
| lachs-hell | `#f9a27a` | Rand der Fettstreifen |
| lachs-fett | `#fcd3b8` | Fettstreifen |
| nori | `#18291f` | Noriblatt |
| nori-glanz | `#2f4a37` | Glanzsprenkel auf Nori |
| gurke-schale | `#3f7a39` | Gurkenschale |
| gurke | `#a9d078` | Gurkenfleisch |
| sojasauce | `#2a1006` | Sojasauce |
| holz-hinoki | `#d6a873` | Schneidebrett, Messergriff, Wand am Tag |
| bambus | `#c6a45e` | Bambusmatte |
| muenze | `#e9b545` | Münzen: in der Zahlschale, in der Sprechblase, beim Fliegen zur Geldanzeige (Metall, leuchtet nicht) |
| stahl | `#c3c9d0` | Messerklinge (Metall) |
| porzellan | `#2f5d73` | Teller, auch die der Gäste, Schalen |
| porzellan-hell | `#5d8c9c` | Glasurring und Sprenkel |
| porzellan-rand | `#e6d8bd` | heller Tellerrand, Stoffmuster an `noren` und `tuer`, Schneide des Messers, Kartengrund, Schrift auf Dunkel, Hintergrund am Tag, Hinweise auf der Theke |
| stoff-creme | `#e6d8bd` | heller Stoff ohne Glanz: Saum und Fisch am Vorhang der Theke (`noren-eingang`). Der glasierte Ton warf dort im Lack einen Lichtfleck |
| stoff-indigo | `#2c3a60` | Vorhang, Halstuch des Froschs |
| wange | `#e8837a` | Wangen, Katzennase, Herzen |
| gast-gruen | `#65855f` | Frosch |
| fell | `#e39a4f` | Katze |
| fell-dunkel | `#a9622f` | Katzenfleck |
| laterne | `#ffb04a` | Laternenpapier, Funken, Blüten, Hervorhebung (leuchtet, 1,15) |
| laterne-rippe | `#f0761f` | Laternenrippen (leuchtet, 0,6) |

Regeln:
- Nur `laterne` und `laterne-rippe` leuchten selbst.
- Glanz über `rauheit`: Flüssigkeit 0,03, Fisch, Glasur und Lack 0,15 bis 0,2, Holz 0,4 bis 0,8, Stoff und Fell ab 0,85.
- Glanzwölbung über `woelbung` (ohne Angabe 0): `lachs`, `lachs-hell` und `lachs-fett` 0,035; `porzellan`, `porzellan-hell` und `porzellan-rand` 0,012; `nori`, `nori-glanz` und `gurke` 0,02; `sojasauce` 0,08. Alle anderen Farben haben keine.
- Eine neue Farbe kommt zuerst in `palette.json` und in diese Tabelle.

## Formen und Maße

**Maßstab:** 1 Welteinheit = 1 %B auf der Arbeitsfläche (siehe Architektur).

**Raster.** Die Feinheit hängt davon ab, was ein Gegenstand ist, nicht davon, wer ihn baut.

| `voxel` | Wofür |
|---|---|
| 1 | alles zum Anfassen und Essen: Zutaten, Speisen, Geschirr, Werkzeug |
| 2 | Gäste, Hocker und Dekoration |
| 4 | Theke und große Möbel |
| 8 | ganz glatte Wandflächen |

- `groesse` in Szenen ist immer 1. Skaliert wird nur kurz in Bewegungen. Einzige dauerhafte Ausnahme sind fertige Stücke auf der Ablage und später beim Gast:
  `ansicht` verkleinert dasselbe Modell auf die Breite aus dem Rezept (`ergibt.breite`, beim Nigiri 14 von 34, Faktor 0,41), in allen drei Richtungen. Kleine Zweitmodelle gibt es nicht.
  Davon getrennt streckt `ansicht` später alles, was auf der Theke liegt, dauerhaft in der Tiefe um 1,163, damit die schräge Kamera es nicht gestaucht zeigt (Entscheidung 0011, noch nicht gebaut). Das ist kein Wert in `groesse`.
- Breite und Tiefe eines Modells sind gerade Zahlen, damit alle auf demselben Gitter stehen. Ausnahme sind die Maki: Ihr Querschnitt ist 11 (und das Viertel 15 lang), damit die Füllung eine Mitte hat und vier Viertel genau die Rolle ergeben.
- Höchstens 96 Voxel je Kante. Speisen und Werkzeug höchstens 72 Einheiten breit.
- Höchstens 6 Farben je Modell. Das ist eine reine Stilfrage: Farben kosten keine Zeichenaufrufe (Entscheidung 0007).

**Maße der Referenzen** (Breite × Höhe × Tiefe in Einheiten):

| Modell | Maße |
|---|---|
| `lachs-nigiri` | 34 × 14 × 17, Reis 32 × 10 × 16, Fisch 34 × 16 in der Aufsicht |
| `reishaeufchen` | 34 × 10 × 30, mit losen Körnern ringsum |
| `reis-halb-geformt` | 34 × 10 × 26 |
| `reis-fast-fertig` | 32 × 10 × 20 |
| `reisballen-sauber`, `-ordentlich`, `-eigenwillig` | je 32 × 10 × 16 |
| `lachsscheibe` | 34 × 4 × 16 |
| `gurken-maki` | vier Stücke, zusammen 28 × 10 × 28, jedes 13 im Durchmesser |
| `teller` | 44 × 3 × 44. Speisen stehen bei Höhe 2 |
| `ablage` | 32 × 3 × 30, zwei Mulden 1 tief: hinten 16 × 10 für 1 Nigiri, vorn 28 × 14 für 8 Maki. Stücke stehen bei Höhe 2 |
| `lachsblock` | 60 × 11 × 30, obere Kanten gebrochen, Streifen schräg durch den ganzen Block. Im Spiel ersetzt durch `lachsblock-scheibe`, bleibt Referenz |
| `schneidebrett` | 72 × 4 × 48, eine Farbe, gerundete Ecken |
| `messer` | 8 × 4 × 52, davon 34 Klinge. Liegt flach, Spitze hinten, die Schneide auf der Längsachse durch den Ursprung |
| `hocker` | 36 × 32 × 36, Sitzfläche oben bei 32 |
| `tuer` | 56 × 80 × 12, Öffnung 40 × 72, Vorhang darin ab 56 über dem Boden |
| `noren-eingang` | 124 × 32 × 4, die mittlere Bahn 8 kürzer als die äußeren |
| `boden` | 160 × 8 × 96, eine Farbe |
| `arbeitstheke` | 128 × 44 × 144, Lackfläche oben bei 40, Holzleiste hinten 4 höher |

**Formen:**
- Speisen sind rundlich und etwas unregelmäßig. Fisch hängt an den Enden leicht herab.
- Korn und Maserung entstehen durch eine zweite Farbe, nicht durch abstehende Einzelwürfel.
- Teller haben einen hellen Rand und einen Glasurring.

**Reis und Scheibe beim Machen (Design-Dokument 2.4)**

- **Derselbe Reis:** Alle Stufen, alle Ballen und das fertige `lachs-nigiri` haben dieselbe Körnung (`reis` mit etwa einem Fünftel `reis-schatten`, an denselben Stellen) und sind 10 hoch.
- **Fester heißt ruhiger:** Häufchen mit Lücken und losen Körnern, dann Buckel und welliger Rand, dann wenige Dellen, am Ende glatt.
  Die Form zeigt sich am Umriss und an Stufen in der Höhe, denn auf der hellen Oberseite ist die zweite Farbe kaum zu sehen.
- **Drei Ballen:** `sauber` spiegelgleich gerundet. `ordentlich` mit schmalerem Rumpf, aus dem vier Körner von zwei Würfeln bis zum vollen Maß vorstehen, hoch angesetzt, damit sie sich gegen den Lack abheben. `eigenwillig` schief mit zwei rundlichen Beulen, vorn links und hinten rechts.
- **Oben eben:** Jeder Ballen endet in einer Platte ohne Löcher, auf der die Scheibe ohne Lücke liegt.
- **Die Scheibe ist unten ganz eben.** Herabhängende Enden ließen sie über dem Reis schweben, darum wird nur die Oberseite nach außen dünner.
  Ihr Umriss, ihre Dicke und ihre Fettstreifen sind die des fertigen Nigiri.

**Gebaut werden Modelle** mit `node game/assets/erzeuger/baue-modelle.mjs`. Die erzeugten JSON-Dateien nicht von Hand ändern.
Ausnahme ist `hilfe-hand`: eine einzige Lage, von Hand gezeichnet. Ihre Zeilen sind das Bild.

## Zutaten und Lager

Design-Dokument 2.9. Alle Modelle `voxel` 1, Breite × Höhe × Tiefe. Alles liegt flach auf der Theke, in die Tiefe so lang, wie das Design es hoch nennt.

| Modell | Maße | Wie es aussieht und wo etwas darin sitzt |
|---|---|---|
| `schuessel` | 18 × 5 × 18 | `porzellan` mit hellem Rand, innen ein Ring. Innenboden bei 1 |
| `schuessel-reis-1` bis `-4` | 8 × 2 × 8, 10 × 3 × 10, 12 × 4 × 14, 14 × 10 × 14 | nur der Inhalt, steht in der Schüssel bei Höhe 1: Fleck, Boden bedeckt, bis zum Rand, Berg darüber |
| `schuessel-lachs-1` bis `-4` | 6 × 2 × 10, 12 × 2 × 10, 14 × 6 × 10, 14 × 8 × 14 | ebenso: eine Scheibe, drei nebeneinander, gestapelt, Haufen kreuz und quer. Eine helle Längskante trennt die Scheiben |
| `lagertuer` | 22 × 3 × 24 | Holztür, 18 breit, darüber ein Schild aus `stoff-creme` mit "LAGER" in `nacht` (Buchstaben 3 bis 4 × 5 Würfel). Das Schild ist 4 breiter als im Design, sonst wäre das Wort nicht zu lesen |
| `regal` | 70 × 5 × 76 | Rahmen und Bretter in Holz, Rückwand `holz-nacht`, unter jedem Brett ein Schatten. Drei Fächer, Mitten 25 auseinander, Boden bei 2. 4 schmaler als im Design, sonst liefe der rechte Rahmen aus dem Bild |
| `regal-reis` | 60 × 9 × 18 | Zuber mit Reis zwischen zwei Säcken, Mitte des Fachs, Höhe 2 |
| `regal-lachs` | 60 × 8 × 18 | zwei Stücke Lachs auf einer Porzellanplatte, ebenso |
| `holzzuber` | 30 × 8 × 30 | helle Dauben, zwei dunkle Reifen. Innenboden bei 2 |
| `zuberreis` | 24 × 10 × 24 | lockerer Berg, steht im Zuber bei Höhe 2 und schaut über den Rand |
| `lachsblock-scheibe` | 6 × 11 × 30 | 8 davon dicht an dicht sind der Block (48 breit). Die Streifen wiederholen sich alle 6, so laufen sie ohne Sprung durch |
| `lachs-geschnitten` | 14 × 11 × 18 | **eine** abgeschnittene Scheibe, schräg: hinten hoch, alle 2 Reihen eine Stufe tiefer. Je 2 weiter vorn auf gleicher Höhe abgelegt, liegt jede genau 1 über der vorigen, 8 sind ein Fächer von 14 × 32. Die helle Hinterkante zählt die Scheiben |

- Die Breite folgt dem Inhalt: Raster liegen eng um die Würfel, der Ursprung ist überall die Mitte der Unterseite.

## Maki

Design-Dokument 2.5 und 2.9. Alle Modelle `voxel` 1, Breite × Höhe × Tiefe.

| Modell | Maße | Wie es aussieht und wo etwas darin sitzt |
|---|---|---|
| `nori-platz` | 18 × 2 × 18 | quadratisches Brettchen aus `holz-hinoki`, Rand in `holz-hell`. Innenboden bei 1 |
| `nori-stapel-1` bis `-10` | 14 × 1 bis 10 × 14 | je Blatt eine Lage, die Ränder wechseln zwischen `nori-glanz` und `nori`. Oben immer ein heller Rand |
| `regal-nori` | 58 × 7 × 18 | drei Stapel mit Banderole aus `stoff-creme` und rotem Siegel auf einem Bambustablett, im obersten Fach bei Höhe 2 |
| `noriblatt` | 60 × 1 × 48 | `nori` mit kurzen Strichen `nori-glanz` längs der Rolle |
| `bambusmatte` | 72 × 2 × 60 | Stäbe längs der Rolle, 3 tief mit Fuge 1, zwei helle Fäden außerhalb des Blatts. Blatt liegt bei Höhe 2 |
| `reisfeld` | 60 × 3 × 38 | unterste Lage dicht, darüber Rand und Körnerhäufchen. Körnung wie beim Nigiri |
| `lachsstreifen-vorn`, `-hinten` | Raster 34 × 4 × 8 | die `lachsscheibe` längs geteilt, Würfel für Würfel. Wegen des schrägen Umrisses füllen sie das Raster in der Breite nicht ganz: vorn x = −15 bis 17, hinten −17 bis 15. Mitte 4 vor oder hinter der Mitte der Scheibe. Versetzt um 11 nach rechts und links sind sie zusammen 56 breit |
| `mattenrolle` | 72 × 14 × 14 | Walze aus Stäben mit den zwei Fäden, an den Enden 4 tief offen mit Nori, Reis und Lachs |
| `lachs-maki-rolle`, `-haelfte`, `-viertel` | 60, 30, 15 × 11 × 11 | liegend. Das Muster wiederholt sich alle 15, zwei Hälften oder vier Viertel sind Würfel für Würfel die Rolle |
| `lachs-maki` | 11 × 7 × 11 | das einzelne Stück, Schnittfläche oben |

- **Querschnitt:** rund, außen eine Lage `nori`, darin Reis, in der Mitte die Füllung 5 × 5 mit gebrochenen Ecken. Alle Teile einer Rolle haben denselben.
- **Heller Streif:** Auf der Schulter der Rolle läuft ein Streif `nori-glanz`. Ohne ihn liest sich die dunkle Walze von oben als flaches Brett, und hintereinanderliegende Viertel verschmelzen.
- **Enden:** Reis und Lachs an den Enden liegender Teile sieht man in der Theke kaum, die Kamera schaut mittig darauf. Die Farbe kommt mit den Stücken, die auf der Schnittfläche stehen.
- **Neue Sorte:** ein weiterer Aufruf `maki(...)` im Erzeuger mit der Füllung im Querschnitt, dazu die Modelle der Einlage.

## Theke, Hocker und Sitzordnung

Die Szene `theke` ist der Platz, an dem gearbeitet wird.

**Stand:** Die Gäste sitzen **direkt am Tresen**, unmittelbar vor dem Sushi-Chef, also dem Spieler gegenüber (E-032).
Der Stakeholder hat dafür die Vorschau „Fassung A“ gewählt, samt Tür, Boden und tiefer hängenden Laternen (E-033). Das ist gebaut (B-101).
Geändert gegenüber der Vorschau: Die Tür sitzt höher und weiter hinten, sie war ihm „bisschen tief und nah“. **Ob sie jetzt passt, ist noch nicht gefragt.**
Die Gäste stehen nicht mehr fest in der Szene (B-105): Die Ansicht stellt je Hocker einen auf seinen Platz (B-110).
Ohne Zeitangabe sitzen sie, so zeigt sie der Bild-Befehl. Das Hereinkommen läuft im Spiel bei jedem Öffnen (B-110, B-111); der Bild-Befehl zeigt mit `--zeit` einen Moment daraus.

- **Theke:** ein ganzes Möbel mit Korpus aus dunklen Latten, schwarzroter Lackfläche und hinten einer Holzleiste. Sie stimmt aus jeder Richtung.
- **Während eines Durchgangs bleibt die Arbeitsfläche leer.** Auf dem Lack liegt dann nur, was zu einem Handgriff gehört. Dekoration liegt dort nie, die Spiegelung ist der Schmuck.
  Zwischen zwei Durchgängen liegen dort die Ablage und der Platz vor dem Chef (Design-Dokument 2.7 und 5).
- **Ablage:** ein Brettchen rechts, Rand in `holz-hell`, Boden der Mulden in `holz-dunkel`. So sieht man die Plätze auch leer, und das Sushi hebt sich ab.
  Sie steht nicht in der Szene, `ansicht` stellt sie auf, weil sie beim Arbeiten aus dem Bild gleitet.
- **Spiegelung:** Im Lack sind Gäste, Vorhang und Laternen zu sehen, siehe „Spiegelung in der Theke“.
- **Sitzordnung:** Die Katze links, der Frosch rechts (Design-Dokument 2.7). Die Plätze stehen in der Szene unter `plaetze`, die Reihenfolge der Arten in `gaeste.arten` (Balancing-Daten). Gäste gehören nie unter `modelle`, sonst sitzen sie doppelt.
- **Rückwand:** ein eigenes Modell, damit sie sich für die Sicht schräg von oben ausblenden lässt.

**Am Tresen (E-032)**

- **Abstand:** Die Vorderseite des Gasts reicht bis an die Hinterkante der Theke, vom Boden dazwischen ist nichts zu sehen (Plätze bei z = −73, Theke hinten bei z = −62). Der Bauch ragt dabei nicht in die Holzleiste (B-127).
- **Ausschnitt in der Nahansicht:** Über der Holzleiste sind Kopf, Halstuch und ein Streifen Brust zu sehen, etwa die oberen drei Viertel. Keine Anzeige verdeckt davon etwas, auch nicht während der Arbeit (Design-Dokument 5); nur der Teller steht unten vor der Brust und darf das Halstuch verdecken, Augen und Mund nicht.
- **Seitlich:** Jeder Gast sitzt über seinem Teller, höchstens 2 %B neben x = ±20. Die Plätze bei x = ±22 Einheiten erscheinen bei rund 21 %B.
- **Hocker:** vier Beine in `holz-hell`, Fußring in `holz-dunkel`, runde Holzplatte, darauf ein rotes Lackpolster. Breiter als der Gast, beide gleich. Er bleibt Modell und Platz und steht halb unter der Überkragung der Theke. In der Sicht schräg von oben ist er ganz zu sehen.
- **Besetzt** verdeckt ihn der Gast. Nur seitlich bleibt ein schmaler Rand von Polster und Holzplatte zu sehen.
- **Leer** schaut die hintere Hälfte des roten Polsters über die Holzleiste. Zu sehen ist das, bis der Gast sitzt. Tiefer unter die Theke passt der Hocker nicht, weil der Gast darauf sitzt.
- **Oberfläche:** Handgriffleiste (V) und Geldanzeige liegen oben, über Vorhang, Rückwand und Laternen. Eine Sprechblase sitzt 2 %B über dem Kopf, samt Zipfel 16 breit und 14 hoch, liegt vor den Gästen und verdeckt weder Gesicht noch Laterne.
- **Teller des Gasts** (Design-Dokument 2.7): quadratisch, 22 × 22 im Raum und nicht gestreckt, auf der Holzleiste, hinten bündig mit der Theke, y = 37 bis 54. Dazwischen der Tellerstapel. Siehe „Bedienen“.

**Eingang, Boden und Laternen (E-033)**

- **Laternen:** seitlich über den Köpfen, sie verdecken kein Gesicht. Sie hängen hinter den Gästen (Höhe 46, z = −104) und rahmen die Tür.
- **Tür:** in der Mitte der Rückwand, zwischen den beiden Plätzen. Ein eigenes Modell vor der Wand (`tuer`, `voxel` 4): Pfosten und Sturz in `holz-hell`, obenauf ein überstehendes Brett in `holz-dunkel`, hinten innen `nacht`, oben ein kurzer, geteilter Vorhang in `stoff-indigo` mit einem Streifen `porzellan-rand`. Die Rahmen stehen 8 vor dem Dunkel, damit die Öffnung Tiefe hat.
- **Größe der Tür:** Die Öffnung ist 40 breit, ein Gast rund 30. Der Vorhang endet 56 über dem Boden, ein Gast ist samt Hüpfer und Strecken höchstens 56 hoch.
- **Vorhang darüber** (`noren-eingang`): Die mittlere Bahn mit dem Fisch endet höher als die äußeren und hat keinen Saum, darunter beginnt die Tür. Die Fugen liegen neben der Tür. `stil-referenz` behält den durchgehend gleich langen `noren`.
- **Boden:** eine glatte Fläche in `holz-nacht` in Höhe der Hockerbeine (y = −40), `voxel` 8. Ohne ihn liefen die Gäste über das Dunkel.
- **Wege:** `eingang` (0, −40, −184) liegt hinter der dunklen Türfläche, die Absprungpunkte (±22, −40, −106) hinter den Hockern.
- **Aus dem Dunkel (B-126):** Wer hinten in der Türöffnung steht, ist nicht zu sehen. Nach vorn taucht zuerst ein einfarbiger Umriss im Ton `holz-hell` auf, dann kommen die eigenen Farben. Es gilt der Ort der ganzen Figur, darum erscheint nie ein Teil vor dem anderen. Das gilt für jede Figur und in beide Richtungen, hinein wie hinaus.
  - Gerechnet wird im Material (`game/src/grafik/voxelmaterial.ts`, `OEFFNUNG`). Ab dem Ort der Tür (z = −166): bis 8 dahinter (z = −174) unsichtbar, ab 24 davor (z = −142) volle Helligkeit, eigene Farben ab gut einem Drittel des Wegs zur vollen Helligkeit.
  - Dunkel ist nur der Raum zwischen den Pfosten, vom Boden an und unter dem Vorhang. Die Tür selbst bleibt, wie sie ist. Als Tür gilt nur, was genau wie sie steht (Ort, Drehung, Größe); ein Gast am selben Ort bleibt im Dunkel.
  - Solange nur der Umriss gilt, leuchtet nichts in voller Farbe, auch nicht an den Füßen beim Aufkommen oder an schmalen Kanten.
  - Erkannt wird die Tür am Namen ihres Modells (`tuer`). Sie schaut nach +z, ungedreht. Wer ihre Maße ändert, ändert `OEFFNUNG` mit.
  - Ein Gast muss durch die Öffnung passen: unter 40 breit und samt Hüpfer und Strecken unter 56 hoch. Ein Test prüft das für alle Arten aus den Daten.
- **Sicht schräg von oben:** Tür und Vorhang blenden mit der Rückwand zusammen aus.

### Spiegelung in der Theke

Bei der gebauten Sitzordnung zeigt ein echter Spiegel auf Höhe des Lacks nur die Laternen: Von den Gästen läge das Spiegelbild hinter der Holzleiste.
Darum ist die Spiegelfläche der Szene `theke` ein **tiefer Spiegel**:

- **Eingestellt** wird er über die Höhe der Spiegelfläche in der Szenendatei. `ort` mit y = 0,05 ist ein gewöhnlicher Spiegel. y unter 0 heißt: Die Lackschicht liegt weiter auf der Theke, und was ganz hinter der Theke steht, spiegelt sich, als läge der Spiegel so tief. In `theke` ist y = −42, knapp unter den Füßen der Hocker (−40).
- **Was auf dem Lack liegt,** spiegelt sich richtig, direkt an seiner Unterkante.
- **Was hinter der Theke steht,** wird nur für das Spiegelbild angehoben (um 84 Einheiten). Das ist ein Kunstgriff und soll nicht auffallen.
- **Gäste** sind davon ausgenommen: Sie werden überall um dieselben 12 Einheiten angehoben, ob sie sitzen, hoppeln oder hüpfen. So läuft ihr Spiegelbild mit ihnen, rutscht nicht und springt nicht (B-102). Erkannt werden sie am Namen ihres Modells (`gast-…`).
- **Nach vorn** wird das Spiegelbild weicher und schwächer, direkt unter der Holzleiste setzt es gedämpft an.
- **Lichtbahn und Schimmer:** Warmes, helles Licht zieht sich im Lack zum Spieler hin in die Länge. Weißlicher Glanz tut das nicht und wird gekappt.
- **Freier Lack:** zwei leise Lampenflecken vorn links und rechts und ein schmaler Glanzstreifen quer. Die Mitte bleibt ruhig, damit Werkstücke sich abheben.
- Alles rechnet die Lackschicht selbst (`game/src/grafik/spiegelflaeche.ts`), ohne weiteres Netz und ohne weitere Spiegelfläche.

Am Tresen zeigt auch ein gewöhnlicher Spiegel die Köpfe der Gäste. Der tiefe Spiegel bleibt trotzdem:
Ohne Anheben liegen die Spiegelbilder der Laternen direkt hinter denen der Gäste, und die Lichtbahnen gehören zum tiefen Spiegel.

- **Am Tresen** liegt das Spiegelbild direkt unter dem Gast und zeigt Halstuch und Gesicht.
- **Beim Hereinhoppeln** ist es noch nicht zu sehen: Wer weit hinten steht, spiegelt sich nicht im Lack vorn. Beim Hüpfer auf den Hocker kommt es unter der Holzleiste hervor, der Kopf zuerst.

`stil-referenz` benutzt den gewöhnlichen Spiegel.

**Geplant, noch nicht gebaut (E-024):** Schattierung in den Ecken, vorab eingerechnet statt während des Spielens.

## Tiergäste

Die Gäste sind Tiere (E-005). Sie sitzen aufrecht auf Hockern hinter der Theke und schauen zum Spieler (+z).
Sie sitzen direkt am Tresen (E-032): in der Nahansicht etwa ab der Brust zu sehen, in der Sicht schräg von oben ganz.

**Maße**

- `voxel` 2. Raster 16 × 24 × 12 Voxel (Breite × Höhe × Tiefe), die Figur darin höchstens 14 × 24 × 10, also 28 × 48 × 20 Einheiten.
- Zwei Köpfe hoch. Der Kopf ist 12 bis 14 Voxel breit und so breit wie der Körper.
- Höchstens 6 Farben.

**Gesicht und Form**

- Augen 1 × 2 Voxel in `nacht`. Liegen sie auf dunklem oder mittlerem Grund, bekommen sie einen hellen Rand aus `reis`.
- Wangen in `wange`. Kein Mund, keine Zähne, keine Krallen.
- Gesicht, Halstuch und das Merkmal der Art liegen oberhalb von Höhe 12 (6 Voxel), denn darunter verdeckt die Theke den Gast (E-032).
- Jede Art hat ein Merkmal, das man am Umriss erkennt, am besten oben am Kopf, weil die Kamera von oben schaut: Ohren, Augenhöcker.
- Fell oder Haut in einer Farbe, dazu eine helle Fläche an Schnauze oder Bauch und höchstens ein Fleck.

**Was sie cozy macht**

- Rund und gedrungen: großer Kopf, kleiner Körper, keine echte Tieranatomie.
- Ein einfarbiges Halstuch.
- Sie sitzen ruhig, atmen langsam und freuen sich über jeden Teller. Keiner schaut böse oder ungeduldig.
- Keine Tiere, die selbst auf den Teller kommen (Fische, Garnelen, Tintenfische).

**Beispielarten**

| Art | Merkmal | Farben | Stand |
|---|---|---|---|
| Katze | spitze Ohren, Fleck | `fell`, `fell-dunkel`, `reis`, `lack-rot`, `wange`, `nacht` | gebaut: `gast-katze` |
| Frosch | zwei Augenhöcker | `gast-gruen`, `reis`, `stoff-indigo`, `wange`, `nacht` | gebaut: `gast-frosch` |
| Panda | runde Ohren, Augenflecken | `reis`, `nacht`, `wange`, ein Halstuch | Idee, noch nicht gebaut |

**Haltungen.** Andere Körperhaltung ist ein anderes Modell mit demselben Raster und demselben Sitz. Unten (bis Lage 5) sind alle gleich.

| Zusatz | Wie es aussieht |
|---|---|
| `-satt` | beide Pfoten auf der Brust, Lagen 8 bis 10, mit Halstuch in der Mitte und seitlich. Tiefer verdeckten sie Brett und Leiste. Augen zufrieden zum Bogen geschlossen, beim Frosch auf grünem Lid. Der Frosch hat helle Handflächen, sonst verschmölzen die Hände mit dem Kinn |
| `-winkt` | eine Pfote an der Außenseite (Katze links, Frosch rechts) neben dem Kopf erhoben. Katze: heller Ballen mit rosa Mitte. Frosch: heller Ballen mit rosa Mitte, zwei gespreizte Finger, unter dem Augenhöcker. Die Figur ist dabei 15 statt höchstens 14 Voxel breit, sonst verschwände die Pfote vor dem Kopf |

## Bedienen

Design-Dokument 2.7 und 5. Körper mit `voxel` 1 (Breite × Höhe × Tiefe):

| Modell | Maße | Wie es aussieht |
|---|---|---|
| `gaesteteller` | 22 × 3 × 22 | quadratische Keramik in `porzellan`, Glasurring `porzellan-hell`, erhöhter Rand `porzellan-rand`, Ecken gebrochen, Fuß eingerückt. Innen eben: Stücke und Schale stehen bei Höhe 2 |
| `gaesteteller-benutzt` | 22 × 3 × 22 | derselbe Teller mit Reiskörnern und zwei Krümeln Lachs |
| `tellerstapel` | 16 × 7 × 16 | drei Teller, an der Seite wechseln `porzellan-rand` und `porzellan` |
| `muell` | 16 × 11 × 6 | Holzeimer, Dauben `holz-hell` und `holz-hinoki`, zwei Reifen `stahl`, Deckel mit Rand und Griff `holz-dunkel` |
| `muell-offen` | 16 × 16 × 8 (Raster) | derselbe Eimer, innen `nacht`, der Deckel steht dahinter |
| `zahlschale` | 12 × 3 × 8 | Tablett `lack-rot`, große Münze mit Zeichen (5 × 6) und ein kleiner Stapel. Flach, damit das Gesicht darüber frei bleibt |

**Flache Bilder** sind Modelle mit genau einer Lage, die Zeilen von oben nach unten: `bild-pfoetchen` (9 × 13), `bild-herz` (7 × 6), `bild-lachs-nigiri` (9 × 6, von der Seite, breit), `bild-lachs-maki` (7 × 6, von oben, rund). Eine neue Sorte bringt ihr Bild mit und muss sich am Umriss unterscheiden.

**Das Zeichen der Währung Pfotentaler** (Wunsch des Stakeholders, E-062): ein normales P mit einem Stamm (2 breit) und einem Bogen, dazu ein dünner senkrechter Strich (1 breit) von oben nach unten mitten durch den Bogen, der wie beim Dollarzeichen 2 Zeilen über und unter das P hinausragt. Es ist eine Zeichnung, keine Schrift, und einfarbig: `nacht` auf hellem Grund, `porzellan-rand` auf dunklem. Nicht kleiner als 20 Pixel hoch. Auf der Zahlschale steht es verkürzt auf 5 × 6 mit dünnem Stamm. Der interne Name des Modells bleibt `bild-pfoetchen`.

**Sprechblase, fliegende Münze, Herz** baut `game/src/grafik/bedienen.ts`. Sie sind wie die Hinweise flach, unbeleuchtet, ohne Schatten und ohne Spiegelbild, stehen aber zur Kamera und liegen über der Szene.

- Grund `porzellan-rand`, Saum `nacht` (0,5 %B), Ecken und Zipfel in Stufen.
- Bestellung: je Zeile die Zahl und das Bild. Beträge: Zeichen oder Herz, dann die Zahl. Ziffern 3 × 5.
- Möchte der Gast zahlen, zeigt sie eine Münze (`muenze`) mit dem Zeichen.
- Leuchten: der Rand in `laterne`, doppelt so breit. Kein Blinken. Blass: halbe Deckung.

## Licht und Effekte

Die Werte stehen in `game/src/grafik/`.

### Lichtstimmung nach der Uhrzeit

Es gibt zwei Stimmungen, **Tag** und **Abend**. Welche gilt, richtet sich nach der Uhrzeit des Handys (E-005).
Der Wechsel ist weich: Geschieht er während des Spielens, gleiten alle Werte gemeinsam über etwa 8 Sekunden.
Beim Öffnen und beim Zurückkehren ins Spiel ist die passende Stimmung sofort da.

**Offen:** Die Uhrzeiten, zu denen umgeschaltet wird, legt der game-designer fest.

Gebaut ist bisher nur der Abend. **Die Spalte Tag ist ein Vorschlag, noch ohne Referenzbild**, und ihre Werte sind nie gerendert worden.

| Was | Abend (bestätigt) | Tag (Vorschlag, noch ohne Referenzbild) |
|---|---|---|
| Hintergrund | `nacht` | `porzellan-rand` |
| Rückwand | `holz-nacht` mit Latten in `holz-dunkel` | `holz-hinoki` mit Latten in `holz-hell` |
| Hauptlicht | `#ffe2bd`, Stärke 2,2 | `#fff3df`, Stärke 2,4 |
| Gegenlicht | `#ff9d5c`, Stärke 0,5 | `#ffe6c4`, Stärke 0,35 |
| Grundlicht | `#ffd9b0`, Stärke 0,25 | `#fff0d8`, Stärke 0,6 |
| Umgebungsspiegelung | Stärke 0,45 | Stärke 0,7 |
| Glow | Stärke 0,28, Radius 0,55, Schwelle 1,1 | Stärke 0,12, Radius 0,55, Schwelle 1,2 |
| Laternen | leuchten (`laterne` 1,15, `laterne-rippe` 0,6) | hängen aus: Eigenleuchten beider Farben auf 15 % |

- **Abend:** warm, der Hintergrund ist dunkel, die Theke mit den Speisen ist das Hellste.
- **Tag:** hell und warm, wie Sonne durch ein Papierfenster, nie kühl oder bläulich. Der Lack bleibt schwarzrot und spiegelt jetzt die helle Wand.
- Gleich in beiden: alle Modelle, die Richtung der Lichter (Schatten springen nicht), Spiegelung, Glanz, Tonwerte und die Oberfläche mit Karten und Schaltflächen.

### Gleich in beiden Stimmungen

| Was | Wert |
|---|---|
| Hauptlicht | von links oben vorn, einziger Schattenwerfer (1024 × 1024) |
| Gegenlicht | von hinten. Setzt den Glanz auf Lack, Fisch und Glasur |
| Umgebungsspiegelung | gedachter Raum |
| Spiegelung | eine Fläche je Szene, leicht weichgezeichnet, Stärke 0,9 in der Szene. In `theke` als tiefer Spiegel |
| Glanzwölbung | Fisch, Glasur, Nori, Gurke und Sojasauce kippen den Glanz zum Rand, damit er nicht flächig wirkt. Werte je Farbe unter „Palette" |
| Tonwerte | `NeutralToneMapping` |

- **Kamera Nahansicht:** Bildwinkel 30°, rund 52° von oben, fest (`theke`, ebenso `stil-referenz`).
- **Partikel:** einzelne Würfel mit `voxel` 1 in `laterne`, `porzellan-rand` oder `wange`. Für Funken, Herzen, Dampf.
- **Nicht benutzt:** Unschärfe nach Tiefe, Bewegungsunschärfe, Filmkorn, Randabdunklung, Umrisslinien um Gegenstände (der Zielumriss ist ein Hinweis, siehe „Hinweise auf der Theke“).

## Hinweise auf der Theke

Führung, Zielumriss, Markierungen und Hilfe-Hand sagen dem Spieler, was zu tun ist (Design-Dokument 2.2 bis 2.4, 2.7). Gebaut in `game/src/grafik/hinweise.ts` (B-135). **Der Stakeholder hat sie noch nicht gesehen.**

**Hinweise sind keine Gegenstände.** So sind sie von der Szene zu unterscheiden:

- flach, aus kleinen Quadraten auf dem Raster, ohne Höhe. Sie schweben in Höhe des Werkstücks, das bearbeitet wird
- unbeleuchtet, ohne Schatten, ohne Glanz
- kein Leuchten und kein Lichtschein. „Heller Zielumriss“ und „der Umriss leuchtet“ heißen: Er ist hell da
- kein Spiegelbild im Lack, sonst läge dort eine zweite, versetzte Linie
- ruhig: Sie blinken und pulsieren nicht

**Farben.** Hell in `porzellan-rand`, darum ein Saum in `nacht`. Der Saum trägt sie auch auf Reis, Lachs, hellem Holz und den Spiegelbildern der Laternen.

| Hinweis | Form (Maße in %B) | Deckung hell / Saum |
|---|---|---|
| Führungsellipse | 20 Striche, 1,5 dick, Saum 0,5. Die Mitte des Strichs liegt auf der Ellipse aus dem Rezept (44 × 34), an jedem Scheitel die Mitte eines Strichs | 0,9 / 0,7 |
| Zielumriss | durchgezogen, 1 breit, Saum 0,5, rings um die Grundfläche dessen, was dorthin gehört, auch verkleinert auf der Ablage | 0,9 / 0,7 |
| Markierung | wie eine Fingerkuppe: ovaler Ring 8 × 10 mit Punkt in der Mitte, Saum 0,5 | 0,9 / 0,7 |
| Hilfe-Hand | zeigende Hand, 18 × 22, Zeigefinger nach oben. Saum 1. Liegt über allem, auch über den anderen Hinweisen | 0,6 / 0,75 |

- Gestrichelt ist eine Bahn, durchgezogen ein Platz, ein Ring mit Punkt ein Ziel zum Antippen.
- Das Raster der Hinweise ist 0,5 (Hand 1). Das ist die eine Ausnahme von den Feinheiten unter „Formen und Maße“.
- Die Hand ist durchscheinend: Was unter ihr liegt, bleibt zu erkennen. Der Ursprung ist die Fingerkuppe, der Rest hängt darunter.

## Animation

Alle Modelle sind starr. Bewegt wird ein ganzes Modell. Was sich einzeln bewegt, ist ein eigenes Modell.

| Erlaubt | Beispiel | Richtwert |
|---|---|---|
| Verschieben und Drehen, weich an- und auslaufend | Sushi gleitet zur Ablage oder zum Gast (und schrumpft dabei, V), Scheibe kippt | Zeiten aus dem Design-Dokument |
| Kurzes Stauchen oder Strecken, höchstens 10 % | Fisch federt beim Andrücken, Teller setzt auf | 0,2 bis 0,3 Sekunden |
| Hereinkommen mit Hoppeln (Vorgabe E-032, gebaut in der Ansicht) | Gast kommt zur Tür herein | 2 Sekunden in 4 Schritten zu je 0,5 Sekunden (Design-Dokument 2.7). Je Schritt ein weicher Bogen, am Anfang und Ende weich an- und auslaufend, 4 Einheiten hoch und rund 20 bis 23 weit (so weit ist es von der Tür): in der Luft 8 % länger, beim Aufsetzen 8 % kürzer, Breite und Tiefe je halb so viel dagegen |
| Hinsetzen (Vorgabe E-032, gebaut in der Ansicht) | Gast hüpft auf den Hocker | 0,5 Sekunden (Design-Dokument 2.7): ein Hüpfer von hinten auf den Sitz, Fluganteil 0,6 (0,3 Sekunden in der Luft, der Rest ist die Landung), Scheitel rund 12 über der Sitzfläche, beim Landen einmal 10 % kürzer und noch innerhalb der Zeit zurück, ohne Nachwippen |
| Winken und Hinausgehen (Vorschlag des Teams (V), nicht bestätigt, noch nicht gebaut) | Gast verabschiedet sich und geht | 0,5 Sekunden Winken: die ganze Figur wiegt sich einmal hin und her, höchstens 8°. Dann 2 Sekunden auf demselben Weg hinaus: ein Schritttakt für den Hüpfer vom Hocker, drei Schritte wie beim Hereinkommen |
| Hüpfen und Nicken | Gast freut sich | 1,5 Sekunden |
| Ruhiges Schaukeln | Laterne höchstens 3°, Gast atmet 1 Einheit | 3 bis 5 Sekunden je Schwung |
| Glanzstreifen | saubere Note | 0,5 Sekunden |

Nicht erlaubt: Skelettanimation, verformte Netze, Kamerawackeln, hektisches Blinken.
Strecken und Stauchen skaliert das ganze Modell um die Mitte seiner Unterseite; einzelne Teile oder Eckpunkte verbiegen sich nicht.

**Kommen und Gehen der Gäste (das Kommen ist Vorgabe E-032 und in der Ansicht gebaut; das Gehen ist Vorschlag des Teams (V) und noch nicht gebaut).** Wann und wie lange, legt das Design-Dokument fest; hier steht, wie es aussieht.

- **Weg herein:** Der Gast taucht aus dem Dunkel der Tür auf (siehe „Aus dem Dunkel"), hoppelt hinter den Hockern entlang zu seiner Seite (Katze links, Frosch rechts) bis hinter seinen Hocker und hüpft von dort auf den Sitz. Mindestens die letzten 3 Schritte sind zu sehen. Die Wege der beiden kreuzen sich nicht.
- **Weg hinaus (V):** ein Hüpfer vom Hocker nach hinten, dann denselben Weg zurück ins Dunkel.
- **Blick:** Herein schaut er zum Spieler, beim Hoppeln höchstens 15° in die Laufrichtung gedreht. Hinaus dreht er sich in 0,3 Sekunden zur Tür.
- **Cozy:** Alle Bewegungen laufen weich an und aus. Kein Rennen, kein Zittern, kein Staub. Wirkt das Hoppeln im Spiel unruhig, werden zuerst Höhe und Strecken kleiner.

## Oberfläche

Noch nicht gebaut und nicht im Referenzbild zu sehen. Vorgabe für den ui-entwickler:

- **Schrift:** nur Systemschrift, nichts wird nachgeladen: `ui-rounded, "SF Pro Rounded", system-ui, -apple-system, Roboto, sans-serif`.
- **Größen:** Name des Handgriffs 20 px fett, Kartentext 16 px, nichts unter 14 px.
- **Anzeigen auf dunklem Grund** (Handgriffleiste, Geldanzeige): Schrift und Symbole `porzellan-rand`, aktiver Handgriff und Blüten `laterne`.
- **Geldanzeige und Handgriffleiste:** bringen ihren dunklen Grund selbst mit (`nacht`, Ecken 12 px), denn oben leuchten die Laternen.
- **Schaltflächen:** mindestens 48 × 48 px, Ecken 12 px, `holz-dunkel` mit Schrift `porzellan-rand`.
- **Abstände:** in Schritten von 8 px. Die Aufteilung des Bildschirms steht im Design-Dokument, Abschnitt 5.
- **Sprechblasen:** keine Oberfläche, sondern Bilder in der Szene, siehe „Bedienen“.

## App-Symbol

Das Symbol für den Startbildschirm des Handys. **Bestätigt vom Stakeholder am 2026-12-31 (E-025).**

| Was | Wert |
|---|---|
| Motiv | das Modell `lachs-nigiri`, schräg gestellt, mit Spiegelbild im Lack (tiefer Spiegel, Stärke 0,55). Kein Text |
| Hintergrund | `nacht`, deckend, im Bild genau `#1d1512` |
| Sicherer Bereich | Motiv samt Spiegelbild in einem Kreis mit 80 % der Kantenlänge um die Mitte. Android schneidet rund oder abgerundet zu |
| Dateien | `game/assets/symbol/symbol-512.png` und `symbol-192.png`, ohne Transparenz |
| Szene | `game/assets/szenen/symbol.json` |

Neu erzeugen (beide Dateien auf einmal, die PNG nicht von Hand ändern):

```
node game/assets/erzeuger/baue-symbole.mjs
```

Der Erzeuger rendert die Szene groß mit dem Bild-Befehl, verkleinert auf beide Größen und hebt die Tiefen so an, dass der Hintergrund trotz Tonwertkurve genau die Palettenfarbe hat.

## Klang

Nur ein Vorschlag für die Richtung. Der Stakeholder hat dazu noch nichts gesagt, gebaut ist nichts.

- **Effekte:** leise, natürliche Geräusche: Holz, Keramik, Wasser, Messer auf Brett. Jede Note hat einen freundlichen Ton, es gibt keinen Fehlerton.
- **Musik:** ruhig und akustisch, gezupft oder angeschlagen, ohne Gesang. Abschaltbar.
- **Quelle und Lizenz:** Effekte werden im Browser erzeugt (keine fremden Dateien). Musik ist offener Bedarf, das Team kann keine hochwertige Musik herstellen.

## Gehört nicht zum Stil

- grelle Neonfarben, reines Weiß, reines Schwarz
- kaltes, bläuliches Tageslicht
- Tiere mit echter Anatomie, Zähnen oder Krallen
- Rot als Warnung, Kreuze, Ausrufezeichen
- glatte 3D-Formen neben Würfeln, gemalte Bildtexturen
- gemischte Feinheit innerhalb eines Gegenstands, dauerhaft skalierte Modelle (Ausnahmen unter „Formen und Maße“)
- Fotos, Emoji als Grafik, nachgeladene Schriften

## Fremde Assets

Keine. Alle Modelle, Farben und Shader sind für dieses Projekt erzeugt. Programmbibliotheken stehen in der Architektur.

| Asset | Quelle | Lizenz |
|---|---|---|
| keine | – | – |

## Referenzmodelle

An diesen orientieren sich alle weiteren.

| Modell | Datei | Bild |
|---|---|---|
| Lachs-Nigiri | `game/assets/modelle/lachs-nigiri.json` | `game/assets/referenz/lachs-nigiri.png` |
| Gurken-Maki | `game/assets/modelle/gurken-maki.json` | `game/assets/referenz/gurken-maki.png` |
| Teller | `game/assets/modelle/teller.json` | `game/assets/referenz/teller.png` |
| Lachsblock | `game/assets/modelle/lachsblock.json` | `game/assets/referenz/lachsblock.png` |
| Messer | `game/assets/modelle/messer.json` | `game/assets/referenz/messer.png` |
| Schneidebrett | `game/assets/modelle/schneidebrett.json` | `game/assets/referenz/schneidebrett.png` |
| Hocker | `game/assets/modelle/hocker.json` | `game/assets/referenz/hocker.png` |

Vom Stakeholder bestätigt ist die Referenzszene mit ihren Speisen. Lachsblock, Messer und Schneidebrett hat er noch nicht gesehen.
Die Szene `theke` hat er in Version 0.1.0 mit tiefem Spiegel auf zwei Handys gesehen. Die neue Sitzordnung hat er als Vorschaubild gewählt (E-033), gebaut hat er sie noch nicht gesehen.

**Referenzszene:** `game/assets/szenen/stil-referenz.json`, Bild `game/assets/referenz/stil-referenz.png`
(Abendstimmung, 51 Zeichenaufrufe, 34.924 Dreiecke; Grenzen 150 und 150.000).
Katze und Frosch darin sind die Vorlage für weitere Tiergäste. Den Frosch hat der Stakeholder noch nicht gesehen.
Laternen, Vorhang, Wand, Theke, Sojaschale und Stäbchen sind Beispiele für die Stimmung, noch keine abgenommenen Vorlagen.

**Theke im Spiel:** `game/assets/szenen/theke.json`, Bild `game/assets/referenz/theke.png`
(Abendstimmung, 43 Zeichenaufrufe, 14.154 Dreiecke; Grenzen 150 und 150.000). Die sitzenden Gäste darin stellt die Ansicht auf.
Ohne Gäste: `game/assets/referenz/theke-leere-hocker.png` (37 Zeichenaufrufe, 9.378 Dreiecke). Dafür eine Kopie der Szene mit neuer `id` und leerer Liste `plaetze` in `game/assets/szenen/` anlegen, rendern und gleich wieder löschen.

Neu rendern (Modelle mit `--drehung 35 --neigung 30`, Teller mit `--drehung 25 --neigung 40`, Messer mit `--drehung 30 --neigung 55`):

```
npm --prefix game run bild -- --modell lachs-nigiri --aus game/assets/referenz/lachs-nigiri.png
npm --prefix game run bild -- --szene stil-referenz --aus game/assets/referenz/stil-referenz.png
npm --prefix game run bild -- --szene theke --aus game/assets/referenz/theke.png
```
