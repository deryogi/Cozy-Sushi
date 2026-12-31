# Game-Design-Dokument

> **Vision bestätigt am 2026-12-31 (E-003), zuletzt geändert mit E-018, E-019, E-021, E-022 und E-032. Ausgearbeitet für die erste spielbare Version.**
> Gepflegt vom game-designer. Beschreibt das Spiel so genau, dass Entwickler ohne Rückfrage bauen können.
> Konkrete Zahlen statt Adjektive. Ideen stehen am Ende.
>
> **[V1]** = Teil der ersten spielbaren Version. **[Später]** = steht als Richtung fest, ist noch nicht ausgearbeitet und wird jetzt nicht gebaut.
> **(V)** = Vorschlag des Teams, vom Stakeholder noch nicht bestätigt.
> Alle Zahlen sind Startwerte des Teams und werden am Prototyp überprüft. Ausnahme: die Obergrenze der Automatik in Abschnitt 3 ist fest.

## 1. Kernschleife

Was tut der Spieler alle paar Sekunden, alle paar Minuten, über eine ganze Sitzung?

Alle Zeiten beschreiben, wie lange etwas bei ruhigem Spiel dauert.
Es sind keine Zeitlimits: Im Spiel läuft nie eine Uhr gegen den Spieler.

**Ein Spiel, zwei Seiten (E-015, E-018):** Sushi machen in der Nahansicht und das Restaurant planen in der Sicht schräg von oben.
Beide sind vollwertig und brauchen einander: Geld und Erfahrung kommen aus der Arbeit als Chef, wachsen kann das Restaurant nur durch Planen.
Den Schwerpunkt setzt der Spieler selbst, aber früher oder später braucht er beide Seiten. Er wechselt nahtlos, wann er möchte.

**Der Start (E-018):** eine Theke mit zwei Hockern. Alles Weitere entsteht durch Planen und Ausbau.

**Reihenfolge beim Bauen (E-010, E-011):** Zuerst kommt das Sushi-Machen, dort steckt der meiste Aufwand. Das Planen wächst danach dazu.
Einkaufszettel, Einkauf und Einräumen lockern auf. Sie bleiben kürzer und einfacher als das Sushi-Machen.

### Alle paar Sekunden: der Handgriff (2 bis 5 Sekunden) [V1]

Nahansicht an der Theke. Ein Handgriff ist eine kurze Aufgabe aus Wisch- oder Tippgesten, auf die sofort eine sichtbare Reaktion folgt.
Fünf oder sechs Handgriffe ergeben einen Teller.

| Sorte | Handgriffe | Dauer pro Teller |
|---|---|---|
| Lachs-Nigiri | Fisch schneiden, Reis formen, Fisch auflegen, andrücken, anrichten | 15 bis 25 Sekunden |
| Gurken-Maki | Noriblatt legen, Reis verteilen, Gurke legen, rollen, schneiden, anrichten | 20 bis 40 Sekunden |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Die Qualität des Tellers kommt aus beidem: dem Geschick des Spielers [V1] und seiner Ausrüstung [Später].
Jeder Teller gelingt. Die Qualität entscheidet später über die letzten 10 Prozent von Geld und Erfahrung (E-022, Abschnitt 3) [Später].

### Alle paar Minuten: die Runde

**In der ersten Version [V1]:** Bestellung aussuchen → Teller machen → servieren → Gast freut sich → nächste Bestellung.
Das wiederholt sich ohne Ende und ohne Abschluss. Zehn Teller dauern rund fünf Minuten.

**Im vollen Spiel an der Theke [Später], 3 bis 5 Minuten:**

1. **Vorbereiten (E-006, geplant für Phase 2):** Zutaten aus dem Lager holen, Reis kochen, Zutaten klein schneiden, in ruhigen, einfachen Handgriffen.
2. **Sushi machen:** vier bis fünf Teller auf Bestellung. Der Spieler reicht sie über die Theke, die Gäste sitzen dort (E-009).
3. **Kurz ins Restaurant, Sicht schräg von oben (Phase 2):** Gästen zusehen, den Geldstand sehen, eine erste Verbesserung kaufen, am besten den dritten Hocker. Das freie Aufstellen und Einrichten kommt in Phase 3.
4. **Auflockerung (E-007, E-011, Phase 2), wenn der Spieler Nachschub möchte:**
   - **Einkaufszettel schreiben:** Der Spieler sieht seinen Vorrat und den freien Platz und schreibt auf, was er haben möchte.
   - **Einkaufen:** In Phase 2 wird einfach gekauft, was auf dem Zettel steht. In Phase 4 kommt der Einkauf im Großhandel als Minispiel dazu.
   - **Einräumen:** Der Spieler räumt selbst ein, Gekühltes ins Kühlhaus, alles andere in die Vorräte. Siehe Abschnitt 3.

**Laufband (E-009, Phase 4):** Es kommt erst mit größeren Räumen und bringt mehr Gäste unter. Die Theke bleibt daneben bestehen.

**Im vollen Spiel beim Planen [Später], 3 bis 5 Minuten:**

1. **Hinsehen:** Der Chef macht langsam Teller, Helfer erledigen ihre Arbeiten, Gäste essen.
2. **Entscheiden:** Was hole ich als Nächstes? Einen Hocker, ein Möbelstück, eine Ausrüstung, einen Platz im Kühlhaus oder den nächsten Helfer.
3. **Umsetzen:** kaufen, aufstellen, umräumen, die Speisekarte ändern (V).
4. **Wirkung an der Theke erleben:** Ein neuer Gast setzt sich, ein neues Messer liegt bereit, eine Arbeit läuft von allein.

Reicht das Geld noch nicht, geht der Spieler zurück an die Theke. Dort verdient er es viel schneller. Der Chef allein schafft am Anfang in derselben Zeit nur rund ein Zehntel.

**Nahtloser Wechsel (E-012, E-015) [Später, ab der Sicht schräg von oben, Phase 2]:**

- Ein Tipp genügt, in beide Richtungen, jederzeit, auch mitten in einem Teller. Es gibt keine Nachfrage und keinen Ladebildschirm.
- Die Kamera fährt in 0,8 Sekunden von einer Sicht in die andere. Es ist sichtbar derselbe Raum mit denselben Gästen und demselben Teller.
- Eine laufende Geste gilt als abgesetzt. Alles Erreichte bleibt.
- Kein Gast wird ungeduldig, in keiner Sicht.

**Was weiterläuft, wenn der Spieler nicht selbst Hand anlegt [Später]:**

| Lage | Chef | Andere Helfer |
|---|---|---|
| Spieler steht an der Theke | ruht, denn der Spieler ist selbst der Chef | arbeiten weiter (V) |
| Spieler plant, Spiel ist offen | arbeitet langsam, auch an neuen Tellern | arbeiten weiter |
| Spiel ist geschlossen | steht still. Langfristig vielleicht mit 5 bis 10 Prozent | wie der Chef |

Die Regeln dazu stehen in Abschnitt 3, „Automatik".

### Über eine Sitzung: der Besuch im Restaurant

**In der ersten Version [V1]:** rund fünf Minuten, so lange der Spieler mag. Es gibt kein Sitzungsziel.

**Im vollen Spiel [Später], 10 bis 15 Minuten:** etwa drei Runden, an der Theke und beim Planen. Wie viel wovon, entscheidet der Spieler. Danach hat der Spieler mindestens zwei dieser drei Dinge erlebt:
einen Stufenaufstieg über die Erfahrungsleiste, ein neues Möbelstück oder eine neue Ausrüstung, einen Fortschritt beim größeren Sparziel, etwa dem nächsten Hocker oder Helfer.

Aufhören geht jederzeit, auch mitten in einem Teller. Nichts geht verloren [V1].

### Wie die Ebenen ineinandergreifen [Später]

Saubere Handgriffe → schönere Teller → etwas mehr Geld und Erfahrung → bessere Ausrüstung, neue Rezepte, schöneres Restaurant
→ neue und schönere Handgriffe.

**So treiben die beiden Seiten einander an (E-018):**

| An der Theke entsteht | Beim Planen wird daraus | Das bringt an die Theke zurück |
|---|---|---|
| Geld aus Tellern | weitere Hocker, später Tische | mehr Gäste, mehr Bestellungen zur Auswahl, mehr Einnahmen |
| Geld aus Tellern | bessere Ausrüstung | schönere Teller, etwas mehr Geld und Erfahrung je Teller |
| Geld aus Tellern | Personal, Ausbau des Lagers | weniger Nebenarbeit, mehr Zeit für Sushi |
| Erfahrung aus Tellern | neue Rezepte und neue Dinge zum Kaufen | neue Handgriffe, Abwechslung |

Ohne eigene Arbeit an der Theke kommen Geld und Erfahrung nur sehr langsam, ohne Planen bleibt es bei zwei Hockern. Das ist ein Anreiz und keine Strafe: Es drängt nie, und nichts geht verloren.

**Antrieb ohne Druck:** Der Spieler arbeitet auf etwas hin, nie gegen einen Verlust an. Vier feste Regeln:

