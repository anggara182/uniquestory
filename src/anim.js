/* =========================================================================
 * src/anim.js — animation bank for the bean rig (user rule 2026-12-04: "animasi karakternya banyakin variasi,
 * bikin bank animasi, 50 gerakan"). ~70 reusable clips: idles, gestures, walks, jumps, sitting, reactions,
 * work actions and dances. Every clip is a pure function of time (deterministic: same frame in preview, stills
 * and every export worker), and per-character variation (phase, tempo, amplitude) comes from the character seed.
 *
 * Use on any bean character (2D scenes or 3D W.actor):
 *   { anim: 'wave' }                               loop clip (phase offset per character)
 *   { anim: 'jump', animT0: sc.wt('lompat') }       one-shot clip starting at a story time (lt or tg, same clock as o.t)
 *   { anim: [{ t: 0, a: 'idle' }, { t: 2.1, a: 'wave' }, { t: 3.4, a: 'handsHips' }] }   timeline, 0.25 s crossfades
 *   { anim: { pool: 'talk' } }                      cycles through clips tagged 'talk', a new one every 2.5–4 s per character
 *   animSpeed (tempo ×), animAmp (amplitude ×), animFlip (mirror left/right), animMix (crossfade seconds)
 * The clip pose wins over the character's own arm/leg values; the face (expr) set by the story always wins.
 * Without o.anim, ANIM.auto (on in 3D stories) gives every character a subtle idle from a pool picked by its seed
 * (walkers get a walk variant) — only for values the story did not set itself, so authored poses stay untouched.
 *
 * Rig keys a pose may set (see src/packs/bean.js): armL/armR (0 = down, π/2 = sideways, π = up), elbowL/elbowR,
 * frontL/frontR (hand over the face), behindL/behindR, point (±1), hold/holdL, hip (crouch, units), footL/footR,
 * kneeL/kneeR ([dx, dy]), walk + walkSpeed/stride/lift, jump (px), squash, lean, tilt, headX/headY, look/lookY,
 * shake, laugh, talk, sweat, expr.  Preview every clip: lab/anim-bank.html.
 * ========================================================================= */
