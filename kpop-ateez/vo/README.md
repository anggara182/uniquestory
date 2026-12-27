# VO — ATEEZ (one take, see ../README.md)
- Teks TTS (`raw/req.json`): angka ditulis kata ("dua ribu delapan belas" …), fonetik "Bilbord", "Eitiz". Caption tetap ejaan asli (2018, Billboard 200, ATEEZ).
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas, lalu `atempo 1.08` ≈ 41,2 dtk.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah.
