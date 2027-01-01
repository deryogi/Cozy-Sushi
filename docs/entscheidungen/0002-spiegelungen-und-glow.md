# 0002 Verfahren für Spiegelungen und Glow

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: architekt

## Kontext

Spiegelungen und Glow sind die wichtigste Vorgabe zum Aussehen (E-001). Beides kann ein Handy leicht überlasten.
Die Verfahren müssen feststehen, bevor Stil und Modelle entstehen.

## Entscheidung

| Wirkung | Verfahren | Grenze |
|---|---|---|
| Glanz auf jedem Voxel | Umgebungsbild, beim Start einmal berechnet (`PMREMGenerator`), dazu `rauheit` und `metall` je Palettenfarbe | Zeigt eine gedachte Umgebung, nicht die Nachbargegenstände |
| Echte Spiegelung auf Theke oder Boden | `Reflector` als durchsichtige Lackschicht über der normal beleuchteten Fläche | Nur ebene Flächen. Zeichnet die Szene ein zweites Mal, darum höchstens eine je Szene, Bildgröße fest 512 × 1024 |
| Glow | `UnrealBloomPass`, wirkt auf alles, was heller als die Schwelle ist. Gesteuert über `leuchten` je Palettenfarbe | Wirkt auf das ganze Bild, nicht auf einzelne Gegenstände. Leuchten beleuchtet die Nachbarn nicht |
| Schatten | Ein Hauptlicht mit einer Schattenkarte, 1024 × 1024 | Nur ein Licht wirft Schatten |

Das Bild wird mit höchstens doppelter Pixeldichte und vierfacher Kantenglättung gezeichnet.
Die Farben wandelt `NeutralToneMapping` um, damit die Palette möglichst unverfälscht ankommt.

**Wenn es auf dem Handy ruckelt,** in dieser Reihenfolge sparen und nach jedem Schritt neu prüfen lassen:
Pixeldichte auf 1,5 senken, Kantenglättung der Spiegelung abschalten, Spiegelbild halbieren, Glow in halber Auflösung, Spiegelfläche weglassen.

## Alternativen

- **Spiegelungen aus dem fertigen Bild (`SSRPass`):** Träfe auch unebene Flächen. Kostet mehrere zusätzliche Durchläufe über das ganze Bild und zeigt nichts,
  was außerhalb des Bilds liegt. Für ein Handy zu teuer (Einschätzung, nicht gemessen).
- **Paket `postprocessing`:** Mehr Effekte in weniger Durchläufen. Lohnt erst, wenn mehrere Effekte dazukommen.
- **Glow als aufgemalte Lichtflecken:** Sehr billig, sieht aber nur aus einer Richtung richtig aus. Bleibt als letzte Sparstufe.

## Folgen

- Der technical-artist steuert Glanz und Glow allein über `game/assets/palette.json`, ohne Shader zu schreiben.
- Belegt ist, dass die Verfahren zusammen funktionieren (`belege/0001-start-hochformat.png`).
  **Nicht belegt ist die Geschwindigkeit auf einem Handy.** Hier rechnet nur der Prozessor, Zeiten sind nicht übertragbar.
  Der erste Build mit echter Szene muss deshalb früh aufs Handy des Stakeholders.

Ergänzt nach B-005 (2026-12-31), die Entscheidung bleibt:

- **Tiefer Spiegel:** Ein `Reflector` auf Höhe der Theke zeigt die Gäste nicht, weil sie zu weit hinten sitzen. Nach E-023 sollen sie sich aber im Lack spiegeln.
  In der Szene `theke` wird darum alles, was ganz hinter der Theke steht, nur für das Spiegelbild angehoben. Es bleibt bei einer Spiegelfläche und einem zusätzlichen Zeichendurchlauf.
  Das ist eine Übergangslösung. Bedienung und Fallen stehen in der [Architektur](../architektur.md), Abschnitt „Tiefer Spiegel".
- **Mehr Aufwand je Bildpunkt:** Die Lackschicht liest dort 25 statt 9 Bildproben und braucht in jedem Bild Verkleinerungsstufen des Spiegelbilds. Wie viel Zeit das auf dem Handy kostet, ist nicht belegt.
- **Zusätzliche Sparmöglichkeit:** Ruckelt es, lässt sich der tiefe Spiegel in der Szenendatei auf den gewöhnlichen zurückstellen. Die Gäste verschwinden dann aus dem Lack, das entscheidet der Stakeholder.
- **Nicht mehr alles steht in der Palette:** Lichtbahnen, Schimmer und Lampenflecken im Lack sind Werte im Shader der Lackschicht (`game/src/grafik/spiegelflaeche.ts`). Für Glanz und Glow der Modelle gilt der erste Punkt weiter.

Nachtrag 2027-01-01 (B-101), die Entscheidung bleibt: Die Gäste sitzen jetzt direkt am Tresen. Dort zeigt auch ein gewöhnlicher Spiegel ihre Köpfe, sie verschwinden beim Zurückstellen also nicht mehr aus dem Lack.
Es entfallen dann die Lichtbahnen und der Schimmer. Warum der tiefe Spiegel trotzdem bleibt, steht in der [Architektur](../architektur.md), Abschnitt „Tiefer Spiegel".

## Quellen

- https://threejs.org/docs/pages/Reflector.html
- https://threejs.org/docs/pages/UnrealBloomPass.html
- https://threejs.org/docs/pages/SSRPass.html
