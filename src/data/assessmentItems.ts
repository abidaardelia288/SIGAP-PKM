import { AssessmentItem, AssessmentResponse } from '../types/game';

/**
 * CATATAN PENELITI / TIM AHLI:
 * Delapan butir pernyataan di bawah ini merupakan rancangan awal (draft prototipe)
 * untuk mengukur keyakinan diri siswa sebagai bystander (Bystander Self-Efficacy).
 * Konten pertanyaan ini disusun agar mudah diedit dan diganti dengan instrumen
 * psikologi tervalidasi serta disetujui tim ahli sebelum pengambilan data lapangan.
 */
export const ASSESSMENT_ITEMS: AssessmentItem[] = [
  {
    id: 'bse_1',
    code: 'Item 1',
    text: 'Aku berani membantu teman yang sedang diejek.',
    aspect: 'Keberanian Menolong',
  },
  {
    id: 'bse_2',
    code: 'Item 2',
    text: 'Aku bisa mengajak teman lain untuk membantu anak yang dikucilkan.',
    aspect: 'Mengajak Dukungan Sebaya',
  },
  {
    id: 'bse_3',
    code: 'Item 3',
    text: 'Aku tahu cara meminta bantuan guru ketika melihat teman dirundung.',
    aspect: 'Melapor ke Orang Dewasa',
  },
  {
    id: 'bse_4',
    code: 'Item 4',
    text: 'Aku berani menemani teman yang sedang sedih karena diejek.',
    aspect: 'Empati & Pendampingan',
  },
  {
    id: 'bse_5',
    code: 'Item 5',
    text: 'Aku bisa mengalihkan perhatian ketika melihat teman diganggu.',
    aspect: 'Strategi Mengalihkan Situasi',
  },
  {
    id: 'bse_6',
    code: 'Item 6',
    text: 'Aku mampu memilih tindakan yang aman ketika melihat perundungan.',
    aspect: 'Keselamatan Bertindak',
  },
  {
    id: 'bse_7',
    code: 'Item 7',
    text: 'Aku percaya diri mengajak teman untuk tidak ikut mengejek.',
    aspect: 'Menolak Peran Reinforcer',
  },
  {
    id: 'bse_8',
    code: 'Item 8',
    text: 'Aku bisa melaporkan kejadian perundungan kepada orang dewasa yang dipercaya.',
    aspect: 'Kepercayaan Mencari Bantuan',
  },
];

export interface ScaleOption {
  value: number;
  label: string;
  shortLabel: string;
  accentColor: string;
  bgTint: string;
}

export const LIKERT_EXPRESSION_SCALE: ScaleOption[] = [
  {
    value: 1,
    label: 'Sangat Tidak Yakin',
    shortLabel: 'Sangat Tidak Yakin',
    accentColor: '#D9536F',
    bgTint: '#FDE8ED',
  },
  {
    value: 2,
    label: 'Tidak Yakin',
    shortLabel: 'Tidak Yakin',
    accentColor: '#E07A5F',
    bgTint: '#FDEEE9',
  },
  {
    value: 3,
    label: 'Cukup Yakin',
    shortLabel: 'Cukup Yakin',
    accentColor: '#C99018',
    bgTint: '#FFF6DB',
  },
  {
    value: 4,
    label: 'Yakin',
    shortLabel: 'Yakin',
    accentColor: '#2D9B86',
    bgTint: '#E5F7F3',
  },
  {
    value: 5,
    label: 'Sangat Yakin',
    shortLabel: 'Sangat Yakin',
    accentColor: '#173D69',
    bgTint: '#E6EEF8',
  },
];

export function calculateTotalScore(responses: AssessmentResponse[]): number {
  return responses.reduce((sum, item) => sum + item.score, 0);
}

export function calculateAverageScore(responses: AssessmentResponse[]): number {
  if (responses.length === 0) return 0;
  return Number((calculateTotalScore(responses) / responses.length).toFixed(2));
}

export const MAX_ASSESSMENT_SCORE = ASSESSMENT_ITEMS.length * 5;
export const MIN_ASSESSMENT_SCORE = ASSESSMENT_ITEMS.length * 1;
