import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Bahasa Bali
 * Materi Pokok: Pawarta, Pitaken, Pituduh, lan Aksara Bali
 *
 * Distribusi:
 * - 10 Soal Pilihan Ganda (PG), Bobot 1 Poin per Soal
 * Total Skor Maksimal: 10 Poin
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
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik memahami ciri dan contoh lengkara pamidarta (kalimat berita/pawarta) dalam Bahasa Bali.',
    indikatorSoal:
      'Disajikan empat pilihan kalimat Bahasa Bali, peserta didik dapat mengidentifikasi contoh lengkara pamidarta yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik memahami ciri dan contoh lengkara patuduh (kalimat pituduh/perintah atau nasihat) dalam Bahasa Bali.',
    indikatorSoal:
      'Disajikan empat pilihan kalimat Bahasa Bali, peserta didik dapat mengidentifikasi contoh lengkara patuduh yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik memahami ciri dan contoh lengkara pitaken (kalimat tanya) dalam Bahasa Bali.',
    indikatorSoal:
      'Disajikan empat pilihan kalimat Bahasa Bali, peserta didik dapat menentukan contoh lengkara pitaken yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  4: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik mampu menggunakan kruna pitaken (kata tanya Bahasa Bali) sesuai konteks kalimat.',
    indikatorSoal:
      'Disajikan kalimat tanya rumpang tentang jumlah siswa di kelas enam, peserta didik dapat melengkapi dengan kruna pitaken yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik mampu mengklasifikasikan jenis lengkara Bahasa Bali (pamidarta, patuduh, pitaken) berdasarkan isi dan tanda bacanya.',
    indikatorSoal:
      'Disajikan sebuah kalimat larangan berbahasa Bali, peserta didik dapat menentukan jenis lengkara tersebut sebagai lengkara patuduh.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'Membaca dan Memirsa',
    tujuanPembelajaran:
      'Peserta didik membedakan lengkara pamidarta dari lengkara pitaken dan lengkara patuduh.',
    indikatorSoal:
      'Disajikan beberapa kalimat Bahasa Bali, peserta didik dapat memilih kalimat yang termasuk lengkara pamidarta dengan benar.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Menulis',
    tujuanPembelajaran:
      'Peserta didik menerapkan kruna pitaken yang tepat untuk menanyakan identitas/nama orang dalam Bahasa Bali.',
    indikatorSoal:
      'Disajikan empat kalimat tanya dengan variasi kruna pitaken, peserta didik dapat memilih lengkara pitaken yang tepat untuk menanyakan nama murid baru.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca dan menuliskan wilangan (angka) menggunakan Aksara Bali dengan benar.',
    indikatorSoal:
      'Disajikan bilangan 2026 dan empat pilihan tulisan angka Bali, peserta didik dapat menentukan sesuratan wilangan 2026 dalam Aksara Bali yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca dan menyalin kruna (kata/frasa) beraksara Bali yang menggunakan gantungan dan pangangge suara ke huruf Latin.',
    indikatorSoal:
      'Disajikan gambar tulisan Aksara Bali, peserta didik dapat menentukan alih aksara Latin yang benar ("Mayah baju").',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Aksara Bali',
    tujuanPembelajaran:
      'Peserta didik mampu membaca dan menyalin frasa beraksara Bali yang menggunakan pangangge suara (suku, ulu) dan adeg-adeg ke huruf Latin.',
    indikatorSoal:
      'Disajikan gambar tulisan Aksara Bali, peserta didik dapat menentukan alih aksara Latin yang benar ("Mamula kunyit.").',
    levelKognitif: 'L2',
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
      : `Peserta didik mampu memahami dan menerapkan materi ${q.topic} pada pembelajaran Bahasa Bali Kelas VI.`);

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
  if (t.includes('aksara') || t.includes('wilangan') || t.includes('nyurat') || t.includes('ngwacen')) {
    return 'Aksara Bali';
  }
  if (t.includes('kruna pitaken')) {
    return 'Menulis';
  }
  return 'Membaca dan Memirsa';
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
