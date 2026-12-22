// Jurnal Idol Pop → Repliz (Instagram Reels + TikTok + YouTube Shorts).
//   node publish/idol.mjs check                    accounts connected?
//   node publish/idol.mjs post [--only kpop-v,…] [--platform youtube] [--dry]
//   node publish/idol.mjs list                     upcoming schedules on the 3 accounts
// Posts come from publish/kpop-posts.json (file, at, title, caption). Each video is uploaded once
// to Repliz Storage, then one schedule per account. Progress is kept in publish/state/<id>.json,
// so a re-run never schedules the same video twice on the same account.
// Auth: REPLIZ_ACCESS_KEY / REPLIZ_SECRET_KEY, sent to curl on stdin (never argv/logs).
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, statSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.resolve(here, '..');
const BASE = 'https://api.repliz.com/public';
const CFG = JSON.parse(readFileSync(path.join(here, 'kpop-posts.json'), 'utf8'));
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const flag = (k) => process.argv.includes(`--${k}`);

function auth() {
  const a = process.env.REPLIZ_ACCESS_KEY || 'dummy', s = process.env.REPLIZ_SECRET_KEY || 'dummy';
  return `header = "Authorization: Basic ${Buffer.from(`${a}:${s}`).toString('base64')}"\n`;
}
function api(method, p, body) { // retries reads only (a POST is never repeated: no duplicate posts)
  const waits = method === 'POST' ? [] : [3, 6, 12, 25];
  for (let a = 0; ; a++) {
    const args = ['-sS', '-m', '60', '-K', '-', '-X', method, `${BASE}${p}`, '-w', '\n%{http_code}'];
    if (body !== undefined) args.push('-H', 'Content-Type: application/json', '--data-raw', JSON.stringify(body));
    const r = spawnSync('curl', args, { input: auth(), encoding: 'utf8', maxBuffer: 1 << 26 });
    const i = r.stdout.lastIndexOf('\n'), code = parseInt(r.stdout.slice(i + 1), 10), text = r.stdout.slice(0, i);
    let data = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (r.status === 0 && code >= 200 && code < 300) return data;
    const err = `Repliz ${method} ${p} → ${r.status !== 0 ? 'network error ' + r.stderr.trim() : 'HTTP ' + code + ' ' + JSON.stringify(data).slice(0, 300)}`;
    if (a >= waits.length || !(r.status !== 0 || code === 429 || code >= 500)) throw new Error(err);
    spawnSync('sleep', [String(waits[a])]);
  }
}
function upload(file, mimetype = 'video/mp4') {
  const size = statSync(file).size, filename = path.basename(path.dirname(file)) + '-' + path.basename(file);
  const init = api('POST', '/storage/file/init', { filename, size, mimetype });
  const put = spawnSync('curl', ['-sS', '--fail', '-m', '900', '-X', 'PUT', '-H', `Content-Type: ${mimetype}`, '--upload-file', file, init.upload], { encoding: 'utf8' });
  if (put.status !== 0) throw new Error(`upload of ${filename} failed: ${put.stderr.trim()}`);
  api('POST', `/storage/file/${init.id}/complete`);
  return { id: init.id, url: init.url, size };
}
const ACC = CFG.accounts; // { instagram, tiktok, youtube } → Repliz account id
function body(platform, post, url, cover) { // cover: storage URL of publish/covers/<id>.jpg (IG + YouTube; TikTok has no cover field)
  const thumb = cover && platform !== 'tiktok';
  const media = [{ type: 'video', url, thumbnail: thumb ? cover : '', customThumbnail: !!thumb, alt: '' }];
  const common = { description: post.caption, topic: '', medias: media, replies: [], accountId: ACC[platform], scheduleAt: post.at };
  if (platform === 'instagram') return { ...common, title: post.title, type: 'reel', additionalInfo: { isShareToFeed: true } };
  if (platform === 'tiktok') return { ...common, title: '', type: 'video' };
  return { ...common, title: `${post.title} #shorts`.slice(0, 100), type: 'video', additionalInfo: { privacy: 'public', tags: post.ytTags || [], isAiGenerated: false, customThumbnail: !!thumb } };
}
function schedulesFor(ids) {
  const out = []; let page = 1, pages = 1;
  do { const d = api('GET', `/schedule?page=${page}&limit=100`); out.push(...d.docs.filter((s) => ids.includes(s.accountId))); pages = d.totalPages || 1; page++; } while (page <= pages);
  return out;
}

