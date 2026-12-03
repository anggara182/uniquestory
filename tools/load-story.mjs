// Load a story (engine + style + optional VO timings + story file) in Node,
// exactly as index.html does in the browser.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
export const storyId = () => arg('story', 'jar-id');

export function loadStory(id = storyId(), { draw = false } = {}) {
  const storyFile = path.join(root, 'stories', `${id}.js`);
  if (!existsSync(storyFile)) throw new Error(`story not found: stories/${id}.js`);
  const ctx = vm.createContext({ Math, console, JSON });
  ctx.window = ctx;
  const files = ['src/engine.js', ...(draw ? ['src/draw.js'] : []), 'src/style.js'];
  const voFile = path.join('stories', `${id}.vo.js`);
  if (existsSync(path.join(root, voFile))) files.push(voFile);
  files.push(path.join('stories', `${id}.js`));
  for (const f of files) vm.runInContext(readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  return { S: ctx.STORY, ENG: ctx.ENG, id };
}
