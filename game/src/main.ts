import { erzeugeArbeitsplatz, stelleSzeneAuf } from './ansicht/index.ts';
import { inhalte, leseFinger, starteBildschleife } from './engine/index.ts';
import { erzeugeSpiel } from './gameplay/index.ts';
import type { Ereignis, MeldeEingabe } from './schema/index.ts';
import { erzeugeOberflaeche, zeigeVersion } from './ui/index.ts';

const canvas = document.querySelector<HTMLCanvasElement>('#bild')!;
const oberflaeche = document.querySelector<HTMLElement>('#oberflaeche')!;

const buehne = stelleSzeneAuf(canvas, 'theke');
const passeAn = () => buehne.setzeGroesse(window.innerWidth, window.innerHeight, window.devicePixelRatio);
window.addEventListener('resize', passeAn);
passeAn();

zeigeVersion(oberflaeche, __VERSION__);

const spiel = erzeugeSpiel(inhalte, null, Date.now());
/** Was seit dem letzten Bild passiert ist. Eingaben wirken sofort, zu sehen sind sie mit dem nächsten Bild. */
const wartend: Ereignis[] = [];
const melde: MeldeEingabe = (eingabe) => void wartend.push(...spiel.eingabe(eingabe));
leseFinger(canvas, melde);
const anzeigen = [erzeugeArbeitsplatz(buehne), erzeugeOberflaeche(oberflaeche, melde)];

/**
 * Bildzeit seit dem ersten Bild. Jeder Schritt ist gedeckelt, nach einem App-Wechsel gehen Auftritt und Spiel darum
 * dort weiter, wo sie waren.
 */
let sekunden = 0;
starteBildschleife((vergangen) => {
  wartend.push(...spiel.vergehen(vergangen));
  const ereignisse = wartend.splice(0);
  for (const anzeige of anzeigen) anzeige.aktualisiere(spiel, ereignisse, vergangen);
  sekunden += vergangen;
  buehne.zeigeAuftritt(sekunden);
  buehne.zeichne();
});
