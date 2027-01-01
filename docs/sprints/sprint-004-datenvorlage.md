# Sprint 4, Nachtrag: Lachs fürs Maki in Streifen schneiden (E-057)

Vorlage des Architekten für die Daten und Aufträge je Rolle. Der Ablauf steht in `docs/architektur.md`, „M3: Lachs in Streifen schneiden".
Die Datei unten besteht das Schema. Mit ihr läuft ein ganzes Maki durch die heutigen Regeln, ohne Änderung an `spiel.ts`.

## `game/content/rezepte/lachs-maki.json`

```json
{
  "id": "lachs-maki",
  "sushi": "maki",
  "zutaten": [{ "zutat": "nori", "menge": 1 }, { "zutat": "reis", "menge": 4 }, { "zutat": "lachs", "menge": 1 }],
  "ergibt": { "stuecke": 8, "modell": "lachs-maki", "breite": 6 },
  "werkstuecke": {
    "lachsstreifen-paar": [
      { "modell": "lachsstreifen-vorn", "neben": [11, -4] },
      { "modell": "lachsstreifen-hinten", "neben": [-11, 4] }
    ],
    "maki-bluete": [
      { "modell": "lachs-maki", "neben": [0, 0] },
      { "modell": "lachs-maki", "neben": [9.9, -7.9] },
      { "modell": "lachs-maki", "neben": [-9.9, -7.9] },
      { "modell": "lachs-maki", "neben": [0, -12.7] },
      { "modell": "lachs-maki", "neben": [-12.4, 2.8] },
      { "modell": "lachs-maki", "neben": [12.4, 2.8] },
      { "modell": "lachs-maki", "neben": [-5.5, 11.4] },
      { "modell": "lachs-maki", "neben": [5.5, 11.4] }
    ]
  },
  "handgriffe": [
    {
      "id": "noriblatt-legen",
      "geste": "ablegen",
      "aufbau": [],
      "gegenstand": "noriblatt",
      "start": { "zutat": "nori" },
      "ziel": [11, 6],
      "versatz": "auflegen"
    },
    {
      "id": "reis-verteilen",
      "geste": "ausstreichen",
      "aufbau": [
        { "modell": "bambusmatte", "ort": [11, 6], "von": [90, 6] },
        { "modell": "noriblatt", "ort": [11, 6] }
      ],
      "start": { "zutat": "reis" },
      "haufen": "reishaeufchen",
      "feldVon": [-19, -18],
      "feldBis": [41, 20],
      "spalten": 10,
      "zeilen": 6,
      "noetig": 57,
      "wird": "reisfeld"
    },
    {
      "id": "lachs-hinlegen",
      "geste": "ablegen",
      "aufbau": [
        { "modell": "bambusmatte", "ort": [11, 6], "von": [90, 6] },
        { "modell": "noriblatt", "ort": [11, 6] },
        { "modell": "reisfeld", "ort": [11, 1] }
      ],
      "gegenstand": "lachsscheibe",
      "start": { "zutat": "lachs" },
      "ziel": [11, -34],
      "versatz": "auflegen"
    },
    {
      "id": "lachs-schneiden",
      "geste": "linie",
      "aufbau": [
        { "modell": "bambusmatte", "ort": [11, 6], "von": [90, 6] },
        { "modell": "noriblatt", "ort": [11, 6] },
        { "modell": "reisfeld", "ort": [11, 1] }
      ],
      "schnitte": [
        {
          "linie": { "von": [-14, -34], "bis": [36, -34], "messVon": [-6, -34], "messBis": [28, -34] },
          "modell": "lachsscheibe",
          "orte": [[11, -34]]
        }
      ]
    },
    {
      "id": "lachs-einlegen",
      "geste": "ablegen",
      "aufbau": [
        { "modell": "bambusmatte", "ort": [11, 6], "von": [90, 6] },
        { "modell": "noriblatt", "ort": [11, 6] },
        { "modell": "reisfeld", "ort": [11, 1] }
      ],
      "gegenstand": "lachsstreifen-paar",
      "start": [11, -34],
      "ziel": [11, -2],
      "versatz": "auflegen"
    },
    {
      "id": "rollen",
      "geste": "rollen",
      "reiheWeg": true,
      "aufbau": [
        { "modell": "bambusmatte", "ort": [0, 6], "von": [90, 6] },
        { "modell": "noriblatt", "ort": [0, 6] },
        { "modell": "reisfeld", "ort": [0, 1] },
        { "modell": "lachsstreifen-paar", "ort": [0, -2] }
      ],
      "weg": 48,
      "kante": [0, -18],
      "rolle": "mattenrolle",
      "abschnitte": 3,
      "wird": "lachs-maki-rolle"
    },
    {
      "id": "schneiden",
      "geste": "linie",
      "reiheWeg": true,
      "aufbau": [{ "modell": "schneidebrett", "ort": [0, -6], "von": [90, -6] }],
      "schnitte": [
        {
          "linie": { "von": [0, 16], "bis": [0, -16], "messVon": [0, 5.5], "messBis": [0, -5.5] },
          "modell": "lachs-maki-rolle",
          "orte": [[0, 0]]
        },
        {
          "linie": { "von": [0, 21], "bis": [0, -21], "messVon": [0, 11], "messBis": [0, -11] },
          "modell": "lachs-maki-haelfte",
          "orte": [[0, -5.5], [0, 5.5]]
        },
        {
          "linie": { "von": [0, 32], "bis": [0, -32], "messVon": [0, 22], "messBis": [0, -22] },
          "modell": "lachs-maki-viertel",
          "orte": [[0, -5.5], [0, -16.5], [0, 5.5], [0, 16.5]]
        }
      ]
    },
    {
      "id": "anrichten",
      "geste": "ablegen",
      "reiheWeg": true,
      "aufbau": [{ "modell": "teller", "ort": [0, 16], "von": [75, 16] }],
      "gegenstand": "maki-bluete",
      "start": [0, -26],
      "ziel": [0, 16],
      "versatz": "anrichten"
    }
  ]
}
```

