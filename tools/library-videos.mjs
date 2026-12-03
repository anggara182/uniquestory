// Video tab of the asset library: poster + light preview for every finished video.
//   library/videos/<id>.jpg        poster (frame from the hook)
//   library/videos/<id>.mp4        360x640 preview (shared page; local page plays out/<id>/video.mp4)
//   library/videos/index.js        manifest (window.LIB_VIDEOS) read by library/page.html
// Usage: node tools/library-videos.mjs [--force]
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadStory } from './load-story.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'library/videos');
mkdirSync(dir, { recursive: true });
const force = process.argv.includes('--force');
const style = readFileSync(path.join(root, 'src/style.js'), 'utf8');
const house = {}; for (const m of style.matchAll(/(\w+): \{ file: '([^']+)'/g)) house[m[2]] = m[1];
const lib = JSON.parse(readFileSync(path.join(root, 'music/library.json'), 'utf8'));
const trackName = (f) => { const t = lib.tracks.find((x) => x.file === f); return t ? t.title : null; };

const ids = readdirSync(path.join(root, 'stories')).filter((f) => /^[a-z]+-(id|en)\.js$/.test(f) && !f.endsWith('.vo.js')).map((f) => f.slice(0, -3));
const list = [];
for (const id of ids) {
  const mp4 = path.join(root, 'out', id, 'video.mp4');
  if (!existsSync(mp4)) continue;
  const { S } = loadStory(id);
  const dur = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString());
  const poster = path.join(dir, `${id}.jpg`), prev = path.join(dir, `${id}.mp4`);
  const stale = (f) => force || !existsSync(f) || statSync(f).mtimeMs < statSync(mp4).mtimeMs;
  // poster: just after the hook's key word lands (~40% into the first scene)
  const pt = Math.min(dur - 0.1, (S.scenes[0].end || 3) * 0.6);
  if (stale(poster)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(pt), '-i', mp4, '-frames:v', '1', '-vf', 'scale=360:-2', '-q:v', '4', poster]);
  if (stale(prev)) execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', mp4, '-vf', 'scale=360:-2', '-c:v', 'libx264', '-preset', 'medium', '-crf', '30', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', prev]);
  const mf = S.music && S.music.file;
  list.push({
    id, title: S.title, lang: S.lang, duration: Math.round(dur * 10) / 10, scenes: S.scenes.length,
    hook: (S.scenes[0].text || '').replace(/\*/g, ''), packs: S.packs || [],
    music: mf ? (house[mf] ? `house: ${house[mf]}` : trackName(mf) || mf) : `sintetis (${(S.music && S.music.style) || 'quirky'})`,
    poster: `videos/${id}.jpg`, preview: `videos/${id}.mp4`, full: `../out/${id}/video.mp4`,
    mtime: statSync(mp4).mtimeMs, sizeMB: Math.round(statSync(prev).size / 1e5) / 10,
  });
}
list.sort((a, b) => b.mtime - a.mtime); // newest first
writeFileSync(path.join(dir, 'index.js'), `window.LIB_VIDEOS = ${JSON.stringify(list)};\n`);
const total = list.reduce((a, v) => a + v.sizeMB, 0);
console.log(`library videos: ${list.length} videos, previews ${total.toFixed(1)} MB → library/videos/`);
