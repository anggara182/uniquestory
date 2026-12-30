# VO — Pharita (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`).
- Ejaan fonetis di teks TTS: angka ditulis kata ("seribu dua ratus dua puluh enam", "dua ribu dua puluh tiga"), "Parita", "Beibi Monster". Caption pakai ejaan asli (1.226, 2023, Pharita, BABYMONSTER).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah (beda tanda baca saja; "1.226", "2023", "Pharita", "BABYMONSTER" terbaca benar).
- Mix dilewatkan alimiter sebelum master (true peak −1,1 dBTP).
