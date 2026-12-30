# VO — TXT (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`, endpoint with-timestamps).
- Ejaan fonetis di teks TTS: angka ditulis kata, "Lolapalusa", "Syikago", "Bilbord", "hedlainer", "Ti-Eks-Ti". Caption pakai ejaan asli (Lollapalooza, Chicago, Billboard 200, headliner, TXT, 140, 2019…2025).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- STT (scribe_v1) cocok kata per kata dengan naskah ("140", "2019", "2022", "Lollapalooza", "Chicago", "Billboard 200", "headliner", "2025", "TXT" terbaca benar).
