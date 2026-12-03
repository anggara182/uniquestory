// Voice-over pipeline: one clip per scene → cleaned clips + caption timings.
//
//   node tools/vo.mjs --story jar-id [--provider ai33] [--voice <id>] [--speed 1] [--force]
//   node tools/vo.mjs --story jar-id --provider files     # use your own recordings
//
// Providers
//   ai33   (default) generates vo/<story>/raw/<scene>.mp3 + <scene>.transcript.json
//          via tools/tts/ai33.mjs (needs AI33_API_KEY). Clips are regenerated only
//          when text / voice / speed change; up to 4 scenes are generated at once.
//   files  uses existing vo/<story>/raw/<scene>.(mp3|wav|m4a|ogg|flac).
//
// Per scene:
//   1. spoken text = `say` or the caption text with numbers spelled out
//      ("132" → "seratus tiga puluh dua") so the TTS can't misread them
//   2. trim leading/trailing silence (offset recorded) + two-pass loudnorm -16 LUFS
//   3. caption word timings:
//      a) from the provider's word-level transcript, fuzzy-aligned to the caption
//         words (tolerates ASR slips like "1032" for "132"), or
//      b) fallback: punctuation phrases matched to the longest pauses, words
//         spread by syllables over the speech-only time (measured ~68 ms mean error)
//   4. write stories/<story>.vo.js — the engine sizes scenes to the VO from it
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { loadStory, root, arg } from './load-story.mjs';

const { S, ENG, id } = loadStory();
const provider = arg('provider', 'ai33');
const voice = arg('voice', process.env.AI33_VOICE || (S.voice && S.voice.id) || '');
const speed = parseFloat(arg('speed', String((S.voice && S.voice.speed) || 1)));
const force = process.argv.includes('--force');
// 'continuous' (style v2): ONE take for the whole story, split into scenes by word timestamps
const continuous = S.voMode === 'continuous';
const voDir = path.join(root, 'vo', id), rawDir = path.join(voDir, 'raw');
mkdirSync(rawDir, { recursive: true });