(function (root) {
  'use strict';
  const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, abs = Math.abs;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const hsh = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const bump = (u, a, b) => (u <= a || u >= b ? 0 : sin(((u - a) / (b - a)) * PI));   // 0→1→0 inside [a, b]

  // ---------------------------------------------------------------- two-bone IK for the arms
  // Hand targets in rig units (feet at y = 0, screen x; shoulders at (±56, −372), head centre (0, −515),
  // mouth ≈ (0, −455), chest (0, −300), belt (±90, −250), knees ≈ (±40, −100)).
  const SH = { x: 56, y: -372 }, L1 = 82, L2 = 80;
  // Noodle arms stretch (rubber hose) when the target is out of reach, up to 1.9× — the head is big, so hands
  // above it need it. Returns [armAngle, elbow, reach].
  function ik(sd, x, y, out = 1) {
    const u0 = sd * (x - sd * SH.x), v0 = y - SH.y, d0 = Math.hypot(u0, v0) || 1, r = clamp(d0 / (L1 + L2 - 2), 1, 1.9);
    const l1 = L1 * r, l2 = L2 * r; let d = d0;
    const k = Math.min(1, (l1 + l2 - 0.5) / d), u = u0 * k, v = v0 * k; d = Math.max(4, d * k);
    const base = Math.atan2(u, v), off = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    const a1 = base + off, a2 = base - off, a = (sin(a1) > sin(a2)) === (out > 0) ? a1 : a2;
    const eu = sin(a) * l1, ev = cos(a) * l1; let e = Math.atan2(u - eu, v - ev) - a;
    while (e > PI) e -= TAU; while (e < -PI) e += TAU;
    return [a, e || 1e-4, r];
  }
  /** pose with hands at L = [x, y] and R = [x, y] (either may be null = leave that arm alone) */
  const hands = (L, R, o = {}) => {
    const p = { ...o };
    if (L) { const [a, e, r] = ik(-1, L[0], L[1], L[2] ?? 1); p.armL = a; p.elbowL = e; p.reachL = r; if (p.behindL == null) p.behindL = false; }
    if (R) { const [a, e, r] = ik(1, R[0], R[1], R[2] ?? 1); p.armR = a; p.elbowR = e; p.reachR = r; if (p.behindR == null) p.behindR = false; }
    return p;
  };
  const lerp2 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  // handy targets
  const CHEST = (sd) => [sd * 6, -300], HIPS = (sd) => [sd * 96, -262], MOUTH = (sd) => [sd * 12, -452], OVER = (sd) => [sd * 70, -720];
  const SIT = { hip: 112, kneeL: [-26, -46], kneeR: [26, -46], footL: [-4, 0], footR: [4, 0] };
  const walkArms = (u, amp = 0.32) => ({ armL: 0.32 + sin(u * TAU) * amp, armR: 0.32 - sin(u * TAU) * amp });

  // ---------------------------------------------------------------- the bank
  // f(u, t, k, p): u = loop phase 0..1 (one-shots: progress 0..1), t = character time, k = amplitude (≈ 0.85–1.15),
  // p = one-shot progress in seconds. dur = loop length / one-shot length (s).
  const C = {};
  const def = (name, tags, dur, f, loop = true) => { C[name] = { name, tags: tags.split(' '), dur, f, loop }; };

  // IDLE ------------------------------------------------------------
  def('idle', 'idle calm', 4.2, (u, t, k) => ({ armL: 0.34 + sin(u * TAU) * 0.03, armR: 0.34 + sin(u * TAU + 1) * 0.03, tilt: sin(u * TAU) * 0.025 * k, headY: sin(u * TAU * 2) * 2 }));
  def('idleShift', 'idle calm', 5.0, (u, t, k) => { const s = sin(u * TAU); return { lean: s * 0.04 * k, footL: [s < 0 ? -8 : 0, 0], footR: [s > 0 ? 8 : 0, 0], armL: 0.3 + s * 0.05, armR: 0.3 - s * 0.05, tilt: -s * 0.03 }; });
  def('lookAround', 'idle curious', 5.6, (u, t, k) => { const lk = sin(u * TAU) > 0.3 ? 1 : sin(u * TAU) < -0.3 ? -1 : 0; return { look: lk * 0.9, tilt: lk * 0.05 * k, headX: lk * 4, armL: 0.3, armR: 0.3 }; });
  def('handsHips', 'idle confident talk', 3.6, (u, t, k) => hands([-98 + sin(u * TAU) * 3, -258], [98 - sin(u * TAU) * 3, -258], { tilt: sin(u * TAU) * 0.03 * k, lean: -0.02 }));
  def('armsCrossed', 'idle confident skeptic', 4.0, (u, t, k) => hands([30, -302, 1], [-30, -296, 1], { tilt: sin(u * TAU) * 0.04 * k, footR: [0, -bump(u % 0.5 * 2, 0.1, 0.45) * 8] }));
  def('handsBack', 'idle calm', 4.6, (u, t, k) => ({ armL: 0.22, armR: 0.22, elbowL: -0.9, elbowR: -0.9, behindL: true, behindR: true, lean: sin(u * TAU) * 0.025 * k, headY: sin(u * TAU) * 3 }));
  def('tapFoot', 'idle impatient', 1.0, (u, t, k) => hands([-98, -258], [98, -258], { footR: [4, -bump(u, 0, 0.45) * 14 * k], tilt: 0.04 }));
  def('checkWatch', 'idle impatient', 3.2, (u, t, k) => hands([-10, -330], null, { armR: 0.3, lookY: 0.8, look: -0.4, tilt: -0.06, headY: 4 + bump(u, 0.3, 0.7) * 4 }));
  def('scratchHead', 'idle confused', 1.6, (u, t, k) => hands(null, [92 + sin(u * TAU * 3) * 6, -600 + sin(u * TAU * 3) * 6, 1], { armL: 0.3, tilt: -0.1 * k, look: 0.5, lookY: -0.4, behindR: true }));
  def('stretch', 'idle calm', 3.0, (u) => { const s = bump(u, 0.05, 0.75); return hands(lerp2([-70, -260], [-40, -760], s), lerp2([70, -260], [40, -760], s), { squash: 1 + s * 0.06, headY: s * -6, lean: sin(u * TAU) * 0.03 }); });
  def('phone', 'idle modern', 3.0, (u, t, k) => hands(null, [30, -322], { armL: 0.3, hold: 'hp', lookY: 0.7, look: 0.2, headY: 6, tilt: sin(u * TAU) * 0.03 * k }));
  def('thinking', 'idle confused talk', 4.0, (u, t, k) => hands([22, -320, 1], [12, -410, 1], { frontR: true, look: 0.6, lookY: -0.6, tilt: 0.08 + sin(u * TAU) * 0.02 * k }));
  def('fidget', 'idle nervous', 2.4, (u, t, k) => ({ armL: 0.3 + bump(u, 0.1, 0.35) * 0.4 * k, armR: 0.3 + bump(u, 0.55, 0.8) * 0.4 * k, elbowL: 0.3, elbowR: 0.3, look: sin(u * TAU * 2) * 0.4, footL: [0, -bump(u, 0.4, 0.55) * 6] }));
  def('breathHeavy', 'idle tired', 1.4, (u, t, k) => ({ hip: 10, squash: 1 + sin(u * TAU) * 0.03 * k, armL: 0.15, armR: 0.15, headY: 8 + sin(u * TAU) * 4, lean: 0.02, sweat: 1 }));

  // GESTURES ---------------------------------------------------------
  def('wave', 'gesture greet', 0.9, (u, t, k) => hands([-70, -262], [150 + sin(u * TAU) * 34 * k, -560, 1], { tilt: 0.04, behindR: false }));
  def('waveBoth', 'gesture greet happy', 0.8, (u, t, k) => hands([-140 - sin(u * TAU) * 34 * k, -640], [140 + sin(u * TAU) * 34 * k, -640], { jump: abs(sin(u * TAU)) * 6 }));
  def('point', 'gesture talk', 3.0, (u, t, k) => ({ armR: 1.45 + sin(u * TAU) * 0.05, armL: 0.3, point: 1, lean: 0.03, tilt: -0.03 }));
  def('pointUp', 'gesture talk idea', 2.4, (u, t, k) => hands([-70, -262], [86, -640 - bump(u, 0, 0.3) * 20 * k], { point: 1, look: 0.3, lookY: -0.6, jump: bump(u, 0, 0.25) * 10 }));
  def('beckon', 'gesture greet', 0.8, (u, t, k) => hands([-70, -262], [110 + sin(u * TAU) * 12, -360 - (0.5 + 0.5 * sin(u * TAU)) * 40 * k], { lean: -0.03 }));
  def('clap', 'gesture happy react', 0.42, (u, t, k) => { const g = abs(sin(u * PI)); return hands([-4 - g * 34 * k, -318], [4 + g * 34 * k, -318], { jump: (1 - g) * 3 }); });
  def('thumbsUp', 'gesture happy', 2.0, (u, t, k) => hands([-70, -262], [96, -420 - bump(u, 0, 0.3) * 14], { point: 1, tilt: 0.06, lean: -0.02 }));
  def('shrug', 'gesture talk confused', 1.8, (u, t, k) => { const s = bump(u, 0.05, 0.85); return hands([-150, -330 - s * 40 * k], [150, -330 - s * 40 * k], { headY: s * 10, tilt: s * 0.12, look: 0.3 }); });
  def('explain', 'gesture talk', 1.6, (u, t, k) => hands([-120 - sin(u * TAU) * 20 * k, -330 + cos(u * TAU) * 24], [120 + sin(u * TAU + 1.6) * 20 * k, -340 + cos(u * TAU + 1.6) * 24], { tilt: sin(u * TAU) * 0.04, talk: true }));
  def('count', 'gesture talk', 1.2, (u, t, k) => hands([-40, -330], [60, -380 - bump(u, 0, 0.4) * 30 * k], { point: 1, headY: bump(u, 0, 0.4) * 4, talk: true }));
  def('stopHand', 'gesture talk angry', 2.2, (u, t, k) => hands([-70, -262], [150, -440 - bump(u, 0, 0.2) * 12], { lean: -0.04, point: 1 }));
  def('present', 'gesture talk happy', 2.4, (u, t, k) => { const s = ease(u / 0.35); return hands([-80 - s * 70, -300 - s * 20], [80 + s * 90, -330 - s * 60], { tilt: -0.05 * s, lean: -0.02 }); }, false);
  def('salute', 'gesture respect', 2.0, (u, t, k) => hands([-64, -262], [104, -548, 1], { tilt: -0.02, frontR: true }));
  def('nod', 'gesture talk agree', 0.7, (u, t, k) => ({ headY: abs(sin(u * PI)) * 12 * k, lookY: 0.3 + abs(sin(u * PI)) * 0.4, armL: 0.3, armR: 0.3 }));
  def('headShake', 'gesture talk disagree', 0.6, (u, t, k) => ({ headX: sin(u * TAU) * 10 * k, look: sin(u * TAU) * 0.9, tilt: sin(u * TAU) * 0.04, armL: 0.3, armR: 0.3 }));
  def('bow', 'gesture respect', 2.4, (u, t, k) => { const s = bump(u, 0.05, 0.9); return hands([-30, -300], [30, -300], { headY: s * 36, lookY: s, squash: 1 - s * 0.08, hip: s * 12 }); }, false);
  def('shush', 'gesture secret', 2.0, (u, t, k) => hands([-70, -262], [4, -456, 1], { frontR: true, point: 1, look: 0.4, tilt: 0.05 + sin(u * TAU) * 0.02 }));
  def('callOut', 'gesture loud', 1.6, (u, t, k) => hands([-46, -458, 1], [46, -458, 1], { frontL: true, frontR: true, lean: -0.05, headY: -6 - bump(u, 0.1, 0.6) * 6 * k, talk: true }));
  def('rubHands', 'gesture sly', 0.5, (u, t, k) => hands([-6 + sin(u * TAU) * 10, -312 + cos(u * TAU) * 6], [6 + sin(u * TAU) * 10, -312 - cos(u * TAU) * 6], { tilt: 0.05, lean: 0.03 }));

  // LOCOMOTION -------------------------------------------------------
  def('walk', 'walk', 0.7, (u) => ({ walk: true, ...walkArms(u) }));
  def('hurry', 'walk fast', 0.45, (u) => ({ walk: true, walkSpeed: 1.6, stride: 1.2, lean: 0.07, ...walkArms(u, 0.45), sweat: 0.6 }));
  def('run', 'walk fast', 0.36, (u) => ({ walk: true, walkSpeed: 2.2, stride: 1.5, lift: 1.8, lean: 0.1, armL: 0.6 + sin(u * TAU) * 0.6, armR: 0.6 - sin(u * TAU) * 0.6, elbowL: -1.3, elbowR: -1.3, jump: abs(sin(u * TAU)) * 10 }));
  def('sneak', 'walk secret', 1.4, (u) => ({ walk: true, walkSpeed: 0.55, stride: 0.6, lift: 1.4, hip: 34, lean: 0.06, ...hands([-60, -360], [60, -370]), look: sin(u * TAU) * 0.8, lookY: 0.3 }));
  def('march', 'walk proud', 0.6, (u) => ({ walk: true, walkSpeed: 1.2, lift: 2.4, stride: 0.6, armL: 0.25 + sin(u * TAU) * 0.6, armR: 0.25 - sin(u * TAU) * 0.6, lean: -0.03 }));
  def('strut', 'walk confident', 0.9, (u) => ({ walk: true, walkSpeed: 0.85, lean: -0.05, tilt: sin(u * TAU) * 0.06, ...walkArms(u, 0.5) }));
  def('limp', 'walk tired', 1.1, (u) => ({ walk: true, walkSpeed: 0.7, lean: sin(u * TAU) * 0.08, headY: abs(sin(u * TAU)) * 10, armL: 0.2, armR: 0.5 + sin(u * TAU) * 0.2, expr: 'worried' }));
  def('skip', 'walk happy', 0.6, (u) => ({ walk: true, walkSpeed: 1.3, lift: 2, jump: abs(sin(u * TAU)) * 28, armL: 0.6 + sin(u * TAU) * 0.6, armR: 0.6 - sin(u * TAU) * 0.6 }));
  def('jogPlace', 'walk sport', 0.4, (u) => ({ footL: [0, -bump(u, 0, 0.5) * 30], footR: [0, -bump(u, 0.5, 1) * 30], jump: abs(sin(u * TAU)) * 8, armL: 0.5 + sin(u * TAU) * 0.5, armR: 0.5 - sin(u * TAU) * 0.5, elbowL: -1.4, elbowR: -1.4 }));
  def('waddle', 'walk funny', 0.6, (u) => ({ walk: true, walkSpeed: 1.1, stride: 0.5, lean: sin(u * TAU) * 0.12, armL: 0.7, armR: 0.7, elbowL: 0.4, elbowR: 0.4 }));

  // JUMPS --------------------------------------------------------------
  const jumpArc = (u) => { const pre = bump(u, 0, 0.22), air = u > 0.22 && u < 0.8 ? sin((u - 0.22) / 0.58 * PI) : 0, land = bump(u, 0.78, 1); return { pre, air, land }; };
  def('jump', 'jump happy', 1.0, (u, t, k) => { const { pre, air, land } = jumpArc(u); return { squash: 1 - pre * 0.12 - land * 0.1 + air * 0.06, hip: pre * 30 + land * 26, jump: air * 160 * k, ...hands(lerp2([-70, -262], [-160, -690], air), lerp2([70, -262], [160, -690], air)), footL: [0, -air * 20], footR: [0, -air * 20] }; }, false);
  def('hopJoy', 'jump happy', 0.55, (u, t, k) => ({ jump: abs(sin(u * PI)) * 60 * k, squash: 1 + (abs(sin(u * PI)) - 0.5) * 0.08, ...hands([-120, -660], [120, -660]), expr: 'laugh' }));
  def('startle', 'jump react shock', 0.9, (u, t, k) => { const a = bump(u, 0, 0.5); return { jump: a * 90 * k, ...hands(lerp2([-70, -262], [-170, -650], a), lerp2([70, -262], [170, -650], a)), headY: -a * 20, squash: 1 + a * 0.1, shake: u > 0.5 ? 0.4 : 0, expr: 'shock' }; }, false);
  def('bounce', 'jump happy excited', 0.4, (u, t, k) => ({ jump: abs(sin(u * PI)) * 22 * k, armL: 0.5, armR: 0.5, elbowL: -1.2, elbowR: -1.2 }));
  def('jumpTuck', 'jump sport', 1.1, (u, t, k) => { const { pre, air, land } = jumpArc(u); return { hip: pre * 30 + air * 70 + land * 26, jump: air * 190 * k, kneeL: [-40 * air, -60 * air], kneeR: [40 * air, -60 * air], footL: [0, -air * 70], footR: [0, -air * 70], ...hands([-60, -150 - (1 - air) * 110], [60, -150 - (1 - air) * 110]) }; }, false);
  def('starJump', 'jump sport happy', 0.8, (u, t, k) => { const a = abs(sin(u * PI)); return { jump: a * 70 * k, footL: [-40 * a, 0], footR: [40 * a, 0], ...hands(lerp2([-70, -262], [-200, -620], a), lerp2([70, -262], [200, -620], a)) }; });

  // SIT / GROUND -----------------------------------------------------------
  def('sit', 'sit calm', 4.0, (u, t, k) => ({ ...SIT, armL: 0.2, armR: 0.2, elbowL: -0.5, elbowR: -0.5, tilt: sin(u * TAU) * 0.03 * k, headY: sin(u * TAU * 2) * 2 }));
  def('sitTalk', 'sit talk', 1.6, (u, t, k) => ({ ...SIT, ...hands([-110 - sin(u * TAU) * 18 * k, -230 + cos(u * TAU) * 18], [110 + sin(u * TAU + 1.5) * 18 * k, -240 + cos(u * TAU + 1.5) * 18]), talk: true }));
  def('sitSwing', 'sit happy', 1.2, (u, t, k) => ({ ...SIT, footL: [-4 + sin(u * TAU) * 12, -10 - (0.5 + 0.5 * sin(u * TAU)) * 22 * k], footR: [4 - sin(u * TAU) * 12, -10 - (0.5 - 0.5 * sin(u * TAU)) * 22 * k], ...hands([-80, -150], [80, -150]) }));
  def('sitFloor', 'sit calm', 4.0, (u, t, k) => ({ hip: 172, kneeL: [-70, -10], kneeR: [70, -10], footL: [44, -6], footR: [-44, -6], ...hands([-70, -130], [70, -130]), tilt: sin(u * TAU) * 0.03 }));
  def('squat', 'sit work', 3.0, (u, t, k) => ({ hip: 120, kneeL: [-64, -58], kneeR: [64, -58], footL: [-14, 0], footR: [14, 0], ...hands([-70, -170], [70, -170]), headY: sin(u * TAU) * 3, lean: 0.03 }));
  def('kneel', 'sit respect sad', 3.0, (u, t, k) => ({ hip: 90, kneeL: [-14, 74], footL: [-40, -2], kneeR: [30, -54], footR: [26, 0], ...hands([-60, -260], [70, -130]), headY: 6 + sin(u * TAU) * 2 }));
  def('sitSlump', 'sit tired sad', 3.6, (u, t, k) => ({ ...SIT, armL: 0.08, armR: 0.08, headY: 18 + sin(u * TAU) * 3, lookY: 0.8, squash: 0.96, lean: 0.05 }));
  def('sitThink', 'sit confused', 4.0, (u, t, k) => ({ ...SIT, ...hands([30, -240, 1], [12, -410, 1]), frontR: true, look: 0.5, lookY: -0.5, tilt: 0.08 }));

  // REACTIONS -----------------------------------------------------------------
  def('laughBig', 'react happy', 0.5, (u, t, k) => ({ ...hands([-40, -270], [40, -270]), laugh: true, expr: 'laugh', squash: 1 - abs(sin(u * PI)) * 0.05 * k, headY: abs(sin(u * PI)) * 6, lean: 0.04 }));
  def('cry', 'react sad', 0.7, (u, t, k) => ({ ...hands([-34, -480, 1], [34, -480, 1]), frontL: true, frontR: true, expr: 'cry', shake: 0.25 * k, headY: 10 + sin(u * TAU) * 3 }));
  def('angryStomp', 'react angry', 0.6, (u, t, k) => ({ armL: 0.25, armR: 0.25, elbowL: 0.3, elbowR: 0.3, footR: [0, -bump(u, 0, 0.5) * 34 * k], jump: bump(u, 0.45, 0.6) * 4, shake: u > 0.5 && u < 0.62 ? 0.6 : 0, fume: 1, expr: 'angry', lean: 0.04 }));
  def('panic', 'react scared', 0.35, (u, t, k) => ({ ...hands([-150 + sin(u * TAU) * 40, -650 + cos(u * TAU) * 40], [150 - sin(u * TAU) * 40, -650 - cos(u * TAU) * 40]), shake: 0.4, expr: 'panic', footL: [0, -bump(u, 0, 0.5) * 20], footR: [0, -bump(u, 0.5, 1) * 20], sweat: 1 }));
  def('shiver', 'react scared', 0.2, (u, t, k) => ({ ...hands([34, -306, 1], [-34, -300, 1]), shake: 0.35 * k, hip: 16, headY: 8, expr: 'worried' }));
  def('facepalm', 'react sad annoyed', 2.6, (u, t, k) => { const s = ease(u / 0.2); return { ...hands([-70, -262], lerp2([96, -262], [20, -510, 1], s)), frontR: s > 0.5, headY: s * 10, tilt: -s * 0.08, expr: 'frown' }; }, false);
  def('slump', 'react sad tired', 3.0, (u, t, k) => ({ armL: 0.06, armR: 0.06, headY: 22, lookY: 1, squash: 0.94, lean: 0.05 + sin(u * TAU) * 0.01, expr: 'frown' }));
  def('dizzy', 'react funny', 1.4, (u, t, k) => ({ lean: sin(u * TAU) * 0.14 * k, tilt: sin(u * TAU + 1) * 0.12, armL: 0.6 + sin(u * TAU) * 0.3, armR: 0.6 - sin(u * TAU) * 0.3, footL: [sin(u * TAU) * 10, 0], expr: 'dizzy' }));
  def('cheer', 'react happy', 0.5, (u, t, k) => hands([-70, -262], [70, -620 - abs(sin(u * PI)) * 70 * k], { jump: abs(sin(u * PI)) * 10, expr: 'laugh' }));
  def('victory', 'react happy', 1.0, (u, t, k) => hands([-170, -700], [170, -700], { jump: abs(sin(u * TAU)) * 14 * k, expr: 'laugh' }));
  def('recoil', 'react shock', 1.0, (u, t, k) => { const s = ease(u / 0.15); return { ...hands([-130, -460 - s * 40], [130, -460 - s * 40]), lean: -0.1 * s, headY: -s * 14, footR: [s * 20, 0], expr: 'shock' }; }, false);
  def('nervous', 'react nervous', 1.2, (u, t, k) => ({ ...hands([-8, -306 + sin(u * TAU) * 4], [8, -306 - sin(u * TAU) * 4]), look: sin(u * TAU) * 0.8, sweat: 1, tilt: 0.04, expr: 'worried' }));
  def('proud', 'react confident', 3.0, (u, t, k) => ({ ...hands([-98, -258], [98, -258]), lean: -0.06, headY: -6, squash: 1.03, expr: 'smug' }));
  def('sneeze', 'react funny', 1.4, (u, t, k) => { const a = bump(u, 0, 0.6), b = bump(u, 0.6, 0.75); return { ...hands([-20, -430, 1], null), frontL: true, armR: 0.3, headY: -a * 16 + b * 24, lean: -a * 0.06 + b * 0.12, squash: 1 + a * 0.06 - b * 0.08 }; }, false);
  def('faint', 'react funny shock', 1.6, (u, t, k) => { const s = ease((u - 0.2) / 0.5); return { lean: -s * 0.35, hip: s * 40, armL: 0.3 + s * 1.2, armR: 0.3 + s * 1.2, headY: -s * 10, expr: 'dizzy' }; }, false);

  // WORK / ACTIONS --------------------------------------------------------------
  def('push', 'work', 1.2, (u, t, k) => ({ ...hands([-60, -380], [60, -380]), lean: 0.12, hip: 18, footL: [-6, -bump(u, 0, 0.5) * 10], footR: [6, -bump(u, 0.5, 1) * 10], shake: 0.1 }));
  def('pull', 'work', 1.2, (u, t, k) => ({ ...hands([60, -330], [90, -320]), lean: -0.12, hip: 22, footR: [24, 0], headY: sin(u * TAU) * 3, shake: 0.12 }));
  def('carryOverhead', 'work walk', 0.7, (u) => ({ walk: true, ...hands([-80, -700], [80, -700]), lean: sin(u * TAU) * 0.03 }));
  def('carryFront', 'work walk', 0.7, (u) => ({ walk: true, walkSpeed: 0.9, ...hands([-70, -300], [70, -300]), lean: -0.04 }));
  def('lift', 'work', 2.4, (u, t, k) => { const s = bump(u, 0.1, 0.9); return { hip: 100 * (1 - s), kneeL: [-60 * (1 - s), -50 * (1 - s)], kneeR: [60 * (1 - s), -50 * (1 - s)], ...hands([-70, -180 - s * 150], [70, -180 - s * 150]), shake: s > 0.5 ? 0.15 : 0, expr: 'determined' }; });
  def('hammer', 'work', 0.6, (u, t, k) => { const s = u < 0.7 ? ease(u / 0.7) : 1 - ease((u - 0.7) / 0.3); return hands([-50, -280], lerp2([70, -280], [100, -620], s), { lean: 0.04, headY: (1 - s) * 4 }); });
  def('sweep', 'work', 1.4, (u, t, k) => hands([-20 + sin(u * TAU) * 70, -220], [20 + sin(u * TAU) * 70, -320], { lean: sin(u * TAU) * 0.05, lookY: 0.6 }));
  def('dig', 'work', 1.2, (u, t, k) => { const s = bump(u, 0, 0.6); return hands([-40, -260 - s * 200], [30, -340 - s * 200], { hip: (1 - s) * 30, lean: 0.06 - s * 0.06, lookY: 0.5 }); });
  def('typing', 'work modern', 0.3, (u, t, k) => hands([-50 + sin(u * TAU) * 6, -280 + abs(sin(u * TAU)) * 6], [50 - sin(u * TAU) * 6, -280 + abs(cos(u * TAU)) * 6], { lookY: 0.5, headY: 6 }));
  def('eat', 'work food', 1.0, (u, t, k) => { const s = bump(u, 0.1, 0.6); return { ...hands([-60, -290], lerp2([60, -300], [10, -450, 1], s)), frontR: s > 0.4, talk: s > 0.5, headY: -s * 4 }; });
  def('drink', 'work food', 2.4, (u, t, k) => { const s = ease(u / 0.25) * (1 - ease((u - 0.8) / 0.2)); return { ...hands([-70, -262], lerp2([60, -300], [12, -460, 1], s)), frontR: s > 0.4, hold: 'botol', headY: -s * 8, tilt: -s * 0.12, lookY: -s * 0.6 }; });
  def('read', 'work calm', 3.0, (u, t, k) => hands([-30, -330], [30, -330], { hold: 'paper', lookY: 0.7, headY: 6, look: sin(u * TAU) * 0.4 }));
  def('write', 'work', 0.8, (u, t, k) => hands([-40, -290], [20 + sin(u * TAU) * 14, -296 + cos(u * TAU * 2) * 4], { lookY: 0.8, headY: 8, lean: 0.04 }));
  def('fishing', 'work calm', 3.0, (u, t, k) => hands([30, -360], [70, -380], { lookY: -0.2, look: 0.5, lean: sin(u * TAU) * 0.02 }));

  // DANCE -------------------------------------------------------------------
  def('groove', 'dance happy', 0.55, (u, t, k) => ({ hip: abs(sin(u * PI)) * 16 * k, lean: sin(u * TAU) * 0.06, armL: 0.5 + sin(u * TAU) * 0.3, armR: 0.5 - sin(u * TAU) * 0.3, elbowL: -1, elbowR: -1, headX: sin(u * TAU) * 6 }));
  def('armsWave', 'dance happy', 1.0, (u, t, k) => hands([-120 + sin(u * TAU) * 40, -600 + sin(u * TAU) * 60], [120 + sin(u * TAU) * 40, -600 - sin(u * TAU) * 60], { lean: sin(u * TAU) * 0.08 * k, hip: 10 }));
  def('twist', 'dance funny', 0.5, (u, t, k) => ({ hip: 26, lean: sin(u * TAU) * 0.1 * k, footL: [sin(u * TAU) * 10, 0], footR: [sin(u * TAU) * 10, 0], ...hands([-110 + sin(u * TAU) * 30, -320], [110 + sin(u * TAU) * 30, -320]) }));
  def('disco', 'dance funny', 1.0, (u, t, k) => (u < 0.5 ? hands([-60, -280], [150, -640], { point: 1, lean: -0.06, footR: [16, 0] }) : hands([-60, -280], [-30, -180], { point: 1, lean: 0.06, footR: [16, 0] })));
  def('robot', 'dance funny', 1.2, (u, t, k) => { const st = Math.floor(u * 4); return { armL: [0.3, 1.57, 1.57, 0.3][st], elbowL: [-1.57, 0.001, 1.57, 0.001][st], armR: [1.57, 0.3, 1.57, 0.3][st], elbowR: [1.57, -1.57, 0.001, 0.001][st], headX: [-6, 6, -6, 6][st], behindL: false, behindR: false }; });
  def('chicken', 'dance funny', 0.5, (u, t, k) => ({ ...hands([-80 - abs(sin(u * TAU)) * 30, -300], [80 + abs(sin(u * TAU)) * 30, -300]), headX: sin(u * TAU) * 10, hip: 20, kneeL: [-40, -30], kneeR: [40, -30] }));

  // ---------------------------------------------------------------- runtime
  const NUMK = new Set(['armL', 'armR', 'elbowL', 'elbowR', 'reachL', 'reachR', 'hip', 'jump', 'squash', 'lean', 'tilt', 'headX', 'headY', 'look', 'lookY', 'shake', 'sweat', 'fume', 'walkSpeed', 'stride', 'lift', 'point']);
  const ARRK = new Set(['footL', 'footR', 'kneeL', 'kneeR']);
  const REST = { armL: 0.34, armR: 0.34, elbowL: 1e-4, elbowR: 1e-4, reachL: 1, reachR: 1, hip: 0, jump: 0, squash: 1, lean: 0, tilt: 0, headX: 0, headY: 0, look: 0, lookY: 0, shake: 0, walkSpeed: 1, stride: 1, lift: 1 };
  /** crossfade two poses: numbers and [x, y] arrays lerp, flags switch at the midpoint */
  function mix(a, b, w) {
    if (w <= 0) return a; if (w >= 1) return b;
    const o = {}, keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    for (const k of keys) {
      const va = a[k] ?? (ARRK.has(k) ? [0, 0] : REST[k]), vb = b[k] ?? (ARRK.has(k) ? [0, 0] : REST[k]);
      if (NUMK.has(k) && typeof va === 'number' && typeof vb === 'number') o[k] = va + (vb - va) * w;
      else if (ARRK.has(k)) o[k] = [va[0] + (vb[0] - va[0]) * w, va[1] + (vb[1] - va[1]) * w];
      else o[k] = w < 0.5 ? a[k] : b[k];
    }
    return o;
  }
  const mirror = (p) => { const o = { ...p }; const sw = (a, b) => { const x = p[a], y = p[b]; if (x !== undefined || y !== undefined) { o[a] = y; o[b] = x; } };
    sw('armL', 'armR'); sw('elbowL', 'elbowR'); sw('reachL', 'reachR'); sw('frontL', 'frontR'); sw('behindL', 'behindR'); sw('hold', 'holdL');
    for (const [a, b] of [['footL', 'footR'], ['kneeL', 'kneeR']]) { const x = p[a], y = p[b]; o[a] = y && [-y[0], y[1]]; o[b] = x && [-x[0], x[1]]; }
    if (p.point) o.point = -p.point; if (p.look) o.look = -p.look; if (p.lean) o.lean = -p.lean; if (p.tilt) o.tilt = -p.tilt; if (p.headX) o.headX = -p.headX; return o; };
  /** pose of clip `name` at character time t; t0 = start time for one-shots */
  function pose(name, t, o = {}, t0) {
    const c = C[name]; if (!c) return {};
    const seed = o.seed || 0, sp = (o.animSpeed || 1) * (0.9 + hsh(seed * 3.7) * 0.2), k = (o.animAmp || 1) * (0.88 + hsh(seed * 5.3) * 0.24);
    let u, p;
    if (c.loop) { u = ((t * sp / c.dur + hsh(seed * 1.3)) % 1 + 1) % 1; p = t; }
    else { p = (t - (t0 ?? o.animT0 ?? 0)) * sp; u = clamp(p / c.dur); }
    let r = c.f(u, t, k, p); if (o.animFlip) r = mirror(r); return r;
  }
  /** pool of clip names: a tag ('talk'), a list of names, or every clip */
  const poolOf = (q) => Array.isArray(q) ? q : Object.keys(C).filter((n) => !q || C[n].tags.includes(q));
  /** which clip of a pool a character shows at time t: a new pick every 2.5–4 s, never the same twice in a row */
  function pick(pool, seed, t) {
    const len = 2.5 + hsh(seed * 9.1) * 1.5, i = Math.floor((t + hsh(seed) * len) / len), prev = (j) => Math.floor(hsh(seed * 13.7 + j * 7.31) * pool.length);
    let a = prev(i); if (pool.length > 1 && a === prev(i - 1)) a = (a + 1) % pool.length;
    let b = prev(i - 1); if (pool.length > 1 && b === prev(i - 2)) b = (b + 1) % pool.length;
    const since = (t + hsh(seed) * len) - i * len;
    return { cur: pool[a], prev: pool[b], w: since };
  }
  function resolve(o) {
    const t = (o.t || 0) - (o.animBase || 0), A = o.anim, fade = o.animMix ?? 0.25;   // animBase: 3D actors run on story time tg, anim times are scene-local (lt / sc.wt)
    if (typeof A === 'string') return pose(A, t, o);   // (o.animT0 is scene-local too)
    if (Array.isArray(A)) {   // timeline [{ t, a, flip?, speed? }]
      let i = 0; while (i < A.length - 1 && t >= A[i + 1].t) i++;
      const cur = A[i], P = (e) => pose(e.a, t, { ...o, animFlip: e.flip ?? o.animFlip, animSpeed: e.speed ?? o.animSpeed }, e.t);
      const pc = P(cur); if (i === 0 || t - cur.t >= fade) return pc;
      return mix(P(A[i - 1]), pc, ease((t - cur.t) / fade));
    }
    if (A && typeof A === 'object') {   // { pool: tag | [names] }
      const pool = poolOf(A.pool), seed = o.seed || 0, pk = pick(pool, seed, t), pc = pose(pk.cur, t, o);
      return pk.w < fade ? mix(pose(pk.prev, t, o), pc, ease(pk.w / fade)) : pc;
    }
    return {};
  }
  // auto variety (characters without o.anim): an idle pool per character, a walk variant for walkers
  const AUTO_IDLE = ['idle', 'idleShift', 'lookAround', 'handsHips', 'armsCrossed', 'handsBack', 'idle', 'thinking', 'checkWatch', 'scratchHead', 'tapFoot', 'idleShift'];
  const AUTO_WALK = ['walk', 'walk', 'strut', 'hurry', 'walk', 'march', 'waddle'];
  // keys a story sets when it is posing the character itself: auto stays off those limbs
  const ARM_KEYS = ['armL', 'armR', 'hold', 'holdL', 'point', 'staff', 'elbowL', 'elbowR'];
  const ARM_OUT = ['armL', 'armR', 'elbowL', 'elbowR', 'reachL', 'reachR', 'frontL', 'frontR', 'behindL', 'behindR', 'point', 'hold', 'holdL'];
  function auto(o) {
    const seed = o.seed || 0, t = o.t || 0;
    if (o.noLegs || o.sit || o.back && !o.walk) return {};
    if (o.walk) { const n = AUTO_WALK[Math.floor(hsh(seed * 2.3) * AUTO_WALK.length)]; const p = pose(n, t, o); delete p.walk; delete p.sweat; return p; }
    const pool = [AUTO_IDLE[Math.floor(hsh(seed * 4.1) * AUTO_IDLE.length)], AUTO_IDLE[Math.floor(hsh(seed * 6.7) * AUTO_IDLE.length)], 'idle'];
    const pk = pick(pool, seed + 17, t), pc = pose(pk.cur, t, o), p = pk.w < 0.4 ? mix(pose(pk.prev, t, o), pc, ease(pk.w / 0.4)) : pc;
    if (ARM_KEYS.some((k) => o[k] !== undefined)) for (const k of ARM_OUT) delete p[k];
    delete p.expr; delete p.talk; return p;
  }
  /** called by the bean rig: returns the character options with the animation applied */
  function apply(o) {
    if (o._anim) return o;
    if (o.sit === true && o.anim === undefined) o = { ...o, anim: o.talk ? 'sitTalk' : 'sit' };
    if (o.anim) { const p = resolve(o); if (o.expr) delete p.expr; if (o.hold) delete p.hold; return { ...o, ...p, _anim: 1 }; }
    if (ANIM.autoOn && o.autoAnim !== false) { const p = auto(o); for (const k of Object.keys(p)) if (o[k] !== undefined) delete p[k]; return { ...p, ...o, _anim: 1 }; }
    return o;
  }
  const ANIM = { clips: C, pose, mix, pick, apply, ik, hands, poolOf, autoOn: false, tags: () => [...new Set(Object.values(C).flatMap((c) => c.tags))] };
  root.ANIM = ANIM;
})(typeof window !== 'undefined' ? window : globalThis);
