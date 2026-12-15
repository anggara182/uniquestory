// Page contract for the library's render tools: DUR, render(t), EV, TEXTS, READY.  ?mode=sheet → model sheet
import * as T from './engine/toon.js';
const Q = new URLSearchParams(location.search), MODE = Q.get('mode') || 'film';
const cv = document.getElementById('c');
await document.fonts.ready;
for (const f of ['40px Shrikhand', '40px Limelight', '40px "IM Fell English SC"']) await document.fonts.load(f, 'A');
if (MODE === 'sheet') {
  T.init(cv); const { sheet } = await import('./sheet.js');
  window.DUR = 2; window.render = t => sheet(t);
} else {
  const [words, cues] = await Promise.all(['vo/words.json', 'vo/cues.json'].map(async u => (await fetch(u)).json()));
  const F = await import('./film.js');
  const TL = F.setup(cv, { words, cues });
  window.DUR = TL.dur; window.EV = TL.ev; window.TEXTS = F.texts; window.render = F.render;
}
window.READY = true;
