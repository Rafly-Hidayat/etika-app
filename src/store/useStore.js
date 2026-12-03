import { create } from 'zustand'
import { SEED_PROGRAMMER, SEED_PENILAIAN } from '../data/seed'

// Sengaja tanpa persist: refresh halaman = kembali ke data seed (lihat PRD bagian 2).
export const useStore = create((set) => ({
  programmer: SEED_PROGRAMMER,
  penilaian: SEED_PENILAIAN,

  tambahProgrammer: (data) => {
    const id = crypto.randomUUID()
    set((s) => ({ programmer: [...s.programmer, { ...data, id }] }))
    return id
  },
  ubahProgrammer: (id, data) =>
    set((s) => ({ programmer: s.programmer.map((p) => (p.id === id ? { ...p, ...data, id } : p)) })),
  hapusProgrammer: (id) =>
    set((s) => ({
      programmer: s.programmer.filter((p) => p.id !== id),
      penilaian: s.penilaian.filter((n) => n.programmerId !== id),
    })),

  tambahPenilaian: (data) => {
    const id = crypto.randomUUID()
    set((s) => ({ penilaian: [...s.penilaian, { ...data, id }] }))
    return id
  },
  ubahPenilaian: (id, data) =>
    set((s) => ({ penilaian: s.penilaian.map((n) => (n.id === id ? { ...n, ...data, id } : n)) })),
  hapusPenilaian: (id) => set((s) => ({ penilaian: s.penilaian.filter((n) => n.id !== id) })),
}))
