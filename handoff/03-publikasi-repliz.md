# HANDOFF 3/4 — Cover, final, publikasi (Repliz)

## Cover
```bash
node publish/covers/render.mjs kpop-<id> "Judul *bagian highlight*" <detik> "cy0=200&ch=1100"
```
- Hasilnya `publish/covers/kpop-<id>.jpg`. Isinya frame dari video, judul, tombol "TEBAK SIAPA?", dan @jurnalidolpop.
- Simpan parameternya di `publish/covers/params.json` dengan format `[judul, detik, params]`.
- Cek hasilnya dengan mengecilkan gambar ke 300×534 lalu dilihat.
- Aturan judul: maksimal 2 baris, tidak menabrak gambar, dan tidak boleh membocorkan nama.

## Final (cover disisipkan di awal)
```bash
sh publish/withcover.sh kpop-<id>
```
Hasilnya `publish/final/kpop-<id>.mp4`: 3 frame cover di depan, audio mundur 125 ms. Folder `final/` di-gitignore.

## Repliz (API publik)
- Base URL: `https://api.repliz.com/public`
- Basic auth pakai env `REPLIZ_ACCESS_KEY` / `REPLIZ_SECRET_KEY`, dikirim lewat curl `-K -` (stdin). Key tidak boleh muncul di argv atau log.
- ID akun:
  - Instagram: `6b2a45cecb2cc1a650791fd9`
  - TikTok: `6b2a45dfcb2cc1a650792059`
  - YouTube: `6b2a4606cb2cc1a650792139`
- Endpoint yang dipakai:
  - `/schedule` dan `/schedule/:id`
  - `/comment?page&limit(≤100)&accountIds=<id>`
  - `/storage/file?page&limit`
  - `/me`
- Tidak ada endpoint analitik. Retensi dicek manual di YouTube Studio, TikTok, dan IG Insights.
- Kalau storage penuh, API mengembalikan 402. Per 1 Jan terpakai ±10,2 GB dari 731 file (paket Gold).

## Tool
- `publish/kpop-posts.json`: peta `accounts` dan `posts[]` berisi `{id, file, at, title, caption, ytTags}`.
  - `kpop-v` punya `manualPlatforms:['instagram']`, artinya versi IG diposting manual oleh user.
- Cek rencana tanpa memposting:
  ```bash
  node publish/idol.mjs list
  ```
  ```bash
  node publish/idol.mjs post --only kpop-a,kpop-b --dry
  ```
- Posting sungguhan (unggah lalu jadwalkan ke 3 platform):
  ```bash
  node publish/idol.mjs post --only kpop-a,kpop-b
  ```
  Prosesnya sekitar 25 detik per video.
- `publish/state/<id>.json` mencatat upload dan `done[platform] = {id, at}`. Jadwal yang waktunya sudah lewat otomatis dilewati.
- Detail per platform:
  - YouTube: judul `"<title> #shorts"`, publik, tags, customThumbnail.
  - IG: reel, share ke feed.
  - TikTok: judul dikosongkan.
- Pindah atau hapus jadwal:
  ```bash
  node tools/repliz.mjs move <scheduleId> --at <iso>
  ```
  ```bash
  node tools/repliz.mjs remove <scheduleId>
  ```
- Ambil komentar:
  ```bash
  node publish/comments.mjs
  ```
  Hasilnya ke `publish/comments/all.json` (gitignored). Bisa ditambah `--since <iso>`.
- Thumbnail kustom YouTube gagal ("permissions"). Penyebabnya channel belum verifikasi nomor HP di youtube.com/verify. Ini harus dilakukan user sendiri.

## Jadwal posting
- 3 kali sehari: **11:30 / 16:30 / 19:30 WIB**. Tiap video diposting ke IG, TikTok, dan YouTube.
- Hitung request: satu orang dihitung satu.
  - Jangan hitung tebakan untuk idol di video itu sendiri, obrolan fans, atau komentar "first".
  - Waspadai satu akun yang spam request di banyak video.

## Tugas terjadwal yang aktif
- **Minggu 3 Jan 2027, 09:00 WIB** (`trig_01BrLZvccoaZ7ta6b2EzPA76`):
  1. Rekap komentar semua kanal, pisahkan yang sudah dibuat dan yang perlu dibuat.
  2. Usulkan jadwal Senin 4 Jan berdasarkan request.
  3. Tunggu OK user sebelum menjadwalkan.
- Kalau sesi ini hilang, jalankan langkah yang sama secara manual.
