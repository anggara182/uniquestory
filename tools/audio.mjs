// Build the soundtrack for a story: synthesised music bed + SFX (pure DSP, no
// samples) + the voice-over clips from tools/vo.mjs, with the music ducked
// under the voice and the final mix loudness-normalised for Shorts.
//   node tools/audio.mjs [--story jar-id]  -> out/<story>/audio.wav (44.1 kHz, 16-bit stereo)
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';
import { loadStory, root } from './load-story.mjs';

const { S, ENG, id } = loadStory();
const outDir = path.join(root, 'out', id);

const SR = 44100, N = Math.ceil((S.duration + 0.5) * SR);
// three buses: music (gets ducked), sfx, voice
const bus = () => ({ L: new Float32Array(N), R: new Float32Array(N) });
const MUSIC = bus(), FX = bus();
let cur = MUSIC; // instruments write into the current bus
let seed = 12345;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
let G = 1; // per-cue gain
const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { cur.L[i] += v * G * (1 - pan); cur.R[i] += v * G * (1 + pan); } };

// ---------- instruments ----------------------------------------------------
function pluck(t, freq, amp = 0.2, pan = 0, dur = 2.2) { // Karplus-Strong
  const p = Math.max(2, Math.round(SR / freq)), buf = new Float32Array(p);
  for (let k = 0; k < p; k++) buf[k] = rand() * 2 - 1;
  const i0 = Math.round(t * SR), n = Math.round(dur * SR);
  let last = 0;
  for (let k = 0; k < n; k++) {
    const j = k % p, v = buf[j];
    buf[j] = 0.996 * 0.5 * (v + buf[(j + 1) % p]);
    last = v;
    add(i0 + k, last * amp * (1 - k / n), pan);
  }
}
function tone(t, f, dur, amp, { decay = 4, partials = [[1, 1]], pan = 0, bend = 0, attack = 0.005 } = {}) {
  const i0 = Math.round(t * SR), n = Math.round(dur * SR);
  for (let k = 0; k < n; k++) {
    const tt = k / SR, env = Math.min(1, tt / attack) * Math.exp(-decay * tt);
    let v = 0;
    for (const [m, a] of partials) v += a * Math.sin(2 * Math.PI * f * m * tt * (1 + bend * tt));
    add(i0 + k, v * env * amp, pan);
  }
}
function noise(t, dur, amp, { lp = 0.05, env = (x) => Math.sin(Math.PI * x), pan = 0 } = {}) {
  const i0 = Math.round(t * SR), n = Math.round(dur * SR);
  let y = 0;
  for (let k = 0; k < n; k++) {
    const x = k / n, a = typeof lp === 'function' ? lp(x) : lp;
    y += a * ((rand() * 2 - 1) - y);
    add(i0 + k, y * amp * env(x), pan);
  }
}
const kick = (t, amp = 0.5) => { // pitch-dropping sine thump
  const i0 = Math.round(t * SR), n = Math.round(0.35 * SR);
  let ph = 0;
  for (let k = 0; k < n; k++) { const tt = k / SR; ph += 2 * Math.PI * (45 + 90 * Math.exp(-tt * 30)) / SR; add(i0 + k, Math.sin(ph) * Math.exp(-tt * 9) * amp); }
};

