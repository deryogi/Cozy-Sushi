import { stelleSzeneAuf } from './ansicht/index.ts';
import { starteBildschleife } from './engine/index.ts';
import { zeigeVersion } from './ui/index.ts';

const canvas = document.querySelector<HTMLCanvasElement>('#bild')!;
const oberflaeche = document.querySelector<HTMLElement>('#oberflaeche')!;

const buehne = stelleSzeneAuf(canvas, 'beispiel');
const passeAn = () => buehne.setzeGroesse(window.innerWidth, window.innerHeight, window.devicePixelRatio);
window.addEventListener('resize', passeAn);
passeAn();

zeigeVersion(oberflaeche, __VERSION__);
starteBildschleife(() => buehne.zeichne());
