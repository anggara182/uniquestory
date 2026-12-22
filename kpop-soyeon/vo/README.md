VO kisah Soyeon (Hearts2Hearts): satu take ElevenLabs `eleven_v4`, suara Adrianleoh (`c7qhpQfip2KUutIXYbRI`), speed 1.05, `language_code=id` (`raw/req.json`).
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08` (waktu ÷ 1.08) ≈ 40,6 dtk.
- `python3 vo/cues.py` (dari folder kpop-Soyeon) → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit.
- `vo/prep.py`: dari `raw/resp.json` (respons API with-timestamps) → full.mp3, align.json, words_raw.json, words.json, vo.wav.
Catatan: teks TTS menulis (G)I-DLE sebagai "Ji-aidel" dan i-dle sebagai "aidel" agar pelafalan benar; caption di layar memakai ejaan asli (dipetakan di cues.py).
