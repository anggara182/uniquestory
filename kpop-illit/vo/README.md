# VO — ILLIT Magnetic (one take, see ../README.md)
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08` (waktu ÷ 1.08) ≈ 36,4 dtk.
- `python3 vo/cues.py` (dari folder kpop-IU) → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit.
- `vo/prep.py`: dari `raw/resp.json` (respons API with-timestamps) → full.mp3, align.json, words_raw.json, words.json, vo.wav.
