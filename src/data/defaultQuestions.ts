import { Question } from '../types';
import q8OptA from '../assets/images/aksara_bali/q8_opt_a.png';
import q8OptB from '../assets/images/aksara_bali/q8_opt_b.png';
import q8OptC from '../assets/images/aksara_bali/q8_opt_c.png';
import q8OptD from '../assets/images/aksara_bali/q8_opt_d.png';
import q9Aksara from '../assets/images/aksara_bali/q9_aksara.png';
import q10Aksara from '../assets/images/aksara_bali/q10_aksara.png';

/**
 * Bank Soal Tes Sumatif Bahasa Bali Kelas VI SD Negeri 3 Loloan Timur
 * Materi: Pawarta, Pitaken, Pituduh, lan Aksara Bali (Kurikulum Merdeka - Fase C)
 * Sumber: Naskah Soal Sumatif Bahasa Bali Kelas VI (PDF) beserta Kunci Jawaban Resmi
 *
 * Komposisi & Pembobotan Skor:
 * - 10 Soal Pilihan Ganda (PG) -> Bobot 1 poin per soal (Benar = 1, Salah = 0)
 * Total: 10 Soal | Skor Maksimal: 10 Poin | Nilai Akhir = (Total Skor / 10) x 100
 */

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 1,
    romawi: 'I',
    type: 'pg',
    topic: 'Lengkara Pamidarta (Pawarta)',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    bobot: 1,
    difficulty: 'Mudah',
    text: 'Conto lengkara pamidarta betẽn enẽ tuah....',
    options: [
      { id: 'A', text: 'Pelabuhan Gilimanuk tongosnẽ di kabupaten Jembrana.' },
      { id: 'B', text: 'Akuda siapẽ ngelah panak?' },
      { id: 'C', text: 'Putu, ingetang ngaba pajeng apang tusing ujanan!' },
      { id: 'D', text: 'Ning, jemakang bapa baju di lemari!' },
    ],
    correctAnswer: 'A',
    explanation:
      'Lengkara pamidarta (kalimat berita/pawarta) inggih punika lengkara sané nguningayang utawi nyritayang satua/informasi tur puput antuk tanda titik (.). Contonyané: "Pelabuhan Gilimanuk tongosnẽ di kabupaten Jembrana."',
  },
  {
    id: 2,
    romawi: 'I',
    type: 'pg',
    topic: 'Lengkara Patuduh (Pituduh)',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    bobot: 1,
    difficulty: 'Mudah',
    text: 'Conto lengkara patuduh betẽn enẽ tuah....',
    options: [
      { id: 'A', text: 'Pelabuhan Gilimanuk tongosnẽ di kabupaten Jembrana.' },
      { id: 'B', text: 'Buin pidan lakar malali ka Bedugul?' },
      { id: 'C', text: 'Di Jembrana wenten tradisi jẽgog lan makepung.' },
      { id: 'D', text: 'Cening, patut ngutang lulu di tong lulunẽ!' },
    ],
    correctAnswer: 'D',
    explanation:
      'Lengkara patuduh (pituduh/kalimat perintah atau nasihat) inggih punika lengkara sané madaging pituduh, ajahan, utawi perintah tur ketah puput antuk tanda seru (!). Conto sané patut: "Cening, patut ngutang lulu di tong lulunẽ!"',
  },
  {
    id: 3,
    romawi: 'I',
    type: 'pg',
    topic: 'Lengkara Pitaken',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    bobot: 1,
    difficulty: 'Mudah',
    text: 'Conto lengkara pitaken betẽn enẽ tuah....',
    options: [
      { id: 'A', text: 'Pura Besakih ada di Kabupatẽn Karangasem.' },
      { id: 'B', text: 'Patut saling sayangan ngajak timpal!' },
      { id: 'C', text: 'Sira wastan guru Bahasa Bali di SDN 3 Lotim?' },
      { id: 'D', text: 'Ning, jemakang bapanẽ baju di lemari!' },
    ],
    correctAnswer: 'C',
    explanation:
      'Lengkara pitaken (kalimat tanya) nganggen kruna pitaken sakadi "Sira" (siapa) miwah puput antuk tanda pitaken (?). Conto sané patut: "Sira wastan guru Bahasa Bali di SDN 3 Lotim?"',
  },
  {
    id: 4,
    romawi: 'I',
    type: 'pg',
    topic: 'Kruna Pitaken',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    bobot: 1,
    difficulty: 'Sedang',
    text: '.... liu muridẽ di kelas enem ?\nKruna pitaken sane patut ring lengkara ba duur tuah…',
    options: [
      { id: 'A', text: 'Apa' },
      { id: 'B', text: 'Nyen' },
      { id: 'C', text: 'Dija' },
      { id: 'D', text: 'Kuda' },
    ],
    correctAnswer: 'D',
    explanation:
      'Kruna pitaken "Kuda" (berapa) kaanggén nakonang akéh utawi jumlah. Lengkara jangkepnyané dados: "Kuda liu muridẽ di kelas enem?"',
  },
  {
    id: 5,
    romawi: 'I',
    type: 'pg',
    topic: 'Identifikasi Jenis Lengkara (Patuduh)',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L2',
    bobot: 1,
    difficulty: 'Sedang',
    text: '“Cening, tusing dadi pesu yẽn suba nyaluk sandikala!” Lengkara punika conto lengkara ....',
    options: [
      { id: 'A', text: 'Pamidarta' },
      { id: 'B', text: 'Patuduh' },
      { id: 'C', text: 'Pitakẽn' },
      { id: 'D', text: 'Pangentos' },
    ],
    correctAnswer: 'B',
    explanation:
      'Lengkara “Cening, tusing dadi pesu yẽn suba nyaluk sandikala!” madaging pituduh/larangan mangda nénten medal ritatkala sandikala saha puput antuk tanda seru (!), dadosnyané marupa lengkara Patuduh.',
  },
  {
    id: 6,
    romawi: 'I',
    type: 'pg',
    topic: 'Lengkara Pamidarta (Pawarta)',
    elemen: 'Membaca dan Memirsa',
    levelKognitif: 'L1',
    bobot: 1,
    difficulty: 'Mudah',
    text: 'Uratiang lengkara ring sor! Lengkara pamidarta sanẽ patut tuah ....',
    options: [
      { id: 'A', text: 'Kude liun panak sampinẽ?' },
      { id: 'B', text: 'Nyen ngateh Putu ka sekolah?' },
      { id: 'C', text: 'Pulau Bali kaadanin Pulau Seribu Pura.' },
      { id: 'D', text: 'Jemakang bukunẽ ento!' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pilihan A lan B marupa lengkara pitaken (?), pilihan D marupa lengkara patuduh (!). Pilihan C ("Pulau Bali kaadanin Pulau Seribu Pura.") nyritayang informasi/pawarta tur puput antuk tanda titik (.), inggih punika lengkara pamidarta.',
  },
  {
    id: 7,
    romawi: 'I',
    type: 'pg',
    topic: 'Kruna & Lengkara Pitaken',
    elemen: 'Menulis',
    levelKognitif: 'L2',
    bobot: 1,
    difficulty: 'Sedang',
    text: 'Uratiang lengkara ring sor! Lengkara pitaken sanẽ patut tuah ....',
    options: [
      { id: 'A', text: 'Kuda adan murid barunẽ ento?' },
      { id: 'B', text: 'Pidan adan murid barunẽ ento?' },
      { id: 'C', text: 'Nyẽn adan murid barunẽ ento?' },
      { id: 'D', text: 'Dija adan murid barunẽ ento?' },
    ],
    correctAnswer: 'C',
    explanation:
      'Antuk nakonang parab/adan anak (siapa nama murid baru itu), kruna pitaken sané patut inggih punika "Nyẽn" (siapa): "Nyẽn adan murid barunẽ ento?"',
  },
  {
    id: 8,
    romawi: 'I',
    type: 'pg',
    topic: 'Wilangan Aksara Bali (Angka Bali)',
    elemen: 'Aksara Bali',
    levelKognitif: 'L2',
    bobot: 1,
    difficulty: 'Sedang',
    text: 'Sesuratan wilangan 2026 antuk aksara bali sanẽ patut tuah ....',
    options: [
      { id: 'A', text: 'Sesuratan Wilangan Aksara Bali (Pilihan 1)', imageUrl: q8OptA },
      { id: 'B', text: 'Sesuratan Wilangan Aksara Bali (Pilihan 2)', imageUrl: q8OptB },
      { id: 'C', text: 'Sesuratan Wilangan Aksara Bali (Pilihan 3)', imageUrl: q8OptC },
      { id: 'D', text: 'Sesuratan Wilangan Aksara Bali (Pilihan 4)', imageUrl: q8OptD },
    ],
    correctAnswer: 'A',
    explanation:
      'Wilangan 2026 kasurat antuk angka Bali: 2 (kalih), 0 (windu/nol), 2 (kalih), lan 6 (nenem). Sesuratan sané pinih patut inggih punika opsi A.',
  },
  {
    id: 9,
    romawi: 'I',
    type: 'pg',
    topic: 'Nyurat & Ngwacen Aksara Bali',
    elemen: 'Aksara Bali',
    levelKognitif: 'L2',
    bobot: 1,
    difficulty: 'Sedang',
    text: 'Sesuratan latin kruna di arep tuah ....',
    imageUrl: q9Aksara,
    imageAlt: 'Aksara Bali untuk soal nomor 9',
    imageCaption: 'Uratiang sesuratan Aksara Bali ring ajeng!',
    imageStyle: 'script',
    options: [
      { id: 'A', text: 'Meli baju' },
      { id: 'B', text: 'Mebaju' },
      { id: 'C', text: 'Mayah buku' },
      { id: 'D', text: 'Mayah baju' },
    ],
    correctAnswer: 'D',
    explanation:
      'Aksara Bali ring gambar punika kawangun antuk aksara Ma + Ya + Ha (gantungan Ba) + Ja (suku = u) + carik kalih, sané kawacen "Mayah baju".',
  },
  {
    id: 10,
    romawi: 'I',
    type: 'pg',
    topic: 'Nyurat & Ngwacen Aksara Bali',
    elemen: 'Aksara Bali',
    levelKognitif: 'L2',
    bobot: 1,
    difficulty: 'Sukar',
    text: 'Sesuratan latin kruna di arep tuah ....',
    imageUrl: q10Aksara,
    imageAlt: 'Aksara Bali untuk soal nomor 10',
    imageCaption: 'Uratiang sesuratan Aksara Bali ring ajeng!',
    imageStyle: 'script',
    options: [
      { id: 'A', text: 'Malali ka uma.' },
      { id: 'B', text: 'Malali kemo' },
      { id: 'C', text: 'Meli kunyit.' },
      { id: 'D', text: 'Mamula kunyit.' },
    ],
    correctAnswer: 'D',
    explanation:
      'Aksara Bali ring gambar punika kawangun antuk aksara Ma + Ma (suku = u) + La + Ka (suku = u) + Nya (ulu = i) + Ta (adeg-adeg) + carik kalih, sané kawacen "Mamula kunyit."',
  },
];