1. Geld sinkt nur, wenn der Spieler selbst etwas kauft oder einen Helfer mit seinem Einkaufszettel losschickt. Es gibt keine Miete, keine Löhne, keine Strafen. Personal und Upgrades werden einmal gekauft (E-016, endgültig entschieden wird im Balancing).
2. Zutaten verderben nicht.
3. Einfache Zutaten gibt es auch ohne Geld, damit niemand feststeckt (Annahme des Teams).
4. Erfahrung, Stufen und Freigeschaltetes gehen nie verloren.

## 2. Mechaniken

Dieser Abschnitt beschreibt nur die erste spielbare Version [V1]. Zutaten sind darin unbegrenzt vorhanden.

### 2.1 Maße und Koordinaten

- **%B** ist ein Prozent der Bildschirmbreite. Alle Größen und Toleranzen stehen in %B, auch senkrechte.
- **%H** ist ein Prozent der Bildschirmhöhe.
- Die **Arbeitsfläche** ist 100 %B breit und 88 %B hoch. Ihre Unterkante liegt 8 %H über dem unteren Bildschirmrand.
- Positionen (x, y) zählen in %B ab der Mitte der Arbeitsfläche. x wächst nach rechts, y nach oben.
- Die Maße gelten auf dem Bildschirm, so wie der Spieler die Gegenstände sieht.
- Der Untergrund der Arbeitsfläche ist der Lack der Theke. Nur bei N1 und M5 liegt ein Schneidebrett darauf, siehe Abschnitt 5, „Untergrund".

### 2.2 Regeln für alle Handgriffe

**Zweck:** Jeder Handgriff soll sich wie echte Handarbeit anfühlen und nie bestrafen.

**Grundsatz (E-006):** Reihenfolge und Handgriffe folgen der echten Zubereitung. Jeder Handgriff ist eine einfache, verzeihende Geste.
Nichts ist hakelig oder kompliziert. Das Sushi-Machen ist meditativ und akkurat: Das Werkstück reagiert sofort und genau auf den Finger (E-010).
Das gilt für alle jetzigen und alle künftigen Handgriffe.

1. Die Handgriffe eines Tellers haben eine feste Reihenfolge. Es ist immer genau einer aktiv.
2. Es zählt ein Finger. Weitere Finger werden ignoriert.
3. Tempo zählt nie. Mittelwerte über einen Fingerweg werden über die zurückgelegte Strecke gebildet, nicht über die Zeit.
4. Ein Handgriff endet von selbst, sobald seine Bedingung „gilt als erledigt" erfüllt ist. Es gibt keinen Fertig-Knopf.
5. Danach folgt ein Übergang von 0,4 Sekunden zum nächsten Handgriff. Eingaben in dieser Zeit werden ignoriert. Liegt der Finger noch auf, muss er neu aufsetzen. Im Übergang gleiten alle Werkstücke an die Positionen, die beim nächsten Handgriff unter „Aufbau" stehen.
6. Gesten, die keine Bedingung erfüllen (zu kurz, daneben), lösen nichts aus. Sie werden nicht bewertet und nicht kommentiert.
7. Der Spieler darf jederzeit absetzen. Der erreichte Stand bleibt stehen, er macht dort weiter.
8. Ein bewerteter Handgriff wird nicht wiederholt.

