# VO — Ahyeon (one take, see ../README.md)
- Teks TTS (`raw/req.json`) memakai ejaan fonetis: angka ditulis kata ("dua ribu dua puluh tiga", "tujuh", "enam"), "A-hyon", "Beibi Monster". Caption tetap ejaan asli (7, 6, 2023, Ahyeon, BABYMONSTER).
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08` (waktu ÷ 1.08) ≈ 46,4 dtk.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah (beda tanda baca saja; "enggak" untuk "nggak").
