// Repliz publishing: upload a finished video to Repliz Storage and schedule it as a Reel.
//   node tools/repliz.mjs accounts
//   node tools/repliz.mjs post --story eiffel-id [--to animation] [--at 2026-11-17T19:00:00+07:00] [--platform instagram] [--dry]
//   node tools/repliz.mjs list [--limit 20]
//   node tools/repliz.mjs move <scheduleId> --at <ISO>
//   node tools/repliz.mjs remove <scheduleId>
// Auth: REPLIZ_ACCESS_KEY / REPLIZ_SECRET_KEY (Basic). The header goes to curl on stdin (-K -),
// never on the command line, so the keys can't leak into logs or `ps`.
// --to: an alias from TARGETS (default 'animation' = Animation Explained on Facebook + Kita Jelasin on Instagram, plus any
//   TikTok / YouTube account whose name matches, once connected in Repliz). --platform facebook|instagram|tiktok|youtube limits it.
// Format v3: posts are NOT flagged as AI-generated (the animation is hand-coded); pass --ai to set the flag.
// Default time: the next 19:00 Asia/Jakarta. Uploads are remembered in out/<id>/repliz.json.
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadStory } from './load-story.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'https://api.repliz.com/public';
const TARGETS = { animation: /animation explained|explained animation|kita jelasin/i }; // TikTok/YouTube accounts named 'Kita Jelasin' join automatically
const PLATFORMS = ['facebook', 'instagram', 'tiktok', 'youtube']; // FB 'Animation Explained' + IG 'Kita Jelasin' (renamed from Animation Explained)
// format v3: 3–5 tags, topic first (story post.tags), then the niche. No #reels/#kisahnyata spam.
const DEFAULT_TAGS = ['#faktaunik', '#faktamenarik', '#kitajelasin'];
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const flag = (k) => process.argv.includes(`--${k}`);

