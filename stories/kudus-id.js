/* =========================================================================
 * stories/kudus-id.js — "Kota yang Nggak Nyembelih Sapi" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/kudus.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Kudus: buffalo instead of cattle, a custom traced to Sunan Kudus (Ja'far Shodiq, 16th c.) out of respect for Hindus; cattle are not haram: NU Online,
 *     Metro TV 27 May 2026, detikHikmah d-6722961. The decorated cow tied in the yard: katadata, Pustaka Pejaten (tradition, hence "menurut cerita").
 *   Eid al-Adha 2026 at Menara Kudus: 16 buffaloes, 37 goats, never cattle: Murianews, beritajateng 2026.
 *   Not everybody follows it (some residents do slaughter cattle): Bioscientist (Undikma) ethnozoology study.
 *   Minaret of red brick in the shape of a Hindu-Javanese temple tower: general architectural description of Masjid Menara Kudus.
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'kudus-id', world: 'kudus', music: 'curious', title: 'Kota yang Nggak Nyembelih Sapi',
    post: { line: 'Di Kudus, kurbannya kerbau. Bukan karena sapi haram, tapi karena menghormati tetangga. Kamu udah pernah nyoba soto kerbau?', tags: ['#kudus', '#sotokudus', '#sunankudus'] },
    lines: [
      ['hook', 'Idul Adha di kota ini, yang disembelih bukan *sapi*. Tapi, *kerbau*.'],
      ['haram', 'Bukan karena sapi haram. Bukan juga karena *mahal*.'],
      ['nama', 'Namanya *Kudus*, di Jawa Tengah. Dan kebiasaan ini, udah sekitar *lima ratus* tahun.'],
      ['dulu', 'Waktu itu, banyak warga sini yang masih Hindu. Buat mereka, sapi itu hewan yang *dimuliakan*.'],
      ['datang', 'Terus datenglah seorang ulama. Ja\'far Shodiq, atau *Sunan Kudus*. Mau ngajarin Islam.'],
      ['mulai', 'Kalau kamu jadi dia, kamu mulai dari *mana*?'],
      ['sapi', 'Menurut cerita, dia malah beli *sapi*. Didandanin. Terus diiket di *halaman*.'],
      ['ramai', 'Orang-orang pada dateng. Penasaran. Itu sapi, mau *diapain*?'],
      ['hormat', 'Nggak diapa-apain. Dia malah minta pengikutnya, *jangan* nyembelih sapi. Biar tetangganya nggak *sakit hati*.'],
      ['menara', 'Menara masjidnya juga. Bata merah, bentuknya mirip *candi*.'],
      ['soto', 'Makanya, soto Kudus itu aslinya pakai daging *kerbau*. Satenya? *Kerbau* juga.'],
      ['angka', 'Idul Adha dua ribu dua puluh enam, panitia Menara Kudus nyembelih enam belas *kerbau*, sama tiga puluh tujuh *kambing*.'],
      ['nol', 'Sapinya? *Nol*.'],
      ['bukan', 'Ini bukan hukum. Ada juga warga yang tetep nyembelih sapi. Nggak ada *dendanya*.'],
      ['sekarang', 'Yang bikin kaget justru ini. Alasannya udah lewat ratusan tahun. *Hormatnya*, masih jalan.'],
      ['akhir', 'Jadi kalau ada kota yang paling aman buat *sapi*, ya di sini. Kerbaunya? Jangan *ditanya*.'],
    ],
    sfx: [
      ['hook', 'sapi', 'pop', 0.45],
      ['hook', 'kerbau', 'thump', 0.55],
      ['haram', 'mahal', 'click', 0.4],
      ['nama', 'Kudus', 'thump', 0.5],
      ['nama', 'lima', 'pops', 0.4, { dur: 0.8 }],
      ['dulu', 'dimuliakan', 'chime', 0.45],
      ['datang', 'datenglah', 'steps', 0.4],
      ['mulai', 'mana', 'tick', 0.4],
      ['sapi', 'sapi', 'pop', 0.45],
      ['sapi', 'Didandanin', 'chime', 0.4],
      ['ramai', 'dateng', 'scamper', 0.45],
      ['ramai', 'diapain', 'boing', 0.35],
      ['hormat', 'jangan', 'bang', 0.4],
      ['menara', 'menara', 'rumble', 0.35],
      ['menara', 'candi', 'thump', 0.45],
      ['soto', 'soto', 'pour', 0.45],
      ['soto', 'Kerbau', 'clink', 0.45, { n: 1 }],
      ['angka', 'enam', 'pops', 0.5, { dur: 0.9, n: 1 }],
      ['angka', 'tiga', 'pops', 0.45, { dur: 0.9 }],
      ['nol', 'Nol', 'bang', 0.5],
      ['bukan', 'dendanya', 'click', 0.4],
      ['sekarang', 'Hormatnya', 'chime', 0.45],
      ['akhir', 'sapi', 'chime', 0.4],
      ['akhir', 'ditanya', 'boing', 0.4],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
