# VO — NCT (one take, see ../README.md)
- `raw/req.json` teks TTS (angka ditulis sebagai kata, "En-Si-Ti"), `raw/full.mp3` take asli, `raw/align.json`, `raw/words_raw.json`.
- `words.json`: jeda >0.3 dtk dipangkas (sisa 0.15 dtk), lalu `atempo 1.08` ≈ 36,0 dtk.
- `python3 vo/cues.py` → `sketch/vo.js` (caption memakai angka & ejaan asli). Waktu film = waktu VO + 0.3.
- STT (scribe_v1) cocok dengan naskah.
