# Stella (Hearts2Hearts) — sketch explainer, ±43 dtk

Doodle bergaya (bukan kemiripan wajah): cewek rambut panjang cokelat, baju biru. Nama disembunyikan sampai akhir (hook pakai lagu "RUDE!").

## Fakta & sumber
- Lahir 18 Juni 2007 di Vancouver, Kanada (Korea-Kanada) — kprofiles, sportskeeda.
- Trainee di SM sekitar 2 tahun — popbela (di naskah: "katanya sekitar dua tahun").
- Jadi narator bahasa Inggris di trailer debut Hearts2Hearts — kprofiles.
- Hearts2Hearts debut 24 Februari 2025 (8 member) — sportskeeda.
- Bagian ngomong bahasa Inggris (gaya cewek Amerika) di "RUDE!" viral jadi challenge TikTok — lihat `../kpop-h2h/README.md`.

Sumber:
- https://kprofiles.com/stella-hearts2hearts-profile-and-facts/
- https://www.popbela.com/career/inspiration/profil-stella-hearts2hearts-00-m97rq-d2t2j0
- https://sportskeeda.com/us/k-pop/who-hearts2hearts-members-ages-nationality-skills-need-know-jiwoo-set-lead

## Build
`WK=2 sh build.sh sketch` → `video-sketch.mp4` (43,0 dtk, −14,0 LUFS, peak −1,1 dBTP).
Catatan: mix pertama peak +1,8 dBTP, jadi `mix.wav` dilewatkan `alimiter=limit=0.5` dulu lalu `master.sh` ulang.
