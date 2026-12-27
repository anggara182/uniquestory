// Export frames from index.html (headless Chromium) and encode with ffmpeg.
//   node tools/render.mjs [--story jar-id]   -> out/<story>/video.mp4 (1080x1920, with out/<story>/audio.wav if present)
//   node tools/render.mjs --scale 0.5        -> 540x960 quick draft
//   node tools/render.mjs --stills 1,8.5,20  -> out/still_<t>.png (for checking frames)
//   add --guides to overlay the centre cross / centre zone / caption band / red safe frame (framing QA) and print hitbox corrections
//   node tools/render.mjs --from 20 --to 30  -> render a section only
//   node tools/render.mjs --workers 3        -> parallel Chromium workers (default: cores - 1)
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import os from 'node:os';
import { existsSync, writeFileSync, mkdirSync, mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const scale = parseFloat(arg('scale', '1'));
const story = arg('story', 'jar-id');
const outDir = path.join(root, 'out', story);
const out = path.resolve(root, arg('out', path.join('out', story, 'video.mp4')));
mkdirSync(outDir, { recursive: true });

// 3D stories (S.world3d → src3d/runtime.js) load ES modules, which need http: serve the repo locally,
// and run WebGL on SwiftShader (no GPU in the container).
const is3D = /world3d\s*:|STYLE\.aturan/.test(readFileSync(path.join(root, 'stories', `${story}.js`), 'utf8'));
let base = pathToFileURL(path.join(root, 'index.html')).href, srv = null;
if (is3D) {
  const { createServer } = await import('node:http');
  const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wav': 'audio/wav', '.png': 'image/png' };
  srv = createServer((req, res) => { try { const p = path.join(root, decodeURIComponent(req.url.split('?')[0])); if (!p.startsWith(root)) throw 0; const d = readFileSync(p); res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); } });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); srv.unref();
  base = `http://127.0.0.1:${srv.address().port}/index.html`;
}
const launchOpts = is3D ? { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } : {};
const browser = await chromium.launch(launchOpts);
const page = await browser.newPage();
page.on('pageerror', (e) => { console.error('page error:', e.message); process.exitCode = 1; });
if (process.argv.includes('--guides')) page.on('console', (m) => { if (/^\[(hitbox|ramai)/.test(m.text())) console.log(m.text()); });   // collision QA: what the hitboxes moved
const url = base + `?export=1&scale=${scale}&story=${encodeURIComponent(story)}` + (process.argv.includes('--guides') ? '&guides=1' : '') + (process.argv.includes('--nocollide') ? '&nocollide=1' : '') + (process.argv.includes('--noramai') ? '&noramai=1' : '') + (process.argv.includes('--nosafe') ? '&nosafe=1' : '') + (process.argv.includes('--compose0') ? '&compose=0' : '');   // --compose0: old centred framing (before/after)
await page.goto(url);
await page.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
await page.evaluate(() => document.fonts.ready);
const { duration, fps } = await page.evaluate(() => ({ duration: APP.duration, fps: APP.fps }));

if (process.argv.includes('--scenes')) { console.log(await page.evaluate(() => STORY.scenes.map((s) => `${s.id}\t${(s.start || 0).toFixed(2)}\t${(s.dur || 0).toFixed(2)}`).join('\n'))); await browser.close(); process.exit(); }   // scene start/length table
const stills = arg('stills');
if (stills) {
  for (const t of stills.split(',').map(Number)) {
    const b64 = await page.evaluate((t) => APP.frame(t, 'image/png'), t);
    const f = path.join(outDir, `still_${t.toFixed(2)}.png`);
    writeFileSync(f, Buffer.from(b64, 'base64'));
    console.log('wrote', f);
  }
  await browser.close();
  process.exit();
}

const from = parseFloat(arg('from', '0')), to = Math.min(duration, parseFloat(arg('to', String(duration))));
await browser.close();
const audio = path.join(outDir, 'audio.wav');
const withAudio = existsSync(audio) && !process.argv.includes('--no-audio');
const n = Math.round((to - from) * fps);

// Parallel render: N independent Chromium workers each encode a contiguous
// chunk to its own segment, then segments are joined losslessly (-c copy).
const workers = Math.max(1, Math.min(parseInt(arg('workers', String(Math.max(1, os.cpus().length - 1))), 10), Math.ceil(n / 48)));
const jpegQ = parseFloat(arg('jpeg', '0.93')); // intermediate frame quality (browser → ffmpeg)
const tune = arg('tune', 'none'); // e.g. --tune grain (≈ +30% bitrate on grainy scenes)
// veryfast: measured 3x faster than medium on grainy frames at equal/smaller size (noise can't be compressed harder)
const x264 = ['-c:v', 'libx264', '-preset', arg('preset', 'veryfast'), '-crf', arg('crf', '22'), ...(tune !== 'none' ? ['-tune', tune] : []), '-pix_fmt', 'yuv420p'];
const segDir = mkdtempSync(path.join(outDir, '.segments-'));
const t0 = Date.now();
const progress = new Array(workers).fill(0);
const report = () => process.stdout.write(`\rframe ${progress.reduce((a, b) => a + b, 0)}/${n}  (${((Date.now() - t0) / 1000).toFixed(0)}s, ${workers} workers)`);

async function renderChunk(w, f0, f1, file) {
  const b = await chromium.launch(launchOpts);
  const pg = await b.newPage();
  pg.on('pageerror', (e) => { console.error('page error:', e.message); process.exitCode = 1; });
  await pg.goto(url);
  await pg.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
  await pg.evaluate(() => document.fonts.ready);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', ...x264, '-threads', '2', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', (c) => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));
  for (let f = f0; f < f1; f++) {
    const b64 = await pg.evaluate(([t, q]) => APP.frame(t, 'image/jpeg', q), [from + f / fps, jpegQ]);
    if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise((r) => ff.stdin.once('drain', r));
    progress[w] = f - f0 + 1;
    if (f % 24 === 0) report();
  }
  ff.stdin.end();
  await done;
  await b.close();
}

const segs = [];
const jobs = [];
for (let w = 0; w < workers; w++) {
  const f0 = Math.floor((n * w) / workers), f1 = Math.floor((n * (w + 1)) / workers);
  const file = path.join(segDir, `seg_${w}.mp4`);
  segs.push(file);
  jobs.push(renderChunk(w, f0, f1, file));
}
await Promise.all(jobs);
report();

const list = path.join(segDir, 'list.txt');
writeFileSync(list, segs.map((f) => `file '${f}'`).join('\n'));
execFileSync('ffmpeg', [
  '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list,
  // audio trimmed to the exact video length (n / fps); no -shortest (it can drop the last frame)
  ...(withAudio ? ['-ss', String(from), '-t', (n / fps).toFixed(6), '-i', audio] : []),
  '-map', '0:v', ...(withAudio ? ['-map', '1:a', '-c:a', 'aac', '-b:a', '192k'] : []),
  '-c:v', 'copy', '-movflags', '+faststart', out,
], { stdio: 'inherit' });
rmSync(segDir, { recursive: true, force: true });
console.log(`\nwrote ${out}  (${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
