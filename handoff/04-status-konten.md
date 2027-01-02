# HANDOFF 4/4 — Status konten, stok, request
(diperbarui 2 Jan 2027)

## Sudah tayang atau terjadwal (semua di IG, TikTok, YouTube)

| Tanggal | 11:30 | 16:30 | 19:30 |
|---|---|---|---|
| 22 Des | — | PSY (`kpop-samples`, 18:00) | Lisa (21:30) |
| 23 Des | Sakura | V (TikTok+YT; IG diposting user) | Jackson Wang (`kpop-jw`) |
| 24 Des | Momo | Bang Chan (`kpop-skz`) | Rosé |
| 25 Des | SEVENTEEN | H2H "RUDE" (`kpop-h2h`) | Jungkook |
| 26 Des | Ian | Jisoo | Carmen |
| 27 Des | Wonyoung | Ni-ki | James (CORTIS) |
| 28 Des | Aijing | H2H s2 (`kpop-h2h2`) | Ahyeon |
| 29 Des | NCT | Jennie | TREASURE |
| 30 Des | Chiquita | BOYNEXTDOOR (`kpop-bnd`) | Stella |
| 31 Des | ILLIT | Jin | ATEEZ |
| 1 Jan | Ye-on | Asa | Keonho |
| 2 Jan | Pharita | RM | TWS |
| 3 Jan | aespa | BamBam & Lisa | KATSEYE |

Mulai **Senin 4 Jan** jadwal masih kosong. Tunggu rekap komentar hari Minggu dan OK dari user.

## Stok belum terjadwal (final sudah ada di `publish/final/`, cover di `publish/covers/`)

Video request baru, sudah pakai CTA:

| Folder | Idol | Cover |
|---|---|---|
| `kpop-juun` | Juun (H2H) | "1 Lagu Favorit, Ngubah Hidupnya" |
| `kpop-wonhee` | Wonhee (ILLIT) | "Trainee Sebulan, Juara Survival" |
| `kpop-juhoon` | Juhoon (CORTIS) | "Cita-citanya Ganti 3x" |
| `kpop-haeun` | Haeun (UNCHILD) | "Viral dari Kecil, Kini Jadi Idol" |
| `kpop-exo` | EXO | "12 Tahun Nihil, Mereka Pecahin" |
| `kpop-skz9` | Stray Kids | "9 Album, 9 Kali Nomor 1" |
| `kpop-ana` | A-na (H2H) | "Belum Debut, Udah Jadi MC" |
| `kpop-txt` | TXT | "Dari Peringkat 140, Sampai Nomor 1" |

Catatan:
- `kpop-juun`, `kpop-wonhee`, `kpop-juhoon`, `kpop-haeun`, `kpop-exo`, `kpop-skz9`, `kpop-ana`, dan `kpop-txt` **belum punya entri** di `publish/kpop-posts.json`. Tambahkan `{id, file, at, title, caption, ytTags}` sebelum posting. Caption pakai hook baris pertama naskah + CTA + 5 hashtag.
- Tag YouTube yang biasa dipakai: `["kpop","kpop indonesia","fakta kpop","idol kpop","kisah idol","tebak idol"]`.
- Hashtag grup: `#hearts2hearts #illit #cortis #unchild #exo #straykids #txt`.

Stok lama, CTA versi lama:

| Folder | Idol |
|---|---|
| `kpop-gd` | G-Dragon |
| `kpop-jihyo` | Jihyo |
| `kpop-iu` | IU |
| `kpop-soyeon` | Soyeon |
| `kpop-boa` | BoA |
| `kpop-wg` | Wonder Girls |
| `kpop-gee` | SNSD "Gee" |

Stok lama ini sebagian juga belum punya entri posts. Cek dengan:
```bash
node publish/idol.mjs list
```

## Contoh gaya 3D (keputusan 2 Jan: dipakai untuk semua video baru)
- `kpop-skz9-3d/`: v1, 3 momen 3D. Arsip saja.
- `kpop-skz9-3d2/`: v3 FINAL, pop-up di setiap halaman, bayangan tipis. Ini template gaya standar.
  - Isinya Stray Kids dengan VO yang sama seperti `kpop-skz9` (2D).
  - Belum ada cover atau final, dan belum dijadwalkan.
  - Tanyakan ke user mau pakai versi 2D atau 3D.

## Request yang belum dibuat (dari rekap 30 Des)

| No | Idol | Request |
|---|---|---|
| 7 | Jiwoo (H2H) | 6 |
| 12 | Seonghyeon (CORTIS) | 4 |
| 13 | Rora (BABYMONSTER) | 4 |
| 17 | Yuha (H2H) | 4 |
| 19 | ENHYPEN lainnya (Heeseung, Jungwon, Sunghoon) | — |
| 20 | Martin (CORTIS) | 3 |

Juga pernah disebut:
- Park Yeeun (UNCHILD), ±6 request tapi dari akun yang berulang
- Rami, Ruka (BABYMONSTER)
- Karina (aespa)
- Felix, I.N, Han (Stray Kids)
- KiiiKiii, Zayyan (XODIAC), Dita (SECRET NUMBER), Lingling

Sudah dibuat dari request: Carmen, Ian, James, Ni-ki, Aijing, Ahyeon, TREASURE, NCT, Stella, ATEEZ, Chiquita, BOYNEXTDOOR, Ye-on, Asa, Keonho, Pharita, KATSEYE, TWS, aespa, dan 8 video stok di atas.

## Hal yang belum diputuskan user
- Balasan untuk komentar koreksi di video RUDE, yang menyebut "Melon chart 1 jam posisi 97". Video kita memakai Circle Chart mingguan #129. Usulan balasan: "Yang di video itu Circle Chart mingguan kak, bukan Melon 🙏". Belum di-OK.
- Verifikasi HP channel YouTube supaya thumbnail kustom bisa dipakai. Ini harus dilakukan user.
- Membersihkan file lama di storage Repliz kalau kuota mulai penuh. Harus izin user dulu.

## Riset pasar
- Catatan formula video yang sedang tren ada di `kpop-samples/riset/CATATAN.md`: hook kontras, nama disembunyikan, detail perjuangan spesifik, CTA komentar.
- Temuan: video yang menyuruh penonton menjawab sesuatu (contoh: "S2" di video H2H) mendapat komentar paling banyak, yaitu 528.
