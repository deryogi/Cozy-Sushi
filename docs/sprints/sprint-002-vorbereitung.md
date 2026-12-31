# Vorbereitung für Sprint 2 und 3

- Datum: 2027-01-01
- Stand: Version 0.1.0 ist veröffentlicht, kein Sprint läuft.
- Zweck: Einschätzungen von architekt und game-designer zu den Rückmeldungen E-032 bis E-037, festgehalten vom Lead, damit sie nicht nur in einer Sitzung stehen. Grundlage für den Zuschnitt des product-owner. Was gelten soll, steht danach in den Backlog-Einträgen; dieses Blatt ist Herkunft und Begründung.

## Worum es geht

1. **Jeder Sprint bringt etwas, das Spaß macht (E-036).** Für Sprint 2 mindestens das Hereinhoppeln der Gäste.
2. **Neue Theke (E-032, E-033):** Gäste direkt am Tresen (Fassung A), Tür höher und weiter hinten, Boden, tiefere Laternen. Auch der erste Gast hoppelt herein, wer fertig ist, hoppelt hinaus.
3. **Neue Richtung (E-033 bis E-035, E-037):** Eine Maki-Rolle ergibt 8 Stücke, durch drei Schnitte (ganz, Hälften, Viertel, jeweils alles mit einem Schnitt). Ein Nigiri-Durchgang ergibt 1 Stück. Fertige Stücke liegen im Vorrat. Gäste bestellen zufällige Stückzahlen, auch gemischt, bekommen sie aus dem Vorrat, auch in Teilen, und essen, was hinübergereicht wird. Bestätigte Startwerte: 2 bis 6 Stücke je Bestellung, Platz für 6 Nigiri und 16 Maki. Ihm ist wichtig, dass sich das Aufbauen eines kleinen Vorrats und das Bedienen daraus befriedigend anfühlt.

## Einschätzung des architekt

Nichts davon ist gebaut oder im Bild geprüft; Zahlen sind gerechnet.

### Vorab

