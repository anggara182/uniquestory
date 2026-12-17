VO kisah V: satu take ElevenLabs `eleven_v4`, suara Adrianleoh (`c7qhpQfip2KUutIXYbRI`), speed 1.05, `language_code=id`.
- `raw/full.mp3` take asli (55.3 dtk), `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08` (waktu ÷ 1.08) ≈ 48.9 dtk.
- `python3 cues.py` → `../sketch/vo.js` (VOW, CUES, wt()). Waktu film = waktu VO + 0.3.
- `vo.wav` (hasil potong + tempo) tidak di-commit.
