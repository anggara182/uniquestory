// Page contract for the library's render tools: DUR, render(t), EV, TEXTS, READY.
import { setup, render, texts } from './film.js';
await Promise.all(['900 40px BigShoulders', '600 40px Outfit', '700 40px Outfit'].map(f => document.fonts.load(f, 'A')));
const [words, cues] = await Promise.all(['vo/words.json', 'vo/cues.json'].map(async u => (await fetch(u)).json()));
const TL = setup(document.getElementById('c'), { words, cues });
window.DUR = TL.dur;
window.EV = TL.ev;
window.render = render;
window.TEXTS = texts;
window.READY = true;
