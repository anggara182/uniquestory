// Shared by render/thumbnail tools: 3D stories (S.world3d) need index.html over http (ES modules)
// and a SwiftShader WebGL Chromium. Returns { base, launchOpts } — file:// + defaults for 2D stories.
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wav': 'audio/wav', '.png': 'image/png' };
let srv = null;
export async function pageBase(root, storyId) {
  const is3D = /world3d\s*:|STYLE\.aturan/.test(readFileSync(path.join(root, 'stories', `${storyId}.js`), 'utf8'));
  if (!is3D) return { base: pathToFileURL(path.join(root, 'index.html')).href, launchOpts: {}, is3D };
  if (!srv) {
    srv = createServer((req, res) => { try { const p = path.join(root, decodeURIComponent(req.url.split('?')[0])); if (!p.startsWith(root)) throw 0; const d = readFileSync(p); res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); } });
    await new Promise((ok) => srv.listen(0, '127.0.0.1', ok)); srv.unref();
  }
  return { base: `http://127.0.0.1:${srv.address().port}/index.html`, launchOpts: { args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }, is3D };
}
