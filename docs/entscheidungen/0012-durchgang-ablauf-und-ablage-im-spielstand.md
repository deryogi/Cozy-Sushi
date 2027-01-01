# 0012 Durchgang, Ablaufzeit und fertiges Sushi stehen im Spielstand, der Vertrag dazu im Schema

- Datum: 2027-01-01
- Status: gültig, Knöpfe, Ruheplatz und Lagen abgelöst durch [0013](0013-zutaten-im-spielstand.md), die alten Felder zu Gästen durch [0015](0015-gaeste-und-geld-im-spielstand.md), der Teller und der Ablauf nach dem letzten Handgriff durch [0016](0016-fertig-ohne-teller-gaesteteller-und-muell.md)
- Entschieden von: architekt

## Kontext

Der Spielstand kannte einen Teller, der zu einem Gast gehört. Das gilt nicht mehr: Der Spieler macht Sushi ohne Bestellung (E-034, E-042). Das Fertige bleibt vor ihm liegen oder kommt auf eine kleine Ablage, und ist beides belegt, geht nichts Neues (E-044 bis E-046).
Außerdem fehlte ein Platz für Zeiten, in denen Eingaben gesperrt sind. In Sprint 3 entstehen Regeln, Ansicht, Oberfläche und Daten gleichzeitig, darum muss der Vertrag zwischen ihnen vorher feststehen.

## Entscheidung

- **Drei Felder beschreiben den Platz vor dem Chef:** `durchgang` (Sushi in Arbeit), `vorDemChef` (Fertiges auf dem Teller) und `ablauf` (was gerade von selbst läuft, und seit wann). Das Schema lässt nur sieben Kombinationen zu. `lage(stand)` gibt ihnen Namen, und alle Module fragen dort.
- **Die Ablage** ist eine Liste von Stücken, das älteste zuerst. Wie viele wohin passen, steht in den Balancing-Daten.
- **Machen lässt sich, was einen Knopf hat** (`vorDemChef.knoepfe` in den Balancing-Daten). Das Maki kommt später mit einem Eintrag dazu.
- **Der sichtbare Versatz** steht mit Richtung am fertigen Handgriff. Regeln ändern ihn, die Ansicht zeigt ihn nur.
- **Was gerade am Finger hängt,** steht neben dem Spielstand in `Spiel.finger` und `Spiel.gezogen` und wird nicht gespeichert.
- **Spielstand, Eingaben, Ereignisse und die Typen `Spiel` und `Anzeige` liegen in `game/src/schema/`.** `ansicht` und `ui` benutzen `gameplay` nicht mehr, nur `main.ts` verbindet sie.

## Alternativen

- **Ein Feld mit sieben Zuständen statt drei Feldern:** Unmögliche Stände wären schon im Typ ausgeschlossen. Jeder Zugriff müsste aber zuerst den Zustand unterscheiden, auch wenn nur der Durchgang interessiert. Die Prüfung im Schema leistet dasselbe.
- **Ablaufzeit in der Ansicht:** Die Regeln wüssten nicht, wann Eingaben gesperrt sind. Bots und Tests ohne Bild liefen dann anders als das Spiel.
- **Fester Versatz je Note statt eines gespeicherten:** Die Richtung ginge verloren, das Design verlangt sie (2.3).
- **Laufende Geste im Spielstand:** Nach einer Unterbrechung müsste jemand sie wieder entfernen. So liegt Gezogenes von selbst wieder an seinem Ort.
- **Nur Sorten mit Platz auf der Ablage sind machbar:** Trägt nicht, denn der Platz für das Maki ist schon zu sehen, bevor es Maki gibt.
- **Ein Schalter „Maki an" im Code:** Müsste später wieder ausgebaut werden (E-046).
- **Vertrag weiter in `gameplay`:** Ansicht und Oberfläche müssten auf jede Änderung der Regeln warten, und wer den Vertrag ändert, wäre nicht der architekt.

## Folgen

- Regeln, Ansicht und Oberfläche lassen sich getrennt bauen. Ansicht und Oberfläche werden mit von Hand geschriebenen Ständen getestet.
- Mehr Plätze auf der Ablage sind nur Daten. Kauft der Spieler sie später, braucht der Spielstand zusätzlich ein Feld für die Ausbaustufe.
- Ein Gast als Ziel beim Hinüberschieben ist eine weitere Möglichkeit in `Gezogen.ziel`, kein Umbau.
- Die Felder zu Hockern und Zähler stammen noch aus der Zeit vor den Bestellungen in Stückzahlen. Sie bleiben unbenutzt stehen, bis B-103 sie ersetzt.
- Überholt wäre die Entscheidung, wenn mehrere Durchgänge gleichzeitig laufen sollen, etwa mit einem zweiten Koch oder wenn der Chef weitermacht, während ein Durchgang des Spielers liegen bleibt.
