# 0009 Chef und Personal laufen in denselben Spielregeln

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: architekt

## Kontext

Der Chef macht langsam weiter, wenn der Spieler die Theke verlässt. Personal arbeitet gleichzeitig mit dem Spieler (E-015).
Langfristig läuft das Spiel vielleicht mit 5 bis 10 Prozent weiter, während es geschlossen ist.
Gebaut wird das ab Phase 2. Der Aufbau der Regeln und des Spielstands entsteht aber jetzt.

## Entscheidung

- Alles Automatische läuft in `gameplay` über `Spiel.vergehen(sekunden)`, so wie heute schon die Gäste. Es täuscht keine Fingerbewegungen vor.
- `vergehen` ist **unabhängig von der Schrittweite**: Ein Schritt von 10 Sekunden ergibt dieselben Ereignisse in derselben Reihenfolge wie 100 Schritte von 0,1 Sekunden.
- Je fertigem Handgriff hält der Spielstand fest, **wer** ihn gemacht hat. In Phase 1 ist das immer der Spieler.
- Der eigene Zwischenstand des Spielers gehört nur ihm. Der Chef bekommt später daneben ein eigenes Feld für seine Arbeitszeit.
- Die Regeln kennen weiterhin keine Uhrzeit. Wie viel Zeit nach einer Abwesenheit gutgeschrieben wird, rechnet später `main.ts` aus und ruft `vergehen` auf.

## Alternativen

- **Der Chef als Bot, der Fingergesten schickt:** Spart Regeln, ist aber für Tempo und Güte schwer einzustellen und käme dem Finger des Spielers in die Quere.
- **Eigene, vereinfachte Rechnung für die Abwesenheit:** Schneller, aber eine zweite Fassung derselben Regeln, die auseinanderläuft.
- **Schon jetzt die Uhrzeit im Spielstand speichern:** Unnötig. Fehlt sie in einem alten Stand, wird einmal keine Abwesenheit gutgeschrieben. Nachrüsten kostet nichts.

## Folgen

- Bots und Tests können die Automatik ohne Bildschirm prüfen, auch die feste Obergrenze aus dem Design-Dokument.
- Die Deckelung auf 0,1 Sekunden in `game/src/engine/bildschleife.ts` bleibt richtig. Eine Gutschrift geht an ihr vorbei, einmal beim Öffnen.
- Eine Abwesenheit von 8 Stunden mit 10 Prozent sind 48 Minuten Spielzeit. Selbst in Schritten von 0,1 Sekunden wären das nur 28.800 Schritte.
- Nach einer Gutschrift bauen sich Ansicht und Oberfläche aus dem Stand neu auf, statt Tausende Ereignisse abzuspielen. Das müssen sie zum Laden ohnehin können.
- Offen für später: Bei geschlossenem Spiel soll der angefangene Teller des Spielers liegen bleiben, während der Chef andere macht. Dann braucht der Spielstand Platz für zwei Teller.
- Überholt wäre die Entscheidung, wenn das Spiel auf einem Server weiterlaufen soll.