function auth() {
  const a = process.env.REPLIZ_ACCESS_KEY, s = process.env.REPLIZ_SECRET_KEY;
  if (!a || !s) throw new Error('REPLIZ_ACCESS_KEY / REPLIZ_SECRET_KEY are not set');
  return `header = "Authorization: Basic ${Buffer.from(`${a}:${s}`).toString('base64')}"\n`;
}
/** Repliz API call → parsed JSON (or null for 204). Retries reads on 429/5xx (never POST: no duplicate posts). */
function api(method, p, body) {
  const waits = method === 'POST' ? [] : [3, 6, 12, 25, 40];
  for (let a = 0; ; a++) {
    try { return api1(method, p, body); }
    catch (e) {
      if (a >= waits.length || !/HTTP (429|5\d\d)|network error/.test(e.message)) throw e;
      spawnSync('sleep', [String(waits[a])]);
    }
  }
}
function api1(method, p, body) {
  const args = ['-sS', '-m', '60', '-K', '-', '-X', method, `${BASE}${p}`, '-w', '\n%{http_code}'];
  if (body !== undefined) args.push('-H', 'Content-Type: application/json', '--data-raw', JSON.stringify(body));
  const r = spawnSync('curl', args, { input: auth(), encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status !== 0) throw new Error(`Repliz ${method} ${p}: network error ${r.stderr.trim()}`);
  const i = r.stdout.lastIndexOf('\n'), code = parseInt(r.stdout.slice(i + 1), 10), text = r.stdout.slice(0, i);
  let data = null; try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (code < 200 || code >= 300) throw new Error(`Repliz ${method} ${p} → HTTP ${code}: ${typeof data === 'object' ? JSON.stringify(data) : String(data).slice(0, 300)}`);
  return data;
}
/** Init → PUT to the presigned URL (no auth header) → Complete. Returns the public storage URL. */
function upload(file, mimetype) {
  const size = statSync(file).size, filename = path.basename(path.dirname(file)) + '-' + path.basename(file);
  const init = api('POST', '/storage/file/init', { filename, size, mimetype });
  const put = spawnSync('curl', ['-sS', '--fail', '-m', '600', '-X', 'PUT', '-H', `Content-Type: ${mimetype}`, '--upload-file', file, init.upload], { encoding: 'utf8' });
  if (put.status !== 0) throw new Error(`upload of ${filename} failed: ${put.stderr.trim()}`);
  api('POST', `/storage/file/${init.id}/complete`);
  return { id: init.id, url: init.url, size };
}
/** every schedule (all pages) */
function allSchedules() {
  const out = []; let page = 1, pages = 1;
  do { const d = api('GET', `/schedule?page=${page}&limit=100`); out.push(...d.docs); pages = d.totalPages || 1; page++; } while (page <= pages);
  return out;
}
const sameTime = (a, b) => Math.abs(new Date(a) - new Date(b)) < 1000;
function nextJakarta(hour = 19) { // next HH:00 in UTC+7, as ISO with offset
  const now = new Date(), j = new Date(now.getTime() + 7 * 3600e3);
  let d = new Date(Date.UTC(j.getUTCFullYear(), j.getUTCMonth(), j.getUTCDate(), hour - 7));
  if (d <= now) d = new Date(d.getTime() + 86400e3);
  const jj = new Date(d.getTime() + 7 * 3600e3), p = (n) => String(n).padStart(2, '0');
  return `${jj.getUTCFullYear()}-${p(jj.getUTCMonth() + 1)}-${p(jj.getUTCDate())}T${p(hour)}:00:00+07:00`;
}
/** YouTube Shorts title: S.post.ytTitle, else the cover text (tools/thumbs.d) flattened, else the title; + #Shorts */
function ytTitle(S) {
  let t = (S.post && S.post.ytTitle) || '';
  if (!t) { const f = path.join(root, 'tools/thumbs.d', `${S.id}.json`); if (existsSync(f)) t = JSON.parse(readFileSync(f, 'utf8')).text.replace(/\*/g, '').replace(/\n/g, ' '); }
  t = (t || S.title).replace(/\s+/g, ' ').trim();
  return (t.length > 90 ? t.slice(0, 89) + '…' : t) + ' #Shorts';
}
/** caption from the story: S.post.caption wins; otherwise hook + title + CTA + hashtags */
function caption(S) {
  const post = S.post || {};
  if (post.caption) return post.caption;
  const hook = (S.scenes[0].text || '').replace(/\*/g, '').trim();
  const tags = [...new Set([...(post.tags || []), ...DEFAULT_TAGS])].join(' ');
  const line = post.line ? `\n\n${post.line}` : '';
  return `${hook}${line}\n\n${tags}`;
}

const cmd = process.argv[2];
if (cmd === 'accounts') {
  const d = api('GET', '/account?page=1&limit=100');
  for (const a of d.docs) console.log(`${a.type.padEnd(10)} ${String(a.name).padEnd(28)} @${a.username}  ${a.isConnected ? 'connected' : 'DISCONNECTED'}  ${a._id}`);
} else if (cmd === 'list') {
  const since = Date.now() - 2 * 86400e3; // upcoming + the last two days, soonest first
  const docs = allSchedules().filter((s) => new Date(s.scheduleAt) >= since).sort((a, b) => new Date(a.scheduleAt) - new Date(b.scheduleAt));
  for (const s of docs) console.log(`${s._id}  ${s.scheduleAt}  ${String(s.status || '').padEnd(9)} ${s.type.padEnd(6)} ${(s.account && (s.account.name || s.account.type)) || s.accountId || ''}  ${(s.description || '').split('\n')[0].slice(0, 60)}`);
} else if (cmd === 'move') { // reschedule: PUT needs the whole schedule, so copy it and change only scheduleAt
  const id = process.argv[3], at = arg('at'); if (!id || !at) throw new Error('usage: repliz.mjs move <scheduleId> --at <ISO>');
  const cur = api('GET', `/schedule/${id}`);
  if (cur.status && cur.status !== 'pending') throw new Error(`schedule ${id} is ${cur.status}, not pending`);
  const body = { title: cur.title || '', description: cur.description || '', topic: cur.topic || '', type: cur.type, medias: cur.medias || [],
    ...(cur.meta ? { meta: cur.meta } : {}), additionalInfo: cur.additionalInfo || {}, replies: cur.replies || [], scheduleAt: at };
  api('PUT', `/schedule/${id}`, body); console.log(`moved ${id} → ${at}`);
} else if (cmd === 'remove') {
  const id = process.argv[3]; if (!id) throw new Error('usage: repliz.mjs remove <scheduleId>');
  api('DELETE', `/schedule/${id}`); console.log('removed', id);
} else if (cmd === 'post') {
  const id = arg('story'); if (!id) throw new Error('--story <id> is required');
  const video = path.join(root, 'out', id, 'video.mp4'); if (!existsSync(video)) throw new Error(`no video: out/${id}/video.mp4 (build it first)`);
  const thumb = path.join(root, 'out', id, 'thumb.jpg'); // designed cover (tools/thumbnail.mjs), else the library poster frame
  const poster = existsSync(thumb) ? thumb : path.join(root, 'library', 'videos', `${id}.jpg`);
  const { S } = loadStory(id);
  const at = arg('at', nextJakarta(19)), to = arg('to', 'animation');
  const re = TARGETS[to] || new RegExp(to, 'i');
  const only = arg('platform'); // facebook | instagram (e.g. to finish a half-done post without duplicating the other)
  const accounts = api('GET', '/account?page=1&limit=100').docs.filter((a) => re.test(a.name) && PLATFORMS.includes(a.type) && a.isConnected && (!only || a.type === only));
  if (!accounts.length) throw new Error(`no connected account matches "${to}"`);
  const text = caption(S);
  console.log(`story   ${id} · ${S.title}\ncover   ${path.relative(root, poster)}\nwhen    ${at}\nto      ${accounts.map((a) => `${a.type}:${a.name}`).join(', ')}\ncaption ---\n${text}\n---`);
  if (flag('dry')) { console.log('(dry run: nothing uploaded or scheduled)'); process.exit(0); }
  const memo = path.join(root, 'out', id, 'repliz.json');
  const rec = existsSync(memo) ? JSON.parse(readFileSync(memo, 'utf8')) : {};
  if (!rec.video || rec.videoMtime !== statSync(video).mtimeMs) { rec.video = upload(video, 'video/mp4'); rec.videoMtime = statSync(video).mtimeMs; console.log('uploaded video', rec.video.url); }
  if (existsSync(poster) && (!rec.poster || rec.posterFile !== poster || rec.posterMtime !== statSync(poster).mtimeMs)) {
    rec.poster = upload(poster, 'image/jpeg'); rec.posterFile = poster; rec.posterMtime = statSync(poster).mtimeMs; console.log('uploaded cover', rec.poster.url);
  }
  rec.schedules = rec.schedules || [];
  for (const a of accounts) {
    const body = {
      // FB/IG = reel; TikTok/YouTube = video (YouTube needs a title: the cover text + #Shorts, ≤ 100 chars)
      title: a.type === 'youtube' ? ytTitle(S) : a.type === 'tiktok' ? '' : S.title, description: text, type: ['facebook', 'instagram'].includes(a.type) ? 'reel' : 'video', accountId: a._id, scheduleAt: at,
      medias: [{ type: 'video', url: rec.video.url, ...(rec.poster ? { thumbnail: rec.poster.url, customThumbnail: true } : {}) }],
      additionalInfo: { isAiGenerated: flag('ai'), isShareToFeed: true }, replies: [], topic: '',
    };
    const s = api('POST', '/schedule', body);
    let sid = s && (s._id || s.id);
    if (!sid) { const hit = allSchedules().find((x) => x.accountId === a._id && sameTime(x.scheduleAt, at)); sid = hit ? hit._id : '?'; } // create returns no id
    rec.schedules.push({ id: sid, account: `${a.type}:${a.name}`, at });
    console.log(`scheduled ${a.type}:${a.name} at ${at} → ${sid}`);
  }
  writeFileSync(memo, JSON.stringify(rec, null, 1));
} else {
  console.log('usage: node tools/repliz.mjs accounts | post --story <id> [--to animation] [--at ISO] [--dry] | list | remove <scheduleId>');
}
