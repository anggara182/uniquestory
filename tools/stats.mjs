// Performance table for every published post, from the Repliz statistics API (read only).
//   node tools/stats.mjs [--days 30] [--json out/stats.json]
// Keys: REPLIZ_ACCESS_KEY / REPLIZ_SECRET_KEY (environment only, never printed).
import { writeFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const days = +arg('days', 30), { REPLIZ_ACCESS_KEY: ak, REPLIZ_SECRET_KEY: sk } = process.env;
if (!ak || !sk) { console.error('REPLIZ_ACCESS_KEY / REPLIZ_SECRET_KEY missing'); process.exit(1); }
const ACC = { IG: '6ae16dd1fc43f81b783f22e3', FB: '6ae16eaefc43f81b783f24cc' };
// curl (like tools/repliz.mjs) because it honours the proxy; the key goes through stdin, not argv
const once = (p) => new Promise((ok, no) => { const c = execFile('curl', ['-sS', '--fail', '--max-time', '60', '-K', '-', 'https://api.repliz.com/public' + p], { maxBuffer: 1 << 26 }, (e, out) => { if (e) return no(new Error(`request failed (curl ${e.code})`)); try { ok(JSON.parse(out)); } catch (x) { no(x); } }); c.stdin.end(`user = "${ak}:${sk}"\n`); });
const get = async (p) => { for (let a = 0; ; a++) try { return await once(p); } catch (e) { if (a > 3) throw e; await new Promise((r) => setTimeout(r, 1500 * (a + 1))); } };
const since = Date.now() - days * 864e5, all = {};
for (const [name, id] of Object.entries(ACC)) {
  const posts = []; let next = '';
  for (let i = 0; i < 20; i++) { const d = await get(`/content?accountId=${id}${next}`); posts.push(...(d.docs || [])); if (!d.nextToken || !d.docs?.length || +new Date(d.docs.at(-1).createdAt) < since) break; next = '&nextToken=' + encodeURIComponent(d.nextToken); }
  const list = posts.filter((p) => +new Date(p.createdAt) >= since), rows = new Array(list.length); let k = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { while (k < list.length) { const i = k++, p = list[i], base = { at: p.createdAt, title: (p.description || '').split('\n')[0].slice(0, 48) }; let s; try { s = await get(`/content/${p.id}/statistic?accountId=${id}`); } catch (e) { rows[i] = { ...base, error: e.message }; continue; }
    const v = s.insight?.video || {}, ret = v.retention || [], near = (t) => ret.length ? Math.round(100 * ret.reduce((a, b) => (Math.abs(b.second - t) < Math.abs(a.second - t) ? b : a)).percentage) : null;
    rows[i] = name === 'FB' ? { ...base, views: s.insight?.views ?? 0, watch: v.averageWatchTime, length: v.length, at5: near(5), at20: near(20), follows: v.follows, share: s.share } : { ...base, views: s.views ?? 0, watch: s.averageWatchTime, skip: s.skipRate, share: s.share, saved: s.saved }; } }));
  all[name] = rows; const ok = rows.filter((r) => !r.error), med = (f) => { const a = ok.map(f).filter((x) => x != null).sort((x, y) => x - y); return a.length ? a[a.length >> 1] : '-'; };
  console.log(`\n${name}: ${rows.length} posts in ${days} days · median views ${med((r) => r.views)} · median watch ${med((r) => r.watch)} s`); console.table([...rows].sort((a, b) => (b.views || 0) - (a.views || 0)).map((r) => ({ ...r, at: r.at.slice(0, 10) })));
  const last = Math.max(0, ...posts.map((p) => +new Date(p.createdAt))), gap = (Date.now() - last) / 864e5; if (gap > 3) console.log(`WARNING ${name}: nothing published for ${gap.toFixed(0)} days. Check that the account is still connected in Repliz.`);
}
if (arg('json')) writeFileSync(arg('json'), JSON.stringify(all, null, 1));
