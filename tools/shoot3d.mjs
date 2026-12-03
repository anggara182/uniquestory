// Stills from a 3D set: node tools/shoot3d.mjs --set kampung [--cams gang,teras] [--t 1,3] [--w 720 --h 1280] [--out out/_3d]
// Clip:  node tools/shoot3d.mjs --set kampung --clip crane --dur 5 --fps 24   → out/_3d/<set>/<cam>.mp4
// Serves the repo on a local port (ES modules can't load from file://), renders with SwiftShader WebGL.
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const require = createRequire('/opt/node-tools/');
let pw; try { pw = require('playwright'); } catch { pw = (await import('playwright')).default; }
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png' };
const srv = createServer(async (req, res) => { try { const p = path.join(root, decodeURIComponent(req.url.split('?')[0])); if (!p.startsWith(root)) throw 0; res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); res.end(await readFile(p)); } catch { res.writeHead(404); res.end(); } });
await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
const port = srv.address().port, set = arg('set', 'kampung'), W = +arg('w', 720), H = +arg('h', 1280), out = path.resolve(root, arg('out', `out/_3d/${set}`));
await mkdir(out, { recursive: true });
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: W, height: H } });
p.on('pageerror', (e) => console.log('PAGE ERR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('ERR', m.text()));
await p.goto(`http://127.0.0.1:${port}/lab3d/set.html?set=${set}&w=${W}&h=${H}${arg('q') ? '&' + arg('q') : ''}`);
await p.waitForFunction(() => window.READY3D || window.ERR3D, null, { timeout: 180000 });
const err = await p.evaluate(() => window.ERR3D); if (err) { console.log(err); process.exit(1); }
if (arg('clip')) { // frame sequence → mp4 (piped PNGs into ffmpeg)
  const { spawn } = await import('node:child_process');
  const cam = arg('clip'), dur = +arg('dur', 5), fps = +arg('fps', 24), f = path.join(out, `${cam}.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-preset', 'medium', f], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now(); await p.evaluate((c) => window.setCam(c), cam);
  for (let i = 0; i < Math.round(dur * fps); i++) { await p.evaluate((t) => window.renderAt(t), i / fps); const buf = await p.screenshot({ type: 'png' }); if (!ff.stdin.write(buf)) await new Promise((ok) => ff.stdin.once('drain', ok)); }
  ff.stdin.end(); await new Promise((ok) => ff.on('close', ok));
  console.log(`${path.relative(root, f)}  ${Math.round(dur * fps)} frames in ${((Date.now() - t0) / 1000).toFixed(0)} s`); await b.close(); srv.close(); process.exit(0);
}
const cams = (arg('cams') || (await p.evaluate(() => window.CAMS.join(',')))).split(','), ts = arg('t', '1').split(',').map(Number);
for (const c of cams) for (const t of ts) {
  const t0 = Date.now(); await p.evaluate(([c, t]) => { window.setCam(c); window.renderAt(t); }, [c, t]);
  const f = path.join(out, `${c}_${t}.png`); await p.screenshot({ path: f }); console.log(`${path.relative(root, f)}  ${Date.now() - t0} ms`);
}
await b.close(); srv.close();
