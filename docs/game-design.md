# Game-Design-Dokument

> **Vision bestätigt am 2026-12-31 (E-003), zuletzt geändert mit E-018, E-019, E-021, E-022, E-032 bis E-039, E-042 und E-043. Ausgearbeitet für die erste spielbare Version.**
> Gepflegt vom game-designer. Beschreibt das Spiel so genau, dass Entwickler ohne Rückfrage bauen können.
> Konkrete Zahlen statt Adjektive. Ideen stehen am Ende.
>
> **[V1]** = Teil der ersten spielbaren Version. **[Später]** = steht als Richtung fest, ist noch nicht ausgearbeitet und wird jetzt nicht gebaut.
> **(V)** = Vorschlag des Teams, vom Stakeholder noch nicht bestätigt.
> Alle Zahlen sind Startwerte des Teams und werden am Prototyp überprüft. Ausnahmen: Die Obergrenze der Automatik in Abschnitt 3 ist fest, ebenso der Ertrag, 8 Maki je Rolle und 1 Nigiri je Durchgang (E-035).

**Begriffe (E-034, E-035)**

| Begriff | Bedeutung |
|---|---|
| Durchgang | alle Handgriffe einer Sorte, einmal von vorn bis hinten. Er ergibt 1 Nigiri oder 8 Maki |
| Stück | ein einzelnes Nigiri oder ein einzelnes Maki. In Stücken wird bestellt und serviert |
| Vorrat | die fertigen Stücke auf den beiden Vorratsbrettern. Nicht zu verwechseln mit den „Vorräten", dem Lagerort für Zutaten (Abschnitt 3) |
| Bestellung | die Stückzahlen, die ein Gast möchte, eine Sorte oder beide |
| Teller | der Anrichte-Teller, auf dem ein Durchgang endet und seine Blüten bekommt. Er gehört zu keinem Gast |

## 1. Kernschleife

Was tut der Spieler alle paar Sekunden, alle paar Minuten, über eine ganze Sitzung?

Alle Zeiten beschreiben, wie lange etwas bei ruhigem Spiel dauert.
Es sind keine Zeitlimits: Im Spiel läuft nie eine Uhr gegen den Spieler.

**Ein Spiel, zwei Seiten (E-015, E-018):** Sushi machen in der Nahansicht und das Restaurant planen in der Sicht schräg von oben.
Beide sind vollwertig und brauchen einander: Geld und Erfahrung kommen aus der Arbeit als Chef, wachsen kann das Restaurant nur durch Planen.
Den Schwerpunkt setzt der Spieler selbst, aber früher oder später braucht er beide Seiten. Er wechselt nahtlos, wann er möchte.

**Der Start (E-018):** eine Theke mit zwei Hockern in einem kleinen Restaurant an der Straße. Alles Weitere entsteht durch Planen, mehr Platz später vor allem durch den Wechsel in größere Restaurants (E-038, Abschnitt 3).

**Reihenfolge beim Bauen (E-010, E-011):** Zuerst kommt das Sushi-Machen, dort steckt der meiste Aufwand. Das Planen wächst danach dazu.
Einkaufszettel, Einkauf und Einräumen lockern auf. Sie bleiben kürzer und einfacher als das Sushi-Machen.

**Reihenfolge der Inhalte (E-042, bestätigt mit E-043).** So entstehen die Teile, und so lernt der Spieler sie kennen:

