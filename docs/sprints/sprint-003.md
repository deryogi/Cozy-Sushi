# Sprint 003

- Datum: 2027-01-01
- Art: normal
- Version: v0.3.0
- Roadmap-Phase: 1 (Prototyp)

## Ziel

Du formst auf deinem Handy mit dem Finger dein erstes Lachs-Nigiri, bekommst Blüten und legst es rechts aufs Brettchen.

Das Nigiri hat vier Handgriffe und kein Schneiden: Reis formen, Lachs auflegen, andrücken, anrichten (E-042, E-043). Reis und Lachsscheibe liegen bereit. Fertiges Sushi bleibt vor dem Sushi-Chef liegen oder kommt auf eine kleine Ablage rechts mit einem Platz je Sorte (E-044, E-045). Ist alles belegt, geht nichts Neues; eine Regel zum Leeren gibt es nicht (E-046). Bestellt wird erst in Sprint 4. Dazu die Kinderkrankheit an der Tür (B-126).

## Plan

Vom Stakeholder gestartet am 2027-01-01 („Ja starte sprint 3!"). Grundlage: `docs/sprints/sprint-003-vorbereitung.md`; Zuschnitt des product-owner nach E-042 bis E-046, im Backlog unter „In Arbeit".

| Eintrag | Rolle | Läuft parallel zu | Ergebnis |
|---|---|---|---|
| B-134 Vorarbeit Design (Versatz, Reisstufen, Start über den Knopf), dazu E-044 bis E-046 im Design | game-designer | B-006, B-126 | |
| B-006 Das Spiel spürt den Finger | engine-entwickler | B-114, B-126 | |
| B-126 Die Gäste treten aus dem Dunkel der Tür, mit B-127 (Fleck, Bauch) als Zugabe | technical-artist | B-006, B-114 | |
| B-114 Schema: Durchgang, Ablaufzeit, Platz vor dem Chef, Ablage | architekt | B-006, B-126 | |
| B-011 Modelle fürs Lachs-Nigiri | technical-artist | nach B-126 | |
| B-121 Kleines Brettchen als Ablage | technical-artist | nach B-011 | |
| B-135 Führungen und Hilfe-Hand | technical-artist | nach B-126 | |
| B-115 Datendateien: Nigiri ohne Schneiden, Ablage | game-designer | B-116 (nach B-114) | |
| B-116 Spielstand auf Durchgang und Ablage | gameplay-entwickler (Regeln) | B-115 | |
| B-010 Regeln: vier Handgriffe | gameplay-entwickler (Regeln) | B-008, B-120 | |
| B-013 Qualität berechnen | gameplay-entwickler (Regeln) | nach B-010, parallel zur Ansicht | |
| B-008 Nahansicht, Grundgerüst | gameplay-entwickler (Ansicht) | B-010 | |
| B-012 Ansicht: Reis formen bis Anrichten | gameplay-entwickler (Ansicht) | nach B-008, B-010, B-011, B-135 | |
| B-014 Blüten und Stufenname | ui-entwickler | nach B-013 | |
| B-120 Knopf „Nigiri machen" | ui-entwickler | nach B-116 | |
| B-024 Rückmeldung und Hilfe-Hand | gameplay-entwickler (Ansicht) | nach B-012 | |
| B-118 Regeln: Platz vor dem Chef und Ablage | gameplay-entwickler (Regeln) | nach B-013 | |
| B-119 Ansicht: Teller am Ruheplatz, Ablegen | gameplay-entwickler (Ansicht) | nach B-024, B-118, B-121 | |
| B-009 Nigiri machen ist am Handy spielbar | engine-entwickler | zum Schluss | |
| B-128 Dunkle statt weiße Fläche bei Kontextverlust (Zugabe) | technical-artist | nur wenn Luft ist | |

So wird gearbeitet:

- **Eigene Arbeitskopien:** wie in Sprint 2, vom Lead von Hand angelegt (`git worktree add -b <zweig> /home/claude/wt/<zweig> main`), zusammengeführt wird mit `--no-ff` erst nach der Freigabe des code-reviewer.
- **Tests mit Browser nur nacheinander:** `flock /tmp/cozy-sushi-tests.lock npm --prefix game run pruefen` (FA-005).
- **Nichts bauen, was später zurückgebaut werden muss** (E-046). Das gilt auch für Zwischenstände.
- **Zusammen übernommen werden:** B-114, B-115 und B-116 (das neue Schema, die Daten und der Spielstand passen nur zusammen).
- **Zwei Bauschritte, eine Auslieferung:** Erst die vier Handgriffe mit Knopf und Blüten, dann der Platz vor dem Chef mit dem Ablegen aufs Brettchen (B-118, B-121, B-119). Beides geht zusammen an den Stakeholder; allein geht der erste Schritt nur hinaus, wenn der zweite hängt.
- **Regeln und Ansicht bauen zwei gameplay-entwickler gleichzeitig,** in getrennten Ordnern; die Ansicht arbeitet gegen von Hand geschriebene Spielstände.
- **Wird es eng,** fällt in dieser Reihenfolge weg: (1) B-128, (2) die Zwischenstufen beim Reis, (3) der zweite Bauschritt als Ganzes, er rückt an den Anfang von Sprint 4. Nicht gestrichen: Knopf, Hilfe-Hand, Blüten, B-126. B-075 ist nicht mehr im Sprint (er spielt über das App-Symbol, E-044).

## Laufende Notizen des Leads

- **Start:** Der Hauptzweig steht auf Version 0.2.0 plus Dokumenten; `pruefen` war auf dem Versions-Commit `b1cd2ba` grün (171 schnelle Tests, 13 Browsertests), seitdem sind nur Dokumente und das Changelog geändert. Zum Sprintbeginn läuft `pruefen` im Hauptzweig noch einmal. Seit dem Kickoff sind zwei Sprints gelaufen, ein Aufräum-Sprint steht noch nicht an.
- **Gleich gestartet, weil unabhängig vom Nachziehen:** B-006 (engine-entwickler, Arbeitskopie `/home/claude/wt/b-006`) und B-126 mit der Zugabe B-127 (technical-artist, `/home/claude/wt/b-126`). Der game-designer zieht E-044 bis E-046 im Design nach und erledigt im selben Durchgang B-134.
- **Vom Stakeholder vor dem Start entschieden:** Er spielt über das App-Symbol, nicht im Browser (E-044); die Korrektur fürs kurze Browser-Format (B-075) eilt nicht. Kleine Ablage rechts statt des Bretts mit sechs Plätzen, am Anfang 1 Nigiri und 1 Maki (die 8 Stücke einer geschnittenen Rolle), später aufwertbar (E-044, E-045). Ohne Gäste ist nach zwei Nigiri Schluss, und das nimmt er hin (E-046).
- **`pruefen` im Hauptzweig zum Sprintbeginn:** grün in einem Durchgang (171 schnelle Tests, Typen, Inhalte, Build, 13 Browsertests).
- **Design nachgezogen und B-134 erledigt** (game-designer, `b8197de`; nur `docs/game-design.md` und `docs/vision.md`; alle Maße gerechnet, nicht am Bild oder Handy geprüft). Eine Tipp-Regel zum Leeren gibt es nicht (E-046).
  - **Die Regel in fünf Sätzen:** Du machst ein Sushi, und es bleibt vor dir liegen. Du gibst es gleich einem Gast, oder du legst es nach rechts auf das kleine Brettchen und machst das nächste. Auf dem Brettchen ist am Anfang Platz für ein Nigiri und für die 8 Stücke einer geschnittenen Rolle. Der Knopf für das nächste Sushi erscheint genau dort, wo dein fertiges lag, also erst, wenn der Platz frei ist. Ist beides belegt, geht es weiter, sobald ein Gast etwas abnimmt.
  - **Begriffe:** „Ablage" und „Platz vor dem Chef" sind neu; „Vorrat" meint jetzt alles, was fertig bereitliegt. Design 2.7 heißt „Ablage, Gäste und Bestellungen".
  - **Bildaufteilung (Design 5), Mitte und Größe in %B:** Ablage (30, −12), 32 × 30; Nigiri-Platz (30, −4), 14 × 7; Maki-Platz (30, −18), 27 × 13; Ruheplatz des Tellers (−14, −14), Durchmesser 44; Knopf „Nigiri machen" (−14, −5) und „Maki machen" (−14, −23), je 40 × 14.
  - **Vorschläge des game-designer (V):** Teller und Knöpfe teilen sich dieselbe Stelle, es gibt keinen gesperrten Knopf. Der Teller gleitet 1 Sekunde nach der letzten Blüte in 0,6 Sekunden zum Spieler (oben stehen später die Bestellkarten); die Blüten verblassen nach 1 Sekunde. Höchstens 20 %B neben der Mitte der Ablage losgelassen heißt ablegen, sonst heißen 12 %B nach oben servieren. Angebrochene Rolle: Neue Maki dürfen dazu, bis 8 Stücke daliegen. Der leere Maki-Platz ist in der Nigiri-Runde schon als Mulde zu sehen. Bestellungen bleiben bei 2 bis 4 Nigiri mit den festen ersten zwei (2 und 3); wird es zäh, ist „2 oder 3" die erste Stellschraube.
  - **B-134, Versatz:** Die Note folgt dem gemessenen Abstand, das Bild zeigt weniger, in der Richtung des Loslassens. N3: 0 / 2 / 4 %B (Sauber / Ordentlich / Eigenwillig). N4: Jeder gezählte Tipp rückt die Scheibe um ein Viertel zur Mitte, am Ende bleibt die Hälfte. N5: das ganze Nigiri 0 / 1 / 2 %B, es ragt höchstens rund 1 %B über den Tellerrand. Vor dem Chef bleibt es so; auf der Ablage und beim Gast liegt immer das gerade Modell `lachs-nigiri`. Der Spielstand speichert den Versatz mit Richtung.
  - **B-134, Reis:** vier Stufen, Wechsel bei 240, 480 und 720 Grad: 34 × 30, 34 × 25, 33 × 20, 32 × 16, alle 10 dick, Wechsel in 0,15 Sekunden. Ballen glatt, leicht uneben (3 bis 4 Körner stehen 1 %B vor) oder knubbelig (2 Beulen von 2 %B). Ohne Zwischenstufen bleibt Stufe 1 bis zum Schluss.
  - **B-134, Start:** immer über den Knopf, auch im Probierstand (V). Kein Selbststart.
  - **Zwei Befunde des game-designer:** Die Ablage wird in der Nigiri-Runde selten gebraucht, weil fast immer schon jemand wartet; ihren Nutzen hat sie erst mit dem Maki. Und mit dem Maki kann man sich festsetzen (zwei Nigiri liegen da, beide Gäste wollen nur noch Maki); im Design steht das als „noch zu lösen", über die Gäste, nicht durch Leeren (zu B-141, B-123).
  - **Folgen für den Zuschnitt:** Der Knopf (B-120) gehört in Stufe 1. Im Probierstand ohne Ablage gibt es je Öffnen nur ein Nigiri (dazu die App ganz schließen, ein App-Wechsel genügt nicht); ist Stufe 2 schnell fertig, besser beide Stufen zusammen geben, dann sind es zwei. Stufe 2: Brett und Modell werden kleiner, dafür kommt das Ablegen mit dem Finger dazu. Sprint 4: Das Schieben wird etwas größer (zwei Ausgangsorte) und sollte direkt folgen, weil man erst dann beliebig lange spielen kann.
  - **Vom game-designer für den product-owner:** Ziel von Sprint 3 und Sprint 7 („füllst dir ein Brett", „beiden Brettern") anpassen; Frage 3 an den Stakeholder ist mit E-046 beantwortet. B-114, B-116: Ablage mit Platz je Sorte, dazu „vor dem Chef" mit Qualität, Fassung und Versatz; der Vorschlag „nur Sorten mit Brett sind machbar" trägt nicht mehr, weil der Maki-Platz schon da ist. B-115: Lage und Plätze neu, Text „Brett ist voll" entfällt. B-009: Selbststart und verschwindender Teller entfallen. B-011, B-012: 2 Zwischenstufen, 3 Ballen, Versatz nach Design 2.3 und 2.4. B-118: je 1 Platz, selbst ablegen, „Tipp leert" streichen. B-119: Ablegen statt Hineingleiten, Teller an den Ruheplatz. B-120: neue Lage, nur bei freiem Platz, Abhängigkeit von B-118 prüfen. B-121: kleines Brettchen rechts, zwei Mulden. B-138, B-139: Schieben von zwei Orten, Entscheidung Ablage oder Gast. B-140: unverändert. B-103, B-104, B-141: Ablage statt Vorrat, die 16 Maki und das rechte Brett entfallen. Roadmap: „füllt den Vorrat" beim Chef; Aufwerten der Ablage als späterer Punkt.
  - **Für den architekt:** Vorratsbretter werden zur Ablage; die rund 159 Zeichenaufrufe bei vollem Vorrat neu rechnen, B-122 könnte kleiner werden oder entfallen. **Für den technical-artist:** Brettchen mit Mulden und neue Reismodelle; die kleinen Stücke brauchen eine Ausnahme von „`groesse` ist immer 1" oder eigene Modelle.
  - **Offene Frage an den Stakeholder, hält den Bau nicht auf:** Kann man das Brettchen schon im ersten Restaurant vergrößern, oder erst im nächsten?
- **Geplant (product-owner, `1274b90`):** E-044 bis E-046 sind eingeplant; neu gefasst B-114 bis B-116, B-118 bis B-121, B-138, B-139, B-141; neu B-142 (Ablage aufwerten, später) und B-143 (vor dem Maki darf niemand festsitzen, Lösung über die Gäste); B-134 erledigt. B-075 ist nicht mehr im Sprint (er spielt über das Symbol; vorgeschlagen für den ersten Aufräum-Sprint, spätestens vor Ende von Phase 1; dass die installierte App auf seinem Handy hoch genug ist, ist angenommen, nicht gemessen). B-120 hängt jetzt an B-116 statt B-118, damit der Knopf im ersten Bauschritt da ist (der architekt soll bestätigen, dass der Stand „vor dem Chef" dafür reicht). Die 2 bis 4 Nigiri in Sprint 4 sind als „nicht widersprochen, nicht ausdrücklich zugestimmt" vermerkt. Nächste freie ID B-144.
- **FA-006 (Lead):** Regel „Nichts zum Wegwerfen" unter „Code" in `docs/team/arbeitsregeln.md`, nach E-046; in `docs/factory-aenderungen.md` als „für alle" eingetragen, noch nicht zurückgemeldet.
- **B-114 gestartet** (architekt, Arbeitskopie `/home/claude/wt/b-114`). Er hat den neu gefassten Eintrag und drei Zusatzfragen nachgereicht bekommen: ob der Stand „vor dem Chef" für den Knopf reicht; wie kleine Stücke auf der Ablage erscheinen (Ausnahme von „`groesse` ist immer 1" oder eigene Modelle); Zeichenaufrufe mit der kleinen Ablage und was aus B-122 wird.
- **B-006 gebaut** (engine-entwickler, Zweig `b-006`, Commit `6259535`, Review läuft). `game/src/engine/eingabe.ts`: `leseFinger(flaeche, melde)` setzt `LeseFinger` um und gibt eine Funktion zum Abmelden zurück; kein Typ geändert. Gemeldet werden `aufsetzen` und `ziehen` mit Ort in %B, dazu `absetzen` und `abbrechen`, sofort im Ereignis, zusammengefasste Punkte einzeln und in Reihenfolge. `main.ts` ruft vorerst `leseFinger(canvas, () => {})`; B-009 setzt die Regeln ein. Weitere Finger werden ignoriert; hebt der erste ab, übernimmt keiner. Abbruch bei `pointercancel`, verlorenem Fokus, unsichtbarer Seite, neuer Bildgröße, verlorenem Grafikkontext. Meldet der Browser ein Abheben nie, bricht der nächste erste Finger die alte Geste ab. Orte können außerhalb der Arbeitsfläche liegen. Belegt in Chrome mit simulierter Berührung an einem frischen Build bei 390 × 844, 360 × 640 (auch doppelte Pixeldichte), 412 × 915, 844 × 390. `pruefen` mit Sperre grün: 204 schnelle Tests (33 neu), 13 Browsertests; 34 Gegenproben rot. **Preis:** Die neue Chrome-Testdatei braucht rund 60 Sekunden, `npm test` jetzt 102 Sekunden. **Nicht geprüft:** echtes Handy, Zurück-Geste von Android (nur aus Quellen: vermutlich `pointercancel`), echter App-Wechsel, iPhone.
- **Vom engine-entwickler, zu verteilen:** architekt: `leseFinger` unter „Gebaut" führen, Sätze zu Orten außerhalb der Fläche, zu `abbrechen` und den %B ergänzen, `eingabe-chrome.test.ts` bei den Tests mit Chrome nennen (an den architekt weitergegeben). Gameplay-entwickler (B-008): `zuBildschirm` mit der Größe der Zeichenfläche aufrufen. Ui-entwickler (B-120): `#oberflaeche` lässt Finger durch; der Knopf braucht `pointer-events: auto` und `touch-action: none`. Qa-tester: mit B-009 ein Test am ausgelieferten Build, der eine Geste am Bild erkennt. **Fragen für B-009 am echten Handy:** Folgt der Reis sofort oder erst nach einem kleinen Ruck? Löst Kreisen nah am Rand „Zurück" aus, und geht es danach normal weiter? Wirkt nach Anruf, App-Wechsel oder heruntergezogener Benachrichtigung ein neues Aufsetzen sofort? Reagiert der Daumen, wenn der Handballen auf dem Bildrand liegt (liegt der Handballen zuerst auf, zählt er, und der Daumen wird ignoriert)? iPhone: langes Drücken und doppeltes Tippen sind ungeprüft.
- **B-114 gebaut** (architekt, Zweig `b-114`, Commits `dcf6eb1` Schema, Typen, Tests und `97886f5` Architektur und **Entscheidung 0012**; Review folgt zusammen mit B-115 und B-116). An `LeseFinger` und `Fingereingabe` ändert sich nichts. Der ganze Vertrag liegt jetzt in `game/src/schema/` (`spielstand.ts`, `spiel.ts`, `inhalte.ts`); `ansicht` und `ui` importieren `gameplay` nicht mehr, der Test der Modulgrenzen erzwingt das. Nach dem Commit ist `typen` grün, `pruefen` rot, bis die Daten aus B-115 da sind (10 von 18 Testdateien, `inhalte`, damit Build und Browsertest); in einer Wegwerfkopie mit passenden Daten war `pruefen` ganz grün (198 schnelle Tests, 13 Browsertests, ohne B-006).
  - **Spielstand:** `durchgang: { rezept, handgriffe: [{ von, note, versatz: [x, y] }], zwischenstand, seit } | null` (aktiv ist der Handgriff mit der Nummer `handgriffe.length`); `vorDemChef: { rezept, stuecke, handgriffe, qualitaet, stufe, blueten } | null`; `ablauf: { art: 'uebergang' | 'blueten' | 'zumRuheplatz' | 'tellerHinaus', seit } | null`; `ablage: [{ rezept, qualitaet }]`, das älteste Stück zuerst; `bekannteRezepte` und `kenntAblage` steuern die Hilfe-Hand. `lage(stand)` ergibt `frei`, `uebergang`, `handgriff`, `blueten`, `zumRuheplatz`, `bereit` oder `tellerHinaus`; alle Module fragen dort. `plaetze`, `tellerzaehler` und `zuletztServiert` bleiben unbenutzt stehen, bis B-103 sie ersetzt.
  - **Eingaben:** `aufsetzen`, `ziehen`, `absetzen`, `abbrechen` (Finger) und `durchgangBeginnen { rezept }` (Knopf). Das Ablegen nach rechts ist keine eigene Eingabe, es entsteht aus den Fingerereignissen in der Lage `bereit`. In `uebergang`, `blueten` und `zumRuheplatz` zählt der Finger nicht.
  - **Ereignisse:** `durchgangBegonnen`, `teilschritt`, `federt`, `handgriffFertig`, `durchgangFertig`, `abgelegt`, `ablageWippt`; die drei alten zu Gästen bleiben bis B-103.
  - **Engine → Regeln:** `leseFinger` meldet sofort, `main.ts` reicht sofort weiter; `eingabe` lässt keine Zeit vergehen, ein ausgelöster Ablauf zählt ab dem nächsten `vergehen`; die Regeln grenzen selbst auf die Arbeitsfläche ab (`ARBEITSFLAECHE`).
  - **Regeln → Ansicht:** je Bild `aktualisiere({ stand, finger, gezogen }, ereignisse, sekunden)`. Beim Kreisen kommt der Fortschritt aus `zwischenstand.winkel`, die Drehung aus `zwischenstand.drehung`, der Fingerort aus `finger`. `gezogen` nennt die Mitte des Schwebenden; bei Fertigem steht in `ziel`, wie viele Stücke auf die Ablage passen. Die Umrechnung von %B in die Welt macht allein `ansicht`, die vom Finger zu %B allein `engine`.
  - **ui:** `erzeugeOberflaeche(ziel, melde): Anzeige`. Der Knopf ist genau bei `lage(stand) === 'frei'` da, je Eintrag in `vorDemChef.knoepfe` einer; er braucht `pointer-events: auto`. Machen lässt sich nur, was in den Daten einen Knopf hat: in Sprint 3 und 4 also nur das Nigiri.
  - **Für B-116** (`game/src/gameplay/`): `spielstand.ts`, `spiel.ts` und `spielstand.test.ts` löschen (durch das Schema ersetzt, die gültigen Fälle stehen in `game/src/schema/spielstand.test.ts`); neu `neuerSpielstand(inhalte, zufall)` mit Test. Vorschlag für die Abläufe: Übergang zu B-010; `vorDemChef`, Blüten und Ruheplatz zu B-013; Ablegen und `tellerHinaus` zu B-118.
  - **Antworten auf die drei Zusatzfragen:** (1) Für den Knopf (B-120) reicht der Stand aus B-114 und B-116; damit der Tipp ein Nigiri beginnt, braucht es B-010, und ohne B-118 kommt der Knopf nach dem ersten Nigiri nicht wieder. (2) Keine eigenen kleinen Modelle und keine Ausnahme im Schema: `ansicht` verkleinert das fertige Modell auf `ergibt.breite` (Nigiri Faktor 0,41), im Probebild gut zu erkennen; der Satz zu `groesse` in der Stilvorgabe ist anzugleichen. (3) Mit Maki, voller Ablage und vollem Teller gerechnet rund 130 von 150 Zeichenaufrufen (Sprechblasen geschätzt); gemessen mit Teller, Ablage und zwei Nigiri: 55. **B-122 ist für Phase 1 nicht nötig;** Vorschlag: zurückstellen bis zum Aufwerten der Ablage oder zum dritten Hocker.
  - **Modellnamen für den technical-artist:** `reishaeufchen`, `reis-halb-geformt`, `reis-fast-fertig`, `reisballen-sauber`, `reisballen-ordentlich`, `reisballen-eigenwillig`, `lachsscheibe`, `ablage`; zum Maki später `gurken-maki-stueck`. Die Höhen von Reis (10), Scheibe (4) und Ablage (3) in der Kontrolltabelle sind angenommen, bis die Modelle da sind.
  - **Entscheidung des architekt zu N5:** Das Nigiri bleibt auf dem Teller dort, wo der Finger es losließ; auf die Tellermitte geschoben, spränge es im Bild um 7 %B. An Probebildern verglichen, nicht am Handy.
  - **Annahmen, beim game-designer zur Bestätigung (mit B-115):** erste Blüte 0,3 Sekunden nach dem Aufsetzen, Stufenname mit ihr; der Teller für N5 kommt von links; ein App-Wechsel ohne Neuladen lässt die Blüten weiterlaufen; „Ausgangsort" nach einer Unterbrechung ist der Ort der letzten Aufnahme; in Sprint 3 wippt ein berührtes Nigiri auf der Ablage nur.
  - **Kleine Folgearbeiten für den engine-entwickler, nicht eilig:** `flaeche.ts` soll die Höhe 88 aus `ARBEITSFLAECHE` nehmen; „Inhalte prüfen" soll `werkstuecke`, `stufen`, `ergibt`, Knöpfe und Ablage kennen (meldet heute `nigiri` und `reisballen` zu Unrecht als fehlende Modelle).
- **B-115 gestartet** (game-designer für Rezepte und Balancing, ui-entwickler für den einen Text `knopf.lachs-nigiri`, beide in `/home/claude/wt/b-114`; der Lead prüft und committet). Vorlagen des architekt liegen in dieser Sitzung unter `/tmp/b114-vorlage/content/`, dieselben Werte in `game/src/schema/schema.test.ts`.
- **B-115 gebaut** (Zweig `b-114`, Commit `74758e9`; der game-designer kann keine Befehle ausführen, der Lead hat geprüft und committet). `pruefen` in `b-114` mit Sperre grün in einem Durchgang: 212 schnelle Tests, Typen, Inhalte, Build, 13 Browsertests. `lachs-nigiri.json`: vier Handgriffe ohne `fisch-schneiden`, alle neuen Felder. **Zwei Abweichungen von der Vorlage des architekt, beide bei `von`:** Der Reis kommt vom linken Bildrand (kein `von`), die Scheibe von rechts außerhalb (`von: [70, -30]`), weil es Schale und Stapel als Modelle nicht gibt und beide sonst mitten auf dem Lack aufgetaucht wären. `gurken-maki.json`: `ergibt` (8 Stücke, Breite 6) und `versatz`; Schnitte und Brettlage bleiben für B-083. `balancing.json`: `versatz`, `bewegung`, `vorDemChef`, `ablage`, ergänzter `ablauf`; ein einziger Knopf (Nigiri). Text `knopf.lachs-nigiri` = „Nigiri machen" (ui-entwickler). **Schale und Stapel sind nicht aufgenommen;** später wären es reine Datenänderungen. In `gaeste` stehen noch alte Werte (`essen` 6, `neuerGastNach` 3, `gehen` 1, Kartenorte), sie gehören zu B-103.
  - **Antworten des game-designer auf die Rückfragen des architekt, alle bestätigt und im Design eingetragen:** erste Blüte 0,3 Sekunden nach dem Loslassen, Name mit ihr; der Teller kommt bei N5 von links und geht dort auch hinaus; ohne Neuladen laufen Blüten und Teller nach einem App-Wechsel weiter, nach dem Neuöffnen liegt das Sushi gleich am Ruheplatz; Ausgangsort ist die Stelle der letzten Aufnahme; ein berührtes Nigiri auf der Ablage wippt nur (auch wenn der Finger den leeren Maki-Platz trifft; auf der leeren Ablage geschieht nichts); das Nigiri bleibt auf dem Teller, wo es losgelassen wurde. Im Design neu geschlossen: Wippen und Nachschwingen dauern 0,2 Sekunden (`bewegung.federn`); beim Prachtstück leuchtet der Teller von der dritten Blüte bis zum Verblassen; Blüten und Name verblassen, während der Teller zum Ruheplatz gleitet.
  - **Für den technical-artist (B-011, B-121), Maße in %B, breit × tief × hoch:** `reishaeufchen` 34 × 30 × 10 (lose, einzelne Körner am Rand); `reis-halb-geformt` 34 × 25 × 10 (welliger Rand, ±1 erlaubt); `reis-fast-fertig` 33 × 20 × 10 (kleine Dellen, ±1 erlaubt); `reisballen-sauber` 32 × 16 × 10 (glatt); `reisballen-ordentlich` 32 × 16 × 10 (3 bis 4 Körner stehen rund 1 vor); `reisballen-eigenwillig` 32 × 16 × 10 (2 Beulen von rund 2 auf verschiedenen Seiten); `lachsscheibe` 34 × 16 × 4; `ablage` 32 × 30 × 3 mit Mulden 1 tief (Nigiri 16 × 10, Mitte 8 hinter der Brettmitte; Maki 28 × 14, Mitte 6 davor; Steg 2, Rand mindestens 2). Ballen oben flach genug, dass die Scheibe ohne Lücke aufliegt; Vorschlag: unten schmaler, rund 28 × 14 wie im Modell `lachs-nigiri`. `teller` und `lachs-nigiri` bleiben.
  - **Für den architekt, vor B-119 zu klären:** Legt die Ansicht das kleine Nigiri mit der Oberseite auf (30, −4), stünde es rund 1 bis 1,5 Einheiten über den vorderen Muldenrand hinaus, das Maki ähnlich; das Design verlangt, dass jedes Stück ganz in seiner Mulde steht. Vorschlag des game-designer: Stücke auf der Ablage wie Teile eines Werkstücks behandeln, mit dem Fuß auf der Muldenmitte (sie erscheinen dann gut 3 %B höher; Daten und Schema bleiben). Dazu in `architektur.md`: Höhentabelle (kleines Nigiri Fuß 2, h 7,8), der Satz zu `gurken-maki.json` muss auf B-083 zeigen, und die Hilfe-Hand soll nach Design 2.8 beim Weiterspielen sofort erscheinen.
  - **Für den ui-entwickler:** `handgriff.fisch-schneiden` benutzt kein Rezept mehr; der Text kann weg oder bis zum Vorbereiten stehen bleiben.
- **Gestartet:** B-116 (gameplay-entwickler, Regeln, in `/home/claude/wt/b-114`) und B-008 (zweiter gameplay-entwickler, Ansicht, in `/home/claude/wt/b-008`, Zweig `b-008` ab `74758e9`). B-008 baut auf dem noch ungeprüften B-114 auf; ändert das Review dort etwas, zieht B-008 nach.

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
