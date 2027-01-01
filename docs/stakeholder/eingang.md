# Stakeholder-Eingang

Alles, was der Stakeholder zum Spiel reingibt, im Wortlaut. Neueste Einträge oben.
Der Lead trägt ein, der product-owner setzt den Status.

## Format

```
### E-003 · 2027-01-14 · Feedback
> Die Gegner sind am Anfang viel zu stark, ich komme kaum aus dem ersten Raum.

- Status: offen | Rückfrage | eingeplant | erledigt | abgelehnt
- Daraus wurde: B-021, B-022
- Anmerkung: (Rückfrage, Antwort, Grund einer Ablehnung)
```

Arten: Fehler, Feedback, Wunsch, Richtungsänderung, Antwort (auf eine Rückfrage des Teams).
Die nächste freie Nummer ist **E-089**.

## Einträge

### E-088 · 2027-01-01 · Antwort
Zum Vorschlag des Leads, das Speichern vorzuziehen (direkt nach Version 0.5.0, vor Gurke und Avocado).

> Speichern ist aktuell ziemlich egal, das wird später interessant wenn der gameloop länger als 30s ist

- Status: erledigt
- Daraus wurde: Speichern und Laden (B-027, B-028) wird nicht vorgezogen; es kommt, wenn der Spielablauf länger trägt (spätestens mit dem Tagesablauf, vorgeschlagen als Sprint 8)
- Anmerkung: Beantwortet auch die Rückfrage zu E-087. Die Reihenfolge aus E-083 bleibt: Feinschliff, 0.5.0, Sprint 6 Sorten mit Upgrades, Sprint 7 Inventar.

### E-087 · 2027-01-01 · Feedback
Zur Frage des Leads, ob das Speichern zusammen mit dem Tagesablauf kommen soll (E-084).

> Kriegt man es immer gespeichert? Handy spielen wird ja voll oft unterbrochen

- Status: Rückfrage
- Daraus wurde: (offen; betrifft B-027, B-028 Speichern und Laden)
- Anmerkung: Heute wird nichts gespeichert: Ein App-Wechsel ist unschädlich, solange Android die App im Speicher hält; wird sie geschlossen oder vom System beendet, beginnt alles neu (auch Geld). Ihm so gesagt. Vorschlag des Leads: Speichern vorziehen, direkt nach Version 0.5.0 und vor Sprint 6, selbsttätig nach jeder Handlung und beim Verlassen der App, mit Teststufe 3 (ein kaputter Spielstand lässt sich nicht nachträglich reparieren, FA-008).

### E-086 · 2027-01-01 · Antwort
Zur Frage des Leads zum Tagesablauf (E-084): „2. Soll ein Tag ein natürliches Ende haben, etwa wenn Vorräte oder saubere Teller ausgehen, oder bleibt offen, solange du willst?"

> Tag solange man will, es gehen halt irgendwann die aktionen aus, gute Idee

- Status: offen
- Daraus wurde: (offen; für den Tagesablauf, vorgeschlagen als Sprint 8)
- Anmerkung: Ein Tag dauert, solange der Spieler will; er endet von selbst nur dadurch, dass nichts mehr zu tun bleibt (Vorräte verbraucht, keine sauberen Teller). Kein Zwang, keine Uhr. Noch offen: Kommt das Speichern zusammen mit dem Tagesablauf?

### E-085 · 2027-01-01 · Antwort
Zur Frage des Leads zum Tagesablauf (E-084): „1. Passt ‚du drehst das Schild, keine Uhr'?" (Vorschlag: Der Spieler dreht selbst ein Schild auf „geöffnet" und „geschlossen"; wer schon sitzt, isst zu Ende; das Licht folgt der Phase im Spiel statt der Handy-Uhr.)

> Ja finde ich besser mit dem Schild

