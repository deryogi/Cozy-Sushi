# Vorbereitung für Sprint 3 und 4

- Datum: 2027-01-01
- Stand: Version 0.2.0 ist veröffentlicht, kein Sprint läuft. Sprint 3 ist nicht gestartet.
- Zweck: Einschätzungen von architekt und game-designer zur Richtungsänderung E-042 (bestätigt in E-043), festgehalten vom Lead, damit sie nicht nur in einer Sitzung stehen. Grundlage für den Zuschnitt des product-owner. Was gelten soll, steht danach in den Backlog-Einträgen; dieses Blatt ist Herkunft und Begründung.

## Worum es geht

Der Stakeholder hat die Reihenfolge umgedreht (E-042, Wortlaut im Eingang). Vom Lead zurückgefragt und mit „Jau" bestätigt (E-043):

1. **Nigiri zuerst, ohne Schneiden.** Die Lachsscheibe liegt fertig bereit. Reis formen, Lachs auflegen, andrücken, anrichten (im Design N2 bis N5). „Fisch schneiden" (N1) gehört nicht mehr zu jedem Nigiri.
2. **Gleich danach bedienen.** Die Gäste bestellen, die Stücke werden über die Theke geschoben.
3. **Dann Maki**, mit Rollen und Schneiden. Dort wird zum ersten Mal mit dem Finger geschnitten.
4. **Später Zutaten vorbereiten.** Dorthin wandert das Lachsschneiden.
5. **Später Reis zubereiten:** waschen, im Reiskocher kochen, würzen, abkühlen lassen.

