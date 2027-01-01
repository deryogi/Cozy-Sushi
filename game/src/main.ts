import { stelleSzeneAuf } from './ansicht/index.ts';
import { leseFinger, starteBildschleife } from './engine/index.ts';
import { zeigeVersion } from './ui/index.ts';

const canvas = document.querySelector<HTMLCanvasElement>('#bild')!;
const oberflaeche = document.querySelector<HTMLElement>('#oberflaeche')!;

const buehne = stelleSzeneAuf(canvas, 'theke');
const passeAn = () => buehne.setzeGroesse(window.innerWidth, window.innerHeight, window.devicePixelRatio);
window.addEventListener('resize', passeAn);
passeAn();

// Noch hört niemand zu: Empfänger werden die Spielregeln, sobald es etwas zu tun gibt (B-009).
leseFinger(canvas, () => {});

zeigeVersion(oberflaeche, __VERSION__);

/** Bildzeit seit dem ersten Bild. Jeder Schritt ist gedeckelt, nach einem App-Wechsel geht der Auftritt darum dort weiter, wo er war. */
let sekunden = 0;
starteBildschleife((vergangen) => {
  sekunden += vergangen;
  buehne.zeigeAuftritt(sekunden);
  buehne.zeichne();
});
