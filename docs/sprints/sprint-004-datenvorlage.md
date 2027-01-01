# Datenvorlage für Sprint 4, Etappe 1

Für den game-designer. Die Zahlen stammen aus dem Design-Dokument (2.9, 5). Mit ihnen sind die Dateien nach dem Schema gültig.
Löschen, sobald die Werte in `game/content/` stehen: Maßgeblich sind dann nur noch die Datendateien.

**Vorher löschen:** `game/content/rezepte/gurken-maki.json`. Das Rezept beschreibt Handgriffe, die es nicht mehr gibt. In Etappe 2 kommt dafür `lachs-maki.json`.

## `game/content/zutaten.json` (ganz ersetzen)

Nur was hier steht, liegt im Regal. Die Zahl der Schnitte ist immer `holen` − 1. Die Linie muss eine Scheibe neben der rechten Kante des Blocks liegen, das prüft das Schema.

```json zutaten
{
  "zutaten": [
    {
      "id": "reis",
      "art": "reis",
      "holen": 20,
      "fasst": 20,
      "regal": { "modell": "regal-reis", "ort": [13, 0] },
      "unterlage": { "modell": "holzzuber", "ort": [0, 0] },
      "modell": "zuberreis",
      "durchmesser": 30,
      "fuellstaende": [
        { "ab": 1, "modell": "schuessel-reis-1" },
        { "ab": 5, "modell": "schuessel-reis-2" },
        { "ab": 11, "modell": "schuessel-reis-3" },
        { "ab": 16, "modell": "schuessel-reis-4" }
      ]
    },
    {
      "id": "lachs",
      "art": "fisch",
      "holen": 8,
      "fasst": 16,
      "regal": { "modell": "regal-lachs", "ort": [13, -25] },
      "unterlage": { "modell": "schneidebrett", "ort": [11, 0] },
      "schneiden": {
        "linie": { "von": [23, 20], "bis": [23, -20], "messVon": [23, 15], "messBis": [23, -15] },
        "block": { "modell": "lachsblock-scheibe", "ort": [5, 0], "breite": 48 },
        "faecher": { "modell": "lachs-geschnitten", "ort": [38, 0], "abstand": [0, -2] }
      },
      "durchmesser": 34,
      "fuellstaende": [
        { "ab": 1, "modell": "schuessel-lachs-1" },
        { "ab": 3, "modell": "schuessel-lachs-2" },
        { "ab": 6, "modell": "schuessel-lachs-3" },
        { "ab": 9, "modell": "schuessel-lachs-4" }
      ]
    }
  ]
}
```

## `game/content/rezepte/lachs-nigiri.json` (ganz ersetzen)

Die erste Zutat beginnt den Durchgang. `"start": { "zutat": "lachs" }` heißt: Der Spieler nimmt sie aus ihrer Schüssel.

```json rezept
{
  "id": "lachs-nigiri",
  "sushi": "nigiri",
  "zutaten": [{ "zutat": "reis", "menge": 1 }, { "zutat": "lachs", "menge": 1 }],
  "ergibt": { "stuecke": 1, "modell": "lachs-nigiri", "breite": 14 },
  "werkstuecke": {
    "reisballen": [{ "modell": "reisballen", "fassungNach": "reis-formen" }],
    "nigiri": [
      { "modell": "reisballen", "fassungNach": "reis-formen" },
      { "modell": "lachsscheibe", "versatzNach": "fisch-auflegen" }
    ]
  },
  "handgriffe": [
    {
      "id": "reis-formen",
      "geste": "kreisen",
      "aufbau": [],
      "mitte": [0, 0],
      "breite": 44,
      "hoehe": 34,
      "runden": 2,
      "stufen": [
        { "ab": 0, "modell": "reishaeufchen" },
        { "ab": 240, "modell": "reis-halb-geformt" },
        { "ab": 480, "modell": "reis-fast-fertig" }
      ],
      "wird": "reisballen"
    },
    {
      "id": "fisch-auflegen",
      "geste": "ablegen",
      "aufbau": [{ "modell": "reisballen", "ort": [0, 10] }],
      "gegenstand": "lachsscheibe",
      "start": { "zutat": "lachs" },
      "ziel": [0, 10],
      "versatz": "auflegen"
    },
    {
      "id": "andruecken",
      "geste": "tippen",
      "aufbau": [{ "modell": "nigiri", "ort": [0, 0] }],
      "markierungen": [[-10, 0], [10, 0]],
      "rueckt": "fisch-auflegen"
    },
    {
      "id": "anrichten",
      "geste": "ablegen",
      "aufbau": [{ "modell": "teller", "ort": [0, 16], "von": [75, 16] }],
      "gegenstand": "nigiri",
      "start": [0, -26],
      "ziel": [0, 16],
      "versatz": "anrichten"
    }
  ]
}
```

