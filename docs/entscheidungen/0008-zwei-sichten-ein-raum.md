# 0008 Zwei Sichten sind eine Szene mit einer bewegten Kamera

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: architekt

## Kontext

Der Spieler wechselt zwischen der Nahansicht an der Theke und der Sicht schräg von oben (E-012, E-015).
Das Design-Dokument verlangt 0,8 Sekunden Kamerafahrt ohne Ladebildschirm, denselben Raum, dieselben Gäste, denselben Teller.
Gebaut wird das in Phase 2. Es muss jetzt feststehen, weil Sprint 1 die Theke und ihre Kamera baut.

## Entscheidung

- Es gibt **eine** 3D-Szene und **eine** Kamera. Der Wechsel ist eine Kamerafahrt, kein Umschalten zwischen zwei Aufbauten.
- Der ganze Raum benutzt den Maßstab der Nahansicht: 1 Welteinheit = 1 %B auf der Arbeitsfläche. Die Theke steht am Ursprung.
- Welche Sicht gilt, ist Teil der Spielregeln, weil der Chef davon abhängt. Die Fahrt selbst ist nur Darstellung und gehört `ansicht`.
- Fingerorte in %B gehen nur in der Nahansicht als Geste an die Regeln. In der anderen Sicht und während der Fahrt bestimmt `ansicht`, was angetippt wurde.
- In jedem Bild ist höchstens **eine** Spiegelfläche sichtbar. Beim Verlassen der Nahansicht blendet die Spiegelung der Theke aus und wird dann abgeschaltet.

## Alternativen

- **Zwei Szenen, eine je Sicht:** Jede für sich sparsamer. Derselbe Gast und derselbe Teller stünden aber doppelt da und müssten abgeglichen werden. Der nahtlose Wechsel würde zum Überblenden.
- **Eigene Spiegelfläche für den Restaurantboden zusätzlich zur Theke:** Jede sichtbare Spiegelfläche zeichnet die Szene ein weiteres Mal.
- **Die Sicht nur in der Darstellung führen:** Dann wüssten die Regeln nicht, wann der Chef arbeitet.

## Folgen

- Kamerafahrt ohne Laden ist möglich, weil alle Modelle schon mit dem Spiel ausgeliefert werden.
- Während der Fahrt ist kurz beides zu sehen. Die Grenzen für das Handy gelten für die ganze Fahrt, nicht nur für Anfang und Ende.
- Der Schatten wird je Sicht neu ausgerichtet (`beleuchte`). Über dem ganzen Raum ist er gröber als an der Theke, weil die Schattenkarte gleich groß bleibt.
- Die Theke darf nicht als Kulisse gebaut werden, die nur von vorn stimmt. Eine Rückwand, die der oberen Sicht im Weg steht, muss sich einzeln ausblenden lassen.
- [0006](0006-spielregeln-ohne-bildschirm.md) verlangt eine feste Kamera. Das gilt weiter, solange der Finger ein Werkstück bearbeitet.
- Belegt aus dem Quelltext von three.js 0.188.0: Der `Reflector` zeichnet nur, wenn seine Fläche selbst gezeichnet wird. Unsichtbar kostet er nichts.
  Gemessen nach B-003: Ohne Spiegelfläche sinkt die Referenzszene von 51 auf 38 Aufrufe und von 34.924 auf 23.286 Dreiecke.
- **Nicht belegt:** ob die Fahrt auf dem Handy flüssig ist. Das zeigt sich erst in Phase 2.
- Überholt wäre die Entscheidung, wenn das Restaurant mit allen Räumen auch nach 0007 nicht mehr unter die Grenzen passt.
