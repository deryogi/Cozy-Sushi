# Datenvorlage für das Lachs-Maki (B-151)

Vom architekt für den game-designer. Gegen das Schema geprüft, die Zahlen sind Vorschläge nach Design-Dokument 2.5, 2.9 und 5.
Sobald die Daten eingetragen sind, wird diese Datei gelöscht.

## `game/content/rezepte/lachs-maki.json` (neu)

```json
{
  "id": "lachs-maki",
  "sushi": "maki",
  "zutaten": [{ "zutat": "nori", "menge": 1 }, { "zutat": "reis", "menge": 4 }, { "zutat": "lachs", "menge": 2 }],
  "ergibt": { "stuecke": 8, "modell": "lachs-maki", "breite": 6 },
  "werkstuecke": {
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
      "id": "lachs-einlegen",
      "geste": "ablegen",
      "aufbau": [
        { "modell": "bambusmatte", "ort": [11, 6], "von": [90, 6] },
        { "modell": "noriblatt", "ort": [11, 6] },
        { "modell": "reisfeld", "ort": [11, 1] }
      ],
      "gegenstand": "lachsstreifen",
      "start": { "zutat": "lachs" },
      "ziel": [11, -6],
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
        { "modell": "lachsstreifen", "ort": [0, -6] }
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

- **Schneiden ohne nähere Sicht:** Die Zahlen gelten für den ersten Probierstand ohne Heranrücken. Die Rolle ist 60 breit und 11 dick, so dick wie ein fertiges Stück. Bitte Design-Dokument 2.5 (M5) und Abschnitt 5 angleichen: nähere Sicht erst nach dem Urteil des Stakeholders.
- **`orte`:** Die Reihenfolge ist Absicht. Aus Teil n wird links Teil 2n, rechts Teil 2n + 1. So gehen die rechten Hälften nach außen, wie in 2.5 beschrieben.
- **Gerade Rolle, glatter Reisrand:** Die Fassungen je Note (2.5, M2 und M4) fehlen in dieser Vorlage. Sie kommen später ohne Code dazu, als Eintrag in `werkstuecke` mit `fassungNach` und je drei Modellen.

## `game/content/zutaten.json` (ans Ende von `zutaten`)

```json
{
  "id": "nori",
  "art": "blatt",
  "holen": 10,
  "fasst": 10,
  "regal": { "modell": "regal-nori", "ort": [13, 25] },
  "unterlage": { "modell": "nori-platz", "ort": [0, 0] },
  "modell": "nori-stapel-10",
  "durchmesser": 24,
  "fuellstaende": [
    { "ab": 1, "modell": "nori-stapel-1" },
    { "ab": 2, "modell": "nori-stapel-2" },
    { "ab": 3, "modell": "nori-stapel-3" },
    { "ab": 4, "modell": "nori-stapel-4" },
    { "ab": 5, "modell": "nori-stapel-5" },
    { "ab": 6, "modell": "nori-stapel-6" },
    { "ab": 7, "modell": "nori-stapel-7" },
    { "ab": 8, "modell": "nori-stapel-8" },
    { "ab": 9, "modell": "nori-stapel-9" },
    { "ab": 10, "modell": "nori-stapel-10" }
  ]
}
```

Der geholte Stapel liegt auf dem gleichen Brettchen, das links sein Platz ist. Die Reihenfolge in der Datei (Reis, Lachs, Nori) ist die, in der die Hilfe-Hand Fehlendes holt.

## `game/content/balancing/balancing.json`

| Feld | Änderung |
|---|---|
| `grenzwerte.legen` | streichen |
| `ablauf.umlegen` | neu: `0.4`, die Zeit zwischen zwei Schnitten |
| `zutatenreihe.plaetze` | ans Ende: `{ "modell": "nori-platz", "ort": [-35, 28], "nur": "nori" }` |

Die Grenze zwischen den Plätzen der Ablage braucht kein Feld: Es zählt das Stück, das dem Finger am nächsten liegt.

## `game/content/texte/de.json`

```json
{ "rezept.lachs-maki": "Lachs-Maki", "handgriff.lachs-einlegen": "Lachs einlegen" }
```

Die übrigen Handgriffe haben ihren Text schon.