## `game/content/balancing/balancing.json`

- `vorDemChef` entfällt ganz, in `ablauf` entfällt `tellerGleitet`.
- In `gesten` kommen zwei Werte dazu, in `bewegung` einer. Die übrigen bleiben.
- `ablauf` und `ablage` ganz ersetzen. `teller`, `zutatenreihe` und `lager` sind neu.
- `teller.ort` muss das `ziel` des letzten Handgriffs in jedem Rezept sein.

```json balancing
{
  "gesten": { "reiheGreifradius": 10, "beginnenZielradius": 30 },
  "bewegung": { "wachsen": 0.2 },
  "ablauf": {
    "uebergang": 0.4,
    "hilfeNach": 4,
    "bluetenAbstand": 0.3,
    "bluetenStehen": 1,
    "ablageHerein": 0.6,
    "tellerHinaus": 0.4,
    "regalAuf": 0.4,
    "regalZu": 0.4,
    "nachruecken": 0.2,
    "faechern": 0.4,
    "eingeraeumt": 0.4
  },
  "teller": { "modell": "teller", "durchmesser": 44, "ort": [0, 16] },
  "zutatenreihe": {
    "breite": 18,
    "plaetze": [
      { "modell": "schuessel", "ort": [-38, 7] },
      { "modell": "schuessel", "ort": [-38, -13] },
      { "modell": "schuessel", "ort": [-38, -33] }
    ]
  },
  "lager": {
    "tuer": { "modell": "lagertuer", "ort": [38, 16], "breite": 18, "hoehe": 24 },
    "regal": { "modell": "regal", "ort": [13, 0], "breite": 74, "hoehe": 76 },
    "brett": { "breite": 70, "hoehe": 23 }
  },
  "ablage": {
    "modell": "ablage",
    "ort": [30, -24],
    "breite": 32,
    "hoehe": 30,
    "fangbereich": 20,
    "plaetze": [
      { "sushi": "nigiri", "stuecke": [[30, -16]] },
      {
        "sushi": "maki",
        "stuecke": [
          [19.5, -26.5], [26.5, -26.5], [33.5, -26.5], [40.5, -26.5],
          [19.5, -33.5], [26.5, -33.5], [33.5, -33.5], [40.5, -33.5]
        ]
      }
    ]
  }
}
```

**Empfehlung:** Die Schüsseln gleich auf x = −35 statt −38 legen. Bei −38 liegt ein Teil ihrer Greiffläche in der Randzone, in der Android die Zurück-Geste erkennt. Bei −35 bleiben 4 %B zum Teller und 1 %B zum Schneidebrett. Die Orte im Design-Dokument 5 ziehen dann mit.

## `game/content/texte/de.json` (Bereich des ui-entwicklers)

Streichen: `knopf.lachs-nigiri`, `rezept.gurken-maki`, `handgriff.gurke-legen`, `handgriff.fisch-schneiden`. Neu: nichts. Das Wort „Lager" gehört zum Modell der Tür, wie eine Schnitzerei.
