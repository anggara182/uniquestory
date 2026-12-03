// Build + check the asset library.
//   node tools/library-build.mjs            → library/index.html (open locally in a browser)
//   node tools/library-build.mjs --check    → also runs every catalog entry headless and
//                                             screenshots each category to out/_library/
// library/page.html is the source (also published as the shared Artifact page).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const page = readFileSync(path.join(root, 'library/page.html'), 'utf8');
const html = `<!doctype html>\n<html lang="id">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n</head>\n<body>\n${page}\n</body>\n</html>\n`;
writeFileSync(path.join(root, 'library/index.html'), html);
console.log('wrote library/index.html');

if (process.argv.includes('--check')) {
  const { chromium } = createRequire(import.meta.url)('playwright');
  const outDir = path.join(root, 'out/_library'); mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const pg = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message)); pg.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
  await pg.goto(pathToFileURL(path.join(root, 'library/index.html')).href);
  await pg.waitForFunction(() => document.querySelectorAll('.tab').length > 0, null, { timeout: 30000 });
  const bad = await pg.evaluate(() => {
    const cv = document.createElement('canvas'); cv.width = 200; cv.height = 300; const ctx = cv.getContext('2d'); const out = [];
    for (const e of window.LIB.entries) { try { window.D.light = null; new Function('ctx', 't', 'D', 'ENG', 'STYLE', e.code)(ctx, 1.3, window.D, window.ENG, window.STYLE); } catch (err) { out.push(`${e.cat}/${e.pack}/${e.name}: ${err.message}`); } }
    return out;
  });
  for (const cat of ['video', 'cast', 'hat', 'rig', 'costar', 'fx', 'bg', 'prop', 'audio', 'guide']) {
    await pg.evaluate((c) => { location.hash = c; }, cat);
    await pg.waitForTimeout(700);
    await pg.screenshot({ path: path.join(outDir, `${cat}.png`), fullPage: true });
  }
  await browser.close();
  console.log(`entries with errors: ${bad.length}`); bad.forEach((b) => console.log('  ' + b));
  if (errs.length) { console.log('page errors/warnings:'); errs.slice(0, 20).forEach((e) => console.log('  ' + e)); }
  console.log(`screenshots → out/_library/`);
}
