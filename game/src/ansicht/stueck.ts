/** Wie `aufstellung` beschreibt, was auf der Theke liegt. */
import type { Ort } from '../schema/index.ts';

/**
 * Ein Modell in einem Werkstück, mit seinem Versatz zur Mitte in %B. An `id` ist dasselbe Teil von Bild zu Bild
 * wiederzuerkennen, auch wenn Modell oder Werkstück wechseln. `drehung` in Grad steht nur beim Gekneteten, alles
 * andere liegt quer. War das Teil im Bild davor noch nicht zu sehen, kommt es aus `aus`, mit `wachsend` so schmal wie
 * das dort. Mit `eigen` nennt `aus` genau dieses Teil, nicht das Werkstück, aus dem es wurde. `kipp` (Grad) und `hub`
 * heben eine kippende Scheibe an, ohne das Werkstück zu verschieben, mit `stuerzt` kippt ein Maki-Stück auf seine
 * Schnittfläche und bleibt dabei über der Unterlage. `masse` streckt das Netz in Breite, Höhe und Tiefe. `rueckt`
 * schiebt es um `mal` Breiten des Modells `modell` und `dazu` %B nach rechts.
 */
export type Teil = {
  id: string;
  modell: string;
  versatz: Ort;
  drehung?: number;
  aus?: string;
  wachsend?: boolean;
  kipp?: number;
  hub?: number;
  stuerzt?: boolean;
  eigen?: boolean;
  masse?: [number, number, number];
  rueckt?: { modell: string; mal: number; dazu: number };
};

/**
 * Etwas, das an einem Ort liegt: ein Werkstück oder ein einzelnes Modell. `teile` von unten nach oben, mit `flach`
 * liegen sie nebeneinander auf gleicher Höhe. Von `von` gleitet es herein, wenn es neu dazukommt. `schwebt` heißt: Es
 * hängt am Finger. Mit `breite` (%B) ist es so klein wie auf der Ablage, mit `hoechstens` passt seine längste Seite
 * in dieses Maß. `fest` heißt: Sein Ort steht in jedem Augenblick fest, nichts gleitet ihm nach. `auf` nennt, worauf
 * es steht: null für den Lack, sonst der Name eines früheren Stücks. Ohne Angabe steht es auf allem, was darunterliegt.
 * `ab` ist die Höhe (y in %B), bis zu der von vorn schon aufgerollt ist.
 * `haengt` heißt: Es hängt mit allem anderen Angefangenen am Finger, ohne sein Gefüge zu verlieren. Nach `hinaus`
 * gleitet eine Unterlage, wenn sie nicht mehr gebraucht wird. Mit `jeStueck` (%B) ist jedes seiner Teile
 * so breit, ihre Abstände schrumpfen mit. `fussAuf` stellt es so hoch, wie `anteil` der Höhen dieser Modelle zusammen.
 */
export type Stueck = {
  name: string;
  ort: Ort;
  teile: Teil[];
  von?: Ort | undefined;
  schwebt?: boolean;
  breite?: number;
  hoechstens?: number;
  fest?: boolean;
  auf?: string | null;
  flach?: boolean;
  ab?: number;
  haengt?: boolean;
  hinaus?: Ort | undefined;
  jeStueck?: number;
  fussAuf?: { modelle: string[]; anteil: number };
};
