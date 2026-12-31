# Sprint 001

- Datum: 2026-12-31
- Art: normal
- Version: v0.1.0
- Roadmap-Phase: 1 (Prototyp)

## Ziel

Du öffnest die neue Sushi-Theke mit zwei Hockern auf deinem Android-Handy und sagst uns, ob dir das Bild dort gefällt.

In diesem Stand bewegt sich noch nichts. Ob es flüssig läuft, beurteilt der Stakeholder ab Sprint 2 (E-020).
Am Arbeitsplatz belegt der Bild-Befehl, dass die Szene sparsam genug ist.

## Plan

Vom Stakeholder gestartet am 2026-12-31 („Ja, Sprint 1 starten!"). Zuschnitt des product-owner aus der Planrunde.

| Eintrag | Rolle | Läuft parallel zu | Ergebnis |
|---|---|---|---|
| B-060 Schema für die neue Theke und die entschärften Handgriffe | architekt | B-062, B-004, B-064 | |
| B-062 Spielstand für beliebig viele Hocker und die neuen Handgriffe | gameplay-entwickler | B-060, B-004, B-064 | |
| B-004 Schneidebrett oder Lack | game-designer | B-060, B-062, B-064 | |
| B-064 Ein gemeinsames Material für alle Voxel | technical-artist | B-060, B-062, B-004 | |
| B-061 Datendateien nachziehen | game-designer | B-063 | |
| B-063 Palette: Glanzwölbung je Farbe | technical-artist | B-061 | |
| B-003 Die Theke braucht weniger Rechenleistung | engine-entwickler | – | |
| B-065 Altes Material je Farbe entfernen | technical-artist | – | |
| B-005 Arbeits-Theke mit zwei Hockern, Lachsblock und Messer | technical-artist | – | |
| B-001 Startbild ist die Sushi-Theke im Hochformat | engine-entwickler | – | |
| B-002 Die Theke aufs Handy bringen | build-release | – | |

So wird gearbeitet:

- **Eigene Arbeitskopien:** B-060, B-062, B-003 und B-001 entstehen in eigenen Arbeitskopien und kommen erst nach der Freigabe des code-reviewer in den Hauptzweig.
- **B-060 und B-061 zusammen:** Der game-designer zieht die Datendateien in der Arbeitskopie von B-060 nach. Beide werden gemeinsam geprüft und übernommen, damit der Hauptzweig nie auf halbem Stand steht.
- **Ausnahme vom Dateibereich, nur für B-003:** Der engine-entwickler darf `game/src/ansicht/szene.ts` anfassen (Bereich des gameplay-entwicklers), weil der Umbau sonst nicht in einem Zug geht.
- **Mitzunehmen aus der Planrunde** (Eingang, E-017): Der game-designer fasst mit B-004 auch den Ertrag der Automatik neu (E-021, E-022), trägt E-019 bei den Gästewünschen nach und legt fest, welches Tier sich wann setzt. Der architekt berichtigt mit B-060 den Satz zur Bildrate in der Architektur (E-020) und den Stand von Entscheidung 0005 (GitHub Pages ist aktiv). Der technical-artist zieht mit B-005 die Stilvorgabe nach (Zeichenaufrufe je Farbe, Messwerte).

## Ergebnis

**Erreicht:**

**Nicht erreicht, und warum:**

## Prüfung

- Review:
- QA:
- Spielspaß-Analyse: nicht vorgesehen, in diesem Sprint kommt keine Mechanik dazu.

## Für den Stakeholder

- **Neu im Spiel:**
- **So startest du den Build:**
- **Achte beim Anspielen auf:**
- **Offene Fragen an dich:**

## Für das Team

- Modell-Eskalationen:
- Was gut lief:
- Was gebremst hat:
- Daraus folgende Regeländerung:
