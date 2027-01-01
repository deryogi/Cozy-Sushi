# 0011 Die Ansicht gleicht die schräge Kamera aus

- Datum: 2026-12-31
- Status: gültig
- Entschieden von: architekt

## Kontext

Das Design-Dokument (2.1) misst alles so, wie der Spieler es auf dem Bildschirm sieht. Die Kamera schaut aber schräg, 52° von oben.
Das 48 tiefe Schneidebrett erscheint dadurch nur 41 %B hoch, der 30 tiefe Lachsblock 26. Die Oberseite des Blocks rutscht außerdem um 8 %B nach oben.
Linie und Finger lägen dann nicht dort, wo das Werkstück zu sehen ist. Entschieden wird jetzt, weil in Sprint 3 Modelle, Regeln und Ansicht für den Lachsschnitt gleichzeitig entstehen.

## Entscheidung

- `ansicht` übersetzt jeden Ort in %B über den Sehstrahl der Kamera auf die Höhe der Fläche, auf die der Finger zeigt.
- `ansicht` streckt alles, was auf der Theke liegt, in der Tiefe um 1,163 und gleicht aus, dass Höheres näher an der Kamera liegt.
- Modelle, Rezepte, Regeln und Design-Dokument bleiben unverändert.

Formeln, Tabelle und Ausnahmen stehen in der [Architektur](../architektur.md) unter „Vom Bildschirm in die Welt".

## Alternativen

- **Tiefere Modelle bauen:** Maße im Modell und im Design-Dokument wären nie mehr gleich, und jede Änderung an der Kamera träfe jedes Modell. In der Sicht schräg von oben (Phase 2) wären alle Speisen dauerhaft zu tief. Die Höhe löst es gar nicht.
- **Design 2.1 ändern, Maße gelten in der Welt:** Fingerwege, Toleranzen und Abstände sind Bildschirmmaße, denn der Finger liegt auf dem Glas. Die Regeln müssten dann die Kamera kennen, das verbietet [0006](0006-spielregeln-ohne-bildschirm.md).
- **Nur strecken, ohne Sehstrahl:** Eine feste Streckung trifft allein die Mitte. Am hinteren Rand der Arbeitsfläche läge ein Ort bei y = 44 um rund 4 Einheiten falsch, und die Höhe bliebe unberücksichtigt.
- **Den Lachsblock samt Vorderseite auf 30 %B bringen:** Er säße mittiger auf dem Brett. Jedes Werkstück bräuchte dann aber eine eigene Streckung, und die Messstrecke endete nicht mehr an seiner Schnittfläche.
- **Kamera steiler oder ohne Fluchtpunkt:** Die Gäste wären nicht mehr von vorn zu sehen, und der bestätigte Blick auf die Theke ginge verloren.

## Folgen

- Orte stimmen auf jedem Bildschirm und auch beim Heranrücken in M5 ohne Sonderregel.
- Größen stimmen genau in der Mitte. Am vorderen und hinteren Rand der Arbeitsfläche weichen Breiten um bis zu 8 % und Tiefen um bis zu 16 % ab, weil hinten alles kleiner wirkt.
- Runde Teller erscheinen rund statt oval, also eher wie von oben gesehen. Im Probebild fiel das nicht störend auf. Das Urteil hat der Stakeholder.
- In der Sicht schräg von oben passt die Streckung nicht. Sie muss dort während der Kamerafahrt auf 1 zurückgehen.
- Wer ein Werkstück auf die Theke stellt, muss die Regel kennen. Ein Test in `ansicht` belegt sie an mehreren Punkten (B-008).
- Überholt wäre die Entscheidung, wenn sich die Kamera während eines Handgriffs bewegen soll.