const SFX = {
  waves: (c) => { // shore ambience: slow surf swells of filtered noise + hiss on each break
    const d = c.dur || 6, g = c.gain ?? 1;
    for (let t = 0; t < d; t += 3.4 + rand() * 1.6) { const L = Math.min(4.5, d - t); if (L < 0.8) break; noise(c.t + t, L, 0.32 * g, { lp: (x) => 0.012 + 0.05 * Math.sin(Math.PI * x), env: (x) => Math.sin(Math.PI * Math.min(1, x * 1.4)) ** 2 * (1 - x * 0.3), pan: (rand() - 0.5) * 0.6 }); noise(c.t + t + L * 0.35, L * 0.5, 0.08 * g, { lp: 0.35, env: (x) => Math.exp(-x * 3) }); }
  },
  swell: (c) => noise(c.t, c.dur || 3, 0.25, { lp: (x) => 0.01 + 0.08 * x, env: (x) => Math.sin(Math.PI * x) ** 2 }),
  whoosh: (c) => noise(c.t, 0.7, 0.5, { lp: (x) => 0.02 + 0.25 * Math.sin(Math.PI * x), env: (x) => Math.sin(Math.PI * x) ** 2 }),
  chime: (c) => [1, 1.5, 2].forEach((m, i) => tone(c.t + i * 0.07, 880 * m, 1.6, 0.08, { decay: 3, partials: [[1, 1], [2.76, 0.3]], pan: (i - 1) * 0.4 })),
  pop: (c) => tone(c.t, 520, 0.18, 0.25, { decay: 20, bend: 4 }),
  // UI popups (infographic tags / cards appearing): airy swoosh + bright blip(s), clearly audible over VO + music
  infoPop: (c) => { noise(c.t - 0.06, 0.16, 0.35, { lp: (x) => 0.08 + 0.4 * x, env: (x) => Math.sin(Math.PI * x) }); tone(c.t, 880, 0.14, 0.32, { decay: 22, bend: 1.5 }); tone(c.t + 0.06, 1320, 0.16, 0.26, { decay: 20 }); },
  infoCard: (c) => { noise(c.t - 0.14, 0.34, 0.5, { lp: (x) => 0.03 + 0.35 * Math.sin(Math.PI * x), env: (x) => Math.sin(Math.PI * x) ** 1.5 }); tone(c.t, 1046, 0.5, 0.22, { decay: 9, partials: [[1, 1], [2.76, 0.25]] }); tone(c.t + 0.09, 1568, 0.6, 0.2, { decay: 8, partials: [[1, 1], [2.76, 0.25]] }); },
  thump: (c) => kick(c.t, 0.7),
  boom: (c) => { kick(c.t, 0.9); noise(c.t, 1.2, 0.35, { lp: 0.02, env: (x) => Math.exp(-x * 4) }); },
  tick: (c) => { noise(c.t, 0.04, 0.6, { lp: 0.6, env: (x) => 1 - x }); tone(c.t, 1800, 0.08, 0.1, { decay: 60 }); },
  clink: (c) => { // bronze ball into bronze toad
    tone(c.t, 1240, 2.2, 0.22, { decay: 2.2, partials: [[1, 1], [2.41, 0.6], [3.93, 0.35], [5.4, 0.2]], pan: -0.3 });
    noise(c.t, 0.03, 0.5, { lp: 0.7, env: (x) => 1 - x });
    tone(c.t + 0.16, 1240, 1.2, 0.07, { decay: 4, partials: [[1, 1], [2.41, 0.5]], pan: -0.3 }); // tiny bounce
  },
  rumble: (c) => noise(c.t, c.dur || 2, 1.4 * (c.gain ?? 1), { lp: 0.008, env: (x) => Math.sin(Math.PI * Math.min(1, x * 1.6)) * (1 - x * 0.5) }),
  gong: (c) => tone(c.t, 98, 6, 0.32, { decay: 0.7, partials: [[1, 1], [1.48, 0.6], [2.2, 0.45], [2.93, 0.3], [4.1, 0.2]], bend: -0.004, attack: 0.02 }),
  gallop: (c) => { for (let t = 0; t < (c.dur || 4); t += 0.48) for (const o of [0, 0.09, 0.18]) { kick(c.t + t + o, 0.22); noise(c.t + t + o, 0.05, 0.15, { lp: 0.3, env: (x) => 1 - x }); } },
  // ---- railway foley ----
  clacks: (c) => { // "tek-tek": a wheel pair over each joint
    for (let t = 0; t < (c.dur || 2); t += c.interval || 0.5) for (const o of [0, 0.11]) {
      noise(c.t + t + o, 0.035, 0.45, { lp: 0.7, env: (x) => (1 - x) ** 2 }); tone(c.t + t + o, 1500, 0.06, 0.07, { decay: 60, partials: [[1, 1], [2.7, 0.4]] }); kick(c.t + t + o, 0.12);
    }
  },
  weld: (c) => { const d = c.dur || 1; noise(c.t, d, 0.25, { lp: 0.7, env: (x) => Math.min(1, x * 10) * (1 - x) }); for (let t = 0; t < d; t += 0.02 + rand() * 0.05) noise(c.t + t, 0.012, 0.35 * rand(), { lp: 0.9, env: (x) => 1 - x }); },
  cicada: (c) => { const d = c.dur || 3, i0 = Math.round(c.t * SR), n = Math.round(d * SR); let y = 0; for (let k = 0; k < n; k++) { const tt = k / SR, e = Math.min(1, tt / 0.6, (d - tt) / 0.4); y += 0.6 * ((rand() * 2 - 1) - y); add(i0 + k, (rand() * 2 - 1 - y) * 0.05 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 38 * tt)) * e, 0.4); } },
  creak: (c) => { const d = c.dur || 1, i0 = Math.round(c.t * SR), n = Math.round(d * SR); let ph = 0; for (let k = 0; k < n; k++) { const x = k / n; ph += 2 * Math.PI * (85 + 40 * Math.sin(x * 9) + 25 * x) / SR; const saw = (ph / Math.PI) % 2 - 1; add(i0 + k, saw * 0.07 * Math.sin(Math.PI * x) * (0.7 + 0.3 * Math.sin(ph * 0.013))); } },
  screech: (c) => { const d = c.dur || 1, i0 = Math.round(c.t * SR), n = Math.round(d * SR); let ph = 0; for (let k = 0; k < n; k++) { const x = k / n; ph += 2 * Math.PI * (2600 + 300 * Math.sin(x * 50)) / SR; add(i0 + k, Math.sin(ph) * 0.05 * Math.min(1, x * 8) * (1 - x)); } noise(c.t, d, 0.12, { lp: 0.6, env: (x) => (1 - x) }); },
  whistle: (c) => { [[523, 0], [659, 0.4]].forEach(([f, pn]) => tone(c.t, f, 1.3, 0.06, { decay: 0.8, partials: [[1, 1], [2, 0.3], [3, 0.12]], attack: 0.08, pan: pn - 0.2 })); noise(c.t, 1.2, 0.05, { lp: 0.5, env: (x) => Math.sin(Math.PI * x) }); },
  // ---- foley kit (v2: dense sound design) ----
  brush: (c) => { for (let t = 0; t < (c.dur || 2); t += 0.42) noise(c.t + t, 0.36, 0.22, { lp: (x) => 0.05 + 0.2 * Math.sin(Math.PI * x), env: (x) => Math.sin(Math.PI * x) }); },
  pour: (c) => { noise(c.t, c.dur || 1.4, 0.3, { lp: 0.04, env: (x) => Math.min(1, x * 8) * (1 - x) }); for (let t = 0; t < (c.dur || 1.4); t += 0.07 + rand() * 0.08) tone(c.t + t, 300 + rand() * 500, 0.06, 0.04, { decay: 40, bend: 6 }); },
  click: (c) => { noise(c.t, 0.02, 0.7, { lp: 0.8, env: (x) => 1 - x }); tone(c.t, 2600, 0.05, 0.12, { decay: 80 }); tone(c.t + 0.09, 2200, 0.05, 0.08, { decay: 80 }); },
  bang: (c) => { kick(c.t, 0.8); noise(c.t, 0.25, 0.45, { lp: 0.25, env: (x) => Math.exp(-x * 6) }); tone(c.t, 190, 0.8, 0.12, { decay: 6, partials: [[1, 1], [2.3, 0.5], [3.7, 0.3]] }); },
  clang: (c) => { kick(c.t, 0.6); tone(c.t, 320, 1.6, 0.16, { decay: 3, partials: [[1, 1], [1.9, 0.6], [3.1, 0.4], [4.6, 0.25]] }); noise(c.t, 0.3, 0.3, { lp: 0.3, env: (x) => Math.exp(-x * 5) }); },
  crumble: (c) => { noise(c.t, 1.4, 0.7, { lp: 0.06, env: (x) => Math.exp(-x * 3) }); for (let k = 0; k < 14; k++) noise(c.t + rand() * 0.9, 0.05, 0.4, { lp: 0.4, env: (x) => 1 - x }); },
  powerdown: (c) => { const i0 = Math.round(c.t * SR), n = Math.round(0.9 * SR); let ph = 0; for (let k = 0; k < n; k++) { const x = k / n; ph += 2 * Math.PI * (700 * Math.pow(0.08, x)) / SR; add(i0 + k, Math.sin(ph) * 0.18 * (1 - x)); } },
  hum: (c) => { const d = c.dur || 5, i0 = Math.round(c.t * SR), n = Math.round(d * SR); for (let k = 0; k < n; k++) { const tt = k / SR, e = Math.min(1, tt / 0.5, (d - tt) / 0.5); add(i0 + k, (Math.sin(2 * Math.PI * 120 * tt) * 0.012 + Math.sin(2 * Math.PI * 240 * tt) * 0.006) * e); } noise(c.t, d, 0.03, { lp: 0.3, env: () => 1 }); },
  pops: (c) => { for (let t = 0; t < (c.dur || 1.5); t += 0.08 + rand() * 0.1) tone(c.t + t, 500 + rand() * 500, 0.12, 0.14, { decay: 30, bend: 3, pan: rand() - 0.5 }); },
  steps: (c) => { for (let t = 0; t < (c.dur || 2); t += 0.42) { kick(c.t + t, 0.18); noise(c.t + t, 0.06, 0.12, { lp: 0.35, env: (x) => 1 - x }); } },
  boing: (c) => { const i0 = Math.round(c.t * SR), n = Math.round(0.6 * SR); let ph = 0; for (let k = 0; k < n; k++) { const x = k / n; ph += 2 * Math.PI * (220 + 160 * Math.sin(x * 40) * (1 - x)) / SR; add(i0 + k, Math.sin(ph) * 0.2 * (1 - x)); } },
  // --- cartoon set (emu-id) ---
  gunburst: (c) => { // soft, toy-like machine-gun rattle (not a realistic gunshot)
    for (let t = 0; t < (c.dur || 0.8); t += 0.085) { noise(c.t + t, 0.05, 0.3, { lp: 0.35, env: (x) => Math.exp(-x * 5) }); kick(c.t + t, 0.16); }
  },
  scamper: (c) => { for (let t = 0; t < (c.dur || 1.5); t += 0.075) { noise(c.t + t, 0.025, 0.16, { lp: 0.5, env: (x) => 1 - x, pan: Math.sin(t * 9) * 0.4 }); tone(c.t + t, 900 + (t * 37 % 1) * 300, 0.03, 0.03, { decay: 90 }); } },
  slideUp: (c) => { const d = c.dur || 0.5, i0 = Math.round(c.t * SR), n = Math.round(d * SR); let ph = 0; for (let k = 0; k < n; k++) { const x = k / n; ph += 2 * Math.PI * (500 + 1300 * x * x) / SR; add(i0 + k, Math.sin(ph) * 0.12 * Math.sin(Math.PI * x)); } },
  slideDown: (c) => { const d = c.dur || 0.7, i0 = Math.round(c.t * SR), n = Math.round(d * SR); let ph = 0; for (let k = 0; k < n; k++) { const x = k / n; ph += 2 * Math.PI * (1500 - 1100 * Math.sqrt(x)) / SR; add(i0 + k, Math.sin(ph) * 0.12 * Math.sin(Math.PI * x)); } },
  scratch: (c) => { // cartoon record scratch (music stops)
    const i0 = Math.round(c.t * SR), n = Math.round(0.45 * SR); let ph = 0, y = 0;
    for (let k = 0; k < n; k++) { const x = k / n, f = 300 + 900 * Math.abs(Math.sin(x * Math.PI * 2.5)); ph += 2 * Math.PI * f / SR; y += 0.3 * ((rand() * 2 - 1) - y); add(i0 + k, (Math.sin(ph) * 0.12 + y * 0.35) * (1 - x) * Math.sin(Math.min(1, x * 20) * Math.PI / 2)); }
  },
  // bus horns (telolet-id): 'telolet' = multi-trumpet electric horn playing "te-lo-let" (brassy, a fifth stacked);
  // c.reps repeats the phrase. 'tin' = one plain, short car horn.
  telolet: (c) => { const g = 1, brass = [[1, 1], [2, 0.75], [3, 0.55], [4, 0.4], [5, 0.28], [6, 0.18], [7, 0.1]];
    const notes = [[0, 0.13, 784], [0.14, 0.13, 659], [0.28, 0.5, 880]];
    for (let r = 0; r < (c.reps || 1); r++) for (const [o, d, f] of notes) for (const [m, pn] of [[1, -0.25], [1.5, 0.25], [1.004, 0]]) {
      tone(c.t + r * 0.9 + o, f * m * 0.5, d, 0.045 * g, { decay: 0.6, partials: brass, attack: 0.012, pan: pn }); } },
  tin: (c) => { const g = 1; for (const [f, pn] of [[415, -0.2], [523, 0.2]]) tone(c.t, f, c.dur || 0.42, 0.07 * g, { decay: 1.2, partials: [[1, 1], [2, 0.5], [3, 0.3], [4, 0.15]], attack: 0.01, pan: pn }); },
  zip: (c) => noise(c.t, 0.25, 0.4, { lp: (x) => 0.1 + 0.5 * x, env: (x) => Math.sin(Math.PI * x) }),
  chatter: (c) => { // stylised crowd laughter: short vowel-ish bursts
    for (let t = 0; t < (c.dur || 2); t += 0.11 + rand() * 0.06) {
      const f = 180 + rand() * 160;
      tone(c.t + t, f, 0.12, 0.05, { decay: 18, partials: [[1, 1], [2, 0.6], [3, 0.4], [4, 0.2]], pan: rand() * 1.4 - 0.7 });
    }
  },
};

