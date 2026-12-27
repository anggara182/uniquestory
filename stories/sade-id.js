/* =========================================================================
 * stories/sade-id.js — "Mau Nikah? Culik Dulu" (format v4, series "Aturan Nusantara")
 * Pictures: ink/worlds/sade.js (one function per scene id). This file = words and sound.
 * Facts (checked 2026-12-27):
 *   Merariq in Sade: midang/ngujang (the couple agrees), the man takes her away, sejati/selabar (report to the head of her hamlet), akad, sorong serah,
 *     nyongkolan on foot with gendang beleq/kecimol: skripsi UNRAM (eprints 23630). At night, time agreed by both; hidden in another house: UIN Jakarta
 *     thesis (Amalia) and Mongabay Travel 12 Apr 2015 ("gak perlu dilamar", bride hidden, ~700 people from one family line, bale kodong for newlyweds,
 *     floors mopped with buffalo dung twice a week against dust and mosquitoes, low doors so guests bow).
 *   The custom is sometimes used as an excuse for taking women without consent (Wikipedia "Merariq", AMAN Indonesia): said openly in the script.
 * ========================================================================= */
(function (root) {
  'use strict';
  root.STYLE.aturan({
    id: 'sade-id', world: 'sade', music: 'curious', title: 'Mau Nikah? Culik Dulu',
    post: { line: 'Di Dusun Sade, Lombok, nikah nggak dimulai dari lamaran. Kalau di daerah kamu, dimulai dari apa?', tags: ['#lombok', '#dusunsade', '#sasak'] },
    lines: [
      ['hook', 'Di kampung ini, mau nikah nggak perlu ngelamar. Ceweknya, *diculik* dulu.'],
      ['tenang', 'Tenang. Dua-duanya udah *janjian*.'],
      ['nama', 'Namanya Dusun *Sade*, di *Lombok*. Isinya sekitar tujuh ratus orang, masih satu rumpun keluarga.'],
      ['malam', 'Orang Sasak nyebutnya *merariq*. Jalannya *malem-malem*.'],
      ['jemput', 'Cowoknya jemput diem-diem. Terus ceweknya *disembunyiin* di rumah orang.'],
      ['pagi', 'Orang tuanya bangun pagi. Anaknya, *nggak ada*.'],
      ['lapor', 'Paniknya nggak lama. Soalnya habis itu, pihak cowok wajib *lapor*, ke kepala dusun si cewek.'],
      ['rembuk', 'Baru deh, dua keluarga duduk bareng. Ngomongin akad, sama *maharnya*.'],
      ['arak', 'Habis nikah, pengantennya diarak pulang. Jalan kaki, diiringi gendang *beleq*. Satu kampung ikut.'],
      ['kodong', 'Bulan madunya di *bale kodong*. Rumah kecil, khusus penganten baru.'],
      ['lantai', 'Nah, rumahnya sendiri juga unik. Lantainya, dipel pakai kotoran *kerbau*.'],
      ['seminggu', 'Seminggu *dua kali*. Katanya biar nggak berdebu, dan nyamuk pada *males* masuk.'],
      ['pintu', 'Pintunya sengaja dibikin pendek. Jadi siapa pun yang masuk, pasti *nunduk* ke tuan rumah.'],
      ['mertua', 'Termasuk calon *mantu*, yang semalem nyulik anaknya.'],
      ['jujur', 'Tapi satu hal yang harus diinget. Kalau ceweknya *nggak mau*, itu bukan merariq. Itu penculikan *beneran*.'],
      ['akhir', 'Jadi kalau anak gadis di sini ilang semaleman, orang tuanya nggak langsung nyari polisi. Tapi, nyari *besan*.'],
    ],
    sfx: [
      ['hook', 'diculik', 'whoosh', 0.5],
      ['tenang', 'janjian', 'chime', 0.45],
      ['nama', 'Sade', 'thump', 0.5],
      ['nama', 'tujuh', 'pops', 0.5, { dur: 1.2 }],
      ['malam', 'malem', 'cicada', 0.45, { dur: 2 }],
      ['jemput', 'diem', 'steps', 0.4],
      ['jemput', 'disembunyiin', 'creak', 0.45],
      ['pagi', 'nggak', 'bang', 0.45],
      ['lapor', 'lapor', 'steps', 0.4],
      ['rembuk', 'maharnya', 'clink', 0.45],
      ['arak', 'gendang', 'gong', 0.45],
      ['arak', 'beleq', 'boom', 0.4],
      ['kodong', 'kodong', 'pop', 0.45],
      ['lantai', 'kerbau', 'boing', 0.45],
      ['seminggu', 'dua', 'brush', 0.5],
      ['seminggu', 'males', 'slideDown', 0.4],
      ['pintu', 'nunduk', 'thump', 0.45],
      ['mertua', 'mantu', 'click', 0.45],
      ['jujur', 'beneran', 'bang', 0.4],
      ['akhir', 'besan', 'chime', 0.5],
    ],
  });
})(typeof window !== 'undefined' ? window : globalThis);
