// Reels/Shorts cover images: a caption-free frame from the hook + a big punchy title.
//   node tools/thumbnail.mjs [--story id[,id…]] [--all] [--force]
//   → out/<id>/thumb.jpg (1080×1920). tools/repliz.mjs uses it as the post cover.
// Titles and frame choices live in tools/thumbs.json or tools/thumbs.d/<id>.json:
//   { "<id>": { "text": "LINE ONE\nWITH *HIGHLIGHT*", "scene": "hook", "word": "pink", "offset": 0.45 } }
// Without scene/word the frame is the hook scene's last *emphasised* word + 0.45 s (the "take").
// Layout: title block in the upper-middle (y≈300–900) so it survives Instagram's 3:4 grid crop
// (y 240–1680) and stays clear of the Reels UI at the bottom.
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const cfgAll = JSON.parse(readFileSync(path.join(root, 'tools/thumbs.json'), 'utf8'));
// per-story entries: tools/thumbs.d/<id>.json (same shape as one thumbs.json value)
for (const f of readdirSync(path.join(root, 'tools/thumbs.d')).filter((f) => f.endsWith('.json'))) cfgAll[f.slice(0, -5)] = JSON.parse(readFileSync(path.join(root, 'tools/thumbs.d', f), 'utf8'));
let ids = arg('story') ? arg('story').split(',') : Object.keys(cfgAll);
if (!process.argv.includes('--all') && !arg('story')) ids = ids.filter((id) => !existsSync(path.join(root, 'out', id, 'thumb.jpg')) || process.argv.includes('--force'));
ids = ids.filter((id) => existsSync(path.join(root, 'out', id, 'video.mp4')));
if (!ids.length) { console.log('nothing to do'); process.exit(0); }

const { chromium } = createRequire(import.meta.url)('playwright');
const { pageBase } = await import('./serve3d.mjs');
const bases = await Promise.all(ids.map((id) => pageBase(root, id)));
const browser = await chromium.launch((bases.find((b) => b.is3D) || bases[0]).launchOpts); // SwiftShader WebGL when any story is 3D
for (const id of ids) {
  const cfg = cfgAll[id] || {};
  const page = await browser.newPage();
  page.on('pageerror', (e) => console.error(id, 'page error:', e.message));
  const { base } = await pageBase(root, id);
  await page.goto(base + `?export=1&scale=1&thumb=1&story=${id}`);   // thumb=1: composition puts the subject under the title
  await page.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
  await page.evaluate(() => document.fonts.ready);
  const b64 = await page.evaluate(async (cfg) => {
    const S = window.STORY, ENG = window.ENG;
    // frame time: configured scene/word, else the hook's last emphasised word
    const sc = S.scenes.find((s) => s.id === (cfg.scene || S.scenes[0].id)) || S.scenes[0];
    let word = cfg.word;
    if (!word) { const em = (sc.text.match(/\*([^*]+)\*/g) || []).pop(); word = em ? em.replace(/\*/g, '').split(/\s+/)[0] : null; }
    let lt = cfg.t ?? (word ? sc.wt(word.toLowerCase().replace(/[^a-z0-9']/g, '')) + (cfg.offset ?? 0.45) : (sc.end - sc.start) * 0.6);
    lt = Math.max(0, Math.min(lt, sc.end - sc.start - 0.06));
    S.chunks = []; S.words = []; // no burnt-in caption on the cover
    for (const s2 of S.scenes) if (s2.blurCam) s2.camera = s2.blurCam; // covers use the clean framing: no hype cuts/pulses
    if (cfg.noOverlay) for (const s2 of S.scenes) s2.overlay = null; // cover without data cards/maps
    S.hookCard = null; // the cover draws its own title
    S.hype = null; // no beat bounce / flash on the cover (timeline keeps the hype tempo)
    const img = new Image(); img.src = 'data:image/png;base64,' + window.APP.frame(sc.start + lt, 'image/png');
    await img.decode();
    const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; const c = cv.getContext('2d');
    c.drawImage(img, 0, 0, 1080, 1920);
    // legibility: soft dark band behind the title + gentle vignette
    let g = c.createLinearGradient(0, 120, 0, 1100); g.addColorStop(0, 'rgba(12,14,22,.70)'); g.addColorStop(0.55, 'rgba(12,14,22,.42)'); g.addColorStop(1, 'rgba(12,14,22,0)');
    if (!cfg.bright) { c.fillStyle = g; c.fillRect(0, 0, 1080, 1100); }   // bright: the picture stays in full colour (ink stories)
    g = c.createRadialGradient(540, 1000, 500, 540, 1000, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
    // optional tag (format v3: only when it is true for the story, e.g. 'KISAH NYATA' for history, 'SAINS', 'MITOS'); none by default
    c.font = '900 44px Inter, "Arial Black", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const tag = cfg.tag || '', tw = c.measureText(tag).width + 56;
    if (tag) {
      c.save(); c.translate(540, 330); c.rotate(-0.025);
      c.fillStyle = '#e0303a'; c.strokeStyle = '#1c1a20'; c.lineWidth = 6; c.beginPath(); c.roundRect(-tw / 2, -40, tw, 80, 14); c.fill(); c.stroke();
      c.fillStyle = '#ffffff'; c.fillText(tag, 0, 3); c.restore();
    }
    // title: lines split on \n, *word* = highlight; auto-shrink to fit 960 px
    const lines = (cfg.text || S.title.toUpperCase()).split('\n');
    const segs = (l) => l.split(/(\*[^*]+\*)/).filter(Boolean).map((s) => ({ s: s.replace(/\*/g, ''), hi: s.startsWith('*') }));
    let size = 132;
    const width = (l, sz) => { c.font = `900 ${sz}px Inter, "Arial Black", sans-serif`; return segs(l).reduce((a, p) => a + c.measureText(p.s).width, 0); };
    while (size > 70 && lines.some((l) => width(l, size) > 960)) size -= 4;
    const lh = size * 1.08, y0 = (cfg.y || 470) + (3 - lines.length) * lh * 0.35;
    lines.forEach((l, i) => {
      const y = y0 + i * lh, wTot = width(l, size); let x = 540 - wTot / 2;
      c.font = `900 ${size}px Inter, "Arial Black", sans-serif`; c.textAlign = 'left'; c.lineJoin = 'round';
      for (const p of segs(l)) {
        c.lineWidth = size * 0.2; c.strokeStyle = '#1c1a20'; c.strokeText(p.s, x, y);
        c.fillStyle = p.hi ? '#ffd23f' : '#ffffff'; c.fillText(p.s, x, y);
        x += c.measureText(p.s).width;
      }
    });
    return cv.toDataURL('image/jpeg', 0.9).split(',')[1];
  }, cfg);
  writeFileSync(path.join(root, 'out', id, 'thumb.jpg'), Buffer.from(b64, 'base64'));
  console.log('wrote', `out/${id}/thumb.jpg`);
  await page.close();
}
await browser.close();