- **Das Bild wird schon heute in jedem Bild neu gezeichnet.** `game/src/main.ts` hat die Schleife mit Zeitquelle (`starteBildschleife`, gedeckelt auf 0,1 s). Das Hoppeln kostet kaum mehr als das Standbild.
- **B-075 ist mit der neuen Tür so nicht erfüllbar:** Hält man die Breite fest, liegt die Türoberkante bei 360 × 640 außerhalb des Bilds (siehe „Umfang").

### A. Hereinhoppeln in Sprint 2

**Empfehlung:** In Sprint 2 ist der Auftritt reine Ansicht, ohne Spielstand und ohne Ereignisse. Er wird so geschnitten, dass die Regeln später nur die Quelle der Zeit ersetzen; Bewegung, Weg, Zeiten und Tests bleiben.

**Warum Ansicht statt Regeln:**

- `plaetze` im Spielstand wird für den Vorrat ohnehin umgebaut. Jetzt ein „unterwegs" einzubauen hieße, denselben Teil zweimal zu ändern.
- Die Entscheidungen 0006 und 0009 bleiben gewahrt: Es entsteht kein Spielzustand, niemand bestellt, nichts wird gespeichert.
- Wegwerfarbeit ist nur die kleine Abfolge „Katze, dann Frosch".
- Folge für den Spieler: Die Gäste hoppeln bei jedem Öffnen neu herein. Nach einem App-Wechsel ohne Neuladen geht es an derselben Stelle weiter.

**Was fehlt:**

| Thema | Stand und Vorschlag |
|---|---|
| Bildschleife | Vorhanden, gehört `main.ts`. Nicht ruhen lassen: Die Stilvorgabe will atmende Gäste, dann ruht das Bild ohnehin nie. |
| Gast als bewegliches Ding | Katze und Frosch stehen fest unter `modelle` in `theke.json`. Künftig stellt `ansicht` sie auf: Tier aus `gaeste.arten`, Ort aus `plaetze`. Das braucht B-018 ohnehin. |
| Bewegung | Reine Funktion in `ansicht`: Zeit seit dem ersten Bild → Ort, Drehung, Streckung, sichtbar. Keine eigene Uhr. |
| Ohne Zeitangabe | Die Gäste sitzen. So zeigt der Bild-Befehl weiter die fertige Theke. |
| Ort und Weg | Die Szene bekommt `eingang` und je Platz den Punkt, von dem der Gast auf den Hocker hüpft. |
| Auftauchen | Das Material kennt keine Durchsichtigkeit, Einblenden geht nicht. Der `eingang` liegt darum hinter der dunklen Türfläche (z um −170). Der Gast tritt durch sie aus dem Dunkel. |
| Zeiten | Neue Felder unter `gaeste` in `balancing.json`: erster Gast nach 0,5 s, Abstand im Eingang 1 s, Hereinkommen 2 s, Hinsetzen 0,5 s, Schritt 0,5 s. |
| Zweiter Gast | Ohne Servieren fehlt sein Auslöser. Vorschlag: Der Frosch tritt 1 s nach der Katze ein (Wert „Mindestabstand im Eingang"). Nach 4 s sitzen beide. Der game-designer bestätigt das. |
| Kontextverlust (B-074) | Unabhängig. Der Helligkeitstest muss beide Male mit sitzenden Gästen messen. |

**Spiegelbild (B-102), nachgerechnet:** Mit dem heutigen Anheben läuft das Spiegelbild des Kopfs beim Hereinkommen nach vorn bis z = −9 und auf den letzten 15 Einheiten zurück auf −33. Es rutscht sichtbar gegen den Gast.

- Einfachste Lösung: Gäste bekommen ein festes Anheben von rund 14, dem Wert am Sitzplatz. Dann läuft das Spiegelbild nur in eine Richtung, die Laternen im Lack bleiben unverändert.
- Beim Hoppeln das Netz selbst strecken, nicht eine Gruppe darum. Sonst wird das Anheben mitgestreckt.

**Einträge:**

| Nr. | Eintrag | Rolle | Größe | Risiko | Bestehend |
|---|---|---|---|---|---|
| 1 | Schema: fünf Zeiten, `eingang`, Absprungpunkt je Platz; Architektur ergänzen | architekt | klein | gering | Teil von B-103 |
| 2 | Die Werte dazu, Auslöser für den Frosch | game-designer | klein | gering | Teil von B-104 |
| 3 | Bild nach Kontextverlust | technical-artist | klein bis mittel | mittel | B-074 |
| 4 | Theke Fassung A; nennt Eingang und Absprungpunkte; Tiere raus aus `modelle` | technical-artist | mittel bis groß | mittel (Geschmack: Lage der Tür) | B-101, B-105 ganz, Teil von B-017 |
| 5 | Ansicht: Gäste aufstellen und hereinhoppeln | gameplay-entwickler | mittel | mittel | Teil von B-106 und B-018 |
| 6 | `main.ts` gibt die Zeit weiter; der Bild-Befehl bekommt `--zeit` | engine-entwickler | klein | gering | neu |
| 7 | Spiegelbild in Bewegung | technical-artist | mittel, mit festem Anheben klein | mittel | B-102 |
| 8 | Tests anpassen und ergänzen | qa-tester | klein bis mittel | mittel | Teil von B-087 |
| 9 | iPhone-Symbol und Test | ui-entwickler, qa-tester | klein | gering | B-099, B-100 |

**Reihenfolge:**

1. Gleichzeitig: 1 mit 2 (zusammen übernehmen, Pflichtfelder brechen sonst die Prüfung), dazu 3 und 9.
2. Gleichzeitig: 4 und 5. Eintrag 5 arbeitet zuerst gegen erfundene Punkte. 4, 5 und der Testteil aus 8 werden zusammen übernommen, sonst sitzen Tiere doppelt oder gar nicht da.
3. Dann gleichzeitig 6 und 7, danach der Rest von 8, zuletzt die Veröffentlichung mit B-098.

**Was von den alten Einträgen übrig bleibt:**

- B-103 und B-104: Winken, Gehen, Eintritt nach freiem Platz, Spielstand und Ereignis. Der „Durchmesser des servierten Tellers" entfällt, es gibt jetzt das Servierbrett.
- B-106: Steuerung aus dem Spielstand, Sprechblase erst nach dem Hinsetzen, Fortsetzen nach dem Laden.

**Prüfbarkeit ohne Bildschirm:**

- Rechentest: Bei Zeit 0 ist niemand zu sehen. Am Ende stimmen Ort, Drehung und Größe genau mit `plaetze` überein. Dazwischen springt nichts, die Streckung bleibt unter 10 %, im Eingang liegt 1 s zwischen den beiden.
- Bildtest am Build: Er wartet, bis das Bild mit dem Werkstattbild der sitzenden Gäste übereinstimmt. Dazu ein Bild bei Zeit 0, das davon abweichen muss.
- Achtung: Der Startbildtest in `game/tests/start.browser.ts` wartet fest 1,5 s und schlägt mit dem Hoppeln fehl. Eine längere feste Wartezeit hilft nicht sicher, weil Chrome im Test langsamer zeichnet.

**Umfang:** Nicht mit allem. Ohne B-075 ist der Sprint machbar. Der Engpass ist der technical-artist mit B-074, B-101, B-102 und B-075 nacheinander.

- **B-075 an den Anfang von Sprint 3, vor B-008.** Der Fehler stört erst, wenn der Finger etwas treffen muss; in Sprint 2 gibt es keinen Handgriff. Heute zeigt 360 × 640 in der Höhe denselben Ausschnitt wie 390 × 844, die Tür ist dort also zu sehen.
- Mit B-075 liegt die Oberkante einer 68 hohen Tür bei 1,02 der halben Bildhöhe (1,0 ist der Rand). Rückt sie 8 höher und 10 weiter nach hinten, sind es 1,16. Ein Gast in der Tür bliebe sichtbar (Kopf 0,87).
- „Tür samt Oberkante und beide Laternen ganz bei allen vier Formaten" widerspricht damit dem Wunsch „Tür höher und weiter hinten" (E-033). Vorschlag: das Kriterium lockern, etwa „Türöffnung und Gast sichtbar, Oberkante darf angeschnitten sein".
- Falls es trotzdem eng wird: B-077 (reine Vorgabe) darf nach Sprint 3 rutschen, danach `--zeit`. Nicht streichen: B-102, sonst fällt das Hoppeln im Lack unangenehm auf.

### B. Vorrat, Stücke, Bestellungen

Die Liste des game-designers stimmt mit dem Code überein. **(neu)** heißt: fehlte darin.

**Spielstand:**

- `teller` wird zu `durchgang`: Rezept, Handgriffe, Zwischenstand. `platz` entfällt.
- **(neu)** Zeit seit der Fertigstellung, für 1 s Stehen und 0,6 s Gleiten in den Vorrat.
- `vorrat`: eine Liste aus Rezept und Qualität, älteste zuerst. Der Platz auf dem Brett ergibt sich aus der Reihenfolge.
- `plaetze` mit den Zuständen leer, kommt, sitzt, bedient, geht. Je Gast: Bestellung und Serviertes je Sorte, Servierbrett, Fortschritt beim Essen, Qualitäten für den Durchschnitt.
- **(neu)** Stücke, die gerade zum Gast gleiten. Sie zählen ab dem Loslassen und gelten nach dem Laden als angekommen.
- `tellerzaehler` wird zu `gaestezaehler`. `zuletztServiert` wird ersetzt durch **(neu)** die letzte Bestellung (nie zweimal gleich) und die Zahl bisheriger Bestellungen (die ersten zwei sind fest).
- `version` bleibt 1, es ist noch nichts gespeichert worden.

**Eingaben und Ereignisse:**

- `bestellungWaehlen` wird zu `durchgangBeginnen` mit Rezept. `platzBei(ort)` und „Karte angetippt" entfallen.
- **(neu)** `gezogen` nennt heute nur einen Ort. Beim Schieben braucht es auch Sorte, Anzahl und Zielgast.
- Ereignisse: tritt ein, setzt sich, Durchgang begonnen und fertig, in den Vorrat, geschoben, serviert, Bestellung bedient, Stück gegessen, geht, Platz frei. **(neu)** „Brett voll" und „nicht gefragt", beides lässt nur etwas wippen.

**Schema und Daten:**

- Rezept: Stücke je Durchgang, **(neu)** Modell des einzelnen Stücks. Heute zeigt `gurken-maki` vier Stücke in einem Modell.
- Geste `linie`: `schritte`, jeder mit eigenem Aufbau und eigenen Linien. Lachs und Gurke haben genau einen.
- Balancing: Häufigkeiten und Spannen der Bestellungen, feste erste zwei, Essen je Stück. Nächster Gast nach 1 statt 3 s, Gehen 2,5 statt 1 s, Karten bei y = 23 statt −10.
- **(neu)** Lage, Größe und Platz der Vorratsbretter. Die Regeln müssen wissen, ob der Finger auf einem Brett aufsetzt.
- **(neu)** Texte für die Knöpfe. „Inhalte prüfen" stellt sicher, dass jede Bestellung erfüllbar ist und aufs Servierbrett passt.

**Grenze für das Handy (neu):** Mit vollem Vorrat und vollen Servierbrettern rund 159 Zeichenaufrufe, erlaubt sind 150 (nach Faustregel gerechnet, nicht gemessen). Gleiche Stücke müssen dann gemeinsam gezeichnet werden. Das gehört vor B-018.

**Architektur-Dokument:** Schnittstellen, Vereinbarungen, Plätze, Rezept, Balancing, Grenzen, „Später", M5 im Maßstab. Dazu „Zwei Arten von Zeit": Dort hängt keine Bewegung an der Spielzeit. Der Weg eines Gasts muss das künftig, weil er nach dem Laden weitergeht.

**Zwei Umbauten:**

| Umbau | Inhalt | Spätestens |
|---|---|---|
| 1, klein | `durchgang`, `durchgangBeginnen`, Stücke je Durchgang, `schritte`; Rezeptdateien | vor B-007, als erster Eintrag in Sprint 3 |
| 2, groß | Vorrat, Plätze, Zähler, Bestellungen, übrige Ereignisse, Balancing; nimmt die Reste von B-103 und B-104 auf | vor B-013 und damit vor B-015 |

Beide laufen als architekt (Schema), dann game-designer (Daten) und gameplay-entwickler (Spielstand). Umbau 1 ist jetzt billig: Außer den Typen und `spielstand.test.ts` benutzt noch nichts den Spielstand. B-015, B-016, B-018, B-019, B-020, B-021, B-027 und B-030 brauchen neue Kriterien. Mit Umbau 2 werden zwei Entscheidungen fällig: Vorrat und Zufall im Spielstand, gemeinsames Zeichnen gleicher Stücke.

**Sprint 3 und B-007:** Mit Umbau 1 davor verbaut Sprint 3 nichts. Ohne ihn müsste B-007 einen Platz für den Teller erfinden. B-007 beachtet:

1. Der Baustein nimmt eine Liste von Linien samt Maßen entgegen, nie „die eine Linie" oder x = 12.
2. „Alle Linien fertig" heißt nicht „Handgriff fertig". Das entscheidet die Ebene darüber, die auch die Schritte weiterschaltet.
3. Er liefert je Linie den ungerundeten mittleren Abstand. Die Note bildet die Ebene darüber, bei M5 als einfaches Mittel der Schnittwerte, nicht nach Strecke gewichtet.
4. Die Pause zwischen den Halbierungen mit neuem Aufsetzen gehört in den Ablauf, nicht in den Baustein.
5. Linien dürfen senkrecht oder waagerecht liegen (Gurke).
6. Der Zwischenstand bleibt eine flache Liste über alle Schritte, wie heute gebaut.

Die Auswahl der nächstgelegenen offenen Linie braucht M5 nach E-037 nicht mehr: Es gibt je Schritt nur eine Linie (Nachtrag des game-designers).

**Regel für den Zufall:**

1. Nur `gameplay` würfelt, allein aus `zufall` im Spielstand. `main.ts` gibt den Startwert einmal bei einem neuen Spiel.
2. Gewürfelt wird genau einmal je Bestellung, wenn der Gast sitzt. Setzen sich zwei gleichzeitig, kommt der linke zuerst.
3. Das Ergebnis steht vollständig im Spielstand. Anzeigen lesen es nur, Schließen und Öffnen würfelt nie neu.
4. Gewählt wird mit einer Zufallszahl aus der Liste aller möglichen Bestellungen ohne die letzte. So hängt die n-te Bestellung nur vom Startwert ab, nicht vom Spieltempo.
5. Schmuck wie Herzen oder Funken benutzt diesen Zufall nie.
6. Tests zum Ablauf geben die Bestellung im Spielstand vor. Ein eigener Test prüft Spannen und Verteilung über viele Bestellungen.

**Nicht geprüft:** wie das Hoppeln und das feste Anheben im Bild wirken; Maße und Lage der Tür (angenommen 68 hoch bei z = −150, das Modell gibt es noch nicht); Flüssigkeit und Akku auf einem echten Handy.

## Vom game-designer, für die Einträge

Das Design-Dokument ist umgestellt (Begriffe am Anfang, 2.4 bis 2.9, 3, 5, 6). Empfohlene Reihenfolge für die erste Version: zuerst die Nigiri-Runde (ein Brett, ein Knopf, Schieben, jeder bestellt 2 Nigiri), dann Maki mit zweitem Brett, Halbieren und gemischten Bestellungen. Geld, Erfahrung je Stück und der Chef am Vorrat kommen in Phase 2.

- **Backlog, anzupassen:** B-013 bis B-016, B-018 bis B-023, B-027, B-029, B-030, B-032, B-103, B-104, B-106, B-107, B-059, B-039, B-040. Das Kriterium „Antippen eines Gasts wirkt wie seine Karte" in B-019 entfällt.
- **Neue Einträge:** Vorrat (Regeln), Vorratsbretter und Schieben (Ansicht), Knöpfe „Nigiri machen" und „Maki machen" (ui), Umbau des Spielstands.
- **Für den technical-artist:** neue Modelle (zwei Vorratsbretter 40 × 32 %B bei (±22, −9), Servierbrett 30 × 16, einzelnes Maki, halbe Rolle, Viertel, Achtel; das heutige `gurken-maki` zeigt vier Stücke, nötig sind acht). Größe der Stücke im Vorrat und beim Gast: Nigiri 14 × 7, Maki 6 im Durchmesser. Servierbrett vor der Brust, hinten bündig mit der Theke; am Bild prüfen, dass Halstuch und Gesicht frei bleiben. In der Stilvorgabe veraltet: Teller 44 auf 18 %B, Tellerzähler, Tür, Boden und Laternen als Vorschlag, Hinausgehen als (V), „Arbeitsfläche bleibt leer" (gilt nur noch während eines Durchgangs). Sprechblase: zwei Zeilen müssen auch bei 14 × 12 %B lesbar sein.
- **Zu beobachten:** Weil ein Nigiri nur 1 Stück ergibt, macht der Spieler etwa zwei- bis dreimal so oft Nigiri wie Rollen. Nigiri werden deshalb seltener bestellt; ob es sich trotzdem wiederholt, ist ein Prüfpunkt in Design 6.

## Nachtrag des game-designers nach E-037

Im Design-Dokument nachgezogen (2.5, 2.7, 6):

- **Auftritt in Sprint 2** (Design 2.7, „Vorstufe"), Zeit nach dem ersten Bild: 0 s leere Theke; 0,5 s Katze tritt ein; 1,5 s Frosch tritt ein; 3 s Katze sitzt; 4 s beide sitzen. Hereinkommen 2 s in 4 Schritten zu 0,5 s, der Hüpfer auf den Hocker 0,5 s. Keine Sprechblase, keine Karte, niemand geht wieder. Der Auftritt läuft bei jedem neuen Öffnen; nach einem App-Wechsel ohne Neuladen geht er an derselben Stelle weiter. Er sperrt keine Eingabe. Die Vorstufe endet, sobald es Bestellungen gibt (B-015). Im vollen Spiel tritt der Frosch beim allerersten Start erst 1 s nach dem ersten servierten Stück ein.
- **M5:** drei Schnitte bei x = 0, die Linie wird nur länger (Messstrecken 14, 28 und 56 %B). Die Teile liegen dicht hintereinander: eine Rolle, zwei Hälften, vier Viertel. Dazwischen je 0,4 s, in denen sie sich von selbst ordnen. Note: einfaches Mittel der drei Schnittwerte. Vier Viertel sind 56 %B hoch, das Schneidebrett 58 %B; der technical-artist prüft am Bild, ob das zu knapp wirkt (B-021).
- **Servieren in Teilen** ist bestätigt; der Gast isst, sobald das erste Stück vor ihm liegt. Vorschlag (V) bleiben 3 s je Stück und „ein Schub je Sorte".
- **Zufall:** 12 gleich wahrscheinliche Bestellungen in fester Reihenfolge (Design 2.7), statt Prozentwerten. Gestrichen wird die zuletzt entstandene Bestellung und was der Spieler noch nicht machen kann. Die ersten beiden Bestellungen sind fest.
- **Anspielen von Vorrat und Servieren (B-019, B-022):** Kriterium, dass der Stakeholder urteilt, ob sich das Aufbauen und Bedienen befriedigend anfühlt.

## Offen beim Stakeholder

- Handgriffleiste oben (Vorschlag des Teams), zu beurteilen beim ersten Anspielen mit Handgriff.
- App-Symbol: was gilt, falls ein frei stehendes Motiv nicht geht (E-030).
- Ob ihnen die neue Theke gefällt, sobald sie am Handy zu sehen ist; ob die Tür dann richtig sitzt.
