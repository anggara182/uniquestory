# Juhoon (CORTIS) — versi 3D pop-up (gaya standar baru, template `kpop-skz9-3d2` v3)

Naskah, VO, caption dan audio SAMA dengan `kpop-juhoon` (audio = master lama, tidak di-mix ulang; tanpa VO baru).
Setiap halaman jadi buku catatan 3D di meja kayu; objek berdiri sebagai pop-up kardus (three.js, semua digambar kode):
hook: frame 0 sudah berisi "mau jadi apa?", penanya + cowok standee; 3 awan mimpi berdiri lalu dicoret satu-satu, kartu "ganti 3x!".
model: papan "kelas 1 SD", kamera + blitz (goyang saat "ditemuin"), pita "model cilik", tas SD. bola: lapangan, gawang kardus, 2 teman + bola memantul,
papan "latihan ke Spanyol" + bendera bertulisan "Spanyol" + "(katanya)". sekolah: tumpukan buku naik, stempel 3D "FOKUS SEKOLAH", pelatih + bola, hati kenang-kenangan.
scout: topi wisuda, papan agensi K-pop, timbangan "aman vs nyesel?" miring ke "nyesel?", "?!". trainee: pita TRAINEE, cermin latihan berdiri, balon "nyanyi & nari", not musik, stempel 3D "MEMBER TERAKHIR".
debut: kalender Agustus 2025, "DEBUT!", 5 member lompat di panggung, penonton + lightstick. reveal: pita "Juhoon" lalu "CORTIS" berdiri saat diucapkan, confetti dari sisi (tidak menutupi nama).
CTA sama dengan template. Aturan v3: bayangan tipis/lembut, kartu solid, confetti & serpihan tanpa bayangan, vignette bawah ringan. Motion blur 5 sub-frame saat pindah halaman.
Build: frame via `events.mjs` + `video.mjs` (WK=2), lalu mux dengan audio `kpop-juhoon/video-sketch.mp4`.

---

# Juhoon (CORTIS) — cita-cita ganti tiga kali

- Video: `video-sketch.mp4` (±50 dtk, 1080×1920, 24 fps, −14,1 LUFS, peak −1,2 dBFS). Sumber visual: `sketch/index.html`. VO: `vo/`, 1× take ElevenLabs v4 suara Adrianleoh, speed 1.05; STT scribe_v1 cocok dengan naskah.
- Gaya buku catatan berwarna. Semua tokoh doodle generik (bukan wajah asli), tanpa logo. Nama baru muncul saat reveal (±38 dtk).

## Naskah
> Kamu dari kecil pasti sering ditanya: mau jadi apa? Cowok ini jawabannya ganti tiga kali.
> Kelas satu SD, dia ditemuin, terus jadi model cilik. Mimpinya? Jadi pemain bola. Katanya sampai ikut latihan ke Spanyol.
> Tapi kelas tiga, dia milih fokus sekolah. Timnya bubar, pelatihnya ngasih tiap anak satu bola buat kenang-kenangan.
> Sekitar lulus SMP internasional, dia dilirik agensi K-pop. Pilihan aman: lanjut belajar. Dia malah nanya ke diri sendiri: mana yang bakal lebih disesali?
> Jadi trainee, dia baru pertama kali belajar nyanyi dan nari. Member terakhir yang gabung. Agustus 2025, dia debut.
> Dia Juhoon. Grupnya: CORTIS.
> Video ini dari request kalian. Mau idol kamu dibikinin juga? Follow dulu, terus tulis namanya di komen. Yang paling banyak, kita bikin duluan.

## Fakta
- Model cilik sejak kelas 1 SD; cita-cita pemain bola; berhenti di kelas 3 untuk fokus sekolah; tim bubar dan pelatih memberi bola ke tiap anak. — Weverse Magazine, wawancara debut JUHOON.
- Latihan bola ke Spanyol: disebut pewawancara Weverse ("went to Spain for a training camp") → di naskah diberi "katanya".
- Lulus SMP internasional, awalnya mau fokus akademik, lalu di-scout; memilih berdasarkan "which I'd regret more". — Weverse.
- Baru pertama kali belajar nyanyi dan nari setelah jadi trainee; "I was the last one to join the group". — Weverse.
- CORTIS debut 18 Agustus 2025 ("GO!"), BIGHIT MUSIC, 5 member.

## Sumber
- https://magazine.weverse.io/article/view/1571?lang=en
- https://kbizoom.com/artist/juhoon/
- https://today.line.me/tw/v3/article/nXPWvWM
- https://rollingstoneindia.com/meet-cortis-the-coolest-k-pop-debut-of-the-year

## Tidak dipakai
- Tahun mulai trainee (2023 atau 2023–2024, sumber berbeda), tanggal lahir/umur.
