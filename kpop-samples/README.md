# Sampel gaya K-pop: Gangnam Style

Tiga contoh gambar vertikal 1080×1920. Semuanya digambar dengan kode (Canvas 2D), tanpa generate gambar.

- `halftone/`: Halftone Dossier
- `pixel/`: Pixel RPG. Resolusi asli 180×320, diperbesar ×6. Font piksel diambil dari demo Lemo-Opuscar.
- `sketch/`: Sketchnote ("buku catatan"). Helper pena dan marker serta `glyphs.json` diambil dari demo Lemo-Opuscar.

## Video 15 detik
`video-halftone.mp4`, `video-pixel.mp4` dan `video-sketch.mp4` (buku catatan versi berwarna). Ukuran 1080×1920, 24 fps, −14 LUFS, tanpa VO.
Musik dan SFX disintesis dengan numpy di `mix.py` (progresi dan hook orisinal; gaya: electro, chiptune, pop).
Build: `sh build.sh <halftone|pixel|sketch>` (butuh library Lemo-Opuscar di `$LIB`).

## Versi VO (±38 detik)
`video-halftone.mp4` dan `video-sketch.mp4` sekarang versi dengan VO (ElevenLabs v4, suara Adrianleoh, satu take; lihat `vo/README`).
Masing-masing 15 adegan yang dipotong tepat di kata narasi (ganti adegan tiap ±2–3 s, transisi 0,2–0,3 s).
Halftone: "berkas bukti" 1–15 dengan whip pan. Sketch: 15 halaman di atas meja, kamera melompat antar halaman.
`video-pixel.mp4` tetap sampel 15 detik tanpa VO.

Render gambar diam: `node shoot.mjs <halftone|pixel|sketch>` → `<dir>/sample.png`.

Font dari npm @fontsource (OFL): Archivo Black, Bagel Fat One, JetBrains Mono, Kalam, Patrick Hand.
