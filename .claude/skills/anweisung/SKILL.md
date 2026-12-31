---
name: anweisung
description: Nimmt einen Wunsch, eine Idee oder Feedback des Stakeholders auf, hält es im Wortlaut fest und lässt es vom Product Owner ins Backlog einsortieren. Verwenden bei jeder inhaltlichen Nachricht des Stakeholders zum Spiel, auch ohne ausdrücklichen Befehl.
---

# Anweisung aufnehmen

## Ablauf

1. **Festhalten.** Trage die Nachricht im Wortlaut mit Datum und laufender Nummer oben in `docs/stakeholder/eingang.md` ein, Status „offen".
2. **Einordnen.** Bestimme die Art:
   - *Fehler:* Etwas funktioniert nicht wie vorgesehen.
   - *Feedback:* Etwas funktioniert, fühlt sich aber falsch an.
   - *Wunsch:* Etwas Neues.
   - *Richtungsänderung:* Widerspricht Vision, Design-Dokument oder einer protokollierten Entscheidung.
3. **Bei Richtungsänderung nachfragen.** Sage in ein, zwei Sätzen, was sich dadurch ändern würde und was schon Gebautes betroffen ist, und frage, ob das gewollt ist. Erst nach Bestätigung weiter.
4. **Fachlich vorbereiten, falls nötig.**
   - Feedback zum Spielgefühl oder neue Mechanik: **game-designer** zieht das Design-Dokument nach.
   - Wunsch zum Aussehen: **technical-artist** prüft gegen die Stilvorgabe.
   - Technisch weitreichender Wunsch: **architekt** schätzt die Auswirkungen.
5. **Einsortieren.** **product-owner** macht daraus Backlog-Einträge und setzt den Status im Eingang auf „eingeplant" mit den Backlog-IDs.
6. **Rückmelden.** Sage dem Stakeholder in zwei, drei Sätzen: was verstanden wurde, was daraus im Backlog wurde und wann es voraussichtlich drankommt. Frage, ob gleich ein Sprint starten soll, wenn es dringend wirkt.

## Regeln

- Hier wird nichts gebaut. Bauen passiert im Sprint.
- Mehrere Punkte in einer Nachricht werden einzeln nummeriert und einzeln einsortiert.
- Ein blockierender Fehler kommt an die Spitze des Backlogs.
