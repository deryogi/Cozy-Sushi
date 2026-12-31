# Game-Design-Dokument

> **Vision bestätigt am 2026-12-31 (E-003), geändert und ergänzt um E-006 bis E-014. Ausgearbeitet für die erste spielbare Version.**
> Gepflegt vom game-designer. Beschreibt das Spiel so genau, dass Entwickler ohne Rückfrage bauen können.
> Konkrete Zahlen statt Adjektive. Ideen stehen am Ende.
>
> **[V1]** = Teil der ersten spielbaren Version. **[Später]** = steht als Richtung fest, ist noch nicht ausgearbeitet und wird jetzt nicht gebaut.
> Alle Zahlen sind Startwerte des Teams und werden am Prototyp überprüft.

## 1. Kernschleife

Was tut der Spieler alle paar Sekunden, alle paar Minuten, über eine ganze Sitzung?

Alle Zeiten beschreiben, wie lange etwas bei ruhigem Spiel dauert.
Es sind keine Zeitlimits: Im Spiel läuft nie eine Uhr gegen den Spieler.

**Gewichtung (E-010, E-011):** Das Sushi-Machen ist die Hauptsache und bekommt den meisten Aufwand.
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
Jeder Teller gelingt. Später entscheidet die Qualität, wie viel Geld und Erfahrung er zusätzlich bringt [Später].

### Alle paar Minuten: die Runde

**In der ersten Version [V1]:** Bestellung aussuchen → Teller machen → servieren → Gast freut sich → nächste Bestellung.
Das wiederholt sich ohne Ende und ohne Abschluss. Zehn Teller dauern rund fünf Minuten.

**Im vollen Spiel [Später], 3 bis 5 Minuten:**

1. **Vorbereiten (E-006, geplant für Phase 2):** Zutaten aus dem Lager holen, Reis kochen, Zutaten klein schneiden, in ruhigen, einfachen Handgriffen.
2. **Sushi machen:** vier bis fünf Teller auf Bestellung. Der Spieler reicht sie über die Theke, die Gäste sitzen dort (E-009).
3. **Restaurant, Sicht schräg von oben (Phase 2):** Gästen zusehen, Einnahmen ansehen, etwas aufstellen oder verbessern.
4. **Auflockerung (E-007, E-011, Phase 2), wenn der Spieler Nachschub möchte:**
   - **Einkaufszettel schreiben:** Der Spieler sieht seinen Vorrat und den freien Platz und schreibt auf, was er haben möchte.
   - **Einkaufen:** In Phase 2 wird einfach gekauft, was auf dem Zettel steht. In Phase 4 kommt der Einkauf im Großhandel als Minispiel dazu.
   - **Einräumen:** Der Spieler räumt selbst ein, Gekühltes ins Kühlhaus, alles andere in die Vorräte. Siehe Abschnitt 3.

**Laufband (E-009, Phase 4):** Es kommt erst mit größeren Räumen und bringt mehr Gäste unter. Die Theke bleibt daneben bestehen.

**Jederzeit heraus (E-012):** Sobald es die Sicht schräg von oben gibt, kann der Spieler die Nahansicht jederzeit verlassen, auch mitten in einem Teller.
Der Teller bleibt liegen, wie er ist, und kein Gast wird ungeduldig. Ob der Chef dann langsam weitermacht, steht als Vorschlag in Abschnitt 3.

Mindestens 60 Prozent der Spielzeit gehören der Nahansicht.
Mit Personal kann er einzelne Arbeiten abgeben. Was er nicht abgibt, macht er weiter von Hand.

### Über eine Sitzung: der Besuch im Restaurant

**In der ersten Version [V1]:** rund fünf Minuten, so lange der Spieler mag. Es gibt kein Sitzungsziel.

**Im vollen Spiel [Später], 10 bis 15 Minuten:** etwa drei Runden. Danach hat der Spieler mindestens zwei dieser drei Dinge erlebt:
einen Stufenaufstieg über die Erfahrungsleiste, ein neues Möbelstück oder eine neue Ausrüstung, einen Fortschritt beim größeren Sparziel.

Aufhören geht jederzeit, auch mitten in einem Teller. Nichts geht verloren [V1].

### Wie die Ebenen ineinandergreifen [Später]

Saubere Handgriffe → schönere Teller → mehr Geld und Erfahrung → bessere Ausrüstung, neue Rezepte, schöneres Restaurant
→ neue und schönere Handgriffe.

