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
      'Peserta didik memahami konsep rasio sebagai perbandingan dua besaran yang sejenis.',
    indikatorSoal:
      'Disajikan data jumlah siswa laki-laki dan perempuan di kelas, peserta didik dapat menyatakan rasio siswa laki-laki terhadap perempuan dengan urutan yang benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menyederhanakan rasio dua bilangan bulat menggunakan FPB.',
    indikatorSoal:
      'Disajikan rasio 8 : 12, peserta didik dapat menentukan bentuk rasio paling sederhana.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik memahami rasio bagian terhadap keseluruhan (part-to-whole).',
    indikatorSoal:
      'Disajikan diagram keranjang berisi 5 apel dan 7 jeruk, peserta didik dapat menentukan rasio banyak apel terhadap seluruh buah.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio satuan (harga per satu barang) dari harga total.',
    indikatorSoal:
      'Disajikan ilustrasi pembelian 4 buku tulis seharga Rp20.000,00, peserta didik dapat menghitung harga 1 buku tulis.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio satuan jarak per satuan waktu (kecepatan tetap).',
    indikatorSoal:
      'Disajikan cerita dan ilustrasi mobil menempuh 180 km dalam 3 jam, peserta didik dapat menghitung jarak yang ditempuh tiap 1 jam.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menyusun dan menyederhanakan rasio sesuai urutan besaran yang ditanyakan.',
    indikatorSoal:
      'Disajikan banyak kelereng merah dan biru, peserta didik dapat menentukan rasio kelereng biru terhadap merah dalam bentuk paling sederhana.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio satuan upah per jam kerja.',
    indikatorSoal:
      'Disajikan informasi upah Rp150.000,00 untuk 5 jam kerja, peserta didik dapat menentukan upah pekerja setiap jam.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik memahami konsep rasio senilai melalui perkalian suku dengan bilangan yang sama.',
    indikatorSoal:
      'Disajikan rasio 3 : 4, peserta didik dapat memilih rasio lain yang senilai.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio satuan harga per kilogram.',
    indikatorSoal:
      'Disajikan informasi harga 3 kg beras Rp45.000,00, peserta didik dapat menghitung harga 1 kg beras.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio bagian terhadap bagian dari data jumlah total dan satu bagian.',
    indikatorSoal:
      'Disajikan total 14 anggota tim dengan 6 perempuan, peserta didik dapat menentukan rasio sederhana anggota laki-laki terhadap perempuan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio bagian komplemen terhadap keseluruhan dalam bentuk sederhana.',
    indikatorSoal:
      'Disajikan data hobi 30 siswa (18 sepak bola, sisanya bulu tangkis), peserta didik dapat menentukan rasio penyuka bulu tangkis terhadap seluruh siswa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu membandingkan dua rasio satuan untuk mengambil keputusan belanja paling ekonomis.',
    indikatorSoal:
      'Disajikan ilustrasi perbandingan harga paket pensil Toko A dan Toko B, peserta didik dapat menyimpulkan toko yang lebih murah beserta harga satuannya.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menyelesaikan masalah proporsi sederhana menggunakan kesamaan rasio.',
    indikatorSoal:
      'Disajikan ilustrasi peternakan dengan rasio kambing : sapi = 5 : 3 dan banyak sapi 12 ekor, peserta didik dapat menentukan banyak kambing.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio satuan volume per menit (debit).',
    indikatorSoal:
      'Disajikan data keran mengalirkan 96 liter air selama 8 menit, peserta didik dapat menghitung banyak air yang mengalir tiap menit.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan rasio panjang dan lebar pada bangun datar persegi panjang.',
    indikatorSoal:
      'Disajikan diagram persegi panjang dengan rasio panjang : lebar = 7 : 4 dan lebar 16 cm, peserta didik dapat menghitung panjang persegi panjang.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menyelesaikan masalah perbandingan senilai melalui metode satuan.',
    indikatorSoal:
      'Disajikan laju membaca 120 halaman dalam 4 hari, peserta didik dapat menghitung banyak halaman yang dibaca dalam 7 hari.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan nilai suatu besaran jika diketahui rasio dan jumlah kedua besaran.',
    indikatorSoal:
      'Disajikan rasio uang Dina : Rina = 2 : 5 dengan jumlah Rp84.000,00, peserta didik dapat menghitung besar uang Rina.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menerapkan rasio senilai pada skala takaran resep.',
    indikatorSoal:
      'Disajikan ilustrasi resep 2 cangkir tepung untuk 3 telur, peserta didik dapat menghitung takaran tepung untuk 9 butir telur.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan rasio satuan jarak tempuh per liter bahan bakar.',
    indikatorSoal:
      'Disajikan ilustrasi sepeda motor menempuh 135 km dengan 3 liter bensin, peserta didik dapat menghitung jarak tempuh per 1 liter bensin.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menghitung sisa bagian dan menyatakannya sebagai rasio sederhana terhadap keseluruhan.',
    indikatorSoal:
      'Disajikan data 40 telur dengan 6 butir pecah, peserta didik dapat menentukan rasio sederhana telur tidak pecah terhadap seluruh telur.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  21: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan jumlah keseluruhan dua besaran dari rasio dan nilai satu bagian.',
    indikatorSoal:
      'Disajikan rasio buku cerita : pelajaran = 4 : 9 dengan buku pelajaran 36 buah, peserta didik dapat menghitung banyak seluruh buku.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan waktu pengerjaan menggunakan prinsip perbandingan senilai.',
    indikatorSoal:
      'Disajikan data penjahit menyelesaikan 18 baju dalam 6 hari, peserta didik dapat menghitung waktu untuk menyelesaikan 30 baju.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu menghitung nilai bagian komplemen berdasarkan rasio bagian terhadap keseluruhan.',
    indikatorSoal:
      'Disajikan rasio uang makanan terhadap seluruh uang saku 2 : 5 dengan uang saku Rp25.000,00, peserta didik dapat menghitung sisa uang yang tidak digunakan untuk makanan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  24: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu memecahkan masalah rasio dua besaran yang diketahui selisihnya.',
    indikatorSoal:
      'Disajikan rasio umur ayah : anak = 8 : 3 dengan selisih 25 tahun, peserta didik dapat menentukan umur anak.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menggabungkan dua rasio bertingkat menjadi satu rasio tiga besaran.',
    indikatorSoal:
      'Disajikan rasio Adi : Budi = 2 : 3 dan Budi : Candra = 4 : 5, peserta didik dapat menentukan rasio Adi : Budi : Candra.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  26: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu memecahkan masalah rasio tiga besaran berdasarkan selisih dua bagian.',
    indikatorSoal:
      'Disajikan rasio kelereng merah : hijau : kuning = 3 : 5 : 4 dengan selisih hijau dan merah 10 butir, peserta didik dapat menghitung jumlah seluruh kelereng.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menganalisis perubahan rasio setelah terjadi penambahan salah satu besaran.',
    indikatorSoal:
      'Disajikan 36 siswa dengan rasio laki-laki : perempuan = 4 : 5 lalu masuk 4 perempuan baru, peserta didik dapat menentukan rasio laki-laki terhadap seluruh siswa sekarang.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Aljabar',
    tujuanPembelajaran:
      'Peserta didik mampu menyelesaikan soal cerita pembagian uang tiga besaran dengan selisih bagian ekstrem.',
    indikatorSoal:
      'Disajikan rasio pembagian uang 2 : 3 : 5 dengan selisih terbesar dan terkecil Rp30.000,00, peserta didik dapat menghitung jumlah seluruh uang.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Pengukuran',
    tujuanPembelajaran:
      'Peserta didik mampu menentukan komposisi bahan campuran untuk mencapai volume target berdasarkan rasio.',
    indikatorSoal:
      'Disajikan diagram campuran 3 L cat putih dan 2 L cat biru untuk target 20 L cat biru muda, peserta didik dapat menghitung kebutuhan cat putih.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Bilangan',
    tujuanPembelajaran:
      'Peserta didik mampu mengaitkan konsep pecahan bagian-keseluruhan dengan selisih rasio untuk memecahkan masalah.',
    indikatorSoal:
      'Disajikan model pita 3/8 buku fiksi dan sisanya nonfiksi dengan selisih 150 buah, peserta didik dapat menentukan banyak buku fiksi.',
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
      : `Disajikan soal kontekstual tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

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
    t.includes('kecepatan') ||
    t.includes('debit') ||
    t.includes('bangun') ||
    t.includes('bahan bakar') ||
    t.includes('campuran')
  ) {
    return 'Pengukuran';
  }
  if (
    t.includes('senilai') ||
    t.includes('selisih') ||
    t.includes('jumlah') ||
    t.includes('bertingkat') ||
    t.includes('perubahan') ||
    t.includes('resep')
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
