/* =========================================================================
 * engine.js — tiny deterministic 2D animation engine (Canvas2D)
 *
 *  - Everything is a pure function of time `t` (seconds), so the same frame
 *    renders identically in the live preview and in the MP4 exporter.
 *  - Works in the browser (window.ENG) and in Node (for audio cue timing).
 *
 *  Story format (see story.js):
 *    { width, height, fps, transition, caption:{...},
 *      scenes:[{ id, dur, text, draw(ctx, lt, p, sc) }], sfx:[...] }
 * ========================================================================= */
(function (root) {
  'use strict';

  // ---------- math helpers -------------------------------------------------
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  /** remap t from [a,b] to [0,1] (clamped) */
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const ease = {
    linear: (x) => x,
    inQuad: (x) => x * x,
    outQuad: (x) => 1 - (1 - x) * (1 - x),
    inOut: (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2),
    inCubic: (x) => x * x * x,
    outCubic: (x) => 1 - Math.pow(1 - x, 3),
    inOutCubic: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    outBack: (x) => {
      const c1 = 1.70158, c3 = c1 + 1;
      return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    },
    outElastic: (x) =>
      x === 0 ? 0 : x === 1 ? 1 : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
    outBounce: (x) => {
      const n1 = 7.5625, d1 = 2.75;
      if (x < 1 / d1) return n1 * x * x;
      if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75;
      if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375;
      return n1 * (x -= 2.625 / d1) * x + 0.984375;
    },
  };
  /** deterministic pseudo-random in [0,1) */
  const rnd = (i) => {
    const x = Math.sin(i * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  };
  /** smooth 1D value noise in [-1,1] */
  const noise1 = (t) => {
    const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f);
    return lerp(rnd(i), rnd(i + 1), u) * 2 - 1;
  };
  /** keyframe tween: kf = [[t0,v0],[t1,v1],...]; easing per segment optional */
  const keys = (t, kf, e = ease.inOut) => {
    if (t <= kf[0][0]) return kf[0][1];
    for (let i = 1; i < kf.length; i++) {
      if (t <= kf[i][0]) {
        const [t0, v0] = kf[i - 1], [t1, v1, ei] = kf[i];
        const k = (ei || e)((t - t0) / (t1 - t0));
        return typeof v0 === 'number' ? lerp(v0, v1, k) : v0.map((v, j) => lerp(v, v1[j], k));
      }
    }
    return kf[kf.length - 1][1];
  };

  // ---------- timeline -----------------------------------------------------
  function tokenize(text) {
    return text.split(/\s+/).filter(Boolean).map((raw) => {
      const emph = /\*/.test(raw);
      return { text: raw.replace(/\*/g, ''), emph };
    });
  }

  // Indonesian number → words, so "132" weighs like "seratus tiga puluh dua"
  const ID_DIG = ['nol', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
  function idNumber(n) {
    if (n < 10) return ID_DIG[n];
    if (n === 10) return 'sepuluh';
    if (n === 11) return 'sebelas';
    if (n < 20) return `${ID_DIG[n - 10]} belas`;
    if (n < 100) return `${ID_DIG[Math.floor(n / 10)]} puluh${n % 10 ? ' ' + ID_DIG[n % 10] : ''}`;
    if (n < 1000) return `${n < 200 ? 'seratus' : ID_DIG[Math.floor(n / 100)] + ' ratus'}${n % 100 ? ' ' + idNumber(n % 100) : ''}`;
    if (n < 1e6) return `${n < 2000 ? 'seribu' : idNumber(Math.floor(n / 1000)) + ' ribu'}${n % 1000 ? ' ' + idNumber(n % 1000) : ''}`;
    return String(n);
  }

  /**
   * Relative spoken length of a caption token, split into speech + trailing pause.
   *  - 'id': syllable count (Indonesian is syllable-timed; vowel groups ≈ syllables)
   *  - otherwise: the original letter-count heuristic (keeps the English cut identical)
   */
  function wordWeight(text, lang) {
    const end = /[.!?…]["”']?$|\.\.\.["”']?$/.test(text), mid = !end && /[,;:]["”']?$/.test(text);
    if (lang === 'id') {
      const spoken = text.toLowerCase().replace(/\d+/g, (d) => ' ' + idNumber(parseInt(d, 10)) + ' ');
      const syl = Math.max(1, (spoken.match(/[aiueo]+/g) || []).length);
      return { speech: syl, pause: end ? 1.6 : mid ? 0.8 : 0 };
    }
    return { speech: 0.55 + Math.min(text.length, 12) * 0.06, pause: end ? 0.55 : mid ? 0.28 : 0 };
  }
  /** does this token end a spoken phrase (punctuation pause)? */
  const endsPhrase = (text) => wordWeight(text, 'id').pause > 0;

  /**
   * Lay scenes end-to-end and time each scene's caption words.
   *  - With a voice-over (story.vo, written by tools/vo.mjs): scene length =
   *    lead + VO length + tail, and words use the VO's measured timings.
   *  - Without: words are spread by wordWeight() across the designed `dur`.
   */
  function buildTimeline(story) {
    let t = 0;
    story.words = [];
    const pace = story.pacing || {};
    if (story.vo && story.vo.mode === 'continuous') return finishTimeline(story, buildContinuous(story, pace));
    const voScenes = (story.vo && story.vo.scenes) || {};
    for (const sc of story.scenes) {
      const toks = tokenize(sc.text || '');
      const vo = voScenes[sc.id];
      if (!sc.dur) { // no designed length (v2 stories size scenes from the VO) → estimate from speech
        const wsum = toks.reduce((a, k) => { const x = wordWeight(k.text, story.lang); return a + x.speech + x.pause * 0.5; }, 0);
        sc.dur = Math.max(0.8, wsum / (story.lang === 'id' ? 6.2 : 2.6) + 0.15);
      }
      let lead, tail;
      if (vo) {
        lead = sc.lead ?? pace.voLead ?? 0.15;
        tail = sc.tail ?? pace.voTail ?? 0.3;
        sc.dur = Math.max(sc.minDur || 0, lead + vo.duration + tail);
        sc.voAt = lead; // VO clip starts this many seconds into the scene
      } else {
        lead = sc.lead ?? 0.25;
        tail = sc.tail ?? 0.35;
        sc.voAt = null;
      }
      sc.start = t;
      sc.end = t + sc.dur;
      t += sc.dur;
      if (vo && vo.words && vo.words.length === toks.length) {
        sc.words = toks.map((k, i) => ({ ...k, start: sc.start + lead + vo.words[i][0], end: sc.start + lead + vo.words[i][1], scene: sc.id }));
      } else {
        if (vo) console.warn(`[timeline] ${sc.id}: VO word count mismatch (${vo.words && vo.words.length} vs ${toks.length}), estimating`);
        const w = toks.map((k) => { const x = wordWeight(k.text, story.lang); return x.speech + x.pause; });
        const sum = w.reduce((a, b) => a + b, 0) || 1;
        const span = vo ? vo.duration : sc.dur - lead - tail;
        let acc = sc.start + lead;
        sc.words = toks.map((k, i) => {
          const wd = { ...k, start: acc, end: acc + (w[i] / sum) * span, scene: sc.id };
          acc = wd.end;
          return wd;
        });
      }
      story.words.push(...sc.words);
      attachWt(sc);
    }
    story.duration = t;
    return finishTimeline(story);
  }

  /** sc.wt(q, n): local start time of the n-th word in this scene starting with `q` */
  function attachWt(sc) {
    sc.wt = (q, n = 0) => {
      const re = q.toLowerCase();
      const hits = sc.words.filter((x) => x.text.toLowerCase().replace(/[^a-z0-9']/g, '').startsWith(re));
      const hit = hits[n] || hits[0];
      if (!hit) throw new Error(`word "${q}" not found in scene ${sc.id}`);
      return hit.start - sc.start;
    };
  }

  /**
   * One continuous VO take for the whole story (tools/vo.mjs, mode 'continuous').
   * Scene i starts just before its first word (cutLead) and ends where scene i+1
   * starts, so narration runs non-stop across scenes; the last scene ends
   * `endTail` after the last word (the punchline lands, then the video ends).
   */
  /** hype tempo: a time-compressed copy of a continuous VO (audio.mjs applies the same atempo) */
  function tempoVO(V, f) {
    if (!f || f === 1 || V._tempo === f) return V;
    const sc = {};
    for (const [id, v] of Object.entries(V.scenes)) sc[id] = { ...v, words: v.words.map(([a, b, ...r]) => [a / f, b / f, ...r]) };
    return { ...V, scenes: sc, duration: V.duration / f, _tempo: f };
  }

  function buildContinuous(story, pace) {
    if (story.hype && story.hype.tempo) story.vo = tempoVO(story.vo, story.hype.tempo);
    const V = story.vo, off = pace.voOffset ?? 0.12, lead = pace.cutLead ?? 0.08, n = story.scenes.length;
    story.voOffset = off;
    const starts = story.scenes.map((sc, i) => (i === 0 ? 0 : V.scenes[sc.id].words[0][0] + off - lead));
    for (let i = 1; i < n; i++) starts[i] = Math.max(starts[i], starts[i - 1] + 0.3);
    story.scenes.forEach((sc, i) => {
      const v = V.scenes[sc.id], toks = tokenize(sc.text || '');
      if (v.words.length !== toks.length) throw new Error(`VO word count mismatch in ${sc.id} (${v.words.length} vs ${toks.length}) — re-run tools/vo.mjs`);
      sc.start = starts[i];
      sc.end = i < n - 1 ? starts[i + 1] : V.duration + off + (sc.tail ?? pace.endTail ?? 0.35);
      sc.dur = sc.end - sc.start;
      sc.voAt = null;
      sc.words = toks.map((k, j) => ({ ...k, start: v.words[j][0] + off, end: v.words[j][1] + off, scene: sc.id }));
      story.words.push(...sc.words);
      attachWt(sc);
    });
    story.duration = story.scenes[n - 1].end;
  }

  /** post-pass shared by both timeline modes: caption chunks + camera shot keys */
  function finishTimeline(story) {
    const cfg = story.caption || {};
    story.chunks = [];
    if (cfg.mode === 'swap' || cfg.mode === 'phrase') {
      const maxWords = cfg.chunk || 2, maxChars = cfg.chunkChars || 14, lead = cfg.lead ?? 0.13;
      for (const sc of story.scenes) {
        let cur = null;
        sc.words.forEach((w, i) => {
          const brk = !cur || cur.words.length >= maxWords || endsPhrase(cur.words[cur.words.length - 1].text) || (cur.text + ' ' + w.text).length > maxChars;
          if (brk) { cur = { words: [w], text: w.text, scene: sc.id, start: Math.max(sc.start, w.start - lead) }; story.chunks.push(cur); }
          else { cur.words.push(w); cur.text += ' ' + w.text; }
        });
      }
      story.chunks.forEach((c, i) => { c.emph = c.words.some((w) => w.emph); c.lastEnd = c.words[c.words.length - 1].end; c.idx = i; });
    }
    // declarative camera: sc.shots(sc) → keys evaluated once the timeline exists
    const H = story.hype;
    for (const sc of story.scenes) if (typeof sc.shots === 'function') {
      sc._keys = sc.shots(sc).map((k) => ({ ...k })).sort((a, b) => a.t - b.t);
      if (H) sc._keys.forEach((k, i) => { if (i > 0 && k.hop === undefined) k.hop = H.hop ?? 0.3; }); // snappier hops
      if (!sc.camera) sc.camera = (lt) => shotCam(lt, sc._keys, sc.shotOpts || story.shotOpts);
    }
    if (H) {
      for (const sc of story.scenes) {
        if (sc.trans && typeof sc.trans === 'object' && sc.trans.dur) sc.trans = { ...sc.trans, dur: sc.trans.dur * (H.transScale ?? 0.65) };
        sc._cuts = story.chunks.filter((c) => c.scene === sc.id).map((c) => c.start - sc.start); // jump-cut points
        sc._beats = (sc.words || []).map((w, i) => ({ t: w.start - sc.start, emph: !!w.emph || i === sc.words.length - 1 && sc === story.scenes[story.scenes.length - 1], i }));
        if (sc.camera) { sc.blurCam = sc.camera; const base = sc.camera; sc.camera = (lt, s2) => hypeCam(base(lt, s2), sc, lt, H); }
      }
      if (story.transition && typeof story.transition === 'object' && story.transition.dur) story.transition = { ...story.transition, dur: story.transition.dur * (H.transScale ?? 0.65) };
    }
    return story;
  }

  /**
   * Camera from shot keys [{t, x, y, zoom, rot?, hop?}]: between keys the camera
   * creeps (slow constant push, house v2 style); at each key it "hops" to the new
   * framing in `hop` seconds with an ease-in-out. Zoom interpolates in log space.
   */
  /**
   * HYPE mode (story.hype = { tempo, punch, emph, kick, wobble, chars, flash }):
   * every spoken word is a beat. beatAt() → { p: 0..1 pulse (snap in 40 ms, decay ~130 ms),
   * side: ±1 alternating, emph, i }. The camera punches in and kicks sideways on each beat,
   * characters bounce (see D.char / pack co-stars), emphasised words flash.
   */
  function beatAt(sc, lt) {
    const B = sc._beats; if (!B || !B.length) return { p: 0, g: 0, side: 1, emph: false, i: -1, since: 9 };
    let b = null; for (const x of B) { if (x.t <= lt + 0.02) b = x; else break; }
    if (!b) return { p: 0, g: 0, side: 1, emph: false, i: -1, since: 9 };
    const x = lt + 0.02 - b.t, p = x < 0.04 ? x / 0.04 : Math.exp(-(x - 0.04) / 0.13);
    const g = x < 0.07 ? x / 0.07 : Math.exp(-(x - 0.07) / 0.34); // gesture envelope (arms, look)
    let e = null; for (const y of B) { if (y.t > lt + 0.02) break; if (y.emph) e = y; }   // last *emphasised* word (per-character takes)
    return { p, g, side: b.i % 2 ? 1 : -1, emph: b.emph, i: b.i, since: x, ei: e ? e.i : -1, esince: e ? lt + 0.02 - e.t : 9 };
  }
  // jump-cut framings, cycled on every caption chunk: [zoom multiplier, x offset px]
  const CUTS = [[1, 0], [1.16, -34], [1.06, 30], [1.24, 18], [1.1, -22]];
  function hypeCam(c, sc, lt, H) {
    const b = beatAt(sc, lt), amp = b.emph ? (H.emph ?? 0.11) : (H.punch ?? 0.045), kick = (H.kick ?? 26) * (b.emph ? 1.6 : 1);
    const wob = H.wobble ?? 1;
    let ci = 0; if (H.cuts !== false && sc._cuts) for (const ct of sc._cuts) if (ct <= lt) ci++;
    const [cz, cx] = H.cuts === false ? [1, 0] : CUTS[Math.max(0, ci - 1) % CUTS.length];
    return {
      ...c,
      zoom: c.zoom * cz * (1 + amp * b.p),
      x: c.x + (cx + b.side * kick * b.p + noise1(lt * 1.7 + 3) * 7 * wob) / Math.max(0.5, c.zoom),
      y: c.y + (noise1(lt * 1.3 + 11) * 6 * wob - (b.emph ? 14 : 6) * b.p) / Math.max(0.5, c.zoom),
      rot: (c.rot || 0) + (b.side * (b.emph ? 0.03 : 0.014) * b.p) * (H.rot ?? 1) + noise1(lt * 0.9 + 7) * 0.006 * wob,
      shake: (c.shake || 0) + (b.emph ? 9 * b.p * (H.shake ?? 1) : 0),
    };
  }

  function shotCam(lt, keys, o = {}) {
    const creep = o.creep ?? 0.035, hopDef = o.hop ?? 0.6;
    const at = (k, tt) => ({ x: k.x, y: k.y, rot: k.rot || 0, zoom: (k.zoom || 1) * (1 + (k.creep ?? creep) * Math.max(0, tt - k.t)), shake: k.shake || 0 });
    let i = 0;
    for (let j = 0; j < keys.length; j++) if (keys[j].t <= lt) i = j;
    const cur = keys[i], h = cur.hop ?? hopDef;
    if (i > 0 && h > 0 && lt < cur.t + h) {
      const a = at(keys[i - 1], cur.t), b = at(cur, lt), k = (cur.ease || ease.inOutCubic)(clamp((lt - cur.t) / h));
      return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), rot: lerp(a.rot, b.rot, k), zoom: Math.exp(lerp(Math.log(a.zoom), Math.log(b.zoom), k)), shake: lerp(a.shake, b.shake, k) };
    }
    return at(cur, lt);
  }

  /** resolve sfx cues ({t} absolute, or {scene, word, offset}) to absolute seconds */
  function resolveCues(story) {
    const auto = [];
    if (story.autoWhoosh) {
      for (const sc of story.scenes) {
        const wg = (story.mix && story.mix.whoosh) ?? 0.55;
        (sc._keys || []).forEach((k, i) => { if (i > 0 && (k.hop ?? 0.6) >= 0.25 && k.sfx !== false) auto.push({ t: sc.start + k.t, type: k.sfx || 'whoosh', gain: wg }); });
        if (sc.trans && typeof sc.trans === 'object' && sc.trans.type !== 'cut' && sc.trans.type !== 'fade' && sc.trans.sfx !== false) auto.push({ t: sc.start - 0.05, type: sc.trans.sfx || 'whoosh', gain: wg * 1.25 });
      }
    }
    return auto.concat((story.sfx || []).map((c) => {
      let t = c.t ?? 0;
      if (c.scene) {
        const sc = story.scenes.find((s) => s.id === c.scene);
        t = sc.start + (c.word ? sc.wt(c.word, c.n || 0) : c.at || 0);
      }
      // sceneDur: the cue lasts until the end of its scene (scene length follows the VO)
      const dur = c.sceneDur && c.scene ? story.scenes.find((s) => s.id === c.scene).end - (t + (c.offset || 0)) : c.dur;
      return { ...c, t: t + (c.offset || 0), dur };
    }));
  }

  // ---------- rendering ----------------------------------------------------
  /** apply a camera: look at (x,y) in world space with zoom/rotation/shake */
  function camera(ctx, story, { x, y, zoom = 1, rot = 0, shake = 0 } = {}, t = 0) {
    const W = story.width, H = story.height;
    ctx.translate(W / 2, H / 2);
    if (shake) ctx.translate(noise1(t * 23) * shake, noise1(t * 23 + 91) * shake);
    ctx.rotate(rot);
    ctx.scale(zoom, zoom);
    ctx.translate(-(x ?? W / 2), -(y ?? H / 2));
  }

  let off = null; // offscreen canvas for transitions
  function offscreen(w, h) {
    if (!off || off.width !== w || off.height !== h) {
      off = typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h });
    }
    return off;
  }

  function sceneAt(story, t) {
    const sc = story.scenes;
    for (let i = 0; i < sc.length; i++) if (t < sc[i].end) return i;
    return sc.length - 1;
  }

  /**
   * Scene-local time. Scenes with `fps` (e.g. 12) are animated "on twos":
   * time is quantised on the ABSOLUTE clock so holds line up exactly with the
   * output frame grid (24 fps output → every drawing held exactly 2 frames).
   */
  function sceneTime(story, sc, t) {
    const q = sc.fps ? Math.floor(t * sc.fps + 1e-6) / sc.fps : t;
    return clamp(q - sc.start, 0, sc.dur + 1);
  }

  function drawSceneOnce(ctx, story, sc, lt, scale, cam, camT) {
    if (root.D) root.D.light = sc.light === undefined ? story.light || null : sc.light; // per-scene key light for characters
    if (root.D) { root.D.beat = story.hype && story.hype.chars !== false ? { ...beatAt(sc, lt), amt: story.hype.chars ?? 1, lt, takes: story.hype.takes } : null; if (story.hype) hypeWrapPacks(root.D); }
    ctx.save();
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    if (cam) { ctx.save(); camera(ctx, story, cam, camT); sc.draw(ctx, lt, clamp(lt / sc.dur), sc, cam); ctx.restore(); }
    else sc.draw(ctx, lt, clamp(lt / sc.dur), sc);
    if (sc.overlay) sc.overlay(ctx, lt, clamp(lt / sc.dur), sc); // screen-space layer (UI, graphics)
    if (story.hype && story.hype.flash !== false) { // impact flash on emphasised words
      const b = beatAt(sc, lt);
      if (b.emph && b.since < 0.14) { ctx.fillStyle = `rgba(255,255,255,${(story.hype.flash ?? 0.28) * (1 - b.since / 0.14)})`; ctx.fillRect(0, 0, story.width, story.height); }
    }
    ctx.restore();
  }

  /**
   * Hype bounce for pack co-stars: wrap every D.<pack>.<fn>(ctx, o) whose o has x, y and t
   * so they get the same beat squash/jump as D.char. Idempotent; o.hype === false opts out.
   */
  function hypeWrapPacks(D) {
    for (const [name, P] of Object.entries(D)) {
      if (!P || typeof P !== 'object' || P._hyped || name === 'lit' || name === 'toon' || name === 'beat' || name === 'light') continue;
      for (const [k, f] of Object.entries(P)) {
        if (typeof f !== 'function' || f.length !== 2 || f._hyped) continue;
        const w = function (ctx, o) { return f.call(this, ctx, hypePose(o, D.beat, false)); };
        w._hyped = true; P[k] = w;
      }
      P._hyped = true;
    }
  }
  /** add the current beat to a pose: jump + squash + tilt, phase-offset per seed */
  function hypePose(o, B, isChar) {
    if (!B || !o || typeof o !== 'object' || o.hype === false || typeof o.x !== 'number' || typeof o.y !== 'number' || o.t === undefined) return o;
    const sd = (o.seed || 0) * 0.37, k = B.amt * (0.7 + 0.6 * rnd(sd + 1)) * (B.emph ? 1.7 : 1), s = o.s || 1;
    const p = B.p, g = B.g || 0, idle = Math.sin((B.lt + sd) * 9) * 0.5 + 0.5; // never fully still between beats
    const k1 = B.amt * (0.7 + 0.6 * rnd(sd + 1));
    // talking gestures: one arm lifts per beat, alternating sides, plus a slow sway
    const sway = Math.sin((B.lt + sd) * 3.1);
    const gest = (side, base) => Math.min(3.0, Math.max(-0.8, base + ((B.side === side ? g * 0.85 : g * 0.18) + sway * 0.12 * (side < 0 ? 1 : -1)) * k1 * (B.emph ? 1.4 : 1)));
    const extra = {};
    // no talking gestures (user, 19 Nov): arms / wings keep the scene's own pose
    void gest;
    // "take" only on *emphasised* words, eased in/out (user, 19 Nov: per-word pops read as twitching)
    // Per character (user, 3 Dec: "popping head jangan dibarengin semua karakter"): each character reacts to an emphasised
    // word on its own — about half of them skip a given word, the rest start 0–0.4 s late with their own strength.
    // Deterministic from o.seed + the word index. S.hype.takes === false turns the take off entirely.
    if (B.ei >= 0 && B.takes !== false) {
      let id = o.seed; if (id == null) { id = 7; for (const ch of String(o.robe) + o.hair + o.outfit + o.hat + o.hatColor + o.skin + o.bottom) id = (id * 31 + ch.charCodeAt(0)) % 9973; } // no seed → identity from the look
      const sd = id * 0.37, wi = B.ei, react = o.take === true || (o.take !== false && rnd(sd * 13.1 + wi * 7.7 + 3) < 0.5);
      const x = B.esince - rnd(sd * 5.3 + wi * 3.1 + 1) * 0.4, kk = k1 * (0.6 + 0.7 * rnd(sd * 2.9 + wi * 1.9 + 5));
      if (react && x > 0 && x < 2.5) {
        const e = x < 0.16 ? ease.inOut(x / 0.16) : Math.exp(-(x - 0.16) / 0.45);
        extra.eyeScale = (o.eyeScale || 1) * (1 + 0.38 * e * kk);
        extra.headScale = (o.headScale || 1) * (1 + 0.1 * e * kk);
        extra.jaw = (o.jaw || 1) * (1 + 0.45 * e * kk);
      }
    }
    // no body bounce / squash / sway (user, 19 Nov: "yang pantulan" off) — pose stays where the scene puts it
    return { ...o, ...extra };
  }

  const camDelta = (story, a, b) => {
    const W = story.width, H = story.height;
    const z = Math.max(Math.abs(Math.log(b.zoom / a.zoom)) * Math.hypot(W, H) * 0.5, 0);
    return Math.hypot((b.x - a.x) * b.zoom, (b.y - a.y) * b.zoom) + z + Math.abs(b.rot - a.rot) * H * 0.5;
  };
  let blurBuf = null;
  /**
   * Draw a scene. With a declarative camera (sc.camera), fast camera moves get
   * real motion blur: the world is rendered at several sub-frame camera
   * positions (shutter = half a frame) and averaged. Static/slow frames: 1 pass.
   */
  function drawScene(ctx, story, i, t, scale) {
    const sc = story.scenes[i];
    const lt = sceneTime(story, sc, t);
    if (!sc.camera) return drawSceneOnce(ctx, story, sc, lt, scale, null);
    const cam = sc.camera(lt, sc);
    const sh = (story.shutter ?? 0.4) / story.fps;
    const bc = sc.blurCam || sc.camera;
    const motion = camDelta(story, bc(lt - sh / 2, sc), bc(lt + sh / 2, sc)); // px moved during the shutter (hype pulses excluded)
    const K = story.motionBlur === false ? 1 : Math.min(story.maxBlurSamples || 8, Math.ceil(motion / 8));
    if (K <= 1) return drawSceneOnce(ctx, story, sc, lt, scale, cam, lt);
    const w = ctx.canvas.width, h = ctx.canvas.height;
    if (!blurBuf || blurBuf.width !== w || blurBuf.height !== h) blurBuf = mkCanvas(w, h);
    const b = blurBuf.getContext('2d');
    for (let k = 0; k < K; k++) {
      const ct = lt - sh / 2 + (sh * (k + 0.5)) / K;
      b.setTransform(1, 0, 0, 1, 0, 0); b.globalAlpha = 1; b.clearRect(0, 0, w, h);
      drawSceneOnce(b, story, sc, lt, scale, sc.camera(ct, sc), ct);
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1 / (k + 1); ctx.drawImage(blurBuf, 0, 0); ctx.restore();
    }
  }

  const mkCanvas = (w, h) =>
    typeof OffscreenCanvas !== 'undefined' ? new OffscreenCanvas(w, h) : Object.assign(document.createElement('canvas'), { width: w, height: h });

  // Held-frame cache: a stepped (12 fps) scene is drawn once per drawing and
  // re-blitted for the repeated output frame instead of being redrawn.
  const layer = { canvas: null, key: '' };
  function drawSceneCached(ctx, story, i, t, scale) {
    const sc = story.scenes[i];
    if (!sc.fps) return drawScene(ctx, story, i, t, scale);
    const w = ctx.canvas.width, h = ctx.canvas.height;
    if (!layer.canvas || layer.canvas.width !== w || layer.canvas.height !== h) { layer.canvas = mkCanvas(w, h); layer.key = ''; }
    const key = `${i}|${sceneTime(story, sc, t)}|${scale}`;
    if (key !== layer.key) {
      const lctx = layer.canvas.getContext('2d');
      lctx.setTransform(1, 0, 0, 1, 0, 0);
      lctx.fillStyle = '#000';
      lctx.fillRect(0, 0, w, h);
      drawScene(lctx, story, i, t, scale);
      layer.key = key;
    }
    ctx.drawImage(layer.canvas, 0, 0);
  }

  // ---------- film grain ----------------------------------------------------
  // 4 deterministic noise tiles generated once; each frame tiles one of them at
  // a random offset with an 'overlay' blend (mid-grey = no change). Cheap: no
  // per-pixel work per frame. Grain changes every output frame (even on held
  // 12 fps drawings), like real film.
  const GRAIN_TILE = 256;
  let grainTiles = null;
  const grainPatterns = new WeakMap();
  function getGrainPatterns(ctx) {
    if (!grainTiles) {
      let s = 0x9e3779b9;
      const r = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296);
      grainTiles = [0, 1, 2, 3].map(() => {
        const c = mkCanvas(GRAIN_TILE, GRAIN_TILE), g = c.getContext('2d');
        const img = g.createImageData(GRAIN_TILE, GRAIN_TILE), d = img.data;
        for (let p = 0; p < d.length; p += 4) {
          const v = (r() + r() + r()) / 3; // ~gaussian, centred on 0.5
          const val = Math.max(0, Math.min(255, Math.round(128 + (v - 0.5) * 2 * 170)));
          d[p] = d[p + 1] = d[p + 2] = val;
          d[p + 3] = 255;
        }
        g.putImageData(img, 0, 0);
        return c;
      });
    }
    let pats = grainPatterns.get(ctx);
    if (!pats) { pats = grainTiles.map((c) => ctx.createPattern(c, 'repeat')); grainPatterns.set(ctx, pats); }
    return pats;
  }
  /** amt 0..1; drawn in story units so grain size is resolution-independent */
  function drawGrain(ctx, story, f, amt) {
    if (amt <= 0.001) return;
    const W = story.width, H = story.height, gs = story.grainSize || 2;
    const pats = getGrainPatterns(ctx);
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = clamp(amt);
    ctx.translate(-rnd(f * 1.7 + 3) * GRAIN_TILE * gs, -rnd(f * 2.3 + 11) * GRAIN_TILE * gs);
    ctx.scale(gs, gs);
    ctx.fillStyle = pats[f % pats.length];
    ctx.fillRect(0, 0, W / gs + GRAIN_TILE, H / gs + GRAIN_TILE);
    ctx.restore();
    // subtle exposure flicker
    const fl = noise1(f * 0.9) * 0.035 * amt;
    ctx.fillStyle = fl > 0 ? `rgba(255,244,225,${fl})` : `rgba(0,0,0,${-fl})`;
    ctx.fillRect(0, 0, W, H);
  }

  /** which caption word/chunk is visible at t, and its pop scale (null = none) */
  function captionState(story, t) {
    if (story.chunks && story.chunks.length) {
      let c = null;
      for (const ch of story.chunks) if (ch.start <= t) c = ch;
      if (!c) return null;
      const next = story.chunks[c.idx + 1];
      if (!next && t > c.lastEnd + 0.6) return null; // after the punchline
      if (next && t > c.lastEnd + 1.2) return null; // long silence
      const sc = story.scenes.find((s) => s.id === c.scene);
      let hi = 0; if ((story.caption || {}).karaoke || (story.caption || {}).mode === 'phrase') c.words.forEach((w, j) => { if (w.start <= t + 0.03) hi = j; });
      return { idx: c.idx, w: c, sc, pop: 1, hi };
    }
    const words = story.words;
    let idx = -1;
    for (let i = 0; i < words.length; i++) if (words[i].start <= t) idx = i;
    if (idx < 0) return null;
    const w = words[idx];
    const sc = story.scenes.find((s) => s.id === w.scene);
    if (t > sc.end - 0.05) return null; // don't carry captions across cuts
    const pop = 1 + 0.28 * (1 - ease.outBack(clamp((t - w.start) / 0.16)));
    return { idx, w, sc, pop };
  }

  function drawCaption(ctx, story, cap) {
    if (!cap) return;
    const { w, sc, pop } = cap;
    const cfg = story.caption || {};
    if (cfg.mode === 'swap' && cfg.karaoke) return drawCaptionKaraoke(ctx, story, w, sc, cfg, cap.hi || 0);
    if (cfg.mode === 'phrase') return drawCaptionPhrase(ctx, story, w, sc, cfg, cap.hi || 0);
    if (cfg.mode === 'swap') return drawCaptionSwap(ctx, story, w, sc, cfg);
    const size = cfg.size || 84;
    const y = story.height * (sc.captionY ?? cfg.y ?? 0.7);
    ctx.save();
    ctx.translate(story.width / 2, y);
    ctx.font = `900 ${size}px ${cfg.font || 'Inter, "Arial Black", Impact, sans-serif'}`;
    // shrink words that would overflow the safe width (outline included)
    const maxW = story.width * (cfg.maxWidth || 0.86);
    const fullW = ctx.measureText(w.text).width + size * 0.24;
    const fit = fullW > maxW ? maxW / fullW : 1;
    ctx.scale(pop * fit, pop * fit);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.miterLimit = 2;
    // soft drop shadow, thick ink outline, fill
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillText(w.text, 0, size * 0.09);
    ctx.lineWidth = size * 0.24;
    ctx.strokeStyle = '#111';
    ctx.strokeText(w.text, 0, 0);
    ctx.fillStyle = w.emph ? cfg.emphColor || '#ffd23f' : '#ffffff';
    ctx.fillText(w.text, 0, 0);
    ctx.restore();
  }

  /** karaoke caption: the whole chunk in white, the spoken word on a rounded yellow box (dark text) */
  function drawCaptionKaraoke(ctx, story, c, sc, cfg, hi) {
    const size = cfg.size || 64, y = story.height * (sc.captionY ?? cfg.y ?? 0.7), gap = size * 0.32, padX = size * 0.2, padY = size * 0.14;
    ctx.save();
    ctx.translate(story.width / 2, y);
    ctx.font = `${cfg.weight || 800} ${size}px ${cfg.font || 'Montserrat, Inter, "Arial Black", sans-serif'}`;
    const ws = c.words.map((w) => w.text), wid = ws.map((t) => ctx.measureText(t).width), tot = wid.reduce((a, b) => a + b, 0) + gap * (ws.length - 1) + padX * 2;
    const maxW = story.width * (cfg.maxWidth || 0.88); if (tot > maxW) ctx.scale(maxW / tot, maxW / tot);
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    let x = -tot / 2 + padX;
    ws.forEach((t, j) => {
      if (j === hi) { ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = size * 0.2; ctx.fillStyle = cfg.boxColor || '#ffd23f'; ctx.beginPath(); ctx.roundRect(x - padX, -size * 0.5 - padY, wid[j] + padX * 2, size + padY * 2, size * 0.22); ctx.fill(); ctx.restore();
        ctx.lineWidth = size * 0.06; ctx.strokeStyle = '#0d0d12'; ctx.stroke(); ctx.fillStyle = '#16161c'; ctx.fillText(t, x, size * 0.04); }
      else { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = size * 0.25; ctx.lineWidth = size * (cfg.stroke ?? 0.14); ctx.strokeStyle = '#0d0d12'; ctx.strokeText(t, x, size * 0.04); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#ffffff'; ctx.fillText(t, x, size * 0.04); }
      x += wid[j] + gap;
    });
    ctx.restore();
  }

  /** v4 caption: a whole readable phrase on one or two balanced lines, the spoken word in gold */
  function drawCaptionPhrase(ctx, story, c, sc, cfg, hi) {
    const size = cfg.size || 66, y = story.height * (sc.captionY ?? cfg.y ?? 0.745), maxW = story.width * (cfg.maxWidth || 0.82), gap = size * 0.27;
    ctx.save(); ctx.translate(story.width / 2, y);
    ctx.font = `${cfg.weight || 800} ${size}px ${cfg.font || 'Inter, "Arial Black", sans-serif'}`;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    const wid = c.words.map((w) => ctx.measureText(w.text).width), sum = (a, b) => wid.slice(a, b).reduce((p, q) => p + q, 0) + gap * Math.max(0, b - a - 1), n = wid.length;
    let cut = n; if (sum(0, n) > maxW * 0.8 && n > 1) { let best = 1e9; for (let k = 1; k < n; k++) { const d = Math.abs(sum(0, k) - sum(k, n)); if (d < best) { best = d; cut = k; } } }
    const rows = cut < n ? [[0, cut], [cut, n]] : [[0, n]];
    rows.forEach(([a, b], r) => {
      const w = sum(a, b), f = Math.min(1, maxW / w); ctx.save(); ctx.translate(0, r * size * 1.2); ctx.scale(f, f); let x = -w / 2;
      for (let j = a; j < b; j++) { const t = c.words[j].text; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = size * 0.22; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#140f12'; ctx.strokeText(t, x, 0); ctx.shadowColor = 'transparent'; x += wid[j] + gap; }
      x = -w / 2; for (let j = a; j < b; j++) { ctx.fillStyle = j === hi ? '#ffcf3f' : '#ffffff'; ctx.fillText(c.words[j].text, x, 0); x += wid[j] + gap; }
      ctx.restore();
    });
    ctx.restore();
  }

  /** v2 caption: instant swap, heavy sans, thin outline + soft shadow (no pop) */
  function drawCaptionSwap(ctx, story, c, sc, cfg) {
    const size = cfg.size || 78, y = story.height * (sc.captionY ?? cfg.y ?? 0.7);
    ctx.save();
    ctx.translate(story.width / 2, y);
    ctx.font = `${cfg.weight || 800} ${size}px ${cfg.font || 'Montserrat, Inter, "Arial Black", sans-serif'}`;
    const maxW = story.width * (cfg.maxWidth || 0.88), wd = ctx.measureText(c.text).width + size * 0.2;
    if (wd > maxW) ctx.scale(maxW / wd, maxW / wd);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
    ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = size * 0.28; ctx.shadowOffsetY = size * 0.05;
    ctx.lineWidth = size * (cfg.stroke ?? 0.11); ctx.strokeStyle = '#0d0d12';
    ctx.strokeText(c.text, 0, 0);
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = c.emph && cfg.emphColor ? cfg.emphColor : '#ffffff';
    ctx.fillText(c.text, 0, 0);
    ctx.restore();
  }

  /**
   * Every time-dependent input of a frame, computed in ONE place. render()
   * draws from it and frameKey() hashes it, so they can never disagree.
   */
  function frameState(story, t, scale) {
    t = clamp(t, 0, story.duration - 1e-4);
    const i = sceneAt(story, t), sc = story.scenes[i];
    const tr = sc.trans ?? story.transition ?? 0.3;
    const trObj = typeof tr === 'object' ? tr : { type: 'fade', dur: tr };
    const trans = trObj.type === 'cut' ? 0 : Math.min(trObj.dur ?? 0.35, sc.dur * 0.6);
    const lt = t - sc.start;
    const inTrans = i > 0 && lt < trans && trans > 0;
    const k = inTrans ? ease.inOut(lt / trans) : 1;
    // grain cross-fades with the transition. Refresh rate: stepped scenes refresh
    // grain with their drawings (held frames stay identical → nearly free to
    // encode); smooth scenes use story.grainFps.
    const g1 = sc.grain || 0, g0 = i > 0 ? story.scenes[i - 1].grain || 0 : g1;
    const grainAmt = inTrans ? lerp(g0, g1, k) : g1;
    const gfps = sc.grainFps ?? sc.fps ?? story.grainFps ?? story.fps;
    const grainF = Math.floor(t * gfps + 1e-6);
    // format v3: no fade from/to black by default (frame 0 must already sell the video; the end loops into the hook)
    const fi = story.fadeIn ?? 0, fo = story.fadeOut ?? 0;
    const fade = Math.max(fi > 0 ? 1 - t / fi : 0, fo > 0 ? 1 - (story.duration - t) / fo : 0, 0);
    return { t, i, sc, inTrans, k, lin: inTrans ? lt / trans : 1, tr: trObj, grainAmt, grainF, fade, hook: hookState(story, t), cap: captionState(story, t), scale };
  }

  /**
   * Hook card (format v3): the cover title burnt into the first seconds, so a viewer
   * scrolling with sound off reads the promise on frame 0. story.hookCard =
   * { text: 'LINE\nWITH *HIGHLIGHT*', tag?: 'FAKTA', until?: seconds | 'word', out?: 0.25 }.
   * Fully visible from t = 0 (no build-in), then lifts away over `out` seconds.
   * Returns 0 (hidden) … 1 (full), quantised so frameKey stays stable.
   */
  function hookState(story, t) {
    const hc = story.hookCard; if (!hc || !hc.text) return 0;
    let until = hc.until;
    if (typeof until === 'string') { const s0 = story.scenes[0]; until = s0 && s0.wt ? s0.start + s0.wt(until) : 2.8; }
    if (!(until > 0)) until = Math.min(story.scenes[0] ? story.scenes[0].end : 2.8, 3.2);
    const out = hc.out ?? 0.25;
    if (t <= until) return 1;
    return Math.round(clamp(1 - (t - until) / out) * 200) / 200;
  }

  /**
   * How far the 3D safe frame should make room for the hook card (0 … 1): 1 while the card is up,
   * then a smooth 0.7 s tilt back so the subject settles into the normal band (no pop). The band
   * the card covers, as a fraction of the frame height, is returned in .top.
   */
  function hookFrame(story, t) {
    const hc = story.hookCard; if (!hc || !hc.text || hc.reframe === false) return { k: 0, top: 0 };
    const out = hc.out; hc.out = 0.7; const k0 = hookState(story, t); hc.out = out;
    const n = String(hc.text).split('\n').length, size = hc.size || 112;
    const top = (250 + (hc.tag ? 120 : 0) + (n - 1) * size * 1.08 + size * 0.62 + 40) / 1920;
    return { k: ease.inOut(k0), top };
  }

  function drawHookCard(ctx, story, k) {
    if (!(k > 0)) return;
    const hc = story.hookCard, W = story.width, sx = W / 1080;
    const e = ease.inOut(k), lift = (1 - e) * 60;
    ctx.save();
    ctx.scale(sx, sx); ctx.translate(0, -lift); ctx.globalAlpha = e;
    // legibility: soft dark band behind the title (same look as the cover)
    const g = ctx.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(12,14,22,.62)'); g.addColorStop(0.6, 'rgba(12,14,22,.30)'); g.addColorStop(1, 'rgba(12,14,22,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 1080, 900 + lift);
    const font = (sz) => `900 ${sz}px Inter, "Arial Black", sans-serif`;
    ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    let y = 250;
    if (hc.tag) {
      ctx.font = font(40); ctx.textAlign = 'center';
      const tw = ctx.measureText(hc.tag).width + 52;
      ctx.save(); ctx.translate(540, y); ctx.rotate(-0.025);
      ctx.fillStyle = hc.tagCol || '#e0303a'; ctx.strokeStyle = '#1c1a20'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-tw / 2, -36, tw, 72, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillText(hc.tag, 0, 3); ctx.restore();
      y += 120;
    }
    const lines = String(hc.text).split('\n');
    const segs = (l) => l.split(/(\*[^*]+\*)/).filter(Boolean).map((s) => ({ s: s.replace(/\*/g, ''), hi: s.startsWith('*') }));
    const width = (l, sz) => { ctx.font = font(sz); return segs(l).reduce((a, p) => a + ctx.measureText(p.s).width, 0); };
    let size = hc.size || 112;
    while (size > 64 && lines.some((l) => width(l, size) > 960)) size -= 4;
    const lh = size * 1.08;
    lines.forEach((l, i) => {
      const yy = y + i * lh, wTot = width(l, size); let x = 540 - wTot / 2;
      ctx.font = font(size); ctx.textAlign = 'left';
      for (const p of segs(l)) {
        ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#1c1a20'; ctx.strokeText(p.s, x, yy);
        ctx.fillStyle = p.hi ? '#ffd23f' : '#ffffff'; ctx.fillText(p.s, x, yy);
        x += ctx.measureText(p.s).width;
      }
    });
    ctx.restore();
  }

  /**
   * Identity of the frame's pixels, or null if it can't be reused (smooth
   * scenes / transitions). Two frames with the same key are pixel-identical,
   * so the exporter re-sends the previous JPEG instead of re-rasterising.
   */
  function frameKey(story, t, scale = 1) {
    const f = frameState(story, t, scale);
    if (f.inTrans || !f.sc.fps) return null;
    return [f.i, sceneTime(story, f.sc, f.t), scale, f.grainAmt > 0.001 ? `${f.grainAmt}@${f.grainF}` : '-', f.fade, f.hook,
      f.cap ? `${f.cap.idx}:${f.cap.pop}:${f.cap.hi ?? ''}` : '-'].join('|');
  }

  // vignette is static → rendered once per size and blitted (saves a full-frame gradient per frame)
  let vig = null;
  function vignetteLayer(story, w, h, scale) {
    const key = `${w}x${h}@${story.vignette ?? 0.35}`;
    if (vig && vig.key === key) return vig.c;
    const c = mkCanvas(w, h), g = c.getContext('2d'), W = story.width, H = story.height;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    const v = g.createRadialGradient(W / 2, H * 0.45, H * 0.3, W / 2, H * 0.5, H * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, `rgba(0,0,0,${story.vignette ?? 0.35})`);
    g.fillStyle = v; g.fillRect(0, 0, W, H);
    vig = { key, c };
    return c;
  }

  /**
   * Camera-travel transitions (no cuts), done on the two rendered frames:
   *  push   — fly INTO a point of the outgoing frame (door, screen); the new
   *           scene grows out of that point.            trans.focus = [x, y]
   *  pull   — the reverse (new scene shrinks in from big)
   *  whipUp / whipDown / whipLeft / whipRight — fast slide with directional blur
   * Zoom/slide blur = the bitmap drawn several times along the motion.
   */
  let tA = null, tB = null;
  function drawTransition(ctx, story, f, t, scale) {
    const w = ctx.canvas.width, h = ctx.canvas.height;
    if (!tA || tA.width !== w || tA.height !== h) { tA = mkCanvas(w, h); tB = mkCanvas(w, h); }
    for (const [c, idx] of [[tA, f.i - 1], [tB, f.i]]) {
      const g = c.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
      drawScene(g, story, idx, t, scale);
    }
    const tr = f.tr, u = f.lin, W = story.width, H = story.height;
    const [fx, fy] = (tr.focus || [W / 2, H / 2]).map((v) => v * scale);
    const blit = (img, sc, x, y, a, zoomBlur) => { // img scaled by sc about (x,y); zoom streaks = running average of scales
      const n = zoomBlur ? 10 : 1;
      for (let k = 0; k < n; k++) {
        const s2 = sc * (n > 1 ? 1 + (k / (n - 1) - 0.5) * zoomBlur : 1);
        ctx.globalAlpha = k === 0 ? a : a / (k + 1);
        ctx.setTransform(s2, 0, 0, s2, x - x * s2, y - y * s2);
        ctx.drawImage(img, 0, 0);
      }
      ctx.globalAlpha = 1; ctx.setTransform(1, 0, 0, 1, 0, 0);
    };
    if (tr.type === 'push' || tr.type === 'pull') {
      const push = tr.type === 'push';
      const kA = ease.inCubic(u), kB = ease.outCubic(u);
      const sA = push ? 1 + 5 * kA : 1 - 0.7 * kA;
      blit(tA, sA, fx, fy, 1, 0.1 * Math.sin(Math.PI * u));
      // incoming frame starts big enough that its edges never read as a box
      const sB = push ? lerp(tr.from ?? 0.6, 1, kB) : lerp(1.8, 1, kB);
      const cx = lerp(fx, w / 2, kB), cy = lerp(fy, h / 2, kB);
      const aB = ease.inOut(clamp((u - 0.12) / 0.45));
      const n = 8, spread = 0.045 * Math.sin(Math.PI * u);
      for (let k = 0; k < n; k++) {
        const s2 = sB * (1 + (k / (n - 1) - 0.5) * spread);
        ctx.globalAlpha = k === 0 ? aB : aB / (k + 1);
        ctx.setTransform(s2, 0, 0, s2, cx - (w / 2) * s2, cy - (h / 2) * s2);
        ctx.drawImage(tB, 0, 0);
      }
      ctx.globalAlpha = 1;
    } else {
      const dir = { whipUp: [0, 1], whipDown: [0, -1], whipLeft: [1, 0], whipRight: [-1, 0] }[tr.type] || [0, 1];
      const k = ease.inOutCubic(u), axis = dir[0] ? 'x' : 'y';
      for (const [img, base] of [[tA, 0], [tB, -1]]) {
        const ox = dir[0] * (base + k) * w, oy = dir[1] * (base + k) * h;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const n = 10;
        for (let s2 = 0; s2 < n; s2++) {
          const j = (s2 / (n - 1) - 0.5) * 0.16 * Math.sin(Math.PI * u);
          ctx.globalAlpha = s2 === 0 ? 1 : 1 / (s2 + 1);
          ctx.drawImage(img, ox + (axis === 'x' ? j * w : 0), oy + (axis === 'y' ? j * h : 0));
        }
      }
      ctx.globalAlpha = 1;
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  /** render the full frame at time t. `scale` maps story units → pixels */
  function render(ctx, story, t, scale = 1) {
    const W = story.width, H = story.height;
    const f = frameState(story, t, scale);
    t = f.t;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, W * scale, H * scale);
    if (f.inTrans && f.tr.type !== 'fade') {
      drawTransition(ctx, story, f, t, scale);
    } else if (f.inTrans) {
      // crossfade: previous scene keeps animating underneath
      drawScene(ctx, story, f.i - 1, t, scale);
      const o = offscreen(Math.round(W * scale), Math.round(H * scale));
      const octx = o.getContext('2d');
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.clearRect(0, 0, o.width, o.height);
      drawScene(octx, story, f.i, t, scale);
      ctx.globalAlpha = f.k;
      ctx.drawImage(o, 0, 0);
      ctx.globalAlpha = 1;
    } else {
      drawSceneCached(ctx, story, f.i, t, scale);
    }
    // global overlays: vignette → grain → edge fade → caption (captions stay clean)
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(vignetteLayer(story, ctx.canvas.width, ctx.canvas.height, scale), 0, 0);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    drawGrain(ctx, story, f.grainF, f.grainAmt);
    if (f.fade > 0) {
      ctx.fillStyle = `rgba(0,0,0,${f.fade})`;
      ctx.fillRect(0, 0, W, H);
    }
    drawHookCard(ctx, story, f.hook);
    drawCaption(ctx, story, f.cap);
    ctx.restore();
  }

  /**
   * Pose-to-pose acting. keys = [[t, {pose}], …] (t = scene-local seconds, sorted).
   * Numeric props snap from the previous pose with an overshoot (outBack) over
   * `d` seconds (default 0.18, per-key override `_d`); non-numeric props (expr…)
   * switch at the key time. Props persist until changed. Returns the merged pose.
   */
  function act(lt, ks, d0 = 0.18) {
    let prev = {}, cur = {};
    for (const [kt, pose] of ks) {
      if (lt < kt) break;
      prev = cur; cur = { ...cur, ...pose }; cur._kt = kt; cur._dd = pose._d ?? d0;
    }
    const out = { ...cur };
    const x = clamp((lt - (cur._kt ?? 0)) / Math.max(1e-3, cur._dd ?? d0)), c1 = 2.6; // ~18% overshoot: cartoon snap
    const k = 1 + (c1 + 1) * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
    for (const key in cur) {
      if (key[0] === '_') continue;
      const b = cur[key], a = prev[key];
      if (typeof b === 'number' && typeof a === 'number') out[key] = a + (b - a) * k;
    }
    delete out._kt; delete out._dd; delete out._d;
    return out;
  }

  /** framing: story-space centre of a D.char drawn with opts o ('face' | 'bust' | 'body') */
  function focus(o, part = 'bust') {
    const s = o.s || 1, k = (root.ENG.focusK || { face: 328, bust: 270, body: 205 })[part] ?? 270; // rigs may override focusK
    return [o.x, o.y - (o.jump || 0) - k * s];
  }

  root.ENG = { hookFrame, hypePose, beatAt, focus, act, clamp, lerp, seg, ease, rnd, noise1, keys, buildTimeline, resolveCues, camera, render, sceneAt, sceneTime, frameKey, tokenize, wordWeight, endsPhrase, idNumber, shotCam };
})(typeof window !== 'undefined' ? window : globalThis);