**Bewertung.** Jeder Handgriff bekommt eine von drei Noten. Die Grenzwerte stehen beim jeweiligen Handgriff und gelten einschließlich („bis 4" heißt kleiner oder gleich 4). Gemessene Abweichungen werden vor dem Vergleich nicht gerundet.

| Note | Punkte | Sofort sichtbar | Symbol in der Handgriffleiste | Vibration |
|---|---|---|---|---|
| Sauber | 100 | Glanzstreifen läuft in 0,5 Sekunden über das Werkstück | gefüllte Blüte | 20 Millisekunden |
| Ordentlich | 75 | 5 kleine Funken am Werkstück | gefüllter Kreis | keine |
| Eigenwillig | 50 | Werkstück wackelt einmal, 0,3 Sekunden | offener Kreis | keine |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Jede Note hat einen eigenen freundlichen Klang. Es gibt keinen Fehlerton, kein Rot und kein Kreuz.
Kann das Handy nicht vibrieren, entfällt die Vibration ersatzlos.

**Hilfe.** Eine durchscheinende Hand macht die Geste in Dauerschleife vor.
Beim ersten Teller jeder Sorte erscheint sie sofort zu Beginn jedes Handgriffs, danach nur, wenn 4 Sekunden lang kein Finger aufliegt.
Sie verschwindet, sobald ein Finger aufsetzt. Hilfe zu sehen hat keinen Einfluss auf die Note.

### 2.3 Drei wiederkehrende Gesten

**Ablegen** (Fisch auflegen, Noriblatt legen, anrichten)

- Der Spieler setzt den Finger höchstens 14 %B neben der Mitte des Gegenstands auf und zieht ihn.
- Der Gegenstand schwebt beim Ziehen mit seiner Mitte 10 %B über dem Finger, damit der Daumen ihn nicht verdeckt. Er gleitet beim Aufnehmen in 0,1 Sekunden dorthin.
- Am Ziel liegt ein heller Umriss.
- Gemessen wird beim Loslassen: Abstand der Mitte des Gegenstands zur Zielmitte.
- Bis 20 %B Abstand gilt der Handgriff als erledigt. Darüber bleibt der Gegenstand liegen, wo er losgelassen wurde, und kann neu aufgenommen werden. Außerhalb der Arbeitsfläche losgelassen, gleitet er an den nächsten Rand der Arbeitsfläche.
- Bei „Sauber" rückt der Gegenstand in 0,1 Sekunden genau in die Zielmitte. Sonst bleibt er sichtbar versetzt liegen.

**Linie folgen** (Fisch schneiden, Gurke legen, Maki schneiden)

- Eine gestrichelte Linie zeigt den Weg. Beide Richtungen sind erlaubt.
- Der Spieler setzt höchstens 15 %B neben der Linie auf. Das Ergebnis (Schnitt oder Gurke) entsteht direkt unter dem Finger.
- Gemessen wird der mittlere Abstand zwischen Fingerweg und Linie, quer zur Linie, auf der jeweiligen Messstrecke. Abstände über 15 %B zählen als 15 %B.
- Läuft der Finger zurück, zählt für jede Stelle nur der erste Durchgang.
- Setzt der Spieler ab, bleibt das Ergebnis stehen. Er setzt höchstens 15 %B neben dem erreichten Ende wieder an. Die Lücke wird mit dem Abstand des neuen Ansatzpunkts gewertet.
- Erledigt, sobald die ganze Messstrecke überstrichen ist.

**Tippen** (andrücken)

- Ein Tipp gehört zur nächstgelegenen Markierung, ob offen oder schon gedrückt, wenn er höchstens 12 %B von ihr entfernt ist. Er wirkt beim Aufsetzen des Fingers. Bei gleichem Abstand gehört er zur offenen Markierung, sind beide offen, zur linken.
- Ist die Markierung offen, zählt der Tipp. Gemessen wird der Abstand zwischen Tipp und Markierung.
- Ist sie schon gedrückt, federt das Werkstück nur. Der Tipp zählt nicht und ändert keine Note.
- Weiter als 12 %B von jeder Markierung entfernt passiert nichts.

Grenzwerte dieser Gesten:

| Geste | Sauber | Ordentlich | Eigenwillig |
|---|---|---|---|
| Ablegen | bis 4 %B | bis 9 %B | bis 20 %B |
| Linie folgen, Schnitte | bis 4 %B | bis 9 %B | darüber |
| Linie folgen, Gurke | bis 5 %B | bis 10 %B | darüber |
| Tippen (Mittel aller Tipps) | bis 5 %B | bis 9 %B | bis 12 %B |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

### 2.4 Lachs-Nigiri

Ein Teller trägt ein Nigiri, groß dargestellt.

**N1 Fisch schneiden** (Linie folgen)
- Aufbau: Schneidebrett, 72 breit, 48 hoch, Mitte (0, 0). Darauf der Lachsblock, 60 breit, 30 hoch, Mitte (0, 0). Senkrechte Linie bei x = 12, von y = 20 bis y = −20.
- Geste: einmal senkrecht über den Block wischen. Messstrecke: y = 15 bis y = −15.
- Sofort: Das Messer folgt dem Finger, der Schnitt öffnet sich dahinter.
- Erledigt: Die rechte Scheibe kippt zur Seite. Ihre Kante ist je nach Note gerade, leicht schräg oder deutlich schräg.
- Übergang zu N2: Das Brett gleitet mit Block und Scheibe nach links aus dem Bild. Die Scheibe kommt im Übergang zu N3 von links zurück.

**N2 Reis formen** (kreisen)
- Aufbau: lockeres Reishäufchen, Mitte (0, 0). Darum eine Ellipse als Führung, 44 breit, 34 hoch.
- Geste: mit dem Finger zwei Runden um die Mitte des Reises kreisen. Der Finger darf überall in der Arbeitsfläche aufsetzen, der Kreis darf klein oder groß sein. Richtung frei, Richtungswechsel und Absetzen erlaubt.
- Zählweise: Gezählt wird der Winkel, um den sich der Finger um die Mitte (0, 0) bewegt. Beide Richtungen zählen als Fortschritt, nichts wird abgezogen. Nötig sind insgesamt 720 Grad, also zwei Runden. Auch Kreise neben der Mitte bringen Fortschritt, nur weniger. Ein Kreis muss nicht geschlossen sein.
- Nicht gezählt und nicht gemessen wird, solange der Finger näher als 3 %B an der Mitte oder außerhalb der Arbeitsfläche ist, denn dort ist der Winkel nicht sinnvoll. Kommt der Finger zurück, zählt es ab dieser Stelle weiter.
- Messung: Abstand zwischen Finger und Ellipse auf der Geraden durch die Mitte, gemittelt über den ganzen gezählten Fingerweg. Abstände über 15 %B zählen als 15 %B. Der Abstand bestimmt nur die Note, nie den Fortschritt.
- Noten: Sauber bis 5 %B, Ordentlich bis 10 %B, sonst Eigenwillig.
- Sofort: Der Reis dreht sich mit dem Finger und wird im selben Maß kompakter, von locker bei 0 Grad bis fertig bei 720 Grad.
- Erledigt bei 720 Grad: fertiger Reisballen, 32 breit, 16 hoch. Je nach Note glatt, leicht uneben oder knubbelig.

**N3 Fisch auflegen** (Ablegen)
- Aufbau: Reisballen bei (0, 10), Fischscheibe (34 breit, 16 hoch) bei (0, −30). Ziel: (0, 10).
- Sofort: Die Scheibe schwebt mit, ihr Schatten fällt auf den Reis.
- Erledigt: Die Scheibe sinkt ab und schmiegt sich an den Reis.

**N4 Andrücken** (Tippen)
- Aufbau: Nigiri bei (0, 0). Zwei Markierungen bei (−10, 0) und (10, 0), wie zwei Finger, die den Fisch andrücken.
- Geste: jede Markierung einmal antippen, Reihenfolge frei. Welcher Tipp zählt, steht in 2.3.
- Sofort: Der Fisch gibt unter jedem Tipp nach und federt in 0,2 Sekunden zurück. Zählt der Tipp, verschwindet die Markierung. Tipps auf schon Gedrücktes federn nur.
- Erledigt nach dem zweiten gezählten Tipp. Note aus dem Mittel der zwei Abstände.

**N5 Anrichten** (Ablegen)
- Aufbau: Teller, Durchmesser 44, bei (0, 16). Nigiri bei (0, −26). Ziel: (0, 16).
- Erledigt: Das Nigiri setzt mit leisem Klacken auf, der Teller schwingt einmal nach.

### 2.5 Gurken-Maki

Ein Teller trägt vier Maki aus einer Rolle. Die Gurke liegt fertig in Streifen bereit.

**M1 Noriblatt legen** (Ablegen)
- Aufbau: Bambusmatte, 72 breit, 60 hoch, bei (0, 6). Noristapel, 24 breit, 18 hoch, bei (0, −35). Ziel: (0, 6).
- Sofort: Das oberste Blatt löst sich und wächst beim Ziehen in 0,2 Sekunden auf 60 breit, 48 hoch.
- Erledigt: Das Blatt legt sich flach auf die Matte.

**M2 Reis verteilen** (ausstreichen)
- Aufbau: Noriblatt bei (0, 6). Reisfeld darauf 60 breit, von y = −18 bis y = 20. Der Streifen darüber bis y = 30 bleibt frei. Ein Reisklumpen liegt in der Mitte des Reisfelds.
- Geste: mit dem Finger frei über das Feld streichen, Absetzen erlaubt.
- Zählweise: Das Reisfeld hat 60 Kästchen, 10 nebeneinander und 6 übereinander. Ein Kästchen ist bedeckt, sobald der Finger seiner Mitte auf 8 %B nahe kommt.
- Sofort: Reis breitet sich unter dem Finger aus.
- Erledigt bei 57 bedeckten Kästchen. Die restlichen drei füllen sich von selbst.
- Messung: Anteil des Fingerwegs, der mehr als 3 %B außerhalb des Reisfelds liegt.
- Noten: Sauber bis 10 Prozent, Ordentlich bis 25 Prozent, sonst Eigenwillig. Je nach Note ist der Reisrand glatt, leicht wellig oder ausgefranst.

**M3 Gurke legen** (Linie folgen)
- Aufbau: waagerechte Linie bei y = −6, von x = −28 bis x = 28. Messstrecke: die ganze Linie.
- Geste: einmal an der Linie entlangwischen.
- Sofort: Vier Gurkenstreifen von je 14 %B Länge legen sich nacheinander unter den Finger.
- Erledigt: Die Streifen drücken sich leicht in den Reis.

**M4 Rollen** (nach oben schieben)
- Aufbau: Matte mit belegtem Noriblatt, Unterkante bei y = −18.
- Geste: nach oben wischen, in einem Zug oder mehreren. Der Finger darf überall in der Arbeitsfläche aufsetzen.
- Zählweise: Es zählt nur neuer Weg nach oben, insgesamt 48 %B. Weg nach unten dreht die Rolle nicht zurück.
- Messung: einmal über den ganzen Rollweg. Die seitliche Bewegung während des gezählten Wegs wird addiert, links negativ, rechts positiv, über alle Züge hinweg. Schräge = Winkel, dessen Tangens der Betrag dieser Summe geteilt durch 48 ist. Ein Bogen, der wieder zur Mitte zurückführt, gleicht sich also aus.
- Noten: Sauber bis 15 Grad (rund 13 %B seitlich), Ordentlich bis 25 Grad (rund 22 %B seitlich), sonst Eigenwillig.
- Sofort: Die Matte rollt sich im selben Maß mit dem Finger auf. Nach je 16 %B Rollweg, also dreimal, knistert das Noriblatt. Das ist nur Klang und wird nicht bewertet.
- Erledigt bei 48 %B: Die Rolle schließt sich mit einem Ruck, die Matte klappt weg. Je nach Note ist die Rolle gerade, leicht konisch oder deutlich konisch.

**M5 Schneiden** (Linie folgen)
- Aufbau: Im Übergang gleitet das Schneidebrett von links unter die Rolle, und die Sicht rückt auf das 1,2-Fache heran. So erscheint die Rolle, die so breit ist wie das Noriblatt (60), 72 breit und 14 hoch, bei (0, 0). Das Brett erscheint rund 86 breit und 58 hoch, Mitte (0, 0). Drei senkrechte Linien bei x = −18, 0 und 18, je von y = 17 bis y = −17.
- Geste: dreimal senkrecht über die Rolle wischen, Reihenfolge frei. Beim Aufsetzen wird die nächstgelegene offene Linie gewählt. Messstrecke je Schnitt: y = 7 bis y = −7. Ein begonnener Schnitt wird zuerst beendet.
- Sofort: Das Messer folgt dem Finger, die Stücke rücken nach jedem Schnitt 1 %B auseinander.
- Erledigt nach dem dritten Schnitt. Note aus dem Mittel der drei Schnittwerte.
- Übergang zu M6: Die Stücke gleiten vom Brett auf den Lack, das Brett gleitet leer nach links aus dem Bild, die Sicht rückt zurück.
- *Datendateien ziehen nach.*

**M6 Anrichten** (Ablegen)
- Aufbau: Die vier Stücke kippen im Übergang auf die Schnittfläche und bilden eine Gruppe, zwei mal zwei, 28 breit, 28 hoch, bei (0, −26). Teller, Durchmesser 44, bei (0, 16). Ziel: (0, 16).
- Der Spieler zieht die ganze Gruppe auf einmal.
- Erledigt wie N5.

### 2.6 Qualität des Tellers

**Zweck:** Geschick wird sichtbar belohnt, Ungeschick kostet nichts.

- **Geschick** = Summe der Punkte aller Handgriffe geteilt durch ihre Anzahl. Alle Handgriffe zählen gleich viel.
- **Ausrüstung** = Bonuspunkte. In der ersten Version immer 0. Hier fließt später die Ausrüstung ein.
- **Qualität = Geschick + Ausrüstung**, kaufmännisch auf eine ganze Zahl gerundet.

In der ersten Version liegt die Qualität damit immer zwischen 50 und 100.
Die Ausrüstung kommt später obendrauf, ohne Deckel bei 100. So lohnt sie sich auch für geschickte Spieler, und beides zählt.

| Qualität | Stufe | Anzeige |
|---|---|---|
| 50 bis 69 | Hausgemacht | 1 Blüte |
| 70 bis 89 | Schöner Teller | 2 Blüten |
| ab 90 | Prachtstück | 3 Blüten, der Teller leuchtet 1 Sekunde |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Rechenbeispiele:

| Teller | Noten | Rechnung | Ergebnis |
|---|---|---|---|
| Nigiri | 3 Sauber, 2 Ordentlich | 450 / 5 | 90, Prachtstück |
| Nigiri | 2 Sauber, 2 Ordentlich, 1 Eigenwillig | 400 / 5 | 80, Schöner Teller |
| Maki | 3 Sauber, 3 Ordentlich | 525 / 6 = 87,5 | 88, Schöner Teller |
| Maki | 6 Eigenwillig | 300 / 6 | 50, Hausgemacht |

**Anzeige:** Nach dem letzten Handgriff erscheinen die Blüten nacheinander über dem Teller, alle 0,3 Sekunden eine, darunter der Name der Stufe.
Die Zahl wird nicht gezeigt. Nicht erreichte Blüten werden nicht als Lücken gezeigt.

### 2.7 Gäste und Bestellungen

**Zweck:** Jeder Teller hat jemanden, der sich darauf freut. Der Spieler bestimmt, wann er den nächsten Teller beginnt.
Mit zwei Hockern liegt meist eine Bestellung bereit. Wer kurz verweilt, hat zwei zur Auswahl. Mehr Auswahl kommt später mit weiteren Hockern.

**Bestellung**
- An der Theke stehen 2 Hocker: links und rechts (E-018). Ein Hocker ist ein Platz. Ein Gast bestellt genau einen Teller einer Sorte.
- Sobald ein Gast sitzt, erscheint über ihm eine Sprechblase mit dem Bild der Sorte und gleichzeitig seine Bestellkarte. Erst ab diesem Moment gilt seine Bestellung.
- Gäste warten unbegrenzt. Sie zeigen nie Ungeduld, haben keine Warteanzeige und gehen nie ohne Teller.

**Direkt am Tresen [V1, E-032]**
- Die Gäste sitzen unmittelbar hinter der Theke, dem Spieler gegenüber, und schauen ihn an. Zwischen Gast und Theke ist kein freier Boden zu sehen.
- Der Hocker bleibt der Platz des Gasts und steht immer da, auch wenn er leer ist. In der Nahansicht darf die Theke ihn ganz verdecken. Zu sehen ist er in der Sicht schräg von oben [Später].
- Einen freien Platz erkennt der Spieler daran, dass dort kein Gast sitzt. Mehr Hinweis braucht es nicht, denn er muss mit einem freien Platz nichts tun.

**Ablauf**
1. Beim allerersten Start sitzt ein Gast links und bestellt Lachs-Nigiri. Er kommt nicht erst herein, damit der Spieler sofort loslegen kann. Der rechte Hocker ist frei.
2. 1 Sekunde nachdem sein Teller serviert ist, tritt der Gast für den rechten Hocker durch den Eingang. Er bestellt Gurken-Maki, sobald er sitzt.
3. Für beide Hocker gilt: Wird ein Platz frei, tritt nach 1 Sekunde der nächste Gast für diesen Platz durch den Eingang.
4. Sorte eines neuen Gasts: Sie steht in dem Moment fest, in dem er sitzt. Gibt es am anderen Hocker eine offene Bestellung, bestellt er die andere Sorte. Gibt es keine, bestellt er die andere Sorte als der zuletzt servierte Teller. Eine Bestellung gilt als offen, bis ihr Teller serviert ist, auch während er gemacht wird. So wechseln sich Nigiri und Maki ab. Einen Zufall gibt es erst mit mehr Hockern.

**Hereinkommen und Hinsetzen [V1, E-032]**

| Schritt | Was der Spieler sieht | Dauer |
|---|---|---|
| Hereinkommen | Der Gast erscheint im Eingang und geht zu seinem Hocker | 2 Sekunden |
| Hinsetzen | Er hüpft auf den Hocker und wendet sich dem Spieler zu | 0,5 Sekunden |
| Bestellen | Sprechblase und Bestellkarte erscheinen | sofort |

- Es gibt einen Eingang für alle Gäste. Kein Gast erscheint aus dem Nichts auf seinem Hocker, außer dem ersten beim allerersten Start.
- Der Platz ist vergeben, sobald der Gast im Eingang steht. Jeder geht genau zu seinem Hocker.
- Der Weg dauert zu jedem Hocker gleich lang, auch wenn einer weiter vom Eingang entfernt ist.
- Er führt hinter den Hockern entlang, nie zwischen Theke und einem sitzenden Gast hindurch.
- Solange ein Gast unterwegs ist, hat er weder Sprechblase noch Karte. Ihn anzutippen bewirkt nichts.
- Das Kommen und Gehen läuft nebenher. Es unterbricht keinen Handgriff, sperrt keine Eingabe und ruft nicht nach Aufmerksamkeit.
- Zwei Gäste sind nur dann zugleich unterwegs, wenn zwischen zwei servierten Tellern weniger als 6 Sekunden liegen. Das ist von Hand kaum zu schaffen. Kommt es doch vor, geht jeder seinen Weg, keiner wartet auf den anderen.

**Gangart [V1, E-032]:** Gäste hoppeln. Ein Schritt dauert 0,5 Sekunden, der Weg zum Hocker hat also 4 Schritte. Der Schrittrhythmus ist immer gleich: gemütlich und freundlich, nie eilig, niemand rennt.
Wie das aussieht (lang und kurz ziehen im Schrittrhythmus), steht in der Stilvorgabe.

**Welches Tier sich setzt (E-005)**

| Hocker | Tier | Modell | Kommt zum ersten Mal | Erste Bestellung |
|---|---|---|---|---|
| 1, links | Katze | `gast-katze` | sitzt beim allerersten Start schon da | Lachs-Nigiri |
| 2, rechts | Frosch | `gast-frosch` | tritt 1 Sekunde nach dem allerersten Servieren ein, sitzt nach 3,5 Sekunden | Gurken-Maki |

- Jeder Hocker behält sein Tier: Links setzt sich immer eine Katze, rechts immer ein Frosch. So sitzen nie zwei gleiche Tiere nebeneinander.
- Die Zuordnung folgt der Reihenfolge der Liste: Hocker 1 bekommt die erste Tierart, Hocker 2 die zweite. Gibt es mehr Hocker als Arten, beginnt die Liste von vorn.
- Das Tier bestimmt nicht, was bestellt wird. Dafür gilt allein Schritt 4 unter „Ablauf". In aller Regel bestellt die Katze dadurch Nigiri und der Frosch Maki.
- Nach einer Unterbrechung sitzt dasselbe Tier am selben Platz. War es gerade unterwegs, geht es an derselben Stelle weiter (2.8).

**Teller beginnen**
- Zwischen zwei Tellern zeigt die Arbeitsfläche die offenen Bestellkarten. Tippt der Spieler eine an, beginnt der erste Handgriff nach 0,4 Sekunden.
- Tippen auf den sitzenden Gast oder seine Sprechblase wirkt genauso.
- Der Teller gehört fest zu dieser Bestellung. Falsches Servieren ist nicht möglich.
- Ein begonnener Teller wird zu Ende gemacht. Während der Arbeit sind die Karten ausgeblendet, die Sprechblase des gewählten Gasts leuchtet.

**Servieren**
- Der fertige Teller wartet, bis der Spieler irgendwo in der Arbeitsfläche mindestens 12 %B nach oben wischt. Das geht ab dem Erscheinen der letzten Blüte. Diese Geste wird nicht bewertet. Die Hilfe-Hand gilt auch hier.
- Der Teller gleitet in 0,6 Sekunden zum Gast. Der Weg ist kurz, denn der Gast sitzt direkt am Tresen [V1, E-032]. Die Zeit bleibt trotzdem bei 0,6 Sekunden, so gleitet der Teller ruhiger.
- Mit der Ankunft gilt der Teller als serviert, alle Zeiten unter „Ablauf" zählen ab hier. Danach erscheinen sofort die verbleibenden Bestellkarten.
- **Der servierte Teller [V1, E-032]** steht direkt vor seinem Gast, bei dessen x-Position. Sein hinterer Rand schließt mit der Hinterkante der Theke ab, und er steht auf Höhe der Holzleiste.
- Beim Gleiten schrumpft er samt Sushi gleichmäßig von 44 auf 18 %B Durchmesser (V). Er bleibt so klein, bis er verschwindet. Zwei servierte Teller haben damit gut 20 %B Luft zwischen sich.
- Kein Teil von ihm liegt unter y = 36. Bis dorthin reicht die Bambusmatte des nächsten Tellers. Er liegt also nie auf einem Werkstück und nie auf dem Anrichte-Teller bei (0, 16).
- Der Gast reagiert 1,5 Sekunden lang, immer erfreut: bei 1 Blüte lächelt er, bei 2 Blüten nickt er und strahlt, bei 3 Blüten hüpft er und 5 Herzen steigen auf.
- Dann isst er 6 Sekunden. Der leere Teller verschwindet, sobald der Gast aufsteht.
- **Gehen, 2,5 Sekunden [V1] (V):** Der Gast winkt 0,5 Sekunden, dann hoppelt er in 2 Sekunden auf demselben Weg durch den Eingang hinaus. Er geht satt und zufrieden. Ist er draußen, ist der Platz frei.
- Der Tellerzähler steigt um 1. Geld und Erfahrung gibt es in dieser Version nicht.

| Wert | Zahl |
|---|---|
| Hocker | 2 |
| Zweiter Gast tritt ein, nach dem allerersten Teller | 1 Sekunde |
| Nächster Gast tritt ein, nach Freiwerden | 1 Sekunde |
| Hereinkommen, Hinsetzen | 2 / 0,5 Sekunden |
| Reaktion, Essen | 1,5 / 6 Sekunden |
| Gehen (V) | 2,5 Sekunden, davon 0,5 Winken |
| Ein Schritt beim Hoppeln | 0,5 Sekunden |
| Wischweg zum Servieren | 12 %B |
| Durchmesser des servierten Tellers (V) | 18 %B |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Zeitrechnung [V1, E-032]:** So lange dauert es vom Servieren bis zur nächsten Bestellung am selben Hocker:

| Abschnitt | Dauer | Seit dem Servieren |
|---|---|---|
| Reaktion | 1,5 Sekunden | 1,5 |
| Essen | 6 Sekunden | 7,5 |
| Gehen | 2,5 Sekunden | 10 |
| Platz ist frei | 1 Sekunde | 11 |
| Hereinkommen | 2 Sekunden | 13 |
| Hinsetzen, danach gilt die Bestellung | 0,5 Sekunden | 13,5 |

Ein Teller dauert mindestens rund 15 Sekunden, also liegt die nächste Karte in aller Regel schon bereit.
Werden Zeiten geändert, bleibt die Summe bei höchstens 14 Sekunden. Wirkt der Weg im Bild zu eilig, dürfen Hereinkommen und Hinausgehen auf je 2,5 Sekunden steigen, dafür sinkt die Pause am freien Platz auf 0,5 Sekunden.

**Sonderfall:** Ist gerade keine Karte da, bleibt die Arbeitsfläche leer, bis der nächste Gast sitzt. Nach dem allerersten Teller dauert das 3,5 Sekunden (1 + 2 + 0,5).
In dieser Zeit freut sich die Katze, und der Frosch kommt herein. Ist ein Spieler später einmal schneller als der nächste Gast, sieht er ihm ebenso beim Hereinkommen zu. Das ist eine kleine Pause und kein Nachteil.

### 2.8 Unterbrechen und Weiterspielen

- Der Spieler kann das Spiel jederzeit schließen, einen Anruf annehmen oder die App wechseln. Es gibt keinen Pausenknopf.
- Festgehalten werden nach jeder abgeschlossenen Teilgeste: aktiver Handgriff und sein Zwischenstand (Schnitte, Tipps, bedeckte Kästchen, gekreister Winkel, Rollweg, bisherige Messwerte), Noten des Tellers, Gäste, Bestellungen, Tellerzähler. Bei Gästen gehört dazu, wer gerade kommt oder geht und wie weit er ist.
- Eine Geste, während der die Unterbrechung kommt, gilt an dieser Stelle als abgesetzt. Ein gerade gezogener Gegenstand liegt wieder an seinem Ausgangsort.
- In der Abwesenheit steht alles still. Niemand kommt, niemand geht.
- **Gäste nach der Unterbrechung [V1, E-032]:** Wer saß, sitzt sofort wieder da und kommt nicht noch einmal herein. Wer gerade kam oder ging, setzt seinen Weg an derselben Stelle fort. Eine Pause am freien Platz läuft mit ihrer Restzeit weiter.
- Beim Weiterspielen erscheint die Hilfe-Hand sofort, damit der Spieler wieder hineinfindet.

## 3. Progression

**[Später], wird nach dem Prototyp ausgearbeitet.** Fest steht: Beim Sushi-Machen füllt sich eine Erfahrungsleiste, die Neues freischaltet.
Bessere Ausrüstung hebt die Qualität zusätzlich zum Geschick. Das Restaurant wird eingerichtet und zieht später in größere Räume um.
Als spätere Schritte sind außerdem bestätigt: Zutaten-Management als mehrere cozy Minispiele (Einkaufszettel und Einräumen in Phase 2, Großhandel in Phase 4),
der Chef, der langsam weitermacht, und Personal, das Arbeiten automatisiert, die der Spieler abgibt. In der ersten Version gibt es keine Progression.

**Ein Restaurant, lange Zeit (E-016).** Der Spieler führt sehr lange ein einziges Restaurant und macht es immer schöner. Ein Umzug bringt dasselbe Restaurant in größere Räume.
Mehrere Restaurants sind Endgame und werden erst ausgearbeitet, wenn das eine Restaurant rund ist.

**Mehr Plätze (E-018, E-009) [Später].** Das Restaurant beginnt als Theke mit zwei Hockern. Mehr Gäste finden nur Platz, wenn der Spieler plant und ausbaut:

1. **Weitere Hocker an der Theke:** der erste Kauf beim Planen. Empfehlung: der dritte Hocker in Phase 2, weitere in Phase 3.
2. **Tische:** mit dem Einrichten und den größeren Räumen, ab Phase 3.
3. **Laufband:** bringt darüber hinaus Gäste unter, Phase 4.

Damit ein neuer Hocker spürbar ist, lassen sich Gäste im vollen Spiel mehr Zeit beim Essen: 45 Sekunden (Startwert) statt 6 in der ersten Version.
Mit zwei Hockern hat der Spieler dann ungefähr zwei Drittel seiner Zeit eine Bestellung. Die ruhigen Momente dazwischen passen zum Vorbereiten, Einräumen und Planen.
Ab etwa vier Hockern liegt immer eine Bestellung bereit, und er sucht sich aus, was er machen möchte. Mehr Gäste bedeuten nie Eile, alle warten unbegrenzt.
Zielwert (Startwert): Nach rund 10 Minuten an der Theke reicht das Geld für den dritten Hocker. Weitere Zahlen und Preise folgen, wenn die Phase ansteht.

**Vorbereiten (E-006, E-014) [Später, geplant für Phase 2].** Reis kochen und Zutaten klein schneiden kommen als neue, ruhige Handgriffe dazu.

**Laufband (E-009) [Später, Phase 4].** Am Anfang wird nur über die Theke serviert. Das Laufband ist ein Ausbau für größere Räume.
Es bringt mehr Gäste unter, als an der Theke Platz haben. Auch diese Gäste warten geduldig. Ohne Laufband geht nichts verloren.

**Lager und Ausbau (E-007, E-008) [Später].** Vorgaben des Stakeholders:

- Es gibt zwei Lagerorte, Kühlhaus und Vorräte (Phase 2). Der Spieler räumt Einkäufe selbst ein (Phase 2).
- Am Anfang ist wenig Platz für Zutaten (Phase 2). Das Kühlhaus baut der Spieler später aus (Phase 3).

**Einräumen von Anfang an (Entscheidung des game-designer) [Später, Phase 2].** Das Einräumen kommt in einfacher Form zusammen mit dem ersten Einkauf.
Einkäufe landen nicht von selbst im Lager, solange der Spieler dafür keinen Helfer eingestellt hat. Grund: Einräumen soll auflockern (E-011). Ohne den Handgriff wäre der Einkauf nur eine Liste.

- Die Lieferung besteht aus einigen Kisten. Der Spieler zieht jede Kiste ins Kühlhaus oder in die Vorräte.
- Am falschen Ort gleitet die Kiste sanft zurück. Es gibt keine Note, keine Strafe und keine Uhr.
- Kisten, die stehen bleiben, warten unbegrenzt. Nichts verdirbt.
- Zahlen folgen, wenn die Phase ansteht. Mehr Schmuck und Abwechslung kann später dazukommen.

**Volles Lager (bestätigt, E-016) [Später, Phase 2].** Wenig Platz begrenzt nur, wie viel auf einmal auf Vorrat liegt. Er nimmt nie etwas weg:

1. Der Spieler kann nur so viel kaufen, wie noch in den passenden Lagerort passt. Den freien Platz sieht er schon beim Schreiben des Einkaufszettels. Was er kauft, passt also immer hinein.
2. Ist ein Lagerort voll, sagt das Spiel das freundlich. Es wird nichts weggeworfen, nichts berechnet, und keine Uhr läuft.
3. Platz entsteht von selbst, wenn der Spieler Sushi macht. Er muss nie etwas aussortieren.
4. Einfache Zutaten, die es auch ohne Geld gibt (Abschnitt 1, Regel 3), brauchen keinen Lagerplatz. So kann ein volles Lager niemanden festsetzen.

Der Ausbau ist damit ein Gewinn und keine Rettung: mehr Vorrat, mehr Auswahl, seltener einkaufen. Ohne Ausbau geht alles weiter, nur in kleineren Mengen.
Zahlen (Plätze, Preise, Ausbaustufen) folgen, wenn die Phase ansteht.

### Automatik: feste Regeln (E-015) [Später]

**Zweck:** Der Laden lebt weiter, während der Spieler plant. Selbst machen bleibt immer deutlich besser.
Die Regeln gelten für den Chef, für jeden Helfer und für alles Automatische, das noch dazukommt.

1. **Obergrenze:** Automatisch geht es höchstens halb so schnell und höchstens halb so gut wie von Hand. Das gilt auch für den Drei-Sterne-Chef spät im Spiel. Keine Ausrüstung und kein Ausbau hebt diese Grenze auf.
2. **Automatik kostet nur Zeit (E-021):** Für Geld und Erfahrung gilt bei jedem Teller dieselbe Regel, egal wer ihn gemacht hat. Einen Abzug für Automatik gibt es nicht. Ein Restaurant hat genau einen Chef, und nur er macht automatisch Teller.
3. **Der Spieler hat Vorrang:** Er kann jede Arbeit jederzeit selbst übernehmen und jeden Helfer jederzeit pausieren lassen.
4. **Automatik schadet nie:** Sie verdirbt nichts, verliert nichts und macht kein Minus. Gäste freuen sich auch über einen schlichten Teller.
5. **Automatik gibt kein Geld aus,** außer für Einkäufe, die der Spieler selbst auf den Zettel geschrieben hat.

**Maßstab „von Hand":** Tempo ist das gemütliche Ende aus Abschnitt 1, also 25 Sekunden je Nigiri und 40 Sekunden je Maki.
Güte ist ein Teller mit derselben Ausrüstung, bei dem jeder Handgriff „Ordentlich" ist, also 75 Punkte plus Ausrüstung. Beim Tempo hält die Grenze auch gegenüber Spielern, die sich Zeit lassen.

#### Geld und Erfahrung je Teller (E-021, E-022)

**Ertrag = Grundwert des Rezepts × (90 + Qualität / 10) Prozent.** Das gilt für Geld und Erfahrung, jeweils mit eigenem Grundwert.
Der Sockel von 90 Prozent ist ein Startwert fürs Balancing.

| Qualität | Beispiel, ohne Ausrüstung | Ertrag |
|---|---|---|
| 0 | rechnerische Untergrenze | 90 Prozent |
| 15 | ganz vom Chef am Anfang | 91,5 Prozent |
| 37 | ganz vom Drei-Sterne-Chef | 93,7 Prozent |
| 50 | von Hand, alles „Eigenwillig" | 95 Prozent |
| 75 | von Hand, alles „Ordentlich" | 97,5 Prozent |
| 100 | von Hand, alles „Sauber" | 100 Prozent |

- Hebt Ausrüstung die Qualität über 100, läuft die Rechnung weiter: Qualität 120 bringt 102 Prozent (Startwert).
- Ein Teller bringt Geld und Erfahrung in dem Moment, in dem er serviert ist.
- **Nie ein Minus:** Der Grundwert liegt so hoch, dass schon 90 Prozent davon mehr sind, als die Zutaten gekostet haben.
- Grundwerte und Rundung folgen, wenn die Phase ansteht.

**Was sich daraus allein durch die Zeit ergibt:**

| Chef | Ertrag in gleicher Arbeitszeit, verglichen mit dem Maßstab „von Hand" |
|---|---|
| am Anfang | Nigiri rund 8 Prozent, Maki rund 10 Prozent |
| als Drei-Sterne-Chef bestenfalls | Nigiri rund 34 Prozent, Maki rund 46 Prozent |

- Der Chef bleibt damit ohne Zusatzregel unter der Hälfte, solange für den Spieler immer eine Bestellung bereitliegt, also ab etwa vier Hockern.
  Bei weniger Hockern wartet der Spieler zwischendurch auf Gäste. Dann kann ein sehr guter Chef näher herankommen. Das wird nicht künstlich gebremst.
- Beide Seiten brauchen einander weiterhin (E-018): Für den dritten Hocker arbeitet der Spieler rund 10 Minuten, der Chef am Anfang allein über eine Stunde.

#### Der Chef

**Bevorzugte Lösung (vom Stakeholder als „vielleicht" genannt):** Der Chef ist der Avatar des Spielers und zugleich sein erstes Personal, von Anfang an da und kostenlos.
Er levelt mit der Erfahrungsleiste des Spielers hoch, bis zum Drei-Sterne-Chef. Entscheidet sich der Stakeholder dagegen, gelten dieselben Regeln für einen angestellten Chef.

**Wann er arbeitet:** bei offenem Spiel, sobald der Spieler die Nahansicht verlassen hat. Steht der Spieler an der Theke, ruht er.
Empfehlung für den Zeitpunkt: Phase 2, zusammen mit der Sicht schräg von oben, sobald es Geld und Erfahrung gibt.

**Was er tut:**
1. Er macht den angefangenen Teller fertig und serviert ihn.
2. Danach beginnt er von selbst neue Teller. Der Gast, der am längsten sitzt, kommt zuerst.
3. Fehlt eine Zutat, nimmt er eine Bestellung, für die alles da ist. Gibt es keine, wartet er, und das Spiel zeigt freundlich, was fehlt. Einfache Zutaten sind für ihn immer da, auch fertig vorbereitet.

| Wert | Am Anfang (Startwert) | Als Drei-Sterne-Chef bestenfalls (Startwert) |
|---|---|---|
| Dauer je Handgriff | 60 Sekunden | 14 Sekunden |
| Nigiri (5 Handgriffe) | 5 Minuten | 70 Sekunden |
| Maki (6 Handgriffe) | 6 Minuten | 84 Sekunden |
| Gütefaktor | 0,2 | 0,5 (feste Grenze) |

Die Stufen dazwischen folgen, wenn die Phase ansteht.

**Qualität:**
- Ein Handgriff des Chefs zählt (75 + Ausrüstung) × Gütefaktor. Das sind ohne Ausrüstung 15 Punkte am Anfang und höchstens 37,5.
- Ein Handgriff des Spielers zählt wie in 2.6: seine Punkte + Ausrüstung. Fertige Noten bleiben stehen.
- Die Qualität ist der Durchschnitt aller Handgriffe des Tellers (E-021). Der Anteil ist die Zahl der Handgriffe: Macht jeder die Hälfte, liegt der Teller genau in der Mitte zwischen beiden.
- Hat der Chef mitgemacht, wird das Ergebnis auf eine ganze Zahl abgerundet, damit die Obergrenze auch nach dem Runden hält.
- Unter 50 heißt der Teller „Schlichter Teller". Er trägt keine Blüte, der Gast lächelt trotzdem.
- Ein Teller ganz vom Chef heißt immer „Schlichter Teller" und trägt nie eine Blüte, egal wie hoch die Zahl ist (V). Blüten sind das Zeichen der eigenen Hand. Das ist nur Anzeige und ändert weder Geld noch Erfahrung.

| Beispiel, neuer Chef ohne Ausrüstung | Rechnung | Qualität | Ertrag |
|---|---|---|---|
| Maki, je 3 Handgriffe: Spieler lauter „Sauber", dann Chef | (300 + 45) / 6 = 57,5 | 57, Hausgemacht | 95,7 Prozent |
| Nigiri: Spieler 3 „Sauber", dann Chef 2 | (300 + 30) / 5 | 66, Hausgemacht | 96,6 Prozent |
| Nigiri ganz vom Chef | 75 / 5 | 15, Schlichter Teller | 91,5 Prozent |

**Geld und Erfahrung:** nach derselben Regel wie bei jedem Teller, siehe oben. Der Avatar sammelt also auch Erfahrung, wenn er allein arbeitet, nur viel langsamer.

**Wechsel mitten im Teller:**
- Ein Handgriff des Chefs zählt erst, wenn er fertig ist. Kommt der Spieler vorher zurück, macht er diesen Handgriff selbst, genau an seinem eigenen letzten Stand.
- Wer weniger als eine Handgriffdauer wegschaut, findet seinen Teller also unverändert vor.
- Hat der Chef einen Teller begonnen, übernimmt der Spieler ihn beim nächsten offenen Handgriff.

#### Personal

- **Einmal kaufen, keine Löhne** (Neigung des Stakeholders, E-016, endgültig entschieden wird im Balancing). Auch Verbesserungen für Helfer kosten einmal.
- **Sehr teuer:** Der erste Helfer ist ein großes Sparziel. Startwert: 3 bis 5 Sitzungen, in denen der Spieler mindestens die Hälfte der Zeit an der Theke steht. Wer mehr plant, spart etwas länger.
- **Eine echte Entscheidung:** Jede Rolle nimmt eine andere Arbeit ab. Die Rollen stehen in Abschnitt 4.
- **Halb so gut bei Arbeiten ohne Note:** Der Helfer schafft je Arbeitsgang höchstens halb so viel wie der Spieler, etwa halb so viele Zutaten. Er macht nichts kaputt und nichts teurer.

Damit „sehr teuer" keine Falle wird:

1. Kein Helfer ist nötig. Alles geht immer auch von Hand, nichts im Spiel verlangt Personal.
2. Vor dem Kauf zeigt das Spiel genau, welche Arbeit der Helfer übernimmt und wie schnell er ist. Eine kurze Vorführung zeigt ihn bei der Arbeit (V).
3. Jede Reihenfolge funktioniert. Keine Rolle braucht eine andere, um etwas zu nützen. Welche zuerst kommt, ändert den Alltag, nicht den Erfolg.
4. Auch mit 0 Geld nach dem Kauf geht alles weiter (Abschnitt 1, Regeln 1 und 3).
5. Helfer bleiben für immer. Sie kündigen nicht und sind nie unzufrieden. Preise steigen nicht, während der Spieler spart.

#### Hintergrundlauf (langfristige Möglichkeit, E-015)

Das Spiel könnte mit 5 bis 10 Prozent des Automatik-Tempos weiterlaufen, während es geschlossen ist. Es ist nicht eingeplant. Wenn es kommt, gilt:

- Beim Öffnen wartet nur Gutes: etwas Geld und Erfahrung, bediente Gäste. Nichts ist weniger geworden, außer Zutaten, aus denen Teller wurden.
- Ein angefangener Teller des Spielers bleibt unberührt liegen.
- Wer lange wegbleibt, verpasst nichts. Es gibt keine Erinnerungen und keine Belohnung für tägliches Kommen.

Bis dahin steht bei geschlossenem Spiel alles still, wie in 2.8.

### Restaurant planen: die andere Seite des Spiels (E-013, E-015, E-018) [Später]

**Zweck:** Ein vollwertiger, cozy Restaurant-Planer nach Art von Pizza Syndicate, ohne Druck. Nur hier wächst das Restaurant. Das Geld dafür kommt aus Tellern, am schnellsten aus den eigenen.
**Wann:** Es wächst mit den Phasen: Sicht und erste Verbesserung in Phase 2, Einrichten und Kühlhaus-Ausbau in Phase 3, der Rest in Phase 4. Mehrere Restaurants kommen erst im Endgame.

**Antrieb:** Der Laden wird sichtbar schöner, Arbeiten laufen nach und nach von allein, und das nächste Sparziel ist immer zu sehen.
Geld ist knapp genug für eine Wahl, aber nie eine Gefahr.

| Teil | Stand | Was der Spieler entscheidet |
|---|---|---|
| Mehr Hocker und Tische | bestätigt (E-018), Tische sind ein Vorschlag (V) | Wann er für mehr Gäste Platz schafft. |
| Einrichten | bestätigt (E-001) | Welche Möbel und welcher Schmuck, und wo sie stehen. |
| Personal | bestätigt (E-003, E-015) | Wen er zuerst holt und welche Arbeit er selbst behält. |
| Kühlhaus ausbauen | bestätigt (E-008) | Mehr Vorrat oder lieber etwas anderes. |
| Ausrüstung | bestätigt (E-001, E-003) | Was die Teller verbessert, die eigenen und die des Chefs. |
| Umzug in größere Räume | bestätigt (E-001) | Wann er umzieht. Alles Gekaufte kommt mit. |
| Laufband | bestätigt (E-009) | Ob und wann er mehr Gäste unterbringt. |
| Speisekarte (V) | Vorschlag | Welche Rezepte Gäste bestellen können und welche davon der Chef machen darf. |
| Einnahmen-Überblick (V) | Vorschlag, Phase 4 | Zeigt, was hereinkam und welcher Teller beliebt ist. Nie rote Zahlen. Bis dahin zeigt das Spiel nur den Geldstand (ab Phase 2). |
| Mehrere Restaurants | bestätigt als Endgame (E-016) | Wird viel später ausgearbeitet. |

**Zielwert für später (V):** Nach 5 Minuten an der Theke reicht das Geld für mindestens eine kleine Sache, etwa ein Möbelstück. So führt jeder Besuch an der Theke zurück zum Planen.

**Gästewünsche (E-019) [Später, noch ohne Phase].** Ein Gast wünscht sich etwas für den Laden, etwa eine Lampe an seinem Platz. Steht sie dort, freut er sich, und der Spieler bekommt einmalig einen kleinen Geldbetrag.
Das ist ein schneller Nebenverdienst und keine feste Einnahme. Wünsche haben keine Frist, und ein unerfüllter Wunsch hat keine Folgen. Ausgearbeitet wird das, wenn die Phase ansteht.

**Nicht dabei:**

| Teil | Stand | Grund |
|---|---|---|
| Pleite, Miete, Löhne | bestätigt (E-002, E-003, E-016), Löhne endgültig im Balancing | Kein Druck und kein Scheitern. |
| Kredite | Annahme des Teams | Schulden wären Druck. |
| Preise festlegen (V) | Vorschlag | Bleiben Gäste bei hohen Preisen weg, entsteht Druck. Bleiben sie nie weg, ist die Wahl sinnlos. Der Preis ergibt sich aus Rezept und Qualität. |
| Konkurrenz, Sabotage (V) | Vorschlag | Das wäre Druck von außen. |

## 4. Inhalte

Rezepte, Zutaten, Ausrüstung und Einrichtung mit ihren Eigenschaften.

**Wird nach dem Prototyp ausgearbeitet.** Die erste Version enthält zwei Rezepte, Lachs-Nigiri und Gurken-Maki, mit den Zutaten Reis, Lachs, Noriblatt und Gurke.
Weitere Rezepte, kaufbare Ausrüstung und Einrichtung kommen später.

**Lagerorte der Zutaten (E-007) [Später, Phase 2].** Gekühltes kommt ins Kühlhaus, alles andere in die Vorräte. In der ersten Version gibt es kein Lager.
Die Zuordnung ist eine Annahme des Teams:

| Zutat | Lagerort | Vorbereiten (E-006) [Später, Phase 2] |
|---|---|---|
| Lachs | Kühlhaus | zerteilen |
| Gurke | Kühlhaus | in Streifen schneiden |
| Reis (ungekocht) | Vorräte | kochen |
| Noriblatt | Vorräte | keins |

Der Platz ist am Anfang klein, das Kühlhaus wird später ausgebaut (E-008, Phase 3). Zahlen folgen, wenn die Phase ansteht.

**Rollen des Personals (V) [Später, Phase 4].** Dass auch andere Rollen als der Chef automatisiert werden, ist bestätigt (E-015). Welche es gibt, ist ein Vorschlag.
Für alle gelten die Regeln der Automatik aus Abschnitt 3. Der Chef gehört dem Spieler von Anfang an, die anderen stellt er ein.

| Rolle | Nimmt diese Arbeit ab | Bleibt beim Spieler |
|---|---|---|
| Chef (der eigene Avatar) | Teller machen und servieren, wenn der Spieler plant | jeder Teller mit Blüten |
| Küchenhilfe | Reis kochen, Zutaten zerteilen und schneiden | was er selbst vorbereiten möchte |
| Einkäufer | kauft, was auf dem Zettel steht | den Zettel schreiben |
| Lagerhilfe | räumt Kisten ins Kühlhaus und in die Vorräte | den Ausbau entscheiden |
| Servicekraft | stellt fertige Teller auf das Laufband, wird erst mit dem Laufband angeboten | Teller über die Theke reichen |

Preise und Tempo folgen, wenn die Phase ansteht.

**Gäste (E-005).** Alle Gäste sind Tiere, keine Menschen. In der ersten Version sind es Katze und Frosch, ihre Plätze stehen in 2.7.

**Lichtstimmung (E-005) [Später, Phase 3].** Sie folgt der Uhrzeit des Handys: tagsüber hell, abends Abendatmosphäre. Sie ändert nur das Aussehen, keine Regel. Umschaltzeiten folgen, wenn die Phase ansteht.

## 5. Steuerung und Bedienung

Beschreibt die erste spielbare Version [V1].

**Grundsätze**
- Nur Hochformat. Dreht der Spieler das Handy, dreht sich das Bild nicht mit.
- Alles geht mit einem Daumen. Alles, was der Spieler tun muss, liegt in der Arbeitsfläche, also in den unteren 60 Prozent des Bildschirms.
- Rechts- und Linkshänder spielen dieselbe Anordnung. Ablagen und Ziele liegen auf der Mittelachse.
- Gesten: wischen, ziehen, tippen. Kein Doppeltipp, kein langes Drücken, keine Zweifingergeste.

**Aufteilung des Bildschirms, von oben nach unten**

| Bereich | Lage | Inhalt |
|---|---|---|
| Freier Rand | oberste 6 %H | nichts, Platz für Kamera und Statusleiste |
| Obere Leiste | 14 %B hoch, direkt unter dem freien Rand | in der Mitte die Handgriffleiste (V), rechts der Tellerzähler |
| Gäste | bis zur Arbeitsfläche | der Eingang in der Rückwand, davor die 2 Gäste direkt an der Theke, über ihnen die Sprechblasen, vor ihnen die servierten Teller. Die Hocker sind verdeckt |
| Arbeitsfläche | 88 %B hoch | Lack der Theke mit den Handgriffen, nur bei N1 und M5 das Schneidebrett, zwischen zwei Tellern die Bestellkarten |
| Freier Rand | unterste 8 %H | nichts, Platz für die Wischgesten des Handys |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Gäste im Bild [V1, E-032]**

Den Rahmen setzt dieses Dokument, das Aussehen die Stilvorgabe.

- Jeder Gast sitzt über seiner Bestellkarte, also bei x = −20 und 20, höchstens 2 %B daneben.
- Über der Thekenkante sind Kopf, Halstuch und ein Streifen Brust zu sehen. Keine Anzeige verdeckt davon etwas, auch nicht während der Arbeit. Nur der servierte Teller steht vor der Brust.
- Die Hocker sind in der Nahansicht verdeckt.
- **Eingang (V):** eine Tür mit kurzem Vorhang in der Mitte der Rückwand, zwischen den beiden Plätzen. So sind beide Wege gleich lang. Davor liegt ein dunkler Boden, über den die Gäste gehen (V). Beides ist ein Vorschlag des Teams, der Stakeholder hat die Vorschaubilder noch nicht bestätigt.
- Der Spieler sieht mindestens die letzten 3 Schritte (1,5 Sekunden) des Wegs.
- Unterwegs verdeckt kein Gast eine Sprechblase oder den Tellerzähler.

**Untergrund (B-004)**

Der Spieler arbeitet direkt auf dem schwarzroten Lack der Theke. Ein helles Schneidebrett liegt nur bei den beiden Schneide-Handgriffen da, N1 und M5.
Grund: So bleibt die Spiegelung, die der Stakeholder ausdrücklich möchte (E-001), fast immer sichtbar. Beim Schneiden heben sich Linie und Schnitt auf hellem Holz besser ab, und das Brett kündigt an, dass jetzt geschnitten wird.

| Schneidebrett | Wert |
|---|---|
| Maße | 72 breit, 48 tief (auf dem Bildschirm die Höhe), 4 dick |
| Lage | flach auf dem Lack, Mitte (0, 0), nicht gedreht |
| Sichtbarer Lack bei N1 | links und rechts je 14 %B, oben und unten je 20 %B |
| Sichtbarer Lack bei M5 (Sicht 1,2-fach) | links und rechts je rund 7 %B, oben und unten je rund 15 %B |
| Farbe | helles Holz nach Stilvorgabe |

- **Kommen und Gehen:** Es gleitet in den 0,4 Sekunden des Übergangs von links herein und nach links hinaus. Bei N1 kommt es mit dem Lachsblock darauf, sobald der Spieler die Bestellkarte angetippt hat.
- **Nur Untergrund:** Es reagiert nicht auf den Finger. Gesten dürfen neben dem Brett beginnen und enden. Alle Positionen und Messungen gelten auf dem Bildschirm, die Dicke des Bretts verschiebt nichts.
- **Nach einer Unterbrechung** liegt es da, wenn N1 oder M5 aktiv ist, sonst nicht.
- **Alles andere** liegt auf dem Lack: Reis und Nigiri direkt, Maki auf der Bambusmatte, fertige Stücke auf dem Teller.
- Kommen später weitere Schneide-Handgriffe dazu, etwa beim Vorbereiten, benutzen sie dasselbe Brett [Später].

**Anzeigen**
- **Handgriffleiste:** nur während ein Teller entsteht. Erledigte Handgriffe zeigen das Symbol ihrer Note, der aktive pulsiert, kommende sind kleine Punkte. Der Name hat höchstens drei Wörter, zum Beispiel „Fisch schneiden".
  **Lage [V1, E-032] (V):** in der oberen Leiste, 60 breit, Mitte bei x = 0, auf eigenem dunklem Grund. Bisher lag sie direkt über der Arbeitsfläche. Dort säßen jetzt die Gäste dahinter, und sie verdeckte Halstuch, Brust und den servierten Teller. Oben verdeckt sie nur Rückwand und Laternen.
  Der Spieler muss sie zum Spielen nicht lesen: Was zu tun ist, zeigt die Hilfe-Hand, und die Note zeigt sich sofort am Werkstück.
- **Bestellkarten:** zwei feste Stellen, passend zu den Hockern: x = −20 und 20, y = −10. Jede Karte ist 28 breit und 36 hoch und zeigt Gast, Bild und Name der Sorte. Freie oder bereits bediente Plätze haben keine Karte. Eine einzelne Karte bleibt an ihrer Stelle und rückt nicht in die Mitte. Lage und Größe ändern sich durch E-032 nicht, denn die Karten liegen in der Arbeitsfläche und nicht bei den Gästen.
- **Sprechblasen [V1, E-032]:** 16 breit und 14 hoch samt Zipfel, mittig über dem Gast, 2 %B über seinem Kopf. Zusammen sind das 16 %B über dem Kopf, bei 390 × 844 rund 62 der 70 Pixel, die bis zu den Laternen frei sind. Sie zeigen nur das Bild der Sorte, keinen Text.
  Sie bleiben unter der oberen Leiste und überdecken weder ein Gesicht noch eine Laterne. Passt das auf einem kurzen Bildschirm nicht, rückt die Blase bis an den Kopf heran und wird dann kleiner, mindestens 14 breit und 12 hoch. Rückt die Sicht bei M5 heran, darf die obere Leiste eine Blase überdecken.
- **Tellerqualität:** 1 bis 3 Blüten über dem fertigen Teller, siehe 2.6.
- **Tellerzähler:** rechts in der oberen Leiste, ab x = 32, höchstens 16 breit. Tellersymbol und Zahl der bisher servierten Teller. Kein Ziel, kein Höchstwert.
- **Nicht vorhanden:** Uhr, Geduldsbalken, Geld, Erfahrungsleiste, Menü, Einstellungen.

**Kamera:** feste Nahansicht über der Theke, die Gäste sitzen direkt dahinter (E-032). Der Spieler bewegt sie nicht. Nur bei M5 rückt sie auf das 1,2-Fache heran.
Die Sicht schräg von oben kommt später.

**Start:** Das Spiel öffnet direkt an der Theke, ohne Titelbild und ohne Text vorab. Beim allerersten Start sitzt die Katze schon da und hat bestellt (2.7).

## 6. Balancing-Zielwerte

Messbare Ziele für den Prototyp, die der spielspass-analyst prüft. „Neuer Spieler" heißt: hat das Spiel noch nie gesehen und bekommt keine Erklärung.
Die Ziele prüfen das Spiel, nicht den Spieler. Er sieht sie nie.

| Nr. | Zielwert | Soll | So wird gemessen | Zuletzt gemessen |
|---|---|---|---|---|
| 1 | Zeit bis zum ersten fertigen Teller, neuer Spieler | höchstens 60 Sekunden | vom ersten Bild bis zur letzten Blüte | |
| 2 | Dauer pro Teller, Teller 4 bis 10 | Nigiri 15 bis 25 Sekunden, Maki 20 bis 40 Sekunden | Median, vom Antippen der Karte bis zum Servieren | |
| 3 | Anteil „Sauber", neuer Spieler, Teller 1 bis 3 | 35 bis 55 Prozent | saubere Handgriffe geteilt durch alle | |
| 4 | Anteil „Sauber", Teller 8 bis 10 | 60 bis 75 Prozent | wie Nr. 3, zeigt spürbares Besserwerden | |
| 5 | Verteilung der Stufen | Teller 1 bis 3: höchstens 15 Prozent Hausgemacht. Teller 8 bis 10: 40 bis 60 Prozent Prachtstück | Anteil der Teller | |
| 6 | Freiwilliges Weiterspielen | mindestens 3 von 5 Testern beginnen Teller 11 | ohne Aufforderung | |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Dafür hält das Spiel je Handgriff Sorte, Note, gemessene Abweichung und Dauer fest, je Teller Nummer, Qualität und Dauer.

Stellschrauben: Liegen Nr. 3 bis 5 daneben, zuerst die Grenzwerte der Handgriffe ändern, nicht die Punkte.
Liegt Nr. 1 daneben, zuerst die Hilfe-Hand verbessern.

N2, N4 und M4 wurden nach E-006 und E-010 entschärft. Die Zielwerte bleiben gleich, denn sie sind noch nie gemessen worden.
Liegt der Anteil „Sauber" über dem Soll, ist das kein Grund, einen Handgriff wieder hakelig zu machen. Dann zuerst den Zielwert prüfen.

Das Hereinkommen der Gäste (E-032) ändert keinen Zielwert: Bei Nr. 1 sitzt der erste Gast schon da, und Nr. 2 zählt erst ab dem Antippen der Karte.
Beim Anspielen wird darauf geachtet, ob die 3,5 Sekunden nach dem allerersten Teller als schöner Moment oder als Warten wirken. Wirken sie als Warten, tritt der zweite Gast schon nach 0,5 statt 1 Sekunde ein.

**Am Handy zu prüfen.** Diese Handgriffe bleiben vorerst, wie sie sind. Ändern wir etwas, dann nur Zahlen:

| Handgriff | Frage | Wenn ja |
|---|---|---|
| M2 Reis verteilen | Sucht der Spieler am Ende die letzten Lücken? | Erledigt schon ab 50 statt 57 Kästchen |
| M3 Gurke legen | Verdirbt der natürliche Bogen des Daumens die Note? | Grenzen 7 und 12 statt 5 und 10 %B |
| N1 Fisch schneiden, M5 Schneiden | Verdeckt der Finger die Linie so, dass „Sauber" Glück ist? | „Sauber" bis 5 oder 6 statt 4 %B |

## 7. Ideen (nicht Teil der Spezifikation)

- Eigene Sushi-Kreationen zusammenstellen und auf die Speisekarte setzen
- Stammgäste mit Lieblingssushi
- Fotomodus für besonders schöne Teller und das eigene Restaurant
