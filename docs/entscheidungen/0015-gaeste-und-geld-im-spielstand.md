# 0015 Jeder Hocker ist ein Platz mit einem von fünf Zuständen, jeder Zufall kommt aus einer Zahl im Spielstand

- Datum: 2027-01-01
- Status: gültig. Ergänzt [0012](0012-durchgang-ablauf-und-ablage-im-spielstand.md), ersetzt dort die Felder `plaetze`, `tellerzaehler` und `zuletztServiert`. Servierbrett, `kassierplatz`, `sitztFest` und die Schüssel mit Deckel sind durch [0016](0016-fertig-ohne-teller-gaesteteller-und-muell.md) abgelöst.
- Entschieden von: architekt

## Kontext

Gäste bestellen, essen, zahlen und gehen (E-058, E-060). Das muss eine Unterbrechung überstehen, denn gespeichert wird gleich danach (B-027, B-028). Regeln, Ansicht, Modelle, Oberfläche und Eingabe entstehen gleichzeitig, und mehr Sorten folgen direkt.

## Entscheidung

- **Ein Platz ist `leer`, `kommt`, `sitzt`, `zahlt` oder `geht`,** mit genau den Feldern, die dann gelten. Alle Uhren der Gäste sind Spielzeit.
- **Ein sitzender Gast behält alle Stücke, die er bekommen hat,** auch die gegessenen. Was fehlt, was falsch war, was auf dem Brett liegt und der Preis folgen aus dieser einen Liste.
- **Preis und Trinkgeld** werden beim Wechsel zu `zahlt` ausgerechnet und stehen dann fest. Geld ist eine ganze Zahl.
- **Aller Zufall** kommt aus `zufall`. Jede Ziehung ersetzt die Zahl, das Ergebnis steht sofort im Stand.
- **Abkassiert wird mit den vorhandenen Eingaben.** `leseFinger` lässt einen Finger über der Arbeitsfläche nur zählen, wenn er auf einem Gast aufsetzt, der zahlen möchte. Regeln und Eingabe fragen dieselbe Funktion (`kassierplatz`).
- **Kommen und Gehen teilen sich so:** Die Regeln kennen Zustand und Dauer, die Ansicht rechnet daraus mit `kommen` und `gehen` den Weg. Der Auftritt auf Bildzeit bleibt nur für den Bild-Befehl.
- **Eine Bestellung nennt Rezepte,** keine Arten. Grundpreis und Bild stehen im Rezept.

## Alternativen

- **Je Gast Zähler statt der Liste der Stücke** (fehlende je Sorte, falsche, Zwischensumme): kleiner, aber jede Zahl könnte der anderen widersprechen, und der Preis ließe sich nach einer Regeländerung nicht mehr nachrechnen.
- **Eigene Eingabe `abkassieren`:** `engine` müsste dann selbst entscheiden, was ein Tipp ist, und Bots und Tests hätten einen zweiten Weg.
- **Feste Zonen über den Gästen, die immer zählen:** Ein Daumen, der dort ruht, sperrte das ganze Spiel.
- **Ein zweiter Finger darf während eines Zugs abkassieren:** Das Design lässt nur einen Finger zählen. Der Gast wartet, es kostet nichts.
- **Uhrzeiten statt laufender Uhren** („kommt um 42,5"): Dann brauchte der Stand eine Spieluhr, und jede Anzeige müsste erst rechnen.
- **Die zuletzt freie Zeit des Eingangs aus den Plätzen ableiten:** Nach dem Hinausgehen weiß das kein Platz mehr. Darum gibt es `eingangFreiIn`.
- **Die Art (`maki`) schon jetzt als Wunsch zulassen:** wird erst mit der zweiten Sorte gebraucht.

## Folgen

- **Gurke, Avocado und andere Sorten** sind Rezepte und Einträge in `bestellungen`, ohne neues Feld im Spielstand.
- **Der Wunsch nur nach „Maki"** ist eine zweite erlaubte Form der Zeile in `Bestellung`, `{ sushi, stuecke }`. Alte Stände bleiben gültig. Anzupassen sind dann `offeneWuensche`, `fehltNoch` und das Bild in der Sprechblase, sonst fragt niemand die Zeilen selbst ab. Der Bonus für Abwechslung ist ein weiteres Feld in `geld.trinkgeld`.
- **Die Schüssel mit Deckel im Lager** ist ein weiteres Feld neben `zutatenreihe`. Gäste und Geld berührt sie nicht.
- **Speichern:** `Spielstand` als Ganzes genügt, auch mitten im Hoppeln oder im Flug eines Stücks.
- Wer den Zufall anders zieht, ändert alle festgehaltenen Spielverläufe in Tests. Das ist gewollt und fällt dort auf.
- Überholt wäre die Entscheidung, wenn ein Gast mehrmals bestellt, bevor er zahlt, oder mehrere Gäste zusammen zahlen.
