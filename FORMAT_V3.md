> Superseded by FORMAT_V4.md (2026-12-24). Kept for older stories.

# FORMAT_V3.md: format konten baru (aturan user, 2026-12-17)

Kenapa: views mentok di bawah 10k. Hasil evaluasi: (1) cuma tayang di FB + IG, (2) topiknya fakta yang udah
sering diulang, (3) durasi 71–95 s padahal jawabannya keluar di detik 3, (4) frame pertama lemah (fade dari hitam,
wide shot kampung, belum ada teks hook) + hook pakai template yang sama, (5) semua video keliatan sama
(set sama, penutup "tim A/B"). Aturan di bawah **mengalahkan** aturan lama yang bentrok (durasi ~90 s, template 90 detik,
penutup comment-bait wajib). Gaya lain (3D rame, figuran, brainrot, relate & attack, ElevenLabs VO) tetap.

## 1. Topik: lolos 3 tes atau buang
1. **Tes grup WA**: "Bakal ada yang ngirim video ini ke grup/temen sambil bilang 'eh liat'?" Kalau nggak, buang.
   Sends per reach itu sinyal terkuat buat nembus ke non-follower.
2. **Tes udah-pernah-denger**: cari topiknya di TikTok/YouTube pakai bahasa Indonesia. Kalau udah ada video
   ber-angle sama dengan views besar, cari angle lain atau buang. Fakta "trivia sejuta umat" (Wi-Fi bukan singkatan,
   jam 10.10, lubang tutup pulpen, wortel propaganda, Bluetooth raja Viking, kantong kecil jeans, OK, lagu ultah)
   nggak dipakai lagi.
3. **Tes taruhan**: harus ada minimal satu dari: uang, nyawa/bahaya, hukum/skandal, ketidakadilan, angka yang bikin
   kaget, atau sesuatu yang bisa didebatin di komen.

Prioritas: cerita Indonesia/Asia Tenggara yang jarang dibahas, kejadian nyata dengan tokoh dan konflik, "ternyata
pemerintah/perusahaan pernah…", hal sehari-hari yang ternyata berbahaya atau ilegal di tempat lain.
Satu minggu = campuran: 3 cerita (tokoh + konflik), 2 sains/badan, 2 asal-usul. Fakta tetap harus bener dan bisa dicek.

## 2. Durasi
- **Satu fakta: 35–50 s** (VO ≈ 80–115 kata setelah atempo 1.1).
- **Cerita dengan misteri/tokoh: 60–75 s** (≈ 140–170 kata). Nggak ada lagi target 90 s.
- Tes potong: tiap kalimat yang bisa dibuang tanpa bikin cerita bolong, dibuang.

## 3. Struktur (contoh 45 s)
| Waktu | Isi |
|---|---|
| 0–2 s | Hook: janji/klaim + bendanya keliatan gede di frame. Teks hook ada di layar (hook card). |
| 2–8 s | Taruhan buat penonton / salah kaprah yang dia percaya. Jangan jawab dulu. |
| 8–30 s | Eskalasi: 2 re-hook ("Tapi tunggu.", "Nah, ini gilanya."), 1 gag visual tiap 5–8 s. |
| ≥ 65 % | **Jawaban utama baru keluar di sini**, bukan di hook. Hook boleh ngasih klaim, bukan penjelasan. |
| 3 s terakhir | Punch + kalimat yang nyambung balik ke kalimat pertama (loop). Video berhenti di punch. |

Dilarang:
- Penutup "Jadi lain kali…" / moral sopan.
- "Kamu tim A atau tim B?" sebagai penutup (maksimal 1 dari 5 video). Pertanyaan buat komen taruh di caption atau
  komen yang di-pin, bukan di 3 detik terakhir video.
- Outro, logo, "follow ya", jeda setelah kalimat terakhir (`endTail` 0.3 s).

## 4. Hook
- Template **"X yang kamu … tiap hari… ternyata Y" dilarang** untuk 10 video ke depan (udah dipakai ±15 dari 31 naskah).
  Juga yang udah burned di HOOKS.md.
- Kalimat pertama harus nyebut **benda/tokoh utamanya**, dan benda itu **keliatan jelas di frame 0**.
- Variasi tipe (jangan sama dua video berturut-turut): klaim ngeri, perintah ke penonton ("Pegang HP kamu."),
  in medias res (kejadian lagi berlangsung), angka absurd, larangan ("Jangan beli ini di Singapura."),
  pengakuan/rahasia, pertanyaan yang jawabannya salah semua.
