// Kelas Tailwind bersama. Ditulis utuh (bukan dirangkai) supaya terdeteksi Tailwind saat build.

// Satu sumber warna kategori untuk semua halaman (aturan CLAUDE.md).
// labelBatang: putih hanya lolos kontras AA di biru dan merah; hijau dan kuning pakai teks gelap.
export const WARNA = {
  hijau: {
    badge: 'bg-emerald-50 text-emerald-800 ring-emerald-600/25',
    titik: 'bg-emerald-500',
    teks: 'text-emerald-700',
    panel: 'border-emerald-200 bg-emerald-50/60',
    hex: '#059669',
    labelBatang: '#1d1c1a',
  },
  biru: {
    badge: 'bg-blue-50 text-blue-800 ring-blue-600/25',
    titik: 'bg-blue-500',
    teks: 'text-blue-700',
    panel: 'border-blue-200 bg-blue-50/60',
    hex: '#2563eb',
    labelBatang: '#ffffff',
  },
  kuning: {
    badge: 'bg-amber-50 text-amber-900 ring-amber-600/30',
    titik: 'bg-amber-500',
    teks: 'text-amber-700',
    panel: 'border-amber-200 bg-amber-50/60',
    hex: '#d97706',
    labelBatang: '#1d1c1a',
  },
  merah: {
    badge: 'bg-red-50 text-red-800 ring-red-600/25',
    titik: 'bg-red-500',
    teks: 'text-red-700',
    panel: 'border-red-200 bg-red-50/60',
    hex: '#dc2626',
    labelBatang: '#ffffff',
  },
}

// Batas tinggi tabel peringkat dan grafik (kira-kira 7 baris / 10 batang); sisanya digulir di dalam kartu
// supaya tim besar tidak membuat dashboard memanjang.
export const TINGGI_MAKS = 'max-h-[30rem]'

export const KARTU = 'rounded-2xl border border-garis bg-permukaan shadow-[0_1px_0_rgba(29,28,26,0.04)]'

// min-h-11 = 44px, batas minimal area sentuh. Hover diberi garis bawah (bukan hanya warna)
// supaya tetap terbaca di proyektor yang kontrasnya rendah.
const TOMBOL = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold underline-offset-4 transition-colors duration-150 hover:not-disabled:underline active:not-disabled:translate-y-px disabled:cursor-not-allowed disabled:opacity-40'
export const TOMBOL_UTAMA = `${TOMBOL} bg-tinta text-white hover:bg-black active:bg-black/80`
export const TOMBOL_KEDUA = `${TOMBOL} border border-garis bg-permukaan text-tinta hover:border-tinta active:bg-kertas`
export const TOMBOL_BAHAYA = `${TOMBOL} text-red-700 hover:bg-red-50 active:bg-red-100`

// Huruf biasa (bukan kapital): huruf kapital disimpan untuk kepala tabel saja (DESIGN.md).
export const LABEL = 'block text-sm font-semibold text-redup'
export const INPUT = 'mt-1.5 min-h-11 w-full rounded-lg border border-garis bg-white px-3 py-2 text-sm text-tinta placeholder:text-redup hover:border-redup aria-invalid:border-red-500'

// Panah kustom ada di index.css (.pilihan);
export const SELECT = `${INPUT} pilihan`

export const formatTanggal = (iso) =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Tanpa tanggal'
