# Aplikasi Penilaian Etika Profesi Programmer

Aplikasi web untuk menilai etika profesi programmer di startup software house. Pimpinan (CTO atau Tech Lead) memberi skor 1 sampai 5 pada 8 prinsip etika profesi, lalu aplikasi menghitung nilai akhir berbobot, menentukan kategori, dan memberi rekomendasi keputusan.

Tugas kelompok mata kuliah **Etika Profesi** ("Aplikasi Etika Profesi IT"). Prinsip etika diambil dari materi kuliah Bab 1, slide 15.

## Fitur

- **Dashboard:** rata-rata nilai tim, jumlah programmer per kategori, tabel peringkat, dan grafik batang dengan garis batas kategori. Bisa difilter per periode.
- **Matriks per periode:** semua programmer × 8 indikator dalam satu tabel. Skor rendah ditandai, dan baris bawah menampilkan rata-rata tim per indikator.
- **Kelola programmer:** tambah, ubah, hapus data programmer (nama, level, tim, tanggal bergabung).
- **Form penilaian:** skor 1 sampai 5 untuk tiap indikator, dengan pratinjau nilai dan kategori yang langsung berubah saat diisi. Satu programmer hanya bisa dinilai sekali per periode.
- **Hasil penilaian:** nilai akhir, kategori, rekomendasi, indikator yang perlu perhatian, rincian kontribusi tiap indikator, dan riwayat dari periode ke periode.

## Cara menilai

Ada 8 indikator. Integritas dan Kerahasiaan berbobot 20%, enam lainnya 10%, total 100%.

```
nilai akhir = Σ (skor / 5 × bobot)      rentang 20 sampai 100
```

| Nilai akhir | Kategori | Rekomendasi |
|---|---|---|
| 85 sampai 100 | Sangat Etis | Layak promosi / bonus |
| 70 sampai 84 | Etis | Pertahankan |
| 55 sampai 69 | Cukup Etis | Pembinaan / pelatihan |
| di bawah 55 | Kurang Etis | Surat Peringatan (SP) / evaluasi kontrak |

Contoh: skor 4, 4, 3, 4, 5, 4, 3, 4 menghasilkan nilai **78** (Etis). Rincian lengkap tiap indikator ada di [PRD.md](PRD.md) bagian 4 dan 5.

## Menjalankan

Butuh Node.js 20.19 atau lebih baru.

```bash
npm install
npm run dev       # buka http://localhost:5173
```

Perintah lain:

```bash
npm test          # uji logika perhitungan (Vitest)
npm run build     # build produksi ke folder dist/
npm run preview   # jalankan hasil build
```

## Catatan

- **Tanpa backend.** Semua data disimpan di memori browser. Saat halaman dimuat ulang, data kembali ke data contoh. Ini disengaja supaya demo selalu mulai dari keadaan yang sama.
- Data contoh (6 programmer, 2 periode: 2026-Q3 dan 2026-Q4) ada di `src/data/seed.js`.
- Semua rumus dan batas kategori ada di satu tempat, `src/lib/penilaian.js`.

## Teknologi

Vite, React 19, Tailwind CSS v4, Zustand, React Router, ApexCharts, Vitest.

## Dokumen

- [PRD.md](PRD.md): spesifikasi lengkap aplikasi
- [DESIGN.md](DESIGN.md): arah desain (warna, huruf, alasan tiap keputusan)
- [MATERI-1.md](MATERI-1.md): ringkasan materi kuliah yang menjadi dasar indikator