| Schritt | Inhalt | Stand |
|---|---|---|
| 1 | **Nigiri machen,** ohne Schneiden. Reis und Lachsscheibe liegen fertig bereit (2.4) | [V1] |
| 2 | **Bedienen,** gleich danach: Gäste bestellen Nigiri, der Spieler schiebt sie über die Theke (2.7, „Nigiri-Runde") | [V1] |
| 3 | **Maki,** mit Rollen und Schneiden (2.5). Bei M5 schneidet der Spieler zum ersten Mal mit dem Finger | [V1] |
| 4 | **Zutaten vorbereiten,** auch den Lachs in Scheiben schneiden (Abschnitt 3) | [Später] |
| 5 | **Reis zubereiten:** waschen, im Reiskocher kochen, würzen, abkühlen lassen (Abschnitt 3) | [Später] |

Bis Schritt 4 und 5 dran sind, sind alle Zutaten einfach da.

### Alle paar Sekunden: der Handgriff (2 bis 5 Sekunden) [V1]

Nahansicht an der Theke. Ein Handgriff ist eine kurze Aufgabe aus Wisch- oder Tippgesten, auf die sofort eine sichtbare Reaktion folgt.
Ein Durchgang hat vier Handgriffe beim Nigiri und sechs beim Maki.

| Sorte | Handgriffe | Dauer pro Durchgang | Ertrag (E-035) |
|---|---|---|---|
| Lachs-Nigiri | Reis formen, Fisch auflegen, andrücken, anrichten (E-042) | 12 bis 20 Sekunden | 1 Stück |
| Gurken-Maki | Noriblatt legen, Reis verteilen, Gurke legen, rollen, schneiden, anrichten | 20 bis 40 Sekunden | 8 Stücke |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Die Qualität eines Durchgangs kommt aus beidem: dem Geschick des Spielers [V1] und seiner Ausrüstung [Später].
Jeder Durchgang gelingt. Die Qualität entscheidet später über die letzten 10 Prozent von Geld und Erfahrung (E-022, Abschnitt 3) [Später].

### Alle paar Minuten: die Runde

**In der ersten Version [V1] (E-033, E-034):** Gast hoppelt herein und bestellt ein paar Stücke → der Spieler macht sie oder hat sie schon im Vorrat → er schiebt sie hinüber → der Gast freut sich, isst und hoppelt hinaus → der nächste kommt.
Das wiederholt sich ohne Ende und ohne Abschluss. Der Spieler entscheidet nach jedem Durchgang selbst, was er als Nächstes macht, für eine Bestellung oder auf Vorrat.
Zehn Durchgänge dauern rund vier bis fünf Minuten und machen rund sieben Gäste satt. Solange es nur Nigiri gibt, sind es rund drei Gäste, denn jedes Nigiri ist ein eigener Durchgang (2.7, „Nigiri-Runde").

**Im vollen Spiel an der Theke [Später], 3 bis 5 Minuten:**

1. **Zutaten vorbereiten (E-006, E-042, geplant für Phase 2, nach Nigiri, Bedienen und Maki):** Zutaten aus dem Lager holen, Lachs in Scheiben schneiden, anderes klein schneiden, später auch den Reis zubereiten, in ruhigen, einfachen Handgriffen. Das geschieht auf Vorrat und nicht bei jedem Nigiri.
2. **Sushi machen:** sechs bis zehn Durchgänge, auf Bestellung oder auf Vorrat. Der Spieler schiebt die Stücke über die Theke, die Gäste sitzen dort (E-009).
3. **Kurz ins Restaurant, Sicht schräg von oben (Phase 2):** Gästen zusehen, den Geldstand sehen, den dritten Hocker kaufen und aufstellen. Er ist der erste und zunächst einzige Kauf (E-039, Abschnitt 3). Danach wird Deko freigeschaltet. Das freie Einrichten kommt in Phase 3.
4. **Auflockerung (E-007, E-011, Phase 2), wenn der Spieler Nachschub möchte:**
   - **Einkaufszettel schreiben:** Der Spieler sieht, welche Zutaten er hat und wie viel Platz frei ist, und schreibt auf, was er haben möchte.
   - **Einkaufen:** In Phase 2 wird einfach gekauft, was auf dem Zettel steht. In Phase 4 kommt der Einkauf im Großhandel als Minispiel dazu.
   - **Einräumen:** Der Spieler räumt selbst ein, Gekühltes ins Kühlhaus, alles andere in die Vorräte. Siehe Abschnitt 3.

**Laufband (E-009, E-038, Phase 4):** Es geht nur in Restaurants, die groß genug sind, nie im ersten, und bringt mehr Gäste unter. Die Theke bleibt daneben bestehen.

**Im vollen Spiel beim Planen [Später], 3 bis 5 Minuten:**

1. **Hinsehen:** Der Chef macht langsam Sushi, Gäste essen, in größeren Restaurants erledigen Helfer ihre Arbeiten.
2. **Entscheiden:** Was hole ich als Nächstes? Im ersten Restaurant den dritten Hocker, danach Deko (E-039). In größeren Restaurants auch Möbel, Ausrüstung, Platz im Kühlhaus (V), weitere Plätze für Gäste oder den nächsten Helfer.
3. **Umsetzen:** kaufen, aufstellen, umräumen, die Speisekarte ändern (V).
4. **Wirkung an der Theke erleben:** Ein neuer Gast setzt sich, ein neues Messer liegt bereit, eine lästige Arbeit ist abgegeben.

Reicht das Geld noch nicht, geht der Spieler zurück an die Theke. Dort verdient er es viel schneller. Der Chef allein schafft am Anfang in derselben Zeit nur rund ein Zehntel.

**Nahtloser Wechsel (E-012, E-015) [Später, ab der Sicht schräg von oben, Phase 2]:**

- Ein Tipp genügt, in beide Richtungen, jederzeit, auch mitten in einem Durchgang. Es gibt keine Nachfrage und keinen Ladebildschirm.
- Die Kamera fährt in 0,8 Sekunden von einer Sicht in die andere. Es ist sichtbar derselbe Raum mit denselben Gästen, demselben Vorrat und demselben angefangenen Sushi.
- Eine laufende Geste gilt als abgesetzt. Alles Erreichte bleibt.
- Kein Gast wird ungeduldig, in keiner Sicht.

**Was weiterläuft, wenn der Spieler nicht selbst Hand anlegt [Später]:**

| Lage | Chef | Andere Helfer (erst in größeren Restaurants, E-038) |
|---|---|---|
| Spieler steht an der Theke | ruht, denn der Spieler ist selbst der Chef | arbeiten weiter (V) |
| Spieler plant, Spiel ist offen | arbeitet langsam, beginnt auch neue Durchgänge und füllt den Vorrat | arbeiten weiter |
| Spiel ist geschlossen | steht still. Langfristig vielleicht mit 5 bis 10 Prozent | wie der Chef |

Die Tabelle gilt für das Restaurant, in dem der Spieler gerade ist. Im Endgame arbeitet in jedem anderen ein eingestellter Chef weiter (E-038).
Die Regeln dazu stehen in Abschnitt 3, „Automatik".

### Über eine Sitzung: der Besuch im Restaurant

**In der ersten Version [V1]:** rund fünf Minuten, so lange der Spieler mag. Es gibt kein Sitzungsziel.

**Im vollen Spiel [Später], 10 bis 15 Minuten:** etwa drei Runden, an der Theke und beim Planen. Wie viel wovon, entscheidet der Spieler. Danach hat der Spieler mindestens zwei dieser drei Dinge erlebt:
einen Stufenaufstieg über die Erfahrungsleiste, etwas Neues für den Laden (Deko, in größeren Restaurants auch Möbel oder Ausrüstung), einen Fortschritt beim größeren Ziel, etwa dem nächsten Restaurant oder, in größeren Restaurants, dem nächsten Helfer.

Aufhören geht jederzeit, auch mitten in einem Durchgang. Nichts geht verloren [V1].

### Wie die Ebenen ineinandergreifen [Später]

Saubere Handgriffe → schöneres Sushi → etwas mehr Geld und Erfahrung → bessere Ausrüstung, neue Rezepte, schöneres Restaurant
→ neue und schönere Handgriffe.

**So treiben die beiden Seiten einander an (E-018):**

| An der Theke entsteht | Beim Planen wird daraus | Das bringt an die Theke zurück |
|---|---|---|
| Geld aus Sushi | mehr Plätze: zuerst der dritte Hocker (E-039), weitere Hocker und Tische in größeren Restaurants (E-038) | mehr Gäste, mehr Bestellungen zur Auswahl, mehr Einnahmen |
| Geld aus Sushi | bessere Ausrüstung | schöneres Sushi, etwas mehr Geld und Erfahrung je Stück |
| Geld aus Sushi | in größeren Restaurants Ausbau des Lagers (V) und Personal | weniger Nebenarbeit, mehr Zeit für das, was der Spieler gern macht |
| Erfahrung aus Sushi | neue Rezepte, neue Dinge zum Kaufen, vielleicht das nächste Restaurant (E-038) | neue Handgriffe, Abwechslung, mehr Platz |

Ohne eigene Arbeit an der Theke kommen Geld und Erfahrung nur sehr langsam, ohne Planen bleibt es bei der kleinen Theke. Das ist ein Anreiz und keine Strafe: Es drängt nie, und nichts geht verloren.

**Antrieb ohne Druck:** Der Spieler arbeitet auf etwas hin, nie gegen einen Verlust an. Vier feste Regeln:

1. Geld sinkt nur, wenn der Spieler selbst etwas kauft oder einen Helfer mit seinem Einkaufszettel losschickt. Es gibt keine laufende Miete, auch nicht für gemietete Restaurants (V, Abschnitt 3), keine Löhne, keine Strafen. Personal und Upgrades werden einmal gekauft (E-016, endgültig entschieden wird im Balancing).
2. Weder Zutaten noch fertige Stücke verderben.
3. Einfache Zutaten gibt es auch ohne Geld, damit niemand feststeckt (Annahme des Teams).
4. Erfahrung, Stufen und Freigeschaltetes gehen nie verloren.

## 2. Mechaniken

Dieser Abschnitt beschreibt nur die erste spielbare Version [V1]. Zutaten sind darin unbegrenzt vorhanden und fertig vorbereitet (E-042).
Welche Regel woher kommt und was später folgt, steht gesammelt in 2.9.

### 2.1 Maße und Koordinaten

- **%B** ist ein Prozent der Bildschirmbreite. Alle Größen und Toleranzen stehen in %B, auch senkrechte.
- **%H** ist ein Prozent der Bildschirmhöhe.
- Die **Arbeitsfläche** ist 100 %B breit und 88 %B hoch. Ihre Unterkante liegt 8 %H über dem unteren Bildschirmrand.
- Positionen (x, y) zählen in %B ab der Mitte der Arbeitsfläche. x wächst nach rechts, y nach oben.
- Die Maße gelten auf dem Bildschirm, so wie der Spieler die Gegenstände sieht. Bei allem, was auf der Arbeitsfläche liegt, ist damit die Oberseite gemeint. Dass die Kamera schräg schaut, gleicht die Ansicht aus ([Entscheidung 0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md)), am Design ändert das nichts.
- Der Untergrund der Arbeitsfläche ist der Lack der Theke. Nur bei M5 liegt ein Schneidebrett darauf, später auch beim Vorbereiten, siehe Abschnitt 5, „Untergrund".

### 2.2 Regeln für alle Handgriffe

**Zweck:** Jeder Handgriff soll sich wie echte Handarbeit anfühlen und nie bestrafen.

**Grundsatz (E-006):** Reihenfolge und Handgriffe folgen der echten Zubereitung. Jeder Handgriff ist eine einfache, verzeihende Geste.
Nichts ist hakelig oder kompliziert. Das Sushi-Machen ist meditativ und akkurat: Das Werkstück reagiert sofort und genau auf den Finger (E-010).
Das gilt für alle jetzigen und alle künftigen Handgriffe.

1. Die Handgriffe eines Durchgangs haben eine feste Reihenfolge. Es ist immer genau einer aktiv.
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
Beim ersten Durchgang jeder Sorte erscheint sie sofort zu Beginn jedes Handgriffs, danach nur, wenn 4 Sekunden lang kein Finger aufliegt.
Sie verschwindet, sobald ein Finger aufsetzt. Hilfe zu sehen hat keinen Einfluss auf die Note.
Was sie zwischen zwei Durchgängen zeigt, steht in 2.7.

### 2.3 Drei wiederkehrende Gesten

**Ablegen** (Fisch auflegen, Noriblatt legen, anrichten)

- Der Spieler setzt den Finger höchstens 14 %B neben der Mitte des Gegenstands auf und zieht ihn.
- Der Gegenstand schwebt beim Ziehen mit seiner Mitte 10 %B über dem Finger, damit der Daumen ihn nicht verdeckt. Er gleitet beim Aufnehmen in 0,1 Sekunden dorthin.
- Am Ziel liegt ein heller Umriss.
- Gemessen wird beim Loslassen: Abstand der Mitte des Gegenstands zur Zielmitte.
- Bis 20 %B Abstand gilt der Handgriff als erledigt. Darüber bleibt der Gegenstand liegen, wo er losgelassen wurde, und kann neu aufgenommen werden. Außerhalb der Arbeitsfläche losgelassen, gleitet er an den nächsten Rand der Arbeitsfläche.
- Bei „Sauber" rückt der Gegenstand in 0,1 Sekunden genau in die Zielmitte. Sonst bleibt er sichtbar versetzt liegen.

**Linie folgen** (Gurke legen, Maki schneiden, später Lachs schneiden)

- Eine gestrichelte Linie zeigt den Weg. Beide Richtungen sind erlaubt.
- Der Spieler setzt höchstens 15 %B neben der Linie auf. Das Ergebnis (Schnitt oder Gurke) entsteht direkt unter dem Finger.
- Gemessen wird der mittlere Abstand zwischen Fingerweg und Linie, quer zur Linie, auf der jeweiligen Messstrecke. Abstände über 15 %B zählen als 15 %B.
- Läuft der Finger zurück, zählt für jede Stelle nur der erste Durchlauf.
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

Ein Durchgang ergibt immer 1 Nigiri aus einer Scheibe Lachs (E-035). Es wird groß dargestellt.

**Geschnitten wird dabei nicht (E-042):** Reis und Lachsscheibe liegen fertig bereit. Ein Durchgang hat vier Handgriffe, N2 bis N5.
Die Zählung beginnt bei N2, damit alle Verweise auf N2 bis N5 gültig bleiben. N1 ist weiter der Name für das Schneiden des Lachses. Es gehört jetzt zur Zutatenvorbereitung [Später] und steht in Abschnitt 3.

**Anfang des Durchgangs (V):** Der Spieler tippt auf „Nigiri machen". Im Übergang von 0,4 Sekunden gleitet der Vorrat aus dem Bild, das lockere Reishäufchen kommt von links und die fertige Lachsscheibe von rechts. Danach liegt der Reis mit seiner Führung in der Mitte und die Scheibe davor, schon an ihrem Platz für N3.

**Daran sieht man, dass die Zutaten einfach da sind (V):** Während eines Nigiri-Durchgangs stehen am linken Rand eine Schale Reis, Mitte (−39, 18), 18 im Durchmesser, und am rechten Rand ein Stapel Lachsscheiben, Mitte (39, 18), 16 breit und 34 hoch.
- Reishäufchen und Scheibe kommen sichtbar von dort. Schale und Stapel werden nie leerer.
- Beides ist nur Anblick: Es reagiert nicht auf den Finger, sperrt keine Geste und gleitet am Ende des Durchgangs mit hinaus.
- Fehlen die beiden Modelle noch, kommen Reis und Scheibe vom Bildrand. An den Handgriffen ändert das nichts.

**N2 Reis formen** (kreisen)
- Aufbau: lockeres Reishäufchen, Mitte (0, 0). Darum eine Ellipse als Führung, 44 breit, 34 hoch. Davor liegt die Lachsscheibe bei (0, −30) (V). Sie reagiert hier noch nicht auf den Finger, der Spieler darf auch über ihr kreisen.
- Geste: mit dem Finger zwei Runden um die Mitte des Reises kreisen. Der Finger darf überall in der Arbeitsfläche aufsetzen, der Kreis darf klein oder groß sein. Richtung frei, Richtungswechsel und Absetzen erlaubt.
- Zählweise: Gezählt wird der Winkel, um den sich der Finger um die Mitte (0, 0) bewegt. Beide Richtungen zählen als Fortschritt, nichts wird abgezogen. Nötig sind insgesamt 720 Grad, also zwei Runden. Auch Kreise neben der Mitte bringen Fortschritt, nur weniger. Ein Kreis muss nicht geschlossen sein.
- Nicht gezählt und nicht gemessen wird, solange der Finger näher als 3 %B an der Mitte oder außerhalb der Arbeitsfläche ist, denn dort ist der Winkel nicht sinnvoll. Kommt der Finger zurück, zählt es ab dieser Stelle weiter.
- Messung: Abstand zwischen Finger und Ellipse auf der Geraden durch die Mitte, gemittelt über den ganzen gezählten Fingerweg. Abstände über 15 %B zählen als 15 %B. Der Abstand bestimmt nur die Note, nie den Fortschritt.
- Noten: Sauber bis 5 %B, Ordentlich bis 10 %B, sonst Eigenwillig.
- Sofort: Der Reis dreht sich mit dem Finger und wird im selben Maß kompakter, von locker bei 0 Grad bis fertig bei 720 Grad.
- Erledigt bei 720 Grad: fertiger Reisballen, 32 breit, 16 hoch. Je nach Note glatt, leicht uneben oder knubbelig.

**N3 Fisch auflegen** (Ablegen)
- Aufbau: Reisballen bei (0, 10), Fischscheibe (34 breit, 16 hoch) bei (0, −30), wo sie seit N2 liegt. Ziel: (0, 10).
- Sofort: Die Scheibe schwebt mit, ihr Schatten fällt auf den Reis.
- Erledigt: Die Scheibe sinkt ab und schmiegt sich an den Reis.

**N4 Andrücken** (Tippen)
- Aufbau: Nigiri bei (0, 0). Zwei Markierungen bei (−10, 0) und (10, 0), wie zwei Finger, die den Fisch andrücken.
- Geste: jede Markierung einmal antippen, Reihenfolge frei. Welcher Tipp zählt, steht in 2.3.
- Sofort: Der Fisch gibt unter jedem Tipp nach und federt in 0,2 Sekunden zurück. Zählt der Tipp, verschwindet die Markierung. Tipps auf schon Gedrücktes federn nur.
- Erledigt nach dem zweiten gezählten Tipp. Note aus dem Mittel der zwei Abstände.

**N5 Anrichten** (Ablegen)
- Aufbau: Teller, Durchmesser 44, bei (0, 16). Nigiri bei (0, −26). Ziel: (0, 16).
- Erledigt: Das Nigiri setzt mit leisem Klacken auf, der Teller schwingt einmal nach. Danach kommen die Blüten (2.6) und der Weg in den Vorrat (2.7).

### 2.5 Gurken-Maki

Ein Durchgang ergibt eine Rolle, und aus der Rolle werden immer 8 Maki (E-035). M1 bis M4 macht der Spieler einmal je Rolle. Die Gurke liegt fertig in Streifen bereit.
Das Maki kommt nach der Nigiri-Runde (E-042). Es ist aufwendiger, und bei M5 schneidet der Spieler zum ersten Mal mit dem Finger.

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

**M5 Schneiden** (Linie folgen, dreimal halbieren)

Die Rolle wird halbiert, die Teile werden wieder halbiert, bis es 8 Stücke sind (E-035). Das sind genau drei Schnitte (E-037): einer durch die ganze Rolle, einer durch beide Hälften, einer durch alle vier Viertel. Dafür legen sich die Teile zwischen den Schnitten von selbst hintereinander, sodass jeder Wisch alle zugleich trifft.

- Aufbau: Im Übergang gleitet das Schneidebrett von links unter die Rolle, und die Sicht rückt auf das 1,2-Fache heran. So erscheint die Rolle, die so breit ist wie das Noriblatt (60), 72 breit und 14 hoch, bei (0, 0). Das Brett erscheint rund 86 breit und 58 hoch.
- **Lage des Bretts (V):** Mitte (0, −7), bei allen drei Schnitten. Rolle, Teile, Linien und Messstrecken bleiben um (0, 0), wie in der Tabelle. Grund: Die Teile sind hoch, und die Kamera schaut schräg. Läge das Brett auch bei (0, 0), ragte das vorderste Viertel rund 5,6 Einheiten über die vordere Brettkante (Rechnung zu [Entscheidung 0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md)).

| Schnitt | Was daliegt | Mitten der Teile | Linie (senkrecht, x = 0) | Messstrecke | Danach |
|---|---|---|---|---|---|
| 1 | die ganze Rolle, 72 breit, 14 hoch | (0, 0) | von y = 17 bis −17 | y = 7 bis −7 | 2 Hälften |
| 2 | zwei Hälften, je 36 breit, 14 hoch | (0, 7) und (0, −7) | von y = 24 bis −24 | y = 14 bis −14 | 4 Viertel |
| 3 | vier Viertel, je 18 breit, 14 hoch | (0, 21), (0, 7), (0, −7) und (0, −21) | von y = 38 bis −38 | y = 28 bis −28 | 8 Stücke, je 9 breit |

- Geste: je Schnitt einmal senkrecht über alles wischen, was daliegt. Die Linie liegt immer in der Mitte, sie wird nur länger. So bleibt die Bewegung jedes Mal dieselbe. Absetzen und Weitermachen ist wie bei jeder Linie erlaubt (2.3).
- Die Teile liegen dicht an dicht, ohne Lücke. Alle vier Viertel zusammen sind 56 hoch und stehen vorn und hinten mit mindestens 1 %B Rand auf dem Brett, weil es 7 %B tiefer liegt (V). Die Oberseite des hintersten Viertels erscheint im Bild trotzdem über der hinteren Brettkante, denn das Teil ist hoch. Das ist kein Fehler.
- Sofort: Das Messer folgt dem Finger, die Teile rücken nach jedem Schnitt 1 %B auseinander, je zur Hälfte nach links und rechts.
- **Zwischen zwei Schnitten** liegen 0,4 Sekunden, für sie gilt Regel 5 aus 2.2. In dieser Zeit ordnen sich die Teile von selbst, der Spieler muss nichts umlegen:
  - Immer erst nach hinten oder vorn (0,2 Sekunden), dann zur Mitte (0,2 Sekunden). So schiebt sich kein Teil durch ein anderes.
  - Nach Schnitt 1: die rechte Hälfte nach hinten, die linke nach vorn, dann beide zur Mitte auf (0, 7) und (0, −7).
  - Nach Schnitt 2: das hintere rechte Viertel ganz nach hinten, das vordere rechte ganz nach vorn, die beiden linken warten. Dann alle zur Mitte, die rechten auf (0, 21) und (0, −21), die linken auf (0, 7) und (0, −7).
- Erledigt nach dem dritten Schnitt. Eine einzige Note für den ganzen Handgriff, aus dem einfachen Mittel der drei Schnittwerte. Jeder Schnitt zählt gleich viel, auch wenn die Strecken verschieden lang sind. Die Grenzwerte bleiben die für Schnitte.
- Es werden immer genau 8 Stücke, auch bei krummen Schnitten. Kein Stück geht verloren.
- Übergang zu M6: Die Stücke gleiten vom Brett auf den Lack, das Brett gleitet leer nach links aus dem Bild, die Sicht rückt zurück.
- *Datendateien ziehen nach.*

**M6 Anrichten** (Ablegen)
- Aufbau: Die acht Stücke kippen im Übergang auf die Schnittfläche und bilden eine Gruppe wie eine Blüte: eins in der Mitte, sieben ringsum, jedes 11 im Durchmesser, zusammen 36 breit und 36 hoch, bei (0, −26) (V). Teller, Durchmesser 44, bei (0, 16). Ziel: (0, 16).
- Der Spieler zieht die ganze Gruppe auf einmal.
- Erledigt wie N5.

### 2.6 Qualität

**Zweck:** Geschick wird sichtbar belohnt, Ungeschick kostet nichts.

**Bewertet wird der Durchgang.** Jedes Stück daraus trägt dessen Qualität: das Nigiri seine eigene, alle 8 Maki die ihrer Rolle (V).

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

| Durchgang | Noten | Rechnung | Ergebnis |
|---|---|---|---|
| Nigiri | 3 Sauber, 1 Ordentlich | 375 / 4 = 93,75 | 94, Prachtstück |
| Nigiri | 2 Sauber, 1 Ordentlich, 1 Eigenwillig | 325 / 4 = 81,25 | 81, Schöner Teller |
| Maki | 3 Sauber, 3 Ordentlich | 525 / 6 = 87,5 | 88, Schöner Teller |
| Maki | 6 Eigenwillig | 300 / 6 | 50, Hausgemacht |

**Folge aus E-042:** Das Nigiri hat vier statt fünf Handgriffe, jeder zählt also ein Viertel statt ein Fünftel.
- 3 Blüten gibt es, wenn mindestens drei Handgriffe „Sauber" sind und der vierte mindestens „Ordentlich".
- Drei „Ordentlich" und ein „Eigenwillig" ergeben 275 / 4 = 68,75, gerundet 69, also knapp 1 Blüte. Mit fünf Handgriffen glich ein weiteres „Ordentlich" das noch aus. Die Grenzen der Stufen bleiben vorerst, was bei Bedarf zu ändern ist, steht in Abschnitt 6.

**Anzeige:** Nach dem letzten Handgriff erscheinen die Blüten nacheinander über dem Teller, alle 0,3 Sekunden eine, darunter der Name der Stufe.
Die Zahl wird nicht gezeigt. Nicht erreichte Blüten werden nicht als Lücken gezeigt. Im Vorrat zeigen die Stücke keine Blüten (V).

**Qualität einer Bestellung (V):** Durchschnitt aller Stücke, die der Gast bekommen hat, kaufmännisch gerundet. Danach richtet sich nur, wie er sich freut (2.7), nach denselben Stufen.
Beispiel: 2 Nigiri mit 94 und 81, dazu 2 Maki mit je 88, sind 351 / 4 = 87,75, gerundet 88, also 2 Blüten.

### 2.7 Vorrat, Gäste und Bestellungen

**Zweck:** Jedes Stück hat jemanden, der sich darauf freut. Der Spieler bestimmt, was er wann macht, und darf in Ruhe vorarbeiten.

Beschrieben ist hier der volle Stand mit beiden Sorten. Was gilt, solange es nur Nigiri gibt, steht am Ende von 2.7 unter „Nigiri-Runde".

**Leitgedanke (E-037):** Sich einen kleinen Vorrat aufzubauen und daraus zu bedienen soll sich befriedigend anfühlen. Die Handgriffe bleiben realistisch, beim Vorrat geht der Spaß vor. Kleine Portionen passen dazu, denn Tiere essen keine Menschenportionen.
Der Stakeholder: „ich will es realistisch aber es wurde mehr Spaß machen sich einen kleinen Vorrat zu bauen und aus dem dann zu bedienen, das könnte sehr befriedigend sein."

#### Vorrat [V1, E-034, E-037]

- Fertige Stücke kommen immer zuerst in den Vorrat, auch wenn schon jemand darauf wartet. Serviert wird nur von dort.
- Der Spieler darf jederzeit vorarbeiten, auch ohne Bestellung und ohne Gast. Was übrig ist, bleibt liegen.
- **Nichts verdirbt.** Stücke bleiben unbegrenzt liegen, verlieren keine Qualität und werden nie weggeräumt.
- **Ort (V):** zwei Vorratsbretter auf der Theke, links Nigiri, rechts Maki. Zu sehen sind sie zwischen zwei Durchgängen. Beginnt ein Durchgang, gleiten sie im Übergang von 0,4 Sekunden seitlich aus dem Bild, jedes zu seiner Seite. So bleibt die Arbeitsfläche frei. Maße stehen in Abschnitt 5.
- **Platz (E-037, Startwert):** 6 Nigiri und 16 Maki, also zwei Rollen. Jede Sorte hat ihren eigenen Platz, keine nimmt der anderen etwas weg.
- **Größe der Stücke im Vorrat und beim Gast (V):** Nigiri 14 breit und 7 hoch, Maki 6 im Durchmesser.

**In den Vorrat [V1] (V):** 1 Sekunde nach der letzten Blüte gleiten die Stücke von selbst in 0,6 Sekunden vom Teller auf ihr Brett und schrumpfen dabei. Gleichzeitig gleiten die Bretter herein und der leere Teller hinaus. Ab dann nimmt das Spiel wieder Eingaben an.

**Voller Vorrat (V):** Ein Durchgang beginnt nur, wenn alle seine Stücke Platz haben: Nigiri bei höchstens 5 liegenden, Maki bei höchstens 8.
- Sonst steht auf dem Knopf „Brett ist voll", und er ist blasser. Ein Tipp darauf lässt nur das Brett einmal wippen. Kein Fehlerton, nichts wird weggeworfen.
- Festsitzen kann niemand: Voll heißt, dass genug daliegt, um mindestens einen Gast ganz mit dieser Sorte zu versorgen. Mit dem Servieren wird wieder Platz. Möchte sie gerade keiner, macht der Spieler die andere Sorte oder wartet auf den nächsten Gast.

#### Einen Durchgang beginnen [V1] (V)

- Unter jedem Vorratsbrett liegt ein Knopf: „Nigiri machen" und „Maki machen". Ein Tipp genügt, der erste Handgriff beginnt nach 0,4 Sekunden.
- Der Durchgang gehört zu keiner Bestellung. Der Spieler wählt die Sorte frei.
- Ein begonnener Durchgang wird zu Ende gemacht. Während der Arbeit sind Karten, Vorratsbretter und Knöpfe ausgeblendet, die Sprechblasen der Gäste bleiben zu sehen.

#### Bestellung [V1, E-033, E-034]

- An der Theke stehen 2 Hocker: links und rechts (E-018). Ein Hocker ist ein Platz.
- Ein Gast bestellt Stückzahlen, eine Sorte oder beide gemischt, zum Beispiel 2 Maki und 2 Nigiri. Die Anzahl ist zufällig.
- **Größe (E-037, Startwert):** zusammen 2 bis 6 Stücke. Ein Gast isst also immer mehr als eins.
- **Diese 12 Bestellungen gibt es (V), alle gleich wahrscheinlich:**

| Art | Nigiri | Maki | Ergibt | Anteil |
|---|---|---|---|---|
| Gemischt | 1 oder 2 | 2, 3 oder 4 | 6 Bestellungen: 1+2, 1+3, 1+4, 2+2, 2+3, 2+4 | 6 von 12 |
| Nur Maki | keine | 2, 3, 4, 5 oder 6 | 5 Bestellungen | 5 von 12 |
| Nur Nigiri | 2 | keine | 1 Bestellung | 1 von 12 |

- Wie daraus gewählt wird, steht unten unter „Zufall".
- Im Mittel sind das rund 1 Nigiri und 3 Maki je Gast, also rund 25 bis 40 Sekunden Arbeit. Nigiri wird bewusst seltener verlangt, denn jedes einzelne braucht einen eigenen Durchgang. So kommen auf eine Rolle zwei bis drei Nigiri, und die Handgriffe wechseln sich ab.
- Zwei Bestellungen, die nacheinander entstehen, sind nie genau gleich (V).
- **Die ersten beiden Bestellungen sind fest (V):** zuerst 2 Nigiri für die Katze, dann 2 Maki für den Frosch. So lernt der Spieler zuerst eine Sorte und dann die andere, und nach der ersten Rolle bleiben 6 Maki übrig: Er sieht von selbst, wozu der Vorrat gut ist.
- Die Bestellung steht in dem Moment fest, in dem der Gast sitzt, und ändert sich danach nicht mehr. Dann erscheinen über ihm die Sprechblase und in der Arbeitsfläche seine Bestellkarte.
- Karte und Sprechblase zeigen je Sorte ein Bild und die Zahl der Stücke, die **noch fehlen**. Hat der Gast alles von einer Sorte, steht auf der Karte dort ein Häkchen, in der Sprechblase entfällt die Zeile.
- Gäste warten unbegrenzt. Sie zeigen nie Ungeduld, haben keine Warteanzeige und gehen nie ohne ihr Sushi.

#### Servieren aus dem Vorrat [V1, E-034]

**Ein Schub = alle Stücke einer Sorte, die dem Gast noch fehlen (V).** Für 2 Maki und 2 Nigiri schiebt der Spieler also zweimal.

1. Er setzt den Finger irgendwo auf ein Vorratsbrett. So viele Stücke, wie dem Gast fehlen, heben sich und schweben als Gruppe 10 %B über dem Finger. Zuerst gehen die, die am längsten liegen.
2. Er schiebt sie nach oben zum Gast und lässt los. Es genügen 12 %B nach oben, gemessen vom Aufsetzen bis zum Loslassen.
3. Die Stücke gleiten in 0,6 Sekunden auf das Servierbrett des Gasts. Mit der Ankunft gelten sie als serviert.

- **Wer bekommt sie?** Fehlt die Sorte nur einem Gast, bekommt er sie immer, egal wohin der Spieler schiebt. Fehlt sie beiden, entscheidet die Seite, auf der der Finger gerade ist: x unter 0 links, x über 0 rechts, bei genau 0 bleibt es beim bisherigen. Die Sprechblase des Gasts leuchtet, solange die Stücke zu ihm unterwegs sind. Wechselt der Finger die Seite, passt sich die Zahl der schwebenden Stücke in 0,1 Sekunden an.
- **Falsches Servieren ist nicht möglich.** Niemand bekommt mehr oder etwas anderes, als er bestellt hat.
- **Zu kurz geschoben:** Die Stücke gleiten in 0,2 Sekunden zurück aufs Brett.
- **Sorte gerade nicht gefragt:** Das vorderste Stück wippt einmal, sonst passiert nichts.
- **Servieren in Teilen (E-037):** Reicht der Vorrat nicht, bekommt der Gast, was da ist, und fängt gleich an zu essen. Karte und Sprechblase zeigen, was noch fehlt, und er freut sich in Ruhe auf den Rest. Der Spieler muss nichts zurückhalten.
- Ab dem Loslassen zählen die Stücke für diesen Gast. Ein schneller zweiter Schub gibt ihm also nichts doppelt.
- **Bedient** ist eine Bestellung, wenn das letzte bestellte Stück angekommen ist. Dann verschwindet die Karte samt Sprechblase, und der Gästezähler steigt um 1. Geld und Erfahrung gibt es in dieser Version nicht.
- Diese Geste wird nicht bewertet.

**Das Servierbrett (V)** ersetzt den bisher geplanten kleinen Teller von 18 %B, auf dem 6 Stücke keinen Platz hätten.
- 30 breit und 16 hoch, direkt vor dem Gast, bei dessen x-Position. Die Hinterkante schließt mit der Theke ab, es steht auf Höhe der Holzleiste.
- Kein Teil liegt unter y = 38. So berührt es weder die Bambusmatte (bis y = 36) noch den Anrichte-Teller (bis y = 38). Zwischen den beiden Servierbrettern bleiben 10 %B Luft.
- Anordnung: Nigiri links, höchstens 2 hintereinander. Maki rechts, zwei Reihen mit je höchstens 3. Die größte gemischte Bestellung (2 Nigiri, 4 Maki) braucht 28 in der Breite.
- Es liegt da, sobald der Gast sitzt, und verschwindet, sobald er aufsteht.

**Hilfe-Hand zwischen zwei Durchgängen (V):** Liegt etwas im Vorrat, das einem Gast fehlt, macht sie das Hinüberschieben vor. Sonst tippt sie auf den Knopf der Sorte, die dem am längsten sitzenden Gast fehlt, bei zwei Sorten auf Nigiri. Fehlt niemandem etwas, erscheint sie nicht.
Beim ersten Gast und beim ersten Schub erscheint sie sofort, danach nach 4 Sekunden ohne Finger (2.2).

#### Direkt am Tresen [V1, E-032]

- Die Gäste sitzen unmittelbar hinter der Theke, dem Spieler gegenüber, und schauen ihn an. Zwischen Gast und Theke ist kein freier Boden zu sehen.
- Der Hocker bleibt der Platz des Gasts und steht immer da, auch wenn er leer ist. In der Nahansicht darf die Theke ihn ganz verdecken. Zu sehen ist er in der Sicht schräg von oben [Später].
- Einen freien Platz erkennt der Spieler daran, dass dort kein Gast sitzt. Mehr Hinweis braucht es nicht, denn er muss mit einem freien Platz nichts tun.

#### Ablauf [V1]

1. Beim allerersten Start sitzt noch niemand (E-033). 0,5 Sekunden nach dem ersten Bild tritt die Katze durch den Eingang, nach 3 Sekunden sitzt sie links und bestellt. Die Knöpfe gehen sofort, der Spieler darf schon vorher anfangen.
2. 1 Sekunde nachdem das allererste Stück serviert ist, tritt der Frosch für den rechten Hocker ein. Die Bestellung der Katze muss dafür noch nicht vollständig sein.
   Grund: So hat der Spieler am Anfang nur eine Bestellung vor sich und lernt in Ruhe.
3. Für beide Hocker gilt: Wird ein Platz frei, tritt nach 1 Sekunde der nächste Gast für diesen Platz durch den Eingang.

**Vorstufe ab Sprint 2: der reine Auftritt (E-036).** Solange es noch keine Bestellungen gibt, hoppeln beide Gäste gleich beim Öffnen herein und setzen sich. Der Frosch wartet dann nicht auf ein Servieren.

| Zeit nach dem ersten Bild | Was der Spieler sieht |
|---|---|
| 0 Sekunden | die leere Theke, niemand sitzt |
| 0,5 Sekunden | die Katze tritt durch den Eingang |
| 1,5 Sekunden | der Frosch tritt durch den Eingang, 1 Sekunde nach der Katze (Mindestabstand im Eingang) |
| 2,5 bis 3 Sekunden | die Katze hüpft links auf ihren Hocker |
| 3,5 bis 4 Sekunden | der Frosch hüpft rechts auf seinen Hocker. Ab 4 Sekunden sitzen beide |

- Weg, Hüpfer und Gangart sind dieselben wie im vollen Spiel (unten). Es gibt weder Sprechblase noch Karte, und niemand steht wieder auf.
- Der Auftritt kommt bei jedem neuen Öffnen. Nach einem App-Wechsel ohne Neuladen geht er an derselben Stelle weiter. Wer schon saß, bleibt sitzen.
- Er sperrt keine Eingabe: Kommt in dieser Zeit schon ein Handgriff dazu, darf der Spieler sofort anfangen.
- Mit den Bestellungen endet die Vorstufe. Dann gelten Schritt 1 bis 3 und nach dem Schließen die Regeln aus 2.8.

#### Hereinkommen und Hinsetzen [V1, E-032, E-033]

| Schritt | Was der Spieler sieht | Dauer |
|---|---|---|
| Hereinkommen | Der Gast erscheint im Eingang und geht zu seinem Hocker | 2 Sekunden |
| Hinsetzen | Er hüpft auf den Hocker und wendet sich dem Spieler zu | 0,5 Sekunden |
| Bestellen | Sprechblase und Bestellkarte erscheinen | sofort |

- Es gibt einen Eingang für alle Gäste. Kein Gast erscheint aus dem Nichts auf seinem Hocker, auch nicht der erste.
- Der Platz ist vergeben, sobald der Gast im Eingang steht. Jeder geht genau zu seinem Hocker.
- Der Weg dauert zu jedem Hocker gleich lang, auch wenn einer weiter vom Eingang entfernt ist.
- Er führt hinter den Hockern entlang, nie zwischen Theke und einem sitzenden Gast hindurch.
- Solange ein Gast unterwegs ist, hat er weder Sprechblase noch Karte.
- Das Kommen und Gehen läuft nebenher. Es unterbricht keinen Handgriff, sperrt keine Eingabe und ruft nicht nach Aufmerksamkeit.
- **Zwei Gäste zugleich unterwegs** kommt mit dem Vorrat öfter vor. Im Eingang steht trotzdem immer nur einer: Zwischen zwei Gästen dort liegt mindestens 1 Sekunde (V). Würde es enger, bleibt der Gehende so lange sitzen, oder der Kommende tritt so viel später ein. Vorrang hat, wer zuerst losgegangen ist, bei gleicher Zeit der linke Platz.

**Gangart [V1, E-032]:** Gäste hoppeln. Ein Schritt dauert 0,5 Sekunden, der Weg zum Hocker hat also 4 Schritte. Der Schrittrhythmus ist immer gleich: gemütlich und freundlich, nie eilig, niemand rennt.
Wie das aussieht (lang und kurz ziehen im Schrittrhythmus), steht in der Stilvorgabe.

#### Welches Tier sich setzt (E-005)

| Hocker | Tier | Modell | Kommt zum ersten Mal | Erste Bestellung |
|---|---|---|---|---|
| 1, links | Katze | `gast-katze` | tritt 0,5 Sekunden nach dem ersten Bild ein, sitzt nach 3 Sekunden | 2 Lachs-Nigiri |
| 2, rechts | Frosch | `gast-frosch` | tritt 1 Sekunde nach dem allerersten Servieren ein, sitzt nach 3,5 Sekunden | 2 Gurken-Maki, in der Nigiri-Runde 3 Lachs-Nigiri (V) |

- Jeder Hocker behält sein Tier: Links setzt sich immer eine Katze, rechts immer ein Frosch. So sitzen nie zwei gleiche Tiere nebeneinander.
- Die Zuordnung folgt der Reihenfolge der Liste: Hocker 1 bekommt die erste Tierart, Hocker 2 die zweite. Gibt es mehr Hocker als Arten, beginnt die Liste von vorn.
- Das Tier bestimmt nicht, was bestellt wird. Nach den ersten beiden Bestellungen entscheidet der Zufall.
- Nach einer Unterbrechung sitzt dasselbe Tier am selben Platz. War es gerade unterwegs, geht es an derselben Stelle weiter (2.8).

#### Essen, freuen, gehen [V1, E-033]

- **Essen (E-037):** Der Gast isst, was ihm hinübergereicht wird. Er beginnt, sobald das erste Stück auf seinem Servierbrett liegt, auch wenn der Rest noch fehlt. Er isst eins nach dem anderen, 3 Sekunden je Stück (V). Das Stück verschwindet, wenn er damit fertig ist. Ist das Brett leer und fehlt noch etwas, sitzt er zufrieden da und wartet.
- **Freuen:** Ist die Bestellung bedient, reagiert er 1,5 Sekunden lang, immer erfreut: bei 1 Blüte lächelt er, bei 2 Blüten nickt er und strahlt, bei 3 Blüten hüpft er und 5 Herzen steigen auf. Die Blüten kommen aus der Qualität der Bestellung (2.6). Das Essen macht so lange Pause und geht danach weiter. Bei einem Teil der Bestellung lächelt er nur kurz und isst.
- **Gehen, 2,5 Sekunden:** Ist die Bestellung bedient und alles aufgegessen, winkt er 0,5 Sekunden (V) und hoppelt dann in 2 Sekunden auf demselben Weg durch den Eingang hinaus (E-033). Er geht satt und zufrieden. Ist er draußen, ist der Platz frei.

| Wert | Zahl |
|---|---|
| Hocker | 2 |
| Platz im Vorrat | 6 Nigiri, 16 Maki |
| Stücke je Bestellung | 2 bis 6 |
| Stücke je Durchgang | 1 Nigiri, 8 Maki |
| Teller bleibt nach der letzten Blüte stehen (V) | 1 Sekunde |
| Weg in den Vorrat, Weg zum Gast | je 0,6 Sekunden |
| Erster Gast tritt ein, nach dem ersten Bild (V) | 0,5 Sekunden |
| Zweiter Gast tritt ein, nach dem allerersten Servieren (in der Vorstufe: nach dem ersten Gast) | 1 Sekunde |
| Nächster Gast tritt ein, nach Freiwerden | 1 Sekunde |
| Mindestabstand zweier Gäste im Eingang (V) | 1 Sekunde |
| Hereinkommen, Hinsetzen | 2 / 0,5 Sekunden |
| Reaktion | 1,5 Sekunden |
| Essen je Stück (V) | 3 Sekunden |
| Gehen | 2,5 Sekunden, davon 0,5 Winken (V) |
| Ein Schritt beim Hoppeln | 0,5 Sekunden |
| Schiebeweg zum Servieren | 12 %B |
| Servierbrett (V) | 30 breit, 16 hoch |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Zeitrechnung [V1]:** So lange dauert es vom letzten Schub bis zur nächsten Bestellung am selben Hocker, wenn alles auf einmal serviert wurde:

| Abschnitt | 2 Stücke | 4 Stücke | 6 Stücke |
|---|---|---|---|
| Reaktion | 1,5 | 1,5 | 1,5 |
| Essen, 3 je Stück | 6 | 12 | 18 |
| Gehen | 2,5 | 2,5 | 2,5 |
| Platz ist frei | 1 | 1 | 1 |
| Hereinkommen | 2 | 2 | 2 |
| Hinsetzen, danach gilt die Bestellung | 0,5 | 0,5 | 0,5 |
| **Summe in Sekunden** | **13,5** | **19,5** | **25,5** |

Die frühere Grenze von 14 Sekunden entfällt. Sie sollte verhindern, dass der Spieler ohne Bestellung dasteht. Jetzt hat er immer etwas zu tun, denn er kann vorarbeiten.
In aller Regel wartet ohnehin schon der andere Gast: Eine Bestellung macht rund 25 bis 40 Sekunden Arbeit, ein Platz ist nach dem letzten Schub nur rund 13 bis 26 Sekunden ohne.
Wirkt der Weg im Bild zu eilig, dürfen Hereinkommen und Hinausgehen auf je 2,5 Sekunden steigen.

**Sonderfall:** Hat der Spieler beide Gäste aus dem Vorrat bedient, ist einen Moment lang keine Karte da. Vorratsbretter und Knöpfe bleiben. Er sieht den Gästen beim Essen zu oder macht in Ruhe Nachschub. Das ist eine Belohnung fürs Vorarbeiten und kein Leerlauf.

#### Zufall [V1, E-033]

Zufällig sind nur Art und Stückzahlen der Bestellungen, ab der dritten. Nicht zufällig sind Tier, Platz, Wege, Zeiten, Noten und Qualität: Was der Spieler mit der Hand macht, hängt allein von ihm ab.

**So entsteht eine Bestellung (V):**
1. Grundlage ist die Liste der 12 Bestellungen aus der Tabelle oben, in fester Reihenfolge: 1+2, 1+3, 1+4, 2+2, 2+3, 2+4 (Nigiri + Maki), dann 2, 3, 4, 5, 6 Maki, dann 2 Nigiri.
2. Gestrichen wird, was der Spieler noch nicht machen kann, und die zuletzt entstandene Bestellung, egal an welchem Hocker. Auch die beiden festen zählen als zuletzt entstanden.
3. Aus dem Rest, in aller Regel 11 Bestellungen, wird eine gewählt, jede mit derselben Wahrscheinlichkeit. Dafür genügt eine Zufallszahl.
4. Bliebe nichts übrig, gilt die letzte Bestellung noch einmal. Mit dieser Liste und der aus der Nigiri-Runde kommt das nicht vor.
5. Gewählt wird genau einmal, wenn der Gast sitzt. Setzen sich zwei im selben Moment, kommt der linke zuerst. Die beiden festen Bestellungen brauchen keine Zufallszahl.

Aus Sicht des Spielers muss gelten:
- Eine Bestellung ändert sich nicht mehr, sobald sie zu sehen ist, auch nicht durch Schließen und Öffnen des Spiels.
- Jede Bestellung ist mit dem erfüllbar, was der Spieler machen kann.
- Zufall nimmt nie etwas weg. Keine Bestellung ist besser oder schlechter, sie ist nur anders.

Wie der Zufall für Tests wiederholbar wird, entscheidet der architekt.

#### Nigiri-Runde: solange es noch kein Maki gibt [V1, E-042]

**Zweck:** Der Spieler macht Sushi und bedient damit seine Gäste, von der ersten Minute an und ohne Ende. Diese Runde soll für sich allein Spaß machen (E-036): Das Brett füllt sich sichtbar, und ein gut gefülltes Brett macht einen Gast mit einem einzigen Schub glücklich.

Alles aus 2.7 gilt unverändert, mit diesen Ausnahmen:

| Punkt | In der Nigiri-Runde |
|---|---|
| Vorrat | nur das Nigiri-Brett, Platz für 6 Stück (E-037). Es liegt schon an seinem späteren Platz links (V), rechts bleibt der Lack frei |
| Knopf | nur „Nigiri machen", links unter dem Brett |
| Bestellung | 2, 3 oder 4 Nigiri (V), zufällig und gleich wahrscheinlich, nie zweimal nacheinander dieselbe Zahl (V) |
| Erste Bestellungen (V) | fest: 2 Nigiri für die Katze, dann 3 Nigiri für den Frosch |
| Servierbrett | bis zu 4 Nigiri, 2 nebeneinander und 2 hintereinander, zusammen 28 breit und 14 hoch |
| Karte und Sprechblase | eine Zeile |

- **Warum höchstens 4 und nicht 6 (V):** Der Stakeholder hat 2 bis 6 Stücke je Bestellung festgelegt (E-037). 2 bis 4 liegt darin. Jedes Nigiri ist ein eigener Durchgang, 6 davon wären bis zu zwei Minuten derselben vier Handgriffe für einen Gast. Außerdem passen 6 nicht auf das Servierbrett.
- **Der Vorrat füllt sich** um 1 Nigiri je Durchgang, auf Bestellung oder zum Vorarbeiten. Nach sechs Durchgängen ohne Servieren ist das Brett voll.
- **Ein Gast möchte mehr, als da ist:** Der Spieler schiebt hinüber, was daliegt. Der Gast isst es, Karte und Sprechblase zeigen den Rest, und er wartet vergnügt (E-037). Der Spieler darf auch erst alles fertig machen und dann auf einmal servieren. Beides ist gleich gut.
- **Beide Gäste möchten Nigiri:** Das ist hier der Normalfall. Wohin der Spieler schiebt, entscheidet (siehe „Servieren aus dem Vorrat").
- **Das Brett ist voll:** 6 Nigiri reichen immer für mindestens eine ganze Bestellung. Festsitzen kann also niemand. Hat gerade keiner einen Wunsch offen, kommt der nächste Gast von selbst.
- **So wird gewählt (V):** aus der Liste 2, 3, 4 ohne die zuletzt entstandene Bestellung, also immer aus zwei Möglichkeiten. Sonst gelten die Regeln unter „Zufall".
- **Zeit:** Eine Bestellung macht rund 25 bis 80 Sekunden Arbeit. Einer der beiden Gäste wartet also fast immer, und es eilt trotzdem nie.
- **Ende der Nigiri-Runde:** Mit dem Maki kommen das rechte Brett, der zweite Knopf und die Liste der 12 Bestellungen. Der volle Stand gilt dann ohne Ausnahme. Eine Bestellung, die schon auf einer Karte steht, bleibt, wie sie ist.

**Zwischenstand, falls Machen und Bedienen nicht in denselben Sprint passen (V):** Dann kommt zuerst nur das Nigiri-Machen, noch ohne Bestellung, Vorratsbrett und Knopf.
- Katze und Frosch hoppeln herein wie in der Vorstufe oben, sitzen da und schauen zu.
- Reis und Lachsscheibe liegen beim Öffnen gleich bereit. Der Spieler fängt an, wann er mag, auch während die Gäste noch kommen.
- 1 Sekunde nach der letzten Blüte gleitet der Teller mit dem Nigiri in 0,6 Sekunden nach rechts hinaus, und die Zutaten für das nächste liegen nach 0,4 Sekunden bereit. So kann er beliebig viele machen, ein volles Brett kann ihn nicht aufhalten.
- Mit dem Bedienen entfällt dieser Zwischenstand.

### 2.8 Unterbrechen und Weiterspielen

- Der Spieler kann das Spiel jederzeit schließen, einen Anruf annehmen oder die App wechseln. Es gibt keinen Pausenknopf.
- Festgehalten werden nach jeder abgeschlossenen Teilgeste: aktiver Handgriff und sein Zwischenstand (bei M5 der wievielte Schnitt und wie weit er ist, Tipps, bedeckte Kästchen, gekreister Winkel, Rollweg, bisherige Messwerte), Noten des laufenden Durchgangs, der Vorrat mit der Qualität und Reihenfolge der Stücke, Gäste, Bestellungen samt schon servierter Stücke, was auf den Servierbrettern liegt, Gästezähler. Bei Gästen gehört dazu, wer gerade kommt, isst oder geht und wie weit er ist.
- Eine Geste, während der die Unterbrechung kommt, gilt an dieser Stelle als abgesetzt. Ein gerade gezogener Gegenstand liegt wieder an seinem Ausgangsort. Stücke, die der Spieler gerade schiebt, liegen wieder im Vorrat. Stücke, die schon von selbst gleiten, gelten als angekommen.
- In der Abwesenheit steht alles still. Niemand kommt, niemand geht, niemand isst, und der Vorrat bleibt genau so liegen.
- **Gäste nach der Unterbrechung [V1, E-032]:** Wer saß, sitzt sofort wieder da und kommt nicht noch einmal herein. Wer gerade kam oder ging, setzt seinen Weg an derselben Stelle fort. Eine Pause am freien Platz läuft mit ihrer Restzeit weiter.
- Beim Weiterspielen erscheint die Hilfe-Hand sofort, damit der Spieler wieder hineinfindet.

### 2.9 Umfang und Herkunft der neuen Regeln

| Regel | Stand | Herkunft |
|---|---|---|
| Nigiri ohne Schneiden, die Zutaten sind fertig da | [V1] | E-042 |
| Reihenfolge: Nigiri, Bedienen, Maki, Zutaten vorbereiten, Reis zubereiten | [V1] bis Maki, der Rest [Später] | E-042, E-043 |
| Die Lachsscheibe liegt schon bei N2 da, Reisschale und Lachsstapel am Rand | [V1] | (V) |
| Nigiri-Runde: 2 bis 4 Nigiri je Bestellung, die ersten zwei fest (2 und 3) | [V1], bis es Maki gibt | (V), im Rahmen von E-037 |
| Zwischenstand nur mit Nigiri-Machen, ohne Bestellungen | [V1], nur falls nötig | (V) |
| Lachs in Scheiben schneiden als Vorbereitung | [Später, Phase 2] | E-042, E-043 |
| Reis waschen, kochen, würzen, abkühlen lassen | [Später, Phase 2 (V)] | E-042 |
| Eine Rolle ergibt 8 Maki, durch Halbieren | [V1] | E-035 |
| Drei Schnitte: ganz, Hälften, Viertel, jeweils alles mit einem Schnitt | [V1] | E-037 |
| Die Teile legen sich zwischen den Schnitten von selbst hintereinander, Pause 0,4 Sekunden | [V1] | (V) |
| Ein Nigiri-Durchgang ergibt 1 Stück | [V1] | E-035 |
| Vorrat fertiger Stücke, Vorarbeiten auch ohne Bestellung | [V1] | E-034 |
| Platz für 6 Nigiri und 16 Maki | [V1] | E-037, Startwert |
| Lage und Maße der beiden Vorratsbretter | [V1] | (V) |
| Fertige Stücke verderben nicht | [V1] | Vision „Nichts verdirbt", E-002 |
| Bestellungen in Stückzahlen, auch gemischt | [V1] | E-034 |
| Zufällige Anzahl, mehr als ein Stück | [V1] | E-033 |
| 2 bis 6 Stücke je Bestellung | [V1] | E-037, Startwert |
| Liste der 12 Bestellungen, gleich wahrscheinlich, nie zweimal dieselbe, die ersten zwei fest | [V1] | (V) |
| Hinüberschieben aus dem Vorrat | [V1] | E-034 |
| Servieren in Teilen, der Gast isst sofort, was er bekommt | [V1] | E-037 |
| Ein Schub je Sorte, Servierbrett | [V1] | (V) |
| Der Gast isst 3 Sekunden je Stück | [V1] | (V) |
| Der Gast hoppelt hinaus, wenn er fertig ist | [V1] | E-033 |
| Winken vor dem Gehen | [V1] | (V) |
| Auch der erste Gast hoppelt herein | [V1] | E-033 |
| Vorstufe: beide hoppeln beim Öffnen herein, ohne Bestellung | [V1], ab Sprint 2 bis zu den Bestellungen | E-036, Zeiten (V) |
| Qualität je Durchgang, Reaktion nach dem Durchschnitt der Bestellung | [V1] | (V), im Sinn von E-021 |
| Geld und Erfahrung je Stück | [Später, Phase 2] | E-021, E-022, je Stück ist (V) |
| Der Chef arbeitet in den Vorrat | [Später, Phase 2] | E-015, E-034 |

**Die erste Version entsteht in zwei Schritten (E-042):**

1. **Nigiri-Runde:** Nigiri ohne Schneiden, ein Vorratsbrett, ein Knopf, das Hinüberschieben, Bestellungen nur mit Nigiri (2.7). Das prüft früh, ob sich Machen, Vorrat und Schieben gut anfühlen.
2. **Mit dem Maki:** Rollen und Halbieren, das zweite Brett, gemischte Bestellungen nach der Tabelle in 2.7.

**Das Lachsschneiden (N1) gehört nicht mehr dazu.** Seine Regeln und Maße bleiben erhalten und stehen in Abschnitt 3, „Zutaten vorbereiten".

## 3. Progression

**[Später], wird nach dem Prototyp ausgearbeitet.** Fest steht: Beim Sushi-Machen füllt sich eine Erfahrungsleiste, die Neues freischaltet.
Bessere Ausrüstung hebt die Qualität zusätzlich zum Geschick. Der Spieler richtet sein Restaurant ein und arbeitet sich später durch gemietete Restaurants mit mehr Platz hoch (E-038).
Als spätere Schritte sind außerdem bestätigt: Zutaten-Management als mehrere cozy Minispiele (Einkaufszettel und Einräumen in Phase 2, Großhandel in Phase 4),
der Chef, der langsam weitermacht, und Personal, das Arbeiten automatisiert, die der Spieler abgibt. In der ersten Version gibt es keine Progression.

**Ein Restaurant zur Zeit, lange Zeit (E-016, E-038).** Der Spieler führt immer nur ein Restaurant und macht es in Ruhe schöner. Zieht er um, geht es im nächsten weiter.
Alle Restaurants gleichzeitig gibt es erst im Endgame. Das wird erst ausgearbeitet, wenn das eine Restaurant rund ist.

**Hocharbeiten statt anbauen (E-038) [Später].** Nur die Richtung. Zahlen, Stufen und eine Liste der Restaurants folgen, wenn die Phase ansteht.

| Punkt | Richtung des Stakeholders | Davon offen |
|---|---|---|
| Andere Restaurants | Der Spieler mietet andere Restaurants, statt anzubauen. Jedes hat eigene Gegebenheiten, jedes weitere etwas mehr Platz. | |
| Das erste Restaurant | Klein, an der Straße. Platz hat nur der Sushi-Chef. Dazu kommen nur ein dritter Hocker und Deko (E-039). Kein weiteres Personal, kein Laufband, keine Tische. | |
| Freischalten | Weitere Restaurants muss man freischalten. | „Vielleicht" über eine bestimmte Stufe des Sushi-Chefs |
| Mitnehmen | Was der Spieler freigeschaltet hat, nimmt er mit und stellt es im neuen Restaurant auf. | „Vielleicht" auch die Küchengeräte |
| Größere Restaurants | Manche sind groß genug für ein Laufband. Helfer sind möglich. | „Vielleicht" Servierer. Welche Helfer es gibt, siehe Abschnitt 4 |
| Höchste Stufe | Sie gehört zum Chef, nicht zum Restaurant. | |
| Endgame | Ist der Chef im letzten Restaurant ganz aufgelevelt, darf der Spieler alle Restaurants gleichzeitig betreiben und zwischen ihnen wechseln. Wo er nicht ist, arbeitet ein Chef weiter. Dafür stellt er je Restaurant zuerst einen Chef ein. | Der Wechsel „vielleicht" per Wischen |

- **Kein Druck:** Der Umzug hat keine Frist und ist nie Pflicht. Wer im kleinen Restaurant bleiben möchte, bleibt. Freigeschaltetes geht nie verloren (Abschnitt 1, Regel 4), und auch Gekauftes ist durch einen Umzug nie weg (V).
- **„Mieten" heißt nicht laufende Miete (V).** Es bleibt bei „keine Miete" (E-003). Ob ein Restaurant einmal Geld kostet oder mit dem Freischalten da ist, ist offen.
- **Ebenfalls offen:** was aus dem bisherigen Restaurant wird, bis im Endgame alle offenstehen, und wie sich Helfer dort auf mehrere Restaurants verteilen.

**Ausbau des ersten Restaurants: dritter Hocker, dann Deko (E-039) [Später, ab Phase 2].** So lernt der Spieler das Planen:

1. **Zuerst nur der Hocker.** Kommt das Planen dazu, lässt sich genau ein Gegenstand kaufen: der dritte Hocker. Er ist am Anfang nicht da. Alles andere ist ausgegraut.
2. **Aufstellen lernen.** Der Spieler kauft den Hocker und stellt ihn auf. Daran lernt er, wie man Dinge platziert. Später wird daraus „vielleicht" ein Tutorial. Danach hat die Theke drei Plätze.
3. **Dann Deko.** Steht der Hocker, wird Deko freigeschaltet.
4. **Mehr gibt es dort nicht.** Alles andere bleibt im ersten Restaurant ausgegraut: weitere Hocker, Tische, Personal, Laufband. Nach dem Wortlaut („mehr gibt es dann da nicht") gilt das auch für Ausrüstung und den Ausbau des Kühlhauses (Lesart des Teams (V), er hat beides nicht eigens genannt).

Der Hocker eilt nicht: Der Spieler kauft ihn, wann er möchte, und kann bis dahin alles an der Theke tun wie zuvor.

**Mehr Plätze (E-018, E-009, E-038, E-039) [Später].** Das Spiel beginnt an einer Theke mit zwei Hockern. Mehr Gäste finden nur Platz, wenn der Spieler plant:

1. **Dritter Hocker:** im ersten Restaurant, als erster Kauf (siehe oben). Mehr als drei Plätze hat es nie.
2. **Weitere Hocker und Tische:** in den größeren Restaurants. Tische anzubauen ist ein Wunsch des Stakeholders (E-038).
3. **Laufband:** bringt darüber hinaus Gäste unter, nur in Restaurants, die groß genug sind, Phase 4.

Damit ein neuer Hocker spürbar ist, lassen sich Gäste im vollen Spiel mehr Zeit beim Essen: 75 Sekunden je Bestellung (Startwert) statt 3 je Stück in der ersten Version.
Eine Bestellung macht rund 35 Sekunden Arbeit. Mit zwei Hockern hat der Spieler dann ungefähr 60 Prozent seiner Zeit eine Bestellung. Die ruhigen Momente dazwischen passen zum Vorarbeiten, Einräumen und Planen.
Mit dem dritten Hocker werden diese Momente seltener. Ab etwa vier Plätzen, also in größeren Restaurants, liegt immer eine Bestellung bereit, und er sucht sich aus, was er machen möchte. Mehr Gäste bedeuten nie Eile, alle warten unbegrenzt.
Zielwert (Startwert): Nach rund 10 Minuten an der Theke reicht das Geld für den dritten Hocker. Weitere Zahlen und Preise folgen, wenn die Phase ansteht.

**Zutaten vorbereiten (E-006, E-014, E-042) [Später, geplant für Phase 2].** Das kommt erst, wenn Nigiri, Bedienen und Maki stehen. Der Stakeholder: „Und später kommt erst Zutatenvorbereitung. Sushi machen ist doch der wichtigste und spaßigere geil".
Bis dahin sind alle Zutaten einfach da (2.4). Danach bereitet der Spieler sie in neuen, ruhigen Handgriffen auf Vorrat vor. Einfache Zutaten gibt es weiter auch ohne das (Abschnitt 1, Regel 3), niemand steckt fest.

*Lachs in Scheiben schneiden (E-042, E-043).* Das ist der frühere erste Handgriff des Nigiri. Er gehört nicht mehr zu jedem Nigiri, sondern geschieht vorab:

**N1 Fisch schneiden** (Linie folgen, 2.3)
- Aufbau: Schneidebrett, 72 breit, 48 hoch, Mitte (0, 0). Darauf der Lachsblock, 60 breit, 30 hoch, Mitte (0, 0). Senkrechte Linie bei x = 12, von y = 20 bis y = −20.
- Geste: einmal senkrecht über den Block wischen. Messstrecke: y = 15 bis y = −15.
- Sofort: Das Messer folgt dem Finger, der Schnitt öffnet sich dahinter.
- Erledigt: Die rechte Scheibe kippt zur Seite. Ihre Kante ist je nach Note gerade, leicht schräg oder deutlich schräg.
- Offen, bis die Phase ansteht: wie viele Scheiben ein Block ergibt, wo sie liegen und ob die Note beim Nigiri mitzählt.

*Reis zubereiten (E-042).* Der Stakeholder: „Später machen wir auch Reiszubereitung : waschen, im Reiskocher kochen, würzen, abkühlen lassen."
Die vier Schritte und ihre Reihenfolge stehen fest. Die Handgriffe dazu sind nur ein erster Gedanke (V) und noch nicht ausgearbeitet:

| Schritt | Erster Gedanke (V) |
|---|---|
| 1. Waschen | mit dem Finger durch das Wasser kreisen, bis es klar ist |
| 2. Im Reiskocher kochen | Deckel auflegen und einmal antippen. Der Reis kocht von selbst, nichts brennt an |
| 3. Würzen | Essig darübergießen und in ruhigen Zügen unterheben |
| 4. Abkühlen lassen | den Reis ausbreiten. Er kühlt von selbst ab und wird nie schlecht |

Kein Schritt hat eine Uhr gegen den Spieler. Was von selbst läuft, läuft nebenher, und er macht solange etwas anderes.

**Laufband (E-009, E-038) [Später, Phase 4].** Am Anfang wird nur über die Theke serviert. Das Laufband gibt es nur in Restaurants, die groß genug sind, im ersten nie.
Der Spieler legt Stücke auf das Band, und die Gäste nehmen sie sich herunter. Es bringt mehr Gäste unter, als an der Theke Platz haben. Auch diese Gäste warten geduldig. Ohne Laufband geht nichts verloren.

**Lager und Ausbau (E-007, E-008) [Später].** Vorgaben des Stakeholders:

- Es gibt zwei Lagerorte, Kühlhaus und Vorräte (Phase 2). Der Spieler räumt Einkäufe selbst ein (Phase 2).
- Am Anfang ist wenig Platz für Zutaten (Phase 2). Das Kühlhaus baut der Spieler später aus. Nach E-039 geht das erst in einem größeren Restaurant, also ab Phase 4a (Lesart des Teams (V), die Antwort des Stakeholders steht aus, siehe Roadmap „Offen").
- Das Lager ist nur für Zutaten. Fertige Stücke liegen auf den Vorratsbrettern (2.7) und brauchen keinen Lagerplatz.

**Einräumen von Anfang an (Entscheidung des game-designer) [Später, Phase 2].** Das Einräumen kommt in einfacher Form zusammen mit dem ersten Einkauf.
Einkäufe landen nicht von selbst im Lager, solange der Spieler dafür keinen Helfer eingestellt hat. Im ersten Restaurant räumt er immer selbst ein, denn für Helfer ist dort kein Platz (E-038). Grund: Einräumen soll auflockern (E-011). Ohne den Handgriff wäre der Einkauf nur eine Liste.

- Die Lieferung besteht aus einigen Kisten. Der Spieler zieht jede Kiste ins Kühlhaus oder in die Vorräte.
- Am falschen Ort gleitet die Kiste sanft zurück. Es gibt keine Note, keine Strafe und keine Uhr.
- Kisten, die stehen bleiben, warten unbegrenzt. Nichts verdirbt.
- Zahlen folgen, wenn die Phase ansteht. Mehr Schmuck und Abwechslung kann später dazukommen.

**Volles Lager (bestätigt, E-016) [Später, Phase 2].** Wenig Platz begrenzt nur, wie viele Zutaten auf einmal daliegen. Er nimmt nie etwas weg:

1. Der Spieler kann nur so viel kaufen, wie noch in den passenden Lagerort passt. Den freien Platz sieht er schon beim Schreiben des Einkaufszettels. Was er kauft, passt also immer hinein.
2. Ist ein Lagerort voll, sagt das Spiel das freundlich. Es wird nichts weggeworfen, nichts berechnet, und keine Uhr läuft.
3. Platz entsteht von selbst, wenn der Spieler Sushi macht. Er muss nie etwas aussortieren.
4. Einfache Zutaten, die es auch ohne Geld gibt (Abschnitt 1, Regel 3), brauchen keinen Lagerplatz. So kann ein volles Lager niemanden festsetzen.

Der Ausbau ist damit ein Gewinn und keine Rettung: mehr Zutaten, mehr Auswahl, seltener einkaufen. Ohne Ausbau geht alles weiter, nur in kleineren Mengen.
Zahlen (Plätze, Preise, Ausbaustufen) folgen, wenn die Phase ansteht.

### Automatik: feste Regeln (E-015) [Später]

**Zweck:** Der Laden lebt weiter, während der Spieler plant. Selbst machen bleibt immer deutlich besser.
**Leitgedanke (E-038):** Es geht nicht darum, viel zu automatisieren. Der Spieler sucht sich die Ecke des Restaurants aus, in der er es gemütlich haben will: dekorieren, Tische anbauen oder einfach Sushi machen. Lästige Aufgaben gibt er ab, wenn er will.
Die Regeln gelten für den Chef, für jeden Helfer und für alles Automatische, das noch dazukommt.

1. **Obergrenze:** Automatisch geht es höchstens halb so schnell und höchstens halb so gut wie von Hand. Das gilt auch für den Drei-Sterne-Chef spät im Spiel. Keine Ausrüstung und kein Ausbau hebt diese Grenze auf.
2. **Automatik kostet nur Zeit (E-021):** Für Geld und Erfahrung gilt bei jedem Stück dieselbe Regel, egal wer es gemacht hat. Einen Abzug für Automatik gibt es nicht. Ein Restaurant hat genau einen Chef, und nur er macht automatisch Sushi.
3. **Der Spieler hat Vorrang:** Er kann jede Arbeit jederzeit selbst übernehmen und jeden Helfer jederzeit pausieren lassen.
4. **Automatik schadet nie:** Sie verdirbt nichts, verliert nichts und macht kein Minus. Gäste freuen sich auch über schlichtes Sushi.
5. **Automatik gibt kein Geld aus,** außer für Einkäufe, die der Spieler selbst auf den Zettel geschrieben hat.

**Maßstab „von Hand":** Tempo ist das gemütliche Ende aus Abschnitt 1, also 20 Sekunden je Nigiri und 40 Sekunden je Rolle.
Güte ist ein Durchgang mit derselben Ausrüstung, bei dem jeder Handgriff „Ordentlich" ist, also 75 Punkte plus Ausrüstung. Beim Tempo hält die Grenze auch gegenüber Spielern, die sich Zeit lassen.

#### Geld und Erfahrung je Stück (E-021, E-022)

**Ertrag = Grundwert des Stücks × (90 + Qualität / 10) Prozent.** Das gilt für Geld und Erfahrung, jeweils mit eigenem Grundwert.
Die Qualität ist die des Durchgangs, aus dem das Stück kommt (2.6). Der Sockel von 90 Prozent ist ein Startwert fürs Balancing.

| Qualität | Beispiel, ohne Ausrüstung | Ertrag |
|---|---|---|
| 0 | rechnerische Untergrenze | 90 Prozent |
| 15 | ganz vom Chef am Anfang | 91,5 Prozent |
| 37 | ganz vom Drei-Sterne-Chef | 93,7 Prozent |
| 50 | von Hand, alles „Eigenwillig" | 95 Prozent |
| 75 | von Hand, alles „Ordentlich" | 97,5 Prozent |
| 100 | von Hand, alles „Sauber" | 100 Prozent |

- Hebt Ausrüstung die Qualität über 100, läuft die Rechnung weiter: Qualität 120 bringt 102 Prozent (Startwert).
- Ein Stück bringt Geld und Erfahrung in dem Moment, in dem es serviert ist, auch bei einer erst teilweise bedienten Bestellung (V). Was im Vorrat liegt, bringt noch nichts, verliert aber auch nichts.
- **Verhältnis der Sorten (V):** Ein Nigiri ist rund viermal so viel wert wie ein einzelnes Maki, denn es braucht rund viermal so viel Handarbeit (20 gegen 40 / 8 = 5 Sekunden). So lohnen sich beide Sorten gleich, und keine Bestellung ist die schlechtere.
- **Nie ein Minus:** Der Grundwert liegt so hoch, dass schon 90 Prozent davon mehr sind, als die Zutaten gekostet haben.
- Grundwerte und Rundung folgen, wenn die Phase ansteht.

**Was sich daraus allein durch die Zeit ergibt:**

| Chef | Ertrag in gleicher Arbeitszeit, verglichen mit dem Maßstab „von Hand" |
|---|---|
| am Anfang | Nigiri rund 8 Prozent, Maki rund 10 Prozent |
| als Drei-Sterne-Chef bestenfalls | Nigiri rund 34 Prozent, Maki rund 46 Prozent |

- Das Servieren macht den Chef noch etwas langsamer und ist hier nicht eingerechnet. Die Werte sind also Obergrenzen.
- Der Chef bleibt damit ohne Zusatzregel unter der Hälfte, solange für den Spieler immer eine Bestellung bereitliegt, also ab etwa vier Hockern.
  Bei weniger Hockern wartet der Spieler zwischendurch auf Gäste. Dann kann ein sehr guter Chef näher herankommen. Das wird nicht künstlich gebremst.
- Beide Seiten brauchen einander weiterhin (E-018): Für den dritten Hocker arbeitet der Spieler rund 10 Minuten, der Chef am Anfang allein über eine Stunde.

#### Der Chef

**Bevorzugte Lösung (vom Stakeholder als „vielleicht" genannt):** Der Chef ist der Avatar des Spielers und zugleich sein erstes Personal, von Anfang an da und kostenlos.
Er levelt mit der Erfahrungsleiste des Spielers hoch, bis zum Drei-Sterne-Chef. Entscheidet sich der Stakeholder dagegen, gelten dieselben Regeln für einen angestellten Chef.

**Im ersten Restaurant (E-015, E-038):** Der Chef ist dort der Einzige, der arbeitet, denn nur für ihn ist Platz. Seine langsame Automatik gilt trotzdem schon dort: Der Spieler und der Chef teilen sich denselben Platz an der Theke. Steht der Spieler dort, macht er selbst Sushi. Plant er, macht der Chef allein langsam weiter. Eine zweite Person kommt nie dazu.

**Im Endgame (E-038):** Jedes Restaurant braucht einen eigenen, eingestellten Chef, damit dort weitergearbeitet wird, während der Spieler woanders ist. Auch für diese Chefs gilt die Obergrenze. Wie sie sich zum Avatar verhalten, folgt, wenn die Phase ansteht.

**Wann er arbeitet:** bei offenem Spiel, sobald der Spieler die Nahansicht verlassen hat. Steht der Spieler an der Theke, ruht er.
Empfehlung für den Zeitpunkt: Phase 2, zusammen mit der Sicht schräg von oben, sobald es Geld und Erfahrung gibt.

**Was er tut (E-015, mit dem Vorrat aus E-034, Einzelheiten (V)):**
1. Er macht den angefangenen Durchgang fertig. Die Stücke kommen in denselben Vorrat wie die des Spielers.
2. Er serviert aus dem Vorrat, auch Stücke, die der Spieler vorbereitet hat. Der Gast, der am längsten sitzt, kommt zuerst. Ein Schub kostet ihn so viel Zeit wie ein Handgriff.
3. Lässt sich nichts servieren, beginnt er einen Durchgang der Sorte, die dem am längsten sitzenden Gast fehlt.
4. Fehlt niemandem etwas, arbeitet er vor, höchstens bis ein Vorratsbrett halb voll ist (3 Nigiri, 8 Maki). So bleibt dem Spieler immer Platz für eigenes Sushi.
5. Fehlt eine Zutat, macht er die andere Sorte. Geht beides nicht, wartet er, und das Spiel zeigt freundlich, was fehlt. Einfache Zutaten sind für ihn immer da, auch fertig vorbereitet.

| Wert | Am Anfang (Startwert) | Als Drei-Sterne-Chef bestenfalls (Startwert) |
|---|---|---|
| Dauer je Handgriff und je Schub | 60 Sekunden | 14 Sekunden |
| Ein Nigiri (4 Handgriffe) | 4 Minuten | 56 Sekunden |
| Eine Rolle, 8 Maki (6 Handgriffe) | 6 Minuten | 84 Sekunden |
| Gütefaktor | 0,2 | 0,5 (feste Grenze) |

Die Stufen dazwischen folgen, wenn die Phase ansteht.

**Qualität:**
- Ein Handgriff des Chefs zählt (75 + Ausrüstung) × Gütefaktor. Das sind ohne Ausrüstung 15 Punkte am Anfang und höchstens 37,5.
- Ein Handgriff des Spielers zählt wie in 2.6: seine Punkte + Ausrüstung. Fertige Noten bleiben stehen.
- Die Qualität ist der Durchschnitt aller Handgriffe des Durchgangs (E-021). Der Anteil ist die Zahl der Handgriffe: Macht jeder die Hälfte, liegt das Ergebnis genau in der Mitte zwischen beiden. Wer serviert, spielt keine Rolle.
- Hat der Chef mitgemacht, wird das Ergebnis auf eine ganze Zahl abgerundet, damit die Obergrenze auch nach dem Runden hält.
- Unter 50 heißt das Ergebnis „Schlichter Teller". Er trägt keine Blüte, der Gast lächelt trotzdem.
- Ein Durchgang ganz vom Chef heißt immer „Schlichter Teller" und trägt nie eine Blüte, egal wie hoch die Zahl ist (V). Blüten sind das Zeichen der eigenen Hand. Das ist nur Anzeige und ändert weder Geld noch Erfahrung.

| Beispiel, neuer Chef ohne Ausrüstung | Rechnung | Qualität | Ertrag |
|---|---|---|---|
| Maki, je 3 Handgriffe: Spieler lauter „Sauber", dann Chef | (300 + 45) / 6 = 57,5 | 57, Hausgemacht | 95,7 Prozent |
| Nigiri: Spieler 3 „Sauber", dann Chef 1 | (300 + 15) / 4 = 78,75 | 78, Schöner Teller | 97,8 Prozent |
| Nigiri ganz vom Chef | 60 / 4 | 15, Schlichter Teller | 91,5 Prozent |

**Geld und Erfahrung:** nach derselben Regel wie bei jedem Stück, siehe oben. Der Avatar sammelt also auch Erfahrung, wenn er allein arbeitet, nur viel langsamer.

**Wechsel mitten im Durchgang:**
- Ein Handgriff des Chefs zählt erst, wenn er fertig ist. Kommt der Spieler vorher zurück, macht er diesen Handgriff selbst, genau an seinem eigenen letzten Stand.
- Wer weniger als eine Handgriffdauer wegschaut, findet sein Sushi also unverändert vor.
- Hat der Chef einen Durchgang begonnen, übernimmt der Spieler ihn beim nächsten offenen Handgriff.

#### Personal

- **Erst in größeren Restaurants (E-038):** Im ersten Restaurant ist für Helfer kein Platz. Dort macht der Spieler alles selbst, nur beim Sushi macht der Chef langsam weiter.
- **Einmal kaufen, keine Löhne** (Neigung des Stakeholders, E-016, endgültig entschieden wird im Balancing). Auch Verbesserungen für Helfer kosten einmal.
- **Sehr teuer:** Der erste Helfer ist ein großes Sparziel. Startwert: 3 bis 5 Sitzungen, in denen der Spieler mindestens die Hälfte der Zeit an der Theke steht. Wer mehr plant, spart etwas länger.
- **Eine echte Entscheidung:** Jede Rolle nimmt eine andere Arbeit ab. Die Rollen stehen in Abschnitt 4.
- **Halb so gut bei Arbeiten ohne Note:** Der Helfer schafft je Arbeitsgang höchstens halb so viel wie der Spieler, etwa halb so viele Zutaten. Er macht nichts kaputt und nichts teurer.

Damit „sehr teuer" keine Falle wird:

1. Kein Helfer ist nötig, auch nicht in großen Restaurants. Alles geht immer auch von Hand und dann schneller (E-038), nichts im Spiel verlangt Personal.
2. Vor dem Kauf zeigt das Spiel genau, welche Arbeit der Helfer übernimmt und wie schnell er ist. Eine kurze Vorführung zeigt ihn bei der Arbeit (V).
3. Jede Reihenfolge funktioniert. Keine Rolle braucht eine andere, um etwas zu nützen. Welche zuerst kommt, ändert den Alltag, nicht den Erfolg.
4. Auch mit 0 Geld nach dem Kauf geht alles weiter (Abschnitt 1, Regeln 1 und 3).
5. Helfer bleiben für immer. Sie kündigen nicht und sind nie unzufrieden. Preise steigen nicht, während der Spieler spart.

#### Hintergrundlauf (langfristige Möglichkeit, E-015)

Das Spiel könnte mit 5 bis 10 Prozent des Automatik-Tempos weiterlaufen, während es geschlossen ist. Es ist nicht eingeplant. Wenn es kommt, gilt:

- Beim Öffnen wartet nur Gutes: etwas Geld und Erfahrung, bediente Gäste. Nichts ist weniger geworden, außer Zutaten, aus denen Sushi wurde, und Stücken, die serviert wurden.
- Ein angefangener Durchgang des Spielers bleibt unberührt liegen.
- Wer lange wegbleibt, verpasst nichts. Es gibt keine Erinnerungen und keine Belohnung für tägliches Kommen.

Bis dahin steht bei geschlossenem Spiel alles still, wie in 2.8.

### Restaurant planen: die andere Seite des Spiels (E-013, E-015, E-018) [Später]

**Zweck:** Ein vollwertiger, cozy Restaurant-Planer nach Art von Pizza Syndicate, ohne Druck. Nur hier wächst das Restaurant. Das Geld dafür kommt aus Sushi, am schnellsten aus dem eigenen.
**Wann:** Es wächst mit den Phasen: Sicht und dritter Hocker in Phase 2, Einrichten in Phase 3, Kühlhaus-Ausbau in Phase 4a (V), der Rest in Phase 4. Was im ersten Restaurant ausgegraut ist (E-038, E-039), kommt nicht vor dem ersten Umzug. Die Phasen müssen daran noch angepasst werden. Alle Restaurants gleichzeitig gibt es erst im Endgame.

**Antrieb:** Der Laden wird sichtbar schöner, das nächste Restaurant bietet etwas mehr Platz, und das nächste Ziel ist immer zu sehen. Lästige Arbeiten gibt der Spieler ab, wenn er möchte.
Geld ist knapp genug für eine Wahl, aber nie eine Gefahr.

| Teil | Stand | Was der Spieler entscheidet |
|---|---|---|
| Mehr Hocker und Tische | bestätigt (E-018, E-038, E-039). Im ersten Restaurant nur der dritte Hocker, alles Weitere in größeren | Wann er für mehr Gäste Platz schafft. |
| Einrichten | bestätigt (E-001). Im ersten Restaurant nur Deko, nach dem dritten Hocker (E-039) | Welche Möbel und welcher Schmuck, und wo sie stehen. |
| Personal | bestätigt (E-003, E-015), nur in größeren Restaurants (E-038) | Wen er zuerst holt und welche Arbeit er selbst behält. |
| Kühlhaus ausbauen | bestätigt (E-008), im ersten Restaurant ausgegraut (E-039, Lesart (V)) | Mehr Zutaten oder lieber etwas anderes. |
| Ausrüstung | bestätigt (E-001, E-003), im ersten Restaurant ausgegraut (E-039, Lesart (V)) | Was das Sushi verbessert, das eigene und das des Chefs. |
| Umzug in ein anderes, gemietetes Restaurant | bestätigt (E-001, E-038) | Wann er umzieht und wo er dort aufstellt, was er mitbringt. Freigeschaltetes kommt mit, Küchengeräte „vielleicht". |
| Laufband | bestätigt (E-009), nur in Restaurants, die groß genug sind (E-038) | Ob und wann er mehr Gäste unterbringt. |
| Speisekarte (V) | Vorschlag | Welche Rezepte Gäste bestellen können und welche davon der Chef machen darf. |
| Einnahmen-Überblick (V) | Vorschlag, Phase 4 | Zeigt, was hereinkam und welche Sorte beliebt ist. Nie rote Zahlen. Bis dahin zeigt das Spiel nur den Geldstand (ab Phase 2). |
| Alle Restaurants gleichzeitig | bestätigt als Endgame (E-016, E-038) | In welchem er gerade selbst ist. Wird viel später ausgearbeitet. |

**Zielwert für später (V):** Nach 5 Minuten an der Theke reicht das Geld für mindestens eine kleine Sache, etwa ein Stück Deko. Das gilt, sobald der dritte Hocker steht. So führt jeder Besuch an der Theke zurück zum Planen.

**Gästewünsche (E-019) [Später, noch ohne Phase].** Ein Gast wünscht sich etwas für den Laden, etwa eine Lampe an seinem Platz. Steht sie dort, freut er sich, und der Spieler bekommt einmalig einen kleinen Geldbetrag.
Das ist ein schneller Nebenverdienst und keine feste Einnahme. Wünsche haben keine Frist, und ein unerfüllter Wunsch hat keine Folgen. Ausgearbeitet wird das, wenn die Phase ansteht.

**Nicht dabei:**

| Teil | Stand | Grund |
|---|---|---|
| Pleite, laufende Miete, Löhne | bestätigt (E-002, E-003, E-016), Löhne endgültig im Balancing. Für die gemieteten Restaurants aus E-038 ist das die Lesart des Teams (V) | Kein Druck und kein Scheitern. |
| Kredite | Annahme des Teams | Schulden wären Druck. |
| Preise festlegen (V) | Vorschlag | Bleiben Gäste bei hohen Preisen weg, entsteht Druck. Bleiben sie nie weg, ist die Wahl sinnlos. Der Preis ergibt sich aus Rezept und Qualität. |
| Konkurrenz, Sabotage (V) | Vorschlag | Das wäre Druck von außen. |

## 4. Inhalte

Rezepte, Zutaten, Ausrüstung und Einrichtung mit ihren Eigenschaften.

**Wird nach dem Prototyp ausgearbeitet.** Die erste Version enthält zwei Rezepte, Lachs-Nigiri und Gurken-Maki, mit den Zutaten Reis, Lachs, Noriblatt und Gurke. Zuerst kommt das Nigiri, danach das Maki (E-042).
Weitere Rezepte, kaufbare Ausrüstung und Einrichtung kommen später. Mit weiteren Sorten braucht der Vorrat eine neue Aufteilung, denn die erste Version hat genau zwei Bretter.

**Lagerorte der Zutaten (E-007) [Später, Phase 2].** Gekühltes kommt ins Kühlhaus, alles andere in die Vorräte. In der ersten Version gibt es kein Lager.
Die Zuordnung ist eine Annahme des Teams:

| Zutat | Lagerort | Vorbereiten (E-006, E-042) [Später, Phase 2] |
|---|---|---|
| Lachs | Kühlhaus | in Scheiben schneiden (N1, Abschnitt 3) |
| Gurke | Kühlhaus | in Streifen schneiden |
| Reis (ungekocht) | Vorräte | waschen, im Reiskocher kochen, würzen, abkühlen lassen |
| Noriblatt | Vorräte | keins |

Der Platz ist am Anfang klein, das Kühlhaus wird später ausgebaut (E-008), erst in einem größeren Restaurant (V, Phase 4a). Zahlen folgen, wenn die Phase ansteht.

**Rollen des Personals [Später, Phase 4].** Dass auch andere Rollen als der Chef automatisiert werden, ist bestätigt (E-015). Die Beispiele stammen vom Stakeholder (E-038), die endgültige Auswahl ist offen.
Für alle gelten die Regeln der Automatik aus Abschnitt 3. Der Chef gehört dem Spieler von Anfang an, die anderen stellt er ein. Im ersten Restaurant gibt es nur den Chef.

| Rolle | Nimmt diese Arbeit ab | Bleibt beim Spieler | Herkunft |
|---|---|---|---|
| Chef (der eigene Avatar) | Sushi machen und servieren, wenn der Spieler plant | jedes Sushi mit Blüten | E-015 |
| Küchenhilfe | Zutaten klein schneiden, etwa Gurken. Dazu Lachs schneiden und Reis zubereiten (V) | was er selbst vorbereiten möchte | E-038 |
| Einkäufer | kauft ein, und zwar, was auf dem Zettel steht (V) | den Zettel schreiben (V) | E-038, „vielleicht" |
| Lagerhilfe | räumt ein, wenn der Laster vorfährt | den Ausbau entscheiden (V) | E-038 |
| Servierer | hilft in größeren Restaurants beim Servieren. Was genau, ist offen | selbst servieren und Stücke aufs Laufband legen, wann er mag | E-038, „vielleicht" |
| Backoffice | offen | offen | E-038, „vielleicht" |

Preise und Tempo folgen, wenn die Phase ansteht.

**Gäste (E-005).** Alle Gäste sind Tiere, keine Menschen. In der ersten Version sind es Katze und Frosch, ihre Plätze stehen in 2.7.

**Lichtstimmung (E-005) [Später, Phase 3].** Sie folgt der Uhrzeit des Handys: tagsüber hell, abends Abendatmosphäre. Sie ändert nur das Aussehen, keine Regel. Umschaltzeiten folgen, wenn die Phase ansteht.

**Draußen vor dem Restaurant (E-038) [Später, noch ohne Phase, nicht dringend].** Das erste Restaurant liegt an der Straße. Der Spieler soll spüren, dass um seinen Laden herum etwas los ist.

- Hinter der Tür ist „vielleicht" ein Gehweg zu sehen.
- Leute oder Tiere gehen am Fenster vorbei, in Abständen fährt ein Fahrzeug vorbei. Ob draußen nur Tiere unterwegs sind wie bei den Gästen (E-005), ist offen.
- Gäste kommen von dort herein. Ihr Weg im Raum bleibt wie in 2.7.
- Das ist reine Stimmung. Wer vorbeigeht, ist kein verpasster Gast. Es gibt nichts anzutippen, nichts zu zählen und keine Eile.

## 5. Steuerung und Bedienung

Beschreibt die erste spielbare Version [V1].

**Grundsätze**
- Nur Hochformat. Dreht der Spieler das Handy, dreht sich das Bild nicht mit.
- Alles geht mit einem Daumen. Alles, was der Spieler tun muss, liegt in der Arbeitsfläche, also in den unteren 60 Prozent des Bildschirms.
- Rechts- und Linkshänder spielen dieselbe Anordnung. Bei den Handgriffen liegen Ablagen und Ziele auf der Mittelachse, Vorratsbretter und Knöpfe liegen spiegelbildlich links und rechts.
- Gesten: wischen, ziehen, tippen. Kein Doppeltipp, kein langes Drücken, keine Zweifingergeste.

**Aufteilung des Bildschirms, von oben nach unten**

| Bereich | Lage | Inhalt |
|---|---|---|
| Freier Rand | oberste 6 %H | nichts, Platz für Kamera und Statusleiste |
| Obere Leiste | 14 %B hoch, direkt unter dem freien Rand | in der Mitte die Handgriffleiste (V), rechts der Gästezähler |
| Gäste | bis zur Arbeitsfläche | der Eingang in der Rückwand, davor die 2 Gäste direkt an der Theke, über ihnen die Sprechblasen, vor ihnen die Servierbretter. Ein Hocker ist bis auf einen schmalen Rand an den Seiten verdeckt, solange ein Gast darauf sitzt |
| Arbeitsfläche | 88 %B hoch | Lack der Theke mit den Handgriffen, nur bei M5 das Schneidebrett. Zwischen zwei Durchgängen Bestellkarten, Vorratsbretter und Knöpfe |
| Freier Rand | unterste 8 %H | nichts, Platz für die Wischgesten des Handys |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Die Arbeitsfläche zwischen zwei Durchgängen [V1] (V)**

| Element | Mitte | Größe | Reicht in y von bis |
|---|---|---|---|
| Bestellkarten | (−20, 23) und (20, 23) | 36 breit, 24 hoch | 11 bis 35 |
| Vorratsbrett Nigiri, Vorratsbrett Maki | (−22, −9) und (22, −9) | 40 breit, 32 hoch | −25 bis 7 |
| Knopf „Nigiri machen", Knopf „Maki machen" | (−22, −35) und (22, −35) | 40 breit, 14 hoch | −42 bis −28 |

- Plätze auf den Brettern: Nigiri 2 nebeneinander und 3 hintereinander, Maki 4 mal 4. Gefüllt wird von hinten links nach vorn rechts. Werden Stücke entnommen, rücken die übrigen in 0,2 Sekunden auf.
- Das Schieben beginnt immer auf einem Vorratsbrett. Der Weg nach oben führt über die Karten hinweg, sie reagieren nicht auf den Finger.
- Karten, Gäste und Sprechblasen anzutippen bewirkt nichts.
- In der Nigiri-Runde (2.7) fehlen das rechte Brett und der rechte Knopf. Die linken liegen schon an ihrem endgültigen Platz, so muss der Spieler später nichts umlernen (V).

**Gäste im Bild [V1, E-032]**

Den Rahmen setzt dieses Dokument, das Aussehen die Stilvorgabe.

- Jeder Gast sitzt über seiner Bestellkarte, also bei x = −20 und 20, höchstens 2 %B daneben.
- Über der Thekenkante sind Kopf, Halstuch und ein Streifen Brust zu sehen. Keine Anzeige verdeckt davon etwas, auch nicht während der Arbeit. Nur das Servierbrett steht vor der Brust.
- Ein Hocker ist in der Nahansicht bis auf einen schmalen Rand an den Seiten verdeckt, solange ein Gast darauf sitzt. Ist er leer, schaut die hintere Hälfte des Polsters über die Theke, das darf so bleiben.
- **Eingang (bestätigt, E-033):** eine Tür mit kurzem Vorhang in der Mitte der Rückwand, zwischen den beiden Plätzen. So sind beide Wege gleich lang. Davor liegt ein dunkler Boden, über den die Gäste gehen. Die Tür sitzt höher und weiter hinten als auf dem Vorschaubild. Wie viel, zeigt der technical-artist am Bild.
- Der Spieler sieht mindestens die letzten 3 Schritte (1,5 Sekunden) des Wegs.
- Unterwegs verdeckt kein Gast eine Sprechblase oder den Gästezähler.

**Untergrund (B-004, E-042)**

Der Spieler arbeitet direkt auf dem schwarzroten Lack der Theke. Ein helles Schneidebrett liegt nur da, wenn geschnitten wird: in der ersten Version bei M5, später auch beim Vorbereiten (N1). Beim Nigiri erscheint es nicht.
Grund: So bleibt die Spiegelung, die der Stakeholder ausdrücklich möchte (E-001), bei der Arbeit fast immer sichtbar. Beim Schneiden heben sich Linie und Schnitt auf hellem Holz besser ab, und das Brett kündigt an, dass jetzt geschnitten wird.

| Schneidebrett | Wert |
|---|---|
| Maße | 72 breit, 48 tief (auf dem Bildschirm die Höhe), 4 dick |
| Lage | flach auf dem Lack, nicht gedreht. Mitte bei M5 (0, −7) (V, siehe 2.5), bei N1 [Später] (0, 0) |
| Sichtbarer Lack bei M5 (Sicht 1,2-fach) | links und rechts je rund 7 %B, oben rund 22 %B, unten rund 8 %B (V) |
| Sichtbarer Lack bei N1 [Später] | links und rechts je 14 %B, oben und unten je 20 %B |
| Farbe | helles Holz nach Stilvorgabe |

- **Kommen und Gehen:** Es gleitet in den 0,4 Sekunden des Übergangs von links herein und nach links hinaus.
- **Nur Untergrund:** Es reagiert nicht auf den Finger. Gesten dürfen neben dem Brett beginnen und enden. Alle Positionen und Messungen gelten auf dem Bildschirm, die Dicke des Bretts verschiebt nichts.
- **Nach einer Unterbrechung** liegt es da, wenn M5 aktiv ist, sonst nicht.
- **Alles andere** liegt auf dem Lack: Reis, Lachsscheibe und Nigiri direkt, Maki auf der Bambusmatte, frisch Angerichtetes auf dem Teller, der Vorrat auf den Vorratsbrettern.
- Alle Schneide-Handgriffe beim Vorbereiten der Zutaten, N1 und weitere, benutzen dasselbe Brett [Später].

**Anzeigen**
- **Handgriffleiste:** nur während eines Durchgangs. Erledigte Handgriffe zeigen das Symbol ihrer Note, der aktive pulsiert, kommende sind kleine Punkte. Der Name hat höchstens drei Wörter, zum Beispiel „Reis formen".
  **Lage [V1, E-032] (V):** in der oberen Leiste, 60 breit, Mitte bei x = 0, auf eigenem dunklem Grund. Bisher lag sie direkt über der Arbeitsfläche. Dort säßen jetzt die Gäste dahinter, und sie verdeckte Halstuch, Brust und Servierbrett. Oben verdeckt sie nur Rückwand und Laternen.
  Der Spieler muss sie zum Spielen nicht lesen: Was zu tun ist, zeigt die Hilfe-Hand, und die Note zeigt sich sofort am Werkstück.
- **Bestellkarten [V1, E-034]:** zwei feste Stellen, passend zu den Hockern. Je bestellter Sorte eine Zeile: Bild, Zahl der noch fehlenden Stücke, kurzer Name, zum Beispiel „2 Maki". Ist die Zeile bedient, steht dort ein Häkchen statt der Zahl. Freie oder ganz bediente Plätze haben keine Karte. Eine einzelne Karte bleibt an ihrer Stelle und rückt nicht in die Mitte.
- **Vorratsbretter und Knöpfe [V1, E-034]:** siehe Tabelle oben. Die Stücke liegen sichtbar da, eine Zahl gibt es nicht (V).
- **Sprechblasen [V1, E-032, E-034]:** 16 breit und 14 hoch samt Zipfel, mittig über dem Gast, 2 %B über seinem Kopf. Zusammen sind das 16 %B über dem Kopf, bei 390 × 844 rund 62 der 70 Pixel, die bis zu den Laternen frei sind. Sie zeigen je Sorte eine Zeile mit der Zahl der noch fehlenden Stücke und dem Bild, sonst keinen Text. Höchstens sind das zwei Zeilen.
  Sie bleiben unter der oberen Leiste und überdecken weder ein Gesicht noch eine Laterne. Passt das auf einem kurzen Bildschirm nicht, rückt die Blase bis an den Kopf heran und wird dann kleiner, mindestens 14 breit und 12 hoch. Rückt die Sicht bei M5 heran, darf die obere Leiste eine Blase überdecken.
- **Qualität:** 1 bis 3 Blüten über dem Teller am Ende eines Durchgangs, siehe 2.6.
- **Gästezähler (V):** rechts in der oberen Leiste, ab x = 32, höchstens 16 breit. Er ersetzt den bisherigen Tellerzähler: ein Symbol und die Zahl der Gäste, die ihre ganze Bestellung bekommen haben. Kein Ziel, kein Höchstwert.
- **Nicht vorhanden:** Uhr, Geduldsbalken, Geld, Erfahrungsleiste, Menü, Einstellungen.

**Kamera:** feste Nahansicht über der Theke, die Gäste sitzen direkt dahinter (E-032). Der Spieler bewegt sie nicht. Nur bei M5 rückt sie auf das 1,2-Fache heran.
Die Sicht schräg von oben kommt später.

**Start:** Das Spiel öffnet direkt an der Theke, ohne Titelbild und ohne Text vorab. Beim allerersten Start sind beide Plätze und beide Vorratsbretter leer, und die Katze hoppelt herein (E-033, 2.7). Solange es noch keine Bestellungen gibt, hoppeln bei jedem Öffnen beide herein (E-036, 2.7 „Vorstufe").

## 6. Balancing-Zielwerte

Messbare Ziele für den Prototyp, die der spielspass-analyst prüft. „Neuer Spieler" heißt: hat das Spiel noch nie gesehen und bekommt keine Erklärung.
Die Ziele prüfen das Spiel, nicht den Spieler. Er sieht sie nie.

| Nr. | Zielwert | Soll | So wird gemessen | Zuletzt gemessen |
|---|---|---|---|---|
| 1 | Zeit bis zum ersten fertigen Nigiri, neuer Spieler | höchstens 60 Sekunden | vom ersten Bild bis zur letzten Blüte | |
| 2 | Dauer pro Durchgang, Durchgang 4 bis 10 | Nigiri 12 bis 20 Sekunden, Maki 20 bis 40 Sekunden | Median, vom Antippen des Knopfs bis zur letzten Blüte | |
| 3 | Anteil „Sauber", neuer Spieler, Durchgang 1 bis 3 | 35 bis 55 Prozent | saubere Handgriffe geteilt durch alle | |
| 4 | Anteil „Sauber", Durchgang 8 bis 10 | 60 bis 75 Prozent | wie Nr. 3, zeigt spürbares Besserwerden | |
| 5 | Verteilung der Stufen | Durchgang 1 bis 3: höchstens 15 Prozent Hausgemacht. Durchgang 8 bis 10: 40 bis 60 Prozent Prachtstück | Anteil der Durchgänge | |
| 6 | Freiwilliges Weiterspielen | mindestens 3 von 5 Testern beginnen Durchgang 11 | ohne Aufforderung | |
| 7 | Gäste je zehn Durchgänge (V) | 5 bis 9, in der Nigiri-Runde 2 bis 4 | Stand des Gästezählers nach Durchgang 10 | |
| 8 | Vorarbeiten wird entdeckt (V) | mindestens 3 von 5 Testern bis Durchgang 10 | mindestens ein Durchgang einer Sorte, von der zu Beginn schon so viele Stücke im Vorrat liegen, wie den Gästen zusammen fehlen (auch 0 bei 0) | |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Dafür hält das Spiel je Handgriff Sorte, Note, gemessene Abweichung und Dauer fest, je Durchgang Nummer, Sorte, Qualität, Dauer und den Vorrat zu Beginn, je Bestellung die Stückzahlen und die Zeit vom Hinsetzen bis zum letzten Stück.

Stellschrauben: Liegen Nr. 3 bis 5 daneben, zuerst die Grenzwerte der Handgriffe ändern, nicht die Punkte.
Liegt Nr. 1 daneben, zuerst die Hilfe-Hand verbessern. Liegt Nr. 7 daneben, zuerst die Liste der Bestellungen ändern.

N2, N4 und M4 wurden nach E-006 und E-010 entschärft. Die Zielwerte bleiben gleich, denn sie sind noch nie gemessen worden.
Liegt der Anteil „Sauber" über dem Soll, ist das kein Grund, einen Handgriff wieder hakelig zu machen. Dann zuerst den Zielwert prüfen.

**Was E-033 bis E-035 an den Zielwerten ändern:**
- Gezählt werden Durchgänge statt Teller. Nr. 7 und 8 sind neu.
- Nr. 1 enthält jetzt die 3 Sekunden, in denen die Katze hereinhoppelt. Das Soll bleibt, denn der Spieler darf schon vorher anfangen.
- Nr. 2 endet mit der letzten Blüte, weil das Servieren nicht mehr zum Durchgang gehört. Beim Maki bleibt es bei drei Schnitten, dazu kommen zwei Pausen von 0,4 Sekunden. Das bleibt in der Spanne.
- Nr. 7 folgt aus der Liste der Bestellungen in 2.7: Ein Gast braucht im Mittel 0,9 Nigiri und 3,2 Maki, also rund 1,3 Durchgänge. Zehn Durchgänge reichen im Mittel für 7 bis 8 Gäste.

**Was E-042 an den Zielwerten ändert:**
- Nr. 1 bleibt bei 60 Sekunden. Ohne das Schneiden ist das leichter zu schaffen.
- Nr. 2 sinkt beim Nigiri von 15 bis 25 auf 12 bis 20 Sekunden, weil einer von fünf Handgriffen entfällt. Das ist gerechnet, nicht gemessen.
- Nr. 5 bleibt. Mit vier Handgriffen sind 3 Blüten und 1 Blüte beim Nigiri etwas anders verteilt (2.6). Gibt es am Anfang zu oft nur 1 Blüte, ist die erste Stellschraube die Grenze für „Schöner Teller": 68 statt 70.
- Nr. 7 hat für die Nigiri-Runde einen eigenen Wert, denn dort braucht ein Gast im Mittel rund 3 Durchgänge.

Beim Anspielen wird darauf geachtet, ob das Hereinhoppeln des ersten Gasts als schöner Moment oder als Warten wirkt. Wirkt es als Warten, tritt die Katze sofort ein statt nach 0,5 Sekunden.

**Am Handy zu prüfen.** Diese Stellen bleiben vorerst, wie sie sind. Ändern wir etwas, dann möglichst nur Zahlen. Am wichtigsten ist die erste Zeile, denn daran liegt dem Stakeholder besonders (E-037). Die Spalte „Ab" sagt, mit welchem Schritt aus Abschnitt 1, „Reihenfolge der Inhalte", die Frage dran ist:

| Stelle | Ab | Frage | Wenn ja |
|---|---|---|---|
| Vorrat aufbauen und daraus bedienen | Bedienen | Fühlt es sich wie bloßes Ablegen an statt befriedigend? Gefragt wird nach dem ersten vollen Brett und nach dem ersten Gast, der ganz aus dem Vorrat bedient wurde | Die Stücke landen einzeln nacheinander mit leisem Klacken, auf dem Brett und beim Gast, insgesamt weiter in 0,6 Sekunden |
| N2 Reis formen | Nigiri | Will der Spieler zuerst die Lachsscheibe ziehen, statt den Reis zu formen? | Die Scheibe kommt erst im Übergang zu N3 von rechts herein |
| Hinüberschieben | Bedienen | Landen Stücke beim anderen Gast als gedacht? | Der Gast wechselt erst, wenn der Finger 8 %B über die Mitte hinaus ist |
| Nigiri-Runde | Bedienen | Wird es eintönig, immer nur Nigiri zu machen? | Gäste bestellen nur 2 oder 3 statt 2 bis 4 Nigiri |
| M2 Reis verteilen | Maki | Sucht der Spieler am Ende die letzten Lücken? | Erledigt schon ab 50 statt 57 Kästchen |
| M3 Gurke legen | Maki | Verdirbt der natürliche Bogen des Daumens die Note? | Grenzen 7 und 12 statt 5 und 10 %B |
| M5 Schneiden | Maki | Verdeckt der Finger die Linie so, dass „Sauber" Glück ist? Hier schneidet der Spieler zum ersten Mal. Die Antwort gilt später auch für N1 | „Sauber" bis 5 oder 6 statt 4 %B |
| M5 Schneiden | Maki | Fühlen sich die Pausen zwischen den Schnitten wie Stocken an? | 0,3 statt 0,4 Sekunden, beide Wege je 0,15 |
| M5 Schneiden | Maki | Ist der dritte Schnitt über alle vier Viertel (56 %B) zu lang für einen ruhigen Wisch? | Messstrecke nur y = 21 bis −21, der Rest schneidet sich von selbst |
| Bestellungen | Maki | Macht der Spieler zu oft dasselbe hintereinander, vor allem Nigiri? | 2+2, 2+3 und 2+4 aus der Liste streichen |

## 7. Ideen (nicht Teil der Spezifikation)

- Eigene Sushi-Kreationen zusammenstellen und auf die Speisekarte setzen
- Stammgäste mit Lieblingssushi
- Fotomodus für besonders schöne Teller und das eigene Restaurant
- Größere Vorratsbretter als Kauf beim Planen
- Einem Gast ein Stück extra schenken
