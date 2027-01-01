import { inArbeitsflaeche, type Ort } from '../schema/index.ts';
import { zuFlaeche } from './flaeche.ts';

/**
 * Bewegungen des einen zählenden Fingers, Orte in %B ab der Mitte der Arbeitsfläche.
 * `abbrechen` heißt: Die Geste ist ohne Absetzen vorbei (pointercancel, App verlassen, Bildgröße geändert).
 */
export type Fingereingabe =
  | { art: 'aufsetzen'; ort: Ort }
  | { art: 'ziehen'; ort: Ort }
  | { art: 'absetzen' }
  | { art: 'abbrechen' };

/**
 * Meldet jede Bewegung sofort, ohne auf das nächste Bild zu warten. Gibt eine Funktion zum Abmelden zurück.
 * `zaehlt` entscheidet, ob ein Finger zählt, der auf diesem Ort aufsetzt. Ohne Angabe gilt `inArbeitsflaeche`.
 */
export type LeseFinger = (
  flaeche: HTMLElement,
  melde: (eingabe: Fingereingabe) => void,
  zaehlt?: (ort: Ort) => boolean,
) => () => void;

type Geste = {
  finger: number;
  /** touch, mouse oder pen */
  geraet: string;
  /** Lage der Zeichenfläche beim Aufsetzen. Sie gilt für die ganze Geste, denn jede Größenänderung bricht ab. */
  rahmen: DOMRect;
  px: number;
  py: number;
};

/**
 * Liest den Finger auf `flaeche`, am Rechner auch die Maus (nur die linke Taste). `flaeche` muss den ganzen
 * Bildschirm füllen, danach richten sich die %B. Es zählt der Finger, dessen Ort beim Aufsetzen `zaehlt`, während kein
 * anderer zählt. Gefragt wird nur dann: Er zählt weiter, wohin er auch zieht. Wer woanders aufsetzt, zählt nie, auch
 * wenn er hineinrutscht oder `zaehlt` seinen Ort später annimmt, und sperrt niemanden.
 */
export const leseFinger: LeseFinger = (flaeche, melde, zaehlt = inArbeitsflaeche) => {
  const abmeldung = new AbortController();
  const nurAngemeldet = { signal: abmeldung.signal };
  let geste: Geste | undefined;

  const ort = ({ rahmen, px, py }: Geste) =>
    zuFlaeche(px - rahmen.left, py - rahmen.top, { breite: rahmen.width, hoehe: rahmen.height });

  /** Meldet nur wirkliche Ortswechsel: Manche Handys melden auch Druck und Größe des Fingers als Bewegung. */
  const ziehe = (laufend: Geste, { clientX, clientY }: PointerEvent) => {
    if (clientX === laufend.px && clientY === laufend.py) return;
    laufend.px = clientX;
    laufend.py = clientY;
    melde({ art: 'ziehen', ort: ort(laufend) });
  };

  const beende = (art: 'absetzen' | 'abbrechen') => {
    if (!geste) return;
    geste = undefined;
    melde({ art });
  };
  const brichAb = () => beende('abbrechen');

  flaeche.addEventListener(
    'pointerdown',
    (ereignis) => {
      if (ereignis.button !== 0) return;
      if (geste) {
        // `isPrimary` heißt: Vorher lag kein Finger auf. Der zählende ist also weg, ohne dass es gemeldet wurde.
        // Ohne diesen Ausweg bliebe das Spiel danach für jeden Finger taub.
        if (!ereignis.isPrimary || ereignis.pointerType !== geste.geraet) return;
        brichAb();
      }
      const neue: Geste = {
        finger: ereignis.pointerId,
        geraet: ereignis.pointerType,
        rahmen: flaeche.getBoundingClientRect(),
        px: ereignis.clientX,
        py: ereignis.clientY,
      };
      // Erst hier, nach dem Ausweg oben: Auch ein Finger, der selbst nicht zählt, zeigt, dass der alte weg ist.
      const start = ort(neue);
      if (!zaehlt(start)) return;
      // Ein Finger bleibt von selbst bei dem Element, auf dem er aufgesetzt hat, die Maus nur so.
      flaeche.setPointerCapture(ereignis.pointerId);
      geste = neue;
      melde({ art: 'aufsetzen', ort: start });
    },
    nurAngemeldet,
  );

  flaeche.addEventListener(
    'pointermove',
    (ereignis) => {
      if (ereignis.pointerId !== geste?.finger) return;
      // Der Browser meldet höchstens einmal je Bild und fasst die Punkte dazwischen zusammen.
      // Die Funktion fehlt in älteren Browsern und ohne https, die Liste darf leer sein.
      const punkte = ereignis.getCoalescedEvents?.() ?? [];
      for (const punkt of punkte.length > 0 ? punkte : [ereignis]) ziehe(geste, punkt);
    },
    nurAngemeldet,
  );

  flaeche.addEventListener(
    'pointerup',
    (ereignis) => {
      if (ereignis.pointerId !== geste?.finger) return;
      // `absetzen` nennt keinen Ort. Hob der Finger woanders ab als zuletzt gemeldet, gehört der Weg dorthin dazu.
      ziehe(geste, ereignis);
      beende('absetzen');
    },
    nurAngemeldet,
  );

  // `lostpointercapture` kommt auch nach jedem gewöhnlichen Absetzen, dann ist die Geste schon beendet.
  for (const art of ['pointercancel', 'lostpointercapture'] as const) {
    flaeche.addEventListener(art, ({ pointerId }) => pointerId === geste?.finger && brichAb(), nurAngemeldet);
  }
  flaeche.addEventListener('webglcontextlost', brichAb, nurAngemeldet);
  for (const art of ['blur', 'pagehide', 'resize'] as const) window.addEventListener(art, brichAb, nurAngemeldet);
  document.addEventListener('visibilitychange', () => document.hidden && brichAb(), nurAngemeldet);
  // Langes Drücken öffnet sonst je nach Browser ein Menü und beendet damit die Geste.
  flaeche.addEventListener('contextmenu', (ereignis) => ereignis.preventDefault(), nurAngemeldet);

  return () => abmeldung.abort();
};