// ---------- music bed ------------------------------------------------------
// S.music.style: 'quirky' (pizzicato + marimba explainer underscore, default)
//                'guzheng' (pentatonic plucks — the jar topic)
// S.music.mood[sceneId]: 'light' | 'tense' | 'action' | 'calm' | 'silent'
//                (legacy [level, drums] arrays are mapped automatically)
cur = MUSIC;
const MC = S.music || {};
const beat = 60 / (MC.bpm || 100);
const moodAt = (t) => {
  const sc = S.scenes[ENG.sceneAt(S, t)], m = (MC.mood || {})[sc.id];
  if (typeof m === 'string') return m;
  if (Array.isArray(m)) return m[1] ? 'action' : m[0] < 0.4 ? 'tense' : 'light';
  return 'light';
};
const musicEnd = S.duration - 0.05;

if (MC.file) {
  // ---- pre-made track (music/<lib>/<id>.mp3, see music/library.json) ----------
  // normalised to -18 LUFS, starts at MC.start s into the track, loops with a
  // crossfade if needed; per-scene mood sets the level (silent/calm/tense dip).
  const file = path.join(root, MC.file);
  if (!existsSync(file)) throw new Error('music file missing: ' + MC.file);
  let lufs = -18;
  try {
    const err = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'loudnorm=I=-18:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    lufs = parseFloat(JSON.parse(err.slice(err.lastIndexOf('{'))).input_i);
  } catch {}
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '2', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  const x = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.byteLength / 4), frames = x.length / 2;
  const gain = Math.pow(10, (-18 - (isFinite(lufs) ? lufs : -18)) / 20);
  const s0 = Math.round((MC.start || 0) * SR), xf = Math.round(1.5 * SR), loopLen = frames - s0 - xf;
  const lvlOf = (m) => ({ light: 1, action: 1.1, tense: 0.8, calm: 0.7, silent: 0 })[m] ?? 1;
  let lv = lvlOf(moodAt(0)), target = lv;
  const glide = 1 - Math.exp(-1 / (0.25 * SR));
  const fin = Math.round((MC.fadeIn ?? 0.05) * SR);
  for (let i = 0; i < N; i++) {
    if (i % 512 === 0) target = lvlOf(moodAt(i / SR));
    lv += glide * (target - lv);
    let j = s0 + (loopLen > 0 ? i % loopLen : i), v0 = 0, v1 = 0;
    if (j < frames) { v0 = x[2 * j]; v1 = x[2 * j + 1]; }
    if (loopLen > 0 && i >= loopLen && i % loopLen < xf) { // crossfade from the previous lap's tail
      const k = (i % loopLen) / xf, jt = s0 + loopLen + (i % loopLen);
      if (jt < frames) { v0 = v0 * k + x[2 * jt] * (1 - k); v1 = v1 * k + x[2 * jt + 1] * (1 - k); }
    }
    const g = gain * lv * Math.min(1, i / Math.max(1, fin));
    MUSIC.L[i] += v0 * g; MUSIC.R[i] += v1 * g;
  }
  console.log(`[music] ${MC.file} (${(frames / SR).toFixed(0)} s, ${lufs.toFixed(1)} LUFS -> -18) from ${MC.start || 0}s`);
} else if ((MC.style || 'quirky') === 'guzheng') {
  const SCALE = [146.83, 174.61, 196.0, 220.0, 261.63]; // D F G A C (D minor pentatonic)
  const note = (deg) => SCALE[((deg % 5) + 5) % 5] * Math.pow(2, Math.floor(deg / 5));
  const lvlOf = (m) => ({ light: 0.7, calm: 0.45, tense: 0.3, action: 0.9, silent: 0 })[m];
  let deg = 5;
  for (let t = 0.2; t < S.duration - 0.8; t += beat / 2) {
    const md = moodAt(t), lvl = lvlOf(md);
    if (rand() < 0.35 + 0.4 * lvl) { deg = Math.max(2, Math.min(11, deg + Math.round((rand() - 0.5) * 4))); pluck(t, note(deg), 0.16 * lvl, rand() * 0.8 - 0.4); }
    const step = Math.round(t / (beat / 2));
    if (md === 'action' && step % 2 === 0) kick(t, step % 8 === 0 ? 0.45 : 0.25);
    if (step % 16 === 0) tone(t, 73.42, beat * 8.4, 0.05 * lvl, { decay: 0.2, partials: [[1, 1], [1.5, 0.5], [2, 0.3]], attack: 1.2 });
  }
  [0, 2, 4, 5, 7].forEach((d, i) => pluck(S.scenes.at(-1).start + 0.1 + i * 0.12, note(d + 5), 0.18, (i - 2) * 0.2, 3.5));
} else {
  // quirky explainer underscore in D minor: i – VI – III – VII
  const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);
  const PROG = { light: [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]], tense: [[50, 53, 57], [50, 53, 57], [51, 55, 58], [45, 49, 52]] };
  const pizz = (t, n, a, pan) => pluck(t, midi(n), a, pan, 0.45);
  const marimba = (t, n, a) => tone(t, midi(n), 0.9, a, { decay: 7, partials: [[1, 1], [3.9, 0.25], [9.2, 0.06]], attack: 0.002, pan: 0.15 });
  const bass = (t, n, a, d = 0.5) => tone(t, midi(n), d, a, { decay: 4, partials: [[1, 1], [2, 0.35]], attack: 0.004 });
  const shaker = (t, a) => noise(t, 0.045, a, { lp: 0.85, env: (x) => (1 - x) ** 2, pan: 0.3 });
  const snare = (t, a) => { noise(t, 0.16, a, { lp: 0.5, env: (x) => Math.exp(-x * 5) }); tone(t, 185, 0.12, a * 0.5, { decay: 25 }); };
  const tick = (t, a) => { noise(t, 0.02, a, { lp: 0.9, env: (x) => 1 - x }); tone(t, 3200, 0.03, a * 0.4, { decay: 90 }); };
  const motifs = [[0, 2, 1, -1], [2, 1, 0, 2], [0, -1, 0, 2], [1, 2, 3, 2]];
  let bar = 0;
  for (let t0 = 0.12; t0 < musicEnd - 0.2; t0 += beat * 4, bar++) {
    for (let e = 0; e < 8; e++) {
      const t = t0 + e * beat / 2;
      if (t >= musicEnd - 0.1) break;
      const md = moodAt(t);
      if (md === 'silent') continue;
      const prog = PROG[md === 'tense' ? 'tense' : 'light'], chord = prog[bar % 4];
      const sw = e % 2 ? beat * 0.06 : 0; // light swing
      if (md === 'tense') {
        bass(t, chord[0] - 12, 0.11, 0.25);
        if (e % 2 === 0) pizz(t, chord[e % 4 === 0 ? 0 : 1] - 12, 0.1, -0.2);
        if (e % 2 === 0) tick(t, 0.05);
        if (e === 0) tone(t, midi(chord[0] - 24), beat * 4, 0.035, { decay: 0.3, partials: [[1, 1], [1.5, 0.4]], attack: 0.6 });
        continue;
      }
      const a = md === 'calm' ? 0.6 : 1;
      if (e === 0 || e === 4) bass(t, chord[0] - 12 + (e === 4 ? 7 : 0), 0.12 * a);
      const arp = [0, 2, 1, 2, 0, 2, 1, 2][e];
      pizz(t + sw, chord[arp], 0.1 * a, (e % 4) / 3 - 0.5);
      if (md !== 'calm' && (e === 1 || e === 3 || e === 6)) { const m = motifs[bar % 4][[1, 3, 6].indexOf(e)] ?? 0, deg = chord[((m % 3) + 3) % 3] + 12 + (m > 2 ? 12 : 0); marimba(t + sw, deg, 0.05); }
      if (e % 2 === 1) shaker(t + sw, 0.05 * a);
      if (md === 'action') { if (e === 0 || e === 4) kick(t, 0.35); if (e === 2 || e === 6) snare(t, 0.18); shaker(t + beat / 4, 0.04); }
    }
  }
  // button: a small final chord on the punchline's last word
  const lw = S.words[S.words.length - 1];
  if (lw) [50, 57, 62, 65].forEach((n, i) => { pizz(lw.start + i * 0.03, n, 0.12, (i - 1.5) * 0.3); }), marimba(lw.start, 74, 0.07), bass(lw.start, 38, 0.16, 0.9);
}

