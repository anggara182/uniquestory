# VO — A-na
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`), endpoint with-timestamps.
- Ejaan fonetis di teks TTS: "Em-Si", "Syo Myusik Kor", "mik", "Ti-Dabel-Yu-Es", "Harts tu Harts", angka ditulis kata. Caption pakai ejaan asli.
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`.
- Cek STT (scribe_v1): cocok kata per kata (MC, 2025, Show! Music Core, 16, TWS, 1 Maret 2025, Mei 2026, Hearts2Hearts); "dia" sekali terbaca "Bia", "A-na" terbaca "Ana" (pelafalan benar).
- Master: build.sh lalu peak −0,9 dBFS → master ulang dengan `alimiter=limit=0.82` setelah loudnorm → −14,1 LUFS, peak −1,3 dBFS.
