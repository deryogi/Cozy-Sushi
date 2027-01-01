# 0014 Das Maki braucht im Spielstand nur einen neuen Ablauf und Schnitte nach dem Muster der geholten Zutat

- Datum: 2027-01-01
- Status: gültig. Ergänzt [0013](0013-zutaten-im-spielstand.md). Der Zwischenstand beim Ausstreichen und die 8 Stücke nach dem Schneiden sind durch [0016](0016-fertig-ohne-teller-gaesteteller-und-muell.md) abgelöst.
- Entschieden von: architekt

## Kontext

Das Lachs-Maki bringt einen Platz nur für Nori, einen Durchgang, der mit einem fertigen Handgriff beginnt, und drei Schnitte mit Pausen dazwischen. Weitere Füllungen sollen danach nur Daten und Modelle brauchen.

## Entscheidung

- **Der Nori-Platz ist der letzte Platz der Zutatenreihe.** In den Balancing-Daten steht an ihm `nur: "nori"`.
- **Das Noriblatt ist erste Zutat und erster Handgriff zugleich.** Beim Loslassen beginnt der Durchgang und hat schon einen fertigen Handgriff.
- **Die letzte Zutat eines Rezepts bestimmt die Sorte** (`sortenhandgriff`). Bis dahin bleibt `rezept` null, auch wenn der Reis schon liegt.
- **Der Zwischenstand beim Schneiden** zählt fertige Schnitte und kennt den laufenden, wie `geholt`. Was daliegt, folgt daraus: 1, 2 oder 4 Teile. Die 8 Stücke sind schon der nächste Handgriff.
- **Zwischen zwei Schnitten** läuft der neue Ablauf `umlegen`.
- **Der Zwischenstand beim Ausstreichen** entsteht, sobald der Reis auf dem Blatt liegt.

## Alternativen

- **Ein Feld nur für die Noriblätter:** Holen, Einräumen, Füllstand und Abziehen bräuchten jeweils einen zweiten Weg.
- **Je Schnitt ein eigener Handgriff:** Das Design verlangt eine gemeinsame Note, und jeder Schnitt zählte für die Qualität so viel wie das Rollen.
- **`uebergang` auch zwischen den Schnitten:** Regeln und Ansicht müssten jedes Mal nachsehen, ob der Handgriff gewechselt hat.
- **Zahl der Teile im Spielstand:** Sie könnte der Zahl der Schnitte widersprechen.

## Folgen

- Eine weitere Füllung ist eine Rezeptdatei, ein Eintrag in `zutaten.json` und ihre Modelle.
- Mehr Zutaten als freie Schüsseln bleibt ungelöst wie in 0013. Mit drei Schüsseln trifft das die zweite zusätzliche Füllung.
- Überholt wäre die Entscheidung bei einem Maki mit zwei Füllungen: Dann bestimmt nicht mehr eine einzelne Zutat die Sorte.