**Antrieb ohne Druck:** Der Spieler arbeitet auf etwas hin, nie gegen einen Verlust an. Vier feste Regeln:

1. Geld sinkt nur, wenn der Spieler selbst etwas kauft. Es gibt keine Miete, keine Löhne (auch nicht für Personal), keine Strafen.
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
- *Datendateien ziehen nach.*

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
- Aufbau: Lachsblock, 60 breit, 30 hoch, Mitte (0, 0). Senkrechte Linie bei x = 12, von y = 20 bis y = −20.
- Geste: einmal senkrecht über den Block wischen. Messstrecke: y = 15 bis y = −15.
- Sofort: Das Messer folgt dem Finger, der Schnitt öffnet sich dahinter.
- Erledigt: Die rechte Scheibe kippt zur Seite. Ihre Kante ist je nach Note gerade, leicht schräg oder deutlich schräg.

**N2 Reis formen** (kreisen)
- Aufbau: lockeres Reishäufchen, Mitte (0, 0). Darum eine Ellipse als Führung, 44 breit, 34 hoch.
- Geste: mit dem Finger zwei Runden um die Mitte des Reises kreisen. Der Finger darf überall in der Arbeitsfläche aufsetzen, der Kreis darf klein oder groß sein. Richtung frei, Richtungswechsel und Absetzen erlaubt.
- Zählweise: Gezählt wird der Winkel, um den sich der Finger um die Mitte (0, 0) bewegt. Beide Richtungen zählen als Fortschritt, nichts wird abgezogen. Nötig sind insgesamt 720 Grad, also zwei Runden. Auch Kreise neben der Mitte bringen Fortschritt, nur weniger. Ein Kreis muss nicht geschlossen sein.
- Nicht gezählt und nicht gemessen wird, solange der Finger näher als 3 %B an der Mitte oder außerhalb der Arbeitsfläche ist, denn dort ist der Winkel nicht sinnvoll. Kommt der Finger zurück, zählt es ab dieser Stelle weiter.
- Messung: Abstand zwischen Finger und Ellipse auf der Geraden durch die Mitte, gemittelt über den ganzen gezählten Fingerweg. Abstände über 15 %B zählen als 15 %B. Der Abstand bestimmt nur die Note, nie den Fortschritt.
- Noten: Sauber bis 5 %B, Ordentlich bis 10 %B, sonst Eigenwillig.
- Sofort: Der Reis dreht sich mit dem Finger und wird im selben Maß kompakter, von locker bei 0 Grad bis fertig bei 720 Grad.
- Erledigt bei 720 Grad: fertiger Reisballen, 32 breit, 16 hoch. Je nach Note glatt, leicht uneben oder knubbelig.
- *Datendateien ziehen nach.*

**N3 Fisch auflegen** (Ablegen)
- Aufbau: Reisballen bei (0, 10), Fischscheibe (34 breit, 16 hoch) bei (0, −30). Ziel: (0, 10).
- Sofort: Die Scheibe schwebt mit, ihr Schatten fällt auf den Reis.
- Erledigt: Die Scheibe sinkt ab und schmiegt sich an den Reis.

**N4 Andrücken** (Tippen)
- Aufbau: Nigiri bei (0, 0). Zwei Markierungen bei (−10, 0) und (10, 0), wie zwei Finger, die den Fisch andrücken.
- Geste: jede Markierung einmal antippen, Reihenfolge frei. Welcher Tipp zählt, steht in 2.3.
- Sofort: Der Fisch gibt unter jedem Tipp nach und federt in 0,2 Sekunden zurück. Zählt der Tipp, verschwindet die Markierung. Tipps auf schon Gedrücktes federn nur.
- Erledigt nach dem zweiten gezählten Tipp. Note aus dem Mittel der zwei Abstände.
- *Datendateien ziehen nach.*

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
- *Datendateien ziehen nach.*

**M5 Schneiden** (Linie folgen)
- Aufbau: Die Sicht rückt näher. Rolle 72 breit, 14 hoch, bei (0, 0). Drei senkrechte Linien bei x = −18, 0 und 18, je von y = 17 bis y = −17.
- Geste: dreimal senkrecht über die Rolle wischen, Reihenfolge frei. Beim Aufsetzen wird die nächstgelegene offene Linie gewählt. Messstrecke je Schnitt: y = 7 bis y = −7. Ein begonnener Schnitt wird zuerst beendet.
- Sofort: Das Messer folgt dem Finger, die Stücke rücken nach jedem Schnitt 1 %B auseinander.
- Erledigt nach dem dritten Schnitt. Note aus dem Mittel der drei Schnittwerte.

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

