# HANDOFF 1/4 — Ringkasan & aturan tetap (Jurnal Idol Pop)

Per 1 Jan 2027. Repo: `anggara182/uniquestory`, branch kerja `claude/great-turing-qu1qea`.
Urutan baca: 01 → 02 → 03 → 04.

## Proyek
- Channel **Jurnal Idol Pop** (@jurnalidolpop). Konten: Shorts vertikal tentang kisah idol K-pop.
- Platform: Instagram (@jurnalidolpop), TikTok, YouTube, semuanya lewat Repliz.
- Format video:
  - 1080×1920, 24 fps, 35–50 detik, −14 LUFS.
  - Gaya "notebook sketch": doodle di kertas, caption tulisan tangan.
  - VO bahasa Indonesia.
- Brand assets ada di `brand/`: foto profil, banner, BIO.md.

## Aturan user (WAJIB)
1. **Balas pakai bahasa Indonesia.**
2. **Jangan generate atau pakai token apa pun, kecuali Claude dan ElevenLabs.** Tanpa Higgsfield, tanpa AI gambar/video. Semua visual digambar dengan kode.
3. **VO cukup 1 kali take.** Generate ulang hanya kalau take-nya rusak, misalnya nama salah ucap saat reveal.
4. **VO ElevenLabs:**
   - model v4, suara **Adrianleoh** `c7qhpQfip2KUutIXYbRI`, bahasa `id`, speed 1.05;
   - tempo dipercepat ×1,08 dan jeda di atas 0,3 detik dipangkas.
5. **Kirim naskah dulu, jangan langsung VO.** Kirim naskah, fakta, sumber, dan rencana visual, lalu tunggu user bilang **"gas"**.
6. **Fakta harus benar dan bisa dicek.** Minimal 2 sumber yang layak. Kalau sumbernya lemah, pakai "katanya" atau buang faktanya.
7. **Hindari kontroversi, rumor, pacaran, kesehatan, sengketa keluarga atau kontrak.**
8. **Tanpa kemiripan wajah asli dan tanpa logo.** Doodle generik saja; nama merek cukup ditulis tangan.
9. **Nama idol/grup disembunyikan sampai akhir.** Caption "Grupnya:" dipisah dari nama grup supaya nama baru muncul saat diucapkan.
10. **Cover disisipkan di frame pertama** (3 frame = 0,125 detik), lihat bagian 03.
11. **Setiap posting atau penjadwalan butuh OK eksplisit dari user.** Tanpa pengecualian.
12. **Jangan pernah commit key.** Key Repliz/ElevenLabs hanya ada di env var. Untuk curl, kirim lewat stdin (`-K -`).
13. **Komentar berisi username publik.** Folder `publish/comments/` di-gitignore, jangan di-commit.
14. **Pakai kata ganti "dia/mereka"** untuk orang yang gendernya tidak diketahui.
15. **Fokus K-pop saja.** Video cheetah dan topik lain tidak dipakai lagi.

## CTA penutup (semua video baru)
- **Narasi akhir:**
  > "Video ini dari request kalian. Mau idol kamu dibikinin juga? Follow dulu, terus tulis namanya di komen. Yang paling banyak, kita bikin duluan."
- **Halaman akhir:**
  - stiker "REQUEST DARI KALIAN ✓" berisi kutipan komentar asli, tanpa username;
  - tombol "FOLLOW +" yang berdenyut;
  - kolom komentar dengan kursor berkedip "nama idol kamu…";
  - papan "TERBANYAK = DULUAN" dengan gambar piala.
- **Caption posting:**
  ```
  <hook>

  Tebak siapa sebelum namanya dibuka! Follow @jurnalidolpop & tulis idol request kamu di komen 👇 yang terbanyak kita bikin duluan!

  #jurnalidolpop #kpop #kpopindonesia #faktakpop #<namagrup>
  ```
  Maksimal 5 hashtag, yang terakhir nama grup.

## Formula naskah
- **Hook kontras atau "kamu …?"** di 3 detik pertama.
- **Satu sudut cerita yang spesifik** (rekor, perjuangan, kebetulan), lengkap dengan tanggal dan angka.
- **85–110 kata** sebelum CTA, gaya ngobrol.
- **Angka ditulis dengan kata di teks TTS**, dan nama asing pakai ejaan fonetik. Contoh: "Kortis", "Beibi Monster", "Harts tu Harts", "Bilbord". Caption tetap pakai ejaan asli.
- **Setelah VO:** cek STT (ElevenLabs scribe_v1) untuk memastikan kata per kata cocok dengan naskah.
