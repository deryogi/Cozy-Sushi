---
name: factory-rueckmelden
description: Sammelt im Projekt die Änderungen an der eigenen Factory, die jedem Projekt nützen würden, und bereitet sie als Vorschläge für die Vorlage auf. Schreibt nichts in die Vorlage. Verwenden im Projekt, wenn der Stakeholder Verbesserungen für die Vorlage vormerken will, und als Vorschlag am Ende eines Aufräum-Sprints.
---

# Vorschläge für die Vorlage aufbereiten

Ziel: Eine saubere Liste von Vorschlägen, die der Stakeholder im Chat der Vorlage bespricht.
Dieser Ablauf läuft im Projekt und verändert die Vorlage nicht. Übernommen wird dort, mit `/factory-uebernehmen`.

## 1. Sammeln

1. Lies `docs/factory-aenderungen.md`. Kandidaten sind alle Einträge mit **für alle** und „Zurückgemeldet: nein".
2. Prüfe jeden Kandidaten kritisch: Würde die Änderung auch einem Spiel mit anderer Engine und anderem Genre nützen?
   Wenn nein, ändere die Markierung auf **nur hier** und begründe das im Eintrag.
3. Hat sich eine Änderung im Projekt noch nicht bewährt (jünger als ein Sprint, oder später wieder nachgebessert), stelle sie zurück.

Gibt es keine Kandidaten, sage das dem Stakeholder in einem Satz und beende den Ablauf.

## 2. Verallgemeinern

Ergänze bei jedem Kandidaten im Eintrag einen Punkt **Vorschlag für die Vorlage**: die Änderung so formuliert,
wie sie in der Vorlage stehen soll, ohne Namen des Spiels, ohne Engine-Befehle, ohne Pfade, die nur dieses Projekt hat.
Lässt sich eine Änderung nicht sinnvoll verallgemeinern, ist sie **nur hier**.

## 3. Vormerken

- Setze bei den aufbereiteten Einträgen „Zurückgemeldet: vorgeschlagen".
- Committen, pushen. Die Vorschläge müssen im Repo stehen, denn der Chat der Vorlage liest sie von dort.

## 4. Dem Stakeholder sagen

Eine kurze Liste ohne Fachjargon: was vorgeschlagen ist und welches Problem im Projekt der Anlass war.
Dazu der Hinweis, dass er die Vorschläge im Chat der Vorlage besprechen kann, mit dem Namen dieses Repos.

## Später: Ergebnis nachtragen

Wenn die Vorlage eine neue Version hat, steht in deren `docs/team/factory-versionen.md`, welche Vorschläge aus welchem Projekt
übernommen oder abgelehnt wurden. Trage das beim nächsten `/factory-aktualisieren` oder Aufräum-Sprint in den Einträgen nach:
„ja (Vorlage <Stand>)" oder „abgelehnt".

## Regeln

- Aus dem Projekt heraus wird die Vorlage nie verändert.
- Vorgeschlagen werden nur Factory-Dateien, nie Spielinhalte.
