import { spawnSync } from 'node:child_process';
const a = process.env.REPLIZ_ACCESS_KEY, s = process.env.REPLIZ_SECRET_KEY;
const hdr = `header = "Authorization: Basic ${Buffer.from(`${a}:${s}`).toString('base64')}"\n`;
for (const id of process.argv.slice(2)) {
  const r = spawnSync('curl', ['-sS', '-K', '-', `https://api.repliz.com/public/schedule/${id}`], { input: hdr, encoding: 'utf8' });
  const d = JSON.parse(r.stdout); const strip = (o) => { if (o && typeof o === 'object') for (const k of Object.keys(o)) { if (/token|secret|key/i.test(k)) o[k] = '[x]'; else strip(o[k]); } };
  strip(d); delete d.description; console.log(id, JSON.stringify({ status: d.status, type: d.type, medias: d.medias, error: d.error, errorMessage: d.errorMessage, result: d.result, log: d.log, logs: d.logs, message: d.message, other: Object.keys(d) }, null, 0).slice(0, 1500));
}
