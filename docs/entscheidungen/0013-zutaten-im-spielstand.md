# 0013 Zutaten stehen als Reihe von Plätzen im Spielstand, ein Durchgang beginnt ohne Sorte

- Datum: 2027-01-01
- Status: gültig. Ersetzt in [0012](0012-durchgang-ablauf-und-ablage-im-spielstand.md) die Knöpfe, den Ruheplatz des Tellers und die Liste der Lagen. Alles andere dort gilt weiter. Seit [0016](0016-fertig-ohne-teller-gaesteteller-und-muell.md) lässt sich jede Zutat greifen, nicht nur die erste eines Rezepts.
- Entschieden von: architekt

## Kontext

Der Spieler holt Zutaten aus dem Lager, schneidet sie, räumt sie in Schüsseln ein und beginnt ein Sushi, indem er die erste Zutat vor sich hinzieht (E-049 bis E-051). Einen Knopf gibt es nicht mehr.
Regeln, Ansicht und Modelle entstehen gleichzeitig. Danach kommen Lachs-Maki und weitere Zutaten, ohne dass der Spielstand umgebaut wird.

## Entscheidung

- **`zutatenreihe`** ist eine Liste mit einem Eintrag je Platz: Zutat und Menge, oder null. Wo die Plätze sind, steht in den Balancing-Daten an derselben Stelle der Liste.
- **`geholt`** ist die Zutat vor dem Chef mit der Zahl ihrer fertigen Schnitte und dem Stand des laufenden. Sie ist weder Durchgang noch Handgriff.
- **`regalOffen`** steht ebenfalls im Spielstand. Von `regalOffen`, `geholt`, `durchgang` und `vorDemChef` ist höchstens eines gefüllt.
- **Ein Durchgang kennt von Anfang an seine Art** (`sushi`: Nigiri oder Maki). Die Sorte (`rezept`) ist null, bis Belag oder Füllung sie bestimmt.
- **Machen lässt sich, wofür alles daliegt.** Das Rezept nennt Zutaten mit Mengen, die erste beginnt den Durchgang.
- **Die Ablage hat je Art einen Platz,** nicht je Rezept.
- **Was wohin passt,** beantwortet `passendePlaetze` im Schema, für Regeln und Ansicht gemeinsam, so wie `lage`.

## Alternativen

- **Schneiden als eigener Durchgang mit einem Handgriff `linie`:** Ein Durchgang endet auf dem Teller, bekommt Qualität und Blüten. Jede dieser Regeln bräuchte eine Ausnahme. Gemeinsam ist nur die Geste, und die ist ein Baustein für sich.
- **Menge je Zutat statt je Platz:** Dann fehlte, in welcher Schüssel etwas liegt. Der Spieler wählt sie aber selbst.
- **Beim Beginn gleich das erste passende Rezept eintragen und später austauschen:** Im Spielstand stünde eine Sorte, die der Spieler nicht gewählt hat.
- **Regal offen als Zustand der Ansicht:** Die Regeln wüssten nicht, was ein Tipp bedeutet.
- **Passende Schüsseln als Feld neben `gezogen`:** Ansicht und Tests müssten den Wert mitführen, obwohl er aus dem Stand folgt.
- **`gurken-maki.json` mitschleppen:** Es beschreibt überholte Handgriffe und verlangt Zutaten, die es noch nicht gibt.

## Folgen

- Eine neue Zutat ist ein Eintrag in `zutaten.json`, eine neue Sorte eine Rezeptdatei. Voraussetzung: Bis zu dem Handgriff, der die Sorte bestimmt, haben alle Sorten einer Art dieselben Handgriffe. Das muss „Inhalte prüfen" ab der zweiten Sorte sicherstellen.
- Der Nori-Platz kommt als weiterer Platz ans Ende der Reihe und braucht in den Daten die Angabe, dass er nur Nori nimmt. Dann dürfen auch `ausstreichen` und der erste Handgriff eine Zutat nehmen. Der Spielstand bleibt.
- Passen mehr Zutaten ins Spiel als Schüsseln, kann keine Schüssel frei sein. Was dann beim Holen geschieht, muss das Design vorher sagen.
- Überholt wäre die Entscheidung, wenn zwei Zutaten in einer Schüssel liegen oder während eines Durchgangs geschnitten werden soll.
