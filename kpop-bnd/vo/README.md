# VO — BOYNEXTDOOR (one take, see ../README.md)
- Teks TTS (`raw/req.json`): angka ditulis sebagai kata, ejaan fonetik "Eni Song" dan "Boi Nekst Dor". Caption tetap pakai ejaan asli ("Any Song", 2023, 2024, BOYNEXTDOOR).
- `raw/full.mp3` = take asli. `raw/align.json` = alignment karakter. `raw/words_raw.json` = per kata.
- `words.json`: jeda >0,3 dtk dipangkas, lalu `atempo 1.08`.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0,3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah.
