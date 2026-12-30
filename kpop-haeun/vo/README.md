# VO — Haeun
- ElevenLabs `eleven_v4`, voice Adrianleoh `c7qhpQfip2KUutIXYbRI`, `language_code=id`, speed 1.05, endpoint with-timestamps — SATU take dipakai (`raw/req.json`).
- Take pertama (`raw/take1/`, ejaan "An-caild") membaca nama grup "an-KAILD" (STT: "UNKEILED") → nama grup salah ucap di reveal, jadi di-generate ulang SEKALI dengan "An-child" (STT: "NCHild" = an-chaild). Take kedua dipakai utuh, tanpa sambungan.
- Ejaan fonetis di teks TTS: "Beibi Hyuna", "Melon Myusik Awords", "Ha-eun", "An-child", angka ditulis kata. Caption pakai ejaan asli.
- `python3 vo/prep.py` (potong jeda >0,3 dtk, atempo 1.08) → `words.json`, `vo.wav`; `python3 vo/cues.py` → `sketch/vo.js`.
- Cek STT (scribe_v1): cocok kata per kata ("2013", "Baby Hyuna", "YouTube", "5 juta", "Melon Music Awards", "21 April 2026", "Haeun"); "UNCHILD" terbaca "NCHild".