**Zweck:** Jeder Teller hat jemanden, der sich darauf freut. Der Spieler sucht aus, was er als Nächstes machen möchte.

**Bestellung**
- An der Theke gibt es 3 Plätze: links, Mitte, rechts. Ein Gast bestellt genau einen Teller einer Sorte.
- Setzt sich ein Gast, erscheint über ihm eine Sprechblase mit dem Bild der Sorte und gleichzeitig seine Bestellkarte.
- Gäste warten unbegrenzt. Sie zeigen nie Ungeduld, haben keine Warteanzeige und gehen nie ohne Teller.

**Ablauf**
1. Beim allerersten Start sitzt ein Gast in der Mitte und bestellt Lachs-Nigiri.
2. Wird sein Teller serviert, kommt nach 1 Sekunde ein Gast links (Gurken-Maki) und nach 3 Sekunden einer rechts (Lachs-Nigiri).
3. Danach gilt: Wird ein Platz frei, kommt dort nach 3 Sekunden ein neuer Gast.
4. Sorte eines neuen Gasts: Sind alle offenen Bestellungen von derselben Sorte, bestellt er die andere. Sonst entscheidet der Zufall, 50 zu 50. Gibt es keine offene Bestellung, bestellt er die andere Sorte als der zuletzt servierte Teller. Eine Bestellung gilt als offen, bis ihr Teller serviert ist, auch während er gemacht wird.

**Teller beginnen**
- Zwischen zwei Tellern zeigt die Arbeitsfläche die offenen Bestellkarten. Tippt der Spieler eine an, beginnt der erste Handgriff nach 0,4 Sekunden.
- Tippen auf den Gast selbst wirkt genauso.
- Der Teller gehört fest zu dieser Bestellung. Falsches Servieren ist nicht möglich.
- Ein begonnener Teller wird zu Ende gemacht. Während der Arbeit sind die Karten ausgeblendet, die Sprechblase des gewählten Gasts leuchtet.

**Servieren**
- Der fertige Teller wartet, bis der Spieler irgendwo in der Arbeitsfläche mindestens 12 %B nach oben wischt. Das geht ab dem Erscheinen der letzten Blüte. Diese Geste wird nicht bewertet. Die Hilfe-Hand gilt auch hier.
- Der Teller gleitet in 0,6 Sekunden zum Gast. Mit der Ankunft gilt er als serviert, alle Zeiten unter „Ablauf" zählen ab hier. Danach erscheinen sofort die verbleibenden Bestellkarten.
- Der Gast reagiert 1,5 Sekunden lang, immer erfreut: bei 1 Blüte lächelt er, bei 2 Blüten nickt er und strahlt, bei 3 Blüten hüpft er und 5 Herzen steigen auf.
- Dann isst er 6 Sekunden, winkt und geht in 1 Sekunde. Der leere Teller verschwindet mit ihm. Der Platz ist frei.
- Der Tellerzähler steigt um 1. Geld und Erfahrung gibt es in dieser Version nicht.

| Wert | Zahl |
|---|---|
| Plätze | 3 |
| Neuer Gast nach Freiwerden | 3 Sekunden |
| Reaktion, Essen, Gehen | 1,5 / 6 / 1 Sekunden |
| Wischweg zum Servieren | 12 %B |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Sonderfall:** Ist gerade keine Karte da, bleibt die Arbeitsfläche leer, bis der nächste Gast sitzt. Bei den Werten oben dauert das höchstens beim ersten Teller rund 1 Sekunde.

### 2.8 Unterbrechen und Weiterspielen

- Der Spieler kann das Spiel jederzeit schließen, einen Anruf annehmen oder die App wechseln. Es gibt keinen Pausenknopf.
- Festgehalten werden nach jeder abgeschlossenen Teilgeste: aktiver Handgriff und sein Zwischenstand (Schnitte, Tipps, bedeckte Kästchen, gekreister Winkel, Rollweg, bisherige Messwerte), Noten des Tellers, Gäste, Bestellungen, Tellerzähler.
- Eine Geste, während der die Unterbrechung kommt, gilt an dieser Stelle als abgesetzt. Ein gerade gezogener Gegenstand liegt wieder an seinem Ausgangsort.
- In der Abwesenheit steht alles still. Niemand kommt, niemand geht.
- Beim Weiterspielen erscheint die Hilfe-Hand sofort, damit der Spieler wieder hineinfindet.