// ---------- sfx ------------------------------------------------------------
cur = FX;
for (const c of ENG.resolveCues(S)) {
  if (!SFX[c.type]) throw new Error('unknown sfx ' + c.type);
  if (c.dur === 'all') c.dur = S.duration - c.t;
  G = c.gain ?? 1;
  SFX[c.type](c);
}
G = 1;

// ---------- voice-over -----------------------------------------------------
// each scene's processed clip (vo/<story>/<scene>.wav) starts at scene.start + scene.voAt
const VOICE = new Float32Array(N);
let voClips = 0;
const loadPcm = (rel, tempo) => {
  const file = path.join(root, rel);
  if (!existsSync(file)) throw new Error(`VO clip missing: ${rel} (run tools/vo.mjs)`);
  const af = tempo && tempo !== 1 ? ['-af', `atempo=${tempo}`] : []; // hype tempo: faster speech, same pitch
  const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', file, ...af, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
  return new Float32Array(pcm.buffer, pcm.byteOffset, pcm.byteLength / 4);
};
if (S.vo && S.vo.mode === 'continuous') { // one take, starts at story.voOffset
  const x = loadPcm(S.vo.file, S.hype && S.hype.tempo), i0 = Math.round((S.voOffset || 0) * SR);
  for (let k = 0; k < x.length && i0 + k < N; k++) VOICE[i0 + k] += x[k];
  voClips = 1;
} else if (S.vo) {
  for (const sc of S.scenes) {
    const v = S.vo.scenes[sc.id];
    if (!v) continue;
    const file = path.join(root, v.file);
    if (!existsSync(file)) throw new Error(`VO clip missing: ${v.file} (run tools/vo.mjs)`);
    const pcm = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', String(SR), '-f', 'f32le', '-'], { maxBuffer: 1 << 30 });
    const x = new Float32Array(pcm.buffer, pcm.byteOffset, pcm.byteLength / 4);
    const i0 = Math.round((sc.start + sc.voAt) * SR);
    for (let k = 0; k < x.length && i0 + k < N; k++) VOICE[i0 + k] += x[k];
    voClips++;
  }
}

