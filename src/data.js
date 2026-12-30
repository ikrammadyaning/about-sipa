// Tempel lirik di antara tanda kutip. Satu baris lagu = satu baris di sini.
// "mulai" adalah detik saat baris itu muncul (sudah dipaskan dengan lagunya).
export const LIRIK = [
  { mulai: 0, teks: '' },
  { mulai: 4.7, teks: '' },
  { mulai: 9.7, teks: '' },
  { mulai: 14.7, teks: '' },
  { mulai: 17.6, teks: '' },
  { mulai: 19.8, teks: '' },
  { mulai: 24.7, teks: '' },
  { mulai: 29.6, teks: '' },
  { mulai: 33.7, teks: '' },
  { mulai: 36.8, teks: '' },
  { mulai: 38.8, teks: '' },
]

export const PEMBUKA = [
  'Aku itu sayang banget sama dia.',
  'Tapi kita tidak pernah tahu, takdir bisa berubah kapan saja.',
  'Dan sampai sekarang, sayangku ke dia masih sebesar itu.',
]

export const PENUTUP =
  'Apa pun takdir setelah ini, aku bersyukur pernah punya semua kenangan ini bersamamu. Aku masih sayang banget, sampai sekarang.'

export const FOTO = Array.from({ length: 30 }, (_, i) => `./foto/${String(i + 1).padStart(2, '0')}.jpg`)
