import { describe, it, expect } from 'vitest'
import { periodeDari, daftarPeriode } from './periode'

describe('periode', () => {
  it('menentukan kuartal dari tanggal', () => {
    expect(periodeDari(new Date(2026, 11, 3))).toBe('2026-Q4')
    expect(periodeDari(new Date(2026, 0, 1))).toBe('2026-Q1')
    expect(periodeDari(new Date(2026, 5, 30))).toBe('2026-Q2')
  })

  it('daftar periode mundur dari kuartal berjalan, melewati pergantian tahun', () => {
    expect(daftarPeriode(new Date(2026, 1, 10), 3)).toEqual(['2026-Q1', '2025-Q4', '2025-Q3'])
  })
})
