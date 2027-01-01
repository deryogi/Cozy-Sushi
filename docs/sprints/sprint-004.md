# Sprint 4

- Gestartet: 2027-01-01, vom Stakeholder („Jetzt Etappe 1 Sprint 4!", E-052)
- Version am Ende: 0.4.0, davor je Etappe ein Probierstand (`0.4.0-probe.N`)

## Ziel

**Etappe 1, Zutaten:** Du holst Lachs und Reis aus dem Lager, schneidest den Lachs mit dem Finger in Scheiben, füllst links deine Schüsseln und beginnst ein Nigiri, indem du den Reis nimmst. Der Knopf entfällt.

**Etappe 2, erstes Maki (nach dem Probierstand von Etappe 1 ausformuliert):** Nori hinlegen startet ein Lachs-Maki: Reis verteilen, Lachs einlegen, rollen, dreimal halbieren, 8 Stücke aufs Brettchen.

## Testplan (mit dem Stakeholder vereinbart, FA-008)

Stufe 1: Tests des Entwicklers am Feature, sein eigener Blick, ein automatischer Komplettlauf vor jedem Probierstand; dann das Urteil des Stakeholders am Handy. Reviews und Gesamttest nur, wenn seine Rückmeldung es nahelegt oder wir es gemeinsam beschließen.

## Plan, Etappe 1 (ein Paket je Rolle, FA-007)

| Paket | Rolle | Hängt ab von | Ergebnis |
|---|---|---|---|
| B-144 Vertrag | architekt | Design 2.9, 5 | |
| B-145 Daten | game-designer | B-144 | |
| B-146 Regeln (mit der Geste „Linie") | gameplay-entwickler | B-144, B-145 | |
| B-147 Ansicht | gameplay-entwickler | B-144 | |
| B-148 Modelle | technical-artist | B-144 (Namen) | |
| B-149 Oberfläche (Knopf ausbauen) | ui-entwickler | B-144 | |
| B-150 Verbinden und Spieltest | engine-entwickler | B-146, B-147, B-149 | |

Sammelzweig `s4`; der Hauptzweig bleibt bei v0.3.0 lauffähig, bis ein Probierstand grün ist. Etappe 1 zeigt noch keinen Nori-Platz und kein Nori im Regal (gehört zum Maki).

## Laufende Notizen des Leads

- Design (game-designer, `37adf2f`): Lager als Regal hinter einer Holztür rechts; Tipp holt eine Zutat vor den Chef; Lachs mit sieben Strichen in 8 Scheiben; drei Schüsseln links (Reis 20 Portionen, Lachs 16 Scheiben); Reis nehmen startet das Nigiri; es beginnt nur, was sich fertig machen lässt; Teller bleibt bei (0, 16), Ablage rückt auf (30, −24). Dem Stakeholder vorgelegt, drei Geschmacksfragen offen (Schnitt bewerten? Regal oder Raum? sieben Striche?); gebaut wird mit den Vorschlägen des Designers.
- Backlog (product-owner): von 1664 auf 274 Zeilen, Erledigtes in `docs/backlog-erledigt.md`; Pakete B-144 bis B-150, Etappe 2 B-082, B-151 bis B-154; nächste freie ID B-162.

## Ergebnis

## Für den Stakeholder

## Für das Team
