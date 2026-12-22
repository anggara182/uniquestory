import { loadStory } from './load-story.mjs';
import { readFileSync } from 'node:fs';
const id = process.argv[2], { S } = loadStory(id), src = readFileSync(new URL(`../stories/${id}.js`, import.meta.url), 'utf8');
const blocks = src.split("sc3({ id: '").slice(1); let bad = 0;
for (const b of blocks) { const sid = b.slice(0, b.indexOf("'")), sc = S.scenes.find((s) => s.id === sid);
  for (const m of b.matchAll(/sc\.wt\('([^']+)'\)/g)) { try { sc.wt(m[1]); } catch (e) { bad++; console.log(id, sid, 'missing:', m[1]); } } }
for (const x of S.sfx || []) { const sc = S.scenes.find((s) => s.id === x.scene); if (x.word) try { sc.wt(x.word); } catch (e) { bad++; console.log(id, 'SFX', x.scene, 'missing:', x.word); } }
// unknown face expressions silently fall back to a neutral/smiling face (characters grin through sad beats): flag them
const bean = readFileSync(new URL('../src/packs/bean.js', import.meta.url), 'utf8'), em = bean.match(/EXPR_BROWS = \{([^}]*)\}/);
if (em) { const ok = new Set([...em[1].matchAll(/(\w+):/g)].map((m) => m[1]));
  const seen = new Set(); for (const m of src.matchAll(/expr: ([^,}]+)/g)) for (const q of m[1].matchAll(/(?<!wt\()'(\w+)'/g)) if (!ok.has(q[1]) && !seen.has(q[1])) { seen.add(q[1]); bad++; console.log(id, 'unknown expr:', q[1]); } }
console.log(id, bad ? bad + ' problems' : 'OK');
