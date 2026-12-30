# VO — aespa (one take, see ../README.md)
- Teks TTS (`raw/req.json`): angka ditulis sebagai kata, dengan ejaan fonetik "Espa", "Blek Mamba", "Melon Myusik Awords". Caption tetap pakai ejaan asli (aespa, Black Mamba, Melon Music Awards, 2020, 2024).
- `raw/full.mp3` adalah take asli. `raw/align.json` berisi alignment per karakter, `raw/words_raw.json` per kata.
- `words.json`: jeda di atas 0,3 dtk dipangkas, lalu tempo dinaikkan dengan `atempo 1.08`.
- `python3 vo/cues.py` menghasilkan `sketch/vo.js`. Waktu film = waktu VO + 0,3 dtk.
- STT (scribe_v1) cocok kata per kata dengan naskah, termasuk "aespa", "Black Mamba", "Melon Music Awards", dan semua angka.
