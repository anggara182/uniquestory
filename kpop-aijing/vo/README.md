# VO — Aijing (one take, see ../README.md)
- Teks TTS (`raw/req.json`) memakai ejaan fonetis: angka ditulis kata, "Bo-A", "Ai-jing", "Ei-tu-O Lait". Caption tetap ejaan asli (2013, 13, 2026, 29, BoA, Aijing, A2O LITE).
- `raw/full.mp3` take asli, `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk tiap sisi), lalu `atempo 1.08`.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah.
