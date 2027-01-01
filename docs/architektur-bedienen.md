# Architektur: Gäste, Bestellen, Servieren, Geld

> Teil der [Architektur](architektur.md), gepflegt vom architekt. Was der Spieler erlebt, steht im Design-Dokument 2.7, die Gründe für die Form in [0015](entscheidungen/0015-gaeste-und-geld-im-spielstand.md).
> Maßgeblich für Felder und Typen ist `game/src/schema/` (`spielstand.ts`, `gaeste.ts`, `spiel.ts`, `inhalte.ts`).

## Ein Hocker, eine Nummer

Ein Hocker steht an drei Stellen an derselben Stelle der Liste, gezählt ab 0. Diese Nummer ist `platz` in Ereignissen und in `gezogen.ziel`.
Spätere Hocker kommen ans Ende, egal wo sie stehen. So behält jeder in gespeicherten Ständen seine Nummer. Kein Modul nimmt eine feste Zahl an.

| Stelle | Sagt |
|---|---|
| `gaeste.hocker` in `balancing.json` | Mit wie vielen ein neues Spiel beginnt, und die Mitte des Servierbretts in %B. Deren x gilt auch als Mitte des Gasts |
| `plaetze` in der Szene | Wo der Gast sitzt (`ort`, `drehung`) und von wo er auf den Hocker hüpft (`absprung`), in Welteinheiten. Dazu einmal `eingang` |
| `plaetze` im Spielstand | Wie viele es jetzt gibt, und was dort geschieht |

- Die Szene darf mehr Plätze nennen als das Spiel Hocker hat, nie weniger.
- `eingang` und `absprung` gehören zusammen, das prüft das Schema. Beide liegen auf dem Boden, der `eingang` verdeckt hinter der dunklen Türfläche: Einblenden geht nicht. Für `theke` prüft das `game/src/grafik/theke.test.ts`.
- Hocker n bekommt Art n aus `gaeste.arten`, bei mehr Hockern als Arten beginnt die Liste von vorn. Im Spielstand steht trotzdem das Modell (`gast`), damit nach dem Laden derselbe dasitzt.

## Was an einem Platz geschieht

| `zustand` | Dauer | Danach |
|---|---|---|
| `leer` | `gastIn` zählt herunter, null wartet auf das allererste Servieren | `kommt`, sobald der Eingang frei ist |
| `kommt` | `hereinkommen` + `hinsetzen` | `sitzt`, die Bestellung wird gewählt |
| `sitzt` | bis alles Bestellte da und alles aufgegessen ist und keine `pause` läuft | `zahlt`, das Trinkgeld wird gewählt |
| `zahlt` | bis zum Tipp | `geht`, das Geld ist gutgeschrieben |
| `geht` | `aufstehenNach` + `hinausgehen` | `leer`, die Pause wird gewählt |

`gastlage(platz)` nennt beim Sitzen genauer: `wartet`, `isst`, `freut`, `blockiert`. Ansicht und Regeln fragen dort.

**Beim Sitzen** steht alles in vier Feldern:

- **`bestellung`** ändert sich nie. Was fehlt, sagt `offeneWuensche`: `fehlt` braucht er noch, `unterwegs` gleitet schon zu ihm.
- **`stuecke`** sind alle, die er bekommen hat, in der Reihenfolge des Loslassens, auch gegessene, denn daraus entsteht der Preis. `anteil` ist null bei Bestelltem, sonst die Prozent, die er für das falsche Stück zahlt.
  Auf dem Brett liegt, was angekommen (`ankunftIn` 0) und nicht gegessen ist. Das i-te davon je Art liegt am i-ten Ort in `servierbrett.plaetze`, gezählt ab der Mitte des Bretts.
- **`isst`** nennt das angefangene Stück. Als nächstes kommt ein falsches, sonst das älteste auf dem Brett. Gleitet ein falsches noch, fängt er nichts anderes an.
- **`pause`:** `freut` (Dauer `freuen`) beginnt, wenn das letzte bestellte Stück ankommt, und hält das angefangene Stück an. `blockiert` (Dauer `falsches.blockade`) beginnt, wenn ein falsches aufgegessen ist.

**Der Eingang:** Zwischen zwei Gästen dort liegt mindestens `eingangAbstand`.

- Wer eintritt oder hinausgegangen ist, setzt `eingangFreiIn` auf `eingangAbstand`. Es zählt herunter bis 0.
- Eintreten darf ein Gast, wenn `eingangFreiIn` 0 ist und kein Gehender in weniger als `eingangAbstand` dort ankommt. Sonst bleibt er bei `gastIn: 0`.
- `aufstehenNach` wird mit dem Tipp gewählt: `winken`, oder so viel mehr, dass der Gehende zu jedem anderen Gehenden diesen Abstand hält.

