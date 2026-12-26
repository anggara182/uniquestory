// Collect comments from the Jurnal Idol Pop accounts (Instagram, TikTok, YouTube) via Repliz.
// Usage: node publish/comments.mjs [--since 2026-12-25]
// Writes publish/comments/all.json (gitignored: holds public usernames) and prints one line per comment.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname);
const posts = JSON.parse(fs.readFileSync(path.join(here, 'kpop-posts.json'), 'utf8'));
const ACC = posts.accounts;
const auth = `${process.env.REPLIZ_ACCESS_KEY}:${process.env.REPLIZ_SECRET_KEY}`;
const sinceArg = process.argv.indexOf('--since');
const since = sinceArg > 0 ? new Date(process.argv[sinceArg + 1]) : null;

function get(url) {
  // key goes through stdin config, never argv
  const out = execFileSync('curl', ['-s', '-K', '-', url], { input: `user = "${auth}"\n` });
  return JSON.parse(out.toString());
}

const all = [];
for (const [platform, id] of Object.entries(ACC)) {
  for (let page = 1; ; page++) {
    const d = get(`https://api.repliz.com/public/comment?page=${page}&limit=100&accountIds=${id}`);
    for (const x of d.docs || []) {
      const c = x.comment;
      all.push({
        platform,
        post: x.content?.url,
        postTitle: (x.content?.title || x.content?.description || '').split('\n')[0].slice(0, 60),
        user: c.owner?.name,
        text: c.text,
        at: c.createdAt,
        likes: c.likeCount,
      });
    }
    if (!d.hasNextPage) break;
  }
}
all.sort((a, b) => a.at.localeCompare(b.at));
fs.mkdirSync(path.join(here, 'comments'), { recursive: true });
fs.writeFileSync(path.join(here, 'comments', 'all.json'), JSON.stringify(all, null, 1));
const shown = since ? all.filter((c) => new Date(c.at) >= since) : all;
for (const c of shown) {
  console.log(`${c.at.slice(0, 16)} ${c.platform.slice(0, 2)} | ${c.postTitle.slice(0, 30)} | ${String(c.text).replace(/\s+/g, ' ').slice(0, 120)}`);
}
console.log(`\n${shown.length} shown / ${all.length} total (saved to publish/comments/all.json)`);
