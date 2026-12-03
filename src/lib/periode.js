// Periode penilaian per kuartal, format "YYYY-Qn".

/** @param {Date} [tanggal] */
export function periodeDari(tanggal = new Date()) {
  return `${tanggal.getFullYear()}-Q${Math.floor(tanggal.getMonth() / 3) + 1}`
}

/**
 * Pilihan periode untuk form: kuartal berjalan lalu mundur `jumlah` kuartal.
 * @param {Date} [tanggal]
 * @param {number} [jumlah]
 */
export function daftarPeriode(tanggal = new Date(), jumlah = 8) {
  const awal = new Date(tanggal.getFullYear(), tanggal.getMonth() - (tanggal.getMonth() % 3), 1)
  return Array.from({ length: jumlah }, (_, i) => periodeDari(new Date(awal.getFullYear(), awal.getMonth() - i * 3, 1)))
}

// "sv-SE" memberi format YYYY-MM-DD dalam zona waktu lokal (toISOString memakai UTC).
export const tanggalHariIni = () => new Date().toLocaleDateString('sv-SE')
