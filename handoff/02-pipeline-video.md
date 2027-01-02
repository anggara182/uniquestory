# HANDOFF 2/4 — Pipeline pembuatan video

## GAYA STANDAR MULAI 2 JAN 2027: "buku catatan pop-up 3D" (keputusan user)
- Template: `kpop-skz9-3d2/` (v3). Semua video BARU pakai gaya ini.
- Isinya: meja kayu dengan lampu hangat dan halaman kertas 3D (three.js, WebGL SwiftShader di renderer). Tiap halaman punya pop-up kardus (papan, album, podium, stempel, pita reveal, kartu CTA). Figur berupa standee kertas doodle, perpindahan pakai motion blur.
- Aturan revisi user:
  - Bayangan TIPIS dan lembut (±setengah dari default), area bayangan tetap terang.
  - Kartu solid dan tidak tembus pandang.
  - Confetti dan serpihan tanpa bayangan.
- Detail layout:
  - Frame 0 langsung penuh, tidak ada halaman kosong.
  - Confetti tidak menutup nama.
  - Caption tidak menutupi figur.
  - Barisan figur tidak mepet ke tepi.
- Render ±7 menit per video (2D ±5 menit). Naskah, VO, caption, CTA, cover, dan final sama seperti sebelumnya.

## Ketergantungan di luar repo
- Pipeline ini butuh **library Lemo-Opuscar** di `/root/lemo-opuscar` (bisa diganti lewat env `LIB`).
  - Kalau sesi baru tidak punya library ini, install ulang skill-nya dari https://lemomo-ai.github.io/lemo-opuscar/ (dipasang global).
- Yang dipakai dari library:
  - `core/render/events.mjs` dan `core/render/video.mjs` (Chromium headless)
  - `.venv/bin/python` untuk `mix.py`
- ffmpeg dan Node harus tersedia.

## Struktur satu video: `kpop-<id>/`
```
build.sh        events → frames → mix → master → video-sketch.mp4
mix.py          musik + SFX + VO
master.sh       loudnorm −14 LUFS (tambah limiter kalau peak > −1 dBTP)
README.md       naskah, fakta, sumber
sketch/index.html   halaman & animasi (BUILD / SC / EV)
sketch/fonts, sketch/glyphs.json
sketch/vo.js    dibuat otomatis oleh vo/cues.py
vo/prep.py      siapkan teks TTS fonetik
vo/cues.py      words.json → sketch/vo.js (timing caption & event)
vo/words.json   [{w,t0,t1}] timestamp per kata
vo/raw/         mp3 + transcript asli ElevenLabs
video-sketch.mp4    hasil (tanpa cover)
```
Template terbaru yang paling lengkap: `kpop-ana/`, `kpop-txt/`, `kpop-exo/`, `kpop-yeon/`.

## Langkah membuat video baru
1. **Riset** fakta (WebSearch, minimal 2 sumber), tulis naskah, lalu kirim ke user. Tunggu "gas".
2. **Salin template:** `cp -r` file `build.sh`, `mix.py`, `master.sh`, `.gitignore`, `sketch/{fonts,glyphs.json,index.html}`, dan `vo/{prep.py,cues.py,README.md}` dari video terbaru ke `kpop-<id>/`.
3. **Generate VO** di ElevenLabs (`creative_generate_speech`): 1 take utuh naskah + CTA, v4, Adrianleoh, speed 1.05, language id.
4. **Potong jeda** di atas 0,3 detik, lalu tempo ×1,08. **Transkrip** pakai `creative_transcribe_audio` (scribe_v1) dan simpan hasilnya di `vo/words.json`.
5. **Cek STT:** cocokkan kata per kata dengan naskah.
6. **Jalankan** `python3 vo/cues.py` → `sketch/vo.js`. Gambar tiap halaman di `sketch/index.html`, lalu sinkronkan animasinya ke kata.
7. **Build:**
   ```bash
   WK=2 sh build.sh sketch
   ```
   - Satu video butuh ±8–15 menit.
   - Maksimal 3–4 build paralel di mesin 4 CPU.
8. **QA:**
   - Bikin contact sheet (still tiap halaman) dan cek tabrakan teks.
   - Caption tidak boleh menutupi wajah.
   - Nama baru muncul saat reveal.
   - Loudness ±−14 LUFS, peak ≤ −1 dBTP.
9. **Cover dan final:** lihat bagian 03.

## Cek cepat
```bash
ffprobe -v error -show_entries format=duration -of csv=p=0 publish/final/kpop-<id>.mp4
```
```bash
ffmpeg -nostats -i publish/final/kpop-<id>.mp4 -af ebur128 -f null - 2>&1 | grep ' I:'
```

## Kerja paralel
- Build dijalankan oleh subagent fork, 3–4 sekaligus, di background.
- Subagent **tidak** commit, posting, atau membuat cover.
- Sesi utama yang menangani cover, final, commit, push, dan kirim file ke user.

## Masalah yang pernah terjadi
- **Frame cover sedang transisi atau belum tergambar penuh.** Cek dulu frame-nya, lalu pilih detik lain.
- **Nama tampil sebelum diucapkan** (James, Ahyeon). Sekarang "Grupnya:" selalu dipisah dari nama.
- **Nama grup salah ucap di take VO pertama** (Haeun, "UNCHILD"). Diatasi dengan ejaan fonetik "An-child", lalu generate ulang satu kali.
- **Peak > −1 dBTP.** Pasang limiter setelah loudnorm. Langkahnya tercatat di `vo/README.md` masing-masing video.
