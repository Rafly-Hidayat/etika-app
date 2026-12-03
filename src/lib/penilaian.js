// Satu-satunya tempat rumus dan batas kategori (PRD bagian 5). Halaman tidak menghitung sendiri.
import { INDIKATOR } from '../data/indikator'

const SKOR_MIN = 1
const SKOR_MAKS = 5

// Diurutkan dari batas tertinggi; kategori pertama yang terpenuhi dipakai.
const KATEGORI = [
  { min: 85, kategori: 'Sangat Etis', rekomendasi: 'Layak promosi / bonus', warna: 'hijau' },
  { min: 70, kategori: 'Etis', rekomendasi: 'Pertahankan', warna: 'biru' },
  { min: 55, kategori: 'Cukup Etis', rekomendasi: 'Pembinaan / pelatihan', warna: 'kuning' },
  { min: -Infinity, kategori: 'Kurang Etis', rekomendasi: 'Surat Peringatan (SP) / evaluasi kontrak', warna: 'merah' },
]

export const DAFTAR_KATEGORI = KATEGORI.map(({ min, ...k }) => k)

const skorValid = (n) => Number.isInteger(n) && n >= SKOR_MIN && n <= SKOR_MAKS

/**
 * Kontribusi tiap indikator = skor/5 × bobot.
 * @param {Record<string, number>} skor 8 kunci indikator, masing-masing 1–5
 * @returns {Array<{ kode: string, nama: string, definisi: string, perilaku: string, bobot: number, skor: number, kontribusi: number }>}
 */
export function rincianNilai(skor) {
  return INDIKATOR.map((ind) => {
    const n = skor?.[ind.kode]
    if (!skorValid(n)) throw new Error(`Skor ${ind.nama} harus bilangan bulat 1–5`)
    return { ...ind, skor: n, kontribusi: (n / SKOR_MAKS) * ind.bobot }
  })
}

/**
 * Nilai = Σ (skor/5 × bobot). Bobot total 100, jadi rentang 20–100.
 * @param {Record<string, number>} skor
 * @returns {number}
 */
export function hitungNilai(skor) {
  return rincianNilai(skor).reduce((total, r) => total + r.kontribusi, 0)
}

/**
 * @param {number} nilai
 * @returns {{ kategori: string, rekomendasi: string, warna: string }}
 */
export function tentukanKategori(nilai) {
  const { min, ...hasil } = KATEGORI.find((k) => nilai >= k.min)
  return hasil
}

/**
 * Indikator dengan skor terendah. Kosong bila skor terendah sudah 5 (tidak ada yang perlu perhatian).
 * @param {Record<string, number>} skor
 * @returns {Array<{ kode: string, nama: string, skor: number }>}
 */
export function indikatorTerlemah(skor) {
  const terendah = Math.min(...INDIKATOR.map((i) => skor[i.kode]))
  if (terendah >= SKOR_MAKS) return []
  return INDIKATOR.filter((i) => skor[i.kode] === terendah).map(({ kode, nama }) => ({ kode, nama, skor: terendah }))
}

/**
 * Satu penilaian per programmer: periode terbaru, atau periode tertentu bila `periode` diisi.
 * Format periode "YYYY-Qn" sehingga urutan string = urutan waktu.
 * @param {Array<{ programmerId: string, periode: string }>} daftar
 * @param {string} [periode]
 */
export function penilaianTerbaru(daftar, periode) {
  const perProgrammer = new Map()
  for (const p of daftar) {
    if (periode && p.periode !== periode) continue
    const lama = perProgrammer.get(p.programmerId)
    if (!lama || p.periode > lama.periode) perProgrammer.set(p.programmerId, p)
  }
  return [...perProgrammer.values()]
}

/** Tambahkan nilai, kategori, rekomendasi, warna ke objek penilaian (tanpa mengubah aslinya). */
export function lengkapiNilai(penilaian) {
  const nilai = hitungNilai(penilaian.skor)
  return { ...penilaian, nilai, ...tentukanKategori(nilai) }
}

/** Penilaian yang sudah dilengkapi nilai, urut dari nilai tertinggi. */
export function peringkat(daftar) {
  return daftar.map(lengkapiNilai).sort((a, b) => b.nilai - a.nilai)
}

/**
 * @param {Array<{ nilai: number, kategori: string }>} daftarBernilai hasil peringkat()
 * @returns {{ rataRata: number | null, perKategori: Record<string, number> }}
 */
export function ringkasan(daftarBernilai) {
  const perKategori = Object.fromEntries(DAFTAR_KATEGORI.map((k) => [k.kategori, 0]))
  for (const p of daftarBernilai) perKategori[p.kategori] += 1
  if (daftarBernilai.length === 0) return { rataRata: null, perKategori }
  const total = daftarBernilai.reduce((t, p) => t + p.nilai, 0)
  return { rataRata: Math.round((total / daftarBernilai.length) * 10) / 10, perKategori }
}

/**
 * Cegah dua penilaian untuk programmer dan periode yang sama.
 * @param {string} [kecualiId] id penilaian yang sedang diubah
 */
export function periodeSudahDinilai(daftar, programmerId, periode, kecualiId) {
  return daftar.some((p) => p.programmerId === programmerId && p.periode === periode && p.id !== kecualiId)
}

/**
 * Rata-rata skor tiap indikator dalam satu kelompok penilaian (mis. satu periode),
 * supaya pimpinan melihat prinsip mana yang lemah di level tim.
 * @param {Array<{ skor: Record<string, number> }>} daftar
 * @returns {Record<string, number | null>} null bila daftar kosong
 */
export function rataRataIndikator(daftar) {
  return Object.fromEntries(
    INDIKATOR.map((i) => {
      if (daftar.length === 0) return [i.kode, null]
      const total = daftar.reduce((t, p) => t + p.skor[i.kode], 0)
      return [i.kode, Math.round((total / daftar.length) * 10) / 10]
    }),
  )
}