## Weitere Daten

- `game/content/texte/de.json`: `"handgriff.lachs-hinlegen": "Lachs hinlegen"` und `"handgriff.lachs-schneiden": "Lachs schneiden"`. „Lachs einlegen" bleibt.
- `game/content/balancing/balancing.json`: `gesten.ablegenGreifradius` von 20 auf **28**. Die Streifen sind 56 breit. Mit 20 lassen sich ihre Enden nicht greifen, und am rechten Ende hebt der Finger nach dem Schnitt ab. Die Tests der Regeln vertragen den Wert.

## Zahlen, die der game-designer bestätigt

| Zahl | Platzhalter | Grund |
|---|---|---|
| Mitte der Scheibe | (11, −34) | 2 Abstand zur Matte und zum Ende der Arbeitsfläche |
| Sichtbare Linie | x = −14 bis 36 | 8 über jedes Ende der Scheibe hinaus, 12 Abstand zur unteren Schüssel |
| Messstrecke | x = −6 bis 28 | die ganze Scheibe |
| Versatz der Streifen | (11, −4) und (−11, 4) | zusammen 56 breit und 16 tief |
| Ziel auf dem Reis | (11, −2), beim Rollen (0, −2) | vordere Kante bei y = −10 wie bisher |

**Am Probierstand beobachten:** Start und Ziel der Streifen liegen nur 32 auseinander, und Gezogenes schwebt 10 über dem Finger. Wer sie nur 5 bis 12 nach oben schiebt, hat sie schon abgelegt, mit der Note Eigenwillig. Sauber sind 18 bis 26.

## Aufträge je Rolle

Reihenfolge: zuerst der game-designer, dann technical-artist und gameplay-entwickler gleichzeitig, zuletzt der engine-entwickler.

### game-designer

Übernimm das Rezept, die zwei Texte und den Greifradius von oben und bestätige oder ändere die Zahlen der Tabelle. Ziehe das Design-Dokument nach: 2 (Übersicht, acht statt sechs Handgriffe), 2.3 (Greifradius), 2.5 (Verbrauch 1 Scheibe, M3 in drei Schritten), 2.6 (Beispiele mit acht Noten), 2.9 (Verbrauch) und 5 (das Schneidebrett liegt bei diesem Schnitt nicht da, die Scheibe liegt auf dem Lack). Prüfe mit `npm run inhalte`. Dass danach Tests von `gameplay` und `engine` rot sind, ist erwartet.