- Bikin 5 hook, pilih yang paling bikin penasaran *tanpa* ngasih jawabannya, catat di HOOKS.md.

## 5. Frame pertama (engine sudah ngatur sebagian)
- **Tanpa fade dari/ke hitam**: default engine sekarang `fadeIn 0`, `fadeOut 0` (gen/build.py juga).
- **Hook card**: teks cover (tools/thumbs.d/<id>.json `text`) otomatis dibakar di bagian atas layar dari detik 0
  sampai akhir adegan hook (maks 3,2 s), lalu terangkat. Override: `HOOKCARD = {'text': '…', 'until': 'kata', 'tag': 'SAINS'}`
  di spec gen, atau `hookCard: null` buat matiin. Teksnya maksimal ±6 kata, *kata* kuning = kata kunci.
  Hook card = **janji/pertanyaan, bukan jawabannya** ("WI-FI ITU SINGKATAN *APA?*", bukan "WI-FI SINGKATAN NGGAK ADA").
  Selama hook card tampil, safe frame 3D otomatis turun ke bawah teks (subjek nggak ketutup), lalu balik pelan dalam 0,7 s.
  Jangan taruh papan/tulisan in-world di atas subjek di 3 detik pertama: nabrak sama hook card.
- Shot hook: benda/aksi utamanya gede (≥ 40 % tinggi frame), kamera sudah gerak di frame 0, karakter bereaksi.
  Bukan wide shot jalan dengan karakter kecil.

## 6. Visual & cover
- **Rotasi set**: set yang sama nggak boleh dua video berturut-turut; satu minggu minimal 4 set beda.
  Jalan kampung (`gang`/minggu) maksimal 2× per minggu.
- Cover: label merah cuma kalau bener (`"tag": "KISAH NYATA"` buat sejarah, `"SAINS"`, `"MITOS"`); default tanpa label.
- Cover text = hook card text, jadi yang di feed dan yang di detik 0 sama.

## 7. Posting
- **Platform**: FB + IG + **TikTok + YouTube Shorts**, satu nama brand berbahasa Indonesia di semua platform
  ("Kita Jelasin"). Akun TikTok/YouTube dibikin dan disambung di Repliz sama angga; begitu namanya cocok,
  `tools/repliz.mjs post` otomatis ikut ngirim ke sana (TikTok/YouTube pakai type `video`, YouTube dapet judul + #Shorts).
- **Nggak ditandai AI** (`isAiGenerated` sekarang false; animasinya dibikin dari kode). `--ai` kalau memang perlu.
- **Caption**: kalimat hook + 1 kalimat konteks (`post.line`) + 3–5 tag (topik dulu, lalu #faktaunik #faktamenarik
  #kitajelasin). Nggak ada "kisah nyata yang terdengar mustahil", nggak ada #reels/#kisahnyata spam.
- **Ritme**: 1 video per hari, jam yang sama, tiap hari, tanpa bolong. Stok render minimal 7 hari di depan.
- Posting tetap butuh OK angga tiap kali.

## 8. Ukur, lalu putuskan
Tiap video, 48 jam setelah tayang, catat: views, rata-rata durasi tonton, % yang nonton sampai habis, skip rate /
"swiped away", % views dari non-follower, shares/sends. Video dengan retensi detik-3 < 60 % = hook-nya gagal;
catat di HOOKS.md. Setelah 14 video: gandain tipe topik/hook yang menang, buang yang kalah.

## Checklist sebelum VO (tambahan dari WRITING_FUNNY)
- [ ] Topik lolos tes grup WA, udah-pernah-denger, taruhan
- [ ] Durasi target ditulis di spec (35–50 s / 60–75 s), jumlah kata cocok
- [ ] Hook bukan template terlarang, benda utama disebut di kalimat 1
- [ ] Jawaban utama baru keluar ≥ 65 % durasi
- [ ] Kalimat terakhir nyambung ke kalimat pertama, nggak ada moral / "tim A atau B"
- [ ] tools/thumbs.d/<id>.json `text` ≤ 6 kata (dipakai cover + hook card), tag cuma kalau bener
- [ ] Set beda dari video sebelumnya
