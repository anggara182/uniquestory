/* =========================================================================
 * stories/kasuran-id.js — "Kampung Kasuran, Pantang Tidur di Kasur" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/kasuran.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Dusun Kasuran (Kulon + Wetan), Seyegan, Sleman: no kapok mattresses; origin versions (Sunan Kalijaga, Diponegoro, Hindu-Majapahit); the message "boleh
 *     kalau kesaktiannya melebihi saya"; one version: the mattress was cursed (santet), he woke up ill and shaking; grave of Kyai Kasur, one resident says it
 *     holds only a mattress and a bolster: Qudsy, Abdullah & Qodir 2015 (Jurnal Kawistara UGM 5/2) and Qudsy's dissertation UGM 2015.
 *   About 470 households; pillows and bolsters of kapok are fine; coconut-fibre mattresses before, foam now; the singer who was ill for a year after buying
 *     a mattress with some kapok in it, cured a week after it was destroyed/burnt: GNFI 15 Jan 2025 quoting detik (head of the hamlet, Suparman).
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'kasuran-id', world: 'kasuran', music: 'curious', title: 'Kampung Kasuran, Pantang Tidur di Kasur',
    post: { line: 'Namanya Kasuran, tapi pantang tidur di kasur kapuk. Kamu kalau nginep di sini, berani nyoba?', tags: ['#sleman', '#jogja', '#kasuran'] },
    lines: [
      ['hook', 'Nama kampungnya *Kasuran*. Tapi warganya, pantang tidur di *kasur*.'],
      ['nama', 'Tepatnya, kasur *kapuk*. Kampungnya di Seyegan, Sleman, *Jogja*.'],
      ['jumlah', 'Yang percaya bukan cuma satu dua orang. Ada sekitar empat ratus tujuh puluh *keluarga*.'],
      ['boleh', 'Bantal kapuk? *Boleh*. Guling kapuk? *Boleh*. Kasur kapuk? *Jangan*.'],
      ['sunan', 'Ceritanya, dulu *Sunan Kalijaga* mampir ke sini. Capek. Dikasih kasur kapuk yang empuk.'],
      ['sakit', 'Pas bangun, badannya *sakit*. Gemeteran.'],
      ['santet', 'Menurut satu cerita warga, kasurnya udah dikirimin *santet*.'],
      ['pesan', 'Sebelum pergi, dia berpesan. Anak cucuku, jangan tidur di kasur. Kecuali kesaktiannya udah ngelebihin *saya*.'],
      ['ngaku', 'Ya, siapa yang *berani* ngaku?'],
      ['versi', 'Ada juga versi lain. Dari zaman perang *Diponegoro*. Malah ada yang bilang, udah dari zaman *Majapahit*.'],
      ['makam', 'Di sini juga ada makam, namanya *Kyai Kasur*. Kata seorang warga, isinya bukan orang. Tapi kasur, sama *guling*.'],
      ['beli', 'Terus pernah, ada warga beli kasur dari pedagang keliling. Dia nggak tau, di dalemnya ada *kapuk*.'],
      ['setahun', 'Dia sakit setahun. Dokter mana pun, nggak nemu *sakitnya*.'],
      ['bakar', 'Kasurnya *dibakar*. Kata kepala dukuhnya, seminggu kemudian dia *sembuh*.'],
      ['kebetulan', 'Kebetulan? Bisa jadi. Tapi, kamu mau jadi yang *nyoba*?'],
      ['busa', 'Dulu mereka pakai kasur sabut kelapa. Sekarang, banyak yang pakai kasur *busa*. Itu aman.'],
      ['akhir', 'Jadi di tempat lain, tamu nanya kata sandi *wifi*. Di sini, tamu nanya dulu. Ini kasur, isinya *apa*?'],
    ],
    sfx: [
      ['hook', 'Kasuran', 'thump', 0.5],
      ['hook', 'kasur', 'boing', 0.45],
      ['nama', 'kapuk', 'pop', 0.45],
      ['jumlah', 'empat', 'pops', 0.5, { dur: 1.4 }],
      ['boleh', 'Boleh', 'chime', 0.4],
      ['boleh', 'Boleh', 'chime', 0.4, { n: 1 }],
      ['boleh', 'Jangan', 'bang', 0.5],
      ['sunan', 'mampir', 'steps', 0.4],
      ['sakit', 'sakit', 'rumble', 0.45],
      ['santet', 'santet', 'whoosh', 0.5],
      ['pesan', 'pergi', 'steps', 0.35],
      ['ngaku', 'berani', 'cicada', 0.4],
      ['versi', 'Diponegoro', 'gallop', 0.45],
      ['versi', 'Majapahit', 'gong', 0.4],
      ['makam', 'Kasur', 'creak', 0.45],
      ['makam', 'guling', 'boing', 0.4],
      ['beli', 'kapuk', 'pop', 0.45],
      ['setahun', 'setahun', 'tick', 0.4],
      ['bakar', 'dibakar', 'swell', 0.45],
      ['bakar', 'sembuh', 'chime', 0.45],
      ['kebetulan', 'nyoba', 'click', 0.4],
      ['busa', 'busa', 'boing', 0.4],
      ['akhir', 'wifi', 'pop', 0.4],
      ['akhir', 'apa', 'thump', 0.45],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