**Die Zeit:** `vergehen` geht von einem Zeitpunkt zum nächsten, an dem etwas geschieht, und lässt alle Uhren bis dahin gleich weit laufen. So kommt bei jeder Schrittweite dasselbe heraus, auch derselbe Zufall.
Geschieht mehreres im selben Moment, kommt erst der `ablauf`, dann Platz 0, 1 und so weiter, an jedem Platz zuerst Angekommenes, dann Aufgegessenes, dann das Ende der Pause.
Beim allerersten Ankommen wird `kenntServieren` true, und jedes `gastIn: null` wird `ersterNachbarNach`.

**Was die Regeln nie erzeugen dürfen** und das Schema nicht sieht:

- ein Gast sitzt, obwohl alles bedient, aufgegessen und keine Pause ist, oder er isst nicht, obwohl etwas vor ihm liegt und nichts dagegen spricht
- mehr Stücke einer Art auf dem Brett und unterwegs, als `servierbrett.plaetze` Orte hat
- zwei Gäste zugleich im Eingang
- ein Stück, das verschwindet oder doppelt ist: Was Teller und Ablage verlässt, steht in `stuecke` eines Gasts

**Beim Laden** (B-027) prüft `gameplay` zusätzlich: Jeder `gast` hat ein Modell, jede Sorte ein Rezept, jeder Platz einen Hocker in den Daten.

## Zufall

`stand.zufall` ist eine ganze Zahl und der einzige Zufall. Eine Funktion in `gameplay` macht daraus einen Wert ab 0 und unter 1 und die nächste Zahl, die sofort in den Stand kommt. Niemand ruft `Math.random` auf oder merkt sich eine Folge daneben.
Gezogen wird genau einmal je Anlass, das Ergebnis steht danach im Stand:

| Anlass | Ergebnis |
|---|---|
| Ein Gast sitzt und `bisherBestellt` ist mindestens so groß wie die Zahl der `ersteBestellungen` | eine aus `bestellungen` ohne `letzteBestellung`, alle gleich wahrscheinlich |
| Ein falsches Stück wird losgelassen und angenommen | `anteil`, ganze Zahl aus `falsches.anteil` |
| Ein Gast möchte zahlen | der Zufall im `trinkgeld`, ganze Zahl aus `geld.trinkgeld.zufall` |
| Ein Gast ist draußen | `gastIn` aus `neuerGastNach`, mit Nachkommastellen |

Die ersten Bestellungen ziehen nichts. Auch sie erhöhen `bisherBestellt` und werden `letzteBestellung`.

## Servieren

Servieren ist keine eigene Eingabe, sondern `aufsetzen`, `ziehen`, `absetzen` auf dem Teller (Lage `bereit`) oder auf der Ablage (`frei`, `bereit`, `tellerHinaus`).

**Wer bekommt es?** Gerechnet aus dem x des Fingers, in dieser Reihenfolge:

1. Ist niemand hungrig (`istHungrig`), keiner.
2. Liegt x höchstens `servierenMitte` neben 0 und fehlt die Sorte genau einem Gast, dieser.
3. Der Gast, dessen `brett` in x am nächsten ist, wenn er hungrig ist. Bei gleichem Abstand gilt der zuletzt gewählte dieser Geste, zu Beginn der linke.
4. Ein anderer, aber nur, wenn ihm die Sorte fehlt.

Nimmt der Gewählte gerade nichts an (`nimmtNichtsAn`) oder ist auf seinem Brett kein Platz, bekommt es keiner.

**Wie viele?** So viele, wie ihm von der Sorte fehlen und an diesem Ort liegen. Fehlt ihm keines, ist es falsch, und es ist genau eines.

| `gezogen` | `stuecke` | `ziel` |
|---|---|---|
| `fertiges`, unter `servierenWeg` oder über der Ablage (`fangbereich`) | alle vom Teller | die Ablage oder null, wie beim Ablegen |
| `fertiges`, sonst | für den Gast, ohne Gast alle | der Gast oder null |
| `vorrat` | für den Gast, ohne Gast eines. Immer die ältesten dieser Sorte | ab `servierenWeg` der Gast, sonst null |

**Beim Loslassen** mit einem Gast als Ziel:

- **Er nimmt es:** Die Stücke verlassen Teller oder Ablage und stehen sofort in seinen `stuecke`, mit `ankunftIn` = `hinuebergleiten`. Ereignis `gegeben`. War es das letzte vom Teller, beginnt `tellerHinaus`.
- **Er winkt ab:** Es ist falsch, er hat schon `falsches.hoechstens` falsche bekommen, und `sitztFest` ist false. Nur `winktAb`, der Stand bleibt unverändert.

Ohne Ziel gleitet alles zurück, ohne Ereignis. Der Mindestweg (`ablegenMindestweg`) gilt vorher wie bei jedem Gezogenen.

