# VO — Juhoon (CORTIS) (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`, endpoint with-timestamps).
- Teks TTS: angka ditulis kata ("dua ribu dua puluh lima"), "Juhun", "Kortis". Caption tetap ejaan asli (1, 3, 2025, Juhoon, CORTIS).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0,3.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah ("2025", "Juhoon", "CORTIS" terbaca benar).
