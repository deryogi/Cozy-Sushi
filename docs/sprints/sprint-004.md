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
- B-144 Vertrag (architekt, `a6aed3a`, `dfddf75`; Entscheidung 0013): Spielstand mit `zutatenreihe`, `geholt`, `regalOffen`, `bekannteZutaten`; `durchgang.sushi` steht sofort fest, `rezept` null bis zum Belag; neue Lagen `regalAuf`, `regal`, `regalZu`, `geholt`, `nachruecken`, `faechern`, `eingeraeumt`, `ablageHerein`; `knoepfe` entfällt. 88 Schema-Tests grün. Rechnung: linke Schüsselkante 11 bis 12 Bildpunkte vom Rand, in der Zurück-Zone von Android (**Frage an den Stakeholder am Probierstand:** Geht beim Ziehen aus den linken Schüsseln manchmal das Spiel zu oder eine Seite zurück?). Offen fürs Design vor der vierten Zutat: Was geschieht beim Holen, wenn alle Schüsseln belegt sind? Die Architektur wuchs auf 894 Zeilen: Teilen beim Aufräumen.
- B-145 Daten (game-designer, im Sammelzweig): Schüsseln auf x = −35 (Kante 22 bis 23 Bildpunkte vom Rand; Reserve: 16 breit auf x = −34). `gurken-maki.json` gelöscht.
- E-053: Der Stakeholder hat die drei Vorschläge bestätigt (Schnitt ohne Note, Regal, sieben Striche bis zum Probierstand).
- B-149 Oberfläche (ui-entwickler, `2da7db2`, zusammengeführt): Knopf weg, `erzeugeOberflaeche(oberflaeche)` ohne `melde`; Blüten über dem Teller, Name jetzt **unter** dem Teller (Abweichung von Design 2.6, verdeckt weder Lachs noch Rand → game-designer nachziehen). 14 Tests der ui grün in einer Wegwerfkopie, im Sammelzweig nach dem Zusammenführen wiederholen.
- Gestartet, gleichzeitig: B-146 Regeln, B-147 Ansicht (zwei gameplay-entwickler), B-148 Modelle, B-150 Teil 1 (main.ts, „Inhalte prüfen").

## Ergebnis

## Für den Stakeholder

## Für das Team
