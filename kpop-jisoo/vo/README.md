# VO — Jisoo (one take, see ../README.md)
- Teks TTS (`raw/req.json`): angka ditulis kata ("dua ribu enam belas", "dua ribu dua puluh tiga"), "Blekping" untuk BLACKPINK. Caption tetap ejaan asli.
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08` ≈ 44,1 dtk.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah.