Der bisherige Vorschlag für Sprint 3 („Lachs schneiden mit dem Finger", M1) gilt damit nicht mehr.

## Einschätzung des architekt

**Kurzfassung**

- Zwei Sprints: erst Nigiri machen, dann bedienen. Zusammen ist es für einen Sprint zu viel. Der Engpass ist der gameplay-entwickler, der Regeln und Ansicht baut.
- Schon in Sprint 3 landet das fertige Nigiri sichtbar auf einem Vorratsbrett mit 6 Plätzen. Dieser Teil bleibt dauerhaft.
- Der kleine Umbau des Spielstands reicht für Sprint 3, wenn vier Dinge dazukommen (siehe „Vorabklärungen"). Der große Umbau (B-103, B-104, B-117) kommt an den Anfang von Sprint 4, ohne Zufall und Maki.
- Entscheidung 0011 gilt unverändert.

**Geprüft und nicht geprüft:** Dokumente und Code gelesen, Bildschirmorte gerechnet, Dreiecke der vorhandenen Modelle gezählt. Nicht im Bild, im Browser oder am Handy ausprobiert. Das Design-Dokument war währenddessen beim game-designer in Arbeit, der architekt kannte nur den Zwischenstand.

### 1. Nigiri machen

| Baustein | Stand | Rolle | Größe | Hängt ab von |
|---|---|---|---|---|
| Schnittstellen und Schema (B-114, neu gefasst) | teilweise: Typen da, aber veraltet | architekt | mittel | Vorgaben des game-designers (siehe „Vorabklärungen") |
| Rezept ohne „Fisch schneiden", Stücke je Durchgang (B-115) | teilweise: Maße N2 bis N5 und Grenzwerte stehen | game-designer | klein | B-114 |
| Spielstand auf Durchgang und Vorrat (B-116) | teilweise | gameplay | klein | B-114 |
| Finger lesen (B-006) | fehlt, Typ und Pixelumrechnung sind da | engine | klein bis mittel | nichts |
| Regeln Kreisen, Ablegen, Tippen; Ablauf mit 0,4 s Übergang (B-010) | fehlt | gameplay | mittel bis groß | B-116 |
| Qualität und Blüten rechnen (B-013) | teilweise: Stufen und Punkte in den Daten | gameplay | klein | B-010, nicht mehr B-117 |
| Stücke in den Vorrat, volles Brett (Teil B-118) | fehlt | gameplay | klein | B-013 |
| Nahansicht, Grundgerüst: Orte und Streckung nach 0011, Platzhalter (B-008, neu gefasst) | fehlt, Formeln und Kontrolltabelle stehen | gameplay (Ansicht) | mittel | B-114 |
| N2 bis N5 zeigen (B-012) | fehlt | gameplay (Ansicht) | groß | B-008, B-011 |
| Glanz, Funken, Wackeln, Vibration, Hilfe-Hand (B-024) | fehlt | gameplay (Ansicht) | mittel | B-012, Hand und Führungen |
| Modelle (B-011) | teilweise, siehe unten | technical-artist | mittel | nichts |
| **Neu:** Führungsellipse, Zielumriss, Markierungen, Hilfe-Hand | fehlt, hatte keinen Eintrag | technical-artist | klein bis mittel | nichts |
| Arbeitsfläche im kurzen Format (B-075) | fehlt | technical-artist | mittel | Antwort des Stakeholders |
| Blüten und Stufenname (Teil B-014), Knopf „Nigiri machen" (B-120) | fehlt, Stufentexte sind da | ui | klein bis mittel | B-114 |
| Alles verbinden (B-009, neu gefasst) | fehlt | engine | klein | alles oben |

**Modelle**

- Vorhanden: `teller` (44 breit) und `lachs-nigiri` (36 × 18, 14 hoch).
- Es fehlen: `reishaeufchen`, 1 bis 2 Zwischenstufen beim Kompakterwerden, `reisballen` in drei Fassungen je Note, `lachsscheibe`, ein Vorratsbrett.
- **`lachs-nigiri` ist ein starres Stück.** Das Design will aber, dass der Fisch einzeln nachgibt, versetzt liegen bleibt und der Reis je Note anders aussieht. Vorschlag: Ab N3 besteht das Nigiri aus zwei Teilen, Ballen und Scheibe. Das fertige Modell wird nur im Vorrat benutzt.
- Das Material kennt keine Durchsichtigkeit. Die „durchscheinende Hand" braucht ein eigenes einfaches Material.

### 2. Bestellungen bedienen

| Baustein | Stand | Rolle | Größe | Hängt ab von |
|---|---|---|---|---|
| Umbau 2, nur Nigiri-Runde (B-103, B-104, B-117) | fehlt, im Blatt zu Sprint 2 beschrieben | architekt, game-designer, gameplay | mittel | Sprint 3 |
| Regeln: kommen, bestellen, Teile annehmen, essen, freuen, gehen (B-015) | fehlt | gameplay | groß | B-117 |
| Hinüberschieben, Regeln und Bild (Rest B-118, B-119) | fehlt | gameplay | mittel | B-015 |
| Gäste nach Spielstand zeigen (B-106, B-018) | teilweise: Bewegung fertig | gameplay (Ansicht) | mittel bis groß | B-015 |
| Hinaushoppeln (B-107) | fehlt | gameplay (Ansicht) | mittel | B-106 |
| Servierbrett, Sprechblase, Herzen (Rest B-121) | fehlt | technical-artist | mittel | nichts |
| Bestellkarten, Gästezähler (B-016) | fehlt | ui | mittel | B-103 |
| Tests umstellen (B-087), neue Prüfungen der Daten (B-080) | teilweise | qa, engine | klein bis mittel | B-106, B-104 |
| Zufall (B-123) | fehlt | gameplay | klein | **erst mit Maki** |
| Gleiche Stücke gemeinsam zeichnen (B-122) | fehlt | technical-artist | mittel | **erst mit Maki** |

**Hereinhoppeln an die Regeln hängen**

- `kommen(eingang, platz, zeiten, seitEintritt)` bleibt, wie es ist. Es war dafür gebaut.
- Der Spielstand merkt sich je Platz „kommt, seit x Sekunden", und `vergehen` zählt hoch. Nach dem Laden geht der Gast dort weiter.
- Es entfallen `auftritt`, `zeigeAuftritt` und die Zeitzählung in `main.ts`.
- Daran hängen `--zeit` im Bild-Befehl, `gaeste.test.ts`, `main.test.ts`, `auftritt.test.ts`, `theke.test.ts` und `theke-gaeste.test.ts`. `--zeit` braucht dann eine neue Quelle.
- Hinaushoppeln ist nicht einfach rückwärts abspielen, sonst läuft der Gast rückwärts. Er muss sich umdrehen.

**Zufall entfällt in der Nigiri-Runde:** Nach Design 2.9 bestellt jeder 2 Nigiri.

**Zeichenlast (gerechnet):** 6 Nigiri im Vorrat, 4 bei den Gästen und drei Bretter ergeben rund 82 Aufrufe, mit Sprechblasen rund 106 von 150. Dazu knapp 80.000 von 150.000 Dreiecken. Darum kann B-122 bis Maki warten.

### 3. Was bleibt, wandert, entfällt

| Eintrag | Vorschlag |
|---|---|
| B-006 | bleibt, rückt an den Anfang |
| B-007 | Baustein „Linie folgen" wandert zu **Maki** (vor B-020). Der Lachs-Teil geht zur Zutatenvorbereitung. |
| B-008 | umschreiben: Grundgerüst der Nahansicht. Kriterien zu Brett, Block, Messer und Linie gehen zu B-022. |
| B-009 | umschreiben: „Nigiri machen ist auf dem Handy spielbar". Die Fragen zu Doppeltippen, Herunterziehen, Flimmern und Vibration bleiben. |
| B-010, B-012 | „Nach dem Schnitt" und „vom Block bis auf den Teller" streichen. Abhängigkeit von B-007 entfällt. |
| B-011 | erweitern (siehe „Modelle") |
| B-013 | Abhängigkeit B-117 durch B-116 ersetzen. Die Nigiri-Beispiele rechnen mit 5 Handgriffen, jetzt sind es 4. |
| B-024 | nach Sprint 3, mindestens Noten und Hilfe-Hand |
| B-075 | bleibt in Sprint 3, blockiert das Ziel aber nicht mehr. Ohne den Eintrag stimmen Orte und Gesten, nur erscheint bei 360 × 640 alles rund 18 % kleiner. |
| B-076 | wandert zur Zutatenvorbereitung (B-037). Der Messertest daraus geht zu B-021. |
| B-078, B-050, B-079 | nach der Nigiri-Runde. Neue Modelle bekommen die Schattierung dann mit. |
| B-114 | umschreiben: **ohne** `schritte` (erst Maki, mit B-082), **mit** den Ergänzungen aus „Vorabklärungen" |
| B-115 | umschreiben: N1 raus, 1 und 8 Stücke. Die Maki-Schnitte kommen in den Maki-Sprint. |
| B-116 | bleibt, dazu das Feld `vorrat` |
| B-118 bis B-121 | teilen: Brett, Ablage und Knopf in Sprint 3; Schieben und Servierbrett in Sprint 4 |
| B-126 | spätestens vor Sprint 4, denn dann gehen Gäste ständig durch die Tür |
| B-127 | nimmt der technical-artist mit, rutscht zuerst |
| B-019, B-022, B-023 | Abhängigkeiten prüfen; B-019 hängt heute an Karten und Klängen |
| **Neu für später** | Lachs in Scheiben schneiden; Reis waschen, kochen, würzen, abkühlen (bisher nur knapp in B-037) |

In der Roadmap passt M1 nicht mehr. Vorschlag: „Du machst mit dem Finger dein erstes Nigiri."

### 4. Zuschnitt in Sprints

**Ein Sprint oder zwei?** Zwei. Die kleinste Fassung des ersten: N2 bis N5, Blüten, dann gleitet das Nigiri auf das linke Vorratsbrett, und ein Knopf startet das nächste.

- Katze und Frosch hoppeln weiter herein und schauen zu.
- Nach 6 Stücken ist das Brett voll. Neu öffnen beginnt leer, weil noch nichts gespeichert wird. Das muss der Stakeholder vorher wissen.
- Von einem Notbehelf wie „der Gast nimmt sich das Nigiri selbst" rät der architekt ab, das wäre Wegwerfarbeit.

**Sprint 3: „Du formst mit dem Finger deine ersten Lachs-Nigiri, bekommst Blüten und füllst dir ein Brett."**

Einträge: B-114, B-115, B-116, B-006, B-011, neu „Führungen und Hand", B-010, B-013, B-118 (Teil), B-008, B-012, B-024, B-119 und B-121 (Teil), B-120, B-014 (Teil), B-075, B-126, B-127, B-009.

1. B-114, dann B-115 und B-116. Alle drei werden zusammen übernommen. Gleichzeitig B-006 und B-011.
2. Gleichzeitig:
   - Regeln: B-010, B-013, B-118
   - Ansicht: B-008, danach B-012
   - ui: B-120, B-014
   - technical-artist: Führungen und Hand, Brett, B-075, B-126, B-127
3. B-024 und das Brett in der Ansicht (B-119).
4. B-009, Gesamttest, Veröffentlichung.

- Regeln und Ansicht können **zwei gameplay-entwickler gleichzeitig** bauen, denn es sind getrennte Ordner. Die Ansicht arbeitet gegen von Hand geschriebene Spielstände. Voraussetzung ist ein fertiges B-114.
- **Streichreihenfolge:** B-127, dann B-075, dann die Zwischenstufen beim Reis. Nicht streichen: Hilfe-Hand, Blüten, Brett.
- **Größtes Risiko:** Das Kreisen fühlt sich nicht gut an, weil der Daumen den Reis verdeckt.

**Sprint 4: „Katze und Frosch bestellen Nigiri, du schiebst sie hinüber, sie essen, freuen sich und hoppeln satt hinaus."**

Einträge: B-103, B-104, B-117 (nur Nigiri-Runde), B-015, Rest B-118, B-119 und B-121, B-018, B-106, B-107, B-016, B-080, B-087, B-019.

1. Umbau 2 zusammen übernehmen, gleichzeitig die Modelle aus B-121.
2. Gleichzeitig: Regeln (B-015, Schieben), Ansicht (B-106, B-018, B-119), ui (B-016).
3. B-107, B-087, B-019.

- **Streichreihenfolge:** zuerst B-016, denn die Sprechblase zeigt dasselbe. Danach B-107, dann bestellt der Gast vorerst einfach noch einmal.
- **Größtes Risiko:** Umfang und Zusammenspiel. Hier laufen zum ersten Mal Regeln, Zeit, Gäste und Finger zusammen.

**Danach**

| Sprint | Ziel | Einträge | Größtes Risiko |
|---|---|---|---|
| 5 | Die Runde klingt, sieht plastischer aus und geht nach dem Schließen weiter. | B-025, B-026, B-027, B-028, B-023, B-078, B-050, B-079 | Viele kleine Teile. Schattierung notfalls abtrennen. |
| 6 | Du rollst dein erstes Maki und schneidest es mit drei Wischern in 8 Stücke. | `schritte`, B-007 (Linie), B-082, B-083, B-020, B-021, B-022, B-122 | Groß: drei neue Gesten, viele Modelle. Eventuell zwei Sprints. |
| 7 | Deine Gäste bestellen gemischt. | B-123, B-029 bis B-032 | Bildrate bei vollen Brettern |
| später | Lachs schneiden, Reis zubereiten | B-037, B-076, neue Einträge | offen |

Sprint 5 und 6 lassen sich tauschen, falls der Stakeholder Maki früher will. Speichern vor Maki ist technisch günstiger, weil danach jeder Handgriff gleich mit Unterbrechung gebaut wird. Klänge (B-025) können schon in Sprint 3 mitlaufen, wenn der technical-artist Luft hat.

### 5. Vorabklärungen

**Vor dem Bauen von Sprint 3 (alles in B-114)**

1. **Durchgang** ersetzt `teller`, ohne `platz`; `durchgangBeginnen` ersetzt `bestellungWaehlen`.
2. **Ablaufzeit im Spielstand:** Übergang (0,4 s), Blüten und Gleiten sind Regeln, weil dabei Eingaben gesperrt sind. Dafür gibt es noch kein Feld.
3. **Laufende Geste:** Die Ansicht erfährt heute nur, wo ein gezogener Gegenstand schwebt. Beim Kreisen braucht sie auch Fingerort und Fortschritt während der Bewegung.
4. **Versatz nach dem Ablegen:** Gespeichert wird nur die Note. Die Ansicht kann den Fisch aus dem Spielstand also nicht versetzt zeigen. Entweder Versatz speichern oder je Note einen festen nehmen.
5. **Vorrat** als Liste aus Rezept und Qualität, älteste zuerst. Lage und Plätze des Bretts stehen in den Balancing-Daten. Vorschlag: Nur Sorten mit Brett sind machbar, so bleibt Maki ohne Sonderregel verborgen.
6. **ui** bekommt eine Funktion, um `durchgangBeginnen` zu melden. Bisher liest ui nur.
7. **Arbeitshöhen für N2 bis N5** in der Architektur; heute steht dort nur N1.

**Vor Sprint 4:** Zustände der Plätze, Bestellung als Liste aus Sorte und Zahl (trägt später auch gemischte), Angaben beim Schieben, Umgang mit Rundung in `vergehen`.

**Anstehende Entscheidungen fürs Protokoll**

- Sprint 3: Durchgang, Ablaufzeit und Vorrat im Spielstand.
- Sprint 4: Der Weg der Gäste hängt an der Spielzeit.
- Maki: Zufall im Spielstand; gleiche Stücke gemeinsam zeichnen.

**Was der game-designer festlegen sollte**

1. **Größter sichtbarer Versatz.** N3 gilt bis 20 %B als erledigt, der Reis ist aber nur 16 hoch: Die Scheibe läge daneben. Auf dem Teller hinge das Nigiri über den Rand. Vorschlag: höchstens rund 4 %B zeigen, die Note bleibt.
2. Wie der Reis beim Kreisen aussieht (Zahl der Stufen), und was vom Versatz bei N4, N5 und im Vorrat bleibt.
3. Was bei vollem Brett in Sprint 3 geschieht, solange niemand bestellt.
4. Startet das erste Nigiri von selbst oder über den Knopf? Vorschlag: Knopf, wie im Design.
5. Neue Rechenbeispiele und Zielwerte. Mit 4 Handgriffen braucht es für 3 Blüten mindestens 3 Sauber und 1 Ordentlich; ein Eigenwillig schließt sie aus. Das ist etwas strenger als vorher.
6. Die Maße von N1 im Abschnitt „Später" aufheben, sonst gehen sie mit dem Rezept verloren.

### 6. Risiken und Randfälle

| Risiko | Einschätzung und Gegenmittel |
|---|---|
| **Finger verdeckt das Ziel** | Beim Kreisen kommt die Hand von unten; ist der Finger oben, liegt sie über dem Reis. Ort von Führung und Reis sind in den Daten getrennt, beides lässt sich ohne Code verschieben. Beim Ziehen schwebt der Gegenstand 10 %B (rund 7 mm) über dem Finger. Das kann für einen Daumen knapp sein, ist aber auch nur eine Zahl. |
| **Kleine Hand** | Die Ellipse ist auf einem rund 68 mm breiten Bildschirm etwa 30 × 23 mm groß. Kleiner kreisen zählt voll für den Fortschritt, kostet aber die Note. |
| **Finger liegt nach 720 Grad noch auf** | Muss neu aufsetzen. Eigener Test, sonst greift er versehentlich den Fisch. |
| **Unterbrechen mitten im Handgriff** | Anruf oder App-Wechsel: Kreisfortschritt bleibt, Gezogenes kehrt zurück. Ändert sich mitten in der Geste die Bildgröße, ebenfalls abbrechen. Neu laden verliert bis Sprint 5 alles. |
| **Zurück-Geste von Android am Rand** | Könnte beim großen Kreisen auslösen. Nicht geprüft, in die Prüfliste. |
| **Kurzes Format (B-075)** | Die Arbeitsfläche bleibt vollständig, 360 × 317 Pixel. Abgeschnitten wird nur oben, die Gesten verlieren nichts. |
| **Sprechblase im kurzen Format (Sprint 4)** | Über der Katze passt nur die kleine Fassung (12 hoch, direkt am Kopf). Die volle mit 14 ragte rund 1,4 %B in die obere Leiste. |
| **Bildrate** | 0.2.0 läuft auf seinem Handy flüssig (E-041). Sprint 3 und 4 bleiben gerechnet unter den Grenzen. Kritisch wird es erst mit Maki. |
| **Vibration** | Auf dem iPhone nach Angabe des architekt nicht möglich (er nennt als Quellen [Can I use](https://caniuse.com/mdn-api_navigator_vibrate) und [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate); vom Lead nicht nachgeprüft); Chrome für Android kann es, wenn der Spieler die Seite vorher berührt hat. „Sauber" braucht darum immer auch ein sichtbares Zeichen. |

**Vor Sprint 3 zu fragen:** Die Frage zum kurzen Format (B-075) ist noch offen. Sein „passt alles" (E-041) galt der Version vor der Korrektur.

### 7. Was liegen bleibt

- **Brett und Messer** werden bei Maki gebraucht, also bald.
- **Lachsblock** wartet bis zur Zutatenvorbereitung. Die Maße aller drei Modelle sichert weiter `theke.test.ts`, sie veralten nicht unbemerkt.
- **Entscheidung 0011** wird sofort gebraucht, für Reis, Teller und Brett. Nur der Abschnitt „Was der Spieler bei N1 sieht" ruht.
- **Vorarbeit zu M5** (Lage des Bretts, Heranrücken, drei Schnitte) bleibt gültig, solange niemand die Kamera dreht oder verschiebt.
- **Sechs Regeln für „Linie folgen"** stehen in B-007 und müssen beim Umschreiben mit zu Maki.
- **`gurken-maki.json`** hat weiter die alten Schnitte. Das schadet nicht, weil es noch niemand benutzt, muss aber im Maki-Sprint als Erstes weg.
- **Kosten:** Verloren geht nur Planungsarbeit. Gebauter Code fällt nicht weg, außer später der kleinen Abfolge „Katze, dann Frosch", was so vorgesehen war.

### Ohne Fachjargon

Nach dem nächsten Sprint formst du auf deinem Handy mit dem Finger Reis, legst den Lachs auf, drückst ihn an, bekommst Blüten und füllst dir ein Brett mit bis zu sechs Nigiri. Nach dem übernächsten bestellen Katze und Frosch, du schiebst ihnen ihre Nigiri hinüber, sie essen, freuen sich und hoppeln satt hinaus. Das größte Risiko ist, ob sich das Reisformen unter dem Daumen wirklich gut anfühlt, und das zeigt erst das Handy.

## Einschätzung des game-designer

Der game-designer hat `docs/game-design.md` und `docs/vision.md` an E-042/E-043 angepasst. Zeiten und Anteile sind gerechnet, nicht gemessen. Einen unauflösbaren Widerspruch zu früheren Aussagen des Stakeholders hat er nicht gefunden.

### Was im Design geändert ist

- **Abschnitt 1:** neue Tabelle „Reihenfolge der Inhalte": Nigiri, Bedienen, Maki, Zutaten, Reis. Das Nigiri hat vier Handgriffe und dauert 12 bis 20 statt 15 bis 25 Sekunden.
- **2.1 bis 2.3:** Schneidebrett nur bei M5. Lachsschneiden steht bei „Linie folgen" als „später".
- **2.4:** Nigiri ohne Schneiden; neu beschrieben sind der Anfang des Durchgangs und woran man sieht, dass die Zutaten da sind.
- **2.5:** Das Maki kommt nach der Nigiri-Runde, M5 ist der erste Fingerschnitt.
- **2.6:** Rechenbeispiele auf vier Handgriffe umgestellt, Folgen für die Blüten benannt.
- **2.7:** neuer Teil „Nigiri-Runde" samt Zwischenstand, falls Machen und Bedienen nicht in einen Sprint passen.
- **2.8, 2.9:** Herkunftstabelle ergänzt; die alte Empfehlung und der Satz „Lachsschneiden ändert sich nicht" sind ersetzt.
- **Abschnitt 3:** N1 steht unverändert in Maßen und Geste unter „Zutaten vorbereiten" [Später]. Die vier Reisschritte stehen im Wortlaut (waschen, im Reiskocher kochen, würzen, abkühlen lassen), je mit einem Gedanken (V). Automatik: Nigiri von Hand 20 statt 25 Sekunden, der Chef braucht 4 Minuten, als Drei-Sterne-Chef 56 Sekunden; ein Nigiri ist rund vier statt fünf Maki wert (V).
- **Abschnitt 5:** Brett nur bei M5, Angaben zu N1 als [Später]. Das Nigiri-Brett liegt schon an seinem endgültigen Platz.
- **Abschnitt 6:** Zielwerte 2 und 7 angepasst. Die Fragen ans Anspielen haben eine Spalte „Ab" (Nigiri, Bedienen, Maki); die Frage, ob der Finger die Linie verdeckt, gehört jetzt zu M5; neu sind zwei Fragen, zu N2 und zur Eintönigkeit.
- **Namen:** N2 bis N5 bleiben, N1 heißt weiter das Lachsschneiden. Neu zu zählen würde alle Verweise brechen; die Rezeptdatei nutzt ohnehin Wörter (`reis-formen` usw.).

### Das Nigiri jetzt

Start: Knopf „Nigiri machen", 0,4 Sekunden Übergang. Der Reis kommt von links, die fertige Scheibe von rechts. Sie liegt von Anfang an bei (0, −30), dem bisherigen Startplatz von N3.

1. **N2 Reis formen:** mit dem Finger zweimal um den Reis kreisen.
2. **N3 Fisch auflegen:** die Scheibe auf den Reis ziehen.
3. **N4 Andrücken:** zwei Stellen antippen.
4. **N5 Anrichten:** das Nigiri auf den Teller ziehen, dann kommen die Blüten.

**Folge für die Blüten:** 3 Blüten brauchen drei „Sauber" und mindestens ein „Ordentlich". Dreimal „Ordentlich" und einmal „Eigenwillig" ergibt 69 Punkte, also knapp nur 1 Blüte; mit fünf Handgriffen glich ein weiteres „Ordentlich" das noch aus. Die Grenze ist nicht geändert. Erste Stellschraube wäre 68 statt 70.

### Nigiri-Runde (solange es kein Maki gibt)

**Unverändert vom Stakeholder:** 6 Plätze, 1 Nigiri je Durchgang, Vorarbeiten erlaubt, Servieren in Teilen, der Gast isst, was kommt, nichts verdirbt.

**Vorschlag des game-designer (V):**

- Gäste bestellen zufällig 2, 3 oder 4 Nigiri, nie zweimal nacheinander dieselbe Zahl. Das liegt in seinen 2 bis 6. Sechs wären bis zu zwei Minuten dieselben Handgriffe und passen nicht aufs Servierbrett, vier passen genau.
- Fest sind die ersten zwei: Katze 2, Frosch 3.
- Brett und Knopf liegen links am endgültigen Platz, rechts bleibt frei.
- Reisschale und Lachsstapel am Rand sind reiner Anblick und verzichtbar.
- Will ein Gast mehr, als da ist, bekommt er den Teil, isst und wartet vergnügt. Ein volles Brett reicht immer für eine ganze Bestellung, festsitzen kann niemand.
- **Zwischenstand (V), nur falls nötig:** Nigiri machen ohne Brett, Knopf und Bestellung. Der fertige Teller gleitet hinaus, die nächsten Zutaten liegen bereit.

Mit dem Maki gilt die volle Regel mit den 12 Bestellungen.

### Was außerhalb des Designs nachziehen muss

**Daten und Texte (game-designer, im Sprint):** In `game/content/rezepte/lachs-nigiri.json` den Block `fisch-schneiden` entfernen; bei `reis-formen` im `aufbau` `lachsscheibe` bei [0, −30] ergänzen, wahlfrei Schale (−39, 18) und Stapel (39, 18); das Schema erlaubt das schon. `handgriff.fisch-schneiden` in `de.json` darf bleiben. In `balancing.json` mit B-104 die Liste der Nigiri-Runde und ihre festen ersten zwei; der Grenzwert `schnitt` bleibt für M5.

**Backlog (product-owner):**

| Eintrag | Änderung |
|---|---|
| „Als Nächstes", Ausblick, Frage zum kurzen Format | Sprint 3 und Ausblick neu schneiden; die Frage hängt jetzt am ersten Nigiri statt an B-008/B-009 |
| B-007 | wandert zum Maki (Gurke legen, M5); „Lachs" aus Titel und Kriterien |
| B-008 | das Allgemeine (Orte, Größen, Platzhalter, Glanz, Vibration) wird für N2 gebraucht; der Lachsschnitt wandert zu B-037 |
| B-009 | neu: „Nigiri ist auf dem Handy spielbar"; Linienfrage zu B-022 |
| B-010 | Abhängigkeit von B-007 und „Nach dem Schnitt" entfallen; „Linie folgen" heraus |
| B-011 | Reishäufchen, Reisballen und Lachsscheibe fehlen noch als Modelle; wahlfrei Schale und Stapel |
| B-012 | „vom Block bis auf den Teller" ändern; Abhängigkeit von B-008 prüfen |
| B-013 | neue Rechenbeispiele aus 2.6 |
| B-015, B-104, B-123 | statt „jeder 2 Nigiri": 2 bis 4, zufällig, erste zwei 2 und 3; einfacher Zufall also schon vor B-123 |
| B-016, B-018, B-119 bis B-121 | erst nur ein Brett, ein Knopf, eine Zeile; Servierbrett mit bis zu 4 Nigiri |
| B-076 | zurück zu „Später", mit B-037 |
| B-037 | Lachsschneiden und die vier Reisschritte aufnehmen, gegebenenfalls eigener Eintrag für den Reis |
| B-114, B-115 | `fisch-schneiden` entfällt; `schritte` braucht erst das Maki |
| B-020 | braucht künftig B-007 |
| B-081 | Abhängigkeit von B-076 entfällt |

**Übrige Dokumente:** Roadmap („Stand Phase 1", Schattierung „direkt nach dem Lachsschneiden", Vorbereiten mit Scheiben und vier Reisschritten, M1). Architektur (die Stellen zu N1 bleiben richtig, gelten aber erst später; als erstes Werkstück fehlt N2; B-007 als Träger der Gesten, Beispiel Lachsblock und Vorbereiten prüfen; Entscheidung 0011 bleibt gültig). Stilvorgabe (wartende Lachsscheibe, gegebenenfalls Schale und Stapel, neue Modelle). Code und Tests: Nach Textsuche hängt kein Test an N1 oder an fünf Handgriffen; der Kommentar in `baue-modelle.mjs` („Design 2.4, N1") zeigt jetzt auf Abschnitt 3.

### Vorschlag für die Sprints

- **Nächster Sprint:** Du formst mit dem Finger den Reis, legst den Lachs auf, drückst an und richtest dein erstes eigenes Nigiri an, so oft du magst, während Katze und Frosch zuschauen. Spaß macht, dass alles sofort auf deinen Finger reagiert und am Ende Blüten zeigen, wie schön es geworden ist.
- **Übernächster Sprint:** Katze und Frosch bestellen, du legst dir einen kleinen Vorrat an und schiebst ihnen ihre Nigiri über die Theke. Spaß macht das Brett, das sich füllt, und der Gast, der sich freut und gleich losisst.

Offene Fragen an den Stakeholder, die den Bau aufhalten: keine. Beim Vorstellen des Zuschnitts soll er hören, dass Gäste 2 bis 4 Nigiri bestellen, solange es kein Maki gibt, damit er widersprechen kann.

## Vom Lead: Wo die beiden Einschätzungen nicht zusammenpassen

1. **Zufall in der Nigiri-Runde.** Der architekt rechnet für Sprint 4 ohne Zufall („jeder bestellt 2 Nigiri", Zufall erst mit Maki, B-123). Der game-designer schlägt jetzt 2 bis 4 Nigiri vor, zufällig, nie zweimal dieselbe Zahl, die ersten zwei fest (2 und 3). Dann braucht Sprint 4 einen einfachen Zufall im Spielstand und die Entscheidung dazu fürs Protokoll. Der architekt stuft den Zufall als klein ein.
2. **Volles Brett in Sprint 3.** Nach dem architekt landet jedes Nigiri schon in Sprint 3 auf dem Vorratsbrett; nach sechs Stücken ist es voll, und weil noch niemand bestellt und nichts gespeichert wird, geht es erst nach dem Neuöffnen weiter. Der game-designer verspricht für den nächsten Sprint „so oft du magst" und nennt als Ausweichfassung eine ohne Brett, bei der der fertige Teller hinausgleitet. Das muss vor dem Bauen festgelegt werden (Frage 3 des architekt an den game-designer), und der Stakeholder muss die Grenze kennen.
3. **Offen für die Vorarbeit von Sprint 3** bleiben die sechs Punkte „Was der game-designer festlegen sollte" (größter sichtbarer Versatz, Stufen beim Reis, volles Brett, Start über den Knopf, Rechenbeispiele, Maße von N1 aufheben). Rechenbeispiele und N1 hat der game-designer schon erledigt.
