import { describe, it, expect } from 'vitest'
import { INDIKATOR } from '../data/indikator'
import {
  hitungNilai,
  tentukanKategori,
  indikatorTerlemah,
  penilaianTerbaru,
  periodeSudahDinilai,
  rincianNilai,
  peringkat,
  ringkasan,
  rataRataIndikator,
} from './penilaian'
import { SEED_PENILAIAN } from '../data/seed'

const skorSemua = (n) => Object.fromEntries(INDIKATOR.map((i) => [i.kode, n]))

const SKOR_BUDI = {
  standar_teknis: 4,
  kompetensi: 4,
  tanggung_jawab: 3,
  kepentingan_publik: 4,
  integritas: 5,
  objektivitas: 4,
  kerahasiaan: 3,
  perilaku_profesional: 4,
}

describe('hitungNilai', () => {
  it('bobot total 100', () => {
    expect(INDIKATOR.reduce((t, i) => t + i.bobot, 0)).toBe(100)
  })

  it('contoh Budi dari PRD menghasilkan 78', () => {
    expect(hitungNilai(SKOR_BUDI)).toBe(78)
  })

  it('semua skor 5 menghasilkan 100, semua skor 1 menghasilkan 20', () => {
    expect(hitungNilai(skorSemua(5))).toBe(100)
    expect(hitungNilai(skorSemua(1))).toBe(20)
  })

  it('melempar error bila ada skor kosong atau di luar 1–5', () => {
    expect(() => hitungNilai({ ...SKOR_BUDI, integritas: undefined })).toThrow()
    expect(() => hitungNilai({ ...SKOR_BUDI, integritas: 6 })).toThrow()
  })
})

describe('tentukanKategori', () => {
  it.each([
    [100, 'Sangat Etis', 'Layak promosi / bonus'],
    [85, 'Sangat Etis', 'Layak promosi / bonus'],
    [84, 'Etis', 'Pertahankan'],
    [78, 'Etis', 'Pertahankan'],
    [70, 'Etis', 'Pertahankan'],
    [69, 'Cukup Etis', 'Pembinaan / pelatihan'],
    [55, 'Cukup Etis', 'Pembinaan / pelatihan'],
    [54, 'Kurang Etis', 'Surat Peringatan (SP) / evaluasi kontrak'],
    [20, 'Kurang Etis', 'Surat Peringatan (SP) / evaluasi kontrak'],
  ])('nilai %i → %s', (nilai, kategori, rekomendasi) => {
    const hasil = tentukanKategori(nilai)
    expect(hasil.kategori).toBe(kategori)
    expect(hasil.rekomendasi).toBe(rekomendasi)
    expect(hasil.warna).toBeTruthy()
  })
})

describe('indikatorTerlemah', () => {
  it('contoh Budi: Tanggung Jawab dan Kerahasiaan (skor 3)', () => {
    const hasil = indikatorTerlemah(SKOR_BUDI)
    expect(hasil.map((i) => i.kode)).toEqual(['tanggung_jawab', 'kerahasiaan'])
    expect(hasil.every((i) => i.skor === 3)).toBe(true)
  })

  it('kosong bila semua skor 5 (tidak ada yang perlu perhatian)', () => {
    expect(indikatorTerlemah(skorSemua(5))).toEqual([])
  })
})

describe('penilaianTerbaru', () => {
  const daftar = [
    { id: 'a', programmerId: 'p1', periode: '2026-Q3' },
    { id: 'b', programmerId: 'p1', periode: '2026-Q4' },
    { id: 'c', programmerId: 'p2', periode: '2026-Q3' },
  ]

  it('ambil penilaian dengan periode terbaru per programmer', () => {
    expect(penilaianTerbaru(daftar).map((p) => p.id).sort()).toEqual(['b', 'c'])
  })

  it('dengan filter periode, hanya penilaian di periode itu', () => {
    expect(penilaianTerbaru(daftar, '2026-Q3').map((p) => p.id).sort()).toEqual(['a', 'c'])
  })

  describe('periodeSudahDinilai', () => {
    it('true bila programmer sudah punya penilaian di periode itu', () => {
      expect(periodeSudahDinilai(daftar, 'p1', '2026-Q3')).toBe(true)
      expect(periodeSudahDinilai(daftar, 'p2', '2026-Q4')).toBe(false)
    })

    it('mengabaikan penilaian yang sedang diubah', () => {
      expect(periodeSudahDinilai(daftar, 'p1', '2026-Q3', 'a')).toBe(false)
    })
  })
})

describe('rincianNilai', () => {
  it('kontribusi per indikator sama dengan tabel contoh Budi di PRD', () => {
    expect(rincianNilai(SKOR_BUDI).map((r) => r.kontribusi)).toEqual([8, 8, 6, 8, 20, 8, 12, 8])
  })
})

describe('peringkat & ringkasan', () => {
  const daftar = [
    { id: 'a', programmerId: 'p1', periode: '2026-Q4', skor: SKOR_BUDI }, // 78
    { id: 'b', programmerId: 'p2', periode: '2026-Q4', skor: skorSemua(5) }, // 100
    { id: 'c', programmerId: 'p3', periode: '2026-Q4', skor: skorSemua(1) }, // 20
  ]

  it('urut dari nilai tertinggi, lengkap dengan nilai dan kategori', () => {
    const hasil = peringkat(daftar)
    expect(hasil.map((p) => [p.id, p.nilai, p.kategori])).toEqual([
      ['b', 100, 'Sangat Etis'],
      ['a', 78, 'Etis'],
      ['c', 20, 'Kurang Etis'],
    ])
  })

  it('ringkasan: rata-rata (1 desimal) dan jumlah per kategori', () => {
    const { rataRata, perKategori } = ringkasan(peringkat(daftar))
    expect(rataRata).toBe(66)
    expect(perKategori).toEqual({ 'Sangat Etis': 1, Etis: 1, 'Cukup Etis': 0, 'Kurang Etis': 1 })
  })

  it('ringkasan data kosong: rata-rata null, semua kategori 0', () => {
    expect(ringkasan([]).rataRata).toBeNull()
    expect(Object.values(ringkasan([]).perKategori)).toEqual([0, 0, 0, 0])
  })
})

describe('data seed', () => {
  it('tampilan terbaru di dashboard memuat keempat kategori saat demo', () => {
    const { perKategori } = ringkasan(peringkat(penilaianTerbaru(SEED_PENILAIAN)))
    expect(Object.values(perKategori).every((n) => n > 0)).toBe(true)
  })
})

describe('rataRataIndikator', () => {
  it('rata-rata skor tiap indikator, dibulatkan 1 desimal', () => {
    const daftar = [{ skor: SKOR_BUDI }, { skor: skorSemua(5) }, { skor: skorSemua(5) }]
    const hasil = rataRataIndikator(daftar)
    expect(hasil.standar_teknis).toBe(4.7) // (4+5+5)/3 = 4.666…
    expect(hasil.integritas).toBe(5)
    expect(Object.keys(hasil)).toEqual(INDIKATOR.map((i) => i.kode))
  })

  it('data kosong: semua null', () => {
    expect(Object.values(rataRataIndikator([])).every((v) => v === null)).toBe(true)
  })
})