- Status: offen
- Daraus wurde: (offen; für den Tagesablauf, vorgeschlagen als Sprint 8; der product-owner sortiert in der nächsten Sitzung ein)
- Anmerkung: Damit ist die Richtung bestätigt: Tagesablauf mit Öffnen und Schließen durch den Spieler, ohne Uhr. Das ändert E-005 (Licht nach der Uhrzeit des Handys; Vision, Design „Lichtstimmung", Roadmap, B-044) → als Entscheidung protokollieren, wenn der Tagesablauf geplant wird. Noch offen: Hat ein Tag ein natürliches Ende (Vorräte, saubere Teller)? Kommt das Speichern zusammen mit dem Tagesablauf?

### E-084 · 2027-01-01 · Richtungsänderung
Zum Weiterdenken, nach dem Abschluss von Etappe 2 und der bestätigten Reihenfolge (E-083).

> Lass mal weiter denken mit dem anderen Anmerkungen von mir früher:
> Restaurantmanagement und damit 3. Hocker bauen
> Upgrades für Messer etc
> Einkaufen im Großhandel
> Tageszeiten - vllt machen wir doch nicht restaurant = echte Zeit
> Sondern einen Tagesablauf mit Öffnungszeiten. Außerhalb der Öffnungszeiten können wir im Großhandel einkaufen, etc. Aber das Restaurant hat zu d.h. keine Kunden. Wir können sauber machen, spülen, vorbereiten, Management modus verwenden
>
> Also mehr Komplexität ins Spiel bringen
>
> Deinen nächsten Etappen passen, wir sollten aber grob weiter in die Zukunft denken

- Status: Rückfrage
- Daraus wurde: (offen; Gespräch zum Weiterdenken, heute wird nichts gebaut und kein Agent gestartet)
- Anmerkung: Der Tagesablauf mit Öffnungszeiten würde E-005 ändern (Lichtstimmung nach der Uhrzeit des Handys; Vision Zeile 47, Design „Lichtstimmung", Roadmap Phase 3, B-044) und berührt „cozy = kein Stress" (keine Uhr, die drängt). Betroffene Einträge: B-069 dritter Hocker (braucht B-034), B-041 Ausrüstung/Messer, B-047 Großhandel, B-185 Spülen, B-186 Geschirr-Inventar, B-178 bis B-184 Inventar mit Nachkaufen. Die nächsten Etappen (Feinschliff, 0.5.0, Sprint 6 Sorten mit Upgrades, Sprint 7 Inventar) bleiben. Grober Ausblick des Leads an ihn, zum Besprechen: ein Tag in drei Teilen (morgens zu: Großhandel, einräumen, vorbereiten; geöffnet: Gäste; abends zu: spülen, sauber machen, Tagesabrechnung, Management mit Käufen wie drittem Hocker, Schüsseln, Messer); danach etwa Sprint 8 Tagesablauf mit Speichern, Sprint 9 Spülen und Geschirr, Sprint 10 Großhandel, Sprint 11 Management. Gedanken und Rückfragen des Leads an ihn: Wer beendet den Tag (Vorschlag: er selbst dreht ein Schild „geöffnet/geschlossen", keine Uhr); das Licht folgt der Phase im Spiel statt der Handy-Uhr; Nachkaufen per Tipp bleibt als Übergang, bis es den Großhandel gibt.

### E-083 · 2027-01-01 · Antwort
Zum Vorschlag des Leads für die Reihenfolge: „1. Jetzt die Feinschliff-Etappe, danach Version 0.5.0. 2. Sprint 6: Gurke und Avocado mit ihren Sorten, dazu Schüsseln kaufen und ein größeres Brettchen. 3. Sprint 7: Inventar mit Nachkaufen. Passt das so?"

> Klingt gut

- Status: offen
- Daraus wurde: (offen; der product-owner trägt die Reihenfolge zu Beginn der nächsten Sitzung in Backlog und Roadmap ein)
- Anmerkung: Damit gilt: Sprint 5 endet nach Etappe 3 (B-187 bis B-193) mit v0.5.0. Sprint 6: B-155, B-158, B-157 samt Schüsseln kaufen und größerer Ablage (E-082). Sprint 7: Inventar mit Nachkaufen (B-178 bis B-184, im Backlog noch als „Etappe 4" geführt). Speichern und Laden (B-027, B-028) danach neu einordnen.

### E-082 · 2027-01-01 · Antwort
Zur Frage des product-owner: „Was meinst du mit Upgrades: besseres Werkzeug, mehr Ablage, einen dritten Hocker, Deko?"

> Upgrades: wenn es mehr Zutaten gibt, dann brauchen wir mehr Schüsseln die man dazu kaufen kann und auch eigentlich mehr Platz für gemachtes Sushi

- Status: offen
- Daraus wurde: (offen; der product-owner sortiert zu Beginn der nächsten Sitzung ein)
- Anmerkung: Upgrades heißt hier: weitere Schüsseln dazukaufen (für mehr Zutaten) und mehr Platz für fertiges Sushi (größere Ablage, vgl. E-044 „kann man später upgraden"). Beides hängt an „mehr Zutaten" und gehört damit zu Sprint 6 (Gurke, Avocado: B-155, B-158, B-157) statt in einen eigenen Upgrade-Sprint; bestehende Einträge dazu: B-041, B-142, B-069, B-043 prüfen. Kaufen setzt Geld voraus (Pfotentaler sind da). Vorschlag des Leads an ihn: Sprint 6 = mehr Sorten samt Schüsseln kaufen und größerer Ablage, danach Inventar. Zur Reihenfolge hat er sich noch nicht geäußert.

### E-081 · 2027-01-01 · Feedback
Nach E-080, zu Probierstand 0.5.0-probe.2.

> Sonst war alles gut! Test und Etappe abgenommen!
>
> Wäre schön mehr Tiere mit mehr Vorlieben zu haben. Aber erstmal mehr Sushis, upgrades, Inventarisierung etc. Es sollten auch zufällige Tiere kommen nicht immer gleich links und rechts

- Status: eingeplant
- Daraus wurde: B-171 bis B-177 erledigt; zufällige Tiere B-187 bis B-189 (B-068 angepasst); mehr Tiere B-194; Reihenfolge Sorten, Upgrades, Inventar als Vorschlag im Backlog (Frage 13, 14)
- Anmerkung: (1) Etappe 2 von Sprint 5 ist bis auf die Punkte aus E-077 bis E-080 abgenommen; keine höhere Teststufe. B-171 bis B-177 können auf erledigt. (2) Wunsch für später: mehr Tiere mit mehr Vorlieben. (3) Seine Reihenfolge davor: mehr Sushi-Sorten, Upgrades, Inventar. (4) Wunsch: Welches Tier auf welchem Hocker sitzt, soll zufällig sein, nicht immer Katze links und Frosch rechts (heute fest je Hocker, Design 2.7 „Welches Tier sich setzt", E-005); klein, passt in die nächste Etappe.

### E-080 · 2027-01-01 · Feedback
Nach dem Anspielen von Probierstand 0.5.0-probe.2 (ohne Teller, Gästeteller, Müll, Reis direkt).

> Also das mit dem Reis muss zurück, fand das vorher doch intuitiver. Reis von links rüber holen, weißt schon was ich meine
>
> Die dreckigen Teller müssen irgendwo hin
>
> Zum Bezahlen sollte alles klickbar sein, der Kunde und sein Teller
>
> Die sollen außerdem Feedback geben zb ein süßes Smiley emoji überm Kopf in einer Sprechblase
>
> Nimm das Feedback bitte in die nächste Etappe auf wir starten heute nichts mehr

- Status: eingeplant
- Daraus wurde: Sprint 5, Etappe 3 (B-187 bis B-193); offen nur der Ort der Teller (Frage 12)
- Anmerkung: Vier Punkte. (1) Reis beim Maki zurück wie vorher: Reis aus der Schüssel links herüberholen und ablegen, dann verstreichen; nimmt E-068 zurück (Design 2.5, Rezept `lachs-maki.json`, Regeln, Ansicht; der Verbrauch von 3 Portionen aus E-072 bleibt). (2) Benutzte Teller brauchen einen eigenen Ort statt zurück auf den sauberen Stapel; wohin, ist mit ihm zu klären (passt zum späteren Spülen, B-185, und zum Geschirr-Inventar, B-186). (3) Abkassieren: Tipp auf den Gast **und** auf seinen Teller zählt (heute zählt der Teller auf niedrigen Bildschirmen nicht sicher). (4) Gäste geben Rückmeldung, z. B. ein süßes Smiley in einer Sprechblase über dem Kopf (wann und wofür, legt der game-designer vor: etwa nach dem Essen je nach Qualität und erfüllten Wünschen). Heute wird auf seinen Wunsch nichts mehr gestartet.

### E-079 · 2027-01-01 · Antwort
Zum Vorschlag des Leads, den Probierstand heute noch mit Mülleimer zu veröffentlichen und den Umbau (Eimer weg, Wegwischen nach unten über den Rand hinaus; kräftigeres Leuchten mit Funken) als Erstes in der nächsten Sitzung zu machen.

> Wegen Test läuft schon: okay, wir nehmen es in die nächste Etappe - heute soll machen wir das nicht mehr

- Status: eingeplant
- Daraus wurde: Sprint 5, Etappe 3 (B-187 bis B-193): Müll ohne Eimer durch Wegziehen nach unten (E-077, E-078), Prachtstück kräftiger mit Funken (E-077)
- Anmerkung: Der Probierstand 0.5.0-probe.2 erscheint mit Eimer.

### E-078 · 2027-01-01 · Feedback
Direkt nach E-077, zum Mülleimer im Bild „Ohne Teller Schritt fuer Schritt".

> Und denn Mülleimer selbst dann wieder weg, den finde ich störend

- Status: eingeplant
- Daraus wurde: B-187 bis B-191, B-193 (Sprint 5, Etappe 3)
- Anmerkung: Zusammen mit E-077: kein Mülleimer im Bild, stattdessen wegwischen. Ändert E-066/E-069 in der Form (Müll ja, Eimer nein) und Design 2.7 „Der Müll", Entscheidung 0016, Modelle `muell`/`muell-offen`. Der Spieltest von Etappe 2 läuft gerade mit Eimer. Vorschlag des Leads an ihn: Probierstand heute mit Eimer (alles andere testbar), Eimer weg und Wegwischen nach unten als erster Schritt der nächsten Sitzung.

### E-077 · 2027-01-01 · Antwort
Zu zwei Geschmacksfragen des Leads aus der Ansicht von Etappe 2 (Bild „Ohne Teller Schritt fuer Schritt"): „1. Das Prachtstück leuchtet am Sushi selbst nur schwach. Soll es kräftiger leuchten? 2. Über dem Mülleimer verdeckt der Inhalt den Eimer fast ganz. Soll der Inhalt dort kleiner werden, damit man den Eimer sieht?"

> Ja darf kräftig leuchten, vllt ein kleiner Partikeleffekt dazu? Oder ist das aufwending? Du entscheidest
>
> Vielleicht machen wir es ohne Mülleimer und stattdessen kann man es kräftig zur Seite wischen? Das schmeißt es wortwörtlich weg? Oder besser nach hinten also zum Betrachter? Muss man nur bisschen drauf aufpassen, dass es nicht aus Versehen trihgert weil man was durch die Gegend zieht

- Status: eingeplant
- Daraus wurde: B-188, B-190, B-191 (Leuchten mit Funken), B-187 bis B-193 (Wegwerfen ohne Eimer); Rückfrage durch E-078, E-079 beantwortet
- Anmerkung: Leuchten: kräftiger, ja; Partikel entscheidet das Team (Lead: kleiner Funkeneffekt, als kleines Paket zu Beginn der nächsten Etappe, nicht mehr in den laufenden Spieltest). Müll: Idee, statt des Eimers wegzuwischen; gebaut und im Test ist der Eimer unten (also schon „zum Betrachter"). Vorschlag des Leads an ihn: Eimer am Probierstand ausprobieren, danach entscheiden; falls Wischen, dann nach unten aus dem Bild (einzige freie Richtung: oben Gäste, rechts Brettchen, links Schüsseln) und über „unten hinausgezogen" statt über Tempo, damit nichts versehentlich auslöst.

### E-076 · 2027-01-01 · Antwort
Zu vier Fragen des Leads: „1. Prachtstück: Was leuchtet jetzt, wo der Teller weg ist? Vorschlag: das Sushi selbst, eine Sekunde lang warm. 2. Nachkaufen: Ein Tipp aufs Preisschild im Regal kauft nach. Nori kostet 8, ein Filet 24 und 50 Reis 25 Pfotentaler. Ist ein Fach leer und das Geld zu knapp, geht eine Einheit aufs Haus. Passt das? 3. Schüssel in den Müll: Ein Zug leert die ganze Schüssel. Passt das? 4. Angefangenes Sushi: Der Designer schlägt vor, dass nur Fertiges in den Müll darf. Ich würde auch Angefangenes erlauben, weil man sonst mitten im Sushi doch wieder festhängen kann. Was möchtest du?"

> 1 ja
> 2 ja
> 3 ja
> 4. Ja das Zeug was aufm Tisch liegt nicht wegräumen zu können wäre unnatürlich

- Status: eingeplant
- Daraus wurde: B-171 bis B-177 (Etappe 2: Prachtstück leuchtet am Sushi selbst; Müll leert die ganze Schüssel; auch angefangenes Sushi darf in den Müll), B-178 bis B-184 (Etappe 3: Nachkaufen per Tipp im Regal, ohne Geld eine Einheit aufs Haus)
- Anmerkung: Damit ist die Rückfrage zu E-072 beantwortet. Offen bleibt nur, ob Gurke und Avocado in Sprint 6 wandern (Vorschlag des product-owner).

### E-075 · 2027-01-01 · Antwort
Zu seinen Zahlen fürs Inventar (E-072, E-073).

> Meine Zahlen sind alles Vorschläge, lass das gerne vom designer final entscheiden und balancen

- Status: eingeplant
- Daraus wurde: Design 2.9 (seine Zahlen alle übernommen), B-179
- Anmerkung: Startbestand, Verbrauch, Fassungsvermögen und Packungsgrößen sind Richtwerte; der game-designer legt sie fest und begründet Abweichungen.

### E-074 · 2027-01-01 · Feedback
Frage beim Ansehen des Lagers, im Zusammenhang mit dem Inventar (E-072).

> Dann sehe ich links und rechts vom Reis irgendwas im Lager, was ist das?

- Status: eingeplant
- Daraus wurde: Design 2.9; B-181, B-182 (Sprint 5, Etappe 3)
- Anmerkung: Es sind zwei Reissäcke (weiß mit roter Banderole) als Schmuck neben dem Zuber (`regal-reis`); sie sind nicht als Reis zu erkennen. Ihm so beantwortet. Vorschlag des Leads: Mit dem Inventar zeigt das Regal den echten Bestand (Filets, Nori-Packungen, Reis), und die Säcke werden klar als Reis lesbar oder entfallen.

### E-073 · 2027-01-01 · Antwort
Ergänzung zu E-072 (Inventar).

> In einer Packung nori sind ja aktuell 4 blätter

- Status: eingeplant
- Daraus wurde: Design 2.9, B-179
- Anmerkung: Eine Packung Nori bleibt bei 4 Blättern; Start mit 4 Packungen sind 16 Blätter.

### E-072 · 2027-01-01 · Wunsch
Direkt nach E-071.

> Fang außerdem an generell ein Inventarsystem mit Anzahle  zu bauen, wir starten zB mit 4 Packungen Nori, 2 filets lachs
> Reis würde ich sagen 1 Reis für nigiri, 3 Reis für maki, später 4 für California roll. Die Menge Reis die in der Schüssel sein kann ist 50 und im Lager sind anfangs 100

- Status: Rückfrage
- Daraus wurde: Design 2.9; B-178 bis B-184 (Sprint 5, Etappe 3), beginnt erst mit der Antwort zum Nachkaufen (Backlog, Frage 8)
- Anmerkung: Berührt Design 2.9 (Lager, Schüsseln, Vorräte) und den Reisverbrauch des Maki (bisher 4 Portionen je Rolle, neu 3). Der Lead hat zurückgefragt, was geschieht, wenn etwas ausgeht (Vorschlag: im Lager für Pfotentaler nachkaufen; großes Einkaufen später). Stückzahlen je Packung und je Filet balanciert der game-designer realistisch (E-050).

### E-071 · 2027-01-01 · Antwort
Zu den Vorschlägen des Leads zum Teller (E-065): Tellerstapel am oberen Rand der Arbeitsfläche; der Gast nimmt Sushi erst an, wenn sein Teller steht; nach dem Kassieren zieht man den Teller zurück auf den Stapel, erst dann kommt ein neuer Gast; das Ganze vor Gurke und Avocado. In der Liste des Leads war das Punkt 1 („Teller: Passen meine vier Vorschläge?").

> 1. Ja lass so testen

- Status: eingeplant
- Daraus wurde: Design 2.7 „Die Teller der Gäste"; B-171 bis B-177 (Sprint 5, Etappe 2, vor Gurke und Avocado)
- Anmerkung: Der Lead liest das als Zustimmung zu allen Teller-Vorschlägen zum Ausprobieren, einschließlich der Reihenfolge vor Gurke und Avocado; ihm so zurückgemeldet. Sein Urteil fällt am Probierstand.

### E-070 · 2027-01-01 · Antwort
Zur Frage des Leads zu E-066: „Weißt du noch, was vor dir und auf dem Brettchen lag, und ob noch hungrige Gäste da saßen?"

> Sackgasse: gäste waren mit bonus Sushi satt, rechts lag noch maki, vor mir war noch maki, ich musste aber nigiris machen

- Status: eingeplant
- Daraus wurde: Design 2.7 „Seine Sackgasse" (Punkt 5 gestrichen, Müll löst die Lage); B-173, B-177
- Anmerkung: Lage: vor dem Chef Maki, auf der Ablage Maki (Maki-Platz belegt), Gäste möchten Nigiri bzw. sind nach falschem Essen versorgt. Laut Design 2.7 „Falsches Essen" Punkt 5 nehmen hungrige Gäste dann weiter Falsches, je Stück mit Blockade; das fühlt sich wie Festsitzen an oder ist ein Fehler → beim Bau des Mülls (E-066, E-069) gegen diese Lage prüfen.

### E-069 · 2027-01-01 · Antwort
Zur Frage des Leads zu E-066: „Du wolltest, dass man Zutaten mit Deckel zurück ins Lager schiebt, statt sie wegzuwerfen. Soll jetzt beides gehen, Lager zum Aufheben und Müll zum Loswerden?"

> Hmmm ja sonst haben wir vorbereitete Zutaten im Lager und ganze. Wir machen keine Deckel und einlagern sondern einen Müll

- Status: eingeplant
- Daraus wurde: B-156 „Schüssel mit Deckel zurück ins Lager" entfällt; Müll in B-171 bis B-175 und B-177
- Anmerkung: Ändert E-059. Noch offen beim Stakeholder: die vier Vorschläge zum Teller (E-065) und die Lage bei der Sackgasse (E-066).

### E-068 · 2027-01-01 · Feedback
Der in E-067 angekündigte weitere Punkt zu Probierstand 0.5.0-probe.1.

> Wenn nori blatt liegt, dann kann man Reis aus der Schale picken und ihn direkt ausbreiten, man muss ihn nicht ernst in die Mitte legen

- Status: eingeplant
- Daraus wurde: Design 2.5 M2; B-171 bis B-174, B-177 (Sprint 5, Etappe 2)
- Anmerkung: Betrifft das Maki, Handgriffe „Reis aufs Blatt legen" und „Reis ausstreichen" (Design 2.x, Rezept `lachs-maki.json`): zu einem Zug zusammenlegen. Verständnis des Leads, ihm so gesagt: Reis in der Schüssel greifen, aufs Blatt ziehen, und wo der Finger entlangfährt, liegt Reis; wer absetzt, greift neu und macht weiter.

### E-067 · 2027-01-01 · Feedback
Zu Probierstand 0.5.0-probe.1 (Bedienen), nach E-065 und E-066.

> Sonst alles toll, sehr cozy, so machen wir weiter!

> Ach noch was

- Status: erledigt
- Daraus wurde: Etappe 1 von Sprint 5 bis auf E-065 und E-066 abgenommen; keine höhere Teststufe
- Anmerkung: „Ach noch was" kündigt einen weiteren Punkt an (folgt als eigener Eintrag).

### E-066 · 2027-01-01 · Fehler
Nach dem Anspielen von Probierstand 0.5.0-probe.1 (Bedienen), direkt nach E-065.

> Außerdem kann man ein deadlockn generieren, weil man fertiges Sushi vor sich nicht löschen kann, man müsste eine Möglichkeit haben auch Sachen vom Tisch in den Müll zu werfen. Auch um die Schalen links zu leeren

- Status: eingeplant
- Daraus wurde: Rückfragen beantwortet (E-069, E-070); Müll in B-171 bis B-175 und B-177
- Anmerkung: Laut Design 2.7 soll man nie festsitzen (der Gast nimmt auch Falsches); er hat trotzdem eine Sackgasse erlebt → Lage erfragt, um den Fehler zu finden. Müll für Schalen berührt E-059 (nicht wegwerfen, Deckel drauf und ins Lager, B-156) → gefragt, ob beides gelten soll.

### E-065 · 2027-01-01 · Richtungsänderung
Nach dem Anspielen von Probierstand 0.5.0-probe.1 (Bedienen).

> Also das sushi auf'n Teller packen und von da zum gast oder ins lager fühlt sich nervig an, weil man immer auf die Animationen warten muss. Vllt streichen wir das. Das sushi is fertig und wird bewertet, wenn es komplett ist. Den Teller part sparen wir uns. Stattdessen kann man den Gästen jeweils einen frischen Teller hinstellen wenn sie kommen, so einen Keramikteller quadratisch. Aktuell erscheint ein Brett von alleine. Der Teller dem man den Gast gibt ersetzt das Tablett.
>
> Wenn der Gast fertig gewesen hat, räumt man den Teller ab. Später könnte es ein spül Mini Game in der Küche geben. Und ein Inventar des Restaurants mit einer gewissen Anzahl Teller (und gläser etc).. Mam startet mit wenigen, zB 4 und kann sich mehr kaufen oder muss eben hin und wieder spülen.

- Status: eingeplant
- Daraus wurde: Rückfrage beantwortet (E-071); B-171 bis B-177 (Sprint 5, Etappe 2); später B-185 (Spülen), B-186 (Geschirr-Inventar)
- Anmerkung: Widerspricht dem Design (letzter Handgriff „auf den Teller setzen" beim Nigiri und „anrichten" beim Maki, Teller in der Mitte, leuchtender Teller beim Prachtstück; Servierbrett erscheint von selbst, Design 2.7) und berührt Entscheidung 0012 bis 0015. Der Lead hat zurückgefragt: Woher kommen die frischen Teller, Reihenfolge Teller und Bestellung, Abräumen, Reihenfolge im Sprint. Spülen, Inventar mit Tellern und Gläsern: für später.

### E-064 · 2027-01-01 · Antwort
Zur Frage des Leads, welche Fassung des Pfotentaler-Zeichens es sein soll (Bild „Pfotentaler Zeichen A und B": A Strich durch den Bogen, B Strich durch den Stamm).

> A bitte

- Status: erledigt
- Daraus wurde: Fassung A ist eingebaut (Nachtrag zu B-140, Sammelzweig `s5`, `1a43240`)
- Anmerkung: keine

### E-063 · 2027-01-01 · Antwort
Zu zwei Fragen des Leads aus der Ansicht fürs Bedienen: „1. Soll das Sushi beim Essen Bissen für Bissen kleiner werden? Im Moment verschwindet ein Stück nach 3 Sekunden ganz. 2. Dürfen die Stücke auf dem Brett das Halstuch der Katze leicht verdecken?"

> Ja Sushi wird bissen für bissen kleiner.
> 2 ja

- Status: eingeplant
- Daraus wurde: Nachtrag zu B-018 (Ansicht: Stück wird beim Essen in Bissen kleiner), Sprint 5 Etappe 1; Frage 2 erledigt (Stücke dürfen das Halstuch leicht verdecken)
- Anmerkung: keine

### E-062 · 2027-01-01 · Antwort
Zur Frage des Leads „Passt das Pfötchen-Zeichen so, ein P mit doppeltem Strich?" (Bild „Pfoetchen Zeichen") und zur Übersicht von Sprint 5.

> Nee lass Pfotentaler machen und Pfötchen sollte ein normales P sein und ein Strich von oben nach unten wie beim dollar Zeichen. Kannst Sprint 5 Etappe 1 starten

- Status: eingeplant
- Daraus wurde: Nachtrag zu B-140 (Zeichen neu: normales P mit einem senkrechten Strich von oben nach unten) und zu B-104 (Währung heißt „Pfotentaler"), beides in Sprint 5 Etappe 1
- Anmerkung: Ändert E-060 („Pfötchen", „P mit doppeltem Strich"). Interne Namen wie `bild-pfoetchen` bleiben. Etappe 1 läuft bereits; er sieht das neue Zeichen als Bild und am Probierstand.

### E-061 · 2027-01-01 · Antwort
Zu Version 0.4.0 (Lachsstreifen fürs Maki) und den drei Fragen des Leads (Scheibe dicht an der Matte; Streifen landen neben dem Ziel, wenn man sie am Ende greift; drei neue Schritte).

> Ist alles super, wir können den Sprint schließen

- Status: erledigt
- Daraus wurde: B-162 abgenommen, Sprint 4 geschlossen (v0.4.0)
- Anmerkung: Die beiden kleinen Befunde aus dem Spieltest (Scheibe dicht an der Matte, Streifen am Ende greifen) stören ihn nicht; sie bleiben als Notiz im Sprintbericht, kein eigener Eintrag.

### E-060 · 2027-01-01 · Antwort
Zum Entwurf fürs Bedienen (Sprint 5), in mehreren Nachrichten; dazwischen Vorschläge des Leads (Probierhappen: halber Preis, keine Wartezeit, höchstens zwei je Gast; Währung „Pfötchen"; Avatar mit Level erst, wenn es Erfahrung gibt).

> Der Gast darf auch essen nehmen was er nicht wollte. Also falls wir ihm was falsches geben. Was wäre dann eine gute Mechanik? Wir wollten ja keine Strafen. Vielleicht zahlt er ein ganz bisschen was, d.h. es bringt was, aber dafür ist er 20s blockiert und isst so lange nichts?

> Lass ne Währung erfinden, ne süße dollar ähnliche Währung die Tiere verwenden würden

> Oben rechts Geld, oben links level bzw. Der avatar - also der sushi chef, man selbst?

> Finde Mischung aus deinem und meinem Vorschlag gut bei falschem essen: er zahlt etwas zwischen 10 und 30% und ist blockiert

> Und ja, er winkt dann irgendwann ab.
> Pfötchen klingt gut, symbol P mit doppeltem strich wie bei $ durch das P

> Sushi chef können wir wählen aus verschiedenen vorgefertigten tier avatar n. Aber das ist für später

- Status: eingeplant
- Daraus wurde: Sprint 5, Etappe 1: B-103, B-104, B-015, B-018, B-140, B-016, B-019; später Avatar mit Level und Chef-Wahl: B-163
- Anmerkung: Entschieden: (1) Falsches Essen nimmt der Gast an, zahlt dafür 10 bis 30 % und ist danach eine Weile blockiert (isst nichts); Dauer noch offen (seine erste Zahl: 20 s; Vorschlag des Leads: mit 10 s beginnen, als Zahl in den Daten, Urteil am Probierstand); die Bestellung bleibt offen. Nach einigen falschen Stücken winkt der Gast ab, und das Stück gleitet zurück (Vorschlag des Leads: nach zwei). (2) Die Währung heißt **Pfötchen**; Zeichen: ein P mit doppeltem senkrechtem Strich, wie beim Dollarzeichen. (3) Geld oben rechts (bestätigt); oben links der Avatar (der Sushi-Chef, man selbst) mit Level: kommt, sobald es Erfahrung gibt; Aussehen des Chefs: Der Spieler wählt später aus mehreren vorgefertigten Tier-Avataren. Gilt für den Entwurf von Sprint 5 (game-designer zieht vor der Planung nach).

### E-059 · 2027-01-01 · Wunsch
> Man sollte nicht mehr benötigte Zutaten ins Lager räumen können. Also die wirft man nicht weg, Deckel auf die schüssel und dann ab ins Lager schieben

- Status: eingeplant
- Daraus wurde: B-156 (Sprint 5, Etappe 2)
- Anmerkung: Löst die offene Frage, wie Schüsseln frei werden, sobald es mehr Zutaten als Schüsseln gibt (B-156): Deckel auf die Schüssel, ins Lager schieben, nichts geht verloren. Vorschlag des Leads: zusammen mit den weiteren Zutaten (Sprint 5, Etappe 2). An den game-designer weitergegeben.

### E-058 · 2027-01-01 · Wunsch
Auf den Vorschlag des Leads für Sprint 5 (Bedienen: Gäste bestellen, Stücke rüberschieben, essen, hinaushoppeln). Davor: „Für mich sieht alles gut auf. Was kommt im nächsten Sprint?"

> Satte Gäste verlassen das Lokal. Nach einer Weile kommen zufällig neue Gäste wenn Plätze leer sind.
>
> Gäste bezahlen am Ende, man muss sie abkassieren. Wir machen später auch dafür ein cozy mini Spiel. Erst wenn sie abkassiert wurden (Trinkgeld abhängig von Wartezeit und Qualität und erfüllten wünschen und Kreativität) gehen sie raus und das Geld wird gutgeschrieben.

Nachtrag, auf die Rückfrage des Leads (Wartezeit nur als kleiner Bonus, nie als Abzug? Oder soll langes Warten das Trinkgeld spürbar senken?):

> Dann kein Stress, Trinkgeld ist einfach bisschen zufällig

- Status: eingeplant
- Daraus wurde: Sprint 5, Etappe 1: B-103, B-104, B-015, B-018, B-140, B-016, B-019; später Abkassieren als Minispiel: B-164
- Anmerkung: Vorgaben fürs Bedienen (Sprint 5): satte Gäste gehen; neue kommen nach einer Weile zufällig auf freie Plätze; Gäste zahlen am Ende und müssen abkassiert werden (später als eigenes gemütliches Minispiel), erst danach gehen sie, und das Geld wird gutgeschrieben; Trinkgeld hängt ab von Wartezeit, Qualität, erfüllten Wünschen und Kreativität. Entschieden (Nachtrag): Die Wartezeit wirkt nicht aufs Trinkgeld; es hängt an Qualität, erfüllten Wünschen und Kreativität, mit einem kleinen zufälligen Anteil; kein Druck. Zu E-057 (Lachsstreifen) und zur Frage „Sprint 5 = Bedienen" kam keine ausdrückliche Antwort; der Lead wertet die Einzelheiten zum Bedienen als Ja zu Sprint 5 und baut die Lachsstreifen wie empfohlen noch in Sprint 4 (er hatte sie selbst vorgeschlagen), Urteil am Probierstand.

### E-057 · 2027-01-01 · Wunsch
Nach dem Anspielen des Probierstands 0.4.0-probe.2 (erstes Maki):

> Okay ist Klasse! Für maki schneidet man den Lachs ja nochmal in Streifen. Wollen wir das umsetzen? Oder ist das doof? Würde dann 1 Lachs was sonst aufs nigiri gehen würde davor legen, schneiden dann auf den Reis schieben

- Status: eingeplant
- Daraus wurde: Etappe 2 (B-082, B-151 bis B-154) erledigt mit v0.4.0; Lachsstreifen: B-162 (noch in Sprint 4)
- Anmerkung: Etappe 2 abgenommen („ist Klasse"). Neuer Wunsch als Frage: Fürs Maki eine Lachsscheibe (wie fürs Nigiri) vor die Matte legen, in Streifen schneiden, auf den Reis schieben. Empfehlung des Leads: ja, passt zum ruhigen, genauen Sushi-Machen und braucht nur Vorhandenes (Ablegen, Linie); Vorschlag: 1 Scheibe, 1 Längsschnitt, beide Streifen in einem Zug auf den Reis, Verbrauch 1 statt 2 Scheiben je Rolle. Wartet auf sein Wort.

### E-056 · 2027-01-01 · Antwort
Auf zwei Geschmacksfragen zum Maki (1: Sollen die Teile nach jedem Schnitt ein Stück auseinanderrücken? 2: Ist die stufige Reiskante beim Ausstreichen in Ordnung, oder soll sie weicher werden?):

> Ja nach dem Schnitt immer leicht auseinanderrücken
>
> Reiskante muss ich mir einmal ansehen was du meinst

Nachtrag, nachdem der Lead erklärt hatte, was gemeint ist (der Reis wächst beim Verteilen in Kästchen, mit treppenartiger Kante):

> Achso das mit Treppenkante beim Reis ist okay. 😊

- Status: erledigt
- Daraus wurde: B-153 (Ansicht): Teile rücken nach jedem Schnitt leicht auseinander, noch in Etappe 2. Reiskante: bleibt stufig (Nachtrag).
- Anmerkung:

### E-055 · 2027-01-01 · Antwort
Auf die Geschmacksfrage zum Maki („Solange die Rolle liegt, sieht man die Füllung kaum. … Reicht das, oder sollen sich die Teile nach jedem Schnitt leicht schräg drehen, damit man hineinschaut?"):

> Nee das ist schon okay, man füllt die Rolle ja: nori blatt hinlegen, Reis drauf, 1  Lachs in 2 Streifen schneiden dann die zwei streifen  reinlegen, dann rollen, dann schneiden. Dann weiß man ja was man da in der Hand hatte

Nachtrag, zur Frage nach der Bambusmatte (so hell oder ruhiger und dunkler):

> Bambusmatte ist toll so

- Status: erledigt
- Daraus wurde: Teile bleiben ungedreht, Bambusmatte bleibt; der Ablauf mit den Lachsstreifen ist mit E-057 zu B-162 geworden
- Anmerkung: Kein Schrägdrehen der Teile nötig. Er beschreibt den Ablauf mit „1 Lachs in 2 Streifen schneiden, dann die zwei Streifen reinlegen". Gebaut ist (Etappe 2): Die Rolle nimmt 2 der geschnittenen Scheiben aus der Lachsschüssel, in einem Zug als ein langer Streifen eingelegt. Ob er zwei einzelne Züge oder ein eigenes Streifenschneiden will, klärt sich am Probierstand (ihm so gesagt).

### E-054 · 2027-01-01 · Feedback
Nach dem Anspielen des Probierstands 0.4.0-probe.1 (Etappe 1: Zutaten):

> Alles supi fürs erste! Keine crashes alles top, weiter mit Etappe 2

- Status: erledigt
- Daraus wurde: Etappe 1 (B-144 bis B-150) abgenommen, keine höhere Teststufe nötig. Startfreigabe für Etappe 2 (erstes Maki mit Lachs: B-082, B-151 bis B-154).
- Anmerkung: Die Einzelfragen (sieben Striche, Zurück-Geste am linken Rand, Fächer, Tür) hat er nicht einzeln beantwortet; „alles top" gilt, die Vorschläge bleiben.

### E-053 · 2027-01-01 · Antwort
Auf die drei Geschmacksfragen zu Etappe 1 (1: Soll schön geschnittener Lachs das Sushi besser machen? Vorschlag: nein, der Schnitt glänzt nur und wird nicht bewertet. 2: Lager als hereingleitendes Regal oder eigener Raum? Vorschlag: Regal. 3: Sieben Striche je Lachs? Vorschlag: im Probierstand ausprobieren, sonst fünf Striche für 6 Scheiben.)

> Deine Vorschläge passen

- Status: erledigt
- Daraus wurde: gilt für B-145 bis B-147 (Schnitt ohne Note, Lager als Regal, sieben Striche bis zum Urteil am Probierstand).
- Anmerkung:

### E-052 · 2027-01-01 · Feedback
> Prima! Sprint 3 war total erfolgreich! Das Ergebnis ist toll, hat aber lange gedauert. Jetzt Etappe 1 Sprint 4!

- Status: eingeplant
- Daraus wurde: Sprint 3 im Backlog abgeschlossen; Sprint 4, Etappe 1: B-144 bis B-150
- Anmerkung: Sprint 3 abgenommen. Startfreigabe für Sprint 4, Etappe 1 (Zutaten: Lager, Lachs schneiden, drei Schüsseln, Reis fertig aus dem Lager, Start des Nigiri über den Reis statt über den Knopf), Testplan Stufe 1 mit Probierstand. Damit ist auch Punkt 3 der Rückfrage zu E-050 beantwortet (Zuschnitt in zwei Etappen).

### E-051 · 2027-01-01 · Antwort
Auf die Rückfragen zu E-050 (1: Maki startet mit Lachs, Gurke später als weitere Zutat; 2: Reis kommt in Sprint 4 fertig aus dem Lager; 3: Umfang von Sprint 4). Dazwischen seine Bitte: „Schneiden mal sprint 4 sinnvoll, einfach nur Zutaten dazu oder Zutaten und 1 Maki?" und sein Hinweis: „Maki muss man dann noch schneiden, also 3x halbieren".

> 1. Genau und weitere: Gurke, avocado, paprika und was uns noch einfällt
> Gäste können sich auch unspezifisch maki wünschen und geben bonus wenn man dann verschiedene Sorten rüber reicht (bonus wegen Abwechslung oder für kreativität)

Nachtrag, kurz danach:

> Viele Gäste wünschen aber einen bestimmte sorte

Zweiter Nachtrag:

> 2. Reiszubereitung folgt später. Noch für später: Ingwer und wasabi und Sojasauce rüber reichen

- Status: eingeplant
- Daraus wurde: Lachs zum Start und Reis aus dem Lager: B-144 bis B-154; später: B-155 bis B-159 (dazu B-156, Schüsseln frei machen, vom Team), Reiszubereitung B-136
- Anmerkung: Punkt 1 bestätigt (Lachs-Maki zum Start; weitere Zutaten später: Gurke, Avocado, Paprika und mehr). Neuer Wunsch fürs Bedienen: Gäste wünschen sich auch unbestimmt „Maki" und geben einen Bonus für Abwechslung. Punkt 2 im zweiten Nachtrag bestätigt (Reis kommt in Sprint 4 fertig aus dem Lager, Reiszubereitung später); für später: Ingwer, Wasabi und Sojasauce rüberreichen. Zu 3 keine ausdrückliche Antwort; der Lead hat Sprint 4 auf seine Bitte so geschnitten und ihm vorgelegt: Etappe 1 Zutaten (Lager, Lachs schneiden, drei Schüsseln, Reis fertig aus dem Lager, Start des Nigiri über den Reis statt über den Knopf), Probierstand; Etappe 2 das erste Maki mit Lachs (Nori-Platz, Reis verteilen, einlegen, rollen, dreimal halbieren), Probierstand; Testplan Stufe 1. Start von Sprint 4 erst auf sein Wort.

### E-050 · 2027-01-01 · Richtungsänderung
Nach dem Anspielen des Probierstands 0.3.0-probe.1:

> Hey ist super so! Ich würde nachher nicht sagen nigiri machen per knopf, sondern man fängt einfach an:
> Nori blatt ablegen -> maki
> Dann Reis drauf etc.
>
> Wenn man Reis zuerst auswählt, macht man damit dann ein nigiri.
>
> Zuerst holt man aus dem Lager eine Zutat, dann schneidet man sie klein und packt sie links in (anfangs) 3 Schüsseln (weil wir brauchen aktuell nori, Reis, Lachs für maki und Reis und Lachs für nigiri). Anfangs haben wir diese 3 Zutaten. Aus denen macht man die sushis. Zutaten reichen für eine Weile, nicht nur für ein Sushi. Also Lachs oder Gurke schneiden gibt Inhalt in die Schale für ne sinnvolle Anzahl die du bitte sinnvoll balancet - gerne realistisch. Nori Blättern brauchen keine Schale wo ich dran denke, die holt man ohne schneiden einfach aus dem Lager und legt sie links auf einen Slot ab (ein quadratischer Platz halt, keine schüssel). Bei den anderen Zutaten kann man wählen in welche Schüssel sie gehen.

Nachtrag, kurz danach:

> Und die Art des sushis die man macht folgt aus den Zutaten die man nimmt. Nori blatt hinlegen -> maki machen
> Reis zuerst nehmen -> nigiris formen

- Status: eingeplant
- Daraus wurde: Etappe 1: B-144 bis B-150; Etappe 2: B-082, B-151 bis B-154
- Anmerkung: Lob für den Probierstand („super so"). Richtungsänderung: Der Knopf „Nigiri machen" (B-120, gebaut) entfällt später; die erste Zutat bestimmt das Sushi (Nori zuerst: Maki; Reis zuerst: Nigiri). Neu: Lager, Zutat holen, schneiden, links in anfangs 3 Schüsseln, Nori auf einem quadratischen Platz ohne Schüssel; Zutaten reichen für mehrere Sushi, Mengen realistisch (game-designer). Rückfragen des Leads an den Stakeholder: (1) Maki mit Lachs statt Gurke zum Start oder Gurke als weitere Zutat; (2) Reis in Sprint 4 einfach aus dem Lager in die Schüssel oder schon mit Waschen, Kochen, Würzen, Abkühlen; (3) ob Sprint 4 nur Lager, Schneiden, Schüsseln und den Start mit der ersten Zutat fürs Nigiri bringt und das Maki (Rollen, Schneiden) danach folgt.

### E-049 · 2027-01-01 · Richtungsänderung
Auf die Frage des Leads, ob Sprint 4 neben dem Bedienen zwei weitere Nigiri-Sorten bringen soll, und die Rückfrage zur Reihenfolge (Bedienen zuerst, Zutaten zuerst oder beides):

> Würde eher sagen wir führen Zutaten zubereiten ein und mehr Zutaten. Daraus folgen ja mehr Sorten.

> Zutaten zubereiten für die vorhandenen sushis. Danach erweitern wir dann beides.

- Status: eingeplant
- Daraus wurde: Sprint 4: B-144 bis B-154; weitere Zutaten B-155; Reiszubereitung B-136 (nach E-051 später)
- Anmerkung: So liest es der Lead und hat es dem Stakeholder so gesagt: Sprint 4 bringt das Zubereiten der Zutaten für das Vorhandene (Lachs in Scheiben schneiden, Reis vorbereiten: waschen, kochen, würzen, abkühlen); danach mehr Zutaten und mehr Sorten; das Bedienen rückt hinter Sprint 4. Hinweis an ihn: Ohne Bedienen bleibt nach zwei Nigiri Schluss; stört ihn das, kommt das Bedienen in kleiner Form mit. Ändert die Reihenfolge aus E-042 (dort: Bedienen, dann Maki, dann Zutaten vorbereiten).

### E-048 · 2027-01-01 · Wunsch
Zum Ablauf (Testen), in mehreren Nachrichten:

> Wir sollten beim testen selektiver sein. Nur wo Änderungen auch sinnvoll Seiteneffekte haben können testen wir. Das look & feel schaust du dir beim entwickeln des jeweiligen Features an, nicht jeweils das komplette Spiel im Ablauf bitte. Das können wir dediziert sonst mal in einem expliziten review Schritt machen. Focus sollte sein: neue Features effizient implementieren. Die sollen sauber kommen und spaß machen. Für größere Analysen im Look kannst du auch mich fragen

> Ich würde sagen, wir legen je Sprint den Testplan fest. Manchmal habe ich Zeit zu warten oder bei den Features die kommen macht es Sinn. Gerade will ich aber lieber Funktionalität dazu bewogen

> Lass uns mal die tests nach Aufwand sortieren. Du gibst mir erstmal eine Testversion mit den billigen basic tests. Ich feedbacke Qualität. Damit entscheiden wir, ob wir weitere Tests fahren womit du dann nachbesserst oder ob das Ergebnis bereits passt

- Status: erledigt
- Daraus wurde: FA-008 (Teststufen nach Aufwand, Testplan je Sprint, Probierstand), siehe `docs/factory-aenderungen.md` und `docs/team/arbeitsregeln.md`.
- Anmerkung: Kein Backlog-Eintrag, betrifft den Ablauf.

### E-047 · 2027-01-01 · Wunsch
> Wir kriegen relativ wenig Features jeweils umgesetzt - die Qualität stimmte aber bisher, das muss man definitiv sagen. Woran hängt das so lange? Testen wir zu ausgiebig? Machen wir es genau richtig? Ich würde gerne die Anzahl an features hochfahren. Oder kriegen wir später zB weitere nigiris und so dann sehr schnell gemacht, ein neues Feature wie Sushi rollen dauert aber einmalig zu Beginn?

Nachtrag, wenige Minuten später:

> Vielleicht musst du mich zum Testen mehr einbinden und regelmäßiger testfähige Versionen deployen? Ich sehe dich screenshots machen, testest du auf der Basis?

- Status: erledigt
- Daraus wurde: FA-007 (schlankerer Ablauf), FA-008 (Probierstände, Testplan je Sprint)
- Anmerkung: Antwort des Leads (Sprint 3, vor dem Abschluss): Bisher war fast alles einmalige Grundlage. Im Spielcode kommt der Lachs nicht vor; die Regeln kennen drei Fingerbewegungen (Kreisen, Ablegen, Tippen), das Rezept ist eine Datendatei. Eine weitere Nigiri-Sorte braucht nach Bauart nur Rezeptdaten, ein Modell für den Belag, das fertige Stück und einen Text; noch nicht entworfen ist, wie der Spieler die Sorte wählt. Maki braucht einmalig drei neue Fingerbewegungen (Ausstreichen, Linie für Gurke legen und Schneiden, Rollen); zwei seiner sechs Schritte gehen mit dem Vorhandenen. Der Ablauf war zu schwer und ist seit FA-007 schlanker (auf Probe). Vorschläge an den Stakeholder, noch nicht bestätigt: in Sprint 4 neben dem Bedienen zwei weitere Nigiri-Sorten samt Sortenwahl als Probe aufs Exempel; neue Mechaniken zuerst roh spielbar, Feinschliff danach. Zum Nachtrag: Getestet wird mit automatischen Tests der Regeln, mit Tests in einem echten Chrome, die Berührungen nachstellen und das gebaute Spiel durchspielen, und mit Bildern fürs Aussehen; nicht prüfbar ist das Handy des Stakeholders (Gefühl unter dem Finger, Tempo, Android-Gesten, Spaß). Vorschlag, noch nicht bestätigt: Probierstände mitten im Sprint unter derselben Adresse, sobald etwas spielbar und automatisch grün ist, mit zwei, drei gezielten Fragen; der erste gleich nach dem Review von Sprint 3, der Gesamttest läuft dann parallel zum Anspielen.

### E-046 · 2027-01-01 · Antwort
Auf Frage 2 der Rückfrage zu E-044 („In Sprint 3 bestellt noch niemand. Nach zwei Nigiri wäre dann Schluss … Mein Vorschlag für diese eine Version: Ein Tipp aufs Brettchen räumt es leer, damit du weiter üben kannst. … Ist das in Ordnung?"). Der Lead hatte danach angekündigt, der game-designer lege dafür eine Übergangsregel fest.

> 2. Nein wenn alles voll ist, kann man nichts weiter machen. Du brauchst keine Funktionalität bauen, die wir dann rückbauen müssen. Bald kommt ja das Sushi an den Gast rausgeben. Wenn's Brett voll ist, ist's voll 😊

- Status: eingeplant
- Daraus wurde: Kein Leeren, weder vorübergehend noch dauerhaft: B-118, B-120, B-009, B-138 (mit E-044). Grundsatz „nichts bauen, was später zurückgebaut werden muss": Roadmap „Regeln" und Backlog. Noch zu lösen vor dem Maki, über die Gäste statt durch Leeren: B-143
- Anmerkung: So liest es der Lead:
  1. **Keine Übergangsregel.** Sind die Ablage und der Platz vor dem Sushi-Chef belegt, lässt sich nichts Neues machen, bis ein Gast etwas abnimmt. Ein Leeren per Tipp wird nicht gebaut.
  2. **Folge für Sprint 3,** von ihm bewusst hingenommen: Ohne Gäste kann er zwei Nigiri machen (eines auf der Ablage, eines vor sich), dann ist Schluss. Weiter geht es erst nach dem Neuöffnen, weil noch nichts gespeichert wird, oder mit der nächsten Version, in der Gäste abnehmen.
  3. **Grundsatz für das Team:** nichts bauen, was später zurückgebaut werden muss. Der Auftrag an den game-designer ist entsprechend berichtigt.
  4. Ein Startwort für Sprint 3 enthält die Nachricht nicht.

### E-045 · 2027-01-01 · Antwort
Auf die Rückfrage des Leads zu E-044, Frage 1: „Meint ‚Platz für 1 Maki' eine ganze Rolle, also 8 Stücke, oder ein einzelnes Stück?"

> 1 Platz für maki = die 8 maki Stücke, man kann nur fertige also geschnittene maki dort lagern

- Status: eingeplant
- Daraus wurde: Maki-Platz für die 8 Stücke, nur geschnittene: B-114, B-115, B-121 (Sprint 3, Platz schon zu sehen), B-020, B-022, B-141 (mit dem Maki)
- Anmerkung: So liest es der Lead:
  1. **Ein Maki-Platz fasst die 8 Stücke einer Rolle.** Die Ablage hat am Anfang also Platz für 1 Nigiri und für die 8 Stücke einer geschnittenen Rolle.
  2. **Auf die Ablage kommt nur fertiges Maki,** also geschnittenes. Eine ungeschnittene Rolle lässt sich dort nicht lagern.
  3. **Nicht beantwortet** ist Frage 2 aus derselben Rückfrage: ob in Sprint 3, solange noch kein Gast etwas abnimmt, ein Tipp die Ablage leeren darf. Der Lead fragt nicht ein drittes Mal, sondern lässt den game-designer eine Übergangsregel als Vorschlag (V) festlegen; der Stakeholder sieht sie im Probierstand und kann widersprechen. **Überholt durch E-046:** Er hat die Übergangsregel abgelehnt, es wird keine gebaut.
  4. Seine Lesart von E-044 (Punkte 1 bis 4 der Rückfrage) hat er nicht beanstandet; der Lead wertet E-044 damit als bestätigt. Ein Startwort für Sprint 3 gibt es weiter nicht.

### E-044 · 2027-01-01 · Richtungsänderung
Antwort auf den vorgestellten Zuschnitt (Sprint 3 mit einem Brett für sechs Nigiri) und die zwei Fragen des Leads (volles Brett per Tipp leeren; Startbildschirm oder Browser). Wortlaut unverändert.

> Ich spiele über das app Symbol.
> Wir brauchen eine kleine Ablage für das gemachte Sushi rechts, zB ein Brettchen, ja. Ich würde sagen das kann man später upgraden, am Anfang ist Platz für 1 Maki und 1 nigiri. Der Platz vorm sushi chef darf aber auch belegt sein. So lange da etwas liegt, kann man halt nichts neues herstellen

Nachtrag kurz darauf, als eigene Nachricht:

> Also man macht das Sushi, legt es nach rechts auf die Ablage (Brett) oder lässt es vor sich liegen und verteilt es von da.

Zweiter Nachtrag, wieder als eigene Nachricht:

> Man kann es auch nach rechts zur Ablage packen und das nächste Sushi herstellen wenn man es nicht direkt an den Gast geben möchte

- Status: eingeplant
- Daraus wurde: Nach der Rückfrage (E-045, E-046) eingeplant, Sprint 3 gestartet. (1) App-Symbol: B-075 eilt nicht mehr. (2) Kleine Ablage rechts und belegter Platz vor dem Chef, Sprint 3: B-114, B-115, B-116, B-118 bis B-121, B-009; im Design mit B-134. (3) Verteilen von beiden Orten, Sprint 4: B-138, B-139, B-103, B-027. (4) Aufwerten, später: B-142. Noch nicht gebaut
- Anmerkung: Widerspricht dem Design 2.7 (Platz für 6 Nigiri und 16 Maki als Startwert nach E-037, Bretter links, das fertige Stück gleitet von selbst in den Vorrat) und dem eben vorgestellten Zuschnitt (Brett mit sechs Plätzen in Sprint 3). Gebaut ist davon noch nichts. Sprint 3 ist weiter **nicht gestartet**. So liest es der Lead:
  1. **Er spielt über das App-Symbol,** nicht im Browser. Die Korrektur fürs kurze Browser-Format (B-075) eilt damit nicht.
  2. **Kleine Ablage rechts,** zum Beispiel ein Brettchen, für fertiges Sushi. Am Anfang ist dort Platz für 1 Maki und 1 Nigiri; später lässt sich das aufwerten. Das ersetzt die Startwerte 6 und 16.
  3. **Auch der Platz vor dem Sushi-Chef darf belegt sein.** Solange dort etwas liegt, kann nichts Neues hergestellt werden.
  4. **Ablauf:** Sushi machen; es selbst nach rechts auf die Ablage legen oder vor sich liegen lassen; von beiden Orten aus an die Gäste verteilen. Wer das fertige Stück nicht gleich einem Gast geben will, packt es auf die Ablage und kann das nächste herstellen (zweiter Nachtrag).
  5. **Nicht klar, deshalb zurückgefragt:** (a) Ob „1 Maki" eine ganze Rolle (8 Stücke) oder ein einzelnes Stück meint. (b) Sein „ja" liest der Lead als Ja zum Brettchen, nicht als Antwort auf die Frage, ob ein volles Brett per Tipp geleert werden darf. Mit der kleinen Ablage geht in Sprint 3 nach zwei Nigiri nichts mehr (eines auf der Ablage, eines vor dem Chef), solange noch kein Gast etwas abnimmt.
  6. **Für später, nicht hineinlesen:** Wie das Aufwerten der Ablage zu E-039 passt (im ersten Restaurant nur dritter Hocker und Deko), hat er nicht gesagt.

### E-043 · 2027-01-01 · Antwort
Auf die Rückfrage des Leads zu E-042. Der Lead hatte seine Lesart in fünf Punkten genannt (1. Nigiri zuerst, ohne Schneiden: die Lachsscheibe liegt fertig bereit, Reis formen, Lachs auflegen, andrücken, anrichten; 2. gleich danach bedienen: die Gäste bestellen, die Stücke werden über die Theke geschoben; 3. dann Maki mit Rollen und Schneiden, dort wird zum ersten Mal mit dem Finger geschnitten; 4. später Zutaten vorbereiten, dorthin wandert das Lachsschneiden und gehört dann nicht mehr zu jedem Nigiri; 5. später Reis zubereiten: waschen, im Reiskocher kochen, würzen, abkühlen lassen) und gefragt: „Passt das so, vor allem Punkt 4?"

> Jau

- Status: eingeplant
- Daraus wurde: Bestätigung von E-042, dort die Einträge. Neuer Zuschnitt für Sprint 3 und 4 im Backlog unter „Als Nächstes", Roadmap „Reihenfolge der Inhalte"; Lachsschneiden als Vorbereitung: B-137, B-076; Reiszubereitung: B-136
- Anmerkung: Damit ist die Richtungsänderung aus E-042 in der Lesart des Leads bestätigt, auch Punkt 4. Sprint 3 bleibt ungestartet, bis er den neuen Zuschnitt gesehen und „passt" gesagt hat.

### E-042 · 2027-01-01 · Richtungsänderung
Antwort auf die Frage des Leads, ob Sprint 3 (Lachs schneiden mit dem Finger) starten soll. Wortlaut unverändert.

> Wir sollten mit nigiri anfangen. Weil das nur ne Reiskugel und der geschnittene Lachs ist. Lass uns aber umdrehen: lieber erstmal Sushi machen und Bestellungen bedienen. Nigiris muss man auch nicht schneiden. Die Zutaten sind für die Version einfach schon da.
> Dann Makis machen (das ist komplexer und mit schneiden).
> Und später kommt erst Zutatenvorbereitung. Sushi machen ist doch der wichtigste und spaßigere geil
>
> Später machen wir auch Reiszubereitung : waschen, im Reiskocher kochen, würzen, abkühlen lassen.

- Status: eingeplant
- Daraus wurde: Bestätigt mit E-043. (1) Nigiri ohne Schneiden, Sprint 3: B-134, B-114, B-115, B-116, B-006, B-008 bis B-014, B-024, B-118 bis B-121, B-135. (2) Bedienen, Sprint 4: B-103, B-104, B-117, B-015, B-138 bis B-140, B-106, B-018, B-019. (3) Maki mit Rollen und Schneiden: B-007, B-020 bis B-022, B-082, B-083, B-141. (4) Zutaten vorbereiten: B-037, B-137, B-076. (5) Reis zubereiten: B-136. Roadmap: Reihenfolge der Inhalte, M1, M1b. Noch nicht gebaut
- Anmerkung: Widerspricht dem Design (2.4: Das Nigiri beginnt mit N1 „Fisch schneiden"), der Roadmap (M1 „Du schneidest mit dem Finger deinen ersten Lachs") und dem Vorschlag für Sprint 3. Sprint 3 ist deshalb **nicht gestartet**. So liest es der Lead, mit Rückfrage an ihn gestellt:
  1. **Neue Reihenfolge:** zuerst Nigiri machen und Bestellungen bedienen; danach Maki (aufwendiger, mit Schneiden); später Zutaten vorbereiten; später auch Reis zubereiten (waschen, im Reiskocher kochen, würzen, abkühlen lassen).
  2. **Nigiri ohne Schneiden:** Die Lachsscheibe liegt fertig bereit, die Zutaten sind in dieser Version einfach da. Das Nigiri besteht aus Reis formen und Lachs auflegen (im Design heute N2 bis N5: Reis formen, Fisch auflegen, andrücken, anrichten). N1 „Fisch schneiden" gehört nicht mehr zu jedem Nigiri, sondern später zur Zutatenvorbereitung.
  3. **Folgen:** Das Schneiden mit dem Finger erlebt er zuerst beim Maki (M5), nicht beim Lachs. Lachsblock, Messer und Schneidebrett (Modelle aus Sprint 1) und die Vorarbeit fürs Schneiden (Entscheidung 0011, B-007 bis B-009, B-076) bleiben liegen, bis Maki oder die Zutatenvorbereitung dran sind; verloren geht nichts. M1 und der Zuschnitt von Sprint 3 müssen neu geschrieben werden; Gäste, Vorrat und Servieren (B-117 bis B-123, B-015, B-016) rücken vor.
  4. **Neu für später:** die vier Schritte der Reiszubereitung. Das Design nennt bisher nur „Reis kochen" (Phase 2).

### E-041 · 2027-01-01 · Antwort
Auf die Fragen zur Version 0.2.0 (Sprintbericht 2, „Offene Fragen an dich").

> Bei mir passt alles, iOS checken wir. Sieht auch gut aus. Passt wirklich alles, läuft auch flüssig.

- Status: erledigt
- Daraus wurde: Fragen zu Hoppeln, Flüssigkeit und Theke beantwortet (Backlog „Wartet auf den Stakeholder", Ergebnis bei B-101, B-102, B-110); keine Änderung an den Sprüngen, kein neuer Eintrag. iPhone bleibt offen bei B-099 und B-098, das kurze Format bei B-075
- Anmerkung: So liest es der Lead:
  1. **Android, sein Handy:** Version 0.2.0 sieht gut aus und läuft flüssig. Damit ist erstmals am echten Gerät bestätigt, dass das Hereinhoppeln flüssig läuft. Frage 1 aus dem Sprintbericht ist beantwortet: Es macht Spaß, an den Sprüngen soll sich nichts ändern.
  2. **Spiegelbild erst beim Hinsetzen (Frage 3):** Er war direkt danach gefragt und sagt zweimal, dass alles passt. Der Lead liest das als „stört nicht"; ausdrücklich genannt hat er das Spiegelbild nicht.
  3. **iPhone:** wird noch angesehen („iOS checken wir"). B-099 und B-098 warten weiter auf die Rückmeldung samt iOS-Version. Ob „Sieht auch gut aus" schon das iPhone meint, ist nicht klar; der Lead wertet es nicht als Rückmeldung vom iPhone.
  4. **Kein Startwort für Sprint 3.** Die Frage des Leads, ob Sprint 3 starten soll, ist in dieser Nachricht nicht beantwortet.

### E-040 · 2027-01-01 · Feedback
Nach der Veröffentlichung von Version 0.2.0.

> Ja sieht toll aus. Wann kommt das erste Sushi machen?

- Status: eingeplant
- Daraus wurde: Erstes Sushi-Machen in Sprint 3 (B-009, M1), nach der Richtungsänderung E-042 als Nigiri statt Lachsschneiden; Sprint 3 ist noch nicht gestartet. Das Lob braucht keinen Eintrag
- Anmerkung: So liest es der Lead:
  1. **Lob für Version 0.2.0** (Hereinhoppeln, neue Theke). Damit ist die Frage „Macht das Hereinhoppeln Spaß?" im Kern mit Ja beantwortet. Nicht ausdrücklich beantwortet sind: ob es auf seinem Handy flüssig läuft, ob ihn das fehlende Spiegelbild beim Hoppeln stört, und das Symbol samt iOS-Version auf dem iPhone (B-099, B-098).
  2. **Frage, wann das erste Sushi-Machen kommt.** Vom Lead beantwortet nach Roadmap und Backlog: Der erste eigene Handgriff (Lachs schneiden mit dem Finger, M1) ist das Ziel von Sprint 3; das erste vollständige Nigiri folgt nach dem Vorschlag in Sprint 4; Maki, Vorrat und Servieren bis zum Ende von Phase 1 (M2). Sprint 3 ist nicht gestartet, er wartet auf sein Wort.

### E-039 · 2027-01-01 · Antwort
Diktiert, Wortlaut unverändert.

> Ja, ich denke, ein bisschen Upgrade-Möglichkeiten in dem ersten Restaurant wären cool und das wäre dann halt der dritte Hocker. Der ist am Anfang nicht da. Den kann man wenn dann der Restaurantmanager-Modus dazukommt, kann man am Anfang nur einen Gegenstand kaufen, das ist der Hocker. Den nutzen wir dann später vielleicht für ein Tutorial oder so. Und Deko. Ich würde mal sagen, man kriegt quasi gelernt, wie man Sachen platziert, indem man diesen Hocker dann dazu kauft. Dann hat man in der Theke 3 Plätze. Und ab dem Moment, wo man das absolviert hat, wird dann quasi Deko freigeschaltet. Die anderen Sachen bleiben erstmal ausgegraut. Also mehr gibt es dann da nicht. Und mehr Platz ist auch in dem ersten Restaurant ja nicht.

- Status: eingeplant
- Daraus wurde: Dritter Hocker als erster Kauf samt Aufstellen: B-069 (Phase 2); danach Deko: B-043; Ausgegrautes: B-041, B-056; Roadmap (Phase 2, M3). Offene Frage zum Werkzeug bei B-041 und in der Roadmap
- Anmerkung: Antwort auf die Rückfrage aus E-038, ob das erste Restaurant noch wachsen kann. Für später (Restaurant planen, Phase 2). So liest es der Lead:
  1. **Das erste Restaurant wächst genau um einen dritten Hocker.** Er ist am Anfang nicht da. Danach hat die Theke drei Plätze. Mehr Platz gibt es dort nicht.
  2. **Der Hocker ist der Einstieg ins Planen:** Kommt der Restaurantmanager-Modus dazu, kann man zuerst nur diesen einen Gegenstand kaufen. Daran lernt man, wie man Dinge platziert („später vielleicht für ein Tutorial").
  3. **Danach wird Deko freigeschaltet.** Alles andere bleibt im ersten Restaurant ausgegraut.
  - Das bestätigt den bisherigen Plan (dritter Hocker als erster Kauf, Roadmap M3) und begrenzt ihn: im ersten Restaurant nur Hocker und Deko, keine Tische, keine weiteren Hocker, kein Personal, kein Running Sushi (E-038).

### E-038 · 2027-01-01 · Wunsch
Diktiert, Wortlaut unverändert. Antwort auf die Bilder der neu gebauten Theke (B-101) und die Frage „Passt die Tür jetzt so?".

> Die Tür ist okay, ich denke. Ja, das erste Restaurant ist klein, das ist so an der Straße. Vielleicht könnte es auch dahinter einfach einen Gehweg rendern. Das ist, glaube ich, jetzt nicht so das super wichtige Requirement, aber dass außenrum was passiert, theoretisch später, dass auch irgendwie Leute am Fenster vorbeigehen oder Tiere oder Fahrzeuge vorbeifahren in Abständen, dass Leute dann darüber reinkommen. Das wäre cool, aber ich denke erstmal so von der Perspektive passt. Das ist nicht ganz so gedrungen und später können wir dann sozusagen, ich weiß gar nicht, ich würde nicht so anbaumäßig, aber ich würde, dass man quasi andere Restaurants mieten kann und die haben halt jeweils andere Gegebenheiten. Zum Beispiel dieses Restaurant, was wir gerade haben, das ist halt klein, das kann man auch nicht mit Running Sushi upgraden. Ja, das geht dort nicht. Und man kann aber alles, was man freigeschaltet hat, auch vielleicht die Küchengeräte und so, das kann man dann alles mitnehmen ins neue Restaurant und da platzieren. Und da ist dann zum Beispiel im nächsten ist mehr Platz. Und die muss man aber freischalten, vielleicht man muss ein bestimmtes Sushi-Chef-Level sein. Und erst das allerletzte Level schaltet dann sozusagen frei, dass man alle Restaurants, die es gibt, betreiben kann. Das ist doch eigentlich ganz cool. Also dass man sich quasi hocharbeitet durch die Restaurants, immer ein bisschen mehr Platz kriegt. Und mit dem allerletzten Restaurant, wenn man das sozusagen absolviert hat, also dort den Chef fertig aufgelevelt hat, das maximale Level, das hat mit dem Chef zu tun, nicht mit dem Restaurant. Dort hat man dann die Möglichkeit, quasi alle Level gleichzeitig zu spielen, zwischen denen hin und her zu switchen, vielleicht so per Swipe oder so. Wenn man dann in einem Restaurant ist, arbeitet halt beim anderen ein Chef weiter. Man muss aber für jedes Restaurant erstmal einen Chef dann einstellen. Und größere Restaurants brauchen vielleicht Servierer und manche sind groß genug, die erlauben Running Sushi. Da kann man dann die Sachen so auf das Band legen und die Leute nehmen sich das runter. Und was braucht man noch? Vielleicht jemand, der einkaufen geht. Später vielleicht jemand, der Backoffice macht, keine Ahnung. Jemand, der einräumt, wenn der Laster vorfährt. Man kann es auch alles selber machen, das geht dann schneller. Ich glaube, das ist eine coole Idee. Aber es ist alles für später, das nimmt mal auf. Es interessiert jetzt erstmal den ganzen Anfang nicht. Das ist dann später, was man während das Spiel entwickeln kann. Es geht nicht darum, später viel zu automatisieren, sondern sich dann quasi die Ecke des Restaurants aussuchen, in dem man cozy sein will und dekorieren will, Tische ranbauen will oder einfach Sushi machen will. Das könnte man noch machen. Nervige Aufgaben wie, dass es jemand gibt, der zum Beispiel die Gurken klein schneidet und so. Wenn man das nicht machen möchte, kann man den einstellen und so. Das geht aber alles in dem ersten Restaurant nicht, da ist kein Platz, das ist nur für den Chef, also für den Sushi-Chef Platz.

- Status: eingeplant
- Daraus wurde: (1) Tür in Ordnung: Vermerk bei B-101. (2) Gehweg und Leben draußen: B-125 (nicht eingeplant). (3) Restaurants mieten und mitnehmen: B-046; freischalten: B-124; Tische: B-073 (bisher Vorschlag); Kühlhaus: B-056. (4) Endspiel: B-070. (5) Personal: B-049, B-048; Running Sushi: B-038; Großhandel in die neue Phase 4b: B-047. (6) Leitgedanke: Roadmap „Wie es wächst", B-049. Roadmap ab Phase 2 umgestellt. Offene Frage zum Mieten bei B-046 und in der Roadmap
- Anmerkung: Kam während Sprint 2. Er sagt ausdrücklich, dass fast alles davon für später ist („das nimmt mal auf", „Es interessiert jetzt erstmal den ganzen Anfang nicht"). Gebaut ist davon nichts betroffen. So liest es der Lead, einzeln einzusortieren:
  1. **Antwort zu B-101:** Die Tür ist in Ordnung, die Perspektive passt, „nicht ganz so gedrungen". Damit ist die Frage aus B-101 beantwortet.
  2. **Wunsch, nicht dringend:** Das erste Restaurant liegt an der Straße. Hinter der Tür könnte ein Gehweg zu sehen sein. Später soll draußen etwas passieren: Leute oder Tiere gehen am Fenster vorbei, Fahrzeuge fahren in Abständen vorbei, und Gäste kommen von dort herein. Zu beachten: Heute tritt der Gast aus einer dunklen Türfläche, weil das Material keine Durchsichtigkeit kennt (B-105); ein sichtbarer Gehweg braucht dafür eine andere Lösung.
  3. **Richtung für später, Restaurants:** Statt anzubauen mietet man andere Restaurants mit jeweils anderen Gegebenheiten. Das erste ist klein, hat nur Platz für den Sushi-Chef und lässt sich nicht mit Running Sushi ausbauen. Was man freigeschaltet hat (auch Küchengeräte), nimmt man mit und stellt es im neuen Restaurant auf. Jedes weitere hat etwas mehr Platz. Freigeschaltet werden sie über die Stufe des Sushi-Chefs („vielleicht").
  4. **Richtung für später, Endspiel:** Die höchste Stufe hängt am Chef, nicht am Restaurant. Hat man im letzten Restaurant den Chef ganz aufgelevelt, kann man alle Restaurants gleichzeitig betreiben und zwischen ihnen wechseln, „vielleicht so per Swipe". Wo man gerade nicht ist, arbeitet ein Chef weiter; dafür muss man je Restaurant zuerst einen Chef einstellen.
  5. **Richtung für später, Personal:** Größere Restaurants brauchen vielleicht Servierer; manche sind groß genug für Running Sushi (Stücke aufs Band legen, Gäste nehmen sie herunter). Weitere denkbare Helfer: jemand, der einkaufen geht, jemand fürs Backoffice, jemand, der einräumt, wenn der Laster vorfährt, jemand, der Gurken schneidet. Alles kann man auch selbst machen, das geht schneller. **Im ersten Restaurant geht das alles nicht, dort ist kein Platz.**
  6. **Leitgedanke:** Es geht nicht darum, später viel zu automatisieren, sondern sich die Ecke des Restaurants auszusuchen, in der man es gemütlich haben will: dekorieren, Tische anbauen oder einfach Sushi machen. Lästige Aufgaben gibt man ab, wenn man will.
  - **Verhältnis zu bisherigen Vorgaben:** Passt zu E-001 (später in größere umziehen), E-011 (Running Sushi später, für mehr Gäste), E-015 (Personal nie so gut wie man selbst) und E-017 (mehrere Restaurants erst im Endspiel). Neu oder anders: Wachstum über gemietete Restaurants statt Anbau; Freischalten über die Stufe des Chefs; Personal und Running Sushi erst ab größeren Restaurants; alle Restaurants gleichzeitig als Belohnung ganz am Ende. Betroffen sind Vision, Design 3 und 7, die Roadmap ab Phase 2 (Meilensteine M3 bis M6: dritter Hocker, Einrichten, Personal, größere Räume) und die Einträge unter „Später".
  - **Rückfrage des Leads, nicht eilig:** Kann das erste Restaurant noch ein wenig wachsen, etwa um einen dritten Hocker (so steht es bisher in der Roadmap), oder bleibt es bei zwei Hockern, und mehr Platz gibt es erst im nächsten?

### E-037 · 2027-01-01 · Antwort
> Ja er darf in teilen bekommen und isst was der sushi chef in rüber reicht.
> 2 ja, insgesamt 3 mal halbieren: ganz, hälften, Viertel schneiden jeweils alles mit einem Schnitt

Nachtrag kurz darauf, als eigene Nachricht (Antwort auf Frage 3):

> 3. Okay ja, ich will es realistisch aber es wurde mehr Spaß machen sich einen kleinen Vorrat zu bauen und aus dem dann zu bedienen, das könnte sehr befriedigend sein. Und Tiere essen ja eh keine Menschen Portionen. 😅

- Status: eingeplant
- Daraus wurde: (1) Servieren in Teilen: B-015, B-018, B-119. (2) Drei Schnitte: B-115, B-020, B-021, B-007. (3) Startwerte 2 bis 6 Stücke, Platz für 6 Nigiri und 16 Maki: B-104, B-118, B-123; „befriedigend" als Prüfkriterium: B-019, B-022. Noch nicht gebaut
- Anmerkung: Antwort auf die drei Fragen des game-designers zur neuen Richtung (E-034, E-035), die der Lead weitergegeben hatte. Drei Punkte, einzeln einzusortieren:
  1. **Antwort auf Frage 1:** Ein Gast darf seine Bestellung in Teilen bekommen und isst, was ihm hinübergereicht wird. Das Servieren in Teilen ist damit bestätigt und kein Vorschlag des Teams mehr.
  2. **Antwort auf Frage 2, mit Korrektur:** Ja, die Teile liegen so, dass ein Schnitt alle trifft. Aber es sind insgesamt **drei Schnitte**: die ganze Rolle, dann die Hälften, dann die Viertel, jeweils alles mit einem Schnitt. Der game-designer hatte vier Wischer vorgeschlagen (nach dem ersten Schnitt je zwei Teile zugleich); das ist zu ändern: drei Wischer ergeben 8 Stücke.
  3. **Antwort auf Frage 3 (Nachtrag):** Ja zu den Startwerten: Ein Gast bestellt 2 bis 6 Stücke, auf die Bretter passen 6 Nigiri und 16 Maki. Dazu seine Begründung für die ganze Richtung: Er will es realistisch, aber sich einen kleinen Vorrat aufzubauen und daraus zu bedienen macht mehr Spaß und „könnte sehr befriedigend sein"; kleine Portionen passen, weil Tiere keine Menschenportionen essen. Das bestätigt den Vorrat aus E-034 ausdrücklich und sagt, worauf es ihm dabei ankommt: Das Aufbauen und Bedienen aus dem Vorrat soll sich befriedigend anfühlen.

### E-036 · 2026-12-31 · Feedback
> Wir brauchen irgendwas was spaß macht dazu in jedem sprint, das ist aus Kundensicht wichtig. Für sprint 2 könnte zumindest das reinhoppeln ein Spaß Faktor sein

- Status: eingeplant
- Daraus wurde: (1) Regel in der Roadmap („Regeln"), Ausblick je Sprint mit etwas, das Spaß macht (Backlog „Als Nächstes"). (2) Hereinhoppeln als Auftritt in Sprint 2: B-108, B-109, B-101, B-105, B-110, B-111, B-102, B-112, B-113 (alle erledigt in v0.2.0); der Rest bleibt in B-106
- Anmerkung: Reaktion auf die Übersicht des Leads, was er von Sprint 2 (neue Theke, wieder ein Standbild), Sprint 3 (Lachs schneiden) und Sprint 4 (Nigiri, Schatten) erwarten kann. Passt zu E-027 („Ich sehe da nur ein Standbild"). Zwei Punkte, einzeln einzusortieren:
  1. **Vorgabe für das Schneiden jedes Sprints, gilt ab jetzt:** Jeder Sprint bringt etwas mit, das Spaß macht, „aus Kundensicht". So liest es der Lead: Jede Version zeigt dem Spieler etwas Neues, das er sieht oder tut und an dem er Freude hat; ein Sprint nur aus Korrekturen und Umbauten im Hintergrund genügt nicht. Das steht neben der Regel aus E-025 (Kinderkrankheiten früh) und ersetzt sie nicht.
  2. **Wunsch für Sprint 2:** Mindestens das Hereinhoppeln der Gäste soll dabei sein. Bisher war es nach den Gästen mit Bestellen und Servieren eingeplant (B-106, nach B-018), weil der game-designer es als „idealerweise" gelesen hatte. Naheliegend ist eine reine Auftritts-Fassung: Beim Öffnen hoppeln Katze und Frosch zur Tür herein und setzen sich, noch ohne Bestellung (passt zu E-033: auch der erste Gast hoppelt herein). Was dafür mindestens nötig ist (Zeiten als Daten, Ort des Eingangs in der Szene, laufendes Bild, Spiegelbild in Bewegung nach B-102), schätzt der architekt; danach schneidet der product-owner Sprint 2 neu.
  - **Antwort des Leads:** Verstanden als feste Regel und als Auftrag, Sprint 2 um das Hereinhoppeln zu erweitern. Er bekommt den neuen Zuschnitt, gestartet wird erst auf sein „passt".

### E-035 · 2026-12-31 · Antwort
> Man macht eine Rolle sushi fertig und schneidet sie: jeweils halbieren bis es 8 Stücke sind

Zwei Nachträge kurz darauf, je als eigene Nachricht:

> Das ergibt 8 maki aus einer rolle

> Nigiri ergibt immer 1

- Status: eingeplant
- Daraus wurde: 8 Maki je Rolle durch Halbieren, 1 Nigiri je Durchgang: B-114, B-115, B-116 (Sprint 3), B-010, B-020, B-021, B-022. Sprint 3 ist noch nicht gestartet
- Anmerkung: Antwort auf die zweite Rückfrage aus E-034 (jeder Handgriff achtmal, oder ergibt ein Durchgang alle 8). So liest es der Lead:
  1. **Die 8 Stücke kommen vom Schneiden der Rolle:** Die fertige Rolle wird halbiert, die Teile wieder halbiert, bis es 8 Stücke sind. Die Handgriffe davor (Noriblatt, Reis, Zutaten, Rollen) macht man einmal je Rolle.
  2. **Zu den vier Punkten aus E-034 widerspricht er nicht** und baut darauf auf. Der Lead nimmt das als Bestätigung der Richtungsänderung (Vorrat, Stückzahlen, Servieren aus dem Vorrat) und hat ihm das so gesagt, damit er widersprechen kann.
  3. **Mit den Nachträgen geklärt:** Eine Maki-Rolle ergibt 8 Stücke. Ein Nigiri-Durchgang ergibt immer 1 Stück. „Immer 8 auf einmal" aus E-034 gilt also nur für die Rolle. Für das Lachsschneiden bleibt es damit bei einem Schnitt und einer Scheibe je Nigiri; die Regeln B-007 und die Modelle B-076 sind davon nicht betroffen. Beim Maki ändert sich das Schneiden (heute drei Schnitte, vier Stücke; neu Halbieren bis 8).
  - **Nächster Schritt:** Der game-designer arbeitet E-033 (Punkt 4), E-034 und E-035 ins Design-Dokument ein, danach schätzt der architekt die Folgen für Spielstand und Schema, dann sortiert der product-owner ein.

### E-034 · 2026-12-31 · Richtungsänderung
> Ich würde sagen, man macht ja immer 8 Sushi Stücke auf einmal und man kann das auch ein bisschen vorbereiten dann kommen Gäste und bestellen zB 2 maki, 2 nigiri und das machst du ihnen dann oder hast es schon gemacht. Du hast dann 8 Stücke und schiebst ihm 2 davon rüber und hast noch 6. Verstehst du wie ich das meine?

- Status: eingeplant
- Daraus wurde: Bestätigt mit E-035 und E-037. Vorrat und Spielstand: B-103, B-104, B-117, B-118; Gäste, Bestellungen, Servieren: B-015, B-016, B-018, B-119 bis B-123; Qualität: B-013; angepasst: B-014, B-019, B-022, B-023, B-027, B-029, B-030, B-032, B-039, B-040, B-059. Noch nicht gebaut
- Anmerkung: Antwort auf die Rückfrage aus E-033 (mehrere Teller nacheinander oder ein Teller mit mehreren Stücken). Er beschreibt etwas Drittes, das über die Frage hinausgeht. So liest es der Lead:
  1. **Ein Durchgang ergibt 8 Stücke** einer Sorte („immer 8 Sushi Stücke auf einmal").
  2. **Es gibt einen Vorrat fertiger Stücke.** Man kann vorarbeiten, auch ohne Bestellung; was übrig ist, bleibt liegen („hast noch 6").
  3. **Gäste bestellen Stückzahlen, auch gemischt** („zB 2 maki, 2 nigiri"). Die Anzahl ist zufällig (E-033).
  4. **Serviert wird aus dem Vorrat:** Man schiebt dem Gast die bestellten Stücke hinüber, frisch gemacht oder schon vorbereitet.
  - **Das widerspricht dem Design-Dokument** und ist deshalb als Richtungsänderung eingetragen: Bisher gilt in 2.4 bis 2.7, dass jeder Teller für genau eine Bestellung gemacht wird, ein Gast genau einen Teller einer Sorte bestellt, die erste Version ohne Zufall auskommt und Qualität, Geld und Erfahrung je Teller zählen (E-021, E-022 sprechen von Tellern).
  - **Betroffen, falls bestätigt:** Design 2.4 bis 2.7 und 6 (was ein Durchgang ist, Qualität je Stück oder je Durchgang, Geld je Stück, Zeitrechnung, Bestellkarten mit mehreren Sorten und Mengen, wie viel Vorrat Platz hat und ob er je verfällt); die Regeln B-013 und B-015; Karten und Anzeige B-016; das Servieren B-018; die Zeiten B-103 und B-104. **Schon gebaut und betroffen:** der Spielstand aus B-062 (er kennt je Platz einen Teller mit Handgriffen, keinen Vorrat). **Vor Sprint 3 zu klären:** ob für 8 Nigiri achtmal geschnitten wird oder ein Durchgang der Handgriffe alle 8 ergibt, denn davon hängen die Regeln fürs Lachsschneiden (B-007) und die Modelle für den zerlegten Lachsblock (B-076) ab. Nicht betroffen: die neue Theke (B-101, B-102, B-075) und die Kinderkrankheiten.
  - **Rückfrage des Leads, Antwort steht aus:** Verständnis in vier Punkten zurückgespiegelt, gesagt, was sich ändert und was Gebautes betrifft, und gefragt: ob er es so meint, und ob für die 8 Stücke jeder Handgriff achtmal gemacht wird oder ein Durchgang alle 8 ergibt. Erst nach seiner Bestätigung arbeiten game-designer, architekt und product-owner daran.

### E-033 · 2026-12-31 · Antwort
> Ein Gast isst mehr als 1 Sushi würde ich sagen. Die Anzahl ist zufällig und wenn er fertig ist hoppelt er raus
> Wenn wir in eh reinhoppeln bauen, kann auch der erste Gast reinhoppeln
>
> Vorschau passt so, so hab ich mir das vorgestellt. A ist es

Nachtrag kurz darauf, als eigene Nachricht (Antwort auf Frage 2 des Leads: „Passen Tür, Boden und die tieferen Laternen?"):

> 2. Tür sitz bisschen tief und nah

- Status: eingeplant
- Daraus wurde: (1) Fassung A samt Tür, Boden, Laternen, Tür höher und weiter hinten: B-101, B-105, B-075. (2) Hinaushoppeln: B-107, B-104 (Winken bleibt Vorschlag des Teams). (3) Auch der erste Gast hoppelt herein: B-110, B-015, B-106; im Design-Dokument 2.7 nachgezogen. (4) Mehr als ein Sushi, zufällige Anzahl: mit E-034 bis E-037 geklärt, B-015, B-104, B-123
- Anmerkung: Antwort auf die beiden Vorschaubilder zu E-032 (Fassung A ganz nah am Tresen, Fassung B etwas weiter weg) und auf die zwei Fragen des game-designers. Vier Punkte, einzeln einzusortieren:
  1. **Antwort, Aussehen:** Fassung A ist gewählt, „so hab ich mir das vorgestellt". Der Lead hatte dazugesagt, dass ein Ja zum Bild auch ein Ja zu Tür, Boden und tiefer hängenden Laternen ist. Damit sind diese drei Vorschläge des technical-artist bestätigt, mit einer Korrektur aus dem Nachtrag: **Die Tür sitzt ihm ein bisschen zu tief und zu nah.** Sie soll also höher und weiter hinten sitzen; um wie viel, zeigt der technical-artist am Bild. Boden und Laternen hat er nicht bemängelt. Nicht im Bild und damit nicht bestätigt: Handgriffleiste oben, Sprechblasen, servierter Teller, jede Bewegung.
  2. **Antwort:** Ist ein Gast fertig, hoppelt er hinaus. Das Hinausgehen durch den Eingang ist damit kein Vorschlag des Teams mehr, sondern gewollt. Zum Winken sagt er nichts.
  3. **Antwort:** Auch der erste Gast kann hereinhoppeln, „wenn wir eh reinhoppeln bauen". Die Katze muss beim allerersten Start also nicht schon sitzen. Das ändert die Festlegung des game-designers in Design 2.7 (Katze sitzt schon, damit der Spieler sofort loslegen kann).
  4. **Wunsch, ändert das Design-Dokument:** Ein Gast isst mehr als ein Sushi, die Anzahl ist zufällig; erst danach geht er. Bisher gilt in Design 2.7: Ein Gast bestellt genau einen Teller einer Sorte, und die erste Version kommt ohne Zufall aus. Gebaut ist davon noch nichts (die Regeln für Gäste sind B-015). **Rückfrage des Leads, Antwort steht aus:** Meint er mehrere Teller nacheinander, jeden einzeln bestellt, oder einen Teller mit mehreren Stücken? Betroffen wären die Zeitrechnung in 2.7 (wie oft liegt eine Bestellung bereit), die Zuordnung der Sorten, die Bestellkarten und der Wert eines Gasts in Geld und Erfahrung.

### E-032 · 2026-12-31 · Feedback
Diktiert, Wortlaut samt Wiederholung unverändert.

> Ich fände es gut, wenn die Figuren quasi direkt am Tresen sitzen, also man muss sie nicht auf dem Hocker sitzen sehen. Eigentlich ist der Hocker auch dann überflüssig. Zumindest in der Szene. Ne, wobei, der muss schon da sein, weil es gibt ja auch eine andere Ansicht. Aber zeige ich nochmal gerade drauf. Die sitzen Die sitzen relativ weit weg, die müssen halt nicht hinten an der Wand sitzen, sondern die sollen halt direkt vor dem Sushi-Chef sitzen. Idealerweise kommen die zur Tür rein und setzen sich dahin. Und für die Animation vom Laufen könnte man ja einfach das 3D-Modell so im Schrittrhythmus lang und kurz ziehen, so ein bisschen, dass die so ein bisschen hoppeln.

- Status: eingeplant
- Daraus wurde: (1) Direkt am Tresen: B-101, Spiegelbild B-102, Kamera B-075 (Vorschlag: neues Sprint 2); Anzeigen und Teller passend dazu: B-014, B-016, B-018, B-023. (2) Hocker bleibt: B-101, sichtbar mit B-034. (3) Zur Tür herein („idealerweise"): B-103, B-104, B-105, B-015, B-027, sichtbar mit B-106 (nach den Gästen mit Servieren, hält nichts auf). (4) Hoppeln: B-106, hinaus B-107. Fassung und Tür beantwortet mit E-033. In v0.2.0 gebaut: direkt am Tresen und das Hereinhoppeln (B-101, B-102, B-105, B-110); offen: Bestellen und Hinaushoppeln, Tür-Auftritt B-126
- Anmerkung: Rückmeldung zum Bild der Theke in Version 0.1.0, nachdem er es auf beiden Handys gesehen hat. Beantwortet die offene Frage zu den Abweichungen von der ersten Stilvorgabe (steht bei B-009): Die Fassung, in der die Gäste mit Abstand sitzen und samt Hocker ganz zu sehen sind, will er nicht. Vier Punkte, einzeln einzusortieren:
  1. **Feedback zum Aussehen:** Die Gäste sollen direkt am Tresen sitzen, unmittelbar vor dem Sushi-Chef (also dem Spieler gegenüber), nicht hinten an der Wand. Man muss sie nicht auf dem Hocker sitzen sehen. So liest es der Lead: wie im ersten Stilbild, Gäste etwa ab der Brust über der Thekenkante. Heute stehen die Plätze in `game/assets/szenen/theke.json` bei z = −116, die Rückwand bei z = −160; die Stilvorgabe beschreibt den Abstand ausdrücklich („Abstand zur Theke", „sind ganz zu sehen").
  2. **Klarstellung von ihm selbst:** Der Hocker wirkt in dieser Sicht überflüssig, muss aber bleiben, weil es die andere Ansicht gibt (Sicht von oben). Er ist also weiter Modell und Platz, nur in der Nahansicht verdeckt.
  3. **Wunsch („idealerweise"):** Die Gäste kommen zur Tür herein und setzen sich an ihren Platz. Bisher beschreibt Design 2.7 nur, dass nach 3 Sekunden ein neuer Gast „kommt".
  4. **Idee zur Umsetzung:** Für das Gehen genügt es, das Modell im Schrittrhythmus etwas lang und kurz zu ziehen, sodass die Gäste ein wenig hoppeln. Keine aufwendige Laufanimation.
  - **Angekündigt:** „zeige ich nochmal gerade drauf". Möglicherweise folgt ein Bild mit Markierung; der Lead hat ihn darum gebeten.
  - **Antwort des Leads:** Verständnis in vier Punkten zurückgespiegelt. Game-designer und technical-artist bereiten vor (Design-Dokument, Stilvorgabe, Vorschaubild), dann sortiert der product-owner ein.
  - **Zu prüfen bei der Vorbereitung:** Sitzen die Gäste direkt hinter der Theke, zeigt womöglich schon ein gewöhnlicher Spiegel sie im Lack; der „tiefe Spiegel" (B-084, B-085) wurde gebaut, weil sie zu weit hinten saßen. Betroffen sind auch die Lage der Laternen, der Bestellkarten und Sprechblasen und die Kamera (B-075).

### E-031 · 2026-12-31 · Antwort
Mit zwei Bildern: ein Foto vom Startbildschirm des iPhones und ein Screenshot seines Android-Handys im Querformat.

> Auf iOS funktioniert das symbol nicht. Gedrehtes Bild hast du jetzt dran.
>
> In der App geht drehen nicht was gut ist.
> Ios mit ziehen wäre gut, aber ist nicht oberstes credo
> Glaube auch dass der Browser nicht gut dreht ist auch egal

- Status: eingeplant
- Daraus wurde: (1) Symbol auf dem iPhone: B-099 (gebaut in v0.2.0, wartet auf seine Rückmeldung) und Test B-100 (erledigt); (2) und (5) Drehen im Browser: B-096 gestrichen; (3) Drehen in der App: B-001 erledigt, B-094 und B-095 entfallen, die Nachfrage zum Doppeltippen und Herunterziehen steht bei B-009; (4) iPhone: B-098 neu gefasst (Sprint 2), Regel in der Roadmap
- Anmerkung: Beantwortet die Rückfragen aus E-026 (iPhone) und E-029 (Drehen). Die Bilder liegen nicht im Repo (private Startbildschirme, das Repo ist öffentlich); hier steht, was fürs Spiel zählt. Fünf Punkte, einzeln einzusortieren:
  1. **Fehler, iPhone:** Auf dem Startbildschirm des iPhones liegt „Cozy Sushi", aber statt unseres Symbols zeigt es ein dunkles Feld mit einem weißen „C". Das Ablegen auf dem Startbildschirm klappt dort also, das Symbol nicht. Passt zum bekannten Stand: `game/index.html` hat keinen Verweis `apple-touch-icon` (E-026).
  2. **Beleg, Drehen im Browser (Android, Chrome, Querformat, 2400 × 1080 Bildpunkte):** Das Bild ist nicht zerstört. Die Szene steht klein und schmal in der Bildmitte (rund ein Fünftel der Breite), links und rechts ist alles dunkel. Zwischen den beiden Laternenspiegelungen liegt der helle waagerechte Streifen, den der qa-tester gemeldet hatte. `v0.1.0` steht unten rechts.
  3. **Antwort:** In der installierten App dreht sich das Bild nicht mit, „was gut ist". Damit ist Kriterium 3 von B-001 auf seinem Android-Handy belegt. Für die installierte App auf dem iPhone sagt er dazu nichts.
  4. **Antwort auf die Rückfrage aus E-026:** Das iPhone mitzuziehen wäre gut, ist aber nicht das Wichtigste. So liest es der Lead: Android bleibt das Ziel (E-005). Das iPhone wird mit angesehen, und was dort mit wenig Aufwand zu beheben ist, wird behoben; es bekommt keinen Vorrang vor dem Spiel.
  5. **Antwort:** Dass der Browser beim Drehen kein gutes Bild zeigt, ist ihm egal. Zusammen mit Punkt 3 heißt das: Fürs Drehen ist auf Android nichts zu bauen. B-094 und B-095 (in Sprint 2 eingeplant) und der Vorschlag B-096 sind daran zu messen.
  - **Weiter offen:** ob Doppeltippen oder Herunterziehen am Handy etwas auslösen (B-001, Kriterium 2), ob ihnen das Bild der Theke gefällt samt den Abweichungen von der ersten Stilvorgabe (steht bei B-009), was er beim App-Symbol will, falls ein frei stehendes Motiv nicht geht (E-030), der Start von Sprint 2.

### E-030 · 2026-12-31 · Wunsch
Mit einem Screenshot des Startbildschirms seines Android-Handys.

> Wenn man den app Hintergrund transparent machen würde wäre noch geil.
>
> Was fehlt dir noch für den Sprint 1 Abschluss von mir?

- Status: Rückfrage
- Daraus wurde: Symbol: B-097 (nach Sprint 2; seine Antwort, was gelten soll, falls frei stehend nicht geht, steht aus). Frage zum Abschluss von Sprint 1: vom Lead beantwortet, kein eigener Eintrag; Stand bei B-001 (offen) und B-002 (erledigt)
- Anmerkung: Kam drei Minuten nach E-029. Das Bild liegt nicht im Repo (privater Startbildschirm, das Repo ist öffentlich); hier steht, was fürs Spiel zählt. Zwei Punkte:
  1. **Beleg und Wunsch zum App-Symbol:** Auf seinem Startbildschirm liegt „Cozy Sushi" als installierte App mit unserem Symbol (Lachs-Nigiri auf dunklem Grund), ohne Chrome-Abzeichen, einmal im Raster und einmal in der unteren Leiste. Der Starter schneidet es wie alle anderen App-Symbole kreisrund zu; in der unteren Leiste legt er einen hellen Ring darum, wie bei den Nachbar-Symbolen. Er wünscht sich den Hintergrund des Symbols durchsichtig („wäre noch geil", also eine Verfeinerung, kein Muss). Das ändert eine Festlegung, die er in E-025 gerade bestätigt hat (Stilvorgabe „App-Symbol": Hintergrund `nacht`, deckend, ohne Transparenz). **Vorher zu klären (technical-artist):** Android-Starter zwingen App-Symbole in eine Form; ein durchsichtiger Hintergrund wird dort nach Kenntnis des Leads meist zu einer weißen oder vom Starter gewählten Fläche statt zu einem frei stehenden Nigiri. Was auf Android und auf dem iPhone wirklich geht, ist nicht geprüft. Der Lead hat ihm das so gesagt und gefragt, was er will, falls frei stehend nicht geht.
  2. **Frage:** was dem Lead von ihm für den Abschluss von Sprint 1 noch fehlt. Antwort des Leads: Sprint 1 ist abgeschlossen, nichts hält Sprint 2 auf. Zum Abhaken von B-001 und B-002 fehlen noch: Drehen in der installierten App (bleibt es hochkant, und was genau geht kaputt), Doppeltippen und Herunterziehen, ein Ja oder Nein, ob ihnen das Bild gefällt, und die Antwort zum iPhone (E-026).

### E-029 · 2026-12-31 · Feedback
Mit drei Bildern: ein Foto des iPhones und zwei Screenshots seines Android-Handys.

> Hab dir mal von beiden Handys gezeigt wie es aussieht. Wenn man bei mir dreht geht's kaputt siehe Screenshot. Wir sollten drehen einfach sperren falls möglich. Wenn nicht ist erstmal egal.
> App Wechsel kein Problem
>
> Installieren auch
> Kann man es auf iOS auch installieren?

- Status: eingeplant
- Daraus wurde: Belege vom Gerät: B-002 erledigt, B-001 erledigt (mit E-031), Vermerke bei B-075 und B-089; Drehen: Nachfrage mit E-031 beantwortet, B-094 und B-095 entfallen, B-096 gestrichen; App-Wechsel: Vermerk bei B-074; iPhone installieren: vom Lead beantwortet, B-098, B-099; Roadmap (M0 erreicht)
- Anmerkung: Ergebnis der Prüfliste aus E-028, erste Belege von echten Geräten. Die Bilder liegen nicht im Repo (das Repo ist öffentlich, er wurde nicht gefragt); hier steht, was darauf zu sehen ist. Fünf Punkte, einzeln einzusortieren:
  1. **Beleg, Android (sein Handy), Chrome im normalen Browser:** Screenshot 1080 × 2400 Bildpunkte, Adresse `deryogi.github.io/Cozy-Sushi/`. Zwischen Adressleiste und unterer Leiste bleibt eine Bildfläche von rund 1080 × 1915 Bildpunkten, also ein eher kurzes Hochformat (rund 9:16). Zu sehen: Rückwand mit Noren, beide Laternen ganz, Katze links und Frosch rechts samt Hockern ganz, Thekenkante etwa auf halber Höhe, im Lack die Spiegelbilder der Gäste und der Laternen mit Lichtbahnen, unten rechts `v0.1.0`. Nichts ist abgeschnitten. Die Ränder der Laternenspiegelungen sind sichtbar stufig (deckt sich mit B-089).
  2. **Beleg, iPhone (Playtesterin), Safari im normalen Browser:** Foto des Geräts. Dieselbe Szene vollständig, `v0.1.0` unten rechts. Version 0.1.0 läuft also auf dem iPhone, ohne dass dafür je getestet wurde.
  3. **Fehler und Wunsch:** Dreht er sein Android-Handy, „geht's kaputt". Er wünscht, das Drehen zu sperren, falls möglich; wenn nicht, ist es ihm vorerst egal. **Der Screenshot dazu fehlt:** Die beiden Android-Screenshots sind dieselbe Datei (bytegleich, Hochformat). Wie „kaputt" aussieht und ob er im Browser oder in der installierten App gedreht hat, ist offen; der Lead fragt nach. Bekannt aus dem Gesamttest: Im normalen Browser dreht sich das Bild mit, im Querformat verbindet ein heller Streifen die Laternenspiegelungen. In der installierten App soll das Manifest (`orientation: portrait`) das Drehen auf Android schon sperren; belegt ist das nicht (B-001, Kriterium 3).
  4. **Antwort:** Nach einem App-Wechsel sieht das Bild aus wie vorher (Frage zu B-074). Das Installieren klappt (Frage zu B-002). Für welches der beiden Handys das jeweils gilt, sagt er nicht ausdrücklich; nach dem Satzbau für seins. Der Fehler B-074 ist damit nicht widerlegt: Der qa-tester hat ihn mit erzwungenem Verlust des Grafikkontexts nachgestellt, ein kurzer App-Wechsel löst den nicht unbedingt aus.
  5. **Frage:** ob man das Spiel auch auf dem iPhone installieren kann. Antwort des Leads: ja, in Safari über Teilen → „Zum Home-Bildschirm"; ob dort unser Symbol erscheint und das Bild hochkant bleibt, ist nicht belegt (`game/index.html` hat keinen Verweis `apple-touch-icon`). Die Rückfrage aus E-026, ob das iPhone fest mitgetestet werden soll, ist weiter offen; die Frage zeigt aber, dass ihm das iPhone wichtig ist.
  - **Weiter offen:** ob ihnen das Bild gefällt und ob die Abweichungen von der ersten Stilvorgabe passen (B-002), der Start von Sprint 2.

### E-028 · 2026-12-31 · Antwort
> Beide Handys zeigen das, sieht auch korrekt aus. Was sollen wir prüfen?

- Status: erledigt
- Daraus wurde: Beleg vom Gerät bei B-001 und B-002; die Prüffrage hat der Lead mit der Prüfliste beantwortet, Ergebnis in E-029. Offene Punkte: B-001, B-009 (Gefallen, Abweichungen), E-026
- Anmerkung: Antwort auf die Rückfrage aus E-027. „Beide Handys" sind sein Android-Handy und das iPhone der Playtesterin (E-026). Erste Bestätigung von echten Geräten: Das Bild der Theke erscheint auf beiden und sieht für ihn richtig aus. Damit läuft Version 0.1.0 auch auf einem iPhone, obwohl dafür nie getestet wurde.
  - **Noch nicht gesagt:** ob unten rechts v0.1.0 steht, ob das Bild als installierte App hochkant bleibt, ob Doppeltippen oder Herunterziehen etwas auslösen, ob es nach einem App-Wechsel dunkel bleibt (B-074), ob ihm das Bild gefällt und ob die Abweichungen von der ersten Stilvorgabe passen. Die Rückfrage zum iPhone als festem Testgerät (E-026) ist ebenfalls offen.
  - **Antwort des Leads:** eine kurze Prüfliste für beide Handys (Version, Hochformat als App, Doppeltipp und Herunterziehen, App-Wechsel, Ausschnitt und Spiegelung, Symbol auf dem Startbildschirm), dazu die Bitte um je einen Screenshot und das Modell der Handys.
  - **Einsortieren:** zusammen mit den Ergebnissen dieser Prüfung, dann auch B-001 und B-002 nachziehen. E-027 ist mit dieser Antwort zum Teil beantwortet.

### E-027 · 2026-12-31 · Feedback
> Ich sehe da nur ein Standbild

- Status: erledigt
- Daraus wurde: Kein neuer Eintrag: Bewegung kam mit v0.2.0 (B-110), etwas zum Anfassen ist für Sprint 3 vorgeschlagen (B-006, B-008, B-009). Welches Handy ist beantwortet (E-028), dass ihm das Bild gefällt mit E-041
- Anmerkung: Erste Rückmeldung nach dem Öffnen von Version 0.1.0 (Link aus E-026). Der Stand ist so gebaut: In 0.1.0 bewegt sich nichts und es gibt nichts zu tun, das Sprintziel war nur das Bild der Theke. Der Lead hatte das beim Abschluss von Sprint 1 gesagt; die Nachricht klingt trotzdem so, als habe er mehr erwartet.
  - **Was daraus folgt, ohne Deutung:** Auf mindestens einem Handy erscheint ein Bild. Auf welchem (sein Android oder das iPhone der Playtesterin, E-026), ob es die Theke mit Katze, Frosch und Laternen zeigt, ob unten rechts v0.1.0 steht und ob es ihm gefällt, hat er nicht gesagt. B-001 und B-002 sind damit noch nicht belegt.
  - **Rückfrage an ihn, Antwort steht aus:** auf welchem Handy, und ob ihm das Bild gefällt. Dazu das Angebot, Sprint 2 zu starten, mit dem der erste Handgriff (Lachs schneiden mit dem Finger) kommt.
  - **Für den product-owner beim Einsortieren:** Der Wunsch, früh etwas anfassen zu können, deckt sich mit M1 und dem Zuschnitt von Sprint 2. Ob die Theke auch ohne Handgriff schon leben soll (etwa leichte Bewegung von Licht oder Gästen), hat er nicht verlangt; nicht hineinlesen.

### E-026 · 2026-12-31 · Wunsch
> Gib mir mal den Link, den sie öffnen kann. Kann sie auch an ihrem Handy (iOS)?

- Status: eingeplant
- Daraus wurde: Link genannt, sie hat die Version gesehen (E-029). Rückfrage mit E-031 beantwortet (mitziehen ja, ohne Vorrang): B-098, B-099, B-100, Regel in der Roadmap
- Anmerkung: „Sie" ist seine Freundin, die Playtesterin aus E-025. Als Frage gestellt; dahinter steht der Wunsch, dass sie die Version auf ihrem iPhone ansehen kann. Bisher gilt: nur Handy, Android (E-002, E-005). Auf einem iPhone hat das Team nie getestet, die Browsertests laufen nur mit Chrome.
  - **Antwort des Leads:** Link `https://deryogi.github.io/Cozy-Sushi/` genannt. Sie kann ihn in Safari öffnen und über Teilen → „Zum Home-Bildschirm" ablegen; ob das Bild dort erscheint, ist nicht belegt. Symbol und Hochkant-Bleiben können auf dem iPhone anders ausfallen. Er soll einen Screenshot schicken, wenn etwas komisch aussieht.
  - **Rückfrage an ihn, Antwort steht aus:** Soll das iPhone ab jetzt fest mitgetestet werden, oder bleibt Android das Ziel und das iPhone läuft nur nebenher mit? Ein festes Ja wäre eine Erweiterung der Plattform gegenüber E-005 und braucht eine Einschätzung des architekt (Entscheidungen 0001, 0002 und 0005, Architektur „Grenzen für das Handy").
  - **Für das Team, schon jetzt bekannt:** `game/index.html` hat `apple-mobile-web-app-capable` und einen Titel für iOS, aber keinen Verweis `apple-touch-icon`. Ob das iPhone das Symbol aus dem Manifest nimmt und die Angabe `orientation: portrait` beachtet, ist nicht geprüft. Rückmeldungen der Playtesterin stammen also von einem Gerät, für das es keinen einzigen Test gibt; bei jedem Befund von ihr zuerst klären, ob er auch auf Android auftritt.

### E-025 · 2026-12-31 · Antwort
> App symbol gefällt mir, das passt
> Finde gut, dass du Kinderkrankheiten und Edge Cases bereits jetzt adressierst, das behalten wir so bei.
> Ich schaue mir die Version jetzt an! Vielen Dank! Bzw ich gebe es meiner Freundin (aka Playtestwein)

Nachtrag kurz darauf, als eigene Nachricht:

> Playtestwein*

- Status: eingeplant
- Daraus wurde: App-Symbol bestätigt: B-002 (Frage zur Theke weiter offen); Arbeitsweise gilt ab jetzt: Regel in der Roadmap (Abschnitt „Regeln"), Sprint 2 entspricht ihr mit B-074 und B-075 schon; Ansehen der Version: kein eigener Eintrag, die Rückmeldung steht bei B-001 und B-002 aus
- Anmerkung: Antwort auf den Abschluss von Sprint 1 (Version 0.1.0 veröffentlicht, fünf Fragen des Leads, Vorschau auf Sprint 2 mit zwei Korrekturen vor dem Lachsschneiden). Drei Punkte, einzeln einzusortieren:
  1. **Antwort:** Das App-Symbol gefällt ihm und bleibt so. Damit ist dieser Teil der offenen Frage bei B-002 beantwortet. Zur Theke selbst, zum Hochformat, zum dunklen Bild nach App-Wechsel und zu den Abweichungen von der ersten Stilvorgabe hat er noch nichts gesagt.
  2. **Feedback zur Arbeitsweise, gilt ab jetzt:** Er findet gut, dass Kinderkrankheiten und Randfälle früh behoben werden, und will das beibehalten. So liest es der Lead: Bekannte Fehler und Randfälle am bestehenden Stand kommen weiter vor oder zusammen mit dem nächsten Feature dran, statt sich anzusammeln (wie B-074 und B-075 am Anfang von Sprint 2).
  3. **Ankündigung:** Er sieht sich Version 0.1.0 jetzt an oder gibt sie seiner Freundin zum Testen. „Playtestwein" ist vermutlich ein Scherz oder Tippfehler für Playtesterin; sein Nachtrag mit Korrektur-Sternchen zeigt dasselbe Wort noch einmal, vermutlich hat die Autokorrektur es wieder ersetzt. Der Lead liest es als Playtesterin und hat ihm das so gesagt. Rückmeldungen können also künftig auch von ihr kommen; der Lead hält dann fest, von wem sie stammen. Die Rückmeldung zum Handy steht aus. Sprint 2 ist damit noch nicht gestartet.

### E-024 · 2026-12-31 · Wunsch
> Auch ambient acclusion - aber das müssen wir nicht live machen sondern lieber in die Textur backen, das Restaurant ist ja nicht soooo dynamisch

- Status: eingeplant
- Daraus wurde: Verfahren festlegen: B-078 (architekt, nebenbei in Sprint 2); Einrechnen: B-050 (bisher Vorschlag, jetzt fester Eintrag, direkt nach Sprint 2); Abstimmen im Stil: B-079; Roadmap
- Anmerkung: Kam direkt nach E-023. Entspricht dem Vorschlag des Teams B-050 (Schattierung in den Würfelecken) und gibt ihm das Ja des Stakeholders, mit der Vorgabe: vorab eingerechnet („gebacken"), nicht bei jedem Bild neu berechnet. Das Spiel hat bisher keine Texturen, die Farben stehen an den Eckpunkten der Netze; wie das Einbacken dort technisch geht, obwohl seit B-003 Flächen verschmolzen sind, entscheidet der architekt. Nicht Teil von Sprint 1.

### E-023 · 2026-12-31 · Feedback
> Also ich würde schon versuchen über sowas wie schöne Spiegelungen und glow eye candy zu erzeugen - lieber als über mehr Polygone

- Status: erledigt
- Daraus wurde: In Sprint 1 nachgebessert (v0.1.0): Gäste und Laternen spiegeln sich im Lack, Lichtbahnen (B-005); Grundsatz in der Stilvorgabe „Blickfang: Spiegelung und Leuchten"; Leitplanke bei B-045; Nachschliff: B-089; sein Urteil wird bei B-002 erfragt
- Anmerkung: Reaktion auf die Vorschau der neuen Theke (Bild `theke.png`, B-005, noch im Review) und auf den Hinweis des Leads, dass sich im Lack nur die Laternen spiegeln, nicht die Gäste. Bekräftigt E-001 („focus auf gute shader"). So liest es der Lead: Der Blickfang soll aus Spiegelungen und Leuchten kommen, nicht aus mehr Geometrie. Der technical-artist bessert die Theke noch in Sprint 1 nach (B-005) und nimmt den Grundsatz in die Stilvorgabe auf.

### E-022 · 2026-12-31 · Antwort
Zwei Nachrichten kurz nacheinander, die zweite ändert die Zahl der ersten.

> Würde sagen Qualität macht eher die letzten 15% aus von Geld und EP. 0 Quali würde immer noch 85% geben

> Oder lieber 90% statt 85

- Status: eingeplant
- Daraus wurde: Regel für Geld und Erfahrung: B-039, B-040, B-059 (alle Phase 2); Roadmap-Tabelle
- Anmerkung: Beantwortet die Rückfrage aus E-021. Es gilt die zweite Zahl: Ein Teller bringt immer mindestens 90 Prozent von Geld und Erfahrung, die Qualität entscheidet nur über die letzten 10 Prozent. Als Startwert für das Balancing zu lesen („würde sagen", „lieber"). Zusammen mit E-021: Die Qualität eines Tellers ist das nach Anteil gewichtete Mittel aus den Handgriffen des Spielers und des Chefs; Automatik bremst damit fast nur über die Zeit, kaum über den Ertrag. Betrifft Phase 2 (B-059, Geld und Erfahrung), Sprint 1 nicht. Der game-designer zieht Design-Dokument Abschnitt 3 nach, der product-owner B-059.

### E-021 · 2026-12-31 · Feedback
> Würde sagen der Chef braucht einfach nur deutlich länger wenn er automatisch macht, das Ergebnis sollte in EP und Geld gleich sein, Qualität wird halt anteilig schlechter je mehr er automatisch gemacht hatte. Wenn er 50% macht und ich 50% erhalten wir genau das mittel zwischen meiner Quali und der automatischen. Je nach Anteil dann entsprechend, verstehst du wie ich es meine?

- Status: eingeplant
- Daraus wurde: Rückfrage beantwortet durch E-022. Chef braucht länger, Qualität anteilig: B-059; Geld und Erfahrung: B-039, B-040 (alle Phase 2); Roadmap-Tabelle
- Anmerkung: Ersetzt die Festlegung des game-designer im Design-Dokument, Abschnitt 3 (der Chef bringt wenig Geld und keine Erfahrung). So liest es der Lead und hat es dem Stakeholder zur Bestätigung zurückgegeben: (1) Automatik kostet nur Zeit, der Chef braucht deutlich länger. (2) Die Qualität des Tellers ist das Mittel aus den Handgriffen des Spielers und denen des Chefs, gewichtet nach Anteil. (3) Geld und Erfahrung werden für jeden Teller nach derselben Regel berechnet, egal wer ihn gemacht hat; es gibt keinen eigenen Abzug für Automatik. Offen ist, ob „gleich" heißt: nach derselben Regel aus der Qualität des Tellers (dann bringt ein schlechterer Teller entsprechend weniger), oder immer gleich viel, unabhängig von der Qualität. Betrifft erst Phase 2 (B-059), Sprint 1 nicht. Der game-designer zieht das Design-Dokument nach der Antwort nach.

### E-020 · 2026-12-31 · Antwort
> Nee FPS brauchen wir nicht messen

- Status: erledigt
- Daraus wurde: B-051 abgelehnt; Urteil beim Anspielen statt Messung in B-009; B-002, B-052 und Roadmap-Regeln angepasst
- Anmerkung: Antwort auf die Frage des Leads, ob die vom architekt empfohlene Bildraten-Anzeige (Vorschlag B-051) in Sprint 1 mit hinein soll. Abgelehnt. Ob das Spiel am Handy flüssig läuft, beurteilt der Stakeholder beim Anspielen nach seinem Eindruck.

### E-019 · 2026-12-31 · Wunsch
> Gästewünsche ist ne coole Idee, für später. Vielleicht um schnell einmalig paar $ zu verdienen

- Status: eingeplant
- Daraus wurde: B-072 (später, ohne Phase); Roadmap-Tabelle
- Anmerkung: Bezieht sich auf die Idee des game-designer (Design-Dokument, Abschnitt 7): Ein Gast wünscht sich etwas für den Laden, wer es erfüllt, bekommt einmalig etwas dafür. Der Stakeholder will sie für später behalten, als schnellen einmaligen kleinen Verdienst. Der Zweck „Einkommen für reine Planer" ist mit E-018 entfallen. Ausgearbeitet wird sie erst, wenn ihre Phase ansteht.

### E-018 · 2026-12-31 · Feedback
> Nee so war das mit den zwei Spielweisen nicht gemeint. Früher oder später musst du planen weil dein Restaurant am Anfang nur ne Theke mit 2 hockern ist. Umgekehrt muss der Planer auch irgendwann Geld als Chef verdienen, richtig

- Status: eingeplant
- Daraus wurde: Zwei Hocker zu Beginn: B-005, B-015, B-016, B-018, B-060 bis B-062; weitere Hocker: B-069, Tische: B-073 (Vorschlag); Geld aus der Arbeit als Chef: B-039, B-059; Roadmap (ein Spiel, zwei Seiten; Phase 2 schließt den Kreis)
- Anmerkung: Korrektur zur Zusammenfassung der neuen Vision durch den Lead („Beides ist vollwertig", dazu der Gedanke des game-designer, ein reiner Planer brauche ein eigenes Einkommen). So liest es der Lead: (1) Es sind nicht zwei getrennte Wege durch das Spiel. Sushi-Machen und Planen greifen ineinander, keiner kommt um den anderen Teil herum; Spieler können nur den Schwerpunkt unterschiedlich setzen. (2) Neu und konkret: Das Restaurant beginnt als Theke mit zwei Hockern. Das Design-Dokument sieht bisher drei Plätze vor. (3) Geld kommt aus der Arbeit als Chef, auch für Spieler, die lieber planen. Ein eigenes Einkommen für reine Planer (Vorschlag „Gästewünsche") ist damit nicht nötig.

### E-017 · 2026-12-31 · Wunsch
> Bitte nochmal eine letzte Plan runde mit den Planenden rollen um zu schauen ob alles stimmig ist. Mit gefällt die Idee und deine Vision aber schon richtig gut

- Status: erledigt
- Daraus wurde: Planrunde durchgeführt: Vision und Design-Dokument (game-designer), Entscheidungen 0007 bis 0010 (architekt), Roadmap und Backlog mit Sprint 1 (product-owner)
- Anmerkung: Auftrag an das Team, kein Wunsch zum Spielinhalt. Der Lead setzt dafür nacheinander game-designer, architekt und product-owner ein: erst E-015 und E-016 in Vision und Design-Dokument einarbeiten, dann Architektur und Entscheidungen dagegen prüfen, zuletzt Roadmap und Backlog abgleichen. Ergebnis ist ein Bericht an den Stakeholder, was unstimmig war, was bereinigt ist und was offen bleibt.
  **Ergebnis der Planrunde (Lead, 2026-12-31):** Die Technik trägt die Richtung. Bereinigt: „60 Prozent Nahansicht", zwei Regeln, die Helfer ausschlossen, fehlende Tiergäste und Lichtstimmung in Vision und Design-Dokument, drei Plätze statt zwei Hocker, der alte Sparplan für die Grafik (ersetzt durch Entscheidung 0007), fest verdrahtete drei Plätze im Spielstand (B-062), veralteter Stand von Entscheidung 0005, zwei Lücken in der Rollenübersicht (FA-003). Sprint 1 ist neu geschnitten (Theke mit zwei Hockern aufs Handy), der Lachsschnitt folgt in Sprint 2.
  **Noch offen, von der zuständigen Rolle beim nächsten Einsatz mitzunehmen:** (1) architekt: `docs/architektur.md` nennt noch die gemessene Bildrate am Handy, das widerspricht E-020. (2) technical-artist: In `docs/stilvorgabe.md` stimmen nach B-003 der Satz „Jede Farbe kostet Zeichenaufrufe" und die Messwerte der Referenzszene nicht mehr. (3) game-designer: Ertrag der Automatik nach E-021 neu fassen, sobald die Rückfrage beantwortet ist; bei der Idee „Gästewünsche" E-019 nachtragen; festlegen, welche Tierart sich setzt (Kriterium in B-061). (4) product-owner: B-059 an E-021 und E-022 angleichen (die Rückfrage aus E-021 ist mit E-022 beantwortet). (5) Nachtrag vom selben Tag: GitHub Pages ist bereits aktiv, GitHub hat den Zweig `gh-pages` von selbst veröffentlicht; Startseite und Manifest werden unter `https://deryogi.github.io/Cozy-Sushi/` ausgeliefert. Der Stakeholder muss nichts einschalten. Nachzuziehen: Stand in `docs/entscheidungen/0005-weg-aufs-handy.md` (architekt) und der offene Punkt „Pages einschalten" in B-002 (product-owner).

### E-016 · 2026-12-31 · Antwort
Antworten auf die drei Rückfragen des Leads zu E-015. Frage jeweils davor, die Antwort im Wortlaut.

1. Kostet Personal einmalig beim Einstellen oder laufend Lohn? In der Vision steht „keine Miete, keine Löhne", das hattest du bestätigt. Laufender Lohn bringt Gelddruck ins Spiel.
   > Müssen wir später im balancing entscheiden aber würde sagen personal und Upgrades einmal kaufen ist entspannter
2. Was macht das Management für dich vollwertig: Preise festlegen, mehrere Restaurants, Konkurrenz? Und bleibt es dabei, dass man nicht pleitegehen kann?
   > Später mehrere Restaurants aber das ist endgame. Focus erstmal ganz lang auf einem Restaurant und das cozy richtig schön machen
3. Noch offen: Passt die Regel fürs volle Lager (nur kaufen, was hineinpasst, nichts geht verloren)?
   > Ja

- Status: eingeplant
- Daraus wurde: Einmalkauf: B-041, B-049; ein Restaurant, mehrere im Endgame: B-046, B-070; volles Lager: B-036; Roadmap
- Anmerkung: Damit ist die Richtungsänderung aus E-015 bestätigt und kann eingearbeitet werden. So liest es der Lead: (1) Personal und Upgrades werden einmal gekauft, endgültig entschieden wird im Balancing; „keine Löhne" bleibt damit vorerst gültig. (2) Lange Zeit ein einziges Restaurant, das richtig schön und cozy wird; mehrere Restaurants erst im Endgame. Zu Preisen, Konkurrenz und Pleite hat er nichts gesagt; es bleibt bei den bisherigen Annahmen des Teams (ohne Konkurrenz, ohne Pleite), Preise bleiben ein offener Vorschlag. (3) Die Regel für das volle Lager ist bestätigt.

### E-015 · 2026-12-31 · Richtungsänderung
> Ich will dass man nahtlos zwischen Management und cozy Sushi machen switchen kann. Finde langsam weiter machen und auch neuen Teller beginnen etc. Gut.
>
> Der Management part ist aber auch ein vollwertiges spiel. Manche Spieler focussieren sich mehr auf das cozy Sushi machen, andere wollen cozy restaurant planer a la pizza syndicate machen, das ist vereinbar und beißt sich nicht.
>
> Im Management modus kannst du personal einstellen die dann abläufe automatisieren. Das ist aber NIE so effizient wie selber machen. Personal ist sehr teuer, man muss sich gut überlegen wen man zuerst holt und selbst der 3 Sterne Chef spät im endgame is max. Halb so schnell wie man selbst und halb so gut. Andere rollen lassen sich auch mit Personal automatisieren
>
> Langfristig könnte man eine browser game Mechanik anpeilen: das Spiel läuft zB mit 10% oder 5% im Hintergrund wenn man nicht spielt und während man manager ist also das Spiel Aktiv ist laufen wenn man personal hat die Automatismen solange man das personal eingestellt hat. Aber alles automatische ist deutlich langsamer als selbst machen.
>
> Der sushi chef is vielleicht man selbst also der eigene Avatar und man levelt sich halt selbst hoch. Mit ihm als Personal also mit sich selbst startet man auch aber automatisch ist er eben ganz langsam und schlecht am Anfang

- Status: eingeplant
- Daraus wurde: Rückfragen beantwortet durch E-016. Nahtloser Wechsel: B-034; Chef: B-059; Personal: B-049; Planen: B-069, B-043, B-058 (Vorschlag); Hintergrundlauf: B-071 (nicht eingeplant); Vorbereitung im Fundament: B-062; Roadmap
- Anmerkung: Antwort auf die Vorschläge des game-designer zu E-012 und E-013 und zugleich neue Richtung. Einzelpunkte:
  1. Nahtloser Wechsel zwischen Management und Sushi-Machen.
  2. Antwort zu E-012: Der Chef macht langsam weiter, und zwar auch mit neuen Tellern. Der Vorschlag des game-designer sah vor, dass er keine neuen Teller beginnt.
  3. Der Management-Teil ist ein vollwertiges Spiel. Zwei Spielweisen stehen nebeneinander: cozy Sushi machen und cozy Restaurant-Planer nach Art von Pizza Syndicate.
  4. Personal automatisiert Abläufe, ist aber nie so gut wie selbst machen. Personal ist sehr teuer, die Reihenfolge der Einstellungen ist eine echte Entscheidung. Obergrenze: Selbst der Drei-Sterne-Chef spät im Spiel ist höchstens halb so schnell und halb so gut wie der Spieler. Auch andere Rollen lassen sich so automatisieren.
  5. Langfristig, als Möglichkeit genannt: Das Spiel läuft im Hintergrund mit etwa 5 bis 10 Prozent weiter, wenn man nicht spielt. Ist das Spiel aktiv und man ist im Management, laufen die Automatismen, solange Personal eingestellt ist. Alles Automatische ist deutlich langsamer als selbst machen.
  6. Als „vielleicht" genannt: Der Sushi-Chef ist der eigene Avatar und levelt hoch. Man startet mit sich selbst als erstem Personal, automatisch ist er anfangs sehr langsam und schlecht.
  
  Berührt die bestätigte Vision an diesen Stellen: „Kein Spiel, das sich von allein spielt", „es gibt keine Miete und keine Löhne" (in E-003 bestätigt), „Sushi-Machen bleibt Hauptsache" und der meiste Aufwand dort (E-010), Management-Vorschlag ohne Preise und mit einem Restaurant. Gebaut ist davon nichts. Rückfragen des Leads vom 2026-12-31, Antwort steht aus: (a) Kostet Personal einmalig beim Einstellen oder laufend Lohn? (b) Was macht das Management für ihn vollwertig, etwa Preise, mehrere Restaurants, Konkurrenz, und bleibt es dabei ohne Pleite? (c) Regel für das volle Lager aus E-008. Vision und Design-Dokument werden erst nach der Antwort umgestellt.

### E-014 · 2026-12-31 · Antwort
> Stückel das gut, muss nicht alles in Sprint 1, aber das ist die Richtung

- Status: erledigt
- Daraus wurde: Verteilung auf Phasen in Roadmap und Backlog; E-006 eingeplant (B-037, Phase 2); Laufband in Phase 4 (B-038)
- Anmerkung: Bezieht sich auf E-006 bis E-013. So liest es der Lead: (1) Die Wünsche geben die Richtung vor, das Team verteilt sie selbst auf Sprints und Phasen. (2) Das beantwortet die Rückfrage aus E-006: Reis kochen und Schneiden müssen nicht in die erste Version, das Team entscheidet den Zeitpunkt. (3) Es bestätigt die Richtungsänderung aus E-009: Serviert wird über die Theke, das Laufband kommt später; die Vision wird entsprechend angepasst. (4) Zu E-013 legt der game-designer einen konkreten Vorschlag vor, welche Teile des Managements gemeint sein können, statt abstrakt nachzufragen.

### E-013 · 2026-12-31 · Wunsch
> Und dann Restaurant management wie bei Pizza syndicate

- Status: eingeplant
- Daraus wurde: Rückfrage beantwortet durch E-015 und E-016. Planen wie bei Pizza Syndicate: B-034, B-069 (Phase 2), B-043 (Phase 3), B-049 (Phase 4a), B-046, B-038 (Phase 4b), B-070 (Endgame); Speisekarte und Einnahmen-Überblick: B-058 (Vorschlag); Roadmap
- Anmerkung: Kam direkt nach E-012. Berührt die bestätigte Vision: Dort übernimmt das Team von Pizza Syndicate nur das Einrichten, ausdrücklich nicht Konkurrenzkampf und Geldsorgen, und das Spiel ist „keine Wirtschaftssimulation" (beides Annahmen des Teams). Rückfrage des Leads: Welche Teile des Managements sind gemeint, und sollen sie ebenfalls ohne Druck und ohne Scheitern bleiben? Dem Stakeholder am 2026-12-31 als Vorschlag des game-designer vorgelegt (Design-Dokument, Abschnitt 3): einrichten, Speisekarte, Helfer, Einnahmen ansehen, Umzug; ohne Preise, Konkurrenz, Kredite, Miete, Löhne, Pleite und mit nur einem Restaurant. Antwort steht aus. Ebenfalls vorgelegt und offen: der Chef-Vorschlag zu E-012 und die Regel für das volle Lager zu E-008. Hinweis für den game-designer beim nächsten Durchgang: Abschnitt 1 nennt „Einnahmen ansehen" schon in der Restaurant-Sicht (Phase 2), Abschnitt 3 führt den Einnahmen-Überblick als Management-Teil für Phase 4. Das muss mit der Antwort des Stakeholders stimmig gemacht werden.

### E-012 · 2026-12-31 · Wunsch
> Zwischendrin kann man immer aus der Sicht raus und vielleicht macht der sushi chef (man selbst) mit gaaaaaaanz langsamen tempo von allein weiter

- Status: eingeplant
- Daraus wurde: Jederzeit aus der Nahansicht: B-034 (Phase 2); langsames Weitermachen, mit E-015 bestätigt und erweitert: B-059 (Phase 2); Roadmap-Tabelle
- Anmerkung: Zwei Teile. (1) Jederzeit aus der Nahansicht heraus können: steht so schon im Design-Dokument für das volle Spiel. (2) Der Sushi-Chef macht sehr langsam von allein weiter: neu, vom Stakeholder als „vielleicht" genannt. Berührt die Vision („Kein Spiel, das sich von allein spielt"). Der game-designer soll vorschlagen, wie beides zusammenpasst.

### E-011 · 2026-12-31 · Wunsch
> Einkaufszettel schreiben, einkaufen, einräumen ist zum auflockern

- Status: eingeplant
- Daraus wurde: Einkaufszettel: B-057; Einkauf: B-035; Einräumen: B-048 (alle Phase 2); Großhandel-Minispiel: B-047 (Phase 4); Roadmap
- Anmerkung: Kam direkt nach E-010. Neu gegenüber E-003 und E-007: Einkaufszettel schreiben als eigener Schritt. Stellenwert: Auflockerung neben dem Sushi-Machen, nicht Hauptsache.

### E-010 · 2026-12-31 · Wunsch
> Das sushi machen muss sehr meditativ, akkurat, gut funktionierend und einfach cozy sein, da muss der meiste effort rein

- Status: eingeplant
- Daraus wurde: Roadmap-Regeln und Phasenziel 1; Reihenfolge B-024 bis B-026 direkt nach B-012; Kriterien in B-009, B-019, B-022, B-026; entschärfte Handgriffe: B-060 bis B-062
- Anmerkung: Vorgabe zur Gewichtung: Der meiste Aufwand des Teams gehört dem Sushi-Machen. Zu prüfen durch den product-owner gegen die Roadmap-Regel „In Phase 1 wird nichts poliert".

### E-009 · 2026-12-31 · Wunsch
> Focus liegt aber auf dem Sushi machen und wenn gäste servieren, man reicht es so über die Theke und die sitzen da. Running Sushi erst später, darüber kriegt man mehr Gäste im Restaurant unter

- Status: eingeplant
- Daraus wurde: Servieren über die Theke: B-015, B-018, B-019 (Phase 1); Laufband: B-038 (Phase 4); Roadmap
- Anmerkung: Berührt die bestätigte Vision: Dort nehmen Gäste Teller vom Laufband, und das Laufband gilt als Mittelpunkt des Raums (Annahme des Teams). Neu: Serviert wird über die Theke an sitzende Gäste. Das Laufband kommt erst später und dient dazu, mehr Gäste unterzubringen. In der Roadmap steht das Laufband bisher in Phase 2.

### E-008 · 2026-12-31 · Wunsch
> Am Anfang sollte man nicht so viel Platz haben für Zutaten, man muss später erst das Kühlhaus ausbauen

- Status: eingeplant
- Daraus wurde: Wenig Platz am Anfang: B-036 (Phase 2); Kühlhaus ausbauen: B-056 (Phase 4a (V), nach E-039); Roadmap-Tabelle
- Anmerkung: Kam direkt nach E-007. Zu prüfen durch den game-designer: Wenig Platz darf nach der Vision nichts kosten und nichts verfallen lassen (kein Druck, kein Scheitern).

### E-007 · 2026-12-31 · Wunsch
> Und einkäufe ins Kühlhaus räumen wäre cool bzw in die Vorräte, nicht alles muss ja gekühlt werden

- Status: eingeplant
- Daraus wurde: Kühlhaus und Vorräte als Lagerorte: B-036 (Phase 2); Einkäufe einräumen: B-048 (Phase 2, mit E-011 vorgezogen); Roadmap-Tabelle
- Anmerkung: Schließt an das Zutaten-Minispiel „Lieferung ins Lager räumen" aus E-003 an. Neu: zwei Lagerorte, Kühlhaus und Vorräte.

### E-006 · 2026-12-31 · Wunsch
> Du weißt wie man ausgibt richtig macht oder? Reis kochen, alles klein schneiden, dann nori Blatt hinlegen, Reis ausbreiten, Zutaten nach und nach, dann rollen, dann schneiden etc. Ich will den Vorgang realistisch haben, aber cozy, nicht hakelig oder kompliziert.

- Status: eingeplant
- Daraus wurde: Ablauf des Maki: B-020, B-022; nicht hakelig oder kompliziert: B-009, B-019, B-022; Reis kochen und klein schneiden: B-037 (Phase 2, Zeitpunkt nach E-014 vom Team bestimmt); Zutaten nach und nach bei weiteren Rezepten: B-042; entschärfte Handgriffe: B-060 bis B-062
- Anmerkung: „ausgibt" liest der Lead als Sushi beziehungsweise Maki (Autokorrektur), die genannten Schritte sind die eines Maki. Rückfrage des Leads, noch ohne Antwort: Sollen Reis kochen und Zutaten klein schneiden schon in die erste spielbare Version, oder reicht Phase 2? In der bestätigten Vision (E-003) liegen Reis und Gurkenstreifen in der ersten Version fertig bereit. Bis zur Antwort gilt Phase 2.

### E-005 · 2026-12-31 · Antwort
Antworten auf den Stilvorschlag des technical-artist (Bild `game/assets/referenz/stil-referenz.png`) und vier Fragen dazu. Frage jeweils davor, die Antwort im Wortlaut. Klärt auch die Rückfrage aus E-004.

1. Passt der Stil? Und bleibt es bei der Abendstimmung, oder lieber ein heller Laden am Tag?
   > Lass uns das an der Uhrzeit des Handys festmachen. Tagsüber hell, Abends Abendatmosphäre
2. Wer sitzt an der Theke: Menschen, Tiere oder gemischt? Im Bild ist je eins.
   > Tiere ist ne gute Idee!
3. Darf das Spiel unter einer öffentlichen Adresse stehen (voraussichtlich deryogi.github.io/Cozy-Sushi)? Wer sie kennt, kann mitspielen.
   > Ja
4. iPhone oder Android?
   > Android

- Status: eingeplant
- Daraus wurde: Stil bestätigt (Stilvorgabe, B-005); Lichtstimmung nach Uhrzeit des Handys: B-044, Roadmap Phase 3; Gäste sind Tiere: B-017, B-018; Veröffentlichung freigegeben (Entscheidung 0005): B-002; Android: B-009
- Anmerkung: So liest der Lead die Antworten und hat es dem Stakeholder so zurückgemeldet: (1) Der Stil passt, die Lichtstimmung richtet sich künftig nach der Uhrzeit des Handys, tagsüber hell, abends die Abendstimmung aus dem Bild. (2) Die Gäste sind Tiere, keine Menschen. (3) Das Ja gilt der öffentlichen Adresse, Entscheidung 0005 darf umgesetzt werden. (4) Getestet wird auf Android.

### E-004 · 2026-12-31 · Antwort
> 1. Okay
> 2. Android

- Status: erledigt
- Daraus wurde: Handy des Stakeholders ist Android (B-002, B-009); die offene Frage zum „Okay" ist durch E-005 geklärt
- Anmerkung: Die Antwort kam, nachdem der Lead zwei Nachrichten mit nummerierten Fragen geschickt hatte. Sie passt genau auf die frühere mit zwei Punkten (1. öffentliche Adresse über GitHub Pages, 2. iPhone oder Android), könnte aber auch der späteren mit vier Fragen gelten (1. Stil und Abendstimmung, 2. Gäste, 3. öffentliche Adresse, 4. iPhone oder Android). Sicher ist nur: Android. Wofür das „Okay" gilt, wird nachgefragt, weil davon die Veröffentlichung abhängt.

### E-003 · 2026-12-31 · Antwort
Antworten auf den Vision-Entwurf des game-designer und vier Rückfragen dazu. Frage jeweils davor, die Antwort im Wortlaut.

1. Passt die Vision so, samt der kleinen ersten Version? (Vorgelegt wurden die Kurzfassung der Vision und die Vorschläge: Hochformat, mit einer Hand spielbar, jederzeit unterbrechbar; Zutaten verderben nicht, keine Miete, keine Löhne; erste spielbare Version nur mit Sushi-Machen, Lachs-Nigiri und Gurken-Maki, Gästen mit Bestellungen und einer Anzeige, wie schön der Teller wurde.)
   > Ja, würde gern bisschen Zutaten management Einführen später, also mit Einkauf im Großhandel und vllt Lieferung ins Lager räumen, also verschiedene cozy Minispiele die befriedigend sind
2. Meinst du mit „ep bar" eine Erfahrungsleiste, die sich beim Sushi-Machen füllt und Neues freischaltet?
   > Ja genau
3. Soll dein Geschick zählen, also ein sauberer Schnitt einen schöneren Teller und mehr Geld bringen? Oder soll die Qualität nur von der Ausrüstung kommen?
   > Beides
4. Machst du immer jedes Sushi selbst, oder sollen später Helfer einen Teil übernehmen?
   > Später Dinge mit Personal automatisieren

- Status: eingeplant
- Daraus wurde: Vision bestätigt (Vision, Design-Dokument, Roadmap); Erfahrungsleiste: B-040; Geschick und Ausrüstung: B-013, B-041; Zutaten-Minispiele: B-047, B-048; Personal: B-049
- Anmerkung: Damit ist die Vision bestätigt (Kickoff Schritt 2.2). Neu gegenüber dem Entwurf: Zutaten-Management als mehrere cozy Minispiele (Einkauf im Großhandel, Lieferung ins Lager räumen) und Personal, das später Dinge automatisiert.

### E-002 · 2026-12-31 · Antwort
Antworten auf vier Rückfragen des Leads im Kickoff. Frage und angebotene Auswahl jeweils davor, die Antwort im Wortlaut.

1. Wo soll Cozy Sushi am Ende hauptsächlich gespielt werden? (Handy zuerst / PC zuerst / Beides gleichwertig)
   > Würde sagen nur Handy
2. Aus welcher Sicht spielt man Cozy Sushi? (Schräg von oben, ganzes Restaurant im Blick wie bei Pizza Syndicate / Nah an der Theke, man steht selbst am Schneidebrett / Mix aus beidem: Restaurant von oben, zum Sushi-Machen Nahansicht)
   > Mix aus beidem
3. Wie handfest soll das Sushi-Machen selbst sein? (Selbst Hand anlegen: schneiden, formen, rollen per Wischen und Tippen / Leichte Minispiele mit Timing / Zutaten kombinieren, der Rest läuft von selbst)
   > Selbst Hand anlegen
4. Was heißt cozy für dich: Wie viel Druck darf es im Restaurant geben? (Gar keiner: Gäste warten geduldig, man kann nicht scheitern / Sanfter Druck: langsamer Service kostet nur etwas Trinkgeld oder Ruf / Spürbar, aber fair: Stoßzeiten und Geldsorgen, Pleite ist möglich)
   > Gar keiner

- Status: erledigt
- Daraus wurde: Vision, Design-Dokument, Stilvorgabe, Architektur (nur Handy, zwei Sichten, selbst Hand anlegen, kein Druck); umgesetzt ab B-006, Restaurant-Sicht B-034
- Anmerkung: Antwort 1 ist eine eigene Formulierung des Stakeholders, strenger als die angebotene Auswahl: das Spiel ist nur fürs Handy gedacht.

### E-001 · 2026-12-31 · Wunsch
> Vorab für den Kickoff:
> - Grafik: Voxel-Stil oder bewusst grobe, "schlechte" Modelle gefallen mir als Richtung.
> - Ich arbeite oft vom Handy und möchte Builds dort anspielen können.
> - Spielidee: ein cozy Sushi building Spiel. Man betreibt ein Sushi Restaurant und macht sushi für die Kunden. Voxel Grafik aber detailliert, focus auf gute shader (Spiegelungen, glow und so). Man kann sein restaurant managen, auch später in große umziehbmen, einrichten wie bei Pizza Syndicate zB. Resourcen kaufen, im Kühlhaus lagern, schneiden und dann Reis und Sushi vorbereiten. Gäste kommen rein und bestellen. Running Sushi bedienen, also ein Restaurant management und zwischendrin im Haupt gameloop macht man sushi (mit ep bar, ewuip upgrades die sich auf Qualität auswirken etc.) cozy also nicht stressig. Frag mich was du noch wissen willst

- Status: eingeplant
- Daraus wurde: Vision, Design-Dokument, Stilvorgabe, Roadmap; Phase 1: B-001 bis B-033; spätere Teile: B-034 bis B-043, B-045, B-046
- Anmerkung: Erste Vorgabe zum Spiel, mit dem Auftrag zum Kickoff eingegangen. Rückfragen des Leads dazu stehen in E-002.