const cmd = process.argv[2];
if (cmd === 'check') {
  const docs = api('GET', '/account?page=1&limit=100').docs;
  for (const [p, id] of Object.entries(ACC)) {
    const a = docs.find((x) => x._id === id);
    console.log(`${p.padEnd(10)} ${id}  ${a ? `${a.name} @${String(a.username).replace(/^@/, '')} ${a.type} ${a.isConnected ? 'connected' : 'DISCONNECTED'}` : 'NOT FOUND'}`);
  }
} else if (cmd === 'list') {
  const ids = Object.values(ACC), name = Object.fromEntries(Object.entries(ACC).map(([k, v]) => [v, k]));
  for (const s of schedulesFor(ids).sort((a, b) => new Date(a.scheduleAt) - new Date(b.scheduleAt)))
    console.log(`${s._id}  ${s.scheduleAt}  ${String(s.status).padEnd(8)} ${name[s.accountId].padEnd(9)} ${(s.title || s.description || '').split('\n')[0].slice(0, 60)}`);
} else if (cmd === 'post') {
  const only = arg('only') ? arg('only').split(',') : null, plat = arg('platform');
  const platforms = Object.keys(ACC).filter((p) => !plat || plat.split(',').includes(p));
  const posts = CFG.posts.filter((p) => !only || only.includes(p.id));
  if (!posts.length) throw new Error('no post matches --only');
  if (!flag('dry')) { // refuse if an account went offline
    const docs = api('GET', '/account?page=1&limit=100').docs;
    for (const p of platforms) { const a = docs.find((x) => x._id === ACC[p]); if (!a || !a.isConnected) throw new Error(`${p} account ${ACC[p]} is not connected`); }
  }
  mkdirSync(path.join(here, 'state'), { recursive: true });
  for (const post of posts) {
    const fin = path.join(here, 'final', `${post.id}.mp4`); // cover-first version (publish/withcover.sh) wins
    const file = existsSync(fin) ? fin : path.join(root, post.file); if (!existsSync(file)) throw new Error(`missing ${post.file}`);
    console.log(`\n${post.id}  ${post.at}  → ${platforms.join(', ')}\n  ${post.title}\n  ${post.caption.split('\n')[0]}`);
    if (new Date(post.at) <= new Date()) { console.log('  SKIP: time is in the past'); continue; }
    if (flag('dry')) continue;
    const memo = path.join(here, 'state', `${post.id}.json`);
    const rec = existsSync(memo) ? JSON.parse(readFileSync(memo, 'utf8')) : { done: {} };
    if (!rec.video || rec.videoMtime !== statSync(file).mtimeMs) { rec.video = upload(file); rec.videoMtime = statSync(file).mtimeMs; writeFileSync(memo, JSON.stringify(rec, null, 1)); console.log('  uploaded', rec.video.url); }
    const coverFile = path.join(here, 'covers', `${post.id}.jpg`);
    if (existsSync(coverFile) && (!rec.cover || rec.coverMtime !== statSync(coverFile).mtimeMs)) { rec.cover = upload(coverFile, 'image/jpeg'); rec.coverMtime = statSync(coverFile).mtimeMs; writeFileSync(memo, JSON.stringify(rec, null, 1)); console.log('  uploaded cover', rec.cover.url); }
    for (const p of platforms) {
      if (rec.done[p]) { console.log(`  ${p}: already scheduled (${rec.done[p].id})`); continue; }
      const s = api('POST', '/schedule', body(p, post, rec.video.url, rec.cover && rec.cover.url));
      let sid = s && (s._id || s.id);
      if (!sid) { const hit = schedulesFor([ACC[p]]).find((x) => Math.abs(new Date(x.scheduleAt) - new Date(post.at)) < 1000); sid = hit ? hit._id : '?'; }
      rec.done[p] = { id: sid, at: post.at }; writeFileSync(memo, JSON.stringify(rec, null, 1));
      console.log(`  ${p}: scheduled → ${sid}`);
    }
  }
  if (flag('dry')) console.log('\n(dry run: nothing uploaded or scheduled)');
} else {
  console.log('usage: node publish/idol.mjs check | list | post [--only id,id] [--platform youtube] [--dry]');
}
