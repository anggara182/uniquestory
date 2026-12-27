# VO — Chiquita (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`).
- Ejaan fonetis di teks TTS: angka ditulis kata ("tiga belas", "dua ribu dua puluh satu"), "Nakon Ratchasima", "Cikita", "Beibi Monster". Caption pakai ejaan asli (13, 2021, Nakhon Ratchasima, Chiquita, BABYMONSTER).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah (beda tanda baca saja; "13", "2021", "Nakhon Ratchasima", "Chiquita", "BABYMONSTER" terbaca benar).
