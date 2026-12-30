# VO — Ye-on
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`), endpoint with-timestamps.
- Ejaan fonetis di teks TTS: "Yeon", "Harts tu Harts", "Teyon", "Gerls Jenereisyen", angka ditulis kata. Caption pakai ejaan asli.
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`.
- Cek STT (scribe_v1): cocok kata per kata ("90-an", "2000-an", "2010", "2025", "14", "2010-an", "Taeyeon", "Girls' Generation", "Hearts2Hearts" terbaca benar).
