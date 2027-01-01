# Sprint 5

- Gestartet: 2027-01-01, vom Stakeholder („Okay pfleg den ganzen Input der Diskussion ein, dann starten wir den Sprint wenn du bereit bist!", E-060)
- Version am Ende: 0.5.0, davor je Etappe ein Probierstand (`0.5.0-probe.N`)

## Ziel

**Etappe 1, Bedienen:** Katze und Frosch bestellen, du schiebst ihnen ihr Sushi hinüber, sie essen, zahlen mit Pfötchen und hoppeln satt hinaus, und neue Gäste kommen nach.

**Etappe 2, mehr Zutaten (nach dem Probierstand von Etappe 1 ausformuliert):** Gurke und Avocado mit ihren Maki-Sorten, Schüssel mit Deckel zurück ins Lager, Gäste wünschen bestimmte Sorten oder nur „Maki".

Direkt danach vorgeschlagen: Speichern und Laden (B-027, B-028) mit Teststufe 3.

## Testplan (FA-008)

Stufe 1: Tests des Entwicklers am Feature, sein eigener Blick, ein automatischer Komplettlauf vor jedem Probierstand; dann das Urteil des Stakeholders am Handy.

## Plan, Etappe 1 (ein Paket je Rolle)

| Paket | Rolle | Hängt ab von | Ergebnis |
|---|---|---|---|
| B-103 Vertrag | architekt | Design 2.7 | `233c011`, `0271c22`; Entscheidung 0015; `docs/architektur-bedienen.md` |
| B-104 Daten | game-designer | B-103 | |
| B-015 Regeln | gameplay-entwickler | B-103, B-104 | |
| B-018 Ansicht | gameplay-entwickler | B-103, B-104 | |
| B-140 Modelle | technical-artist | B-103 | |
| B-016 Geldanzeige | ui-entwickler | B-103, `bild-pfoetchen` | |
| B-019 Verbinden und Spieltest | engine-entwickler | alle | |

Sammelzweig `s5` (vom Stand `s4` mit den Lachsstreifen). Reihenfolge laut architekt: Daten; dann gleichzeitig der Faden in Regeln, Ansicht, Modellen, Oberfläche, Eingabe; zusammenführen; dann alle auffüllen; Spieltest.

## Laufende Notizen des Leads

- Design (game-designer, im Sammelzweig): Bestellung 2 bis 5 Stücke per Sprechblase; Schieberichtung entscheidet, wer das Stück bekommt; Essen 3 s je Stück; falsches Essen: 10 bis 30 %, Blockade 10 s (sein Urteil am Probierstand), Abwinken nach zwei, außer man säße sonst fest; Abkassieren per Tipp auf den Gast; Nigiri 40, Maki-Stück 10 Pfötchen; Trinkgeld aus Wünschen, Qualität, Zufall (keine Wartezeit, „cozy = kein Stress"); neuer Gast nach 5 bis 15 s.
- B-103 Vertrag: `plaetze[]` je Hocker (`leer`, `kommt`, `sitzt`, `zahlt`, `geht`), `geld`, Zufall als eine Zahl im Stand; Eingaben unverändert; Ereignisse `gastKommt`, `bestellt`, `gegeben`, `serviert`, `bedient`, `aufgegessen`, `winktAb`, `moechteZahlen`, `abkassiert`; Abkassier-Tipp zählt über der Arbeitsfläche nur auf einem Gast, der zahlen möchte. Nachzutragen: `docs/architektur-bedienen.md` in `docs/team/rollen.md` beim architekt.
- Gestartet: B-104 Daten, B-140 Modelle (zuerst `bild-pfoetchen`).

## Ergebnis

## Für den Stakeholder

## Für das Team