// ---------- mix: music + sfx ducked under the voice ---------------------------
const mcfg = S.music || {}, MX = S.mix || {};
const level = voClips ? mcfg.level ?? 0.75 : 1, depth = voClips ? mcfg.duck ?? 0.6 : 0;
const fxGain = MX.fx ?? 1, fxDepth = voClips ? MX.fxDuck ?? 0 : 0;
const atk = 1 - Math.exp(-1 / (0.02 * SR)), rel = 1 - Math.exp(-1 / (0.35 * SR));
let env = 0;
const L = new Float32Array(N), R = new Float32Array(N);
const st = { v: 0, m: 0, f: 0, n: 0 }; // energy while the voice is active (for the level report)
for (let i = 0; i < N; i++) {
  const a = Math.abs(VOICE[i]);
  env += (a > env ? atk : rel) * (a - env); // envelope follower
  const k = Math.min(1, env / 0.05);
  const m = level * (1 - depth * k), fg = fxGain * (1 - fxDepth * k);
  const ml = MUSIC.L[i] * m, mr = MUSIC.R[i] * m, fl = FX.L[i] * fg, fr = FX.R[i] * fg;
  L[i] = ml + fl + VOICE[i];
  R[i] = mr + fr + VOICE[i];
  if (k > 0.6) { st.v += VOICE[i] * VOICE[i]; st.m += (ml * ml + mr * mr) / 2; st.f += (fl * fl + fr * fr) / 2; st.n++; }
}
if (st.n) {
  const db = (x) => (10 * Math.log10(x / st.n + 1e-12)).toFixed(1);
  console.log(`[mix] while speaking: voice ${db(st.v)} dB | music ${db(st.m)} dB (${(10 * Math.log10(st.m / st.v)).toFixed(1)} rel) | sfx ${db(st.f)} dB (${(10 * Math.log10(st.f / st.v)).toFixed(1)} rel)`);
}

