# 0006 Spielregeln kennen keinen Bildschirm, Zustand ist Spielstand

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: architekt

## Kontext

Drei Forderungen treffen dieselbe Stelle: Der Stand muss jederzeit gesichert sein, auch mitten im Handgriff (Design-Dokument 2.8).
Bots sollen das Spiel ohne Bildschirm durchspielen. Und mehrere Agenten sollen gleichzeitig an Regeln, 3D-Ansicht und Oberfläche arbeiten.

## Entscheidung

- `game/src/gameplay/` enthält nur Regeln. Es importiert weder three.js noch Browserfunktionen.
- Hinein gehen Eingaben und vergangene Sekunden, heraus kommen Ereignisse. Zeit und Zufall holt sich das Modul nie selbst.
- Der gesamte Zustand ist ein einfaches Objekt nach dem Schema `Spielstand`. Genau dieses Objekt wird gespeichert.
- Die 3D-Ansicht (`ansicht`) und die Oberfläche (`ui`) lesen den Zustand und reagieren auf Ereignisse. Sie ändern ihn nicht.
- Fingerorte kommen als %B der Arbeitsfläche an, wie im Design-Dokument. Sie werden aus Bildschirmpunkten berechnet, nicht aus der 3D-Szene.
- `game/tests/modulgrenzen.test.ts` prüft bei jedem Testlauf, wer wen importiert.

## Alternativen

- **Regeln direkt an den 3D-Objekten:** Anfangs schneller. Speichern mitten im Handgriff, Bots und getrenntes Arbeiten würden dann schwer.
- **Fertiges Entity-System oder Zustandsbibliothek:** Für einen Teller und drei Gäste unnötig.
- **Nur abgeschlossene Gesten übergeben:** Zu spät. Reis und Messer reagieren schon während der Bewegung.

## Folgen

- Gleicher Startwert und gleiche Eingaben ergeben immer dasselbe Spiel. Fehler lassen sich so genau nachstellen.
- Die Ansicht muss Gegenstände so aufstellen, dass sie auf dem Bildschirm dort liegen, wo die Regeln sie vermuten.
  Dafür ist die Kamera steil und fest zu halten. Das ist die heikelste Stelle der Aufteilung.
- Überholt wäre die Trennung, wenn eine Mechanik echte Physik braucht.
