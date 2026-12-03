import { loadStory } from './load-story.mjs';
import { readFileSync } from 'node:fs';
const id = process.argv[2], { S } = loadStory(id), src = readFileSync(new URL(`../stories/${id}.js`, import.meta.url), 'utf8');
const blocks = src.split("sc3({ id: '").slice(1); let bad = 0;
for (const b of blocks) { const sid = b.slice(0, b.indexOf("'")), sc = S.scenes.find((s) => s.id === sid);
  for (const m of b.matchAll(/sc\.wt\('([^']+)'\)/g)) { try { sc.wt(m[1]); } catch (e) { bad++; console.log(id, sid, 'missing:', m[1]); } } }
for (const x of S.sfx || []) { const sc = S.scenes.find((s) => s.id === x.scene); if (x.word) try { sc.wt(x.word); } catch (e) { bad++; console.log(id, 'SFX', x.scene, 'missing:', x.word); } }
console.log(id, bad ? bad + ' problems' : 'OK');
