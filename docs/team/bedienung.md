# So arbeitest du mit dem Team

Du bist der Stakeholder: Du gibst Richtung und Feedback, das Team plant, baut, testet und liefert.
Du schreibst in normaler Sprache. Die Befehle unten sind Abkürzungen, keine Pflicht.

## Am Spiel arbeiten

| Befehl | Wann | Was passiert |
|---|---|---|
| `/kickoff` | Einmal am Anfang eines Projekts | Das Team klärt mit dir Spielidee, Stil, Plattform und Technik und füllt die Grunddokumente. |
| `/anweisung <Text>` | Jederzeit | Dein Wunsch oder Feedback wird festgehalten und vom Product Owner ins Backlog einsortiert. |
| `/sprint` | Wenn gebaut werden soll | Eine Arbeitsrunde: planen, bauen, prüfen, testen, Build liefern, Bericht schreiben. |
| `/status` | Jederzeit | Kurzer Überblick: Was ist fertig, was läuft, was wartet auf dich. |
| `/aufraeumen` | Etwa jeder 4. bis 5. Sprint | Kein neues Feature, stattdessen Code vereinfachen, Altlasten löschen, Doku nachziehen. |

Ohne Befehl geht es auch: „Die Gegner sind zu stark" wird wie `/anweisung` behandelt.

## An der Factory arbeiten

| Befehl | Wann | Was passiert |
|---|---|---|
| `/neues-projekt` | Einmal in einem neuen Repo | Das Repo bekommt eine eigene Kopie der Factory, aus der Vorlage oder aus einem anderen Projekt. |
| `/factory-rueckmelden` | Im Projekt, wenn sich etwas bewährt hat | Das Team merkt vor, was davon in die Vorlage könnte. Die Vorlage ändert sich dadurch noch nicht. |
| `/factory-uebernehmen` | Im Chat der Vorlage | Du nennst das Projekt, wir gehen die Vorschläge einzeln durch, und was du bestätigst, wird eine neue Version der Vorlage. |
| `/factory-aktualisieren` | Wenn die Vorlage besser geworden ist | Du siehst, was neu ist, und wählst aus, was dieses Projekt übernimmt. |

Du kannst auch direkt sagen, was sich am Team ändern soll: „Der Reviewer ist zu pingelig" oder „Wir brauchen jemanden für Musik".

## Ein neues Projekt starten

1. Auf GitHub im Vorlagen-Repo auf „Use this template" tippen und ein neues, privates Repo anlegen.
   Soll das Projekt von der Factory eines anderen Projekts starten, stattdessen ein leeres Repo anlegen.
2. Der Claude-GitHub-App Zugriff auf das neue Repo geben, falls sie nicht ohnehin auf alle Repos zugreifen darf.
3. Einen neuen Chat starten, das Repo nennen und sagen, wovon das Projekt starten soll. Das Team richtet es ein.
4. Kickoff.

Jedes Projekt läuft in seinem eigenen Chat, die Vorlage wird in einem eigenen Chat gepflegt. Mehrere Projekte parallel sind möglich, sie teilen sich aber dein Nutzungskontingent.

## Wo du was findest

| Pfad | Inhalt |
|---|---|
| `README.md` | Name und Stand des Projekts |
| `docs/vision.md` | Was das Spiel sein soll, in einer Seite |
| `docs/game-design.md` | Regeln, Mechaniken, Progression |
| `docs/stilvorgabe.md` | Aussehen und Klang |
| `docs/roadmap.md` | Die großen Etappen |
| `docs/backlog.md` | Alle Aufgaben, priorisiert |
| `docs/sprints/` | Ein Bericht pro Sprint |
| `docs/stakeholder/eingang.md` | Alles, was du reingegeben hast, im Wortlaut |
| `docs/team/` | Rollen, Modellwahl, Arbeitsregeln, diese Anleitung |
| `FACTORY.md` | Herkunft und Stand der Factory |

## Deine Aufgabe

Regelmäßig anspielen und sagen, was sich gut anfühlt und was nicht.
Das Team kann messen, ob ein Level schaffbar ist. Ob es Spaß macht, entscheidest du.
