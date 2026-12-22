// node publish/cover-attach.mjs <storyId> [--platform instagram,youtube]
// Uploads publish/covers/<id>.jpg and sets it as the custom thumbnail on that story's pending schedules.
import { spawnSync } from 'node:child_process'; import { readFileSync, writeFileSync, statSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), BASE = 'https://api.repliz.com/public';
const id = process.argv[2], pi = process.argv.indexOf('--platform'), plats = (pi > 0 ? process.argv[pi + 1] : 'instagram,youtube').split(',');
const hdr = () => `header = "Authorization: Basic ${Buffer.from(`${process.env.REPLIZ_ACCESS_KEY || 'dummy'}:${process.env.REPLIZ_SECRET_KEY || 'dummy'}`).toString('base64')}"\n`;
function api(method, p, body) {
  const args = ['-sS', '-m', '60', '-K', '-', '-X', method, BASE + p, '-w', '\n%{http_code}'];
  if (body !== undefined) args.push('-H', 'Content-Type: application/json', '--data-raw', JSON.stringify(body));
  const r = spawnSync('curl', args, { input: hdr(), encoding: 'utf8' }), i = r.stdout.lastIndexOf('\n'), code = +r.stdout.slice(i + 1), t = r.stdout.slice(0, i);
  if (r.status !== 0 || code < 200 || code >= 300) throw new Error(`${method} ${p} → ${code} ${t.slice(0, 300)}`);
  try { return t ? JSON.parse(t) : null; } catch { return t; }
}
const memoP = path.join(here, 'state', id + '.json'), rec = JSON.parse(readFileSync(memoP, 'utf8'));
const file = path.join(here, 'covers', id + '.jpg');
if (!rec.cover || rec.coverMtime !== statSync(file).mtimeMs) {
  const init = api('POST', '/storage/file/init', { filename: id + '-cover.jpg', size: statSync(file).size, mimetype: 'image/jpeg' });
  const put = spawnSync('curl', ['-sS', '--fail', '-m', '300', '-X', 'PUT', '-H', 'Content-Type: image/jpeg', '--upload-file', file, init.upload], { encoding: 'utf8' });
  if (put.status !== 0) throw new Error('cover upload failed ' + put.stderr);
  api('POST', `/storage/file/${init.id}/complete`); rec.cover = { id: init.id, url: init.url }; rec.coverMtime = statSync(file).mtimeMs;
  writeFileSync(memoP, JSON.stringify(rec, null, 1)); console.log('uploaded cover', init.url);
}
for (const p of plats) {
  const sid = rec.done[p] && rec.done[p].id; if (!sid) { console.log(p, 'no schedule'); continue; }
  const cur = api('GET', `/schedule/${sid}`);
  if (cur.status !== 'pending') { console.log(p, sid, 'is', cur.status, '- skipped'); continue; }
  const medias = cur.medias.map((m) => ({ ...m, thumbnail: rec.cover.url, customThumbnail: true }));
  const add = { ...(cur.additionalInfo || {}) }; if (p === 'youtube') add.customThumbnail = true;
  api('PUT', `/schedule/${sid}`, { title: cur.title || '', description: cur.description || '', topic: cur.topic || '', type: cur.type, medias, additionalInfo: add, replies: cur.replies || [], scheduleAt: cur.scheduleAt });
  const chk = api('GET', `/schedule/${sid}`);
  console.log(p, sid, chk.status, chk.scheduleAt, 'thumb:', chk.medias[0].thumbnail === rec.cover.url, 'custom:', chk.medias[0].customThumbnail);
}
