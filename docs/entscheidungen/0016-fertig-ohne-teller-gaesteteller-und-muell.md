# 0016 Fertiges ist sofort greifbar, jeder Platz kennt seinen Teller, und der Müll ist ein Ziel beim Ziehen

- Datum: 2027-01-01
- Status: gültig. Ersetzt Teile von [0012](0012-durchgang-ablauf-und-ablage-im-spielstand.md) bis [0015](0015-gaeste-und-geld-im-spielstand.md), siehe „Was dort überholt ist".
- Entschieden von: architekt

## Kontext

Der Stakeholder hat das Bedienen gespielt (E-065 bis E-071, E-076). Das Anrichten auf den Teller kostet Wartezeit, der Reis soll direkt aufs Blatt, der Gast bekommt einen Teller vom Spieler, und alles, was auf dem Tisch liegt, darf in den Müll. Regeln, Ansicht, Modelle und Oberfläche bauen das gleichzeitig.

## Entscheidung

- **Der letzte Handgriff ist der letzte echte.** Mit ihm wird `durchgang` null und `vorDemChef` gefüllt, ohne `ablauf`. Die Lage ist sofort `bereit`, nach dem letzten Stück sofort `frei`.
- **Blüten, Leuchten und das Hereingleiten von Ablage, Tür und Reihe laufen in Bildzeit.** Auslöser der Blüten ist das Ereignis `durchgangFertig`. Im Spielstand steht davon nichts, auch `stufe` und `blueten` nicht mehr.
- **`fertig` im Rezept** nennt das einzelne Stück, seine Größe und je Stück einen Ort.
- **Beim Ausstreichen hängt der Reis am Finger** (`gezogen: zutat`, `ort` ist der Finger) und wirkt schon beim Ziehen. Abgezogen wird er, wenn das Feld voll ist.
- **Jeder Platz hat `teller`:** null, `frisch` oder `benutzt`, in jedem Zustand. Ein neuer Gast kommt nicht, solange er `benutzt` ist. Der Stapel steht nicht im Spielstand, denn er wird nie leer.
- **Der Müll ist ein Ziel** von `gezogen`, wie Gast und Ablage. Losgelassen ist leer, woher es kam: der Platz vor dem Chef, die Art auf der Ablage oder der Platz der Zutatenreihe.
- **Auch Angefangenes und Geholtes darf hinein, in jedem Handgriff** (E-076), als `gezogen: angefangenes` oder `geholtes`. Erst das Loslassen über dem Müll entscheidet, bis dahin arbeitet der Zug am Handgriff weiter. Wird der fertig, endet der Zug. Danach ist `durchgang` oder `geholt` null, denn alles Angefangene steht in diesem einen Feld.
- **Die Eingaben bleiben.** `griffAmTresen` ersetzt `kassierplatz` und sagt `engine` und Regeln, ob ein Finger bei den Gästen kassiert, einen Teller nimmt oder abräumt.

**Die Ausnahmen:** Mitten im Handgriff nimmt der Müll nichts aus den Schüsseln, sonst fehlte dem Sushi etwas. Teller kommen nie hinein.

## Was dort überholt ist

- **0012:** Blüten, Hereingleiten und Hinausgleiten des Tellers als `ablauf`, die Zahl der Kombinationen, der Teller unter dem Fertigen.
- **0013:** Nur die erste Zutat eines Rezepts lässt sich greifen. Jetzt lässt sich jede greifen, denn sie könnte in den Müll sollen.
- **0014:** Der Zwischenstand beim Ausstreichen entsteht erst, wenn der Finger das Feld erreicht. Die 8 Stücke sind kein eigener Handgriff mehr, sondern `fertig`.
- **0015:** Das Servierbrett, `kassierplatz`, `sitztFest` samt der Ausnahme beim Abwinken, und die Schüssel mit Deckel.

## Vorgriff Inventar (Etappe 3, noch nichts davon im Schema)

- **Der Bestand** wird ein Feld `lager` im Spielstand neben `zutatenreihe`, je Zutat eine Zahl. Sie zählt in Portionen, Scheiben und Blättern, wie `menge`, `holen` und `fasst` schon heute. Packungen und Filets rechnet nur die Anzeige aus. So gibt es nirgends zwei Einheiten.
- **`geholt` bekommt dann `menge`,** denn vom Reis kommt manchmal nur der Rest. Das Einräumen zählt diese Menge statt `holen`.
- **Was die Schüsseln fassen,** sind heute schon Daten (`fasst`, `fuellstaende`). Anfangsbestand, Packungsgröße, Fassungsvermögen des Lagers und Preis kommen als Felder in `zutaten.json` dazu. Nachkaufen ist ein Tipp in der Lage `regal`, zahlt aus `geld`, und ohne genug Geld gibt es eine Einheit aufs Haus (E-076).
- **Etappe 2 passt dazu:** Der Müll setzt den Platz der Reihe auf null und fasst kein Lager an. Abgezogen wird immer nach `zutaten` im Rezept. Niemand schreibt 4, 20 oder 10 in den Code.

## Alternativen

- **Blüten weiter im `ablauf`, aber ohne Sperre:** Dann könnten zwei Abläufe zugleich gelten, etwa Blüten und der Übergang des nächsten Durchgangs. Keine Regel hängt an ihnen.
- **Ein Werkstück mit `neben` für die acht Maki, wie bisher:** Die Regeln müssten Werkstücke auflösen, um zu wissen, wo ein Finger trifft.
- **Der Teller als eigene Liste neben `plaetze`:** Zwei Listen müssten zusammenpassen. Am Platz schließt schon der Typ aus, dass ein Gast von einem benutzten Teller isst.
- **Eigene Zustände des Platzes** (`wartetAufTeller`, `wartetAufAbraeumen`): Der Teller kommt und geht unabhängig vom Gast, es wären doppelt so viele.
- **Der Ort jedes Stücks auf dem Teller im Spielstand:** `tellerorte` rechnet ihn aus der Reihenfolge aus, für Regeln und Ansicht gleich.
- **Eine eigene Geste zum Wegwerfen:** Beim Kreisen und Rollen gehört die ganze Arbeitsfläche dem Handgriff, dieselbe Berührung hätte zwei Bedeutungen.
- **Der Müll in der Arbeitsfläche oder oben bei den Gästen:** Unten liegen beim Maki Scheibe und Streifen, oben rollte jeder Weg dorthin die Matte zu Ende.

## Folgen

- Bots und Tests warten nach einem Durchgang nicht mehr. Wer die Blüten prüfen will, prüft sie an `ui` und `ansicht`.
- Nach dem Öffnen eines Spielstands gibt es keine Blüten mehr, ohne dass jemand etwas entfernen muss.
- Begrenzte Teller und Spülen sind später eine Zahl im Spielstand neben `plaetze`.
- Überholt wäre die Entscheidung, wenn auf einem Platz mehrere Teller stehen oder Gäste sich einen teilen.
