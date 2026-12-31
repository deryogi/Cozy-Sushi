# Modellwahl

Jede Rolle läuft auf dem Modell, das zu ihrer Aufgabe passt. Faustregel:
Wo ein Fehler teuer ist und sich durch das ganze Projekt zieht, das stärkste Modell.
Wo viel nach klarer Vorgabe umgesetzt wird, das ausgewogene. Wo Routine abläuft, das schnelle.

Das Modell steht im Feld `model` der jeweiligen Rollendatei, die Gründlichkeit im Feld `effort`.

| Rolle | Modell | Effort | Begründung |
|---|---|---|---|
| Lead (Hauptsitzung) | Fable oder Opus | hoch | Plant, zerlegt und beurteilt die Arbeit aller anderen. Ein schwacher Lead macht das ganze Team schwach. Wird beim Start der Sitzung gewählt, nicht in einer Datei. |
| architekt | opus | high | Seltene, aber folgenreiche Entscheidungen. Fehler hier kosten später jeden Sprint. |
| game-designer | opus | high | Mechaniken müssen ineinandergreifen. Das verlangt Urteilsvermögen, nicht Fleiß. |
| spielspass-analyst | opus | high | Muss aus Messwerten Ursachen ableiten und Wichtiges von Rauschen trennen. |
| code-reviewer | opus | high | Soll finden, was der Entwickler übersehen hat, und sollte deshalb mindestens so stark sein wie er. |
| engine-entwickler | opus | high | Rendering, Voxel-Verwaltung und Performance sind die technisch schwierigsten Teile. |
| gameplay-entwickler | sonnet | high | Viel Umsetzung nach klarer Spezifikation. |
| technical-artist | sonnet | high | Viele Durchläufe aus Erzeugen, Ansehen, Korrigieren. Geschwindigkeit zählt. |
| ui-entwickler | sonnet | medium | Überschaubare Logik, klare Vorgaben aus der Stilvorgabe. |
| level-designer | sonnet | medium | Arbeitet innerhalb fester Schemata und Zielwerte. |
| product-owner | sonnet | medium | Strukturierte Textarbeit mit klarem Format. |
| qa-tester | sonnet | medium | Systematisches Abarbeiten, viele Werkzeugaufrufe. |
| build-release | haiku | low | Immer gleiche Routine. |

## Eskalation

Scheitert ein Agent zweimal an derselben Aufgabe, startet der Lead ihn einmal mit dem nächststärkeren Modell
(haiku, dann sonnet, dann opus, dann fable) und vermerkt das im Sprintbericht.
Braucht eine Rolle wiederholt die Eskalation, wird ihr Standardmodell hier und in der Rollendatei angehoben.

## Anpassen

Die Zuordnung ist ein Startwert. Nach einigen Sprints zeigen die Berichte, wo ein Modell zu schwach oder unnötig stark ist.
Modellnamen ändern sich mit der Zeit. Die Kurznamen (`haiku`, `sonnet`, `opus`, `fable`) zeigen jeweils auf die aktuelle Version.
