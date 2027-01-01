# Sprint 4

- Gestartet: 2027-01-01, vom Stakeholder („Jetzt Etappe 1 Sprint 4!", E-052)
- Version am Ende: 0.4.0, davor je Etappe ein Probierstand (`0.4.0-probe.N`)

## Ziel

**Etappe 1, Zutaten:** Du holst Lachs und Reis aus dem Lager, schneidest den Lachs mit dem Finger in Scheiben, füllst links deine Schüsseln und beginnst ein Nigiri, indem du den Reis nimmst. Der Knopf entfällt.

**Etappe 2, erstes Maki (nach dem Probierstand von Etappe 1 ausformuliert):** Nori hinlegen startet ein Lachs-Maki: Reis verteilen, Lachs einlegen, rollen, dreimal halbieren, 8 Stücke aufs Brettchen.

## Testplan (mit dem Stakeholder vereinbart, FA-008)

Stufe 1: Tests des Entwicklers am Feature, sein eigener Blick, ein automatischer Komplettlauf vor jedem Probierstand; dann das Urteil des Stakeholders am Handy. Reviews und Gesamttest nur, wenn seine Rückmeldung es nahelegt oder wir es gemeinsam beschließen.

## Plan, Etappe 1 (ein Paket je Rolle, FA-007)

| Paket | Rolle | Hängt ab von | Ergebnis |
|---|---|---|---|
| B-144 Vertrag | architekt | Design 2.9, 5 | |
| B-145 Daten | game-designer | B-144 | |
| B-146 Regeln (mit der Geste „Linie") | gameplay-entwickler | B-144, B-145 | |
| B-147 Ansicht | gameplay-entwickler | B-144 | |
| B-148 Modelle | technical-artist | B-144 (Namen) | |
| B-149 Oberfläche (Knopf ausbauen) | ui-entwickler | B-144 | |
| B-150 Verbinden und Spieltest | engine-entwickler | B-146, B-147, B-149 | |

Sammelzweig `s4`; der Hauptzweig bleibt bei v0.3.0 lauffähig, bis ein Probierstand grün ist. Etappe 1 zeigt noch keinen Nori-Platz und kein Nori im Regal (gehört zum Maki).

## Laufende Notizen des Leads

- Design (game-designer, `37adf2f`): Lager als Regal hinter einer Holztür rechts; Tipp holt eine Zutat vor den Chef; Lachs mit sieben Strichen in 8 Scheiben; drei Schüsseln links (Reis 20 Portionen, Lachs 16 Scheiben); Reis nehmen startet das Nigiri; es beginnt nur, was sich fertig machen lässt; Teller bleibt bei (0, 16), Ablage rückt auf (30, −24). Dem Stakeholder vorgelegt, drei Geschmacksfragen offen (Schnitt bewerten? Regal oder Raum? sieben Striche?); gebaut wird mit den Vorschlägen des Designers.
- Backlog (product-owner): von 1664 auf 274 Zeilen, Erledigtes in `docs/backlog-erledigt.md`; Pakete B-144 bis B-150, Etappe 2 B-082, B-151 bis B-154; nächste freie ID B-162.
- B-144 Vertrag (architekt, `a6aed3a`, `dfddf75`; Entscheidung 0013): Spielstand mit `zutatenreihe`, `geholt`, `regalOffen`, `bekannteZutaten`; `durchgang.sushi` steht sofort fest, `rezept` null bis zum Belag; neue Lagen `regalAuf`, `regal`, `regalZu`, `geholt`, `nachruecken`, `faechern`, `eingeraeumt`, `ablageHerein`; `knoepfe` entfällt. 88 Schema-Tests grün. Rechnung: linke Schüsselkante 11 bis 12 Bildpunkte vom Rand, in der Zurück-Zone von Android (**Frage an den Stakeholder am Probierstand:** Geht beim Ziehen aus den linken Schüsseln manchmal das Spiel zu oder eine Seite zurück?). Offen fürs Design vor der vierten Zutat: Was geschieht beim Holen, wenn alle Schüsseln belegt sind? Die Architektur wuchs auf 894 Zeilen: Teilen beim Aufräumen.
- B-145 Daten (game-designer, im Sammelzweig): Schüsseln auf x = −35 (Kante 22 bis 23 Bildpunkte vom Rand; Reserve: 16 breit auf x = −34). `gurken-maki.json` gelöscht.
- E-053: Der Stakeholder hat die drei Vorschläge bestätigt (Schnitt ohne Note, Regal, sieben Striche bis zum Probierstand).
- B-149 Oberfläche (ui-entwickler, `2da7db2`, zusammengeführt): Knopf weg, `erzeugeOberflaeche(oberflaeche)` ohne `melde`; Blüten über dem Teller, Name jetzt **unter** dem Teller (Abweichung von Design 2.6, verdeckt weder Lachs noch Rand → game-designer nachziehen). 14 Tests der ui grün in einer Wegwerfkopie, im Sammelzweig nach dem Zusammenführen wiederholen.
- Gestartet, gleichzeitig: B-146 Regeln, B-147 Ansicht (zwei gameplay-entwickler), B-148 Modelle, B-150 Teil 1 (main.ts, „Inhalte prüfen").
- B-150 Teil 1 (engine-entwickler, `a942f59`, zusammengeführt): `main.ts` ohne Knopf; „Inhalte prüfen" kennt Zutaten, Zutatenreihe, Lager und prüft schon, dass Sorten einer Art bis zum Belag gleich beginnen. Daten ohne Fehler. Fürs Maki: „erster Handgriff ist kreisen" muss dann erweitert werden.
- B-148 Modelle (technical-artist, `9a9a9bb`, `fde4b9b`, zusammengeführt; Stufe 1, Bilder vom Lead angesehen): 17 Modelle. Abweichungen: Tür 22 statt 18 breit (Schrift lesbar), Regal 70 statt 74; `lachs-geschnitten` ist eine Scheibe, 8 ergeben den Fächer. Schwach: Lachs-Füllstufe 2 und 3 ähnlich; oberes Regalfach bis zum Nori leer. **Fragen an den Stakeholder:** Tür mit hellem Schild „LAGER" oder ruhiger in Holz? Reicht im Regal ein Bild je Zutat?
- B-146 Regeln (gameplay-entwickler, `35295e6`, `d44f58a`, zusammengeführt): alle Kriterien erfüllt, 289 Tests der Regeln grün, 8 Gegenproben rot. Neu `gesten/linie.ts`, `zutaten.ts`. Zum Beobachten am Probierstand: Wer zu kurz wischt, setzt am erreichten Ende wieder an, nicht oben. Für Etappe 2: `beginne` nimmt an, dass der erste Handgriff `kreisen` ist.
- B-147 Ansicht (gameplay-entwickler, `21b25e9`, `1a9b50e`, zusammengeführt; Bilder `/tmp/cozy-sushi/s4-ansicht/`, vom Lead angesehen: Ablauf von Ruhe bis Ablage stimmig): 274 Rechentests, 18 Bildtests grün; höchstens 93 Zeichenaufrufe, 44.664 Dreiecke. Abweichung: passende Schüsseln leuchten schon vor dem Ziehen. Zusatz: heller Punkt am Ende eines angefangenen Schnitts. Schwach: Der Fächer wirkt wie ein schmaler gestreifter Stapel; das verblassende Namensschild liegt kurz über der Ecke der hereingleitenden Ablage. **Fragen an den Stakeholder:** Lachs als schmale Reihe gut, oder breiter aufgefächert? Schüsseln leuchten schon vor dem Ziehen: gefällt das?
- Läuft: B-150 Teil 2 (Spieltest am gebauten Stand, ein voller Lauf), danach Probierstand 0.4.0-probe.1.
- B-150 Teil 2 (engine-entwickler, `a5ee207`): Spieltest am gebauten Stand spielt den ganzen Ablauf mit echten Berührungen (holen, 7 Schnitte, einräumen, zwei Nigiri, beide am Ende zu sehen; ruhender Daumen; App-Wechsel bei jedem Zug und mitten im Schnitt). Voller Lauf grün: 1022 Rechentests, 16 Browsertests, 10 Minuten. Kein Fehler bei anderen Rollen gefunden. Auffällig: leuchtender Teller graubeige; die Hand zeigt im Regal zwischen die beiden Lachsblöcke.
- **Probierstand 0.4.0-probe.1 veröffentlicht** (Hauptzweig `f58a86f`, `gh-pages` `80d9d1a`; vor dem Veröffentlichen Build und 16 Browsertests grün; vom Lead nachgesehen). Etappe 1 von Start bis Probierstand ohne Review und ohne Gesamttest (Testplan Stufe 1); jetzt entscheidet das Urteil des Stakeholders.
- **Etappe 1 abgenommen** (E-054: „Alles supi fürs erste! Keine crashes alles top, weiter mit Etappe 2"); keine höhere Teststufe. Seine Frage zum App-Symbol (transparent?): beantwortet (B-097; Starter schneidet kreisrund, durchsichtig wird meist weiß gefüllt; Varianten: ausprobieren, Hintergrundfarbe, einfarbiges Symbol); wartet auf seine Antwort (Hersteller des Handys, ob die Fassung nebenher gebaut werden soll).

### Etappe 2: erstes Maki mit Lachs

- B-082 Vertrag (architekt, `6069174`, Entscheidung 0014): Nori auf Platz 4 der `zutatenreihe` (`nur: "nori"`); das Blatt ist erste Zutat und erster Handgriff; `rezept` null bis zum `sortenhandgriff`; Schneiden `{ abstaende, angeschnitten }`; neue Lage `umlegen`; keine neue Eingabe, kein neues Ereignis. Bewusst verschoben: nähere Sicht beim Schneiden, Fassungen je Note (konische Rolle, welliger Rand). Kein Messer. Offen fürs Design: Mit drei Schüsseln passt nur eine weitere Füllung.
- B-151 Daten (game-designer, `4d99276`): `lachs-maki.json`, Nori, Platz 4; 106 Schema-Tests grün. Veraltet und nachzuziehen: `docs/architektur.md` um Zeile 675 (1,2-fache Sicht), Backlog Zeile 143.
- Gestartet, gleichzeitig: B-152 Regeln, B-153 Ansicht, B-154 Modelle, „Inhalte prüfen" fürs Maki (engine); danach Spieltest und Probierstand 0.4.0-probe.2.
- „Inhalte prüfen" fürs Maki (engine-entwickler, `c4e2976`, zusammengeführt): Daten ohne Fehler.
- B-154 Modelle (technical-artist, `a0e368e`, `98cea34`, zusammengeführt; Stufe 1, Bilder vom Lead angesehen): alle Vertragsmaße gehalten; höchstens 121 Zeichenaufrufe im Probeaufbau. Schwach: Füllung an liegenden Teilen kaum zu sehen; Rolle und Nori-Stapel dunkel. **Fragen an den Stakeholder:** Teile nach dem Schnitt schräg drehen, damit man hineinschaut? Bambusmatte so hell?
- B-152 Regeln (gameplay-entwickler, `61a561d`, `ad01ace`, zusammengeführt): M1 bis M6 und alle Randfälle; 348 Tests der Regeln grün, 8 Gegenproben rot. Am Probierstand beobachten: Reis mit 2 Querstrichen fertig (`ausstreichenFingerradius`); Schnitt 1 misst nur 11 %B (oben ansetzen); Rollen erlaubt für Sauber rund 13 %B seitlich; Greifradius beim Anrichten 14, die Gruppe reicht bis etwa 18.
- B-153 Ansicht (gameplay-entwickler, `4a267f5`, `0f3f2d1`, zusammengeführt; Bilder `/tmp/cozy-sushi/s4-maki-ansicht/`, vom Lead angesehen): 314 Tests der Ansicht grün (mit Chrome); 113 von 150 Zeichenaufrufen am vollsten Moment, 68.114 Dreiecke. Schwach: Teile nach Schnitt 2 und 3 wie eine dunkle Säule; Reiskante stufig; Noriblatt am Finger verdeckt viel. **Fragen an den Stakeholder:** Teile nach jedem Schnitt auseinanderrücken? Stufige Reiskante weicher?
- Läuft: Spieltest mit einem ganzen Maki am gebauten Stand (engine-entwickler), ein voller Lauf, danach Probierstand 0.4.0-probe.2.
- Spieltest Maki (engine-entwickler, `6ed9687`, zusammengeführt): ganzes Maki am gebauten Stand mit echten Berührungen, danach ein Nigiri; App-Wechsel mitten im Rollen und im Schnitt; Grenzen für Zeichenaufrufe (113 von 150) und Dreiecke (69.490 von 150.000) werden mitgeprüft. Voller Lauf grün (1194 schnelle Tests, 18 Browsertests, gut 15 Minuten; der Browserteil dauert jetzt fast 11 Minuten → beim Aufräumen kürzen, zuerst der Nigiri-Test mit ruhendem Daumen, 55 s). **Befund, behoben:** Die 8 Stücke ließen sich am Rand nicht greifen → `gesten.ablegenGreifradius` 14 → 20 (game-designer), Tests lesen den Radius aus den Daten (`bd8620c`). Klein, offen: Das Brett unter dem Nori rutscht etwa 1 Bildpunkt, wenn der Stapel kleiner wird.
- E-055, E-056 (Stakeholder): kein Schrägdrehen der Teile; Bambusmatte bleibt; Teile rücken nach jedem Schnitt leicht auseinander (gebaut, `6bc0d2a`: 3 %B Fuge; nach Schnitt 2 ragt das hinterste Viertel über die hintere Brettkante → game-designer: Schneidebrett im Rezept von y −6 auf etwa 0?); Treppenkante beim Reis ist in Ordnung. Er beschreibt „1 Lachs in 2 Streifen schneiden, dann die zwei Streifen reinlegen"; gebaut ist ein Streifen aus zwei Scheiben in einem Zug: ihm gesagt, Urteil am Probierstand.
- **Probierstand 0.4.0-probe.2 veröffentlicht** (Hauptzweig `a51e8d7`/`b8f89ac`, `gh-pages` `8697c82`; voller Lauf davor grün: 1195 schnelle Tests, 18 Browsertests, rund 16 Minuten; vom Lead nachgesehen).

- **Etappe 2 abgenommen** (E-057: „Okay ist Klasse!", „Für mich sieht alles gut auf"); keine höhere Teststufe.

### Nachtrag: Lachsstreifen fürs Maki (B-162, E-057)

- Wunsch des Stakeholders: eine Lachsscheibe vor die Matte legen, in zwei Streifen schneiden, beide auf den Reis schieben. Das Maki hat damit 8 Handgriffe; eine Rolle braucht 1 Scheibe.
- Daten (game-designer), Modelle (technical-artist), Regeltests und Ansicht (gameplay-entwickler) im Sammelzweig `s4`; kein neuer Vertrag, keine neue Geste (`ablegen`, `linie`). `gesten.ablegenGreifradius` 20 → 28.
- Spieltest (engine-entwickler, `6baed9f`): ganzes Maki mit den drei neuen Schritten am gebauten Stand, App-Wechsel mitten im Lachsschnitt. Voller Lauf grün: 1218 schnelle Tests, 18 Browsertests, 15:32 min.
- Befunde, offen bis zum Urteil des Stakeholders: Wer die Streifen an einem Ende greift und gerade hochschiebt, legt sie 27 neben das Ziel; sie bleiben liegen, ein zweiter Zug aus der Mitte gelingt (Abhilfe: Abstand vom Finger zur Mitte beim Greifen beibehalten, ändert Design 2.3). Die Scheibe bei (11, −34) stößt ohne Lücke an die Matte (2 bis 3 %B weiter vorn wäre sauberer). Die äußersten Spitzen der Streifen liegen außerhalb des Greifradius.
- **Version 0.4.0 veröffentlicht** (Hauptzweig `0817808`, Spielstand `51de431`, `gh-pages` `5ad35f1`; davor Build und 18 Browsertests grün; vom Lead nachgesehen: Die Seite liefert 0.4.0).

## Ergebnis

**Erreicht:** Das Sprintziel in beiden Etappen. Der Knopf ist weg, die erste Zutat bestimmt das Sushi. Hinter der Holztür liegt das Lager: Reis, Lachs und Nori holen, den Lachs in Scheiben schneiden, in drei Schüsseln und einen Nori-Platz einräumen; die Vorräte reichen für mehrere Sushi. Das erste Lachs-Maki: Nori hinlegen, Reis verteilen, eine Lachsscheibe in zwei Streifen schneiden und einlegen, rollen, dreimal halbieren, acht Stücke anrichten. Erledigt: B-144 bis B-150, B-082, B-151 bis B-154, B-162. Beide Etappen hat der Stakeholder am Handy abgenommen (E-054, E-057); die Lachsstreifen mit Version 0.4.0 ebenfalls (E-061: „Ist alles super, wir können den Sprint schließen").

**Nicht erreicht, und warum:** nichts aus dem Plan. Bewusst verschoben: nähere Sicht beim Schneiden, Fassungen je Note (eine weniger sauber gerollte Rolle sieht noch nicht anders aus), Vibration und Klang.

## Prüfung

- Review: keines (Testplan Stufe 1, FA-008). Jede Rolle hat ihre Tests und ihren eigenen Blick aufs Bild geliefert, der Lead hat die Bilder angesehen.
- QA: kein Gesamttest. Je Etappe ein automatischer Komplettlauf mit einem Spieltest am gebauten Stand, dann ein Probierstand an den Stakeholder (0.4.0-probe.1, 0.4.0-probe.2). Einziger Fehler, vom Spieltest gefunden: Die acht Stücke ließen sich am Rand nicht greifen (behoben).
- Spielspaß-Analyse: keine.

## Für den Stakeholder

- **Neu im Spiel:** Lager, Lachs schneiden, Schüsseln; kein Knopf mehr; das erste Lachs-Maki mit Lachsstreifen.
- **So startest du den Build:** über dein App-Symbol, Adresse `https://deryogi.github.io/Cozy-Sushi/`; unten rechts steht v0.4.0.
- **Achte beim Anspielen auf:** erledigt, er hat Version 0.4.0 gespielt und abgenommen (E-061). Die beiden kleinen Befunde (Scheibe dicht an der Matte, Streifen am Ende greifen) stören ihn nicht.
- **Offene Fragen an dich:** stehen im Backlog unter „Wartet auf den Stakeholder" (App-Symbol durchsichtig, Tür mit Schild, Fächer der Lachsscheiben, leuchtender Teller).

## Für das Team

- Modell-Eskalationen: keine.
- Vergleich mit Sprint 3 (Probe für FA-007 und FA-008): Sprint 3 lieferte ein Sushi und eine Ablage mit rund 20 Einzelaufträgen, Review für jeden und drei vollen Läufen je Stand. Sprint 4 lieferte Lager, Schneiden, Schüsseln, die Wahl über die erste Zutat und ein ganzes Maki mit drei neuen Gesten: je Etappe ein Vertrag, ein Paket je Rolle, ein voller Lauf, ein Probierstand. Kein Fehler ist beim Stakeholder angekommen („Keine crashes alles top"). Der Stakeholder sah nach jeder Etappe etwas am Handy und hat dort Geschmacksfragen entschieden, die intern lange Abschätzungen gekostet hätten.
- Was gut lief: Vertrag und Datenvorlage zuerst, dann vier Rollen gleichzeitig in eigenen Arbeitsbäumen mit einem Sammelzweig; beim Verbinden passte alles ohne Umbau. Der Spieltest am gebauten Stand fand den einzigen echten Fehler. Hinweise zwischen den Rollen direkt weitergegeben statt über neue Aufträge.
- Was gebremst hat: Der volle Lauf dauert inzwischen rund 16 Minuten (Browserteil 11) und belegt die Sperre; die Architektur ist mit rund 870 Zeilen zu lang; kleine Nachträge (Fugen, Greifradius) brauchten je einen eigenen Durchgang durch zwei Rollen.
- Daraus folgende Regeländerung: keine neue. FA-007 und FA-008 bleiben auf Probe bis nach Sprint 5; dann Vorschlag an den Stakeholder, ob sie in die Vorlage gehen. Fürs Aufräumen vorgemerkt: Browsertests kürzen, Architektur teilen.
