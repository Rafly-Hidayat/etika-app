// Data demo. Urutan skor: standar_teknis, kompetensi, tanggung_jawab, kepentingan_publik,
// integritas, objektivitas, kerahasiaan, perilaku_profesional.
import { INDIKATOR } from './indikator'

const skor = (...nilai) => Object.fromEntries(INDIKATOR.map((ind, i) => [ind.kode, nilai[i]]))

const PENILAI = 'Hendra Wijaya (CTO)'

export const SEED_PROGRAMMER = [
  { id: 'p1', nama: 'Budi Santoso', level: 'Senior', tim: 'Tim Payment', tanggalBergabung: '2023-02-01' },
  { id: 'p2', nama: 'Siti Rahma', level: 'Middle', tim: 'Tim Mobile', tanggalBergabung: '2024-05-13' },
  { id: 'p3', nama: 'Andi Pratama', level: 'Junior', tim: 'Tim Web Klien', tanggalBergabung: '2025-08-04' },
  { id: 'p4', nama: 'Dimas Saputra', level: 'Middle', tim: 'Tim Payment', tanggalBergabung: '2024-01-15' },
  { id: 'p5', nama: 'Nadia Putri', level: 'Senior', tim: 'Tim Mobile', tanggalBergabung: '2022-10-03' },
  { id: 'p6', nama: 'Fajar Nugroho', level: 'Junior', tim: 'Tim Web Klien', tanggalBergabung: '2026-03-02' },
]

const q3 = { periode: '2026-Q3', penilai: PENILAI, tanggal: '2026-09-30' }
const q4 = { periode: '2026-Q4', penilai: PENILAI, tanggal: '2026-11-30' }

// Nilai di komentar = hasil hitungNilai, untuk cek cepat saat demo.
export const SEED_PENILAIAN = [
  { id: 'n1', programmerId: 'p1', ...q3, skor: skor(4, 4, 3, 4, 5, 4, 3, 4), catatan: 'Beberapa task lewat deadline. Pernah membagikan file konfigurasi lewat chat tim.' }, // 78
  { id: 'n2', programmerId: 'p1', ...q4, skor: skor(5, 4, 4, 4, 5, 4, 4, 5), catatan: 'Mulai rutin menulis test.' }, // 88
  { id: 'n3', programmerId: 'p2', ...q4, skor: skor(5, 5, 5, 4, 5, 5, 5, 5), catatan: '' }, // 98
  { id: 'n4', programmerId: 'p3', ...q3, skor: skor(3, 3, 3, 3, 3, 3, 4, 3), catatan: 'Sering melewati deadline.' }, // 64
  { id: 'n5', programmerId: 'p3', ...q4, skor: skor(3, 4, 3, 4, 4, 3, 4, 3), catatan: '' }, // 72
  { id: 'n6', programmerId: 'p4', ...q4, skor: skor(3, 3, 2, 3, 3, 3, 2, 3), catatan: 'Pernah commit API key ke repo publik.' }, // 54
  { id: 'n7', programmerId: 'p5', ...q3, skor: skor(4, 5, 4, 4, 4, 4, 5, 4), catatan: '' }, // 86
  { id: 'n8', programmerId: 'p5', ...q4, skor: skor(3, 4, 3, 3, 4, 3, 3, 3), catatan: 'Laporan progres tidak sesuai kondisi.' }, // 66
  { id: 'n9', programmerId: 'p6', ...q4, skor: skor(2, 3, 2, 3, 2, 3, 1, 2), catatan: 'Menyalin kode berlisensi tanpa izin.' }, // 42
]
