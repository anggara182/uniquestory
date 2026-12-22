// node publish/swap-video.mjs <id> [<id> …]
// Uploads publish/final/<id>.mp4 (video with the cover as its first frames) and points that story's
// still-pending schedules at it (thumbnail/cover settings kept). Posts already published are left alone.
import { spawnSync } from 'node:child_process'; import { readFileSync, writeFileSync, statSync, existsSync } from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), BASE = 'https://api.repliz.com/public';
const hdr = () => `header = "Authorization: Basic ${Buffer.from(`${process.env.REPLIZ_ACCESS_KEY || 'dummy'}:${process.env.REPLIZ_SECRET_KEY || 'dummy'}`).toString('base64')}"\n`;
function api(method, p, body) {
  for (let a = 0; ; a++) {
    const args = ['-sS', '-m', '60', '-K', '-', '-X', method, BASE + p, '-w', '\n%{http_code}'];
    if (body !== undefined) args.push('-H', 'Content-Type: application/json', '--data-raw', JSON.stringify(body));
    const r = spawnSync('curl', args, { input: hdr(), encoding: 'utf8' }), i = r.stdout.lastIndexOf('\n'), code = +r.stdout.slice(i + 1), t = r.stdout.slice(0, i);
    if (r.status === 0 && code >= 200 && code < 300) { try { return t ? JSON.parse(t) : null; } catch { return t; } }
    if (method !== 'GET' || a >= 3) throw new Error(`${method} ${p} → ${code} ${t.slice(0, 300)}`);
    spawnSync('sleep', [String(3 * (a + 1))]);
  }
}
function upload(file, mimetype) {
  const init = api('POST', '/storage/file/init', { filename: path.basename(file), size: statSync(file).size, mimetype });
  const put = spawnSync('curl', ['-sS', '--fail', '-m', '900', '-X', 'PUT', '-H', `Content-Type: ${mimetype}`, '--upload-file', file, init.upload], { encoding: 'utf8' });
  if (put.status !== 0) throw new Error('upload failed ' + put.stderr);
  api('POST', `/storage/file/${init.id}/complete`); return { id: init.id, url: init.url, size: statSync(file).size };
}
for (const id of process.argv.slice(2)) {
  const file = path.join(here, 'final', id + '.mp4'), memo = path.join(here, 'state', id + '.json');
  if (!existsSync(file) || !existsSync(memo)) { console.log(id, 'skip (no final video or not scheduled)'); continue; }
  const rec = JSON.parse(readFileSync(memo, 'utf8'));
  if (!rec.final || rec.finalMtime !== statSync(file).mtimeMs) { rec.final = upload(file, 'video/mp4'); rec.finalMtime = statSync(file).mtimeMs; writeFileSync(memo, JSON.stringify(rec, null, 1)); }
  for (const [p, d] of Object.entries(rec.done || {})) {
    const cur = api('GET', `/schedule/${d.id}`);
    if (cur.status !== 'pending') { console.log(id, p, cur.status, '- left as is'); continue; }
    if (cur.medias[0].url === rec.final.url) { console.log(id, p, 'already swapped'); continue; }
    const medias = cur.medias.map((m) => ({ ...m, url: rec.final.url }));
    api('PUT', `/schedule/${d.id}`, { title: cur.title || '', description: cur.description || '', topic: cur.topic || '', type: cur.type, medias, additionalInfo: cur.additionalInfo || {}, replies: cur.replies || [], scheduleAt: cur.scheduleAt });
    const chk = api('GET', `/schedule/${d.id}`);
    console.log(id, p, chk.status, chk.scheduleAt, chk.medias[0].url === rec.final.url ? 'video swapped' : 'SWAP FAILED', 'thumb:', !!chk.medias[0].thumbnail);
  }
}
