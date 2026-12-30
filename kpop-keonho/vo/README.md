# VO — Keonho (CORTIS) (one take, see ../README.md)
- Teks TTS (`raw/req.json`): angka ditulis kata ("lima", "sembilan", "dua ribu dua puluh lima"), "Bi-Ti-Es", "Kortis". Caption tetap ejaan asli (5, 9, 2025, BTS, CORTIS).
- `raw/full.mp3` take asli (ElevenLabs v4, Adrianleoh, speed 1.05), `raw/align.json` alignment karakter, `raw/words_raw.json` kata.
- `words.json`: jeda >0,3 dtk dipangkas, lalu `atempo 1.08`.
- `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0,3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah.
