# Game-Design-Dokument

> **Vision bestätigt am 2026-12-31 (E-003), zuletzt geändert mit E-018, E-019, E-021, E-022, E-032 bis E-039, E-042 bis E-046, E-049 bis E-051, E-053, E-057 bis E-063, E-065, E-066 und E-068 bis E-081. Ausgearbeitet für die erste spielbare Version.**
> Gepflegt vom game-designer. Beschreibt das Spiel so genau, dass Entwickler ohne Rückfrage bauen können.
> Konkrete Zahlen statt Adjektive. Ideen stehen am Ende.
>
> **[V1]** = Teil der ersten spielbaren Version. **[Später]** = steht als Richtung fest, ist noch nicht ausgearbeitet und wird jetzt nicht gebaut.
> **(V)** = Vorschlag des Teams, vom Stakeholder noch nicht bestätigt.
> Alle Zahlen sind Startwerte des Teams und werden am Prototyp überprüft. Ausnahmen: Die Obergrenze der Automatik in Abschnitt 3 ist fest, ebenso der Ertrag, 8 Maki je Rolle und 1 Nigiri je Durchgang (E-035).

**Begriffe (E-034, E-035, E-044, E-045, E-060, E-062, E-065, E-069, E-072, E-077 bis E-080)**

| Begriff | Bedeutung |
|---|---|
| Durchgang | alle Handgriffe einer Sorte, einmal von vorn bis hinten. Er ergibt 1 Nigiri oder 8 Maki |
| Stück | ein einzelnes Nigiri oder ein einzelnes Maki. In Stücken wird bestellt und serviert |
| Ablage | das kleine Brettchen rechts für fertiges Sushi. Am Anfang hat es einen Platz für 1 Nigiri und einen für 1 Maki, das sind die 8 Stücke einer geschnittenen Rolle |
| Platz vor dem Chef | die Stelle direkt vor dem Spieler. Hier wird gearbeitet, und hier liegt das fertige Sushi auf dem Lack, bis der Spieler es weggibt |
| Vorrat | alles, was der Spieler fertig bereithält, auf der Ablage und vor dem Chef. Nicht zu verwechseln mit den „Vorräten", dem Lagerort für Zutaten (Abschnitt 3) |
| Lager | das Regal, aus dem der Spieler Zutaten holt. Sein Bestand ist gezählt (2.9, „Inventar mit Anzahlen") |
| Zutatenreihe | drei Schüsseln und der Nori-Platz am linken Rand (2.9) |
| Portion | so viel Reis, wie ein Nigiri braucht |
| Bestellung | die Stückzahlen, die ein Gast möchte, eine Sorte oder beide |
| Teller | der quadratische Keramikteller, den der Spieler einem Gast hinstellt (E-065). Einen Teller vor dem Chef gibt es nicht mehr |
| Tellerstapel | die frischen Teller, zwischen den beiden Gästen (2.7) |
| Wanne | die kleine Holzwanne mit Schaum ganz rechts neben den Gästen. Hierhin kommen benutzte Teller (2.7, E-080, **Annahme, wartet auf den Stakeholder**) |
| Wegwerfen | etwas nach unten aus der Arbeitsfläche hinausziehen und dort loslassen. Es ist dann weg. Einen Mülleimer gibt es nicht (2.7, E-077 bis E-079) |
| Pfotentaler | die Währung der Tiere, auch die einzelne runde Münze. Einzahl und Mehrzahl sind gleich: 40 Pfotentaler. Ihr Zeichen ist ein normales P mit einem senkrechten Strich von oben nach unten, wie beim Dollarzeichen (E-062). Es wird gezeichnet und nicht aus der Schrift genommen (V). Interne Namen in Daten und Code, etwa das Bild `bild-pfoetchen`, bleiben, sie sind nie zu sehen |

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

**Reihenfolge der Inhalte (E-042, geändert mit E-049 bis E-051).** So entstehen die Teile:

| Schritt | Inhalt | Stand |
|---|---|---|
| 1 | **Nigiri machen** (2.4) | [V1] |
| 2 | **Zutaten:** aus dem Lager holen, Lachs schneiden, in Schüsseln legen. Die erste Zutat bestimmt das Sushi (2.9) | [V1] |
| 3 | **Lachs-Maki,** mit Rollen und dreimal Halbieren (2.5) | [V1] |
| 4 | **Bedienen:** Gäste bestellen, der Spieler schiebt die Stücke über die Theke und kassiert ab (2.7) | [V1] |
| 5 | **Mehr Zutaten, mehr Sorten** (Abschnitt 4) | [Später] |
| 6 | **Reis zubereiten:** waschen, im Reiskocher kochen, würzen, abkühlen lassen (Abschnitt 3). Bis dahin kommt er fertig aus dem Lager | [Später] |

### Alle paar Sekunden: der Handgriff (2 bis 5 Sekunden) [V1]

Nahansicht an der Theke. Ein Handgriff ist eine kurze Aufgabe aus Wisch- oder Tippgesten, auf die sofort eine sichtbare Reaktion folgt.
Ein Durchgang hat drei Handgriffe beim Nigiri und sieben beim Maki (E-065).

| Sorte | Handgriffe | Dauer pro Durchgang | Ertrag (E-035) |
|---|---|---|---|
| Lachs-Nigiri | Reis formen, Fisch auflegen, andrücken (E-065) | 10 bis 16 Sekunden | 1 Stück |
| Lachs-Maki | Noriblatt legen, Reis verteilen (E-080), Lachs hinlegen, Lachs schneiden, Lachs einlegen (E-057), rollen, schneiden (E-065) | 22 bis 35 Sekunden | 8 Stücke |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Die Qualität eines Durchgangs kommt aus beidem: dem Geschick des Spielers [V1] und seiner Ausrüstung [Später].
Jeder Durchgang gelingt. Die Qualität entscheidet über die letzten 10 Prozent des Preises (E-022) und einen Teil des Trinkgelds (2.7).

### Alle paar Minuten: die Runde

**In der ersten Version [V1] (E-033, E-034, E-058, E-065):** Gast hoppelt herein und bestellt ein paar Stücke → der Spieler stellt ihm einen frischen Teller hin → er macht die Stücke oder hat sie schon bereitliegen → er schiebt sie hinüber, direkt von seinem Platz oder von der kleinen Ablage rechts (E-044) → der Gast freut sich, isst und möchte zahlen → der Spieler kassiert ab, samt Trinkgeld → der Gast hoppelt hinaus → der Spieler räumt den Teller in die Wanne (E-080) → nach einer Weile kommt der nächste.
Das wiederholt sich ohne Ende und ohne Abschluss. Der Spieler entscheidet nach jedem Durchgang selbst, was er als Nächstes macht, für eine Bestellung oder auf Vorrat.
Alle zwei bis drei Minuten geht eine Zutat zur Neige. Dann holt er neue aus dem Lager und schneidet sie, rund 20 Sekunden (2.9).
Zehn Durchgänge dauern rund vier bis fünf Minuten und machen rund acht Gäste satt.

**Im vollen Spiel an der Theke [Später], 3 bis 5 Minuten:**

1. **Zutaten vorbereiten (2.9):** holen, schneiden, in Schüsseln legen, später auch den Reis zubereiten. Das geschieht auf Vorrat und nicht bei jedem Sushi.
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
- Die Kamera fährt in 0,8 Sekunden von einer Sicht in die andere. Es ist sichtbar derselbe Raum mit denselben Gästen, derselben Ablage und demselben angefangenen Sushi.
- Eine laufende Geste gilt als abgesetzt. Alles Erreichte bleibt.
- Kein Gast wird ungeduldig, in keiner Sicht.

**Was weiterläuft, wenn der Spieler nicht selbst Hand anlegt [Später]:**

| Lage | Chef | Andere Helfer (erst in größeren Restaurants, E-038) |
|---|---|---|
| Spieler steht an der Theke | ruht, denn der Spieler ist selbst der Chef | arbeiten weiter (V) |
| Spieler plant, Spiel ist offen | arbeitet langsam, beginnt auch neue Durchgänge und füllt die Ablage | arbeiten weiter |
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

Dieser Abschnitt beschreibt nur die erste spielbare Version [V1]. Was mit E-065 bis E-081 wegfällt, steht gesammelt in 2.10.

### 2.1 Maße und Koordinaten

- **%B** ist ein Prozent der Bildschirmbreite. Alle Größen und Toleranzen stehen in %B, auch senkrechte.
- **%H** ist ein Prozent der Bildschirmhöhe.
- Die **Arbeitsfläche** ist 100 %B breit und 88 %B hoch. Ihre Unterkante liegt 8 %H über dem unteren Bildschirmrand.
- Positionen (x, y) zählen in %B ab der Mitte der Arbeitsfläche. x wächst nach rechts, y nach oben.
- Die Maße gelten auf dem Bildschirm, so wie der Spieler die Gegenstände sieht. Bei allem, was auf der Arbeitsfläche liegt, ist damit die Oberseite gemeint. Dass die Kamera schräg schaut, gleicht die Ansicht aus ([Entscheidung 0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md)), am Design ändert das nichts.
- Der Untergrund der Arbeitsfläche ist der Lack der Theke. Nur zum Schneiden liegt ein Schneidebrett darauf, siehe Abschnitt 5, „Untergrund".

### 2.2 Regeln für alle Handgriffe

**Zweck:** Jeder Handgriff soll sich wie echte Handarbeit anfühlen und nie bestrafen.

**Grundsatz (E-006):** Reihenfolge und Handgriffe folgen der echten Zubereitung. Jeder Handgriff ist eine einfache, verzeihende Geste.
Nichts ist hakelig oder kompliziert. Das Sushi-Machen ist meditativ und akkurat: Das Werkstück reagiert sofort und genau auf den Finger (E-010).
Das gilt für alle jetzigen und alle künftigen Handgriffe.

1. Die Handgriffe eines Durchgangs haben eine feste Reihenfolge. Es ist immer genau einer aktiv.
2. Es zählt ein Finger: der erste, der in der Arbeitsfläche aufsetzt (x von −50 bis 50, y von −44 bis 44, Rand eingeschlossen) (V).
   - Er zählt, bis er abhebt, auch wenn er die Arbeitsfläche unterwegs verlässt. Solange werden alle anderen Finger ignoriert.
   - Wer außerhalb aufsetzt, zählt nie und sperrt niemanden, auch nicht, wenn er später hineinrutscht. So stört ein Haltedaumen neben den Gästen oder ganz unten am Rand nicht. Drei Ausnahmen liegen in der Reihe der Gäste: der Tipp zum Abkassieren, der Griff zum Tellerstapel und der Griff zu einem benutzten Teller (2.7).
   - Hebt der zählende Finger ab, übernimmt keiner, der schon aufliegt. Es zählt der nächste, der neu in der Arbeitsfläche aufsetzt.
   - Ein Finger, der nicht zählt, gilt überall als nicht da, auch für die Hilfe-Hand.
   - Beispiel: Der Haltedaumen liegt bei (−48, 60). Setzt der andere Daumen bei (0, −30) auf, zählt dieser. Liegt der Haltedaumen dagegen bei (−48, 20), zählt er, und das Spiel wartet, bis er abhebt. Ob das am Handy stört, wird beim Anspielen beobachtet (Abschnitt 6).
3. Tempo zählt nie. Mittelwerte über einen Fingerweg werden über die zurückgelegte Strecke gebildet, nicht über die Zeit.
4. Ein Handgriff endet von selbst, sobald seine Bedingung „gilt als erledigt" erfüllt ist. Es gibt keinen Fertig-Knopf.
5. Danach folgt ein Übergang von 0,4 Sekunden zum nächsten Handgriff. Eingaben in dieser Zeit werden ignoriert. Liegt der Finger noch auf, muss er neu aufsetzen. Im Übergang gleiten alle Werkstücke an die Positionen, die beim nächsten Handgriff unter „Aufbau" stehen.
   **Nach dem letzten Handgriff gibt es keinen Übergang (E-065):** Das Sushi ist fertig und lässt sich sofort greifen, der Finger muss nur neu aufsetzen. Was dann noch hereingleitet, sperrt nichts (2.7).
6. Gesten, die keine Bedingung erfüllen (zu kurz, daneben), lösen nichts aus. Sie werden nicht bewertet und nicht kommentiert.
7. Der Spieler darf jederzeit absetzen. Der erreichte Stand bleibt stehen, er macht dort weiter.
8. Ein bewerteter Handgriff wird nicht wiederholt.

**Bewertung.** Jeder Handgriff bekommt eine von drei Noten. Die Grenzwerte stehen beim jeweiligen Handgriff und gelten einschließlich („bis 4" heißt kleiner oder gleich 4). Gemessene Abweichungen werden vor dem Vergleich nicht gerundet.

| Note | Punkte | Sofort sichtbar | Symbol in der Handgriffleiste | Vibration |
|---|---|---|---|---|
| Sauber | 100 | Glanzstreifen läuft in 0,5 Sekunden über das Werkstück | gefüllte Blüte | 20 Millisekunden |
| Ordentlich | 75 | 5 kleine Funken am Werkstück | gefüllter Kreis | keine |
| Eigenwillig | 50 | Werkstück wackelt einmal, 0,3 Sekunden | offener Kreis | keine |

*Das Spiel liest Punkte und Vibration aus `noten` in `game/content/balancing/balancing.json`, die Zeiten aus `bewegung`.*

Jede Note hat einen eigenen freundlichen Klang. Es gibt keinen Fehlerton, kein Rot und kein Kreuz.
Kann das Handy nicht vibrieren, entfällt die Vibration ersatzlos.

**Hilfe.** Eine durchscheinende Hand macht die Geste in Dauerschleife vor.
Beim ersten Durchgang jeder Sorte erscheint sie sofort zu Beginn jedes Handgriffs, danach nur, wenn 4 Sekunden lang kein Finger aufliegt.
Sie verschwindet, sobald ein Finger aufsetzt. Hilfe zu sehen hat keinen Einfluss auf die Note.
Was sie zwischen zwei Durchgängen zeigt, steht in 2.7, bei den Zutaten in 2.9.

### 2.3 Drei wiederkehrende Gesten

**Ablegen** (Fisch auflegen, Noriblatt legen, Lachs hinlegen und einlegen)

- Der Spieler setzt den Finger höchstens 28 %B neben der Mitte des Gegenstands auf und zieht ihn. So lassen sich auch die Enden der Lachsstreifen bei M3c greifen (28 %B von ihrer Mitte). Für fertiges Sushi und Teller gelten eigene Werte (2.7). Für Zutaten aus der Zutatenreihe gilt ein eigener, kleinerer Wert (unten).
- Der Gegenstand schwebt beim Ziehen mit seiner Mitte 10 %B über dem Finger, damit der Daumen ihn nicht verdeckt. Er gleitet beim Aufnehmen in 0,1 Sekunden dorthin.
- Am Ziel liegt ein heller Umriss.
- **Mindestweg (V):** Beim Loslassen zählt zuerst, wie weit der Finger von seinem Aufsetzpunkt entfernt ist, als gerade Strecke und nicht als zurückgelegter Weg. Sind es weniger als 5 %B, ist nichts geschehen: Der Gegenstand gleitet in 0,2 Sekunden dorthin zurück, wo er vor dem Aufnehmen lag. Es gibt keine Note, keinen Klang und keinen neuen Stand. Ab genau 5 %B gelten die nächsten beiden Punkte. Einzelheiten und Beispiele stehen unten.
- Gemessen wird dann der Abstand der Mitte des Gegenstands zur Zielmitte.
- Bis 20 %B Abstand gilt der Handgriff als erledigt. Darüber bleibt der Gegenstand liegen, wo er losgelassen wurde, und kann neu aufgenommen werden. Außerhalb der Arbeitsfläche losgelassen, gleitet er an den nächsten Rand der Arbeitsfläche.
- Bei „Sauber" rückt der Gegenstand in 0,1 Sekunden genau in die Zielmitte. Sonst bleibt er sichtbar versetzt liegen, aber nur ein wenig. Die Note richtet sich immer nach dem gemessenen Abstand, das Bild nach dieser Tabelle (V):

| Note | Sichtbarer Versatz bei N3, M1, M3a und M3c |
|---|---|
| Sauber | 0 |
| Ordentlich | 2 %B |
| Eigenwillig | 4 %B, mehr nie |

*Das Spiel liest diese Werte aus `versatz` in `balancing.json`.*

- Die Richtung des Versatzes ist die, in der die Mitte des Gegenstands beim Loslassen neben der Zielmitte lag. Dorthin gleitet er beim Absinken in 0,2 Sekunden. Der Versatz gehört mit Richtung zum Stand des Durchgangs, damit er nach einer Unterbrechung gleich aussieht.
- Das Noriblatt rückt im Übergang zu M2 genau in die Mitte, damit Reisfeld und Linie passen. Was beim Nigiri vom Versatz bleibt, steht in 2.4.
- Dieselbe Geste bringt fertiges Sushi auf die Ablage, frische Teller zu den Gästen und benutzte in die Wanne (2.7), dort ohne Note und mit zwei Abweichungen: Der Gegenstand rückt immer genau auf seinen Platz, und daneben losgelassen gleitet er in 0,2 Sekunden dorthin zurück, wo er lag. Der Mindestweg gilt auch dort.
- **Zutaten aus der Zutatenreihe (V):** Sie lassen sich greifen, wenn der Finger höchstens 10 %B neben der Mitte ihrer Schüssel oder ihres Platzes aufsetzt. Zu weit vom Ziel losgelassen, gleiten sie in 0,2 Sekunden dorthin zurück, statt liegen zu bleiben. Das gilt auch bei N3, M1 und M3a. So liegt nie etwas lose herum.
- **Kommt mehr als eines in Frage (V),** greift der Finger das, dessen Mitte ihm am nächsten ist. Das gilt für alles, was sich zwischen zwei Durchgängen und in der Reihe der Gäste greifen oder antippen lässt.

**Zum Mindestweg beim Ablegen (V).** Zweck: Ein Tipp legt nie etwas ab, auch wenn der Gegenstand dabei schon 10 %B über dem Finger schwebt. Dass er sich beim Antippen sofort hebt, bleibt so: Der Spieler sieht daran, dass er ihn ziehen kann.

| Was der Spieler tut | Was geschieht |
|---|---|
| Er tippt auf den Gegenstand, auch mehrmals | Er hebt sich und gleitet zurück. Er wandert nicht |
| Er trägt ihn herum und lässt fast am Aufsetzpunkt wieder los | Er gleitet zurück. Der Spieler hat ihn zurückgelegt |
| Er zieht kurz, aber mindestens 5 %B | Es zählt wie jeder andere Zug |
| Er setzt weiter als 28 %B neben der Mitte des Gegenstands auf | Nichts hebt sich, auch wenn der Finger danach darüberfährt. Er setzt neu auf |
| Er wird mitten im Zug unterbrochen | Der Gegenstand liegt wieder dort, wo er aufgenommen wurde, egal wie lang der Weg war (2.8) |

Beispiele zum Nachrechnen. Bei M3c liegen die Streifen mit ihrer Mitte bei (11, −34), das Ziel ist (11, −2):

| Fall | Aufsetzen | Loslassen | Fingerabstand | Mitte beim Loslassen | Abstand zum Ziel | Ergebnis |
|---|---|---|---|---|---|---|
| Tipp | (11, −20) | (11, −20) | 0 | (11, −10) | 8 | zurück nach (11, −34), M3c bleibt offen |
| Genau der Mindestweg | (11, −20) | (14, −16) | 5 | (14, −6) | 5 | erledigt, Ordentlich |
| Kurzer Zug | (11, −34) | (11, −26) | 8 | (11, −16) | 14 | erledigt, Eigenwillig |
| Kurzer Zug, noch zu weit weg | (11, −40) | (11, −33) | 7 | (11, −23) | 21 | bleibt bei (11, −23) liegen |
| Danach ein Tipp darauf | (11, −23) | (11, −23) | 0 | (11, −13) | 11 | zurück nach (11, −23), M3c bleibt offen |

Warum 5 %B: Das sind rund 20 Pixel bei 390 Pixeln Breite, mehr als ein Daumen beim Tippen üblicherweise verrutscht (Annahme, am Handy zu prüfen). Nur wer weit oberhalb der Mitte aufsetzt, bei M3c mehr als 8 %B, kann schon nach weniger als 5 %B nah genug am Ziel sein. Dann gilt der Zug als Tipp, der Gegenstand gleitet zurück, und der Spieler zieht neu. Der Mindestweg kostet also nie eine gute Note.

*Das Spiel liest den Wert aus `gesten.ablegenMindestweg` in `balancing.json`.*

**Linie folgen** (Lachs schneiden bei N1 und M3b, Maki schneiden)

- Eine gestrichelte Linie zeigt den Weg. Beide Richtungen sind erlaubt.
- Der Spieler setzt höchstens 15 %B neben der Linie auf. Der Schnitt entsteht direkt unter dem Finger.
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
| Linie folgen | bis 4 %B | bis 9 %B | darüber |
| Tippen (Mittel aller Tipps) | bis 5 %B | bis 9 %B | bis 12 %B |

*Das Spiel liest diese Werte aus `grenzwerte` und `gesten` in `balancing.json`.*

### 2.4 Lachs-Nigiri

Ein Durchgang ergibt immer 1 Nigiri aus einer Scheibe Lachs (E-035). Es wird groß dargestellt.

Ein Durchgang hat drei Handgriffe, N2 bis N4 (E-065). N1 ist das Schneiden des Lachses. Es geschieht vorab und steht in 2.9.

**Anfang (E-050):** Der Spieler zieht Reis aus der Schüssel vor sich hin (2.9, „Die erste Zutat"). Die Zutatenreihe bleibt bei allen drei Handgriffen stehen.

**N2 Reis formen** (kreisen)
- Aufbau: lockeres Reishäufchen, Mitte (0, 0). Darum eine Ellipse als Führung, 44 breit, 34 hoch. Die Zutatenreihe reagiert hier nicht auf den Finger, der Spieler darf auch über ihr kreisen.
- Geste: mit dem Finger zwei Runden um die Mitte des Reises kreisen. Der Finger darf überall in der Arbeitsfläche aufsetzen, der Kreis darf klein oder groß sein. Richtung frei, Richtungswechsel und Absetzen erlaubt.
- Zählweise: Gezählt wird der Winkel, um den sich der Finger um die Mitte (0, 0) bewegt. Beide Richtungen zählen als Fortschritt, nichts wird abgezogen. Nötig sind insgesamt 720 Grad, also zwei Runden. Auch Kreise neben der Mitte bringen Fortschritt, nur weniger. Ein Kreis muss nicht geschlossen sein.
- Nicht gezählt und nicht gemessen wird, solange der Finger näher als 3 %B an der Mitte oder außerhalb der Arbeitsfläche ist, denn dort ist der Winkel nicht sinnvoll. Kommt der Finger zurück, zählt es ab dieser Stelle weiter.
- Messung: Abstand zwischen Finger und Ellipse auf der Geraden durch die Mitte, gemittelt über den ganzen gezählten Fingerweg. Abstände über 15 %B zählen als 15 %B. Der Abstand bestimmt nur die Note, nie den Fortschritt.
- Noten: Sauber bis 5 %B, Ordentlich bis 10 %B, sonst Eigenwillig.
- Sofort: Der Reis dreht sich mit dem Finger um denselben Winkel in dieselbe Richtung. Dabei wird er in vier Bildern kompakter, zwei davon sind Zwischenstufen (V):

| Stufe | Gekreister Winkel | Größe (breit × hoch, ungedreht) | Aussehen |
|---|---|---|---|
| 1, locker | 0 bis unter 240 Grad | 34 × 30 | loses Häufchen mit Lücken, einzelne Körner liegen am Rand |
| 2, halb geformt | 240 bis unter 480 Grad | 34 × 25 | keine losen Körner mehr, der Rand ist noch wellig |
| 3, fast fertig | 480 bis unter 720 Grad | 33 × 20 | geschlossene Form, nur noch kleine Dellen |
| 4, fertiger Ballen | ab 720 Grad | 32 × 16 | eine der drei Fassungen unten |

- Das Häufchen ist zuerst fast rund und wird mit jeder Stufe schmaler. Keine Stufe ist breiter als 34, so bleibt der Reis auch gedreht innerhalb der Führung (34 hoch).
- Alle vier Stufen sind gleich dick (10, wie der Reis im Modell `lachs-nigiri`), damit beim Wechsel nichts springt. Der Wechsel dauert 0,15 Sekunden: Der Reis zieht sich kurz zusammen und ist dann die nächste Stufe. Er sperrt keine Eingabe. Abweichungen bis 1 %B bei Stufe 2 und 3 sind dem technical-artist überlassen.
- Fehlen die beiden Zwischenstufen noch, bleibt Stufe 1 bis 720 Grad zu sehen. An Geste und Note ändert das nichts.
- Erledigt bei 720 Grad: fertiger Reisballen, 32 breit, 16 hoch. Im Übergang dreht er sich auf dem kürzesten Weg quer. Seine Fassung hängt nur von der Note dieses Handgriffs ab (V):

| Note bei N2 | Fassung des Ballens |
|---|---|
| Sauber | glatt: gleichmäßig gerundet, keine Delle |
| Ordentlich | leicht uneben: 3 bis 4 einzelne Körner stehen rund 1 %B vor |
| Eigenwillig | knubbelig: 2 deutliche Beulen am Rand, je rund 2 %B, auf verschiedenen Seiten. Die Form ist schief, aber geschlossen |

- In allen drei Fassungen ist die Oberseite flach genug, dass die Lachsscheibe ohne Lücke aufliegt. Auch der knubbelige Ballen soll gemütlich aussehen und nicht misslungen.

**N3 Fisch auflegen** (Ablegen)
- Aufbau: Reisballen bei (0, 10). Ziel: (0, 10). Die Schüssel mit dem Lachs leuchtet sanft.
- Geste: eine Scheibe aus der Schüssel ziehen. Sie wächst beim Aufnehmen in 0,2 Sekunden auf 34 breit, 16 hoch, 4 dick. Ballen (10 dick) und Scheibe sind zusammen 14 dick, genau wie das fertige Modell `lachs-nigiri`.
- Sofort: Die Scheibe schwebt mit, ihr Schatten fällt auf den Reis.
- Erledigt: Die Scheibe sinkt ab und schmiegt sich an den Reis, je nach Note genau mittig oder um 2 oder 4 %B versetzt (2.3). Sie liegt also nie neben dem Reis.
- Ab hier besteht das Nigiri aus zwei Teilen, Ballen und Scheibe. Maßgeblich für alle Orte ist die Mitte des Ballens.

**N4 Andrücken** (Tippen)
- Aufbau: Nigiri bei (0, 10), also dort, wo es bei N3 entstanden ist (V, bisher (0, 0)). Zwei Markierungen bei (−10, 10) und (10, 10), wie zwei Finger, die den Fisch andrücken.
- Geste: jede Markierung einmal antippen, Reihenfolge frei. Welcher Tipp zählt, steht in 2.3.
- Sofort: Der Fisch gibt unter jedem Tipp nach und federt in 0,2 Sekunden zurück. Zählt der Tipp, verschwindet die Markierung. Tipps auf schon Gedrücktes federn nur.
- Erledigt nach dem zweiten gezählten Tipp. Note aus dem Mittel der zwei Abstände. **Damit ist das Nigiri fertig (E-065).** Die Blüten kommen sofort (2.6).
- Liegt die Scheibe versetzt, rückt sie mit jedem gezählten Tipp um ein Viertel des Versatzes zur Mitte. Nach N4 ist noch die Hälfte übrig, also 1 oder 2 %B (V). Andrücken hilft sichtbar, die Note von N3 bleibt.

**Das fertige Nigiri (E-065)**
- Es bleibt genau dort liegen, wo es angedrückt wurde: bei (0, 10) auf dem Lack, 34 breit, 16 hoch. Nichts gleitet, nichts wird untergeschoben. Der Spieler kann es sofort greifen und entscheidet, wohin es geht (2.7).
- **Was vom Versatz bleibt (V):** die Scheibe mit ihrem Rest aus N4, dazu die Fassung des Ballens. Beides ist zu sehen, solange das Nigiri vor dem Chef liegt.
- **Auf der Ablage und beim Gast** ist vom Versatz und von der Fassung des Ballens nichts mehr zu sehen. Sobald der Spieler das Nigiri aufnimmt, schrumpft es und wird zum fertigen Modell `lachs-nigiri`, immer gerade und mittig auf seinem Platz. Seine Qualität behält es.

### 2.5 Lachs-Maki

Ein Durchgang ergibt eine Rolle, und aus der Rolle werden immer 8 Maki (E-035). Er verbraucht ein Noriblatt, 3 Portionen Reis (E-072) und 1 Scheibe Lachs (2.9).
Er hat sieben Handgriffe: M1, M2, M3a bis M3c, M4 und M5 (E-065). Alle sieben werden bewertet.
Bei M1 bis M3c liegt alles um 11 %B nach rechts versetzt, damit die Zutatenreihe links frei bleibt (V).

**M1 Noriblatt legen** (Ablegen) beginnt den Durchgang (E-050)
- Aufbau: der freie Platz vor dem Chef. Ziel: (11, 6), der Umriss ist 60 breit, 48 hoch. Er erscheint, sobald der Spieler das Blatt anhebt.
- Geste: das oberste Blatt vom Nori-Platz ziehen. Es wächst dabei in 0,2 Sekunden auf 60 breit, 48 hoch.
- Erledigt: Das Blatt legt sich flach hin. Im Übergang gleitet die Bambusmatte, 72 breit, 60 hoch, von rechts darunter (V).

**M2 Reis verteilen** (erst herüberholen, dann ausstreichen, E-080)

Wieder so wie vor E-068. Der Stakeholder: „Also das mit dem Reis muss zurück, fand das vorher doch intuitiver. Reis von links rüber holen".
- Aufbau: Noriblatt auf der Matte bei (11, 6). Reisfeld darauf 60 breit, von x = −19 bis 41 und von y = −18 bis 20, Mitte (11, 1). Der Streifen darüber bis y = 30 bleibt frei. Die Schüssel mit dem Reis leuchtet sanft, bis er auf dem Blatt liegt.
- **1. Herüberholen, ein einziger Griff:** Reis in der Schüssel greifen (höchstens 10 %B neben ihrer Mitte) und aufs Blatt ziehen. Er schwebt dabei 10 %B über dem Finger, wie jede Zutat.
  - Losgelassen höchstens 30 %B neben der Mitte des Reisfelds, gleitet er in 0,2 Sekunden genau in dessen Mitte und liegt dort als lockeres Häufchen, 34 breit, 30 hoch. Weiter daneben oder unter dem Mindestweg (2.3) gleitet er in die Schüssel zurück.
  - Das Herüberholen hat keine Note. Danach gibt es keinen Übergang, der Spieler darf sofort streichen.
- **2. Ausstreichen:** mit dem Finger über das Blatt streichen. Wo er entlangfährt, liegt Reis. Er darf überall in der Arbeitsfläche aufsetzen, auch auf den Schüsseln. Das Häufchen wird im selben Maß kleiner, wie Kästchen bedeckt sind, und ist am Ende weg.
- **Absetzen ist erlaubt.** Alles bleibt liegen, der Spieler streicht irgendwo weiter. In die Schüssel greift er nicht noch einmal.
- **Verbrauch (E-072):** 3 Portionen je Rolle, auf einmal abgezogen, sobald das Häufchen auf dem Blatt liegt. Dass sie da sind, steht seit dem Noriblatt fest (2.9).
- Zählweise: Das Reisfeld hat 60 Kästchen, 10 nebeneinander und 6 übereinander. Ein Kästchen ist bedeckt, sobald der streichende Finger seiner Mitte auf 8 %B nahe kommt.
- Erledigt bei 57 bedeckten Kästchen, auch mitten im Zug. Die restlichen drei füllen sich von selbst.
- Messung: Anteil des Fingerwegs beim Ausstreichen, der mehr als 3 %B außerhalb des Reisfelds liegt. Das Herüberholen zählt nicht mit.
- Noten: Sauber bis 10 Prozent, Ordentlich bis 25 Prozent, sonst Eigenwillig. Der Reisrand ist bei jeder Note glatt.

**M3 Lachs in Streifen** (E-057): eine Scheibe wie beim Nigiri vor die Matte legen, einmal längs schneiden, beide Streifen zusammen auf den Reis schieben. Matte, Blatt und Reis liegen dabei wie nach M2.

**M3a Lachs hinlegen** (Ablegen)
- Ziel: (11, −34) auf dem Lack vor der Matte. Der Umriss ist 34 breit, 16 hoch.
- Geste: eine Scheibe aus der Lachsschüssel ziehen. Sie wächst beim Aufnehmen in 0,2 Sekunden auf 34 breit, 16 hoch, 4 dick.
- Erledigt: Die Scheibe ist verbraucht. Im Übergang rückt sie genau auf (11, −34), damit die Linie passt.

**M3b Lachs schneiden** (Linie folgen)
- Aufbau: die Scheibe bei (11, −34), direkt auf dem Lack, ohne Schneidebrett. Die Linie liegt waagerecht bei y = −34, von x = −14 bis 36, Messstrecke x = −6 bis 28.
- Geste: einmal der Länge nach durch die Scheibe wischen.
- Erledigt: Es werden immer zwei gleiche Streifen, je 34 breit und 8 hoch, auch bei krummem Schnitt. Im Übergang rücken sie auseinander und gleiten versetzt hin: der vordere um 11 nach rechts, der hintere um 11 nach links. Zusammen sind sie 56 breit und 16 hoch, so reicht der Lachs fast durch die ganze Rolle.

**M3c Lachs einlegen** (Ablegen)
- Aufbau: beide Streifen, gemeinsame Mitte (11, −34). Ziel: (11, −2) auf dem Reis, dort liegt ihr Umriss.
- Geste: beide zusammen in einem Zug auf den Reis schieben. Greifen darf der Spieler sie auch an den Enden.
- Erledigt: Die Streifen drücken sich leicht in den Reis. Ihr Versatz (2.3) verschwindet beim Rollen.

**M4 Rollen** (nach oben schieben)
- Aufbau: Im Übergang gleitet die Zutatenreihe nach links aus dem Bild und die Matte mit belegtem Noriblatt in die Mitte (0, 6). Unterkante des Blatts bei y = −18.
- Geste: nach oben wischen, in einem Zug oder mehreren. Der Finger darf überall in der Arbeitsfläche aufsetzen.
- Zählweise: Es zählt nur neuer Weg nach oben, insgesamt 48 %B. Weg nach unten dreht die Rolle nicht zurück.
- Messung: einmal über den ganzen Rollweg. Die seitliche Bewegung während des gezählten Wegs wird addiert, links negativ, rechts positiv, über alle Züge hinweg. Schräge = Winkel, dessen Tangens der Betrag dieser Summe geteilt durch 48 ist. Ein Bogen, der wieder zur Mitte zurückführt, gleicht sich also aus.
- Noten: Sauber bis 15 Grad (rund 13 %B seitlich), Ordentlich bis 25 Grad (rund 22 %B seitlich), sonst Eigenwillig.
- Sofort: Die Matte rollt sich im selben Maß mit dem Finger auf. Nach je 16 %B Rollweg, also dreimal, knistert das Noriblatt. Das ist nur Klang und wird nicht bewertet.
- Erledigt bei 48 %B: Die Rolle schließt sich mit einem Ruck, die Matte klappt weg. Die Rolle ist bei jeder Note gerade, 60 breit und 11 dick.

**M5 Schneiden** (Linie folgen, dreimal halbieren)

Die Rolle wird halbiert, die Teile werden wieder halbiert, bis es 8 Stücke sind (E-035). Das sind genau drei Schnitte (E-037): einer durch die ganze Rolle, einer durch beide Hälften, einer durch alle vier Viertel. Dafür legen sich die Teile zwischen den Schnitten von selbst hintereinander, sodass jeder Wisch alle zugleich trifft.

- Aufbau: Im Übergang gleitet das Schneidebrett, 72 breit und 48 hoch, von rechts unter die Rolle. Die Rolle liegt bei (0, 0), 60 breit wie das Noriblatt und 11 dick wie ein fertiges Stück. Die Sicht bleibt im ersten Probierstand, wie sie ist, sie rückt nicht heran.
- **Lage des Bretts (V):** Mitte (0, −6), bei allen drei Schnitten. Rolle, Teile, Linien und Messstrecken bleiben um (0, 0), wie in der Tabelle. Grund: Die Teile sind hoch, und die Kamera schaut schräg. Läge das Brett auch bei (0, 0), ragte das vorderste Viertel über die vordere Brettkante ([Entscheidung 0011](entscheidungen/0011-ansicht-gleicht-die-schraege-kamera-aus.md)).

| Schnitt | Was daliegt | Mitten der Teile | Linie (senkrecht, x = 0) | Messstrecke | Danach |
|---|---|---|---|---|---|
| 1 | die ganze Rolle, 60 breit, 11 hoch | (0, 0) | von y = 16 bis −16 | y = 5,5 bis −5,5 | 2 Hälften |
| 2 | zwei Hälften, je 30 breit, 11 hoch | (0, 5,5) und (0, −5,5) | von y = 21 bis −21 | y = 11 bis −11 | 4 Viertel |
| 3 | vier Viertel, je 15 breit, 11 hoch | (0, 16,5), (0, 5,5), (0, −5,5) und (0, −16,5) | von y = 32 bis −32 | y = 22 bis −22 | 8 Stücke, je 7,5 breit |

*Das Spiel liest diese Werte aus `schnitte` in `game/content/rezepte/lachs-maki.json`.*

- Geste: je Schnitt einmal senkrecht über alles wischen, was daliegt. Die Linie liegt immer in der Mitte, sie wird nur länger. So bleibt die Bewegung jedes Mal dieselbe. Absetzen und Weitermachen ist wie bei jeder Linie erlaubt (2.3).
- Die Teile liegen dicht an dicht, ohne Lücke. Alle vier Viertel zusammen sind 44 hoch und stehen vorn und hinten mit rund 3 %B Rand auf dem Brett, weil es 6 %B tiefer liegt (V). Die Oberseite des hintersten Viertels erscheint im Bild trotzdem über der hinteren Brettkante, denn das Teil ist hoch. Das ist kein Fehler.
- Sofort: Das Messer folgt dem Finger, die Teile rücken nach jedem Schnitt 1 %B auseinander, je zur Hälfte nach links und rechts.
- **Zwischen zwei Schnitten** liegen 0,4 Sekunden, für sie gilt Regel 5 aus 2.2. In dieser Zeit ordnen sich die Teile von selbst, der Spieler muss nichts umlegen:
  - Immer erst nach hinten oder vorn (0,2 Sekunden), dann zur Mitte (0,2 Sekunden). So schiebt sich kein Teil durch ein anderes.
  - Nach Schnitt 1: die rechte Hälfte nach hinten, die linke nach vorn, dann beide zur Mitte auf (0, 5,5) und (0, −5,5).
  - Nach Schnitt 2: das hintere rechte Viertel ganz nach hinten, das vordere rechte ganz nach vorn, die beiden linken warten. Dann alle zur Mitte, die rechten auf (0, 16,5) und (0, −16,5), die linken auf (0, 5,5) und (0, −5,5).
- Erledigt nach dem dritten Schnitt. Eine einzige Note für den ganzen Handgriff, aus dem einfachen Mittel der drei Schnittwerte. Jeder Schnitt zählt gleich viel, auch wenn die Strecken verschieden lang sind. Die Grenzwerte bleiben die für Schnitte.
- Es werden immer genau 8 Stücke, auch bei krummen Schnitten. Kein Stück geht verloren.

**Die fertigen Maki (E-065), Einzelheiten (V)**
- Mit dem dritten Schnitt sind sie fertig. Die Blüten kommen sofort (2.6), und der Spieler kann sie sofort greifen.
- Jedes Stück kippt an seinem Platz in 0,2 Sekunden auf die Schnittfläche, damit der Lachs zu sehen ist. Danach liegen sie in zwei Spalten und vier Reihen, jedes 11 im Durchmesser: Mitten bei x = −5,75 und 5,75, y = 17,25, 5,75, −5,75 und −17,25. Zusammen sind das 22,5 breit und 45,5 hoch, Mitte (0, 0).
- Das Schneidebrett gleitet in 0,4 Sekunden unter ihnen nach rechts hinaus, sie liegen dann auf dem Lack.
- Beides ist nur Bild und sperrt keine Eingabe. Greift der Spieler schon vorher zu, hängen die Stücke gleich als Gruppe am Finger.

**Später:** Fassungen je Note, bei M2 ein glatter, leicht welliger oder ausgefranster Reisrand, bei M4 eine gerade, leicht konische oder deutlich konische Rolle.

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
| ab 90 | Prachtstück | 3 Blüten, das Sushi selbst leuchtet von der dritten Blüte an kräftig und warm auf (E-076, E-077), dazu Funken (unten) |

*Das Spiel liest diese Werte aus `qualitaetsstufen` in `balancing.json`.*

Rechenbeispiele:

| Durchgang | Noten | Rechnung | Ergebnis |
|---|---|---|---|
| Nigiri | 2 Sauber, 1 Ordentlich | 275 / 3 = 91,67 | 92, Prachtstück |
| Nigiri | 1 Sauber, 1 Ordentlich, 1 Eigenwillig | 225 / 3 = 75 | 75, Schöner Teller |
| Maki | 4 Sauber, 3 Ordentlich | 625 / 7 = 89,29 | 89, Schöner Teller |
| Maki | 7 Eigenwillig | 350 / 7 | 50, Hausgemacht |

Das Schneiden des Lachsblocks (N1) zählt nicht zur Qualität (E-053, 2.9). Der Schnitt in Streifen (M3b) zählt, denn er gehört zum Durchgang (V).

**Anzeige (E-065), Einzelheiten (V):** Bewertet wird mit dem letzten echten Handgriff: beim Nigiri mit dem zweiten gezählten Tipp, beim Maki mit dem dritten Schnitt.
- **Sofort:** In diesem Moment erscheinen die erste Blüte und der Name der Stufe, die nächsten Blüten je 0,3 Sekunden später.
- **Ort:** Die Blüten, je 8 groß, stehen nebeneinander über dem Sushi. Die Unterkante der Reihe liegt beim Nigiri bei y = 24, bei den Maki bei y = 25 (bisher 29, da stieß die mittlere an den Tellerstapel). Der Name steht unter dem Sushi, Oberkante bei y = −2 und y = −27.
- **Abstand zum Stapel:** Im Bild bleiben immer mindestens 2 %B frei. Ist es auf einem kurzen Bildschirm enger, rückt die ganze Reihe so weit herunter. Sie darf dann die hinterste Reihe Maki um bis zu 3 %B überdecken. Der Stapel bleibt, wo er ist.
- **Abstand zur Hilfe-Hand:** Die Hand weicht den Blüten. Solange Blüten oder Name zu sehen sind, erscheint sie nicht, auch nicht beim ersten Mal. Sie kommt, sobald beide verblasst sind, also höchstens 2,2 Sekunden nach dem letzten Handgriff, und zeigt dann „sofort" oder nach 4 Sekunden ohne Finger wie sonst (2.7). Die 4 Sekunden laufen schon ab dem letzten Handgriff. Der Spieler darf die ganze Zeit greifen.
- **Der Spieler wartet nie darauf:** Die Anzeige sperrt nichts und fängt keinen Finger ab. Nimmt er das Sushi gleich weg, laufen die Blüten an ihrer Stelle zu Ende. Beginnt er schon den nächsten Durchgang oder öffnet das Lager, verblassen sie in 0,2 Sekunden.
- 1 Sekunde nach der letzten Blüte verblassen Blüten und Name in 0,6 Sekunden. Später erscheinen sie nicht wieder, weder vor dem Spieler noch auf der Ablage.
- **Leuchten beim Prachtstück (E-077):** Der Stakeholder: „Ja darf kräftig leuchten, vllt ein kleiner Partikeleffekt dazu?" Mit der dritten Blüte leuchtet das ganze Sushi goldwarm auf: 0,2 Sekunden heller werden, 0,6 halten, 0,4 ausklingen. Am hellsten Punkt ist der Unterschied auf dem Handy auf den ersten Blick zu sehen, auch am weißen Reis, und Lachs und Nori bleiben zu erkennen. Ringsum liegt ein weicher Schein, 4 %B breit.
- **Funken (E-077):** zugleich steigen 12 kleine goldene Funken vom Rand des Sushi auf, je rund 1 %B groß, 8 bis 14 %B hoch, leicht nach außen. Sie starten über 0,3 Sekunden verteilt und verblassen je nach 0,8 Sekunden. Bei acht Maki sind es auch 12 zusammen. Einmal, ohne Wiederholung, ohne eigenen Klang.
- Leuchten und Funken sperren nichts. Das Leuchten bleibt am Sushi, auch wenn es gerade am Finger hängt. Ist es schon beim Gast oder auf der Ablage, endet es dort. Funken, die schon fliegen, fliegen an ihrer Stelle zu Ende.
- Die Zahl wird nicht gezeigt. Nicht erreichte Blüten werden nicht als Lücken gezeigt.

**Qualität einer Bestellung (V):** Durchschnitt aller bestellten Stücke, die der Gast bekommen hat, kaufmännisch gerundet. Falsches Essen (2.7) zählt nicht mit. Danach richten sich nach denselben Stufen seine Freude und ein Teil des Trinkgelds (2.7).
Beispiel: 2 Nigiri mit 92 und 75, dazu 2 Maki mit je 89, sind 345 / 4 = 86,25, gerundet 86, also 2 Blüten.

### 2.7 Ablage, Gäste und Bestellungen

**Zweck:** Jedes Stück hat jemanden, der sich darauf freut. Der Spieler bestimmt, was er wann macht, und darf in Ruhe vorarbeiten.

**Leitgedanke (E-037):** Sich einen kleinen Vorrat aufzubauen und daraus zu bedienen soll sich befriedigend anfühlen. Die Handgriffe bleiben realistisch, beim Vorrat geht der Spaß vor. Kleine Portionen passen dazu, denn Tiere essen keine Menschenportionen.
Der Stakeholder: „ich will es realistisch aber es wurde mehr Spaß machen sich einen kleinen Vorrat zu bauen und aus dem dann zu bedienen, das könnte sehr befriedigend sein."

**Ablauf in Kürze (E-044, E-065):** Jeder Gast bekommt einen frischen Teller. Der Spieler macht Sushi. Dann gibt er es direkt einem Gast, oder er legt es selbst nach rechts auf die Ablage und macht das nächste. Verteilt wird von beiden Orten aus. Hat der Gast gezahlt, räumt der Spieler den Teller in die Wanne.

#### Die Ablage rechts [V1, E-044, E-045]

- **Ort:** ein kleines Brettchen rechts auf der Theke, neben dem Platz vor dem Chef. Maße (V) stehen in Abschnitt 5.
- **Plätze am Anfang:** einer für 1 Nigiri und einer für 1 Maki. „1 Maki" sind die 8 Stücke einer Rolle. Jede Sorte hat ihren eigenen Platz. Das ersetzt die früheren Startwerte von 6 Nigiri und 16 Maki.
- **Nur Fertiges:** Auf die Ablage kommt Sushi erst nach dem letzten Handgriff, Maki also nur geschnitten.
- **Angebrochene Rolle (V):** Der Maki-Platz fasst 8 Stücke, egal aus welcher Rolle. Liegen dort noch welche, darf Neues dazu, bis er voll ist.
- **Nichts verdirbt.** Stücke bleiben unbegrenzt liegen, verlieren keine Qualität und verschwinden nie von selbst.
- **Zu sehen** ist sie zwischen zwei Durchgängen. Beginnt ein Durchgang, gleitet sie im Übergang von 0,4 Sekunden nach rechts aus dem Bild, damit die Arbeitsfläche frei ist. Danach gleitet sie wieder herein (V).
- **Größe der Stücke auf der Ablage und beim Gast (V):** Nigiri 14 breit und 7 hoch, Maki 6 im Durchmesser.
- **Aufwerten [Später]:** Die Ablage lässt sich später vergrößern (E-044). Wo und womit, ist offen, siehe Abschnitt 3.

#### Der Platz vor dem Chef [V1, E-044]

- Nach dem letzten Handgriff bleibt das fertige Sushi vor dem Spieler auf dem Lack liegen, genau dort, wo es fertig wurde (E-065): das Nigiri bei (0, 10), die acht Maki um (0, 0) (2.4, 2.5). Nichts gleitet von selbst auf die Ablage.
- **Kein Warten (E-065), Einzelheiten (V):** Mit dem letzten Handgriff gleiten Ablage und Lagergriff in 0,4 Sekunden herein, nach einem Maki auch die Zutatenreihe. Das sperrt keine Eingabe. Was hereingleitet, zählt vom ersten Moment an so, als stünde es schon an seinem Platz. Der Spieler darf das Sushi also sofort greifen und loslassen, wo er will.
- **Der Spieler hat die Wahl:** einem Gast geben (unten, „Servieren"), auf die Ablage legen, wegwerfen oder liegen lassen. Liegen bleiben darf es, so lange er mag.
- **Solange dort etwas liegt, beginnt kein neuer Durchgang,** auch wenn es nur ein Rest Maki ist.
- **Daran merkt er es (V):** Zieht er trotzdem eine Zutat vor sich hin, gleitet sie zurück, und das fertige Sushi wippt einmal. Dasselbe Wippen kommt beim Tipp auf den Lagergriff. Sonst geschieht nichts. Es gibt keinen Hinweistext und keinen Fehlerton.
- Ist das letzte Stück weg, ist der Platz sofort frei. Der Spieler muss nicht warten, bis die Stücke beim Gast angekommen sind.

**Auf die Ablage legen [V1, E-044], Einzelheiten (V):** die Geste „Ablegen" aus 2.3, ohne Note.

1. Der Finger setzt auf dem fertigen Sushi auf oder höchstens 5 %B neben dem Rand eines Stücks. Alle Stücke heben sich, schrumpfen in 0,1 Sekunden auf die Größe der Ablage und schweben als Gruppe 10 %B über dem Finger.
2. Ist auf der Ablage noch Platz für die Sorte, leuchtet dort ihr Umriss.
3. Der Spieler lässt los, wenn die Mitte der schwebenden Gruppe höchstens 20 %B neben der Mitte der Ablage ist. Dann gleiten die Stücke in 0,2 Sekunden auf ihren Platz und setzen mit leisem Klacken auf.

| Fall | Was geschieht |
|---|---|
| Nigiri-Platz ist belegt | Kein Umriss. Das Nigiri gleitet in 0,2 Sekunden zurück, das auf der Ablage wippt einmal. Der Spieler gibt zuerst eines der beiden einem Gast oder wirft eines weg |
| Maki-Platz ist teilweise belegt | Es gleiten so viele Stücke hinüber, wie Platz haben. Der Rest gleitet vor den Chef zurück. Erst wenn auch der weg ist, ist der Platz vor dem Chef frei |
| Maki-Platz ist voll | wie beim belegten Nigiri-Platz |
| Nur angetippt oder weniger als 5 %B neben dem Aufsetzpunkt losgelassen (Mindestweg, 2.3) | Alles gleitet in 0,2 Sekunden zurück. Das wird vor allen anderen Zeilen geprüft |
| Weder über der Ablage noch unten hinaus noch weit genug nach oben losgelassen | Alles gleitet in 0,2 Sekunden an seine Stelle vor dem Chef zurück und sieht dort wieder aus wie vorher, in voller Größe |
| Von der Ablage zurück vor den Chef | Das gibt es nicht und ist nie nötig |

Einmal wippen dauert überall 0,2 Sekunden, wie das Federn bei N4 (V).

**Alles belegt (E-046, geändert mit E-066):** Liegt vor dem Chef etwas und passt es nicht auf die Ablage, geht nichts Neues, bis ein Gast etwas abnimmt oder der Spieler etwas wegwirft. Der Stakeholder: „Wenn's Brett voll ist, ist's voll". Nichts blinkt, nichts mahnt, kein Text erscheint.
**Festsetzen kann sich der Spieler nicht:** Was vor ihm liegt, angefangen oder fertig, kann er immer wegwerfen, ohne auf einen Gast zu warten (E-076). Zwischen zwei Durchgängen gilt das auch für die Ablage und die Schüsseln. Frische Teller gibt es immer, und Zutaten bekommt er auch ohne Geld (2.9).

#### Wegwerfen [V1, E-066, E-069, E-076 bis E-079], Einzelheiten (V)

**Zweck:** Der Spieler macht jederzeit selbst Platz. Wegwerfen kostet nichts außer der Zutat. Es ersetzt den Deckel und das Zurückräumen ins Lager (E-059).
**Ohne Eimer:** Im Bild steht nichts dafür, kein Eimer und kein Zeichen. Der Stakeholder zum Eimer: „den finde ich störend", und zum Wegwischen „zum Betrachter": „Muss man nur bisschen drauf aufpassen, dass es nicht aus Versehen trihgert".

**Die Geste:** greifen, nach unten aus der Arbeitsfläche hinausziehen, dort loslassen. Es zählt der Finger, nicht der Gegenstand, der 10 %B darüber schwebt. Weg ist etwas nur, wenn beim Loslassen alle drei Punkte stimmen:
1. Der Finger ist tiefer als y = −46, also mehr als 2 %B unter der Unterkante der Arbeitsfläche. Das gilt über die ganze Breite und hinunter bis zum Bildschirmrand.
2. Er ist dort mindestens 8 %B tiefer als beim Aufsetzen. Wer ohnehin schon ganz unten greift, wirft also nicht durch ein kleines Abrutschen weg.
3. Unter dem Gegenstand leuchtet kein Ziel, das ihn aufnimmt (unten, „Vorrang").

Das Tempo zählt nie. Wer schwungvoll nach unten wischt, aber noch in der Arbeitsfläche abhebt, wirft nichts weg, der Gegenstand gleitet zurück wie bei jedem Zug daneben.

- **Kurze Bildschirme:** Unter der Grenze bleiben bei 390 × 844 rund 15 %B, bei 360 × 640 rund 12 %B bis zum Bildschirmrand. Ist der Streifen unter der Arbeitsfläche einmal schmaler als 12 %B, liegt die Grenze genau auf ihrer Unterkante (y = −44). Rutscht der Finger unten vom Bildschirm, gilt das als dort losgelassen. Bricht dagegen das Handy die Berührung ab, etwa durch seine eigene Wischgeste oder einen Anruf, ist nichts weg (2.8).
- **Der Spieler sieht es vorher:** Sobald Loslassen wegwerfen würde, kippt der Gegenstand in 0,1 Sekunden um 20 Grad zum Betrachter, schrumpft auf 80 Prozent und wird halb durchsichtig. Alles Übrige von derselben Stelle springt dabei mit an den Finger. Fährt er wieder hoch, wird alles in 0,1 Sekunden wie vorher.
- **Loslassen:** Alles rutscht in 0,2 Sekunden nach unten aus dem Bild und verblasst, mit einem leisen, weichen Wischen. Keine Nachfrage, kein Abzug, kein trauriger Ton, kein Zähler. Zurückholen geht nicht. Kein Gast reagiert.
- **Danach:** Der Platz ist sofort frei. Eine geleerte Schüssel bleibt stehen und nimmt jede Zutat auf (2.9).
- **Vorrang beim Loslassen:** zuerst ein leuchtendes Ziel, dann das Wegwerfen, dann der Gast. Das betrifft nur zwei Stellen:
  - **Rechts unten, etwa ab x = 14:** Ist auf der Ablage Platz für das fertige Sushi vor dem Chef, legt der Spieler es dort ab, statt es wegzuwerfen. Ist kein Platz, leuchtet nichts, und er wirft es auch dort weg.
  - **Links unten, etwa bis x = −15:** Passt eine geholte Zutat in die unterste Schüssel, räumt er sie ein. Weiter rechts wirft er sie weg.

**Was weg darf:** alles, was vor dem Chef liegt, angefangen oder fertig, in jedem Handgriff (bestätigt, E-076), dazu Ablage und Zutatenreihe:

| Der Spieler zieht | Wann | Weg ist |
|---|---|---|
| das fertige Sushi vor dem Chef | zwischen zwei Durchgängen | alles, was dort liegt |
| ein angefangenes Sushi | in jedem Handgriff | alles, was dazugehört, auch Scheibe und Streifen vor der Matte |
| eine geholte Zutat, ganz, halb oder fertig geschnitten | bis sie eingeräumt ist | alles davon, auch die schon geschnittenen Scheiben |
| ein Stück von der Ablage | zwischen zwei Durchgängen | alles von seinem Platz, also das Nigiri oder alle Maki |
| Reis oder Lachs aus einer Schüssel | zwischen zwei Durchgängen | der ganze Inhalt der Schüssel, mit einem Zug (bestätigt, E-076) |
| ein Blatt vom Nori-Platz | zwischen zwei Durchgängen | der ganze Stapel |

- **Was sich nicht wegwerfen lässt:** Teller und was schon beim Gast liegt. Sie gleiten zurück.
- **Eine Zutat, die der Spieler während eines Durchgangs aus der Zutatenreihe zieht,** lässt sich auch nicht wegwerfen. Für sie gibt es unten keine Grenze und kein Kippen, beim Loslassen gilt allein der Handgriff. Wichtig ist das bei M3a: Dort ist der Finger für „Sauber" schon bei y = −44 und darf tiefer sein.
- Liegt eine geholte Zutat da oder ist das Regal offen, lassen sich Ablage und Zutatenreihe nicht leeren. Liegt fertiges Sushi vor dem Chef, geht es.

**Angefangenes wegwerfen (E-076), Einzelheiten (V)**

Der Stakeholder: „das Zeug was aufm Tisch liegt nicht wegräumen zu können wäre unnatürlich".

1. **Greifen:** an der Sache selbst, höchstens 28 %B neben der Mitte eines Teils, das vor dem Chef liegt: Ballen, Blatt, Scheibe, Streifen, Rolle oder geschnittene Teile. Das ist der Greifradius vom Ablegen (2.3). Einen Knopf dafür gibt es nicht.
2. **Das Ende des Zugs entscheidet:** Weggeworfen wird nur beim Loslassen unter der Grenze. Bis der Finger dort ist, gilt der Zug ganz normal für den Handgriff, der gerade dran ist. Unter der Grenze ruht der Handgriff. Fährt der Finger wieder hinauf, geht er weiter, und was schon geschafft war, bleibt.
3. **Der Handgriff geht vor:** Wird er im selben Zug erledigt, endet der Zug dort wie immer (2.2, Regel 5). Zum Wegwerfen setzt der Spieler neu auf.
4. **Ein Zug, der schneidet, wirft nie weg,** auch wenn der Schnitt noch nicht durch ist. So darf jeder Wisch nach unten über das Brett hinauslaufen. Zum Wegwerfen greift der Spieler mehr als 15 %B neben der Linie.

| Handgriff | Was der Zug auf dem Weg nach unten tut |
|---|---|
| N2, M4 und M2, wenn der Reis schon liegt | N2 zählt den gekreisten Winkel, M2 den gestrichenen Weg, M4 nur Weg nach oben, also nichts |
| N4 | Der Tipp zählt beim Aufsetzen. War es der letzte, ist das Nigiri fertig, und der Spieler wirft es mit einem neuen Zug weg |
| M3b, M5 und N1 | Höchstens 15 %B neben der Linie aufgesetzt, schneidet der Finger. Sonst trägt er. Zu greifen ist das Werkstück bei N1 links am Filet, bei M3b am Blatt, bei M5 links oder rechts der Linie an Rolle oder Brett |
| M3c | An den Streifen gegriffen, schweben sie mit wie beim Einlegen. Am Blatt gegriffen, trägt er |
| N3, M3a und M2, solange der Reis noch in der Schüssel ist | Der Finger trägt, denn der Handgriff selbst beginnt in der Schüssel |

- **Trägt** heißt: Ab 5 %B Weg schwebt alles, was dazugehört, 10 %B über dem Finger mit. Woanders losgelassen, gleitet es in 0,2 Sekunden an seine Stelle zurück, und der Handgriff steht, wie er war. In den übrigen Fällen springt es erst unter der Grenze an den Finger.
- **Geholte Zutat:** Für sie gelten dieselben Regeln. Der Reiszuber, der Nori-Stapel und fertig geschnittener Lachs lassen sich überall greifen wie beim Einräumen (2.9). Ein noch nicht fertig geschnittenes Filet lässt sich nur wegwerfen.
- **Verbraucht ist verbraucht:** Was schon verarbeitet oder geholt war, ist weg und wird nicht erstattet. Liegt bei M2 schon Reis auf dem Blatt, gehören die vollen 3 Portionen dazu. Was noch in den Schüsseln liegt, bleibt dort.
- **Danach** ist der Platz sofort frei. Matte oder Schneidebrett gleiten nach rechts hinaus, Ablage und Lagergriff herein, nach M4 und M5 auch die Zutatenreihe (0,4 Sekunden, ohne zu sperren). Die Handgriffleiste verschwindet. Es gibt keine Blüten und keine Qualität, und der Durchgang zählt nirgends als gemacht.
- **Hilfe-Hand:** Sie zeigt das Wegwerfen nie von sich aus, außer wenn sonst nichts mehr geht (unten, Fall 6, und 2.9, Fall 4). Dann greift sie die Sache, zieht sie gerade nach unten bis y = −52 und lässt dort los. Ein blasses Abbild der Sache geht mit und kippt unten, so wie beim echten Zug. Bei Angefangenem und Geholtem geht es immer weiter, dort zeigt sie nur den Handgriff oder das Einräumen.

#### Einen Durchgang beginnen [V1]

- Die erste Zutat bestimmt das Sushi, es gibt keinen Knopf (E-050). Die Regeln stehen in 2.9.
- Der Durchgang gehört zu keiner Bestellung. Der Spieler darf vorarbeiten, auch ohne Gast und auch, wenn der Platz der Sorte auf der Ablage belegt ist. Dann bleibt das Neue eben vor ihm liegen.
- Während der Arbeit sind Ablage und Lagergriff ausgeblendet. Tellerstapel, Wanne, Teller und Sprechblasen der Gäste bleiben zu sehen.

#### Bestellung [V1, E-033, E-034]

- An der Theke stehen 2 Hocker: links und rechts (E-018). Ein Hocker ist ein Platz.
- Ein Gast bestellt Stückzahlen, eine Sorte oder beide gemischt, zum Beispiel 2 Maki und 2 Nigiri. Die Anzahl ist zufällig.
- **Diese 8 Bestellungen gibt es (V), alle gleich wahrscheinlich,** zusammen je 2 bis 5 Stücke (Nigiri + Maki): 1+2, 1+3, 1+4, 2+2, 0+2, 0+3, 0+4, 2+0.
- **Warum so:** Die Mengen passen zur kleinen Ablage. Mehr als 4 Maki möchte niemand, eine Rolle reicht also immer für beide Gäste. Mehr als 2 Nigiri auch nicht, das sind eines auf der Ablage und eines vor dem Chef.
- Im Mittel sind das 0,9 Nigiri und 2,5 Maki je Gast, rund 25 Sekunden Arbeit. Auf eine Rolle kommen knapp drei Nigiri, die Handgriffe wechseln sich also ab.
- Zwei Bestellungen, die nacheinander entstehen, sind nie genau gleich (V).
- **Die ersten beiden Bestellungen sind fest (V):** zuerst 2 Nigiri, dann 2 Maki, egal welches Tier kommt (E-081). So lernt der Spieler zuerst eine Sorte und dann die andere, und nach der ersten Rolle bleiben 6 Maki übrig: Er sieht von selbst, wozu die Ablage gut ist.
- Die Bestellung steht in dem Moment fest, in dem der Gast sitzt. Danach ändert sie sich nur noch durch das, was der Spieler hinüberreicht. Dann erscheint über ihm die Sprechblase.
- Sie zeigt je Sorte ein Bild und die Zahl der Stücke, die **noch fehlen**. Hat der Gast alles von einer Sorte, entfällt die Zeile. Eigene Bestellkarten gibt es nicht (V).
- Ein Gast ist **hungrig**, solange in seiner Sprechblase etwas fehlt.
- **Er bestellt sofort, annehmen kann er erst, wenn sein Teller steht** (zum Ausprobieren bestätigt (E-071), sein Urteil am Probierstand).
- **Ohne Druck (E-058):** Gäste warten unbegrenzt. Sie zeigen nie Ungeduld, haben keine Warteanzeige und gehen nie hungrig oder verärgert. Wie lange sie warten, hat auf nichts Einfluss. Kommt das Gewünschte nie, bleibt der Gast zufrieden sitzen.

#### Servieren: von der Ablage und vom Platz vor dem Chef [V1, E-034, E-044]

**Ein Schub = alle Stücke einer Sorte, die dem Gast noch fehlen, soweit sie an diesem Ort liegen (V).** Liegt ein Nigiri auf der Ablage und eines vor dem Chef, sind 2 Nigiri also zwei Schübe.

1. Er setzt den Finger auf das fertige Sushi vor sich oder auf die Ablage. Die Stücke heben sich und schweben als Gruppe 10 %B über dem Finger.
2. Er schiebt sie nach oben zum Gast und lässt los. Es genügen 12 %B nach oben, gemessen vom Aufsetzen bis zum Loslassen.
3. Die Stücke gleiten in 0,6 Sekunden auf den Teller des Gasts. Mit der Ankunft gelten sie als serviert.

**Wie viele schweben (V):**
- **Von der Ablage** heben sich gleich nur so viele, wie dem Gast fehlen. Zuerst gehen die, die am längsten liegen. Die Sorte bestimmt das Stück, das dem Finger am nächsten liegt. Ist niemand hungrig, hebt sich ein Stück, denn der Spieler könnte es wegwerfen wollen.
- **Vom Platz vor dem Chef** heben sich zuerst alle, denn der Spieler könnte sie auch auf die Ablage legen wollen. Ist der Finger 12 %B nach oben gekommen und die Gruppe nicht über der Ablage, schweben nur noch die fehlenden weiter. Der Rest gleitet in 0,1 Sekunden zurück. Ist niemand hungrig, schweben weiter alle.
- **Hat der Gast die Sorte nicht bestellt** oder schon alles davon bekommen, schwebt von beiden Orten genau ein Stück (unten, „Falsches Essen").

**Ablage oder Gast? (V)** Das entscheidet sich nur bei Stücken vom Platz vor dem Chef, erst beim Loslassen: Ist die Gruppe über der Ablage (höchstens 20 %B neben deren Mitte), gilt das Ablegen, sonst bei mindestens 12 %B nach oben das Servieren. Vorher sieht der Spieler, was geschehen wird: Entweder leuchtet der Umriss auf der Ablage oder die Sprechblase des Gasts.

- **Wer bekommt sie? (V)** Der Gast auf der Seite, auf der der Finger gerade ist: x unter 0 links, x über 0 rechts, bei genau 0 wie zuletzt, zu Beginn links. Zwei Ausnahmen helfen beim Zielen: Ist der Finger in der Mitte (x von −10 bis 10) und fehlt die Sorte nur einem Gast, bekommt er sie. Sitzt auf der Seite des Fingers kein hungriger Gast, bekommt sie der andere, aber nur, wenn sie ihm fehlt.
- Fehlt dem Gast die Sorte, leuchtet seine Sprechblase, solange die Stücke zu ihm unterwegs sind. Fehlt sie ihm nicht, leuchtet sie nicht. Wechselt der Gast, passt sich die Zahl der schwebenden Stücke in 0,1 Sekunden an.
- **Zu kurz geschoben, kein Gast für die Stücke, der gewählte Gast nimmt gerade nichts an oder auf seinem Teller ist kein Platz:** Die Stücke gehen nicht ersatzweise an den anderen Gast. Sie gleiten in 0,2 Sekunden dorthin zurück, wo sie lagen.
- **Der Gast hat noch keinen Teller:** Die Stücke gleiten ebenso zurück. Vor ihm leuchtet einmal 0,5 Sekunden der Umriss eines Tellers auf, und der Tellerstapel wippt. Die Hilfe-Hand zeigt beim ersten Mal sofort, wie man ihn hinstellt (zum Ausprobieren bestätigt (E-071), sein Urteil am Probierstand).
- **Servieren in Teilen (E-037):** Liegt weniger da, als der Gast möchte, bekommt er, was da ist, und fängt gleich an zu essen. Die Sprechblase zeigt, was noch fehlt, und er freut sich in Ruhe auf den Rest. Der Spieler muss nichts zurückhalten.
- Ab dem Loslassen zählen die Stücke für diesen Gast. Ein schneller zweiter Schub gibt ihm also nichts doppelt.
- **Bedient** ist eine Bestellung, wenn das letzte Stück angekommen ist. Dann verschwindet die Sprechblase.
- Diese Geste wird nicht bewertet.

**Falsches Essen (E-060), Einzelheiten (V).** Falsch ist ein Stück, das dem Gast nicht fehlt. Ein hungriger Gast nimmt es trotzdem gern:

1. Er isst das angefangene Stück auf, dann gleich das falsche und erst danach den Rest auf seinem Teller. Gleitet das falsche noch zu ihm, fängt er so lange nichts anderes an. Für das falsche zahlt er am Ende 10 bis 30 Prozent des Preises, ohne Trinkgeld darauf.
2. Danach ist er satt für den Moment und **10 Sekunden blockiert:** Er hält sich zufrieden den Bauch und isst nichts. Vom Loslassen des falschen Stücks bis zum Ende der Blockade nimmt er auch nichts an, Stücke gleiten zurück. Seine Sprechblase ist so lange blasser, eine Uhr gibt es nicht. Das trifft nur ihn, beim anderen Gast geht alles weiter.
3. Seine Bestellung bleibt unverändert offen.
4. **Nach zwei falschen Stücken winkt er ab:** Beim dritten winkt er 0,5 Sekunden freundlich, und das Stück gleitet in 0,2 Sekunden dorthin zurück, wo es lag. Bestelltes nimmt er weiter. Das gilt immer, ohne Ausnahme. Der nächste Gast zählt wieder von vorn.

**Seine Sackgasse (E-066, E-070), und warum die frühere Ausnahme entfällt:** Die Lage war: Maki vor dem Chef, Maki auf der Ablage, beide Gäste wollen Nigiri und haben schon Falsches bekommen. Bisher gab es dafür einen fünften Punkt: Ein Gast winkt nicht ab, wenn der Spieler sonst festsäße. Danach hätte jeder der beiden alle rund 14 Sekunden ein weiteres falsches Maki genommen, bis der Platz nach gut 40 Sekunden frei ist. Im Code ist das so gebaut, ein Fehler ist beim Lesen nicht aufgefallen.
Festgesessen hat er trotzdem, aus seiner Sicht zu Recht:
- Nach jedem falschen Stück hält sich der Gast 10 Sekunden satt den Bauch, und alles gleitet zurück. Das sagt: „Ich nehme nichts mehr."
- Sind beide Gäste blockiert, geht in dieser Zeit gar nichts, und auch die Hilfe-Hand schweigt.
- Dass ein Gast gerade dann mehr nimmt als sonst, steht nirgends, und niemand käme darauf.

Mit dem Wegwerfen macht der Spieler in einer Sekunde selbst Platz. Darum ist der fünfte Punkt gestrichen: eine Regel weniger, und der satte Gast meint, was er zeigt.
Beispiel: 8 Maki vor dem Chef, 8 auf der Ablage, beide Gäste wünschen nur Nigiri. Der Spieler wirft die Maki vor sich weg und macht Nigiri. Die 8 auf der Ablage behält er für die nächsten Gäste.

#### Die Teller der Gäste [V1, E-065]

Ein quadratischer Keramikteller ersetzt das Servierbrett, das bisher von selbst erschien. Der Spieler stellt ihn hin und räumt ihn wieder ab.
**Stapel, Annehmen erst mit Teller und Abräumen: am Probierstand abgenommen (E-081), geändert nur der Ort für benutzte Teller (E-080).** Einzelheiten (V):

**Der Tellerstapel**
- Mitte (0, 45,5), 16 breit, 13 hoch, am oberen Rand der Arbeitsfläche genau zwischen den beiden Gästetellern. Dort steht er keiner Schüssel, keinem Regal und keiner Matte im Weg und bleibt darum **immer stehen,** auch während der Arbeit.
- Er zeigt drei Teller übereinander und wird nicht niedriger. Bis es das Spülen gibt (Abschnitt 3), gehen die Teller nie aus.

**Hinstellen**
1. Der Finger setzt auf dem Stapel auf: x von −8 bis 8, y von 37 bis 56. Der oberste Teller hebt sich, wächst in 0,1 Sekunden auf volle Größe und schwebt 10 %B über dem Finger.
2. Wo ein Teller fehlt, leuchtet sein Umriss. Losgelassen höchstens 20 %B neben der Mitte eines solchen Platzes, setzt er sich in 0,2 Sekunden mit leisem Klacken genau darauf. Sonst gleitet er auf den Stapel zurück. Mindestweg wie in 2.3, keine Note.
3. Das geht, sobald dort kein Teller steht: wenn der Gast sitzt, wenn er gerade hereinhoppelt und auch schon vorher. Wer vorarbeitet, hat den nächsten Gast also schon versorgt.

**Der Teller beim Gast**
- 22 breit und 17 hoch, Mitte (−20, 45,5) oder (20, 45,5), also y von 37 bis 54. Die Hinterkante schließt mit der Theke ab, er steht auf Höhe der Holzleiste.
- **Quadratisch:** Im Raum ist er 22 × 22. Er wird nicht gestreckt wie die Dinge auf der Arbeitsfläche (2.1), sondern erscheint schräg gesehen 17 hoch. So passt er vor den Gast und wirkt trotzdem quadratisch.
- Er reicht nicht an die Bambusmatte heran (bis y = 36). Zwischen Teller und Stapel bleibt 1 %B.
- **Plätze, gemessen ab der Tellermitte.** Jedes Stück nimmt den ersten freien Platz seiner Art:

| Art | Plätze der Reihe nach |
|---|---|
| Nigiri | (−3, 3,6), (−3, −3,6) |
| Maki | (7, 3,5), (7, −3,5), (0,5, −3,5), (−6, −3,5), (0,5, 3,5), (−6, 3,5) |

- Alle 8 Bestellungen passen so vollständig darauf. Plätze, die sich überdecken, sind nie zugleich belegt. Ist für ein Stück deshalb nichts frei, gleitet es zurück, bis der Gast weitergegessen hat. Das kann nur ein falsches Nigiri bei der Bestellung 1+4 treffen.
- Die Stücke dürfen das Halstuch des Gasts leicht verdecken, Augen und Mund bleiben frei (E-063).
- **Zahlschale:** Sie steht wie bisher zum Zahlen auf dem leergegessenen Teller. Mit dem Tipp verschwindet sie, der Teller bleibt.

**Die Wanne für benutzte Teller (E-080). Annahme, wartet auf den Stakeholder**

Der Stakeholder: „Die dreckigen Teller müssen irgendwo hin". Auf den sauberen Stapel kommen sie nicht mehr.
- **Lage und Größe:** Mitte (42, 46), 14 breit, 11 hoch im Bild, am rechten Rand neben dem rechten Gast auf derselben Holzleiste wie Teller und Stapel. Der Platz ist heute leer, nichts muss weichen: zum rechten Gästeteller bleiben 4 %B, zum offenen Regal 2, zum Lagergriff 12, zum Bildrand 1.
- **Aussehen:** eine kleine eckige Holzwanne mit weißem Schaum. Sie steht **immer** da, auch während der Arbeit, und reagiert nicht auf Antippen.
- **Inhalt:** Sie zeigt 0 bis 3 benutzte Teller, die schräg aus dem Schaum schauen, jeder auf 11 breit verkleinert. Kommt ein vierter dazu, sinken die drei in 0,4 Sekunden in den Schaum, und nur der neue ist zu sehen. So leert sie sich von selbst und ist nie voll. Saubere Teller gehen trotzdem nie aus.
- **Später, mit dem Spülen (B-185):** Die Wanne ist dann der Ort, an dem gespült wird, und ihre Teller fehlen auf dem sauberen Stapel, bis der Spieler sie gespült hat.

**Abräumen**
1. Mit dem Tipp zum Abkassieren ist der Teller benutzt: Ein paar Reiskörner liegen darauf. Ab da darf der Spieler ihn nehmen, er muss nicht warten, bis der Gast draußen ist.
2. Er zieht ihn in die Wanne. Greifen: höchstens 14 %B links oder rechts der Gastmitte, in y von der Unterkante des Tellers, so wie er auf diesem Bildschirm zu sehen ist, bis y = 60. Solange er zieht, leuchtet der Rand der Wanne. Losgelassen, wenn die Mitte des Tellers höchstens 20 %B neben der Mitte der Wanne ist, schrumpft er und taucht in 0,2 Sekunden mit leisem Platschen ein, 3 kleine Schaumblasen steigen auf. Sonst gleitet er zurück. Mindestweg wie in 2.3.
3. **Erst dann kommt ein neuer Gast.** Die Pause am freien Platz (5 bis 15 Sekunden) läuft trotzdem schon, sobald der Gast draußen ist. Ist sie beim Abräumen vorbei, tritt der nächste 1 Sekunde später ein. Wer den Teller stehen lässt, verliert also nichts, es bleibt nur ruhig.

**Jederzeit:** Hinstellen und Abräumen gehen auch mitten in einem Durchgang und im Übergang. Am laufenden Handgriff ändert das nichts. Dann zählt aber nur ein Finger, der oberhalb der Arbeitsfläche aufsetzt (y über 44), damit nichts mit dem Handgriff verwechselt wird. Bei offenem Lager und solange eine geholte Zutat vor dem Chef liegt, gilt dasselbe. Es zählt weiter nur ein Finger (2.2).

**Hilfe-Hand zwischen zwei Durchgängen (V).** Solange Blüten oder Name zu sehen sind, wartet sie (2.6). Sonst gilt der erste Fall, der zutrifft:
1. Ein Gast möchte zahlen: Sie tippt auf ihn, mitten auf die Brust.
2. Ein Gast sitzt ohne Teller da: Sie zieht einen vom Stapel zu ihm.
3. Vor dem Chef oder auf der Ablage liegt etwas, das einem Gast fehlt, der nicht blockiert ist: Sie macht das Hinüberschieben zu ihm vor, zuerst vom Platz vor dem Chef.
4. Ein benutzter Teller steht da, und sein Gast ist draußen: Sie zieht ihn in die Wanne.
5. Vor dem Chef liegt etwas, das auf die Ablage passt: Sie macht das Ablegen nach rechts vor.
6. Vor dem Chef liegt etwas, das nicht auf die Ablage passt und keinem Gast fehlt: Sie zieht es nach unten hinaus (oben, „Wegwerfen"). Falsches Essen zeigt sie nie.
7. Der Platz vor dem Chef ist frei: Sie zeigt den nächsten Schritt mit den Zutaten (2.9).
8. Sonst erscheint sie nicht.

Beim ersten Mal (Abkassieren, Teller hinstellen, Schub, Abräumen, Ablegen) erscheint sie sofort, danach und beim Wegwerfen immer nach 4 Sekunden ohne Finger (2.2).

#### Direkt am Tresen [V1, E-032]

- Die Gäste sitzen unmittelbar hinter der Theke, dem Spieler gegenüber, und schauen ihn an. Zwischen Gast und Theke ist kein freier Boden zu sehen.
- Der Hocker bleibt der Platz des Gasts und steht immer da, auch wenn er leer ist. In der Nahansicht darf die Theke ihn ganz verdecken. Zu sehen ist er in der Sicht schräg von oben [Später].
- Einen freien Platz erkennt der Spieler daran, dass dort kein Gast sitzt. Mehr Hinweis braucht es nicht, denn er muss mit einem freien Platz nichts tun.

#### Ablauf [V1]

1. Beim allerersten Start sitzt noch niemand (E-033). 0,5 Sekunden nach dem ersten Bild tritt der erste Gast durch den Eingang, nach 3 Sekunden sitzt er links und bestellt. Der Spieler darf schon vorher anfangen.
2. 1 Sekunde nachdem das allererste Stück serviert ist, tritt der zweite Gast für den rechten Hocker ein. Die Bestellung des ersten muss dafür noch nicht vollständig sein.
   Grund: So hat der Spieler am Anfang nur eine Bestellung vor sich und lernt in Ruhe.
3. Jeder Gast durchläuft dieselben Schritte: hereinhoppeln, hinsetzen, bestellen, einen Teller und Stücke bekommen und essen, sich freuen, aufessen, zahlen, hinaushoppeln.
4. Ist er draußen, beginnt die Pause dieses Platzes, zufällig 5 bis 15 Sekunden (V). Danach tritt der nächste Gast ein (E-058), aber erst, wenn der benutzte Teller in der Wanne ist (E-071, E-080, oben „Abräumen"). Jeder Platz hat seine eigene Pause.

#### Hereinkommen und Hinsetzen [V1, E-032, E-033]

| Schritt | Was der Spieler sieht | Dauer |
|---|---|---|
| Hereinkommen | Der Gast erscheint im Eingang und geht zu seinem Hocker | 2 Sekunden |
| Hinsetzen | Er hüpft auf den Hocker und wendet sich dem Spieler zu | 0,5 Sekunden |
| Bestellen | Die Sprechblase erscheint | sofort |

- Es gibt einen Eingang für alle Gäste. Kein Gast erscheint aus dem Nichts auf seinem Hocker, auch nicht der erste.
- Der Platz ist vergeben, sobald der Gast im Eingang steht. Jeder geht genau zu seinem Hocker.
- Der Weg dauert zu jedem Hocker gleich lang, auch wenn einer weiter vom Eingang entfernt ist.
- Er führt hinter den Hockern entlang, nie zwischen Theke und einem sitzenden Gast hindurch.
- Solange ein Gast unterwegs ist, hat er keine Sprechblase.
- Das Kommen und Gehen läuft nebenher. Es unterbricht keinen Handgriff, sperrt keine Eingabe und ruft nicht nach Aufmerksamkeit.
- **Zwei Gäste zugleich unterwegs** kann vorkommen. Im Eingang steht trotzdem immer nur einer: Zwischen zwei Gästen dort liegt mindestens 1 Sekunde (V). Würde es enger, bleibt der Gehende so lange sitzen, oder der Kommende tritt so viel später ein. Vorrang hat, wer zuerst losgegangen ist, bei gleicher Zeit der linke Platz.

**Gangart [V1, E-032]:** Gäste hoppeln. Ein Schritt dauert 0,5 Sekunden, der Weg zum Hocker hat also 4 Schritte. Der Schrittrhythmus ist immer gleich: gemütlich und freundlich, nie eilig, niemand rennt.
Wie das aussieht (lang und kurz ziehen im Schrittrhythmus), steht in der Stilvorgabe.

#### Welches Tier sich setzt (E-005, geändert mit E-081), Einzelheiten (V)

Der Stakeholder: „Es sollten auch zufällige Tiere kommen nicht immer gleich links und rechts".

| Gast | Hocker | Tier | Kommt | Bestellung |
|---|---|---|---|---|
| der allererste | links | Katze (`gast-katze`) oder Frosch (`gast-frosch`), zufällig | tritt 0,5 Sekunden nach dem ersten Bild ein, sitzt nach 3 Sekunden | 2 Lachs-Nigiri |
| der zweite | rechts | die andere Art, so lernt der Spieler gleich beide kennen | tritt 1 Sekunde nach dem allerersten Servieren ein, sitzt nach 3,5 Sekunden | 2 Lachs-Maki |
| alle weiteren | der frei gewordene | zufällig, jede Art gleich wahrscheinlich | nach der Pause | zufällig |

- **Nie dreimal hintereinander dasselbe Tier auf demselben Hocker:** Saß dort zweimal nacheinander dieselbe Art, kommt beim dritten Mal eine andere.
- **Zwei gleiche Tiere zugleich sind erlaubt.** Grund: Solange einer der beiden Gäste sitzt, stünde mit nur zwei Arten sonst immer fest, wer als Nächster kommt, und es bliebe auf Dauer bei Katze links und Frosch rechts. Ab vier Arten gilt: nie zwei gleiche zugleich.
- Gewählt wird einmal, wenn der Gast eintritt.
- Das Tier bestimmt nicht, was bestellt wird.
- Winkt ein Gast, hebt er die Pfote an der Außenseite. Sitzt das Tier auf der anderen Seite als bisher, wird es dafür gespiegelt.
- Nach einer Unterbrechung sitzt dasselbe Tier am selben Platz. War es gerade unterwegs, geht es an derselben Stelle weiter (2.8).

#### Essen, freuen, zahlen, gehen [V1, E-033, E-058]

- **Essen (E-037):** Der Gast isst, was ihm hinübergereicht wird. Er beginnt, sobald das erste Stück auf seinem Teller liegt, auch wenn der Rest noch fehlt. Er isst eins nach dem anderen, 3 Sekunden je Stück (V). Das Stück, das er gerade isst, wird in drei sichtbaren Bissen kleiner, einer nach jedem Drittel der Essdauer: voll, zwei Drittel, ein Drittel, weg (E-063). Ist der Teller leer und fehlt noch etwas, sitzt er zufrieden da und wartet.
- **Freuen:** Ist die Bestellung bedient, reagiert er 1,5 Sekunden lang, immer erfreut: bei 1 Blüte lächelt er, bei 2 Blüten nickt er und strahlt, bei 3 Blüten hüpft er und 5 Herzen steigen auf. Die Herzen gibt es nur hier, die Smileys (unten) ergänzen sie und ersetzen sie nicht. Die Blüten kommen aus der Qualität der Bestellung (2.6). Das Essen macht so lange Pause und geht danach weiter. Bei einem Teil der Bestellung lächelt er nur kurz und isst.
- **Zahlen (E-058), Einzelheiten (V):** Ist die Bestellung bedient und alles aufgegessen, steht auf seinem Teller eine kleine Zahlschale mit Pfotentalern, und die Sprechblase kommt zurück, darin links das Smiley für die ganze Bestellung und rechts ein Pfotentaler (E-080). Sie ploppt einmal auf und bleibt dann ruhig, nichts blinkt. Schale und Münze tragen das Zeichen (E-060, E-062).
- **Abkassieren (E-080):** ein Tipp auf den Gast, seine Sprechblase, seinen Teller oder die Zahlschale, auf jedem Bildschirm. Der Stakeholder: „Zum Bezahlen sollte alles klickbar sein, der Kunde und sein Teller". Das ist die einfachste Form, später wird daraus ein eigenes gemütliches Minispiel (E-058).
  - **Zwei Flächen, beide zählen gleich (V).** Gast: höchstens 16 %B links oder rechts seiner Mitte, von y = 44 bis zur Oberkante der Sprechblase. Teller: sein Bild samt Schale, so wie er auf diesem Bildschirm zu sehen ist, und 2 %B ringsum, auch wenn er in die Arbeitsfläche hineinreicht. Auf kurzen Bildschirmen liegt er tiefer, darum zählt das Bild und keine feste Höhe.
  - **Tipp oder Zug:** Ein Tipp hebt weniger als 5 %B neben dem Aufsetzpunkt wieder ab und kassiert. Ab 5 %B ist es ein Zug und kassiert nie. Vor dem Abkassieren lässt sich der Teller nicht wegziehen, danach lässt er sich nur noch ziehen („Abräumen"), und ein Tipp darauf bewirkt nichts. So hat jede Berührung nur eine Bedeutung.
  - Das geht jederzeit, auch mitten in einem Durchgang, in einem Übergang, mit einer geholten Zutat und bei offenem Regal (wo das Regal den Teller verdeckt, gilt das Regal). Am laufenden Handgriff ändert es nichts.
  - Setzt der Finger während eines Handgriffs auf einem Teller auf, der in die Arbeitsfläche reicht, und wird daraus ein Zug, gehört er dem Handgriff, vom Aufsetzpunkt an, als wäre der Teller nicht da.
  - Ein Finger, der schon zählt, behält Vorrang (2.2): Zieht der Spieler gerade etwas, wird ein zweiter Finger auf dem Gast überhört. Der Gast wartet, es geht nichts verloren.
  - Ob der Finger zählt, entscheidet sich einmal beim Aufsetzen. Wer auf einem Gast aufsetzt, der noch isst, kassiert nicht ab, auch wenn der Gast inzwischen zahlen möchte. Er tippt dann neu.
  - Mit dem Tipp wird das Geld gutgeschrieben. Die Pfotentaler fliegen in 0,6 Sekunden zur Geldanzeige, und diese zählt hoch. Statt der Sprechblase stehen 1 Sekunde lang zwei Zeilen: Pfotentaler-Zeichen und Preis, Herz und Trinkgeld.
- **Kassiert der Spieler nicht,** bleibt der Gast zufrieden sitzen, so lange es dauert. Sein Platz bleibt belegt, sonst geschieht nichts. Preis und Trinkgeld stehen fest und sinken nicht.
- **Gehen, 2,5 Sekunden:** Mit dem Tipp winkt er 0,5 Sekunden (V) und hoppelt dann in 2 Sekunden auf demselben Weg durch den Eingang hinaus (E-033): 0,5 Sekunden für den Hüpfer vom Hocker, dann 3 Schritte, etwas länger als beim Kommen. Die Schale verschwindet mit dem Tipp, der Teller bleibt stehen, bis der Spieler ihn in die Wanne räumt (E-065, E-080).

#### Rückmeldung der Gäste: Smileys [V1, E-080], Einzelheiten (V)

**Zweck:** Der Spieler sieht an jedem Stück, dass es geschmeckt hat. Der Stakeholder: „Die sollen außerdem Feedback geben zb ein süßes Smiley emoji überm Kopf in einer Sprechblase".

| Bild | Wann | Aussehen |
|---|---|---|
| `bild-smiley-froh` | Stück mit 1 Blüte (2.6) | lächelt freundlich |
| `bild-smiley-strahlt` | Stück mit 2 Blüten | lacht mit offenem Mund, rosa Wangen |
| `bild-smiley-verliebt` | Stück mit 3 Blüten | lacht, Herzen als Augen |
| `bild-smiley-neugierig` | falsches Stück, egal mit wie vielen Blüten | runde große Augen, kleines Schmunzeln: „Oh, das kannte ich noch gar nicht!" |

- **Alle vier sind freundlich.** Es gibt kein trauriges, kein grünes und kein böses Gesicht, keine Zahl und keinen Text.
- **Nach jedem Stück:** Ist es aufgegessen, ploppt in 0,15 Sekunden eine kleine Sprechblase auf, bleibt 1 Sekunde und verblasst in 0,2. Dazu kommt ein leiser, heller Ton, bei allen vieren derselbe. Der Gast isst dabei weiter, keine Zeit im Ablauf ändert sich.
- **Größe und Ort:** 10 breit, 10 hoch samt Zipfel, das Gesicht darin 7 × 7. Steht über dem Gast keine Bestellung mehr, sitzt sie mittig über seinem Kopf. Steht dort noch eine, bleibt diese unverändert zu lesen, und das Smiley sitzt außen daneben: Mitte 14 %B neben der Gastmitte, links beim linken und rechts beim rechten Gast, der Zipfel zeigt zum Kopf.
- **Am Ende:** Nach dem letzten Stück kommt kein einzelnes Smiley mehr, sondern gleich die Sprechblase zum Zahlen mit dem Smiley für die ganze Bestellung, nach deren Blüten (2.6). Das neugierige kommt dort nie vor, denn Falsches zählt nicht zur Bestellung. Es bleibt, bis der Spieler abkassiert.
- **Bestellt oder nicht** entscheidet, ob das Stück beim Loslassen als falsch galt („Falsches Essen").
- Es ist immer höchstens ein Smiley je Gast zu sehen. Ein neues ersetzt das alte.
- Smileys lassen sich nicht antippen und sperren nichts. Nach dem Schließen und Öffnen des Spiels kommt ein kurzes Smiley nicht noch einmal, das in der Sprechblase zum Zahlen steht wieder da.

#### Preis und Trinkgeld [V1, E-058, E-060], Zahlen (V)

**Preis = Summe über alle bestellten Stücke: Grundpreis × (90 + Qualität / 10) Prozent,** am Ende einmal kaufmännisch auf ganze Pfotentaler gerundet (E-022, Abschnitt 3).
Grundpreis: **Nigiri 40, ein Maki 10 Pfotentaler.**
**Dazu je falsches Stück:** sein Preis nach derselben Formel × 10 bis 30 Prozent, einzeln auf ganze Pfotentaler aufgerundet, also immer mindestens 1. Der Anteil ist eine ganze Zahl, jede gleich wahrscheinlich, und wird beim Loslassen des Stücks gewählt.

**Trinkgeld = Summe der Grundpreise der bestellten Stücke × Summe der Prozente aus dieser Tabelle,** auf ganze Pfotentaler aufgerundet:

| Bestandteil | Prozent | Wonach |
|---|---|---|
| Erfüllte Wünsche | 10 | immer, denn er zahlt erst, wenn alle Wünsche erfüllt sind. Falsches Essen zieht nichts ab |
| Qualität | 0, 5 oder 10 | 1, 2 oder 3 Blüten für die Bestellung (2.6) |
| Zufall | 0 bis 10 | eine ganze Zahl, jede gleich wahrscheinlich |
| Kreativität | 0 oder 15 | erst mit mehr Sorten (Abschnitt 4), bis dahin immer 0 |

- **Wartezeit zählt nicht,** weder als Abzug noch als Bonus. Der Stakeholder: „Dann kein Stress, Trinkgeld ist einfach bisschen zufällig".
- Der Zufall wird einmal gewählt, wenn der Gast zahlen möchte, und kommt wie jeder Zufall aus dem Zufallsstart des Spiels (unten, „Zufall").
- Das Spiel liest die Grundpreise aus `ergibt.grundpreis` im Rezept, den Sockel von 90 Prozent, Wünsche und Zufall aus `geld` und den Teil für die Qualität aus `qualitaetsstufen` in `balancing.json`. Für die Kreativität gibt es noch kein Feld, es kommt mit den weiteren Sorten.

| Bestellung, was ankam | Preis | Trinkgeld: Wünsche, Qualität, Zufall | Zusammen |
|---|---|---|---|
| 1+2. Nigiri mit 92, 2 Maki mit 89, zusammen Qualität 90 | 39,68 + 19,78 = 59,46, also 59 | 10 + 10 + 5 = 25 Prozent von 60 = 15 | 74 |
| 1+2. Alles mit 50 | 38 + 19 = 57 | 10 + 0 + 3 = 13 Prozent von 60 = 7,8, also 8 | 65 |
| 0+3. 3 Maki mit 89, dazu ein falsches Nigiri mit 92 zu 20 Prozent | 29,67, also 30. Dazu 39,68 × 20 Prozent = 7,94, also 8. Zusammen 38 | 10 + 5 + 10 = 25 Prozent von 30 = 7,5, also 8 | 46 |

- **Falsch lohnt sich nie mehr als richtig:** Ein falsches Nigiri bringt höchstens 12 Pfotentaler, ein bestelltes mit Trinkgeld mindestens 42. Bei einem Maki sind es höchstens 3 gegen gut 10. Das Nigiri aus dem Beispiel hätte bestellt bei 25 Prozent Trinkgeld rund 50 gebracht statt 8.

- **Wofür das Geld ist:** zuerst für neue Zutaten (2.9, „Nachkaufen", bestätigt, E-076). Was übrig bleibt, sammelt der Spieler fürs Planen, zuerst für den dritten Hocker (Abschnitt 3).

**Werte zu Ablage und Gästen**

| Wert | Zahl |
|---|---|
| Blüten bleiben nach der letzten stehen, ohne zu sperren (V) | 1 Sekunde |
| Ablage und Lagergriff gleiten herein, ohne zu sperren (V) | 0,4 Sekunden |
| Weg zum Gast | 0,6 Sekunden |
| Aufsetzen auf der Ablage, auf dem Tellerplatz und in der Wanne, Hinausrutschen beim Wegwerfen, Zurückgleiten (V) | je 0,2 Sekunden |
| Grenze beim Wegwerfen, gemessen am Finger (V) | tiefer als y = −46 und mindestens 8 %B tiefer als beim Aufsetzen |
| Fangbereich für Teller, beim Gast und an der Wanne (V) | bis 20 %B neben der Mitte |
| Smiley nach einem Stück: aufploppen, bleiben, verblassen (V) | 0,15 / 1 / 0,2 Sekunden |
| Leuchten beim Prachtstück: heller, halten, ausklingen (V) | 0,2 / 0,6 / 0,4 Sekunden |
| Funken beim Prachtstück (V) | 12, je 0,8 Sekunden |
| Nächster Gast nach spätem Abräumen (V) | 1 Sekunde |
| Fangbereich der Ablage beim Ablegen (V) | bis 20 %B neben ihrer Mitte |
| Erster Gast tritt ein, nach dem ersten Bild (V) | 0,5 Sekunden |
| Zweiter Gast tritt ein, nach dem allerersten Servieren | 1 Sekunde |
| Nächster Gast tritt ein, nach Freiwerden (V) | zufällig 5 bis 15 Sekunden |
| Mindestabstand zweier Gäste im Eingang (V) | 1 Sekunde |
| Hereinkommen, Hinsetzen | 2 / 0,5 Sekunden |
| Reaktion | 1,5 Sekunden |
| Essen je Stück (V) | 3 Sekunden |
| Blockade nach falschem Essen (V), Urteil des Stakeholders am Probierstand, seine erste Zahl war 20 | 10 Sekunden |
| Falsche Stücke je Gast, bis er abwinkt (V) | 2 |
| Abwinken (V) | 0,5 Sekunden |
| Gehen | 2,5 Sekunden, davon 0,5 Winken (V) |

*Das Spiel liest diese Werte aus `balancing.json`. Die Felder für Wegwerfen, Wanne, Smileys, Leuchten und Funken legt der Architekt fest. Wie bisher kommen die Ablage aus `ablage`, `ablauf` und `bewegung`, das Schieben aus `gesten` (`servierenWeg`, `servierenMitte`), alles zu Gästen, Bestellungen, falschem Essen und Tippbereich aus `gaeste`, Preis und Trinkgeld aus `geld`. Stücke je Durchgang, Bild und Grundpreis stehen in `ergibt` im Rezept.*

**Zeitrechnung [V1]:** Wird alles auf einmal serviert, vergehen vom letzten Stück bis zur nächsten Bestellung am selben Hocker rund 20 bis 40 Sekunden: Reaktion 1,5, Essen 6 bis 15, Abkassieren rund 2, Gehen 2,5, Pause 5 bis 15, Hereinkommen und Hinsetzen 2,5. Das Abräumen geht währenddessen.
Eine Bestellung macht rund 25 Sekunden Arbeit, samt Teller und Hinüberschieben, meist wartet also schon der andere Gast.
Wirkt der Weg im Bild zu eilig, dürfen Hereinkommen und Hinausgehen auf je 2,5 Sekunden steigen.

**Sonderfall:** Hat der Spieler beide Gäste bedient, ist einen Moment lang keine Bestellung da. Er sieht den Gästen beim Essen zu oder macht in Ruhe Nachschub. Das ist eine Belohnung fürs Vorarbeiten und kein Leerlauf.

#### Zufall [V1, E-033, E-058, E-060, E-081]

Zufällig sind nur fünf Dinge: welches Tier kommt, die Bestellungen ab der dritten, die Pause, bis ein freier Platz wieder besetzt wird, ein kleiner Teil des Trinkgelds und was ein Gast für ein falsches Stück zahlt. Nicht zufällig sind Platz, Wege, alle anderen Zeiten, Noten, Qualität und der Preis bestellter Stücke: Was der Spieler mit der Hand macht, hängt allein von ihm ab.
Aller Zufall folgt aus dem Zufallsstart des Spiels, die Regeln haben keinen eigenen. Gleicher Start und gleiche Eingaben ergeben dasselbe Spiel.

**Die Pause** wird einmal gewählt, wenn der Gast draußen ist, jede Dauer zwischen 5 und 15 Sekunden gleich wahrscheinlich.

**So entsteht eine Bestellung (V):**
1. Grundlage ist die Liste der 8 Bestellungen oben, in dieser Reihenfolge.
2. Gestrichen wird, was der Spieler noch nicht machen kann, und die zuletzt entstandene Bestellung, egal an welchem Hocker. Auch die beiden festen zählen als zuletzt entstanden.
3. Aus dem Rest, in aller Regel 7 Bestellungen, wird eine gewählt, jede mit derselben Wahrscheinlichkeit.
4. Gewählt wird genau einmal, wenn der Gast sitzt. Geschieht an beiden Plätzen etwas Zufälliges im selben Moment, kommt der linke zuerst.

Aus Sicht des Spielers muss gelten:
- Eine Bestellung ändert sich nie von selbst, auch nicht durch Schließen und Öffnen des Spiels. Dasselbe gilt für ein Trinkgeld, das schon feststeht.
- Jede Bestellung ist mit dem erfüllbar, was der Spieler machen kann.
- Zufall nimmt nie etwas weg. Beim Trinkgeld kommt er immer nur obendrauf.

### 2.8 Unterbrechen und Weiterspielen

- Der Spieler kann das Spiel jederzeit schließen, einen Anruf annehmen oder die App wechseln. Es gibt keinen Pausenknopf.
- Festgehalten werden nach jeder abgeschlossenen Teilgeste: aktiver Handgriff und sein Zwischenstand (bei M3b und M5 der wievielte Schnitt und wie weit er ist, Tipps, bedeckte Kästchen, gekreister Winkel, Rollweg, bisherige Messwerte), Noten und sichtbarer Versatz des laufenden Durchgangs, was auf der Ablage und was vor dem Chef liegt, jeweils mit Qualität und Reihenfolge der Stücke, der Inhalt der Zutatenreihe, der Bestand im Lager, eine gerade geholte Zutat samt fertigen Schnitten (2.9), Gäste, Bestellungen samt schon servierter Stücke, je Platz der Teller (keiner, frisch oder benutzt) und was darauf liegt, wie viele Teller die Wanne zeigt, je Hocker die letzten beiden Tiere, offene Preise und Trinkgelder, das Geld. Bei Gästen gehört dazu, wer gerade kommt, isst, blockiert ist, zahlen möchte oder geht und wie weit er ist, dazu seine falschen Stücke und was er für sie zahlt.
- Eine Geste, während der die Unterbrechung kommt, gilt an dieser Stelle als abgesetzt. Ein gerade gezogener Gegenstand liegt wieder dort, wo der Spieler ihn zuletzt aufgenommen hat. Hatte er ihn vorher schon einmal daneben losgelassen, ist das diese Stelle und nicht der Platz aus dem Aufbau. Stücke, die der Spieler gerade schiebt, liegen wieder dort, wo er sie aufgenommen hat, vor ihm oder auf der Ablage. Dasselbe gilt für einen Teller und für alles, was er gerade unten hinaushält: Eine Unterbrechung wirft nie etwas weg. Stücke, die schon von selbst gleiten, gelten als angekommen.
- Kommt die Unterbrechung während der Blüten, hängt es davon ab, ob das Spiel offen geblieben ist:
  - **App gewechselt oder Anruf, ohne neu zu laden:** Die Blüten machen dort weiter, wo sie waren. So verpasst der Spieler sie nicht.
  - **Geschlossen und neu geöffnet:** Das fertige Sushi liegt vor dem Spieler. Die Blüten kommen nicht noch einmal.
- Vor dem Chef sieht es genauso aus wie vorher, samt Fassung und Versatz.
- In der Abwesenheit steht alles still. Niemand kommt, niemand geht, niemand isst. Was auf der Ablage und vor dem Chef liegt, bleibt genau so liegen.
- **Gäste nach der Unterbrechung [V1, E-032]:** Wer saß, sitzt sofort wieder da und kommt nicht noch einmal herein. Wer gerade kam oder ging, setzt seinen Weg an derselben Stelle fort. Eine Pause am freien Platz läuft mit ihrer Restzeit weiter.
- Beim Weiterspielen erscheint die Hilfe-Hand sofort, damit der Spieler wieder hineinfindet.

### 2.9 Zutaten: Lager, Schneiden, Schüsseln, erste Zutat [V1, E-049 bis E-051, E-072 bis E-075]

**Zweck:** Der Spieler bereitet in Ruhe vor und greift dann in seine eigenen Schüsseln. Was er zuerst nimmt, bestimmt, was er macht.

**Ablauf:** Lagergriff antippen → Zutat im Regal antippen, sie liegt vor dem Chef → Lachs schneiden (Reis und Nori sind fertig) → nach links in eine Schüssel ziehen, Nori auf seinen Platz → erste Zutat vor sich hinziehen, das Sushi beginnt.
Maße und Orte stehen in Abschnitt 5. Alle Einzelheiten hier sind (V), bis auf die mit E-Nummer.
**Bestätigt (E-053):** Das Lager ist ein Regal, und der Schnitt (N1) zählt nicht zur Qualität. Sieben Schnitte gelten, bis der Stakeholder sie am Probierstand beurteilt hat.
**Nori** ist seit Sprint 4, Etappe 2 dabei, zusammen mit dem Lachs-Maki.

#### Holen

- Ein Tipp auf den Lagergriff rechts öffnet das Regal. Es gleitet in 0,4 Sekunden von rechts herein, Ablage und Griff gleiten hinaus. Die Zutatenreihe bleibt sichtbar, der Spieler sieht also, was fehlt.
- Ein Tipp auf eine Zutat holt sie: Das Regal gleitet in 0,4 Sekunden hinaus, die Zutat liegt danach vor dem Chef. Ein Tipp neben das Regal schließt es.
- Passt von der Zutat nichts mehr in die Zutatenreihe (Tabelle unten), wippt dort ihre Schüssel oder ihr Platz, und das Regal bleibt offen.
- Das Holen kostet nichts, aber der Bestand im Lager wird weniger (unten, „Inventar mit Anzahlen"). Ist von einer Zutat nichts mehr da, wippt beim Tipp ihr Preisschild.
- Eine geholte Zutat wird eingeräumt oder weggeworfen (2.7, E-076), bevor etwas anderes geht. Platz dafür ist immer, sonst ließe sie sich nicht holen.

#### N1 Lachs schneiden (Linie folgen)

- Aufbau: Schneidebrett, Mitte (11, 0), von rechts hereingeglitten. Darauf der Lachsblock, 48 breit, 30 hoch, Mitte (5, 0). Die Linie liegt bei x = 23, von y = 20 bis −20, Messstrecke y = 15 bis −15.
- Geste: einmal senkrecht über den Block wischen, **siebenmal**. Das ergibt 8 Scheiben, je 6 breit.
- Nach jedem Schnitt kippt die Scheibe nach rechts zu den anderen, aufgefächert um (38, 0), höchstens 16 breit und 34 hoch. Der Block rückt um 6 nach rechts nach. Die Linie bleibt also, wo sie ist, und die Bewegung ist jedes Mal dieselbe. Das dauert 0,2 Sekunden, solange zählt keine Eingabe. Danach setzt der Finger neu auf.
- Nach dem siebten Schnitt gleiten alle 8 Scheiben in 0,4 Sekunden als Fächer in die Mitte des Bretts.
- Der Schnitt wird nicht bewertet (E-053). Der Spieler spürt nur sofort, wie genau er war: Glanz, Klang und Vibration wie in 2.2, nach den Grenzwerten für Schnitte. Es gibt kein Symbol und keine Punkte, für die Blüten zählt es nicht, und alle Scheiben sehen gleich aus.

#### Einräumen

- Der Spieler zieht die Zutat in eine Schüssel: Geste „Ablegen" (2.3) ohne Note. Greifen darf er sie überall. Passende Schüsseln, bei Nori sein Platz, leuchten, sobald die Zutat fertig vor dem Chef liegt, beim Lachs also gleich nach dem letzten Schnitt und nicht erst beim Ziehen.
- Losgelassen höchstens 20 %B neben der Mitte einer passenden Schüssel, gleitet die Zutat in 0,2 Sekunden hinein. Passen mehrere, gilt die nächste. Sonst gleitet sie zurück. Danach gehen Brett oder Zuber nach rechts hinaus, Ablage und Griff kommen wieder (0,4 Sekunden).
- **Welche passt?** Der Spieler wählt frei unter den leeren Schüsseln (E-050). Liegt von der Zutat schon etwas in einer Schüssel, passt nur diese. So blockiert nie eine Zutat zwei Schüsseln. Braucht er eine Schüssel für etwas anderes, leert er sie durch Wegwerfen (2.7, E-069).
- Nori kommt ungeschnitten auf seinen quadratischen Platz (E-050), nie in eine Schüssel. Dort liegt auch nie etwas anderes.

#### Mengen

| Zutat | Einmal holen | Fasst höchstens | Ein Nigiri | Eine Rolle | Einmal holen reicht für |
|---|---|---|---|---|---|
| Reis | füllt auf 50 Portionen auf, so weit der Bestand reicht | 50 Portionen (E-072) | 1 | 3 (E-072) | 50 Nigiri oder 16 Rollen |
| Lachs | 1 Filet = 8 Scheiben | 16 Scheiben | 1 | 1 | 8 Nigiri oder 8 Rollen |
| Nori | 1 Packung = 4 Blätter (E-073) | 8 Blätter | – | 1 | 4 Rollen |

- **Warum so:** Eine Portion Reis entspricht rund 20 bis 25 Gramm, eine Scheibe Lachs rund 15, eine Rolle braucht rund 70 Gramm Reis. Das sind übliche Größenordnungen (Erfahrungswerte, nicht nachgeschlagen). In eine Rolle kämen eigentlich rund 30 Gramm Lachs. Hier genügt eine Scheibe, so wollte es der Stakeholder (E-057). Ein Filet, der bisherige Lachsblock, hält bei Nigiri rund zweieinhalb Minuten, das Schneiden dauert rund 15 Sekunden.
- Lachs lässt sich nur holen, solange höchstens 8 Scheiben daliegen, Nori, solange es höchstens 4 Blätter sind. Reis geht, solange die Schüssel nicht voll ist.
- **Die Schüssel zeigt ihren Füllstand** in vier Stufen und leer, ohne Zahl: Reis 1 bis 6, 7 bis 20, 21 bis 35, 36 bis 50 Portionen. Lachs 1 bis 2, 3 bis 5, 6 bis 8, 9 bis 16 Scheiben. In der untersten Stufe reichen Reis und Lachs höchstens noch für zwei Rollen. Der Nori-Stapel wird mit jedem Blatt niedriger.
- **Leer** heißt: Die Schüssel bleibt stehen und ist wieder für jede Zutat frei, ob aufgebraucht oder weggeworfen. Nichts verdirbt.

#### Inventar mit Anzahlen [V1, E-072 bis E-075]

**Zweck:** Der Spieler sieht, was er hat, und sein Geld bekommt einen ersten Nutzen. Er soll sich wie in der eigenen gut gefüllten Küche fühlen, nie wie im Mangel.
Die Zahlen des Stakeholders waren Vorschläge, entscheiden soll der Designer (E-075). Sie passen und sind alle übernommen. Die übrigen sind vom Team.

| Zutat | Einheit im Lager | Am Anfang da | Das Lager fasst (V) | Reicht am Anfang für |
|---|---|---|---|---|
| Nori | Packung mit 4 Blättern | 4 Packungen, 16 Blätter | 8 Packungen | 16 Rollen |
| Lachs | Filet mit 8 Scheiben (V) | 2 Filets, 16 Scheiben | 4 Filets | 16 Durchgänge |
| Reis | Portion, im Zuber zu 50 | 100 Portionen, 2 Zuber | 200 Portionen, 4 Zuber | 100 Nigiri oder 33 Rollen |

- **Warum das passt:** Ein Gast braucht im Mittel rund 1,2 Scheiben Lachs und 1,8 Portionen Reis. Der Lachs geht also zuerst aus, nach rund 13 Gästen oder 7 bis 8 Minuten. Bis dahin hat der Spieler rund 900 Pfotentaler verdient. Nori und Reis reichen für rund 50 Gäste.
- **Ein Filet hat 8 Scheiben,** damit es bei den sieben Schnitten bleibt (N1). **Der Nori-Platz fasst 8 statt 10 Blätter,** damit genau zwei Packungen daraufpassen.
- **Am Anfang** sind Schüsseln und Nori-Platz leer, alles steht im Lager.
- **Abgezogen** wird mit dem Tipp auf die Zutat: eine Packung, ein Filet oder so viel Reis, wie in der Schüssel bis 50 fehlt. Ist weniger Reis da, kommt der ganze Rest. Das Geholte gehört ab dann zum Arbeitsplatz und wird nie zurückgeräumt (E-069).
- **Wegwerfen (E-066, E-069):** Weggeworfenes ist weg. Es kommt nicht ins Lager zurück und wird nicht erstattet.
- **Später:** Eine California Roll braucht 4 Portionen Reis (E-072). Auch Teller und Gläser kommen in dieses Inventar (E-065, Abschnitt 3).

**Was das Regal zeigt (E-074):** den echten Bestand als Dinge, die man zählen kann, und dazu eine Zahl (V).
- Links am Brett steht ein Holzschildchen mit der Zahl: Packungen Nori, Filets, Portionen Reis.
- Auftrag an den technical-artist: Auf jedem Brett liegt genau so viel, wie da ist, je Filet ein Stück Lachs, je Packung eine Nori-Packung und je angefangene 50 Portionen ein offener Holzzuber mit sichtbarem weißem Reis, der letzte je nach Rest in vier Füllhöhen. Die beiden Reissäcke entfallen, denn der Stakeholder hat sie nicht als Reis erkannt. Maße legt er fest.
- Ein leeres Brett bleibt leer, mit der Zahl 0. Nichts wird rot, nichts blinkt.

**Nachkaufen (bestätigt, E-076):** Im offenen Regal kauft der Spieler mit einem Tipp je Zutat nach. Das große Einkaufen mit Zettel und Großhandel kommt später (Abschnitt 3).

| Ein Tipp bringt | Preis | Das sind |
|---|---|---|
| 1 Packung Nori, 4 Blätter | 8 Pfotentaler | 2 je Rolle |
| 1 Filet, 8 Scheiben | 24 Pfotentaler | 3 je Scheibe |
| 1 Zuber Reis, 50 Portionen | 25 Pfotentaler | 0,5 je Portion |

- **Passt zu den Verkaufspreisen:** Die Zutaten für ein Nigiri kosten 3,5 Pfotentaler (Preis 40), für eine Rolle 6,5 (8 Maki zu je 10). Je Gast sind das rund 5 von rund 70 Pfotentalern.
- **Bedienung:** Rechts auf jedem Brett hängt ein Preisschild, x von 32 bis 48, so hoch wie das Brett. Ein Tipp darauf kauft: Die Ware ploppt sofort ins Regal, die Geldanzeige zählt herunter. Ein Tipp auf den Rest des Bretts holt die Zutat wie bisher. Keine Nachfrage, keine Lieferzeit, das Regal bleibt offen.
- **Passt die Einheit nicht mehr ins Lager,** ist das Preisschild blass und wippt beim Tipp nur. Reis lässt sich also bis 150 Portionen nachkaufen.
- **Reicht das Geld nicht** und ist noch etwas davon im Lager, ist das Preisschild ebenfalls blass.
- **Nie ohne Ausweg:** Ist von einer Zutat nichts mehr im Lager und reicht das Geld nicht für ihren Preis, geht eine Einheit **aufs Haus.** Auf dem Preisschild steht dann statt des Preises ein Herz, der Tipp kostet nichts. Das gilt je Zutat und so oft es nötig ist. Es gibt keine Schulden.
- Das Nachkaufen gehört zum Inventar dazu. Ohne das eine darf das andere nicht gebaut werden, sonst läuft das Lager leer.

#### Die erste Zutat bestimmt das Sushi (E-050)

| Der Spieler nimmt zuerst | Es beginnt | Was folgt |
|---|---|---|
| Reis | ein Nigiri | Der Belag, den er bei N3 nimmt, bestimmt die Sorte |
| ein Noriblatt | ein Maki | Die Füllung, die er bei M3a nimmt, bestimmt die Sorte |
| Lachs | nichts | Eine Scheibe hebt sich, denn der Spieler könnte sie wegwerfen wollen (2.7). Überall sonst losgelassen, gleitet sie zurück, und die Schüssel federt einmal |

- **Nehmen heißt:** Er zieht die Zutat vor sich hin und lässt sie los. Reis zählt, wenn seine Mitte höchstens 30 %B neben (0, 0) ist, Nori nach M1 (2.5). Erst mit dem Loslassen beginnt der Durchgang und wird die Zutat abgezogen. Davor gleitet sie einfach zurück.
- **Beim Nigiri** gibt es für dieses Ziehen keine Note. Im Übergang wird der Reis bei (0, 0) zum lockeren Häufchen, Ablage und Griff gleiten nach rechts hinaus, und N2 beginnt.
- **Es beginnt nur, was sich fertig machen lässt:** Es muss alles für mindestens eine Sorte daliegen, mit den Mengen aus der Tabelle. Sonst gleitet die Zutat zurück, und der Lagergriff wippt einmal, denn dort gibt es, was fehlt. Mitten im Sushi fehlt also nie etwas.
- **Belag und Füllung:** Bei N3 und M3a leuchten nur Schüsseln, deren Inhalt mit dem Begonnenen ein Rezept ergibt und reicht. Alle anderen federn bei Berührung nur. Abgezogen wird, wenn der Handgriff erledigt ist, der Reis beim Maki schon, sobald er auf dem Blatt liegt (2.5, M2).
- **Abbrechen heißt wegwerfen (E-076).** Ein begonnener Durchgang wartet unbegrenzt. Mag der Spieler ihn nicht zu Ende machen, zieht er das Angefangene nach unten hinaus (2.7). Zurück in die Schüsseln geht nichts.
- Liegt fertiges Sushi vor dem Chef, geht weder Nehmen noch Holen (2.7). Schüsseln durch Wegwerfen leeren darf er auch dann.

#### Hilfe-Hand bei den Zutaten

Es gilt der erste Fall, der zutrifft. Beim ersten Mal erscheint sie sofort, danach nach 4 Sekunden ohne Finger.

1. Vor dem Chef liegt eine geholte Zutat: Sie macht den Schnitt vor, danach das Ziehen in die unterste passende Schüssel oder auf den Nori-Platz.
2. Für ein Nigiri liegt alles da, und der Nigiri-Platz der Ablage ist frei: Sie zieht Reis nach rechts vor den Chef.
3. Für ein Maki liegt alles da: Sie zieht ein Noriblatt nach rechts vor den Chef.
4. Von einer Zutat aus dem Regal liegt zu wenig da: Sie tippt auf den Lagergriff und im offenen Regal auf diese Zutat. Fehlen mehrere, zuerst Reis, dann Lachs, dann Nori. Ist davon auch im Lager nichts mehr, tippt sie im offenen Regal zuerst auf das Preisschild. Ist keine Schüssel dafür frei, zieht sie vorher die Schüssel mit dem kleinsten Inhalt nach unten hinaus. Das kommt erst mit mehr als drei Zutaten für Schüsseln vor.
5. Sonst zieht sie Reis nach rechts vor den Chef.

### 2.10 Entfällt mit E-065 bis E-081 (Liste für den Architekten)

**Neu mit E-077 bis E-081,** das steht noch in Probierstand 0.5.0-probe.2:

| Bereich | Fällt weg | Stattdessen |
|---|---|---|
| Wegwerfen | der Eimer: Modelle `muell` und `muell-offen`, sein Ort, sein Fangbereich von 10 %B, der Deckel | nach unten hinausziehen, Grenze y = −46 über die ganze Breite (2.7) |
| Wegwerfen | „zuerst der Müll, dann die Ablage" | ein leuchtendes Ziel geht vor |
| Handgriffe | M2 mit Reis direkt am Finger: der Klumpen, 12 breit, das neue Greifen nach jedem Absetzen, Abziehen erst am Ende | Häufchen mit einem Griff in die Mitte, dann überall streichen, 3 Portionen sofort abgezogen (2.5) |
| Teller | Abräumen auf den sauberen Stapel, sein Blinken | Abräumen in die Wanne (Annahme, 2.7) |
| Abkassieren | nur Finger oberhalb von y = 44 | auch das ganze Bild des Tellers |
| Gäste | feste Zuordnung: links Katze, rechts Frosch | zufällig je Gast |
| Sprechblase | beim Zahlen nur ein Pfotentaler | Smiley und Pfotentaler |
| Darstellung | Hilfe-Hand „sofort", während noch Blüten zu sehen sind | erst nach den Blüten (2.6) |

**Schon mit E-065 bis E-076 entfallen und gebaut,** bis auf Inventar und Regal. Wo hier „Müll" steht, heißt es jetzt „Wegwerfen":

| Bereich | Fällt weg | Stattdessen |
|---|---|---|
| Handgriffe | `anrichten` in beiden Rezepten (N5 und M6) | letzter Handgriff ist `andruecken` oder `schneiden`. Nigiri drei, Maki sieben Handgriffe |
| Regel im Schema | „Der letzte Handgriff ist immer `ablegen` und endet bei `teller.ort`" | das Fertige bleibt, wo es fertig wurde |
| Lagen im Ablauf | `blueten` und `ablageHerein` als Zeiten, in denen keine Eingabe zählt, dazu `tellerHinaus` ganz | Blüten und Hereingleiten sind nur noch Bild. Fertig heißt sofort greifbar |
| Daten | `teller` (Ort, Durchmesser), `versatz.anrichten`, `ablauf.tellerHinaus`, Werkstück `maki-bluete` | Orte des Fertigen: Nigiri (0, 10), Maki zwei mal vier um (0, 0) |
| Modelle | `teller` (rund), `servierbrett`, die beiden Reissäcke in `regal-reis` | Gästeteller, Tellerstapel, zählbarer Bestand im Regal, Zahl- und Preisschilder |
| Darstellung | leuchtender Teller beim Prachtstück | das Sushi leuchtet (E-076) |
| Bedienen | Servierbrett, das von selbst kommt und geht | Teller je Platz: keiner, frisch, benutzt |
| Bedienen | „Falsches Essen" Punkt 5 samt der Prüfung `sitztFest` und dem Fall in der Hilfe-Hand | Müll |
| Bedienen | das Wippen auf der Ablage, wenn niemand hungrig ist | ein Stück hebt sich und kann in den Müll |
| Zutaten | „Das Lager ist nie leer", 4 Portionen je Rolle, 20 Portionen je Schüssel, 10 Blätter Nori je Holen | Inventar mit Anzahlen, 3 Portionen, 50 Portionen, Packung mit 4 Blättern |
| Bedienen | „Abbrechen gibt es nicht": Ein Durchgang und eine geholte Zutat ließen sich nur zu Ende bringen | beides lässt sich in jedem Handgriff in den Müll ziehen (2.7, E-076) |
| Geplant gewesen | Schüssel mit Deckel zurück ins Lager (E-059, B-156) | Müll |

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

**Ablage aufwerten (E-044) [Später].** Der Stakeholder zur Ablage rechts: „das kann man später upgraden". Sie bekommt dann mehr Plätze für fertiges Sushi. Wie viele und in welchen Schritten, wird ausgearbeitet, wenn die Phase ansteht.
**Offen, Frage an den Stakeholder:** ob das schon im ersten Restaurant geht. Nach E-039 gibt es dort nur den dritten Hocker und Deko, zur Ablage hat er nichts gesagt. Beim Werkzeug ist dieselbe Frage offen.

**Geschirr und Spülen (E-065) [Später, noch ohne Phase].** Nur die Richtung, noch nicht ausgearbeitet: Das Restaurant hat ein Inventar mit einer bestimmten Anzahl Teller, Gläser und so weiter, im selben System wie die Zutaten (2.9, E-072). Der Spieler startet mit wenigen Tellern, zum Beispiel 4. Gehen die sauberen aus, kauft er mehr oder spült hin und wieder, „vielleicht" als Minispiel in der Küche. Bis dahin gehen die Teller nie aus (2.7).

**Mehr Plätze (E-018, E-009, E-038, E-039) [Später].** Das Spiel beginnt an einer Theke mit zwei Hockern. Mehr Gäste finden nur Platz, wenn der Spieler plant:

1. **Dritter Hocker:** im ersten Restaurant, als erster Kauf (siehe oben). Mehr als drei Plätze hat es nie.
2. **Weitere Hocker und Tische:** in den größeren Restaurants. Tische anzubauen ist ein Wunsch des Stakeholders (E-038).
3. **Laufband:** bringt darüber hinaus Gäste unter, nur in Restaurants, die groß genug sind, Phase 4.

Damit ein neuer Hocker spürbar ist, lassen sich Gäste im vollen Spiel mehr Zeit beim Essen: 75 Sekunden je Bestellung (Startwert) statt 3 je Stück in der ersten Version.
Eine Bestellung macht rund 25 Sekunden Arbeit. Mit zwei Hockern hat der Spieler dann knapp die Hälfte seiner Zeit eine Bestellung. Die ruhigen Momente dazwischen passen zum Vorarbeiten, Einräumen und Planen.
Mit dem dritten Hocker werden diese Momente seltener. Ab etwa fünf Plätzen, also in größeren Restaurants, liegt immer eine Bestellung bereit, und er sucht sich aus, was er machen möchte. Mehr Gäste bedeuten nie Eile, alle warten unbegrenzt.
Zielwert (Startwert): Nach rund 10 Minuten an der Theke reicht das Geld für den dritten Hocker. Weitere Zahlen und Preise folgen, wenn die Phase ansteht.

**Reis zubereiten (E-042, E-051) [Später, Phase 2 (V)].** Bis dahin kommt der Reis fertig aus dem Lager (2.9). Der Stakeholder: „Später machen wir auch Reiszubereitung : waschen, im Reiskocher kochen, würzen, abkühlen lassen."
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

**Lager und Ausbau (E-007, E-008) [Später].** Den Anfang macht das gezählte Regal in 2.9 (E-072). Das einfache Nachkaufen dort geht später im Einkauf auf. Vorgaben des Stakeholders:

- Es gibt zwei Lagerorte, Kühlhaus und Vorräte (Phase 2). Der Spieler räumt Einkäufe selbst ein (Phase 2).
- Am Anfang ist wenig Platz für Zutaten (Phase 2). Das Kühlhaus baut der Spieler später aus. Nach E-039 geht das erst in einem größeren Restaurant, also ab Phase 4a (Lesart des Teams (V), die Antwort des Stakeholders steht aus, siehe Roadmap „Offen").
- Das Lager ist nur für Zutaten. Fertige Stücke liegen auf der Ablage oder vor dem Chef (2.7) und brauchen keinen Lagerplatz.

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

**Maßstab „von Hand":** Tempo ist das gemütliche Ende aus Abschnitt 1, also 16 Sekunden je Nigiri und 35 Sekunden je Rolle.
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
- Das Geld kommt beim Abkassieren (E-058), dazu das Trinkgeld, nach derselben Regel, egal wer das Sushi gemacht hat. Grundpreise, Rundung und Trinkgeld stehen in 2.7. Erfahrung bringt ein Stück schon beim Servieren (V).
- **Verhältnis der Sorten (V):** Ein Nigiri ist rund viermal so viel wert wie ein einzelnes Maki, denn es braucht rund viermal so viel Handarbeit (16 gegen 35 / 8 = gut 4 Sekunden). So lohnen sich beide Sorten gleich, und keine Bestellung ist die schlechtere.
- **Nie ein Minus:** Der Grundwert liegt so hoch, dass schon 90 Prozent davon mehr sind, als die Zutaten gekostet haben.
- Grundwerte für die Erfahrung folgen, wenn die Phase ansteht.

**Was sich daraus allein durch die Zeit ergibt:**

| Chef | Ertrag in gleicher Arbeitszeit, verglichen mit dem Maßstab „von Hand" |
|---|---|
| am Anfang | bei beiden Sorten rund 8 Prozent |
| als Drei-Sterne-Chef bestenfalls | bei Nigiri rund 37, bei Maki rund 34 Prozent |

- Servieren und Abkassieren machen den Chef noch etwas langsamer, und er bekommt weniger Trinkgeld. Beides ist hier nicht eingerechnet, die Werte sind also Obergrenzen.
- Der Chef bleibt damit ohne Zusatzregel unter der Hälfte, solange für den Spieler immer eine Bestellung bereitliegt, also ab etwa fünf Hockern.
  Bei weniger Hockern wartet der Spieler zwischendurch auf Gäste. Dann kann ein sehr guter Chef näher herankommen. Das wird nicht künstlich gebremst.
- Beide Seiten brauchen einander weiterhin (E-018): Für den dritten Hocker arbeitet der Spieler rund 10 Minuten, der Chef am Anfang allein über eine Stunde.

#### Der Chef

**Der Chef ist der Avatar des Spielers (E-060)** und zugleich sein erstes Personal, von Anfang an da und kostenlos.
Er levelt mit der Erfahrungsleiste des Spielers hoch, bis zum Drei-Sterne-Chef.

- **Anzeige:** Sobald es Erfahrung gibt, steht er mit seinem Level oben links.
- **Aussehen:** Der Spieler wählt ihn später aus mehreren vorgefertigten Tier-Avataren.

**Im ersten Restaurant (E-015, E-038):** Der Chef ist dort der Einzige, der arbeitet, denn nur für ihn ist Platz. Seine langsame Automatik gilt trotzdem schon dort: Der Spieler und der Chef teilen sich denselben Platz an der Theke. Steht der Spieler dort, macht er selbst Sushi. Plant er, macht der Chef allein langsam weiter. Eine zweite Person kommt nie dazu.

**Im Endgame (E-038):** Jedes Restaurant braucht einen eigenen, eingestellten Chef, damit dort weitergearbeitet wird, während der Spieler woanders ist. Auch für diese Chefs gilt die Obergrenze. Wie sie sich zum Avatar verhalten, folgt, wenn die Phase ansteht.

**Wann er arbeitet:** bei offenem Spiel, sobald der Spieler die Nahansicht verlassen hat. Steht der Spieler an der Theke, ruht er.
Empfehlung für den Zeitpunkt: Phase 2, zusammen mit der Sicht schräg von oben, sobald es Geld und Erfahrung gibt.

**Was er tut (E-015, mit der Ablage aus E-044, Einzelheiten (V)):**
1. Er macht den angefangenen Durchgang fertig. Für ihn gelten dieselbe Ablage und derselbe Platz vor dem Chef wie für den Spieler (2.7).
2. Er serviert von beiden Orten, auch Stücke, die der Spieler vorbereitet hat. Der Gast, der am längsten sitzt, kommt zuerst. Er kassiert auch ab, stellt Teller hin und räumt sie ab. Jedes davon kostet ihn so viel Zeit wie ein Handgriff. Falsches Essen gibt er nie, und er wirft nichts weg.
3. Lässt sich nichts servieren, legt er, was vor ihm liegt, auf die Ablage. Ist der Platz vor ihm frei, beginnt er einen Durchgang der Sorte, die dem am längsten sitzenden Gast fehlt.
4. Fehlt niemandem etwas, arbeitet er nur vor, solange der Platz der Sorte auf der Ablage leer ist. Den Platz vor dem Chef hält er frei, damit der Spieler gleich anfangen kann.
   *Später neu zu denken:* Mit nur zwei Plätzen kann der Chef kaum vorarbeiten, und wenn er die Ablage füllt, findet der Spieler sie belegt vor. Das hängt daran, wie weit sie sich aufwerten lässt.
5. Fehlt eine Zutat, macht er die andere Sorte. Geht beides nicht, wartet er, und das Spiel zeigt freundlich, was fehlt. Einfache Zutaten sind für ihn immer da, auch fertig vorbereitet.

| Wert | Am Anfang (Startwert) | Als Drei-Sterne-Chef bestenfalls (Startwert) |
|---|---|---|
| Dauer je Handgriff und je Schub | 60 Sekunden | 14 Sekunden |
| Ein Nigiri (3 Handgriffe) | 3 Minuten | 42 Sekunden |
| Eine Rolle, 8 Maki (7 Handgriffe) | 7 Minuten | 98 Sekunden |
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
| Maki: Spieler 4 „Sauber", dann Chef 3 | (400 + 45) / 7 = 63,57 | 63, Hausgemacht | 96,3 Prozent |
| Nigiri: Spieler 2 „Sauber", dann Chef 1 | (200 + 15) / 3 = 71,67 | 71, Schöner Teller | 97,1 Prozent |
| Nigiri ganz vom Chef | 45 / 3 | 15, Schlichter Teller | 91,5 Prozent |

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
| Ablage für fertiges Sushi aufwerten | bestätigt (E-044). Ob schon im ersten Restaurant, ist offen | Ob er mehr Sushi bereithalten möchte. |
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

**Wird nach dem Prototyp ausgearbeitet.** Die erste Version enthält zwei Rezepte, Lachs-Nigiri und Lachs-Maki, mit den Zutaten Reis, Lachs und Noriblatt (E-050, E-051).
Kaufbare Ausrüstung und Einrichtung kommen später.

**Mehr Zutaten, mehr Sorten, mehr Wünsche (E-051, E-058, E-059), nach dem Bedienen mit Lachs, Einzelheiten (V):**

- **Zuerst Gurke und Avocado,** daraus Gurken-Maki und Avocado-Maki. Sie kosten so viel wie Lachs-Maki. Schneiden und Mengen werden vorher in 2.9 ergänzt. Paprika und mehr folgen danach.
- **Platz für andere Zutaten (E-069, ersetzt E-059):** Es bleibt bei drei Schüsseln. Was der Spieler nicht mehr braucht, wirft er weg (2.7). Einen Deckel und ein Zurückräumen ins Lager gibt es nicht, so liegen dort nur ganze Zutaten.
- **Ablage:** Der Maki-Platz fasst 8 Stücke, auch gemischt. Für Abwechslung liegt eine Rolle dort und eine vor dem Chef.
- **Viele Gäste wünschen eine bestimmte Sorte:** Die Liste der Bestellungen bleibt. Welche Maki es sind, entscheidet der Zufall, jede Sorte gleich oft, je Gast nur eine Sorte Maki.
- **Manche wünschen nur „Maki":** die Hälfte der Bestellungen mit 3 oder 4 Maki, also rund jeder vierte Gast. Die Sprechblase zeigt eine Rolle ohne Füllung. Jede Sorte Maki gilt als gewünscht.
- **Bonus für Kreativität:** Bekommt dieser Gast mindestens zwei verschiedene Sorten Maki, kommen 15 Prozent Trinkgeld dazu (2.7). Damit der Spieler abwechseln kann, bringt ein Schub ihm höchstens 2 Maki.
  Beispiel: 2 Lachs-Maki und 2 Gurken-Maki, alle mit 100: Preis 40, Trinkgeld 10 + 10 + 5 (Zufall) + 15 = 40 Prozent von 40 = 16, zusammen 56.
- **Noch später:** Ingwer, Wasabi und Sojasauce dazu hinüberreichen.

**Lagerorte der Zutaten (E-007) [Später, Phase 2].** Gekühltes kommt ins Kühlhaus, alles andere in die Vorräte. Bis dahin gibt es ein Regal für alles (2.9).
Die Zuordnung ist eine Annahme des Teams:

| Zutat | Lagerort | Vorbereiten |
|---|---|---|
| Lachs | Kühlhaus | in Scheiben schneiden (N1, 2.9) |
| Gurke [Später] | Kühlhaus | in Streifen schneiden |
| Reis (ungekocht) [Später] | Vorräte | waschen, im Reiskocher kochen, würzen, abkühlen lassen |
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

**Gäste (E-005).** Alle Gäste sind Tiere, keine Menschen. In der ersten Version sind es Katze und Frosch, wer wann kommt, steht in 2.7. Später kommen mehr Tiere mit mehr Vorlieben dazu, nach mehr Sushi-Sorten, Upgrades und Inventar (E-081) [Später].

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
- Alles geht mit einem Daumen. Alles, was der Spieler tun muss, liegt in der Arbeitsfläche, also in den unteren 60 Prozent des Bildschirms. Nur das Abkassieren und die Teller liegen direkt an ihrer Oberkante oder knapp darüber. Abkassiert wird mit einem großen Ziel: dem ganzen Gast und seinem Teller. Zum Wegwerfen zieht der Spieler nach unten aus der Arbeitsfläche hinaus (2.7).
- Rechts- und Linkshänder spielen dieselbe Anordnung. Links steht die Zutatenreihe (E-050), in der Mitte wird gearbeitet, rechts liegt die Ablage (E-044).
- Gesten: wischen, ziehen, tippen. Kein Doppeltipp, kein langes Drücken, keine Zweifingergeste.

**Aufteilung des Bildschirms, von oben nach unten**

| Bereich | Lage | Inhalt |
|---|---|---|
| Freier Rand | oberste 6 %H | nichts, Platz für Kamera und Statusleiste |
| Obere Leiste | 14 %B hoch, direkt unter dem freien Rand | links frei für den Avatar mit Level [Später, E-060], in der Mitte die Handgriffleiste (V), rechts die Geldanzeige (E-060) |
| Gäste | bis zur Arbeitsfläche | der Eingang in der Rückwand, davor die 2 Gäste direkt an der Theke, über ihnen die Sprechblasen, vor ihnen ihre Teller, dazwischen der Tellerstapel, ganz rechts die Wanne. Ein Hocker ist bis auf einen schmalen Rand an den Seiten verdeckt, solange ein Gast darauf sitzt |
| Arbeitsfläche | 88 %B hoch | Lack der Theke, links die Zutatenreihe, in der Mitte der Platz vor dem Chef, zwischen zwei Durchgängen rechts der Lagergriff und die Ablage |
| Freier Rand | unterste 8 %H | nichts (E-078). Hier setzt nie ein Finger auf, so bleibt Platz für die Wischgesten des Handys. Zum Wegwerfen lässt er hier los (2.7) |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

**Die Arbeitsfläche [V1] (V)**

| Element | Mitte | Größe | Reicht in x | Reicht in y | Zu sehen |
|---|---|---|---|---|---|
| Nori-Platz, quadratisch | (−35, 28) | 18 × 18 | −44 bis −26 | 19 bis 37 | wie die Schüsseln |
| Schüssel oben | (−35, 7) | 18 im Durchmesser | −44 bis −26 | −2 bis 16 | immer, außer bei M4 und M5 |
| Schüssel Mitte | (−35, −13) | 18 im Durchmesser | −44 bis −26 | −22 bis −4 | ebenso |
| Schüssel unten | (−35, −33) | 18 im Durchmesser | −44 bis −26 | −42 bis −24 | ebenso |
| fertiges Nigiri (E-065) | (0, 10) | 34 breit, 16 hoch | −17 bis 17 | 2 bis 18 | bis es weg ist |
| fertige Maki, zwei Spalten, vier Reihen (E-065) | (0, 0) | zusammen 22,5 breit, 45,5 hoch | −11 bis 11 | −23 bis 23 | bis alle weg sind |
| Tellerstapel (E-071) | (0, 45,5) | 16 breit, 13 hoch | −8 bis 8 | 39 bis 52 | immer |
| Teller der Gäste (E-065) | (−20, 45,5) und (20, 45,5) | 22 breit, 17 hoch | −31 bis −9 und 9 bis 31 | 37 bis 54 | vom Hinstellen bis zum Abräumen |
| Wanne für benutzte Teller (E-080, Annahme, wartet auf den Stakeholder) | (42, 46) | 14 breit, 11 hoch | 35 bis 49 | 40,5 bis 51,5 | immer |
| Lagergriff, eine kleine Holztür mit dem Wort „Lager" | (38, 16) | 18 breit, 24 hoch | 29 bis 47 | 4 bis 28 | zwischen zwei Durchgängen |
| Ablage | (30, −24) | 32 breit, 30 hoch | 14 bis 46 | −39 bis −9 | zwischen zwei Durchgängen |
| darauf der Nigiri-Platz, hinten | (30, −16) | 1 Nigiri, 14 breit, 7 hoch | 23 bis 37 | −19,5 bis −12,5 | wie die Ablage |
| darauf der Maki-Platz, vorn | (30, −30) | 8 Maki, 4 nebeneinander und 2 hintereinander, zusammen 27 breit, 13 hoch | 16,5 bis 43,5 | −36,5 bis −23,5 | wie die Ablage |
| Regal, offen | (13, 0) | 74 breit, 76 hoch | −24 bis 50 | −38 bis 38 | nach Tipp auf den Griff |
| darin drei Bretter: Nori, Reis, Lachs | (13, 25), (13, 0), (13, −25) | je 70 breit, 23 hoch, ganz antippbar. Rechts die letzten 16 sind das Preisschild (2.9) | −22 bis 48 | | wie das Regal |
| geholter Reis im Holzzuber, geholter Nori-Stapel | (0, 0) | Zuber 30 im Durchmesser, Stapel 16 × 16 auf einem Brettchen wie sein Platz links | | | bis sie eingeräumt sind |

*Das Spiel liest die Orte aus `balancing.json`.*

- **Abstände in %B:** Regal zu Schüsseln 2, Schneidebrett zu Schüsseln 1. Fertiges Nigiri zu Schüsseln 9, zur Ablage 11, zum Lagergriff 12. Fertige Maki zu Schüsseln 15, zur Ablage knapp 3, zu Tellern und Stapel mindestens 14. Gästeteller zum Stapel 1, zur Bambusmatte 1. Wanne zum rechten Gästeteller 4, zum Regal 2, zur Bambusmatte 4, zum Lagergriff 12, zum Bildrand 1.
- **Kurze Bildschirme:** Teller, Stapel und Wanne stehen auf der Holzleiste vor den Gästen und rücken mit ihr im Bild tiefer als hier genannt. Fürs Greifen, Antippen und Loslassen zählt dort, wo sie zu sehen sind.
- **Linker Rand:** Die Mitte der Schüsseln liegt 15 %B vom Bildrand, das sind 54 bis 59 Pixel bei 360 bis 390 Pixeln Breite, ihre linke Kante 6 %B, 22 bis 23 Pixel. Die Zurück-Geste von Android greift in einer Randzone von etwa 18 bis 40 Pixeln. Wer die Mitte trifft, löst sie nicht aus, am linken Rand einer Schüssel kann es noch geschehen (am Handy zu prüfen). Weiter rechts ist kein Platz, denn dort liegt beim Schneiden das Brett.
- **Daumenweg:** Alles, was der Spieler oft greift, liegt unter y = 28. Der Nori-Platz liegt am weitesten oben, denn ihn braucht er nur einmal je Rolle.
- Fertiges Sushi bleibt, wo es fertig wurde (E-065).
- Die beiden Plätze der Ablage sind als flache Mulden zu erkennen, auch wenn sie leer sind (V). Das Brettchen ist 3 dick, die Mulden sind 1 tief. Die für Nigiri ist 16 breit und 10 hoch, die für Maki 28 breit und 14 hoch, beide um die Mitte ihres Platzes. So bleiben ringsum mindestens 2 Rand und dazwischen ein Steg von 2.
- Jedes Stück steht ganz in seiner Mulde, nie auf ihrem Rand (V).
- Maki werden von hinten links nach vorn rechts gelegt. Werden Stücke entnommen, rücken die übrigen in 0,2 Sekunden auf.
- Das Schieben zum Gast beginnt immer auf dem fertigen Sushi vor dem Chef oder auf der Ablage.
- Losgelassen wird überall ab 12 %B weiter oben, der Spieler muss den Gast nicht treffen. Links oder rechts der Mitte entscheidet, wer es bekommt (2.7).
- Gäste, Sprechblasen und Teller anzutippen bewirkt nur etwas, wenn der Gast zahlen möchte (E-080).

**Gäste im Bild [V1, E-032]**

Den Rahmen setzt dieses Dokument, das Aussehen die Stilvorgabe.

- Die Gäste sitzen bei x = −20 und 20, höchstens 2 %B daneben.
- Über der Thekenkante sind Kopf, Halstuch und ein Streifen Brust zu sehen. Keine Anzeige verdeckt davon etwas, auch nicht während der Arbeit. Nur der Teller steht vor der Brust.
- Ein Hocker ist in der Nahansicht bis auf einen schmalen Rand an den Seiten verdeckt, solange ein Gast darauf sitzt. Ist er leer, schaut die hintere Hälfte des Polsters über die Theke, das darf so bleiben.
- **Eingang (bestätigt, E-033):** eine Tür mit kurzem Vorhang in der Mitte der Rückwand, zwischen den beiden Plätzen. So sind beide Wege gleich lang. Davor liegt ein dunkler Boden, über den die Gäste gehen. Die Tür sitzt höher und weiter hinten als auf dem Vorschaubild. Wie viel, zeigt der technical-artist am Bild.
- Der Spieler sieht mindestens die letzten 3 Schritte (1,5 Sekunden) des Wegs.
- Unterwegs verdeckt kein Gast eine Sprechblase oder die Geldanzeige.

**Untergrund (B-004, E-042)**

Der Spieler arbeitet direkt auf dem schwarzroten Lack der Theke. Ein helles Schneidebrett liegt nur da, wenn geschnitten wird: bei N1 und M5.
Grund: So bleibt die Spiegelung, die der Stakeholder ausdrücklich möchte (E-001), bei der Arbeit fast immer sichtbar. Beim Schneiden heben sich Linie und Schnitt auf hellem Holz besser ab, und das Brett kündigt an, dass jetzt geschnitten wird.

| Schneidebrett | Wert |
|---|---|
| Maße | 72 breit, 48 tief (auf dem Bildschirm die Höhe), 4 dick |
| Lage | flach auf dem Lack, nicht gedreht. Mitte bei M5 (0, −6) (V, siehe 2.5), bei N1 (11, 0) (V) |
| Sichtbarer Lack bei M5 (V) | links und rechts je 14 %B, oben 26 %B, unten 14 %B |
| Sichtbarer Lack bei N1 (V) | rechts 3 %B, oben und unten je 20 %B, zu den Schüsseln 1 %B |
| Farbe | helles Holz nach Stilvorgabe |

- **Kommen und Gehen:** Es gleitet in den 0,4 Sekunden des Übergangs von rechts herein und nach rechts hinaus.
- **Nur Untergrund:** Es reagiert nicht auf den Finger. Gesten dürfen neben dem Brett beginnen und enden. Alle Positionen und Messungen gelten auf dem Bildschirm, die Dicke des Bretts verschiebt nichts.
- **Nach einer Unterbrechung** liegt es da, wenn N1 oder M5 dran ist oder geschnittener Lachs noch nicht eingeräumt ist, sonst nicht.
- **Alles andere** liegt auf dem Lack: Reis und Nigiri direkt, Maki auf der Bambusmatte, fertiges Sushi wieder direkt auf dem Lack (E-065). Was der Spieler beiseitelegt, liegt auf der Ablage.

**Anzeigen**
- **Handgriffleiste:** nur während eines Durchgangs. Erledigte Handgriffe zeigen das Symbol ihrer Note, der aktive pulsiert, kommende sind kleine Punkte. Der Name hat höchstens drei Wörter, zum Beispiel „Reis formen".
  **Lage [V1, E-032] (V):** in der oberen Leiste, 60 breit, Mitte bei x = 0, auf eigenem dunklem Grund. Bisher lag sie direkt über der Arbeitsfläche. Dort säßen jetzt die Gäste dahinter, und sie verdeckte Halstuch, Brust und Teller. Oben verdeckt sie nur Rückwand und Laternen.
  Der Spieler muss sie zum Spielen nicht lesen: Was zu tun ist, zeigt die Hilfe-Hand, und die Note zeigt sich sofort am Werkstück.
- **Ablage, Teller und Schüsseln [V1, E-044, E-050]:** siehe Tabelle oben. Der Inhalt liegt sichtbar da, eine Zahl gibt es nicht (V). Zahlen stehen nur im Regal (2.9, E-072).
- **Sprechblasen [V1, E-032, E-034]:** 16 breit und 14 hoch samt Zipfel, mittig über dem Gast, 2 %B über seinem Kopf. Zusammen sind das 16 %B über dem Kopf, bei 390 × 844 rund 62 der 70 Pixel, die bis zu den Laternen frei sind. Sie zeigen je Sorte eine Zeile mit der Zahl der noch fehlenden Stücke und dem Bild, sonst keinen Text. Höchstens sind das zwei Zeilen. Möchte der Gast zahlen, zeigt sie Smiley und Pfotentaler nebeneinander, nach dem Tipp 1 Sekunde lang Preis und Trinkgeld. Die kleine Blase fürs Smiley nach jedem Stück ist 10 breit und 10 hoch und sitzt über dem Kopf oder außen neben der Bestellung (2.7, E-080).
  Sie bleiben unter der oberen Leiste und überdecken weder ein Gesicht noch eine Laterne. Passt das auf einem kurzen Bildschirm nicht, rückt die Blase bis an den Kopf heran und wird dann kleiner, mindestens 14 breit und 12 hoch.
- **Qualität:** 1 bis 3 Blüten über dem fertigen Sushi, sofort mit dem letzten Handgriff, der Name der Stufe darunter. Sie sperren nichts, siehe 2.6.
- **Zahlschale (V):** 12 breit, 8 hoch, hinten auf dem Teller des Gasts, Mitte bei y = 49. So bleiben Gesicht und Halstuch frei, und die Schale liegt ganz im Tippbereich.
- **Geldanzeige (E-060), Maße (V):** rechts in der oberen Leiste, ab x = 32, höchstens 16 breit: das Pfotentaler-Zeichen und der Geldstand, am Anfang 0. Immer zu sehen. Kein Ziel, kein Höchstwert. Einen Gästezähler gibt es nicht.
- **Nicht vorhanden:** Uhr, Geduldsbalken, Erfahrungsleiste, Menü, Einstellungen.

**Kamera:** feste Nahansicht über der Theke, die Gäste sitzen direkt dahinter (E-032). Der Spieler bewegt sie nicht, und sie rückt auch beim Schneiden nicht heran (2.5).
Die Sicht schräg von oben kommt später.

**Start:** Das Spiel öffnet direkt an der Theke, ohne Titelbild und ohne Text vorab. Beim allerersten Start sind beide Hocker, die Ablage, die Zutatenreihe und der Platz vor dem Chef leer, Tellerstapel und leere Wanne stehen bereit, die Hilfe-Hand tippt auf den Lagergriff, und der erste Gast hoppelt herein (E-033, 2.7).

## 6. Balancing-Zielwerte

Messbare Ziele für den Prototyp, die der spielspass-analyst prüft. „Neuer Spieler" heißt: hat das Spiel noch nie gesehen und bekommt keine Erklärung.
Die Ziele prüfen das Spiel, nicht den Spieler. Er sieht sie nie.

| Nr. | Zielwert | Soll | So wird gemessen | Zuletzt gemessen |
|---|---|---|---|---|
| 1 | Zeit bis zum ersten fertigen Nigiri, neuer Spieler | höchstens 90 Sekunden (V) | vom ersten Bild bis zum Ende des letzten Handgriffs, mit Holen und Schneiden | |
| 2 | Dauer pro Durchgang, Durchgang 4 bis 10 | Nigiri 10 bis 16 Sekunden, Maki 22 bis 35 Sekunden | Median, vom Hinlegen der ersten Zutat bis zum Ende des letzten Handgriffs | |
| 3 | Anteil „Sauber", neuer Spieler, Durchgang 1 bis 3 | 35 bis 55 Prozent | saubere Handgriffe geteilt durch alle | |
| 4 | Anteil „Sauber", Durchgang 8 bis 10 | 60 bis 75 Prozent | wie Nr. 3, zeigt spürbares Besserwerden | |
| 5 | Verteilung der Stufen | Durchgang 1 bis 3: höchstens 15 Prozent Hausgemacht. Durchgang 8 bis 10: 40 bis 60 Prozent Prachtstück | Anteil der Durchgänge | |
| 6 | Freiwilliges Weiterspielen | mindestens 3 von 5 Testern beginnen Durchgang 11 | ohne Aufforderung | |
| 7 | Gäste je zehn Durchgänge (V) | 6 bis 10 | abkassierte Gäste nach Durchgang 10 | |
| 8 | Die Ablage wird genutzt (V) | mindestens 3 von 5 Testern bis Durchgang 10 | mindestens einmal fertiges Sushi selbst auf die Ablage gelegt und von dort einem Gast gegeben | |
| 9 | Anteil der Zeit fürs Vorbereiten (V) | 10 bis 20 Prozent, nach den ersten 3 Minuten | Zeit vom Tipp auf den Lagergriff bis zum Einräumen, geteilt durch die Spielzeit | |

*Tabelle zieht in die Balancing-Datendatei um, sobald der Architekt sie festgelegt hat.*

Dafür hält das Spiel je Handgriff Sorte, Note, gemessene Abweichung und Dauer fest, je Durchgang Nummer, Sorte, Qualität, Dauer und was zu Beginn auf der Ablage liegt, je Ablegen und je Schub die Stückzahl und den Ort, von dem die Stücke kommen, je Bestellung die Stückzahlen, die falschen Stücke, Preis, Trinkgeld und die Zeit vom Hinsetzen bis zum letzten Stück (nur zum Auswerten, im Spiel zählt sie nicht).

Stellschrauben: Liegen Nr. 3 bis 5 daneben, zuerst die Grenzwerte der Handgriffe ändern, nicht die Punkte.
Liegt Nr. 1 daneben, zuerst die Hilfe-Hand verbessern. Liegt Nr. 7 daneben, zuerst die Liste der Bestellungen ändern. Liegt Nr. 9 darüber, zuerst mehr Scheiben je Block.

N2, N4 und M4 wurden nach E-006 und E-010 entschärft. Die Zielwerte bleiben gleich, denn sie sind noch nie gemessen worden.
Liegt der Anteil „Sauber" über dem Soll, ist das kein Grund, einen Handgriff wieder hakelig zu machen. Dann zuerst den Zielwert prüfen.

**Zu den Zielwerten:**
- Nr. 1 und 2 sind gerechnet, nicht gemessen. Ablegen, Hinüberschieben und Vorbereiten zählen bei Nr. 2 nicht mit.
- Gibt es bei Nr. 5 am Anfang zu oft nur 1 Blüte, ist die erste Stellschraube die Grenze für „Schöner Teller": 68 statt 70.
- Nr. 7 folgt aus der Liste der Bestellungen in 2.7: Ein Gast braucht im Mittel 0,9 Nigiri und 2,5 Maki, also rund 1,2 Durchgänge.
- Ohne Bestellungen lassen sich nur Nr. 1 und das Urteil zu den Handgriffen prüfen, alles andere ab dem Bedienen.

Beim Anspielen wird darauf geachtet, ob das Hereinhoppeln des ersten Gasts als schöner Moment oder als Warten wirkt. Wirkt es als Warten, tritt er sofort ein statt nach 0,5 Sekunden.

**Am Handy zu prüfen.** Diese Stellen bleiben vorerst, wie sie sind. Ändern wir etwas, dann möglichst nur Zahlen. Am wichtigsten ist die erste Zeile, denn daran liegt dem Stakeholder besonders (E-037). Die Spalte „Ab" sagt, mit welchem Schritt aus Abschnitt 1, „Reihenfolge der Inhalte", die Frage dran ist:

| Stelle | Ab | Frage | Wenn ja |
|---|---|---|---|
| Vorrat aufbauen und daraus bedienen | Bedienen | Fühlt es sich wie bloßes Wegräumen an statt befriedigend? Gefragt wird, wenn zum ersten Mal beide Orte belegt waren, und nach dem ersten Stück, das von der Ablage zu einem Gast ging | Mehrere Stücke landen einzeln nacheinander mit leisem Klacken, auf der Ablage und beim Gast, in derselben Gesamtzeit |
| Ablage, ein Platz je Sorte | Bedienen | Ist ein Platz je Sorte zu wenig, um Freude am Vorarbeiten zu haben? | Ein zweiter Nigiri-Platz von Anfang an, aber nur, wenn der Stakeholder zustimmt (E-044) |
| Ablegen nach rechts | Nigiri | Fühlt sich das Ablegen wie ein lästiger Extraweg an statt wie ein guter Handgriff? | Der Fangbereich wächst von 20 auf 25 %B, das Aufsetzen wird deutlicher zu sehen und zu hören |
| Platz vor dem Chef belegt | Nigiri | Greift der Spieler immer wieder zum Reis, statt das Nigiri wegzulegen? | Die Hilfe-Hand erscheint hier nach 2 statt 4 Sekunden |
| N1 Lachs schneiden | Zutaten | Werden sieben Schnitte lästig? Das beurteilt der Stakeholder am Probierstand (E-053) | Fünf Schnitte, 6 Scheiben, je 8 breit |
| Zutatenreihe | Zutaten | Löst das Greifen am linken Rand die Zurück-Geste des Handys aus? | Die Schüsseln werden 16 statt 18 breit, Mitte bei x = −34. So rückt ihre linke Kante 2 %B weiter vom Rand weg, die rechte bleibt |
| Vorrat an Zutaten | Zutaten | Ist das Lager zu oft oder zu selten dran? | Die Mengen in 2.9 ändern |
| Sichtbarer Versatz | Nigiri | Ist der Unterschied zwischen 2 und 4 %B nicht zu erkennen, oder wirkt das Nigiri misslungen? | Die Zahlen in 2.3 ändern, höchstens aber 4 %B |
| Ablage oder Gast | Bedienen | Landet ein Nigiri auf der Ablage, das für einen Gast gedacht war, oder umgekehrt? | Der Fangbereich schrumpft von 20 auf 15 %B |
| Mindestweg beim Ablegen | Nigiri | Gleitet etwas zurück, obwohl der Spieler es wirklich gezogen hat? | 3 statt 5 %B |
| Welcher Finger zählt | Nigiri | Reagiert das Spiel manchmal nicht, weil der Haltedaumen oder der Handballen in der Arbeitsfläche aufliegt? Oder geht bei N4 der zweite Tipp verloren, weil der erste Finger noch liegt? | Setzt ein neuer Finger auf, übernimmt er, solange der bisherige noch keine 5 %B von seinem Aufsetzpunkt entfernt war |
| Hinüberschieben | Bedienen | Landen Stücke beim anderen Gast als gedacht? | Der Gast wechselt erst, wenn der Finger 8 %B über die Mitte hinaus ist |
| M2 Reis verteilen | Maki | Sucht der Spieler am Ende die letzten Lücken? | Erledigt schon ab 50 statt 57 Kästchen |
| Smileys (E-080) | Bedienen | Wird es mit einem Smiley nach jedem Stück unruhig? | Nur nach dem ersten Stück jeder Sorte und beim Zahlen |
| Zufällige Tiere (E-081) | Bedienen | Stören zwei gleiche Tiere nebeneinander? | Mehr Tierarten vorziehen |
| Teller hinstellen und abräumen (E-071) | Bedienen | Fühlt es sich wie eine Pflicht an statt wie Gastgeben? Das beurteilt der Stakeholder am Probierstand | Abräumen per Tipp statt per Ziehen |
| Wegwerfen (E-077) | Bedienen | Fliegt etwas weg, das bleiben sollte? | 12 statt 8 %B tiefer als beim Aufsetzen |
| Wegwerfen (E-077) | Bedienen | Findet der Spieler es ohne Eimer nicht? | Solange er etwas Wegwerfbares zieht, zeigt die Unterkante der Arbeitsfläche einen schmalen, blassen Streifen |
| Inventar (E-072) | Zutaten | Wirkt das Nachkaufen wie Mangel oder wie ein lästiger Extraweg? | Ein Filet mehr am Anfang, dann zwei Filets je Kauf |
| M3a Lachs hinlegen | Maki | Der Finger muss für „Sauber" bis nahe an den unteren Rand der Arbeitsfläche (y = −44). Lässt der Spieler die Scheibe deshalb oft zu hoch los? | Matte, Blatt, Reis und Scheibe rücken bei M1 bis M3c 2 %B nach oben |
| M3c Lachs einlegen | Maki | Der Weg ist kurz (32 %B). Schiebt der Spieler die Streifen nur an, und sie liegen schon, mit „Eigenwillig"? Das geschieht, wenn er sie in der Mitte greift und 5 bis 12 %B nach oben schiebt | Ein eigener Mindestweg von 13 %B nur für diesen Handgriff. Dafür braucht das Rezept ein neues Feld |
| N1, M3b und M5 Schneiden | Zutaten | Verdeckt der Finger die Linie so, dass „Sauber" Glück ist? | „Sauber" bis 5 oder 6 statt 4 %B |
| M5 Schneiden | Maki | Fühlen sich die Pausen zwischen den Schnitten wie Stocken an? | 0,3 statt 0,4 Sekunden, beide Wege je 0,15 |
| M5 Schneiden | Maki | Ist der dritte Schnitt über alle vier Viertel (44 %B) zu lang für einen ruhigen Wisch? | Messstrecke nur y = 16,5 bis −16,5, der Rest schneidet sich von selbst |
| M5 Schneiden | Maki | Wirkt die Rolle beim Schneiden zu klein? Das beurteilt der Stakeholder am Probierstand | Die Sicht rückt auf das 1,2-Fache heran |
| Bestellungen | Maki | Macht der Spieler zu oft dasselbe hintereinander, vor allem Nigiri? | 2+2 aus der Liste streichen |
| Falsches Essen | Bedienen | Gibt der Spieler oft etwas Falsches, ohne es zu wollen? | Fehlt die Sorte einem Gast, geht sie immer an ihn, egal wohin der Spieler schiebt |
| Blockade nach falschem Essen | Bedienen | Passen 10 Sekunden, oder wirkt es wie eine Strafe oder wie gar nichts? Das beurteilt der Stakeholder am Probierstand (E-060) | Eine andere Zahl in den Daten, 5 bis 20 Sekunden |
| Pause am freien Platz | Bedienen | Wartet der Spieler ungern auf neue Gäste? | 3 bis 8 statt 5 bis 15 Sekunden |

## 7. Ideen (nicht Teil der Spezifikation)

- Eigene Sushi-Kreationen zusammenstellen und auf die Speisekarte setzen
- Stammgäste mit Lieblingssushi
- Fotomodus für besonders schöne Teller und das eigene Restaurant
- Einem Gast ein Stück extra schenken