## Abkassieren

Der Tipp liegt über der Arbeitsfläche und geht jederzeit, auch mitten im Handgriff und während eines Ablaufs.

- **Welcher Finger zählt:** `main.ts` gibt `leseFinger` die Frage `zaehlt(ort)` mit: in der Arbeitsfläche oder `kassierplatz` ist nicht null. Gefragt wird einmal beim Aufsetzen. Ein Daumen, der neben den Gästen oder auf einem essenden Gast ruht, zählt also weiter nicht und sperrt niemanden.
- **Ein Finger, der gerade zieht, behält Vorrang.** Ein zweiter auf dem Gast wird wie jeder zweite Finger überhört. Der Gast wartet, es geht nichts verloren.
- **Eingaben** sind die vorhandenen. Die Regeln prüfen beim `aufsetzen` zuerst `kassierplatz`, dann die Lage. Beim `absetzen` wird abkassiert, wenn der Finger weniger als `abkassieren.tippweg` neben dem Aufsetzpunkt ist. `zwischenstand` und `ablauf` bleiben unberührt.
- **Wirkung:** `geld` steigt um `preis` + `trinkgeld`, der Platz wird `geht`, `kenntAbkassieren` wird true, Ereignis `abkassiert`. Danach ist der Gast nicht mehr antippbar, ein zweiter Tipp bringt also nichts.

## Preis und Trinkgeld

Gerechnet wird einmal, beim Wechsel zu `zahlt`, nur in `gameplay` und in ganzen Zahlen. Geteilt wird erst am Ende, sonst machen Rundungsfehler aus genau 4 beim Aufrunden 5:

```
wert(stueck)  = grundpreis × (100 × sockel + (100 − sockel) × qualitaet)            in Zehntausendsteln Pfötchen
preis         = gerundet(Summe der bestellten wert / 10 000) + je falschem Stück aufgerundet(wert × anteil / 1 000 000)
trinkgeld     = aufgerundet(Summe der bestellten grundpreise × (wuensche + Stufe + Zufall) / 100)
```

Die Stufe folgt aus der Qualität der Bestellung, dem gerundeten Durchschnitt der bestellten Stücke, mit derselben Funktion wie beim Durchgang. Von dort kommen auch `pause.blueten`. Die drei Beispiele im Design-Dokument 2.7 gehören in den Test.

## Was die Ansicht zeigt

Wie überall: aufgestellt wird nach `stand` und `gezogen`, Ereignisse lösen nur Zusätzliches aus. `erzeugeArbeitsplatz` zeigt auch die Gäste und ruft dafür `zeigeGaeste(plaetze)` an der Bühne auf.

**Wer wo steht.** Die Regeln kennen Zustand und Dauer, die Ansicht den Weg. Welches Modell zu sehen ist, sagt `gast`, nicht die Nummer des Hockers.

| Lage | Haltung | Modell | Dazu |
|---|---|---|---|
| `leer` | unsichtbar | | |
| `kommt` | `kommen(eingang, platz, zeiten, seit)` | `<gast>` | |
| `wartet` | sitzt | `<gast>` | Servierbrett, Sprechblase |
| `isst` | sitzt, nickt beim Kauen | `<gast>` | ebenso |
| `freut` | je nach `pause.blueten` | `<gast>` | Servierbrett, ab 3 Blüten 5 Herzen |
| `blockiert` | sitzt zufrieden | `<gast>-satt` | Servierbrett, blasse Sprechblase |
| `zahlt` | sitzt | `<gast>` | Servierbrett mit Zahlschale, Sprechblase mit Pfötchen |
| `geht` bis `aufstehenNach` | sitzt, winkt `winken` lang | `<gast>-winkt` | Servierbrett |
| `geht` danach | `gehen(eingang, platz, zeiten, seit − aufstehenNach)` | `<gast>` | |

