# Sprint 002

- Datum: 2027-01-01
- Art: normal
- Version: v0.2.0
- Roadmap-Phase: 1 (Prototyp)

## Ziel

Du öffnest das Spiel, und Katze und Frosch hoppeln zur Tür herein und setzen sich direkt vor dir an den Tresen.

Der Auftritt ist reine Ansicht: kein Spielstand, noch keine Bestellung, kein Servieren.
Dazu die neue Theke (Fassung A aus E-033: Tür höher und weiter hinten, Boden, tiefer hängende Laternen) und zwei Kinderkrankheiten (dunkles Bild nach Kontextverlust, Symbol auf dem iPhone).

## Plan

Vom Stakeholder gestartet am 2027-01-01 („Abfahrt mit Sprint 2! Freue mich aufs Ergebnis"). Zuschnitt des product-owner nach E-032 bis E-037, Grundlage `docs/sprints/sprint-002-vorbereitung.md`.

| Eintrag | Rolle | Läuft parallel zu | Ergebnis |
|---|---|---|---|
| B-108 Schema: Zeiten und Orte für das Hereinhoppeln | architekt | B-074, B-099 | |
| B-109 Datendateien: Zeiten für das Hereinhoppeln | game-designer | B-074, B-099 | |
| B-074 Nach Verlust des Grafikkontexts bleibt das Bild dunkel | technical-artist | B-108, B-099 | |
| B-099 Auf dem iPhone zeigt der Startbildschirm unser Symbol statt eines „C" | ui-entwickler | B-108, B-074 | |
| B-100 Test: Die Seite nennt dem iPhone ein Symbol | qa-tester | B-108, B-074 | |
| B-077 Vorgaben für die Nahansicht: Tiefen und Höhen auf dem Bildschirm | architekt | B-101, B-110 | |
| B-101 Die Gäste sitzen direkt am Tresen | technical-artist | B-110, B-112 | |
| B-105 Die Szene nennt Eingang und Absprungpunkte, die Tiere stehen nicht mehr fest darin | technical-artist | B-110, B-112 | |
| B-110 Ansicht: Katze und Frosch hoppeln herein und setzen sich | gameplay-entwickler | B-101, B-105, B-112 | |
| B-112 Test: Der Auftritt rechnet richtig, die Gäste stehen nicht mehr fest in der Szene | qa-tester | B-101, B-105, B-110 | |
| B-111 Die Zeit läuft ins Bild, und der Bild-Befehl kennt `--zeit` | engine-entwickler | B-102 | |
| B-102 Das Spiegelbild bleibt am Gast, am Tresen und in Bewegung | technical-artist | B-111 | |
| B-113 Test: Der Auftritt ist im fertigen Spiel zu sehen | qa-tester | – | |
| B-098 Die Version aus Sprint 2 auch auf dem iPhone ansehen lassen | build-release | – | |

So wird gearbeitet:

- **Eigene Arbeitskopien:** Jede Gruppe entsteht in einer eigenen Arbeitskopie (vom Lead von Hand angelegt, `git worktree`) und kommt erst nach der Freigabe des code-reviewer in den Hauptzweig.
- **Zusammen übernommen werden:** B-108 mit B-109 (neue Pflichtfelder lassen sonst die Prüfung der Daten scheitern); B-099 mit B-100; B-101, B-105, B-110 und B-112 (sonst sitzen die Tiere doppelt oder gar nicht da).
- **Reihenfolge:** (1) B-108 mit B-109, B-074, B-099 mit B-100, danach B-077. (2) B-101 mit B-105, B-110, B-112. (3) B-111 und B-102. (4) B-113, Gesamttest, Veröffentlichung mit B-098.
- **Wird es eng,** rutscht zuerst B-077 nach Sprint 3, danach `--zeit` aus B-111. B-102 wird nicht gestrichen.

## Laufende Notizen des Leads

Wird am Sprintende in Bericht und Backlog überführt.

- **Vor dem Start:** Arbeitsstand sauber, `pruefen` im Hauptzweig grün (92 schnelle Tests, Build, 11 Browsertests). Sprints seit dem letzten Aufräum-Sprint: 1.
- **B-108 gebaut** (Zweig `b-108`, Commit `4975bf3`, Review steht aus). Neue Pflichtfelder unter `gaeste`: `ersterGastNach`, `eingangAbstand`, `hereinkommen`, `hinsetzen`, `schritt` (Sekunden, größer als 0; `hereinkommen` ist ein ganzes Vielfaches von `schritt`). Szene, beide freiwillig: `eingang` und `plaetze[].absprung`; mit `eingang` braucht jeder Platz einen `absprung`. Die Architektur hat den neuen Abschnitt „Auftritt der Gäste (Sprint 2)" mit der vereinbarten Schnittstelle (`kommen`, `auftritt`, `Haltung`, `zeigeAuftritt(sekunden)`). Bis B-109 ist der Zweig rot (vier Testdateien lesen `balancing.json`); mit Probewerten lief `pruefen` beim architekt grün (95 schnelle Tests, 11 Browsertests).
- **Vom architekt für B-105 (technical-artist):** Richtwerte `eingang` [0, −40, −170], `absprung` [±22, −40, −104], falls die Plätze bei z = −72 liegen (gerechnet, nicht im Bild geprüft). Katze und Frosch im selben Schritt aus `modelle` nehmen, sonst schlägt in `theke.test.ts` der Test „setzt jedes fest aufgestellte Tier auf den Hocker seiner Art" fehl. In `theke.test.ts` prüfen, dass die Punkte hinter Tür und Hocker und auf dem Boden liegen. **Türbreite:** Der Gast ist 32 breit, die geplante Tür samt Pfosten rund 40, das ist knapp.
- **Vom architekt für B-110 (gameplay-entwickler):** Weg als Bogen, der erst geradeaus führt (Stützpunkt bei x des Eingangs und z des Absprungs); auf gerader Linie ragt der Gast durch den Türpfosten. Den Bogen nach Weglänge teilen, dann rund 19 Einheiten je Schritt (Stilvorgabe: 14 bis 18). `stelleSzeneAuf` gibt weiter eine `Buehne` zurück, ergänzt um `zeigeAuftritt(sekunden)`.
- **Vom architekt für B-111 (engine-entwickler):** `main.ts` zählt die Sekunden der Bildschleife und ruft `zeigeAuftritt` vor jedem `zeichne()` auf, auch vor dem allerersten, sonst blitzen kurz sitzende Gäste auf. `--zeit 0` ist eine gültige Angabe und nicht dasselbe wie keine.
- **B-109 eingetragen** (Zweig `b-108`, Commit `f0f4242`): die fünf Werte 0,5 / 1 / 2 / 0,5 / 0,5. Katze tritt bei 0,5 s ein und sitzt bei 3 s, Frosch tritt bei 1,5 s ein und sitzt bei 4 s, wie in Design 2.7. Der game-designer hat kein Werkzeug für Befehle; `pruefen` und den Commit hat der Lead ausgeführt: grün, 95 schnelle Tests, Build, 11 Browsertests. B-108 und B-109 liegen beim code-reviewer.
- **B-099 gebaut** (Zweig `b-099`, Commit `fde75ec`, B-100 und Review stehen aus): eine Zeile in `game/index.html`, `<link rel="apple-touch-icon" href="./symbol-192.png" />`. `pruefen` beim ui-entwickler grün; in `game/dist/` liegt die Datei bytegleich.
- **Zweifel des ui-entwicklers an der Ursache des „C" (nachgeschlagen, nicht belegt):** Seit Safari 15.4 nimmt das iPhone ohne diesen Verweis die Manifest-Symbole mit `purpose: any`, die es bei uns gibt; das „C" hätte also nicht erscheinen dürfen. Mehrere Berichte (ein Blog, fremde Pull Requests, nichts von Apple) beschreiben für frühe Stände von iOS 27 einen Fehler, bei dem „Zum Home-Bildschirm" weder Manifest-Symbol noch `apple-touch-icon` lädt und den Anfangsbuchstaben zeigt; behoben angeblich mit 27.2. Die iOS-Version der Playtesterin ist unbekannt. **Folge:** Der Verweis allein hilft dort womöglich nicht. Eine Datei in 180 × 180 ist nicht nötig und änderte daran nichts.
- **Ausweichlösung, nicht eingebaut:** das Symbol als `data:`-Adresse in die Seite einbetten (`href="./assets/symbol/symbol-192.png?inline"`, in einer Wegwerfkopie gebaut, bytegleich eingebettet); `index.html` wächst von 0,8 auf 33,5 kB (gepackt 0,4 auf 25 kB). Entscheidung des Leads: zuerst den Stakeholder nach der iOS-Version fragen und den Verweis ausliefern; bleibt das „C", wird die Einbettung ein eigener Eintrag. B-100 soll, wenn es leicht geht, auch eine `data:`-Adresse auswerten können.
- **Für die Anleitung nach der Veröffentlichung (B-099, B-098):** auf dem iPhone das alte „C" entfernen, die Seite in Safari neu laden (unten rechts muss die neue Version stehen), über Teilen → „Zum Home-Bildschirm" neu ablegen; iOS-Version unter Einstellungen → Allgemein → Info nachsehen.
- **Für den product-owner, vor B-112:** Die Stilvorgabe erlaubt beim Landen genau 10 % Stauchung, B-112 verlangt „unter 10 %", B-110 „höchstens 10 %". Empfehlung des architekt: „höchstens 10 %" für alle.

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
