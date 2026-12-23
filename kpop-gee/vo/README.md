# VO — Girls' Generation "Gee" (one take, see ../README.md)
- `raw/req.json` request text (phonetic names), `raw/full.mp3` original take, `raw/align.json` character alignment, `raw/words_raw.json` words.
- `words.json`: pauses > 0.3 s trimmed (0.15 s kept each side), then `atempo 1.08` (times ÷ 1.08).
- `python3 vo/cues.py` → `sketch/vo.js`. Film time = VO time + 0.3.
- `vo.wav` is not committed.
