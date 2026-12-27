# VO — Stella
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`).
- Ejaan fonetis di teks TTS: "Rud" (RUDE!), "Vankuver", "Stela", "Harts tu Harts", angka ditulis kata. Caption pakai ejaan asli.
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`.
- Cek STT (scribe_v1): cocok kata per kata ("Rude", "Vancouver", "Stella", "Hearts2Hearts", "2007", "2025" terbaca benar).
