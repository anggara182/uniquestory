# VO — Wonhee (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`, endpoint with-timestamps).
- Ejaan fonetis di teks TTS: angka ditulis kata, "Wonhi", "Ilit". Caption pakai ejaan asli (Wonhee, ILLIT, 2023, 2024).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah ("2023", "1 September", "2024", "Wonhee", "ILLIT" terbaca benar).
