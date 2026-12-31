# Architektur

> **Noch nicht ausgefüllt.** Gepflegt vom architekt. Beschreibt den tatsächlichen technischen Aufbau.
> Die Begründungen stehen in `docs/entscheidungen/`, hier steht, was gilt.

## Technik

| Was | Wahl | Entscheidung |
|---|---|---|
| Engine / Framework | | |
| Sprache | | |
| Testwerkzeug | | |
| Build | | |

## Befehle

Alle Befehle laufen per Kommandozeile ohne Bildschirm.

| Zweck | Befehl |
|---|---|
| Abhängigkeiten installieren | |
| Tests ausführen | |
| Spiel lokal starten | |
| Build erzeugen | |
| Modell oder Szene als Bild rendern | |
| Level prüfen | |

## Module und Dateibereiche

Standardaufteilung, bis der Architekt sie im Kickoff bestätigt oder ändert.
Jeder Bereich gehört genau einer Rolle.

| Bereich | Pfad | Rolle | Darf abhängen von |
|---|---|---|---|
| Engine | `game/src/engine/` | engine-entwickler | nichts |
| Gameplay | `game/src/gameplay/` | gameplay-entwickler | Engine |
| UI | `game/src/ui/` | ui-entwickler | Engine, Gameplay (nur lesend) |
| Level | `game/content/levels/` | level-designer | Schemata |
| Balancing-Daten | `game/content/balancing/` | game-designer | Schemata |
| Grafik | `game/assets/` | technical-artist | Schemata |
| Werkzeuge | `game/tools/` | engine-entwickler | Engine |
| Analyse | `game/tools/analyse/` | spielspass-analyst | Gameplay |
| Übergreifende Tests | `game/tests/` | qa-tester | alles |

## Öffentliche Schnittstellen

Pro Modul: was andere Bereiche benutzen dürfen.

## Datenschemata

Aufbau der Datendateien für Level, Gegner, Gegenstände, Balancing, Modelle, Texte.

## Spielstände

Format, Versionierung, Umgang mit alten Spielständen nach Änderungen.
