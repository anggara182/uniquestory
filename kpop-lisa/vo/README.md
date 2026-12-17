VO kisah Lisa: satu take ElevenLabs `eleven_v4`, suara Adrianleoh (`c7qhpQfip2KUutIXYbRI`), speed 1.05, `language_code=id` (`raw/req.json`).
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08` (waktu ÷ 1.08) ≈ 45.2 dtk.
- `python3 vo/cues.py` (dari folder kpop-lisa) → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit.
