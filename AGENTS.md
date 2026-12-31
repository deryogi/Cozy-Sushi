# Hinweise für KI-Agenten

Dieses Repo wird von einem KI-Agententeam bearbeitet. Die Arbeitsregeln stehen in `CLAUDE.md` und gelten
für jedes Werkzeug und jedes Konto, das hier arbeitet, auch wenn es nicht Claude ist. Lies sie zuerst.

## Wenn dein Werkzeug die Rollen nicht selbst starten kann

Die Rollen in `.claude/agents/` und die Abläufe in `.claude/skills/` sind gewöhnliche Textdateien mit Kopfdaten.
Kann dein Werkzeug sie nicht als eigene Subagenten oder Befehle ausführen, arbeite so:

- **Ablauf:** Öffne die passende Datei `.claude/skills/<name>/SKILL.md` und folge ihr Schritt für Schritt.
- **Rolle:** Wo der Ablauf eine Rolle nennt, lies `.claude/agents/<rolle>.md` und erledige die Aufgabe nach deren Vorgaben,
  eine Rolle nach der anderen. Halte dich an den Dateibereich der Rolle.
- **Review:** Prüfe eine Änderung nie im selben Zug, in dem du sie geschrieben hast. Schließe die Umsetzung ab,
  lies dann die Rollendatei des code-reviewer und prüfe den Diff, als sähest du ihn zum ersten Mal.
- **Modell:** Die Felder `model` und `effort` in den Rollendateien kannst du übergehen. Vermerke im Sprintbericht,
  mit welchem Werkzeug und Modell gearbeitet wurde.

## Übergabe zwischen Sitzungen, Konten und Werkzeugen

- Zu Beginn den neuesten Stand holen (`git pull`), am Ende alles committen und pushen. Nichts bleibt nur lokal.
- Es arbeitet immer nur eine Sitzung gleichzeitig an einem Projekt. Findest du uncommittete oder halbfertige Arbeit vor,
  kläre das mit dem Stakeholder, bevor du weitermachst.
- Alles Wissen gehört in die Dateien des Repos, nicht in den Chatverlauf oder ein werkzeugeigenes Gedächtnis.
  Die nächste Sitzung läuft vielleicht in einem anderen Werkzeug und sieht nur das Repo.
