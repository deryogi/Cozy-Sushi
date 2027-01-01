# Sprint 003

- Datum: 2027-01-01
- Art: normal
- Version: v0.3.0
- Roadmap-Phase: 1 (Prototyp)

## Ziel

Du formst auf deinem Handy mit dem Finger dein erstes Lachs-Nigiri, bekommst Blüten und legst es rechts aufs Brettchen.

Das Nigiri hat vier Handgriffe und kein Schneiden: Reis formen, Lachs auflegen, andrücken, anrichten (E-042, E-043). Reis und Lachsscheibe liegen bereit. Fertiges Sushi bleibt vor dem Sushi-Chef liegen oder kommt auf eine kleine Ablage rechts mit einem Platz je Sorte (E-044, E-045). Ist alles belegt, geht nichts Neues; eine Regel zum Leeren gibt es nicht (E-046). Bestellt wird erst in Sprint 4. Dazu die Kinderkrankheit an der Tür (B-126).

## Plan

Vom Stakeholder gestartet am 2027-01-01 („Ja starte sprint 3!"). Grundlage: `docs/sprints/sprint-003-vorbereitung.md` und der Zuschnitt des product-owner im Backlog unter „Als Nächstes". Der Zuschnitt stammt von vor E-044 bis E-046 (Brett mit sechs Plätzen); game-designer und product-owner ziehen ihn gerade nach. Die Tabelle wird danach vervollständigt.

| Eintrag | Rolle | Läuft parallel zu | Ergebnis |
|---|---|---|---|
| B-134 Vorarbeit Design (Versatz, Reisstufen, Start eines Durchgangs), dazu E-044 bis E-046 im Design | game-designer | B-006, B-126 | |
| B-006 Das Spiel spürt den Finger | engine-entwickler | B-134, B-126 | |
| B-126 Die Gäste treten aus dem Dunkel der Tür, Zugabe B-127 | technical-artist | B-134, B-006 | |
| B-114 Schnittstellen und Schema | architekt | folgt auf B-134 | |
| B-115 Rezept ohne „Fisch schneiden" | game-designer | B-116 | |
| B-116 Spielstand auf Durchgang und Ablage | gameplay-entwickler | B-115 | |
| weitere Einträge | | nach dem Nachziehen des product-owner | |

So wird gearbeitet:

- **Eigene Arbeitskopien:** wie in Sprint 2, vom Lead von Hand angelegt (`git worktree add -b <zweig> /home/claude/wt/<zweig> main`), zusammengeführt wird mit `--no-ff` erst nach der Freigabe des code-reviewer.
- **Tests mit Browser nur nacheinander:** `flock /tmp/cozy-sushi-tests.lock npm --prefix game run pruefen` (FA-005).
- **Nichts bauen, was später zurückgebaut werden muss** (E-046). Das gilt auch für Zwischenstände.

## Laufende Notizen des Leads

- **Start:** Der Hauptzweig steht auf Version 0.2.0 plus Dokumenten; `pruefen` war auf dem Versions-Commit `b1cd2ba` grün (171 schnelle Tests, 13 Browsertests), seitdem sind nur Dokumente und das Changelog geändert. Zum Sprintbeginn läuft `pruefen` im Hauptzweig noch einmal. Seit dem Kickoff sind zwei Sprints gelaufen, ein Aufräum-Sprint steht noch nicht an.
- **Gleich gestartet, weil unabhängig vom Nachziehen:** B-006 (engine-entwickler, Arbeitskopie `/home/claude/wt/b-006`) und B-126 mit der Zugabe B-127 (technical-artist, `/home/claude/wt/b-126`). Der game-designer zieht E-044 bis E-046 im Design nach und erledigt im selben Durchgang B-134.
- **Vom Stakeholder vor dem Start entschieden:** Er spielt über das App-Symbol, nicht im Browser (E-044); die Korrektur fürs kurze Browser-Format (B-075) eilt nicht. Kleine Ablage rechts statt des Bretts mit sechs Plätzen, am Anfang 1 Nigiri und 1 Maki (die 8 Stücke einer geschnittenen Rolle), später aufwertbar (E-044, E-045). Ohne Gäste ist nach zwei Nigiri Schluss, und das nimmt er hin (E-046).

## Ergebnis

**Erreicht:**

**Nicht erreicht, und warum:**

## Prüfung

- Review:
- QA:
- Spielspaß-Analyse:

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
