# VO — Stray Kids (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`), endpoint with-timestamps.
- Ejaan fonetis di teks TTS: angka ditulis kata, "Bilbord", "De Bitels", "De Roling Stons", "Strei Kids". Caption pakai ejaan asli (Billboard 200, The Beatles, The Rolling Stones, Stray Kids, 2022, 2026, 100, 9).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah ("100", "2022", "Billboard 200", "2026", "The Beatles", "The Rolling Stones", "Stray Kids" terbaca benar).