## 3. Progression

**[Später], wird nach dem Prototyp ausgearbeitet.** Fest steht: Beim Sushi-Machen füllt sich eine Erfahrungsleiste, die Neues freischaltet.
Bessere Ausrüstung hebt die Qualität zusätzlich zum Geschick. Das Restaurant wird eingerichtet und zieht später in größere Räume um.
Als spätere Schritte sind außerdem bestätigt: Zutaten-Management als mehrere cozy Minispiele (Einkaufszettel und Einräumen in Phase 2, Großhandel in Phase 4)
und Personal, das Arbeiten automatisiert, die der Spieler abgibt (Phase 4). In der ersten Version gibt es keine Progression.

**Vorbereiten (E-006, E-014) [Später, geplant für Phase 2].** Reis kochen und Zutaten klein schneiden kommen als neue, ruhige Handgriffe dazu.

**Laufband (E-009) [Später, Phase 4].** Am Anfang wird nur über die Theke serviert. Das Laufband ist ein Ausbau für größere Räume.
Es bringt mehr Gäste unter, als an der Theke Platz haben. Auch diese Gäste warten geduldig. Ohne Laufband geht nichts verloren.

**Lager und Ausbau (E-007, E-008) [Später].** Vorgaben des Stakeholders:

- Es gibt zwei Lagerorte, Kühlhaus und Vorräte (Phase 2). Der Spieler räumt Einkäufe selbst ein (Phase 2).
- Am Anfang ist wenig Platz für Zutaten (Phase 2). Das Kühlhaus baut der Spieler später aus (Phase 3).

**Einräumen von Anfang an (Entscheidung des game-designer) [Später, Phase 2].** Das Einräumen kommt in einfacher Form zusammen mit dem ersten Einkauf.
Einkäufe landen nie von selbst im Lager. Grund: Einräumen soll auflockern (E-011). Ohne den Handgriff wäre der Einkauf nur eine Liste.

- Die Lieferung besteht aus einigen Kisten. Der Spieler zieht jede Kiste ins Kühlhaus oder in die Vorräte.
- Am falschen Ort gleitet die Kiste sanft zurück. Es gibt keine Note, keine Strafe und keine Uhr.
- Kisten, die stehen bleiben, warten unbegrenzt. Nichts verdirbt.
- Zahlen folgen, wenn die Phase ansteht. Mehr Schmuck und Abwechslung kann später dazukommen.

**Volles Lager (Vorschlag des Teams, noch nicht bestätigt).** Wenig Platz begrenzt nur, wie viel auf einmal auf Vorrat liegt. Er nimmt nie etwas weg:

1. Der Spieler kann nur so viel kaufen, wie noch in den passenden Lagerort passt. Den freien Platz sieht er schon beim Schreiben des Einkaufszettels. Was er kauft, passt also immer hinein.
2. Ist ein Lagerort voll, sagt das Spiel das freundlich. Es wird nichts weggeworfen, nichts berechnet, und keine Uhr läuft.
3. Platz entsteht von selbst, wenn der Spieler Sushi macht. Er muss nie etwas aussortieren.
4. Einfache Zutaten, die es auch ohne Geld gibt (Abschnitt 1, Regel 3), brauchen keinen Lagerplatz. So kann ein volles Lager niemanden festsetzen.

Der Ausbau ist damit ein Gewinn und keine Rettung: mehr Vorrat, mehr Auswahl, seltener einkaufen. Ohne Ausbau geht alles weiter, nur in kleineren Mengen.
Zahlen (Plätze, Preise, Ausbaustufen) folgen, wenn die Phase ansteht.

### Vorschlag 1: Der Chef macht langsam weiter (E-012)

**Vorschlag, noch nicht bestätigt. Wird erst gebaut, wenn der Stakeholder Ja sagt, frühestens nach der Sicht schräg von oben.**

Verlässt der Spieler mitten in einem Teller die Nahansicht, macht der Chef diesen einen Teller fertig:

- **Wann:** nur bei geöffnetem Spiel, nur in der Sicht schräg von oben, nur beim angefangenen Teller. Danach serviert er ihn und wartet. Einen neuen Teller beginnt er nie.
- **Wie langsam:** ein Handgriff in 30 Sekunden. Ein ganzes Nigiri dauert so 2,5 Minuten, ein Maki 3 Minuten. Von Hand sind es 15 bis 40 Sekunden.
- **Qualität:** Seine Handgriffe sind immer „Ordentlich". Noten, die der Spieler schon hat, bleiben. Ein Prachtstück gelingt nur mit eigener Hand.
- **Was der Spieler davon hat:** Der Laden lebt weiter, und der Teller bringt Geld. Erfahrung gibt es nur für eigene Handgriffe.
- **Zurückkommen:** jederzeit. Der Spieler übernimmt genau dort, wo der Chef gerade ist.

**Warum es zur Vision passt:** Der Chef beginnt nichts selbst und ist fünf- bis zehnmal langsamer. Das Spiel spielt sich also nicht von allein.
**Was dagegen spricht:** Wer lange wegbleibt, findet seinen Teller fertig vor, obwohl er ihn selbst beenden wollte. Außerdem ähnelt es dem Personal, das später kommt.

### Vorschlag 2: Management wie bei Pizza Syndicate, ohne Druck (E-013)

**Das Management ist gewünscht, der Zuschnitt ist ein Vorschlag und noch nicht bestätigt. Geplant für Phase 4, das Einrichten für Phase 3.**

| Teil | Dabei? | Wie es ohne Druck geht |
|---|---|---|
| Einrichten | ja, bestätigt (E-001) | Möbel und Schmuck kaufen und frei aufstellen. |
| Personal | ja, bestätigt (E-003) | Einmal einstellen, keine Löhne. Helfer kündigen nie und sind nie unzufrieden. |
| Umzug in größere Räume | ja, bestätigt (E-001) | Der Spieler zieht um, wenn er möchte. Alles Gekaufte kommt mit. |
| Speisekarte zusammenstellen | ja, Vorschlag | Der Spieler wählt aus seinen Rezepten. Gäste bestellen nur, was auf der Karte steht. So bestimmt er, welches Sushi er macht. |
| Einnahmen-Überblick | ja, Vorschlag | Zeigt, was hereinkam und welcher Teller beliebt ist. Nie rote Zahlen. |
| Preise festlegen | nein, Vorschlag | Bleiben Gäste bei hohen Preisen weg, entsteht Druck. Bleiben sie nie weg, ist die Wahl sinnlos. Der Preis ergibt sich aus Rezept und Qualität. |
| Mehrere Restaurants | nein, Vorschlag | Die anderen müssten sich von allein spielen. Ein Umzug gibt dasselbe Gefühl von Wachstum. |
| Konkurrenz, Sabotage | nein, Vorschlag | Das wäre Druck von außen. |
| Kredite, Miete, Löhne, Pleite | nein | Kein Druck und kein Scheitern (E-002). |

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
| Gäste | bis zur Handgriffleiste | Theke mit 3 Plätzen, Sprechblasen, rechts oben der Tellerzähler |
| Handgriffleiste | 14 %B hoch, direkt über der Arbeitsfläche | Name des Handgriffs, darunter ein Symbol pro Handgriff |
| Arbeitsfläche | 88 %B hoch | Schneidebrett und Handgriffe, zwischen zwei Tellern die Bestellkarten |
| Freier Rand | unterste 8 %H | nichts, Platz für die Wischgesten des Handys |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Anzeigen**
- **Handgriffleiste:** nur während ein Teller entsteht. Erledigte Handgriffe zeigen das Symbol ihrer Note, der aktive pulsiert, kommende sind kleine Punkte. Der Name hat höchstens drei Wörter, zum Beispiel „Fisch schneiden".
- **Bestellkarten:** drei feste Stellen, passend zu den Plätzen: x = −32, 0 und 32, y = −10. Jede Karte ist 28 breit und 36 hoch und zeigt Gast, Bild und Name der Sorte. Freie oder bereits bediente Plätze haben keine Karte.
- **Tellerqualität:** 1 bis 3 Blüten über dem fertigen Teller, siehe 2.6.
- **Tellerzähler:** Tellersymbol und Zahl der bisher servierten Teller. Kein Ziel, kein Höchstwert.
- **Nicht vorhanden:** Uhr, Geduldsbalken, Geld, Erfahrungsleiste, Menü, Einstellungen.

**Kamera:** feste Nahansicht über der Theke, die Gäste sitzen dahinter. Der Spieler bewegt sie nicht. Nur bei M5 rückt sie näher.
Die Sicht schräg von oben kommt später.

**Start:** Das Spiel öffnet direkt an der Theke, ohne Titelbild und ohne Text vorab.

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
