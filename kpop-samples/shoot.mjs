// node shoot.mjs <page-dir> [out.png] — serve this folder, wait for window.READY, save the 1080×1920 canvas
import http from 'http'; import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.dirname(new URL(import.meta.url).pathname), page = process.argv[2], out = process.argv[3] || `${page}/sample.png`;
const types = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0);
const port = srv.address().port, b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
p.on('pageerror', e => console.error('PAGE ERROR', e.message)); p.on('console', m => console.log('console:', m.text()));
await p.goto(`http://localhost:${port}/${page}/index.html`); await p.waitForFunction(() => window.READY, null, { timeout: 60000 });
await (await p.$('canvas')).screenshot({ path: path.join(root, out) }); await b.close(); srv.close(); console.log('saved', out);
