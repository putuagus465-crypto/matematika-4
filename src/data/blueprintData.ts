import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Matematika
 * Materi Pokok: Rasio
 *
 * Distribusi:
 * - 30 Soal Pilihan Ganda (PG), Bobot 1 Poin per Soal
 * Total Skor Maksimal: 30 Poin
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik memahami konsep rasio dan menggunakan bahasa rasio untuk menjelaskan hubungan perbandingan antara dua besaran.',
    indikatorSoal:
      'Disajikan data banyak siswa laki-laki dan perempuan dalam satu kelas, peserta didik dapat menyatakan rasio bagian terhadap bagian dengan benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menentukan kesamaan rasio dan menyederhanakan rasio ke bentuk paling sederhana.',
    indikatorSoal:
      'Peserta didik dapat menyederhanakan rasio dua bilangan (8 : 12) ke bentuk paling sederhana.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik membedakan rasio bagian terhadap bagian dan rasio bagian terhadap keseluruhan.',
    indikatorSoal:
      'Disajikan jumlah dua jenis buah dalam keranjang, peserta didik dapat menentukan rasio satu jenis buah terhadap seluruh buah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio satuan untuk menyelesaikan masalah sehari-hari terkait harga barang.',
    indikatorSoal:
      'Disajikan harga total beberapa buku tulis, peserta didik dapat menghitung harga satuan 1 buku tulis.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio satuan yang berkaitan dengan jarak dan waktu tempuh (kecepatan).',
    indikatorSoal:
      'Disajikan jarak tempuh mobil dalam waktu tertentu, peserta didik dapat menentukan jarak yang ditempuh setiap 1 jam.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menyatakan dan menyederhanakan rasio dua besaran sesuai urutan yang diminta.',
    indikatorSoal:
      'Disajikan banyak kelereng merah dan biru, peserta didik dapat menentukan rasio kelereng biru terhadap merah dalam bentuk paling sederhana.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio satuan terkait upah dan lama waktu kerja.',
    indikatorSoal:
      'Disajikan total upah pekerja selama beberapa jam kerja, peserta didik dapat menghitung upah per jam.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mengidentifikasi dan menentukan rasio yang senilai dengan rasio tertentu.',
    indikatorSoal:
      'Peserta didik dapat memilih pasangan rasio yang senilai dengan 3 : 4.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio satuan harga per kilogram dalam transaksi sehari-hari.',
    indikatorSoal:
      'Disajikan harga pembelian 3 kg beras, peserta didik dapat menentukan harga 1 kg beras.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menyelesaikan soal cerita rasio bagian terhadap bagian dengan menentukan salah satu bagian terlebih dahulu.',
    indikatorSoal:
      'Disajikan jumlah total anggota tim dan banyak anggota perempuan, peserta didik dapat menentukan rasio sederhana anggota laki-laki terhadap perempuan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio bagian terhadap keseluruhan dalam bentuk paling sederhana dari data kontekstual.',
    indikatorSoal:
      'Disajikan data kegemaran olahraga dari 30 siswa, peserta didik dapat menentukan rasio penyuka bulu tangkis terhadap seluruh siswa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik membandingkan dua rasio satuan untuk mengambil keputusan harga yang lebih murah.',
    indikatorSoal:
      'Disajikan penawaran harga pensil di dua toko berbeda, peserta didik dapat membandingkan harga satuan dan memilih pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menentukan nilai suatu besaran menggunakan rasio senilai jika nilai besaran lain diketahui.',
    indikatorSoal:
      'Disajikan rasio banyak kambing terhadap sapi dan jumlah sapi, peserta didik dapat menghitung banyak kambing.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio satuan volume terhadap waktu (debit aliran air).',
    indikatorSoal:
      'Disajikan volume air yang mengalir dari keran selama 8 menit, peserta didik dapat menentukan banyak air yang mengalir setiap menit.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menerapkan konsep rasio untuk menentukan ukuran bangun datar.',
    indikatorSoal:
      'Disajikan rasio panjang dan lebar persegi panjang serta ukuran lebarnya, peserta didik dapat menghitung panjang persegi panjang tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menggunakan rasio satuan dan perbandingan senilai untuk memecahkan masalah sehari-hari.',
    indikatorSoal:
      'Disajikan banyak halaman buku yang dibaca dalam 4 hari, peserta didik dapat menghitung banyak halaman yang dibaca dalam 7 hari dengan kecepatan tetap.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menentukan nilai masing-masing besaran jika diketahui rasio dan jumlah kedua besaran.',
    indikatorSoal:
      'Disajikan rasio uang dua orang beserta jumlah uang mereka, peserta didik dapat menentukan besar uang salah satu orang.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menggunakan rasio senilai pada takaran resep makanan.',
    indikatorSoal:
      'Disajikan perbandingan takaran tepung dan telur pada resep kue, peserta didik dapat menghitung kebutuhan tepung untuk jumlah telur tertentu.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio satuan jarak tempuh terhadap konsumsi bahan bakar.',
    indikatorSoal:
      'Disajikan jarak tempuh sepeda motor dengan 3 liter bensin, peserta didik dapat menghitung jarak tempuh untuk 1 liter bensin.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menentukan rasio bagian sisa terhadap keseluruhan dalam bentuk paling sederhana.',
    indikatorSoal:
      'Disajikan jumlah telur seluruhnya dan jumlah telur yang pecah, peserta didik dapat menentukan rasio sederhana telur tidak pecah terhadap seluruh telur.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menentukan jumlah keseluruhan dua besaran berdasarkan rasio dan nilai salah satu besaran.',
    indikatorSoal:
      'Disajikan rasio buku cerita dan buku pelajaran serta banyak buku pelajaran, peserta didik dapat menghitung banyak seluruh buku di rak.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik memecahkan masalah perbandingan senilai yang melibatkan hasil produksi dan waktu pengerjaan.',
    indikatorSoal:
      'Disajikan banyak baju yang diselesaikan penjahit dalam 6 hari, peserta didik dapat menentukan waktu yang dibutuhkan untuk menyelesaikan 30 baju.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menentukan nilai bagian pelengkap (sisa) berdasarkan rasio bagian terhadap keseluruhan.',
    indikatorSoal:
      'Disajikan rasio uang untuk membeli makanan terhadap seluruh uang saku dan total uang saku, peserta didik dapat menghitung sisa uang yang tidak digunakan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menganalisis dan menyelesaikan masalah yang diketahui rasio serta selisih dua besaran.',
    indikatorSoal:
      'Disajikan rasio umur ayah dan anak beserta selisih umurnya, peserta didik dapat menentukan umur anak tersebut.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menggabungkan dua rasio yang saling terkait menjadi rasio tiga besaran.',
    indikatorSoal:
      'Disajikan rasio kelereng Adi : Budi dan Budi : Candra, peserta didik dapat menentukan rasio Adi : Budi : Candra.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik memecahkan masalah penalaran yang melibatkan rasio tiga besaran dan selisih dua bagian.',
    indikatorSoal:
      'Disajikan rasio kelereng merah, hijau, dan kuning serta selisih kelereng hijau dan merah, peserta didik dapat menentukan banyak seluruh kelereng.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menganalisis perubahan rasio bagian terhadap keseluruhan akibat penambahan data baru.',
    indikatorSoal:
      'Disajikan jumlah awal siswa dan rasio laki-laki terhadap perempuan lalu bertambah siswa perempuan baru, peserta didik dapat menentukan rasio laki-laki terhadap seluruh siswa sekarang.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik memecahkan masalah kontekstual pembagian tiga besaran berdasarkan rasio dan selisih bagian terbesar dengan terkecil.',
    indikatorSoal:
      'Disajikan rasio pembagian uang kepada tiga anak dan selisih penerimaan terbesar dan terkecil, peserta didik dapat menentukan jumlah seluruh uang.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik menerapkan konsep rasio campuran untuk menentukan volume salah satu bahan dari total campuran.',
    indikatorSoal:
      'Disajikan rasio campuran cat putih dan biru untuk warna biru muda, peserta didik dapat menentukan banyak cat putih untuk membuat 20 liter campuran.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik menghubungkan konsep pecahan dengan rasio untuk memecahkan masalah selisih dua besaran.',
    indikatorSoal:
      'Disajikan bagian pecahan buku fiksi dari seluruh buku dan selisih banyak buku nonfiksi terhadap buku fiksi, peserta didik dapat menghitung banyak buku fiksi.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  const elemen = q.elemen || (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif || (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu memahami dan menerapkan konsep ${q.topic} pada pembelajaran Matematika Kelas VI.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan permasalahan kontekstual tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot ?? (def ? def.bobotSkor : q.type === 'pgk' ? 2 : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (
    t.includes('harga') ||
    t.includes('kecepatan') ||
    t.includes('upah') ||
    t.includes('debit') ||
    t.includes('bahan bakar') ||
    t.includes('satuan')
  ) {
    return 'Pengukuran';
  }
  if (
    t.includes('selisih') ||
    t.includes('jumlah') ||
    t.includes('senilai') ||
    t.includes('campuran') ||
    t.includes('bangun datar') ||
    t.includes('menentukan nilai') ||
    t.includes('sisa')
  ) {
    return 'Aljabar';
  }
  return 'Bilangan';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  const elemenCountMap: Record<string, number> = {};
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan konsep pada konteks nyata',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & memecahkan masalah kompleks',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const hasMultipleTypes = typeCountMap.pgk > 0 || typeCountMap.pgk_kategori > 0;
  const typeDistribution = [
    {
      type: 'pg',
      label: hasMultipleTypes ? 'Romawi I • Pilihan Ganda (1 Poin)' : 'Pilihan Ganda (1 Poin)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    ...(typeCountMap.pgk > 0
      ? [
          {
            type: 'pgk',
            label: 'Romawi II • PG Kompleks (2 Poin)',
            count: typeCountMap.pgk,
            percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
          },
        ]
      : []),
    ...(typeCountMap.pgk_kategori > 0
      ? [
          {
            type: 'pgk_kategori',
            label: 'Benar / Salah (PGK Kategori)',
            count: typeCountMap.pgk_kategori,
            percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
          },
        ]
      : []),
  ];

  const maxTotalScore = blueprints.reduce((sum, bp) => sum + (bp.bobotSkor || 1), 0);

  return {
    total,
    maxTotalScore,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
