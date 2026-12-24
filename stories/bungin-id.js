/* =========================================================================
 * stories/bungin-id.js — "Mau Nikah? Bikin Tanah Dulu" (format v4 pilot, series "Aturan Nusantara")
 * Pictures: ink/worlds/bungin.js (one function per scene id). This file = words, timing, sound.
 * Facts (checked 2026-12-24): Pulau Bungin, Kec. Alas, Sumbawa, NTB; ±8.5 ha, ±3,500 residents
 *   (Al Jazeera 24 Oct 2020; Wikipedia 3,400). Bajo settled ±200 years ago on a sandbank ("bungin" = sand mound).
 *   Custom: a man who wants to marry gathers dead coral and prepares a new plot first (Kompas.id "Terikat Adat di
 *   Pulau Terpadat"; detikTravel; Al Jazeera: "in the past customary law dictated…"). Plot ±6×12 m, 3–7 months, often
 *   gotong royong. Goats eat paper, cardboard, laundry: no grass (detikTravel, IDN Times NTB, Antara). Road to Sumbawa
 *   since 2002 (Mongabay 24 Nov 2018). Taking coral banned by the regency since 2007 (Kompas.id); couples now stay
 *   with parents and save for a house (Al Jazeera).
 * ========================================================================= */
(function (root) {
  'use strict';
  const S = {
    ...root.STYLE.base(), id: 'bungin-id', lang: 'id', title: 'Mau Nikah? Bikin Tanah Dulu',
    packs: [], voMode: 'continuous', vo: root.VO && root.VO['bungin-id'],
    world3d: { engine: 'ink', world: 'bungin' },
    caption: { mode: 'phrase', size: 66, y: 0.745, lead: 0.1, chunk: 6, chunkChars: 30, weight: 800 },
    transition: { type: 'cut' }, fadeIn: 0, fadeOut: 0, vignette: 0,
    pacing: { voOffset: 0.0, cutLead: 0.1, endTail: 0.45 },
  };
  S.post = { line: 'Di Pulau Bungin, Sumbawa, tiap pengantin baru bikin pulaunya makin besar. Kamu sanggup nyiapin tanah sendiri dari batu karang dulu, baru nikah?', tags: ['#pulaubungin', '#sumbawa', '#sukubajo'] };
  S.hype = { ...root.STYLE.hype, tempo: 1.15, chars: 0 };
  S.music = { ...S.music, ...root.STYLE.music.curious };
  S.mix = { ...S.mix, compress: true, threshold: 0.2, ratio: 3, whoosh: 0 };
  const W = (id, text, o = {}) => S.scenes.push({ id, text, draw: (ctx, lt, p, sc) => root.W3D && root.W3D.draw(ctx, sc, lt), ...o });

  W('hook', 'Di pulau ini, mau nikah aja, cowoknya harus bikin *tanah* dulu.');
  W('bikin', 'Bukan beli. *Bikin*. Di atas laut.');
  W('nama', 'Namanya Pulau *Bungin*, di Sumbawa, NTB.');
  W('luas', 'Luasnya cuma 8,5 hektare, tapi yang tinggal di sini *3.500* orang.', { say: 'Luasnya cuma delapan setengah hektare, tapi yang tinggal di sini tiga ribu lima ratus orang.' });
  W('nempel', 'Rumahnya *nempel* semua. Nggak ada sawah. Nggak ada kebun.');
  W('pasir', 'Padahal dulu, ini cuma gundukan *pasir* di tengah laut.');
  W('bajo', 'Sampai sekitar 200 tahun lalu, orang *Bajo* datang, dan menetap.');
  W('adat', 'Nah, adatnya begini. Tiap ada cowok yang mau *nikah*,');
  W('selam', 'dia harus nyari *karang mati* di dasar laut.');
  W('tumpuk', 'Diangkut pakai perahu. Ditumpuk satu-satu, sampai jadi petak *6x12* meter.', { say: 'Diangkut pakai perahu. Ditumpuk satu-satu, sampai jadi petak enam kali dua belas meter.' });
  W('bulan', 'Bisa *berbulan-bulan*. Untungnya, dibantu satu kampung.');
  W('jadi', 'Begitu tanahnya jadi, baru boleh bangun rumah. Baru boleh *nikah*.');
  W('tumbuh', 'Jadi tiap ada pengantin baru, pulaunya ikut *tambah besar*.');
  W('rumput', 'Tapi ada satu masalah. Di atas karang, *rumput* nggak tumbuh. Terus kambingnya makan apa?');
  W('kertas', '*Kertas*. Kardus. Sampai baju di *jemuran*.');
  W('pindah', 'Kenapa nggak pindah aja? Daratan Sumbawa *deket banget*, jalannya juga udah ada.');
  W('laut', 'Tapi buat orang Bajo, laut itu *rumah*.');
  W('larang', 'Sekarang, ngambil karang udah *dilarang*, biar lautnya nggak rusak.');
  W('nabung', 'Pasangan muda di sini akhirnya sama kayak kamu: *numpang* orang tua, sambil nabung buat beli rumah.');
  W('kakek', 'Bedanya, kakek mereka dulu nggak *beli* tanah.');
  W('akhir', 'Kakek mereka bikin *pulau*.');

  const c = (scene, word, type, gain, o = {}) => ({ scene, word, type, gain, ...o });
  S.sfx = [c('hook', 'tanah', 'pour', 0.5, { dur: 0.6 }), c('hook', 'tanah', 'pop', 0.5), c('bikin', 'Bikin', 'whoosh', 0.35), c('bikin', 'Bikin', 'pour', 0.7, { offset: 0.38, dur: 0.8 }), c('nama', 'Bungin', 'thump', 0.6), c('luas', '85', 'pop', 0.4), c('luas', '3500', 'pops', 0.5, { dur: 1.1, offset: -0.4 }), c('nempel', 'nempel', 'scamper', 0.5, { dur: 1.2 }), c('pasir', 'gundukan', 'waves', 0.5, { dur: 3 }), c('bajo', 'menetap', 'thump', 0.5), c('adat', 'nikah', 'boing', 0.4),
    c('selam', 'nyari', 'pops', 0.35, { dur: 1.4 }), c('selam', 'karang', 'pop', 0.5), c('tumpuk', 'Ditumpuk', 'crumble', 0.35), c('tumpuk', 'jadi', 'crumble', 0.3), c('tumpuk', 'petak', 'infoPop', 0.35), c('bulan', 'Bisa', 'tick', 0.5), c('bulan', 'Bisa', 'tick', 0.5, { offset: 0.5 }), c('bulan', 'Bisa', 'tick', 0.5, { offset: 1.0 }), c('bulan', 'dibantu', 'crumble', 0.25), c('jadi', 'bangun', 'thump', 0.7), c('jadi', 'nikah', 'chime', 0.6),
    c('tumbuh', 'tiap', 'pops', 0.55, { dur: 3.2 }), c('tumbuh', 'besar', 'chime', 0.4), c('rumput', 'masalah', 'powerdown', 0.35), c('rumput', 'apa', 'boing', 0.4), c('kertas', 'Kertas', 'zip', 0.5), c('kertas', 'Kardus', 'zip', 0.5), c('kertas', 'jemuran', 'scratch', 0.4), c('pindah', 'Daratan', 'whoosh', 0.4), c('laut', 'laut', 'waves', 0.5, { dur: 3 }), c('larang', 'dilarang', 'bang', 0.4), c('nabung', 'numpang', 'pops', 0.45, { dur: 0.7 }), c('nabung', 'nabung', 'clink', 0.4), c('nabung', 'beli', 'clink', 0.35), c('akhir', 'pulau', 'chime', 0.5), c('akhir', 'pulau', 'waves', 0.4, { dur: 2 })];
  root.ENG.buildTimeline(S); root.STORY = S;
})(typeof window !== 'undefined' ? window : globalThis);
