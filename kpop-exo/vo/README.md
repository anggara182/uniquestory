# VO — EXO (one take, see ../README.md)
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05 — SATU take (`raw/req.json`, endpoint with-timestamps).
- Ejaan fonetis di teks TTS: angka ditulis kata, "Ekso". Caption pakai ejaan asli (EXO, 2001, 2012, 2013, 2026, 12, 1 juta).
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`. Waktu film = waktu VO + 0.3.
- Setelah `build.sh`: mix dilewatkan limiter lalu master ulang (peak −1,0 dBFS):
  `ffmpeg -i sketch/out/mix.wav -af "volume=-4dB,alimiter=limit=0.6:attack=2:release=50:level=false,volume=4dB" …` → `sh master.sh …` → encode `video-sketch.mp4`.
- `vo.wav` tidak di-commit. STT (scribe_v1) cocok kata per kata dengan naskah ("2001", "12", "2012", "2013", "1 juta", "2026", "EXO" terbaca benar).
