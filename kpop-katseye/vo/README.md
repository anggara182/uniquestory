# VO — KATSEYE (one take, see ../README.md)
- Teks TTS (`raw/req.json`): angka ditulis sebagai kata; ejaan fonetik "Swis", "Gremi", "Kets Ai". Caption tetap pakai ejaan asli (Swiss, Grammy, KATSEYE, 2023, 2024, 2026, 120.000).
- `raw/full.mp3` = take asli (ElevenLabs `eleven_v4`, Adrianleoh `c7qhpQfip2KUutIXYbRI`, speed 1.05, `language_code=id`). `raw/align.json` = alignment karakter. `raw/words_raw.json` = per kata.
- `words.json`: jeda >0,3 dtk dipangkas, lalu `atempo 1.08`.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0,3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah.