// ---------- master: optional bus compressor (v2 "dense" mix) --------------------
if (S.mix && S.mix.compress) {
  const thr = S.mix.threshold ?? 0.18, ratio = S.mix.ratio ?? 3.5;
  const at = 1 - Math.exp(-1 / (0.003 * SR)), rl = 1 - Math.exp(-1 / (0.12 * SR));
  let e = 0;
  for (let i = 0; i < N; i++) {
    const lvl = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    e += (lvl > e ? at : rl) * (lvl - e);
    const gr = e > thr ? Math.pow(e / thr, 1 / ratio - 1) : 1;
    L[i] *= gr; R[i] *= gr;
  }
}

// ---------- master: soft clip + normalise + fades -----------------------------
let peak = 0;
for (let i = 0; i < N; i++) { L[i] = Math.tanh(L[i] * 1.2); R[i] = Math.tanh(R[i] * 1.2); peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])); }
const g = 0.89 / (peak || 1), fadeOut = 1.2 * SR;
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVEfmt ', 8);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  const f = Math.min(1, (N - i) / fadeOut);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g * f)) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g * f)) * 32767), 46 + i * 4);
}
mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'audio.wav');
if (voClips) {
  // -14 LUFS / -1 dBTP: the loudness Shorts/Reels/TikTok normalise to
  const tmp = path.join(outDir, 'audio.premaster.wav');
  writeFileSync(tmp, buf);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-14:TP=-1:LRA=11', '-ar', String(SR), '-c:a', 'pcm_s16le', outFile]);
  execFileSync('rm', ['-f', tmp]);
} else writeFileSync(outFile, buf);
console.log(`wrote out/${id}/audio.wav (${S.duration.toFixed(1)} s, ${voClips ? voClips + ' VO clips, music ducked' : 'no VO'})`);
