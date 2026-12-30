# VO — Juun
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`), endpoint with-timestamps.
- Ejaan fonetis di teks TTS: "Saiko", "Ju-un", "Harts tu Harts", angka ditulis kata. Caption pakai ejaan asli ("Psycho", "Juun", "Hearts2Hearts", "2025").
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. "Dia..." dan "Juun." dipisah jadi dua caption supaya nama muncul pas diucapkan.
- Cek STT (scribe_v1): cocok kata per kata ("Psycho", "Red Velvet", "2025", "Juun", "Hearts2Hearts" terbaca benar).
- Mix dilewatkan alimiter (limit 0.5) sebelum master supaya peak ≤ −1 dBTP; kalau build ulang, ulangi langkah ini.
