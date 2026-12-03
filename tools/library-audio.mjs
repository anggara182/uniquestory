// Build the audio previews for library/index.html:
//   library/audio/music-<id>.mp3  25 s preview of every track in music/library.json
//                                 (house tracks start at their preset offset)
//   library/audio/sfx-<name>.mp3  every SFX in tools/audio.mjs, rendered by the real mixer
//   library/audio/index.json      manifest the page reads
// Usage: node tools/library-audio.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'library', 'audio');
mkdirSync(out, { recursive: true });
const ff = (args) => execFileSync('ffmpeg', ['-y', '-v', 'error', ...args]);

// ---- music previews
const lib = JSON.parse(readFileSync(path.join(root, 'music/library.json'), 'utf8'));
const style = readFileSync(path.join(root, 'src/style.js'), 'utf8');
const startOf = (file) => { const m = style.match(new RegExp(`file: '${file.replace(/[./]/g, '\\$&')}', start: ([\\d.]+)`)); return m ? parseFloat(m[1]) : 0; };
const house = Object.fromEntries(Object.entries(lib.house || {}).filter(([k]) => k !== 'note').map(([k, v]) => [v, k]));
const music = [];
for (const tr of lib.tracks) {
  const ss = startOf(tr.file), dst = `music-${tr.id}.mp3`;
  ff(['-ss', String(ss), '-t', '25', '-i', path.join(root, tr.file), '-af', 'afade=t=in:d=0.5,afade=t=out:st=23.5:d=1.5,loudnorm=I=-16', '-ac', '2', '-b:a', '96k', path.join(out, dst)]);
  music.push({ ...tr, preview: dst, start: ss, house: house[tr.id] || null });
}

// ---- sfx previews: a throw-away story that fires every SFX once, mixed by the real tools/audio.mjs
const src = readFileSync(path.join(root, 'tools/audio.mjs'), 'utf8');
const body = src.slice(src.indexOf('const SFX = {'), src.indexOf('\n};', src.indexOf('const SFX = {')));
const names = [...body.matchAll(/^ {2}([a-zA-Z]+): \(c\)/gm)].map((m) => m[1]).filter((n) => n !== 'hum');
const SLOT = 2.2, dur = names.length * SLOT + 1;
const story = `(function (root) {
  const S = { ...root.STYLE.base(), id: '_sfxdemo', lang: 'id', title: 'sfx', packs: [] };
  S.scenes.push({ id: 'all', dur: ${dur}, text: '', draw() {} });
  S.sfx = ${JSON.stringify(names.map((n, i) => ({ at: i * SLOT + 0.1, scene: 'all', type: n, dur: 1.6 })))};
  S.music = { ...S.music, mood: { all: 'silent' } };
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);`;
const tmp = path.join(root, 'stories/_sfxdemo.js');
writeFileSync(tmp, story);
try {
  execFileSync(process.execPath, [path.join(root, 'tools/audio.mjs'), '--story', '_sfxdemo'], { stdio: 'inherit' });
  const wav = path.join(root, 'out/_sfxdemo/audio.wav');
  names.forEach((n, i) => ff(['-ss', String(i * SLOT), '-t', String(SLOT - 0.1), '-i', wav, '-af', 'afade=t=out:st=1.8:d=0.3', '-b:a', '96k', path.join(out, `sfx-${n}.mp3`)]));
} finally {
  rmSync(tmp, { force: true });
  if (existsSync(path.join(root, 'out/_sfxdemo'))) rmSync(path.join(root, 'out/_sfxdemo'), { recursive: true, force: true });
}
const manifest = { license: lib.license, music, sfx: names.map((n) => ({ name: n, preview: `sfx-${n}.mp3` })) };
writeFileSync(path.join(out, 'index.json'), JSON.stringify(manifest, null, 1));
writeFileSync(path.join(out, 'index.js'), `window.LIB_AUDIO = ${JSON.stringify(manifest)};\n`); // script form works from file:// too
console.log(`library audio: ${music.length} music previews, ${names.length} sfx → library/audio/`);
