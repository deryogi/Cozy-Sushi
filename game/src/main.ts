import { erzeugeArbeitsplatz, stelleSzeneAuf } from './ansicht/index.ts';
import { inhalte, leseFinger, starteBildschleife } from './engine/index.ts';
import { erzeugeSpiel } from './gameplay/index.ts';
import { type Ereignis, griffAmTresen, inArbeitsflaeche, type MeldeEingabe, type Ort } from './schema/index.ts';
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
/** Über der Arbeitsfläche zählt ein Finger nur, wenn er dort kassiert, abräumt oder einen Teller vom Stapel nimmt. */
const zaehlt = (ort: Ort) => inArbeitsflaeche(ort) || griffAmTresen(spiel.stand, inhalte.balancing, ort) !== null;
leseFinger(canvas, melde, zaehlt);
const anzeigen = [erzeugeArbeitsplatz(buehne), erzeugeOberflaeche(oberflaeche)];

// Jeder Schritt ist gedeckelt, nach einem App-Wechsel geht das Spiel darum dort weiter, wo es war.
starteBildschleife((vergangen) => {
  wartend.push(...spiel.vergehen(vergangen));
  const ereignisse = wartend.splice(0);
  for (const anzeige of anzeigen) anzeige.aktualisiere(spiel, ereignisse, vergangen);
  buehne.zeichne();
});
