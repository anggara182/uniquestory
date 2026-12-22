// node publish/covers/render.mjs <id> "<title with *highlight*>" [frameSecond] [dy=..&gy=..&hy=..&hh=..]  → publish/covers/<id>.jpg
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright'); import { spawnSync } from 'node:child_process'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), [id, t, sec, extra] = process.argv.slice(2); // extra: 'dy=200&gy=1460&hh=420'
if (sec) spawnSync('ffmpeg', ['-loglevel', 'error', '-y', '-ss', sec, '-i', path.join(here, '../..', id, 'video-sketch.mp4'), '-frames:v', '1', '-q:v', '2', path.join(here, id + '.frame.jpg')]);
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + path.join(here, 'cover.html') + '?' + new URLSearchParams({ id, t, ...Object.fromEntries(new URLSearchParams(extra || '')) }));
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(here, id + '.jpg'), type: 'jpeg', quality: 92 }); await b.close(); console.log('ok', id);