### technical-artist

Baue im Erzeuger zwei Modelle, `lachsstreifen-vorn` und `lachsstreifen-hinten`, je 34 × 4 × 8 (Breite, Höhe, Tiefe). Sie sind die vordere und die hintere Hälfte der `lachsscheibe`, Würfel für Würfel: Aneinandergelegt ergeben sie genau die Scheibe, damit beim Schnitt nichts springt. Der Umriss der Scheibe ist schräg, darum bleiben am Rand des Rasters Spalten leer. Das Raster bleibt trotzdem 34 breit, sonst verschiebt sich die Mitte. Der Test, der volle Kästen verlangt, braucht dafür eine Ausnahme. Der alte `lachsstreifen` (56 × 4 × 8) entfällt samt Erzeuger und Test, denn kein Rezept nennt ihn mehr. `lachsscheibe`, Rolle, Hälften, Viertel und Stücke bleiben.

### gameplay-entwickler

**Regeln:** `spiel.ts` und die Gesten brauchen keine Änderung. Zu tun sind die Tests: `makiHandgriff(…, 'linie')` findet jetzt zuerst `lachs-schneiden`, die Rolle heißt `'schneiden'`. `MAKI_HANDGRIFFE` in `spielen.probe.ts` bekommt acht Einträge, und abgezogen wird der Lachs in `nie-erzeugen.test.ts` bei `lachs-hinlegen`. Neu zu prüfen: Verbrauch und Sorte beim Hinlegen, `abbrechen` bei allen drei Handgriffen, ein Schnitt ohne `umlegen`.

**Ansicht:** Die Scheibe kommt aus der Schüssel auf den Lack vor der Matte, mit Umriss am Ziel. Dann liegt die gestrichelte Linie waagerecht darüber, und die Hilfe-Hand zieht von links nach rechts. Nach dem Schnitt rücken die Hälften im Übergang auseinander und gleiten auf ihre versetzten Plätze. Beide hängen zusammen am Finger, am Ziel auf dem Reis liegt ihr Umriss. Beim Rollen liegen beide da und verschwinden unter der Rolle. An diesen Stellen nimmt der Code heute an, dass `linie` und `neben` nur die Rolle und ihre Stücke meinen:

- `maki.ts`, `geschnittene`: Die Scheibe liegt auf dem Lack, nicht auf `aufbau[0]`. Das ist hier die Matte.
- `maki.ts`, `vomBrett`: teilt nur nach links und rechts und kippt die Teile. Hier teilt der Schnitt nach vorn und hinten, und nichts kippt. `rueckt` in `stueck.ts` kennt nur die Breite.
- `stueckId` in `aufstellung.ts`, `maki.ts` und `rueckmeldung.ts`: Scheibe und Streifen dürfen nicht heißen wie die Rolle und ihre Stücke, sonst wird aus einem Streifen die Rolle.
- `aufstellung.ts`, `rollend` und `ab` in `arbeitsplatz.ts`: Jeder Streifen wird für sich eingerollt, beide liegen gleich hoch auf dem Reis.
- `fuehrungen.ts`, `zielbild`: Die Ellipse um mehrere Teile rechnet mit runden Stücken. Um die Streifen gehört ihr Umriss.

Fertig, wenn Bilder von jedem der drei Handgriffe, vom Auseinanderrücken und vom halben Rollen stimmen.

### engine-entwickler

„Inhalte prüfen" braucht keinen neuen Code. In `inhalte-pruefen.test.ts` muss `handgriff('linie', maki())` den Handgriff `schneiden` meinen. In `tests/maki.browser.ts` ebenso `geste('linie')`. `spieler.ts` spielt die neuen Handgriffe schon aus den Daten. Ergänze im Test mit dem App-Wechsel eine Unterbrechung mitten im Lachsschnitt: Die andere Hälfte genügt danach.