- **`kommen`, `gehen` und `auftritt`** rechnen nur: keine Uhr, kein Gedächtnis, derselbe Moment ergibt immer dieselbe `Haltung` (`sichtbar`, `ort`, `drehung`, `streckung`). Wer sitzt, steht ohne Rundungsrest auf seinem Platz.
- **`gehen`** ist derselbe Weg rückwärts: erst der Hüpfer vom Hocker (`hinsetzen`), dann ganze Schritte. `hinausgehen` − `hinsetzen` ist ein Vielfaches von `schritt`, das prüft das Schema. Der Rhythmus bleibt also gleich, die Schritte sind nur etwas länger. Beim Gehen schaut der Gast zur Tür (Stilvorgabe).
- **`auftritt` und `zeigeAuftritt(sekunden)`** benutzt nur der Bild-Befehl (`--zeit`) und die Prüfung der Szene, nie das Spiel. Ohne Zeitangabe und vor dem ersten `zeigeGaeste` sitzen alle. Szenen ohne `plaetze` haben keine Gäste. Gäste gehören nie unter `modelle`.
- **Andere Körperhaltung ist ein anderes Modell,** nie ein zweites Netz dazu: `<gast>-satt` und `<gast>-winkt` stehen genau an der Stelle von `<gast>`, gleich groß. So bleibt ein Gast ein Netz, und das Spiegelbild stimmt. Fehlt das Modell, bleibt `<gast>` stehen. Beim Winken wiegt sich die Figur dazu (Stilvorgabe). `winktAb` zeigt dasselbe für `bewegung.abwinken`.
- **Servierbrett** bei `brett` nach Regel 1 und 2, Stücke und Schale darin wie Stücke auf der Ablage (Regel 3). Es steht auf der Holzleiste, 4 über dem Lack.
- **Stücke unterwegs** gleiten in `hinuebergleiten` von dort, wo sie zuletzt zu sehen waren, auf ihren Ort. Gibt es kein Bild davor, liegen sie gleich da.
- **Sprechblase:** je Zeile aus `offeneWuensche` das Bild `ergibt.bild` und `fehlt` + `unterwegs`. Sie leuchtet, solange etwas unterwegs ist oder `gezogen.ziel` diesen Gast nennt und nicht `falsch` ist. Blass ist sie bei `nimmtNichtsAn`.
  Bei `zahlt` zeigt sie nur `bild-pfoetchen`. Nach `abkassiert` stehen `bewegung.betragStehen` lang zwei Zeilen über dem Platz: `bild-pfoetchen` mit `preis`, `bild-herz` mit `trinkgeld`.
  Sie schaut genau zur Kamera und hat nur eine Seite. So spiegelt sie sich nicht (Architektur, „Tiefer Spiegel"). Ihre Spitze steht 2 %B über dem Kopf. Sie muss ganz im Tippbereich liegen, das prüft ein Test gegen `abkassieren.bis`.
- **Fliegende Pfötchen** nach `abkassiert`: `bewegung.geldFlug` lang von der Schale zur Geldanzeige, in Bildzeit.

`grafik` liefert dafür flache Netze wie bei den Hinweisen, Maße in %B, `material.opacity` ist die Deckung:

```ts
/** Höchstens zwei Zeilen. `bild` ist ein Modell aus einer Lage wie `hilfe-hand`. */
type Blasenzeile = { bild: string; zahl?: number };
/** 16 × 14 samt Zipfel, Ursprung an seiner Spitze. Ändert sich der Inhalt, baut `ansicht` eine neue und gibt die alte frei. */
erzeugeSprechblase(zeilen: readonly Blasenzeile[], leuchtet?: boolean): Hinweis
/** Ein einzelnes flaches Bild, Ursprung in der Mitte: fliegendes Pfötchen, Herz. */
erzeugeBild(modell: string): Hinweis
```

## Daten

| Feld | Bedeutung |
|---|---|
| `gaeste.ersterGastNach`, `ersterNachbarNach`, `neuerGastNach` | Wann jemand eintritt: nach dem ersten Bild, nach dem allerersten Servieren, nach dem Verlassen des Eingangs (Spanne) |
| `gaeste.hereinkommen`, `hinsetzen`, `schritt`, `winken`, `hinausgehen` | Der Weg. Hereinkommen endet vor dem Hinsetzen, Hinausgehen enthält den Hüpfer vom Hocker |
| `gaeste.ersteBestellungen`, `bestellungen` | Die Reihenfolge der Zeilen ist die in der Sprechblase. Eine weitere Sorte ist nur ein weiterer Eintrag |
| `gaeste.servierbrett` | `plaetze` wie bei der Ablage, aber ab der Mitte des Bretts. Die Zahl der Orte ist der Platz darauf |
| `gaeste.abkassieren` | Der Tippbereich: `breite` um den Gast, in y von 44 bis `bis` |
| `geld.sockel` | Prozent des Grundpreises bei Qualität 0. Bei 100 sind es 100 |
| `geld.trinkgeld`, `qualitaetsstufen[].trinkgeld` | Prozent auf die Grundpreise der bestellten Stücke |
| `ergibt.grundpreis`, `ergibt.bild` im Rezept | Preis eines Stücks und sein flaches Bild. Eine neue Sorte bringt beides selbst mit |

„Inhalte prüfen" meldet als Fehler: eine Bestellung mit unbekanntem Rezept oder mit mehr Stücken einer Art, als auf das Servierbrett passen, weniger `plaetze` in `theke` als Hocker, und ein fehlendes Modell aus `gaeste.arten`, `servierbrett`, `ergibt.bild`, dazu `bild-pfoetchen` und `bild-herz`. Nur `<gast>-satt` und `<gast>-winkt` sind ein Hinweis, denn dafür gibt es einen Ersatz.
