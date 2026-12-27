/* =========================================================================
 * style.js — the house style ("visual key") shared by every topic.
 * A story starts from STYLE.base() and only adds its own scenes / cast.
 * The written rules behind these numbers live in STYLE_GUIDE.md.
 * ========================================================================= */
(function (root) {
  'use strict';

  const PALETTE = {
    ink: '#1c1a20',        // every outline (line weight 5–7 at 1080p)
    skin: '#fbf8f0',       // round heads, hands
    gold: '#ffd23f',       // emphasis captions, key labels, "money" highlights
    goldLabel: '#ffe08a',  // onomatopoeia ("ting!")
    jade: '#9fe0b0',       // secondary label colour
    blueprint: '#9fd0ff',  // technical / explainer labels
    imperialRed: '#a5332b',
    wallRed: '#5a1414',
    bronzeLight: '#f0d68a',
    bronzeMid: '#b88b3c',
    bronzeDark: '#3a2c12',
    nightBlue: '#12243c',  // explainer / cutaway background
    parchment: '#f0e1bb',  // maps & documents
    parchmentEdge: '#b89a68',
    sepiaInk: '#6a4e2a',   // text drawn ON parchment
  };

  const STYLE = {
    version: 1,
    PALETTE,
    /** defaults every story inherits (override per story / per scene) */
    base() {
      return {
        width: 1080,
        height: 1920,
        fps: 24,            // base rate; scenes may set fps: 12 ("on twos")
        transition: 0.3,    // crossfade between scenes (s)
        vignette: 0.38,
        grainSize: 3,
        grainFps: 12,       // grain is OFF unless a scene sets grain: 0..1 (house style: off)
        caption: { y: 0.76, size: 80, emphColor: PALETTE.gold, maxWidth: 0.86 },
        pacing: { voLead: 0.15, voTail: 0.3 }, // silence before / after each scene's VO
        music: { style: 'quirky', bpm: 100, duck: 0.45, level: 1.0 }, // synthesised underscore, mood per scene, ducked under VO
        mix: { fx: 0.7, whoosh: 0.28, fxDuck: 0.35 }, // SFX sit ~15 dB under the voice so they never distract
        // house narrator (ai33 → ElevenLabs voice). Same voice on every topic = channel identity.
        voice: { provider: 'ai33', id: 'c7qhpQfip2KUutIXYbRI', name: 'Adrianleoh — Social Media (id, male young)', speed: 1.1 }, // 1.1 = Shorts pace
        scenes: [],
        sfx: [],
      };
    },
    /**
     * House music (pre-made, Mixkit Free License, see music/library.json): reuse the
     * same few tracks across topics. New stories: S.music = { ...S.music, ...STYLE.music.curious }.
     * start = the track's most stable 60 s window; level/duck tuned to ~-16 dB under the VO.
     */
    music: {
      curious: { file: 'music/mixkit/595.mp3', start: 77.5, level: 0.48, duck: 0.5 }, // Secret Garden — playful pizzicato, a bit sneaky (default)
      mystery: { file: 'music/mixkit/613.mp3', start: 19, level: 0.48, duck: 0.5 },   // Sicilian Coffee — mysterious, magical
      bright: { file: 'music/mixkit/506.mp3', start: 0, level: 0.5, duck: 0.5 },      // Little Bells — light minimal strings/mallets
    },
    /**
     * HYPE preset (fast "ADHD" edit): narration tempo ×1.12 (pitch kept), camera punch-in +
     * sideways kick on every spoken word, bigger hit + white flash on *emphasised* words,
     * constant handheld wobble, every character/co-star bounces on the beat, snappier hops
     * and transitions. Use: S.hype = { ...STYLE.hype } (engine.js hypeCam / hypePose).
     */
    hype: { tempo: 1.12, punch: 0, emph: 0, kick: 0, rot: 0, shake: 0, wobble: 0, chars: 1, flash: 0, hop: 0.28, transScale: 0.6, cuts: false }, // 19 Nov (user feedback): static camera apart from scene shots, no jump cuts, no bounce/gestures; only a smooth face take on *emphasised* words
    /** recurring cast archetypes (spread + override: { ...STYLE.cast.scholar, robe: '#...' }) */
    cast: {
      scholar: { robe: '#2f5d8a', trim: '#e9d8a6', hat: 'scholar', beard: true, mustache: true },
      ruler: { robe: '#e2b13c', trim: '#a3241f', hat: 'emperor', mustache: true, wide: true },
      official: { robe: '#5a3a7a', trim: '#2a2a30', hat: 'official', mustache: true },
      guard: { robe: '#8f2a24', trim: '#4a4f58', hat: 'guard', armor: true },
      traveller: { robe: '#6a7a3a', trim: '#3a2a1a', hat: 'rider' },
      // modern institution (v2 topics)
      officer: { robe: '#2b3a55', trim: '#e8c547', hat: 'police' },
      scientist: { robe: '#f3f3ef', trim: '#cfd3d8', tie: '#2f6fb0', glasses: true },
      inmate: { robe: '#e8742a', trim: '#c25a15', patch: '4417' },
      pilot: { robe: '#1f2a44', trim: '#e8c547', hat: 'pilot' },
      engineerAero: { robe: '#e9e4d8', trim: '#5a6e8a', glasses: true },
      doctor1800: { robe: '#2b2b33', trim: '#5a4a3a', beard: true, mustache: true },
      midwife: { robe: '#6f8fb5', trim: '#f6f3ea', hat: 'bonnet' },
      ancient: { robe: '#efe6cf', trim: '#b8862e', hat: 'laurel', beard: true },
    },
  };

  /**
   * Format v4 story ("Aturan Nusantara", ink engine). lines = [[sceneId, narration with *emphasis*]…],
   * sfx = [[sceneId, word, type, gain, { offset, dur, n }]…]. Pictures: ink/worlds/<world>.js, one function per scene id.
   */
  STYLE.aturan = ({ id, title, world, post, lines, sfx = [], music = 'curious' }) => {
    const S = {
      ...STYLE.base(), id, lang: 'id', title, packs: [], voMode: 'continuous', vo: root.VO && root.VO[id],
      world3d: { engine: 'ink', world }, post,
      caption: { mode: 'phrase', size: 66, y: 0.745, lead: 0.1, chunk: 6, chunkChars: 30, weight: 800 },
      transition: { type: 'cut' }, fadeIn: 0, fadeOut: 0, vignette: 0, pacing: { voOffset: 0.0, cutLead: 0.1, endTail: 0.45 },
    };
    S.hype = { ...STYLE.hype, tempo: 1.15, chars: 0 };
    S.music = { ...S.music, ...STYLE.music[music] };
    S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0 };
    for (const [sid, text] of lines) S.scenes.push({ id: sid, text, draw: (ctx, lt, p, sc) => root.W3D && root.W3D.draw(ctx, sc, lt) });
    S.sfx = sfx.map(([scene, word, type, gain, o]) => ({ scene, word, type, gain, ...o }));
    root.ENG.buildTimeline(S); root.STORY = S; return S;
  };
  root.STYLE = STYLE;
})(typeof window !== 'undefined' ? window : globalThis);
