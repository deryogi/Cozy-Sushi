import { type Bildschirm, inhalte, texte } from '../engine/index.ts';
import { lage, type MeldeEingabe, type Spielstand } from '../schema/index.ts';
import { aufDemSchirm } from './lage-auf-dem-schirm.ts';

/** So weit darf ein Finger beim Tippen wandern, in CSS-Pixeln (wie Androids Schwelle von 8 dp). */
const TIPP_SPIEL = 8;

/**
 * Je Sorte, die der Spieler machen kann, ein Knopf an der Stelle, wo sonst der Teller liegt. Zu sehen sind die Knöpfe
 * nur, wenn dort nichts liegt. Einen gesperrten Knopf gibt es nicht.
 */
export function erzeugeKnoepfe(ziel: HTMLElement, melde: MeldeEingabe) {
  const { knopf: groesse, knoepfe } = inhalte.balancing.vorDemChef;

  const gebaut = knoepfe.map(({ rezept, ort }) => {
    const beschriftung = texte[`knopf.${rezept}`];
    if (!beschriftung) throw new Error(`Text "knopf.${rezept}" fehlt in content/texte/de.json`);
    const knopf = document.createElement('button');
    knopf.type = 'button';
    knopf.className = 'knopf';
    knopf.textContent = beschriftung;
    knopf.hidden = true;

    const tippe = () => {
      if (knopf.hidden) return;
      // Sofort weg, nicht erst mit dem nächsten Bild: So startet ein schneller zweiter Tipp nichts.
      knopf.hidden = true;
      melde({ art: 'durchgangBeginnen', rezept });
    };
    // Nicht `click`: Das bleibt aus, solange schon ein anderer Finger liegt, etwa der Daumen am Rand. Wer außerhalb
    // der Arbeitsfläche aufsetzt, darf aber niemanden sperren (Design-Dokument 2.2).
    let finger: { nummer: number; x: number; y: number } | null = null;
    knopf.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      finger = { nummer: e.pointerId, x: e.clientX, y: e.clientY };
      knopf.setPointerCapture(e.pointerId);
    });
    knopf.addEventListener('pointercancel', () => (finger = null));
    knopf.addEventListener('pointerup', (e) => {
      if (e.pointerId !== finger?.nummer) return;
      const { x, y } = finger;
      finger = null;
      // Chrome gibt dem Knopf auch einen Finger, der knapp daneben tippt. Das gilt als Tipp, solange er dabei ruht.
      // Sonst zählt, ob er auf dem Knopf abhebt.
      const ruht = Math.hypot(e.clientX - x, e.clientY - y) <= TIPP_SPIEL;
      const r = knopf.getBoundingClientRect();
      if (ruht || (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)) tippe();
    });
    // Tastatur: Ein Klick ohne Zeiger hat `detail` 0.
    knopf.addEventListener('click', (e) => e.detail === 0 && tippe());
    knopf.addEventListener('contextmenu', (e) => e.preventDefault());
    ziel.append(knopf);
    return { knopf, ort };
  });

  return (stand: Readonly<Spielstand>, bildschirm: Bildschirm) => {
    const frei = lage(stand) === 'frei';
    const pb = bildschirm.breite / 100;
    for (const { knopf, ort } of gebaut) {
      const [x, y] = ort;
      const platz = aufDemSchirm(x - groesse.breite / 2, y + groesse.hoehe / 2, bildschirm);
      knopf.hidden = !frei;
      knopf.style.left = `${platz.links}px`;
      knopf.style.top = `${platz.oben}px`;
      knopf.style.width = `${groesse.breite * pb}px`;
      knopf.style.height = `${groesse.hoehe * pb}px`;
    }
  };
}
