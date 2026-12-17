# Sampel gaya K-pop: Gangnam Style

Tiga contoh gambar vertikal 1080×1920. Semuanya digambar dengan kode (Canvas 2D), tanpa generate gambar.

- `halftone/`: Halftone Dossier
- `pixel/`: Pixel RPG. Resolusi asli 180×320, diperbesar ×6. Font piksel diambil dari demo Lemo-Opuscar.
- `sketch/`: Sketchnote ("buku catatan"). Helper pena dan marker serta `glyphs.json` diambil dari demo Lemo-Opuscar.

## Video 15 detik
`video-halftone.mp4`, `video-pixel.mp4` dan `video-sketch.mp4` (buku catatan versi berwarna). Ukuran 1080×1920, 24 fps, −14 LUFS, tanpa VO.
Musik dan SFX disintesis dengan numpy di `mix.py` (progresi dan hook orisinal; gaya: electro, chiptune, pop).
Build: `sh build.sh <halftone|pixel|sketch>` (butuh library Lemo-Opuscar di `$LIB`).

## Versi 3: kisah PSY (±54 detik)
`video-halftone.mp4` dan `video-sketch.mp4` sekarang memakai rumus video kisah idol yang trending (lihat `riset/CATATAN.md`):
tokohnya disembunyikan sampai reveal "Pria itu PSY", ada rintangan bertahap dengan detail spesifik, callback "dulu… sekarang…", dan ditutup ajakan komen.
VO dari ElevenLabs v4 (suara Adrianleoh, satu take, ±2,4 kata/detik; lihat `vo/README`). Ada 24 adegan, masing-masing dipotong tepat di kata narasi.
Fakta dan sumbernya: Wikipedia (Psy, Lee Ju-sun, Psy from the Psycho World!), Korea Times (2007, 2009, 2013), Harvard Gazette, dan NME.
Versi sebelumnya (fakta Gangnam Style, 36 detik) bisa diambil dari riwayat git.
`video-pixel.mp4` tetap sampel 15 detik tanpa VO.

Render gambar diam: `node shoot.mjs <halftone|pixel|sketch>` → `<dir>/sample.png`.

Font dari npm @fontsource (OFL): Archivo Black, Bagel Fat One, JetBrains Mono, Kalam, Patrick Hand.