const EXTS = ['mp3', 'wav', 'm4a', 'ogg', 'flac'];
const findRaw = (sid) => EXTS.map((e) => path.join(rawDir, `${sid}.${e}`)).find(existsSync);
const transcriptOf = (sid) => path.join(rawDir, `${sid}.transcript.json`);
const ff = (args) => spawnSync('ffmpeg', ['-hide_banner', '-nostats', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
const duration = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }));
const spellNumbers = (s) => (S.lang === 'id' ? s.replace(/\d+/g, (d) => ENG.idNumber(parseInt(d, 10))) : s);
const norm = (w) => spellNumbers(w.toLowerCase()).replace(/[^a-z0-9\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
/** text sent to the TTS */
// numbers are spelled out in `say` too ("1925" → "seribu sembilan ratus dua puluh lima"), so the TTS never guesses how to read them
const spokenText = (sc) => spellNumbers(sc.say || sc.text.replace(/\*/g, '').replace(/[“”"]/g, ''));

// ---------- 1. get raw clips -------------------------------------------------------
// jobs = units to synthesise: every scene, or one 'full' unit in continuous mode
const units = continuous ? [{ id: 'full', text: S.scenes.map(spokenText).join(' ') }] : S.scenes.map((sc) => ({ id: sc.id, text: spokenText(sc) }));
if (provider === 'files') {
  const missing = units.filter((u) => !findRaw(u.id));
  if (missing.length) throw new Error(`missing recordings in vo/${id}/raw/:\n  ${missing.map((u) => `${u.id}.mp3  ("${u.text}")`).join('\n  ')}`);
} else if (provider === 'ai33') {
  const tts = await import('./tts/ai33.mjs');
  const jobs = [];
  for (const sc of units) {
    const text = sc.text, meta = path.join(rawDir, `${sc.id}.json`);
    const hash = createHash('sha1').update(JSON.stringify([voice, speed, text])).digest('hex');
    if (!force && findRaw(sc.id) && existsSync(meta) && JSON.parse(readFileSync(meta, 'utf8')).hash === hash) { console.log(`[vo] ${sc.id}: cached`); continue; }
    jobs.push({ sc, text, meta, hash });
  }
  if (jobs.length) {
    console.log(`[vo] generating ${jobs.length} clip(s) with ai33, voice ${voice}, speed ${speed} (credits: ${await tts.credits()})`);
    let next = 0;
    const failed = [];
    const worker = async () => {
      while (next < jobs.length) {
        const j = jobs[next++];
        // a job id is saved the moment the (paid) task exists → an interrupted run resumes it
        const pending = path.join(rawDir, `${j.sc.id}.pending.json`);
        const prev = existsSync(pending) ? JSON.parse(readFileSync(pending, 'utf8')) : null;
        const resumeTaskId = prev && prev.hash === j.hash ? prev.taskId : undefined;
        if (resumeTaskId) console.log(`[vo] ${j.sc.id}: resuming task ${resumeTaskId}`);
        try {
          const r = await tts.synthesize({ text: j.text, voice, speed, resumeTaskId,
            outFile: path.join(rawDir, `${j.sc.id}.mp3`), transcriptFile: transcriptOf(j.sc.id),
            onTask: (taskId) => writeFileSync(pending, JSON.stringify({ hash: j.hash, taskId })) });
          for (const e of EXTS) if (e !== 'mp3') rmSync(path.join(rawDir, `${j.sc.id}.${e}`), { force: true });
          writeFileSync(j.meta, JSON.stringify({ hash: j.hash, voice, speed, text: j.text, taskId: r.taskId, credits: r.credits }, null, 2));
          rmSync(pending, { force: true });
          console.log(`[vo] ${j.sc.id}: done (${r.credits} credits)`);
        } catch (e) {
          failed.push(j.sc.id);
          console.error(`[vo] ${j.sc.id}: FAILED — ${e.message}`);
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, jobs.length) }, worker));
    console.log(`[vo] credits left: ${await tts.credits()}`);
    if (failed.length) { console.error(`[vo] ${failed.length} scene(s) failed: ${failed.join(', ')} — re-run to retry/resume`); process.exit(1); }
  }
} else throw new Error(`unknown provider "${provider}" (ai33 | files)`);

// ---------- 2. trim + loudness -------------------------------------------------------
/** silences [[start,end],...]; `open` = start of a silence running to the end */
function silences(file, noise, d) {
  const r = ff(['-i', file, '-af', `silencedetect=noise=${noise}:d=${d}`, '-f', 'null', '-']);
  const out = [];
  let s0 = null;
  for (const line of r.stderr.split('\n')) {
    const a = line.match(/silence_start: (-?[\d.]+)/), b = line.match(/silence_end: ([\d.]+)/);
    if (a) s0 = Math.max(0, parseFloat(a[1]));
    if (b && s0 !== null) { out.push([s0, parseFloat(b[1])]); s0 = null; }
  }
  return { out, open: s0 };
}

/** trims silence (returns the seconds removed at the start) and normalises to -16 LUFS */
function clean(raw, out) {
  const dur = duration(raw);
  const { out: sil, open } = silences(raw, '-45dB', 0.05);
  const lead = sil.length && sil[0][0] <= 0.01 ? sil[0][1] : 0;
  const tailStart = open !== null ? open : sil.length && sil[sil.length - 1][1] >= dur - 0.02 ? sil[sil.length - 1][0] : dur;
  const from = Math.max(0, lead - 0.03), to = Math.min(dur, tailStart + 0.08);
  const tmp = out.replace(/\.wav$/, '.trim.wav');
  let r = ff(['-y', '-v', 'error', '-i', raw, '-ss', from.toFixed(3), '-to', to.toFixed(3), '-ac', '1', '-ar', '44100', tmp]);
  if (r.status) throw new Error(r.stderr);
  r = ff(['-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-']);
  const m = JSON.parse(r.stderr.slice(r.stderr.lastIndexOf('{'), r.stderr.lastIndexOf('}') + 1));
  const ln = `loudnorm=I=-16:TP=-1.5:LRA=11:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`;
  r = ff(['-y', '-v', 'error', '-i', tmp, '-af', ln, '-ar', '44100', '-c:a', 'pcm_s16le', out]);
  if (r.status) throw new Error(r.stderr);
  rmSync(tmp, { force: true });
  return from;
}

// ---------- 3a. alignment from a word-level transcript ------------------------------------
const lev = (a, b) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
};
const sim = (a, b) => 1 - lev(a, b) / Math.max(a.length, b.length, 1);

function alignTranscript(sc, file, offset, clipDur) {
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const tw = (Array.isArray(data) ? data : [data]).flatMap((seg) => seg.words || []).filter((w) => w.type === 'word');
  // transcript sub-words (numbers spelled out; a word's time split evenly over its parts)
  const T = [];
  for (const w of tw) { const parts = norm(w.text), n = parts.length || 1; parts.forEach((p, i) => T.push({ p, s: w.start + ((w.end - w.start) * i) / n, e: w.start + ((w.end - w.start) * (i + 1)) / n })); }
  // expected sub-words from the caption tokens
  const toks = ENG.tokenize(sc.text);
  const E = [];
  toks.forEach((k, ti) => norm(k.text).forEach((p) => E.push({ p, ti })));
  // global alignment: edit distance with fuzzy substitution cost
  const n = E.length, m = T.length, G = 0.8;
  const sub = (i, j) => 1 - sim(E[i].p, T[j].p);
  const D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
  for (let i = 1; i <= n; i++) D[i][0] = i * G;
  for (let j = 1; j <= m; j++) D[0][j] = j * G;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) D[i][j] = Math.min(D[i - 1][j] + G, D[i][j - 1] + G, D[i - 1][j - 1] + sub(i - 1, j - 1));
  const pair = new Array(n).fill(-1);
  for (let i = n, j = m; i > 0 && j > 0;) {
    if (Math.abs(D[i][j] - (D[i - 1][j - 1] + sub(i - 1, j - 1))) < 1e-9) { if (sub(i - 1, j - 1) <= 0.5) pair[i - 1] = j - 1; i--; j--; }
    else if (Math.abs(D[i][j] - (D[i - 1][j] + G)) < 1e-9) i--;
    else j--;
  }
  const coverage = pair.filter((j, i) => j >= 0 && sub(i, j) <= 0.25).length / Math.max(1, n);
  // token start/end from its aligned sub-words
  const st = toks.map(() => null), en = toks.map(() => null);
  pair.forEach((j, i) => { if (j < 0) return; const ti = E[i].ti; st[ti] = st[ti] === null ? T[j].s : Math.min(st[ti], T[j].s); en[ti] = en[ti] === null ? T[j].e : Math.max(en[ti], T[j].e); });
  // interpolate unaligned tokens between their neighbours
  for (let k = 0; k < toks.length; k++) {
    if (st[k] !== null) continue;
    let a = k - 1; while (a >= 0 && en[a] === null) a--;
    let b = k + 1; while (b < toks.length && st[b] === null) b++;
    const t0 = a >= 0 ? en[a] : offset, t1 = b < toks.length ? st[b] : offset + clipDur, gaps = b - a - 1;
    for (let q = a + 1; q < b; q++) { st[q] = t0 + ((t1 - t0) * (q - a - 1)) / gaps; en[q] = t0 + ((t1 - t0) * (q - a)) / gaps; }
  }
  const words = toks.map((_, k) => [Math.max(0, st[k] - offset), Math.max(0, en[k] - offset)]);
  for (let k = 1; k < words.length; k++) if (words[k][0] < words[k - 1][0]) words[k][0] = words[k - 1][0]; // keep monotonic
  return { words, coverage };
}

// ---------- 3b. fallback: pauses + syllables --------------------------------------------
function speechSegments(file, dur) {
  const { out: sil, open } = silences(file, '-35dB', 0.1);
  if (open !== null) sil.push([open, dur]);
  const segs = [];
  let t = 0;
  for (const [a, b] of sil) { if (a - t > 0.04) segs.push([t, a]); t = b; }
  if (dur - t > 0.04) segs.push([t, dur]);
  return segs.length ? segs : [[0, dur]];
}
function mapTokens(weights, segs) {
  const total = segs.reduce((a, [s, e]) => a + (e - s), 0), sum = weights.reduce((a, b) => a + b, 0) || 1;
  const at = (x) => { let acc = 0; for (const [s, e] of segs) { if (x <= acc + (e - s) + 1e-9) return s + (x - acc); acc += e - s; } return segs[segs.length - 1][1]; };
  let c = 0;
  return weights.map((w) => { const a = at((c / sum) * total); c += w; return [a, at((c / sum) * total)]; });
}
function alignPauses(sc, file, dur) {
  const segs = speechSegments(file, dur);
  const toks = ENG.tokenize(sc.text), w = toks.map((k) => ENG.wordWeight(k.text, S.lang).speech);
  const phrases = [];
  let cur = [];
  toks.forEach((k, i) => { cur.push(i); if (ENG.endsPhrase(k.text) || i === toks.length - 1) { phrases.push(cur); cur = []; } });
  const P = phrases.length, G = segs.length;
  if (P > 1 && G >= P) {
    const cut = segs.slice(1).map((sg, j) => ({ j, len: sg[0] - segs[j][1] })).sort((a, b) => b.len - a.len).slice(0, P - 1).map((g) => g.j).sort((a, b) => a - b);
    const groups = [];
    let from = 0;
    for (const j of cut) { groups.push(segs.slice(from, j + 1)); from = j + 1; }
    groups.push(segs.slice(from));
    return { words: phrases.flatMap((ph, k) => mapTokens(ph.map((i) => w[i]), groups[k])), method: `pauses ${P}/${G}` };
  }
  return { words: mapTokens(w, segs), method: `speech-axis ${G} segs` };
}

// ---------- 4. run ------------------------------------------------------------------
const writeVo = (data) => writeFileSync(path.join(root, 'stories', `${id}.vo.js`),
  `// generated by tools/vo.mjs — do not edit by hand\n(function (root) {\n  root.VO = root.VO || {};\n  root.VO[${JSON.stringify(id)}] = ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')};\n})(typeof window !== 'undefined' ? window : globalThis);\n`);

if (continuous) {
  const raw = findRaw('full'), out = path.join(voDir, 'full.wav');
  const offset = clean(raw, out), dur = duration(out);
  const tr = transcriptOf('full');
  if (!existsSync(tr)) throw new Error('continuous mode needs a word-level transcript (ai33 provides it): vo/' + id + '/raw/full.transcript.json');
  const all = { text: S.scenes.map((sc) => sc.text).join(' ') };
  const a = alignTranscript(all, tr, offset, dur);
  if (a.coverage < 0.6) throw new Error(`transcript matched only ${(a.coverage * 100).toFixed(0)}% of the words — check the take`);
  const scenes = {};
  let k = 0;
  for (const sc of S.scenes) {
    const n = ENG.tokenize(sc.text).length;
    scenes[sc.id] = { words: a.words.slice(k, k + n).map(([x, y]) => [+Math.min(x, dur).toFixed(3), +Math.min(Math.max(x, y), dur).toFixed(3)]) };
    k += n;
  }
  writeVo({ mode: 'continuous', provider, voice: voice || null, speed, generated: new Date().toISOString(), file: path.relative(root, out), duration: +dur.toFixed(3), scenes });
  const words = a.words.length;
  console.log(`[vo] continuous take: ${dur.toFixed(2)} s, ${words} words (${(words / dur).toFixed(2)} words/s), ${(a.coverage * 100).toFixed(0)}% matched → stories/${id}.vo.js`);
  process.exit(0);
}

const scenes = {};
for (const sc of S.scenes) {
  const raw = findRaw(sc.id), out = path.join(voDir, `${sc.id}.wav`);
  const offset = clean(raw, out);
  const dur = duration(out);
  let words = null, method = '';
  const tr = transcriptOf(sc.id);
  if (existsSync(tr)) {
    const a = alignTranscript(sc, tr, offset, dur);
    if (a.coverage >= 0.6) { words = a.words; method = `transcript, ${(a.coverage * 100).toFixed(0)}% words matched`; }
    else method = `transcript matched only ${(a.coverage * 100).toFixed(0)}% → `;
  }
  if (!words) { const b = alignPauses(sc, out, dur); words = b.words; method += b.method; }
  words = words.map(([a, b]) => [Math.min(a, dur), Math.min(Math.max(a, b), dur)]);
  scenes[sc.id] = { file: path.relative(root, out), duration: +dur.toFixed(3), words: words.map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)]) };
  console.log(`[vo] ${sc.id.padEnd(7)} ${dur.toFixed(2)}s  ${method}`);
}

const data = { provider, voice: voice || null, speed, generated: new Date().toISOString(), scenes };
writeFileSync(path.join(root, 'stories', `${id}.vo.js`),
  `// generated by tools/vo.mjs — do not edit by hand\n(function (root) {\n  root.VO = root.VO || {};\n  root.VO[${JSON.stringify(id)}] = ${JSON.stringify(data, null, 2).replace(/\n/g, '\n  ')};\n})(typeof window !== 'undefined' ? window : globalThis);\n`);
const total = Object.values(scenes).reduce((a, s) => a + s.duration, 0);
console.log(`[vo] wrote stories/${id}.vo.js — ${S.scenes.length} clips, ${total.toFixed(1)} s of voice`);
