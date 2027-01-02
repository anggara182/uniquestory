# Wonhee (ILLIT) — 3D pop-up (gaya standar baru, VO/naskah/audio sama dengan kpop-wonhee)

Remake `kpop-wonhee` ke gaya "buku catatan pop-up 3D" (template `kpop-skz9-3d2` v3; three.js, semua digambar kode, tanpa generate, tanpa VO baru).
- Hook: kalender "belajar 1 bulan" + tumpukan buku + anak bingung sudah berdiri di frame 0; balok A-B-C, tanda "?" meloncat.
- Ketapel: pita TRAINEE, kalender "1 bln", ketapel kardus melontarkan dia (salto) ke panggung kardus "SURVIVAL!".
- Saingan: kalender 2023, gedung agensi, pita "latihan bertahun-tahun", 5 saingan dengan label tahun + dia "1 bln".
- Bebek: pita "anak bebek", bebek kardus tebal, 2 anak bebek berjalan, catatan "belajar dari 0".
- Naik: 5 anak tangga kardus (mg 1–5) naik dari halaman, dia melompat per anak tangga, "NAIK!".
- Final: kalender 1 Sept 2023, "FINAL", papan voting berdiri, "#1" meloncat keluar + confetti, "DIA!".
- Debut: panggung kardus + tirai + 5 anak di atasnya. Reveal: "dia: Wonhee" dan "grupnya: ILLIT" di pita kardus, confetti hanya di sisi (tidak menutupi nama).
- CTA sama dengan template (stiker komentar "WONHEEE ILLITTT DONGGG").
Aturan v3: bayangan tipis (VSM, catcher .18), kartu solid, confetti tanpa bayangan, vignette ringan. Pindah halaman pakai motion blur (5 sub-frame).
Build: `events.mjs` + `video.mjs` (WK=2), audio = master `kpop-wonhee` (tidak di-mix ulang), lihat `build3d.sh`.

---

# Wonhee (ILLIT) — request video (sketch notebook, 1080×1920)

**Naskah** (VO 1 take, ElevenLabs v4 Adrianleoh, speed 1.05):
Kamu belajar sesuatu sebulan, jadinya apa? Paling baru bisa dasar-dasarnya. Cewek ini? Sebulan jadi trainee, langsung dilempar ke acara survival.
2023, acara itu nyari member grup cewek baru dari agensi K-pop besar. Saingannya udah latihan bertahun-tahun. Di awal, dia dijuluki "anak bebek". Masih polos, masih belajar dari nol.
Tapi tiap minggu dia makin naik. Dan 1 September 2023, di final, hasil voting penonton keluar. Juara 1. Dia.
Maret 2024, grupnya debut. Dia Wonhee. Grupnya: ILLIT.
+ CTA standar (follow + tulis nama idol di komen).

## Fakta & sumber
- Baru ±1 bulan jadi trainee saat ikut "R U Next?" (JTBC × HYBE, 2023): Weverse Magazine https://magazine.weverse.io/article/view/1070?lang=en ; ticketjam https://ticketjam.jp/magazine/music/korean/114446
- Julukan "baby duckling" (skill masih mentah di awal): Weverse Magazine https://magazine.weverse.io/article/view/1766?lang=en
- Final 1 Sep 2023, peringkat 1 voting: allkpop https://www.allkpop.com/article/2023/09/r-u-next-unveils-the-final-line-up-for-hybes-next-girl-group-ill-it ; https://en.wikipedia.org/wiki/R_U_Next%3F
- ILLIT debut 25 Maret 2024 (lihat kpop-illit/README.md).

## Dilunakkan / tidak dipakai
- Lama trainee: sebagian sumber bilang ±8 hari / seminggu; naskah pakai "sebulan" (mayoritas, termasuk Weverse).
- Nama agensi (HYBE/Belift Lab) tidak disebut; member yang keluar sebelum debut, jumlah finalis, dan kritik skill dance tidak dibahas.
- Doodle generik (ILLIT girl #2, rambut cokelat, kostum biru), bukan likeness; tanpa logo.
