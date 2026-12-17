# Style Guide: Code-Driven History Shorts

The house style for every topic in this kit. The visual key is fixed; each topic only changes the story, the cast and the props.
The values below are already in the code: `src/style.js` (palette, defaults, cast), `src/draw.js` (shapes) and `src/engine.js` (captions, timing).
The reference implementation is `stories/jar-id.js`.

---

## 1. Format
| | |
|---|---|
| Canvas | 1080×1920 (9:16), 24 fps base |
| Duration | 55–75 s, ~11 scenes, 4–9 s per scene (the length follows the VO) |
| Language | Indonesian VO + captions (`lang: 'id'`) |
| Transition | 0.3 s crossfade between scenes, no other transition styles |
| Grain | **Off** (the engine supports it, but it's not part of the house style) |

## 2. Story formula (from the reference analysis, `ANALYSIS.md`)
1. **Mystery hook**: an extreme close-up of the hero object, then the camera pulls out. State the year and place in the first sentence.
2. **The bold claim** made by the main character.
3. **Show the object**: a showcase scene (rotate / glow / big labels "8 NAGA").
4. **Dismissed**: the authorities laugh (comedy, 12 fps).
5. **Twist "nothing happened"**: the event happens but nobody feels it.
6. **Mockery peaks**, and the main character answers in one word (punch zoom).
7. **Proof**: news / a messenger / a map.
8. **The science explained** (blueprint cutaway): put the explanation after the emotional beats.
9. **Closing + title card**: the name of the figure/object + year + one line of significance.

Rules: every beat **lands on a word** (`sc.wt('word')`), every scene has camera movement, and there are no static shots longer than ~1 s.
Facts must be historically accurate. If a detail is dramatised, keep it plausible.

## 3. Visual key

### Characters ("round-head doodle")
- White round head (`#fbf8f0`, r≈82), dot eyes, simple eyebrows + mouth, **ink outline `#1c1a20`, 6 px**.
- A robe-shaped body with trim bands (collar, belt, hem) and wide sleeves; the hat shows the role (`scholar`, `emperor`, `official`, `guard`, `rider`).
- Expressions: `neutral smile laugh frown worried angry sneer shock smirk calm`, plus `talk`, `laugh` (shaking) and `walk`.
- Archetypes live in `STYLE.cast`. Each topic only changes robe colours/props.
- Scale and depth: foreground s 0.85–1.0 (feet at y≈1640–1720), middle ground 0.6–0.8, background 0.5–0.55.

### Hero props
- Pseudo-3D (can rotate on their axis), metallic gradient (bronze `#3a2c12 → #f0d68a → #2e220d`), highlight strokes, an ink outline 7 px.
- Each part can be animated (jaw, ball, cutaway mechanism).

### Backgrounds
- Flat vector + gradients, 3 parallax layers (far / middle / near), atmospheric details (lanterns, light motes, light beams).
- Light: vignette 0.38, glow on the key object, `lighter` light rays.
- Scene types and palettes:
  - interior palace: deep red `#5a1414 → #a5332b` + gold;
  - night: overlay `rgba(8,16,48,.62)` + moonbeam;
  - explainer: blueprint `#12243c` + grid + blue labels `#9fd0ff`;
  - map/document: parchment `#f0e1bb → #b89a68`, text `#6a4e2a`;
  - outdoor: warm sky gradient + mountain layers.

### Typography
- Font: **Inter 900** (fallback Arial Black / Impact).
- **Captions: one word at a time**, white, black outline (24% of the font size), soft shadow, 80 px, y = 76%. They pop in (outBack, 0.16 s) and auto-shrink above 86% of the width. Emphasis `*word*` = gold `#ffd23f`.
- Labels in scenes: UPPERCASE. Gold for key numbers/facts, `#9fe0b0` for secondary labels, `#9fd0ff` for technical labels, sepia for text on parchment. Onomatopoeia ("ting!") uses `#ffe08a`.

### Motion
- Base 24 fps. **12 fps ("on twos")** only for comedy, action/gallop and archive-style scenes. **Never use 12 fps on scenes with big camera moves** (zoom > 1.5×), because it judders.
- Camera: a slow push/pull in every scene, a **punch zoom** on punchline words, a short shake on impact/an earthquake.
- Easing: `inOutCubic` for the camera, `outBack` for pop-ins, `outElastic` for comedic bounces.

### Layout safe zones (Shorts UI)
- The caption band sits around y 1420–1500. Keep faces above ~1350 or put the foreground character lower.
- Important labels go in y 250–1650. The top and bottom are covered by the platform UI.

## 4. Audio
- **VO / house narrator:** ai33 → ElevenLabs voice **Adrianleoh — Social Media** (`c7qhpQfip2KUutIXYbRI`, native Indonesian, young male), **speed 1.1** (the Shorts pace; at 1.0 a 65 s script runs to 70+ s). Using the same voice on every topic builds the channel's identity. Set in `STYLE.base().voice`. (Previously Ghaisan `vLsH4ENK3zGpAuW1lSh4`.)
- One clip per scene. Numbers are **spelled out automatically** before going to the TTS (the caption keeps the digits). Tested: without this, "132" was transcribed as "1032".
- Clips are cleaned automatically (silence trim + −16 LUFS). Caption timing comes from ai33's word-level transcript (100% matched on this topic).
- Cost per ~65 s video: ≈ 1,300 ai33 credits. Only scenes whose text changed are regenerated.
- **Music:** pentatonic bed, D minor, 84 bpm, synthesised. Per-scene mood (level, drums) is set in `S.music.mood`. It ducks automatically by 60% under the VO.
- **SFX** on key words: `chime` (reveal), `pop` (label), `thump/boom` (punchline), `clink` (metal), `rumble` (earthquake), `whoosh` (camera move), `gallop`, `gong` (closing), `chatter` (crowd laughter).
- Final mix: **−14 LUFS, −1 dBTP**.

## 5. Workflow for a new topic
```bash
cp stories/jar-id.js stories/<topic>-id.js      # set id, title, scenes, narration
open "index.html?story=<topic>-id"              # live preview (estimated timing)
node tools/vo.mjs --story <topic>-id --provider ai33   # or --provider files
node tools/build.mjs --story <topic>-id         # → out/<topic>-id/video.mp4
```
Before rendering, check key frames: `node tools/render.mjs --story <topic>-id --scale 0.5 --stills 3,10,20`.

## 6. Technical decisions (measured, don't change without a reason)
- 24 fps base, so 12 fps scenes hold exactly 2 frames each (at 30 fps the cadence would be an uneven 3-2).
- x264 `veryfast` CRF 22: 3× faster than `medium` and the file is no bigger. The render uses 3 parallel workers (~40–55 s per video on 4 cores).
- Caption timing from the VO: phrases matched to pauses, plus syllable weighting. Measured average error 68 ms (p90 133 ms). Snapping to energy dips was tested and rejected because it made p90 worse.

---

## 7. Style v2 (from the Ricks Clips study, `REFERENCE_RICKSCLIPS.md`) — reference implementation: `stories/pink-id.js`
Use this for new topics. Every item is a setting in the story file:

| Item | v2 setting |
|---|---|
| VO | `voMode: 'continuous'`: one ai33 take for the whole story, split into scenes by word timestamps. Speed 1.2, no gaps between scenes (`pacing: { voOffset: 0.12, cutLead: 0.08, endTail: 0.3 }`) |
| Scenes | **cut mid-sentence on the noun** (scene `text` may be a sentence fragment), ~3–4 s each, no `dur` (follows the VO) |
| Camera | `shots: (sc) => [{ t, x, y, zoom, rot?, shake?, hop? }]`: a constant slow creep (`shotOpts.creep` 0.035) plus a **0.6 s hop** to a new framing on a key word. Motion blur is automatic on fast moves |
| Transitions | camera travel, no plain cuts: `trans: { type: 'push', focus: [x, y] }` (fly into a door/screen), `'pull'`, `'whipLeft'`, `'whipRight'`, `'whipUp'`, `'whipDown'`; `'fade'` 0.12–0.2 s / `'cut'` only for punches |
| Lighting | packs `['light', …]`: barred window → light patch + bar shadows + shaft (`P.room({ window, light })`), blue fill, bloom, AO. The scene light (`S.light`) drives head shading and the characters' cast shadows |
| Colour | a cool world (blue-grey/teal) plus **one story colour** for elements that matter to the story |
| Captions | `caption: { mode: 'swap', chunk: 2, chunkChars: 14, lead: 0.13, size: 78, y: 0.7 }`: instant swap, thin outline + soft shadow |
| SFX | `autoWhoosh: true` (a whoosh on every hop/transition) + foley on every action + `hum` ambience (`dur: 'all'`); `mix: { compress: true }` |
| Ending | `fadeOut: 0`: the video ends ~0.3 s after the last word (the punchline), no title card |

Results on the pink topic: 65 s, 97 caption chunks (1.5 words/chunk, median 130 ms before speech), 28 hops/transitions (≈ one every 2.3 s), −14.1 LUFS, LRA 1.7 LU, render ~47 s at 1080p/24fps.

### Audio v2.1: background music & SFX levels (measured, in `STYLE.base()`)
- **Background music** `music.style`: `'quirky'` (default: pizzicato + marimba + bass + shaker, D minor i–VI–III–VII, 100 bpm) or `'guzheng'` (Asian/ancient topics). Each scene gets a mood: `light` (melody), `calm` (soft, no melody), `tense` (low pulse + tick, no melody), `action` (plus kick/snare), `silent` (for punches). A small closing chord lands on the last word.
- **Levels while narrating** (printed by `tools/audio.mjs` as `[mix] …`): **music ≈ −16 dB, SFX ≈ −15 to −18 dB under the voice.** SFX duck under the voice (`mix.fxDuck` 0.35), whooshes are quiet (`mix.whoosh` 0.28), and the ambience hum is very soft. Before this change SFX sat only −8 dB under the voice, which was distracting.
- New railway foley: `clacks` (tek-tek), `weld`, `cicada`, `creak`, `screech`, `whistle`.
- **Foreign terms in the VO:** use `say:` on the scene with an Indonesian phonetic spelling, keeping the original term in the caption. Tested: "sun kink" → `san kingk` (the most natural; without it the voice merges it into "sunking").


## 8. Character-driven mode (toon acting) — reference `stories/emu-id.js`
Use when the characters are the main attraction. Rules:
- **A character on screen in every scene**, reacting to the narration. Props/labels support the acting, they don't replace it.
- **Pose-to-pose acting** with `ENG.act(lt, [[t, pose], …])`: key poses on `sc.wt('word')`, ~0.12–0.18 s snaps with ~18% overshoot. Build a beat as: anticipation → take (on the word) → settle.
- **Rig v2** (`D.char`): `squash` (volume-preserving squash/stretch), `lean` (pivot at the feet), `jump` (shadow stays on the ground), `shake`, `headScale` (1.2–1.4 for takes), plus `eyeScale` / `jaw` in the face. New expressions: `scream`, `panic`, `smug`, `determined`, `dizzy`, `cry`.
- **Toon FX** (`packs/toon.js`): speed lines, sunburst take backgrounds, impact bursts with text, emanata (`!`, `?`, `!?`), dust, dizzy stars, sweat spray, smoke.
- **Creature co-star** (e.g. `D.outback.emu`) with its own big acting eyes (`smug`, `side`, `shock`, `laugh`, …). The running gag is the creature's calm smugness vs. the humans' panic.
- **Framing**: faces at screen y ≈ 900–1250; captions sit at `y: 0.77` so they never cover a face.
- **Cartoon SFX**: `slideUp`, `slideDown`, `boing`, `scamper`, `zip`, `gunburst` (toy-like, never realistic). Keep any violence off-screen and comic (muzzle flash, "DOR!" bursts; no one gets hit).


## 9. Framing rule: the subject goes in the centre (from the emu review) — 2D stories only; 3D stories use §18 (composition v3)
- Every shot aims at the **centre of the main subject**: use `ENG.focus(charOpts, 'face'|'bust'|'body')` (also `D.focus`) and `D.outback.focus(emuOpts)` as the shot's `x, y`. Groups/props: aim at the centre of the group's bounding box (head-top to feet, or prop + character together).
- Don't compensate for captions by pushing subjects up or down. Captions sit at `y: 0.77`, below the centre zone.
- Character-driven body shots: zoom ≥ 1.4 (the figure fills ~40% of the frame height); face takes 1.6–1.9.
- **QA**: `node tools/render.mjs --story <id> --scale 0.4 --guides --stills …` draws the centre cross, the centre zone (dashed: the subject should sit inside it) and the caption band. Check every scene before the full render.

## 10. Music: pre-made tracks (default from dance-id on)
- Library: `music/library.json` lists the downloaded Mixkit tracks (file, title, artist, bpm, tags, what each suits). License: Mixkit Stock Music Free License. YouTube and commercial use are OK with no attribution. Don't register the music in Content ID, and don't remix it into a music-only track.
- **House set (default, reuse across topics):** `S.music = { ...S.music, ...STYLE.music.curious }`. The presets are `curious` (595 Secret Garden, playful pizzicato, fits most stories), `mystery` (613 Sicilian Coffee, strange or eerie topics) and `bright` (506 Little Bells, upbeat). Only reach for a topic-specific track (e.g. medieval 466 in dance-id) when it really pays off.
- Custom: `S.music = { ...S.music, file: 'music/mixkit/<id>.mp3', start: 0, level: 0.55, duck: 0.5 }`. The track is normalised to −18 LUFS, loops with a crossfade, and `S.music.mood` sets the level per scene (`silent` cuts it, e.g. for a "music banned" gag with the `scratch` SFX).
- Target in the `[mix]` report: music ≈ −15 to −17 dB relative to the voice while speaking.
- New tracks: browse `https://mixkit.co/free-stock-music/<genre|mood/x|tag/x>/`. The mp3 is at `https://assets.mixkit.co/music/<id>/<id>.mp3`. Add it to `library.json`.


## 11. Hype mode: fast "ADHD" edit (default from 18 Nov, user request)
`S.hype = { ...STYLE.hype }` in every new story. The engine then:
- speeds the narration ×1.12 (ffmpeg atempo, pitch kept). Word timings and scene lengths scale with it, so `sc.wt()` sync stays correct.
- no jump cuts. `cuts` is off: the user rejected per-caption zoom jumps on 19 Nov, so the framing follows only the story's own shots.
- leaves the camera alone: **no per-word hits** (punch, kick, shake and flash are all 0) and **no handheld wobble** (wobble 0, user 19 Nov). The camera does only each scene's own `shots`. The user asked for this on 19 Nov ("gausah pake sentakan"); the energy lives in the characters.
- gives the characters a **face "take" only on *emphasised* words**: eyes ×1.38, head ×1.1 and jaw open, eased in over 0.12 s and out over about 0.45 s. There are no per-word pops (they read as twitching), no darting looks, no body bounce or sway and no arm gestures; all of that was user feedback on 19 Nov. Bodies and arms keep each scene's own acting (`ENG.act`); put emphasis `*asterisks*` on the words that deserve a reaction.
- applies the per-word pose layer to `D.char` and every pack co-star `D.<pack>.<fn>(ctx, o)` (eyes, head, look). Opt out per call with `hype: false`.
- shortens hops (0.28 s) and transitions (×0.6).

Tune per story by overriding keys, e.g. `S.hype = { ...STYLE.hype, chars: 1.3 }`. Motion blur is measured on the base camera, so the pulses don't add render cost.


## 12. Writing voice: relate & attack (current standard)
- Second person, always. The viewer is a character: "Coba kamu…", "Bayangin kamu…", "Kamu kira…? Salah.", "Mata kamu? Kebalik."
- Hook (0–2 s) = an instruction or accusation the viewer can physically feel, not a neutral statement.
- Keep poking: rhetorical jabs ("Kesel nggak?", "Masih mau nyobain?"), comparisons with their daily life, mild roasting.
- Re-hook every 6–8 s: "Tapi tunggu.", "Nah, ini gilanya.", "Coba tebak.", "Dan ini belum seberapa."
- Rhythm: short. Short. Then one long flowing line. Split key words for punch: "Dua. Kali. Lebih. Tajam."
- Numbers made tangible ("70 meter = setinggi gedung 20 lantai lebih").
- Ending = callback that jabs the viewer, or a comment-bait question. No moral lecture.
- Facts stay true; folklore is flagged ("ceritanya", "kabarnya").

## 13. Hooks: vary them, make them bite (current standard)
The first line decides everything. **Never reuse the same hook formula twice in a row**, and never more than once in any 5 consecutive videos. "Kamu kira…? Salah." and "Kamu aja masih… padahal…" are now burned: avoid them for the next videos. Log every hook in `HOOKS.md` (date, story, type, line) and check it before writing.

**Hook ideas (examples only, not a menu: the hook is free, it just has to fit the content and bite):**
1. **Visual shock / in medias res**: start in the middle of the craziest moment. "Laki-laki ini lagi ngelempar bayi dari atas menara. Dan ibunya… tepuk tangan."
2. **Impossible number**: one number that sounds wrong. "Satu gram. Harganya lebih mahal dari emas."
3. **Forbidden / secret**: "Ini foto yang dulu bisa bikin kamu dipenjara."
4. **Countdown / stakes**: "Kamu punya 12 menit sebelum laut ini naik 30 meter."
5. **Wrong-answer quiz**: ask, let them answer in their head, then flip it. "Hewan paling mematikan di Indonesia apa? Bukan buaya. Bukan ular."
6. **Physical instruction**: make them do something now. "Tahan napas. Sekarang. …Udah megap-megap? Anak ini baru mulai."
7. **POV / role play**: "POV: kamu pedagang Belanda, dan kamu baru sadar pala ini lebih mahal dari nyawa kamu."
8. **Single shocking statement, no "kamu"**: cold and flat. "Mereka sengaja bikin desa ini tenggelam."
9. **Mystery object**: "Benda ini ada di dapur kamu. Dulu, orang rela perang buat dapetinnya."
10. **Ending first**: reveal the result, then rewind. "Akhirnya, satu kota hilang dalam semalam. Mulainya? Dari satu kentongan."
11. **Contrast pair**: two images that shouldn't fit. "Pesawat tempur. Dan… ember."
12. **Personal threat / FOMO**: "Kalau kamu tinggal di pesisir, video ini bisa nyelametin nyawa kamu."

**Hook rules:**
- ≤ 2 s / ≤ 12 words for the first sentence. The picture in frame 1 must show the hook (not a wide establishing shot).
- Concrete nouns, no setup words ("Jadi gini", "Pernah denger…", "Tahukah kamu").
- Open a loop the viewer needs closed; pay it off late (≥ 60 % through), re-tease it in the middle.
- Second line escalates ("Dan itu bukan yang paling gila."), never explains.
- Second person stays in the body of the script, but the hook itself can be cold (types 1, 2, 3, 8, 10, 11).

**Self-check before VO (internal, don't list hooks to the user):** draft several hooks in different shapes, keep the one that fits this content best, would stop a stranger scrolling, differs from recent ones in `HOOKS.md`, and can be shown in frame 1. Vary the re-hooks and ending too: don't end three videos in a row with a question.


## 14. Overlay cards: "Glass" (house style since 2026-11-30)
All on-screen graphics use the kit helpers in `src/packs/c3d.js` — never hand-drawn boxes:
- `C3D.label(ctx, lt, 'Title Case', 'subtitle', { kicker: 'SPACED CAPS' })` — name / place / date card.
- `C3D.tag(ctx, cx, cy, 'Sentence case', accent, a)` — small pill with an accent dot.
- `C3D.card(ctx, lt, rows, { title, note })` — data card with thin rounded bars.
- `C3D.panel(ctx, x, y, w, h, { a })` + `C3D.kicker(...)` — container for any diagram; draw diagrams in a refined
  illustrative style (thin strokes, gradients, white hairlines) — no thick cartoon outlines or flat primary blocks.
Look: frosted dark glass (frame behind blurred + darkened), 2 px white 28% hairline, soft shadow, white Inter type,
accents gold `#ffd166`, red `#ff6b6b`, blue `#5ec8ff`, green `#7ae582`, pink `#ff8fc8`. Text in title / sentence case,
not ALL CAPS (only kickers are spaced caps). Keep cards out of the caption band and off faces.


## 15. Menghibur & absurd (house storytelling since 2026-12-02)
Facts stay exact; the *telling* is absurd and funny.
- **Personify** the subject: money that screams, a bacteria "bodyguard", the ground as "pemeran utama", a mosque whose "address" changed.
- **Ridiculous everyday comparisons** for every key mechanism: "dibelah dua kayak semangka", "nyedot air tanah kayak minum es teh pake sedotan", "spons cuci piring ditindih lemari", "kayak lift".
- **Deadpan tag line after a hard fact**: "Tanpa diskon, tanpa promo." · "Zonk." · "Pake T." · "Pas kamu udah punya cucu."
- **Genre switches** for a beat: prank, film horor, credits ("figuran" vs "pemeran utama"), paket kurir, grup WhatsApp keluarga.
- **A visual gag every 5–8 s**: a Glass gag card (`C3D.panel` + a drawn object: watermelon, phone chat, lift indicator, iced-tea glass, stamp "ZONK"/"DITUNDA"), a funny `say` bubble, comic SFX (boing, scratch, pop).
- **Ending**: a callback that jabs the viewer in an absurd way + a playful either/or comment question.
- Still: second person, re-hooks, short rhythm. Length now follows FORMAT_V3.md (35–50 s / 60–75 s).


## 16. Brainrot-absurd (house style for new videos from 2026-12-02)
Feels chaotic and "ngasal", but the topic and the facts are exact. Three layers:
**A. Exaggerated 3D scenes (staged in the set, not just cards).** Each video gets 4–6 impossible set pieces tied to a real mechanism:
giant props (scissors, banknote, straw, wardrobe, mosquito), wrong scale (a mosquito the size of a car carrying a parcel),
physics gags (a mosque bobbing like a boat, a city squeezed like a sponge, a floor-number sign over a sinking kampung),
crowds reacting over the top. Build them as reusable 3D gag props (src3d/gags.js, spawned from a scene's world()).
**B. Nyeleneh structure.** Use 3–5 of these per video:
- Fake cold open that snaps back: "Ini kambing. Kambing ini nggak ada hubungannya. Oke, masuk."
- Chapter cards: "BAB 1: Duit dibelah", "PLOT TWIST", "INTERMISI", "BAB TERAKHIR (beneran)".
- Narrator interrupts himself: "Bentar. Gue ulang. Lebih dramatis."
- Tangent that pays off later ("Ngomong-ngomong soal semangka…" → returns at the punchline).
- Fake ending halfway: "Tamat." (black card) "…Eh, belum."
- Escalation ladder: each beat bigger and dumber than the last, ending on the most absurd image.
- Meme-timed SFX on beats (thump, scratch, boing, whoosh), hard cuts on the joke word.
**C. Guard rails.** Every absurd beat must carry or set up a true fact; no invented quotes, numbers or events; real people
are not mocked (absurdity hits the situation, objects and the viewer). Second person; length and ending follow FORMAT_V3.md (loop back to the hook, no "tim A/B" closer).


## 17. Visual "rame" (reference look, user rule from 2026-12-02)
Target look = the user's reference short (doctor/chicken/beri-beri): busy, warm, layered, characters big.
- **Character proportion**: the speaking character fills ~50–60 % of frame height (knees/feet to head visible),
  placed on a third; camera 2.5–3.2 m away at 1.0–1.3 m height looking slightly up (look y ≈ 1.6–1.8), fov 55–58.
- **Three layers in every shot**: foreground props within 1–2 m of the lens (table crowded with bottles/books, baskets,
  cages, chickens — `W.prop()` + `src3d/rame.js`), the character in the middle, a detailed building/stalls behind,
  and sky in the top quarter (clouds, kites `R.kite`, birds).
- **Ground is never clean**: scattered straw/grains/leaves/pebbles around the action (`R.clutter`, r ≈ 3 m, n ≈ 900).
- **Information lives in the world**: signs, boards, chalkboards, labels on props (`R.papan`, `L5.board`) — Glass cards
  only for numbers/diagrams.
- **Light & air**: warm low sun with contrast (`W.light({ sun: 4.6, sunCol: '#ffcf8a', hemi: 0.45 })`), vivid grade
  (`W.grade({ sat: 1.3, warm: 0.14, vig: 0.32, lift: 0 })`), NO floating dust motes (removed 2026-12-03, they distract; `W.motes()` is a no-op), bloom ≈ 0.45, steam/smoke near stoves and lamps, hanging lamps glowing in interiors.
- **Interiors** count: labs, kitchens, wards, offices — ceiling beams, shelves of jars (`R.rakBotol`), arched windows.
- Calibration scene: `stories/zzlook-id.js` (render a still next to the reference before a new set goes into production).

## 18. Composition v3: headroom, thirds, lead room (3D, default from 2026-12-09)
Studied from cinematography practice (headroom, rule of thirds, lead/looking room, the eye line on the upper third,
standard crop points) and built into `KIT.shot` (`src3d/kit.js` `compose()`), used by `W.shot({ who, … })`.
- **Name the subject, not coordinates**: `W.shot({ t, who: 'kamu', size: 'fs', az })`; `who` can be an array (two-shot),
  `prop: key` adds a prop to the group, `toward: key | [x, z]` gives the subject something to look at.
- **Eye line on the upper third** of the picture band (safe frame 3–74 %); headroom is clamped (≥ 5 %, never a big
  empty sky over a close shot). Wide shots put the subject on the lower third instead, with room above.
- **Crop points for the bean rig** (head = 37 % of the figure, so they are wider than live action): cu 0.6 h, mcu 0.8 h,
  ms 1.05 h, fs 1.4 h, ws 3.2 h. Never cut at a joint: fs keeps the feet in.
- **Lead room**: a subject facing sideways (actor `dir`, or `toward`) sits on the third BEHIND its gaze, so the empty
  two-thirds is in front of the face; walkers get double. Facing the camera = centred.
- **Two subjects**: each toward its own third line; the frame widens to fit but never past 1.5× the asked size (close
  pairs stay tight instead of turning into a wide shot).
- **Default elevation by size**: ws 12°, fs 7°, ms 4°, mcu 2°, cu 1° (looking down a little; `low: true` = −6° hero).
- Camera helpers in the spec template (`gen/minggu2_helpers.txt`): `hm(W, cam, lt, sc, A, B, tm)` = hold A → one smooth
  move around `tm` → hold B; `hd(W, cam, lt, sc, A, A1)` = slow drift.
- Characters must face the camera's side (`dir` · camera direction > 0) or they show their back; for a dialogue, put
  the two on a line across the view (profile), not one behind the other.
- Boards: keep them small in tight shots (scale 0.6–0.8 or `font: 'bold 40–48px Arial'` for long text) and give every
  board a key that is unique per scene (props are cached by key across scenes).
- **QA**: `render.mjs --guides` draws the red safe frame and a yellow rule-of-thirds grid inside it; `--compose0`
  renders the old centred framing for a before/after.



## 19. Format v3 (user rule, 2026-12-17)
See `FORMAT_V3.md`: topic tests, 35–50 s / 60–75 s, answer at ≥ 65 %, loop ending, banned hook template, hook card + no fade on frame 0, set rotation, cover tag only when true, posting rules. It overrides any older length/ending rule in this guide.
