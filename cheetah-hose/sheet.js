// sheet.js — model sheet (?mode=sheet): the cast in a few poses, for checking the design
import * as T from './engine/toon.js';
import { cat, car, pump, speedo, sun, meat, bird, boot, battery, C } from './cast.js';
export function sheet(t) {
  const g = T.g; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = C.sky; g.fillRect(0, 0, 1080, 1920);
  T.frame(t);
  cat({ x: 250, y: 620, k: .95, eyes: { lx: .3 }, mouth: { type: 'grin' }, armL: { x: -110, y: -200, hand: 'open' }, armR: { x: 120, y: -390, hand: 'thumb', front: true }, num: '1' });
  cat({ x: 780, y: 620, k: .95, run: { ph: 1.2 }, lean: .18, look: 1, eyes: { lx: 1 }, mouth: { type: 'beam' }, armL: { x: -90, y: -330, hand: 'fist' }, armR: { x: 110, y: -250, hand: 'fist', front: true }, tail: { a: 3.0, curl: -.4 } });
  cat({ x: 250, y: 1260, k: .95, kind: 'lion', brows: 'angry', mouth: { type: 'grin' }, eyes: { lx: .5 }, armL: { x: -110, y: -220, hand: 'open' }, armR: { x: 110, y: -260, hand: 'grab', front: true, hold: (x, y) => meat(x + 30, y - 20, .8, -.6) } });
  cat({ x: 780, y: 1260, k: .95, kind: 'hyena', lean: .12, mouth: { type: 'grin' }, eyes: { lx: -.5, type: 'open' }, armL: { x: -110, y: -220, hand: 'grab' }, armR: { x: 110, y: -200, hand: 'open', front: true } });
  car(260, 1880, .8, { eyes: { type: 'wide' }, mouth: { type: 'wavy' }, rot: t * 3 });
  pump(620, 1880, .7, { mouth: { type: 'o' }, eyes: { type: 'wide' } });
  speedo(900, 1500, 140, 100, { eyes: { type: 'wide' }, mouth: { type: 'o' } });
  sun(900, 1760, 70, {}); bird(560, 1420, 1, { beakOpen: 1 }); boot(140, 1440, .8); battery(560, 1560, 1, .3);
}
