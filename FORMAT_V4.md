# FORMAT V4 "Aturan Nusantara" (2026-12-24)

Replaces FORMAT_V3 and the brainrot / hype / signboard rules for every NEW video. Status: **pilot** (`bungin-id`), numbers not in yet.
User ask: "evaluasi anything, overhaul anything from zero".

## Why (measured over 111 IG + 70 FB posts, `node tools/stats.mjs`)
- The only real hits were real Indonesian places with an odd rule: Kampung Naga 604k, Jawa–Bali without a bridge 81k, Simeulue 75k (FB). Foreign trivia kept people watching (40–55 %) but got no distribution. Exception: Timothy Dexter (70k IG, a person with an absurd life).
- FB views follow **average seconds watched** (Spearman 0.72), hardly the first 3–5 s (≈ 0) or the length (0.21). So: do not cut videos short, make every next shot worth staying for.
- FB median per era: 3D place stories 5,616; brainrot 668 (n = 3); v3 778 (n = 4). Correlation, small samples, and FB also lost its token on 1 Dec, so treat this as the best bet, not proof.
- December videos had one character in one place with boards telling the story. The hits change place all the time and SHOW the thing.

## Topic test (all four)
1. A real, checkable place / people / rule in Indonesia. 2. One sentence makes a friend say "hah, masa?". 3. Viewers can argue about it or tag someone from there. 4. It can be shown in 10+ different pictures without a single board.
Made: Bungin, Kampung Pulo, Penglipuran, Golan–Mirah, Kasuran, Sade, Tenganan, Kudus, Ciptagelar. Ideas left (facts still to be checked): Trunyan, Baduy Dalam, Wae Rebo, Ma'nene Toraja, Pasola, Kampung Pitu Nglanggeran.
First results: Kampung Pulo FB 68,665 views after ~17 h, 40.3 s average watch (3D stories on FB used to have a median of 5,616).

## Story (60–85 s, ~190 words)
rule that sounds impossible (0–4 s) → where it is → how big / how crowded → where it came from → how the rule works, step by step → what it does to the place (the WOW shot, ~55 %) → the funny side effect → "kenapa nggak pindah?" → what is different today (honest) → compare with the viewer's own life → last line that flows back into the first.
- Calm, clear, dry humour. No fake openings, chapter cards, "tunggu dulu", moral, or shouting.
- Say what changed. An old custom told as if it still runs unchanged is a factual error; people from there will comment.
- Write the sources in the story file header. A claim without a source you could open is left out.
- Respect: jokes hit the situation, never the people.

## Picture
- New renderer `ink/` (below). One idea per shot, a new shot every 2–5 s, 15+ shots, at least 6 clearly different places / scales (close, lane, aerial, underwater, past…).
- The thing is shown happening. Text in the picture only for names, numbers and signs that would exist there. No floating boards, no hook card.
- Camera: hold → one move → hold, eye height, or a real aerial. Subject in the top 74 %.
- Captions `mode: 'phrase'`: ≤ 6 words, max 2 lines, spoken word gold.

## Ink engine
Story: `S.world3d = { engine: 'ink', world: '<name>' }` → `ink/worlds/<name>.js` exports `make(scene)` → `{ places, scenes }`, one function `(W, t, sc)` per scene id. Reference: `ink/worlds/bungin.js` + `stories/bungin-id.js`.
- `ink/kit.js`: `ink(col, { map, line, basic })` material, painted textures (`planks`, `roofTex`, `blotch`), `box/cyl/build/many/M`, outlines + depth of field + grade. Several times faster than `src3d` (a 75 s video renders in minutes, not ~45).
- `ink/cast.js`: `person`, `goat`, `fish`. Looks (hair, songket / kotak / bunga patterns, sarong) and poses (eyes, mouth, brow, hand targets, walk, sit, swim, `front` for a held object). Animated on twos.
- `ink/runtime.js` per frame: `W.show(places…)`, `W.at`, `W.put(id, painter, look, pose, pos, { h })`, `W.text` (titles ≥ 1.2 m always fit the frame), `W.cam(t, [[t, pos, look]…])`, `W.dolly(k)` before `cam` (default 1.4), `W.dof(range)`, `W.span(m)` shadow area, `W.fog(a, b)`, `W.light`, `W.splash/puff/confetti`.
- Pitfalls: after painting a pattern inside a clip, rebuild the outline path before `stroke`; portrait frames are ~22° wide, so stage people within ±1 m and in depth; `sc.wt('8,5')` is written `sc.wt('85')`.
- **Village kit `ink/desa.js`** (`const D = desa(scene)`): houses `rumah({...})`, a whole street `D.kampung(name, cx, [houses], {...})`, indoor `D.ruang` + `D.dalam(W)`, light `D.siang/sore`, `D.di(W, cx, ...places)`, passers-by `D.lalu`, signs, held objects `H.*`, faces and gestures. A new episode is only its own props + scene functions; start from `ink/worlds/ciptagelar.js`. Stages need |x| < 350 (indoor rooms may be further out).
- Story files use `STYLE.aturan` for the shared settings. Aerial titles: check they do not overlap (first ≈ y 14 z −14, second ≈ y 6–8 z −9…−13).
- Renders: append ids to `out/queue-ink.list` while `scripts/queue-ink.sh` runs in the background (~8–10 min per episode); then `scripts/inkqc.sh <id>` (size, length, loudness, decode, contact sheet, copy to the delivery folder).
- QA: `scripts/inksheet.sh <id> 0.25 <times> out.jpg` (14 stills in ~10 s), then a contact sheet of the finished video.

## After posting
`node tools/stats.mjs` on day 2 and day 7. Decide per series after 5 videos, on **FB average seconds watched** and IG shares + saves, never on one video. It also warns when an account has posted nothing for 3 days (that is how 2–15 Dec went unnoticed).
