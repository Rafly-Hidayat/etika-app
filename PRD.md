# PRD: Aplikasi Penilaian Etika Profesi Programmer

**Mata kuliah:** Etika Profesi (tugas kelompok "Aplikasi Etika Profesi IT")
**Bidang:** Programmer
**Studi kasus:** Startup software house
**Stack:** React.js (Vite), Tailwind CSS, Zustand, ApexCharts, data in-memory (tanpa API/backend)

---

## 1. Latar belakang

Di startup software house, kualitas kerja programmer tidak cukup dinilai dari kode yang selesai. Cara mereka bekerja juga perlu dinilai: apakah jujur soal bug, menjaga data klien, tidak menjiplak kode, dan menghormati kepentingan pengguna. Materi Bab 1 menyebut bahwa dengan etika profesi, kaum profesional diharapkan "dapat bekerja sebaik mungkin, serta dapat mempertanggung jawabkan tugas yang dilakukan", dan profesional TI akan mendapat kepercayaan masyarakat bila ada "kesadaran kuat untuk mengindahkan etika profesi".

Selama ini pimpinan (CTO / Tech Lead) menilai programmer secara subjektif. Aplikasi ini memberi alat penilaian terstruktur berdasarkan **8 prinsip etika profesi** (Bab 1, slide 15) sehingga keputusan seperti promosi, pembinaan, atau teguran punya dasar yang jelas.

## 2. Tujuan

1. Menilai etika profesi dan kinerja profesional programmer secara terukur.
2. Menghasilkan nilai, kategori, dan rekomendasi keputusan untuk pimpinan.
3. Menampilkan rekap dan peringkat agar pimpinan bisa membandingkan antar programmer.

**Di luar cakupan:** login/multi-user, backend/database, ekspor PDF, penyimpanan permanen (data kembali ke data awal saat halaman di-refresh).

## 3. Pengguna

| Peran | Kebutuhan |
|---|---|
| Pimpinan (CTO / Tech Lead) | Mengisi penilaian, melihat hasil dan rekomendasi, membandingkan programmer |

Hanya satu peran. Tidak ada login.

## 4. Indikator penilaian

Nama dan definisi prinsip diambil dari materi Bab 1 slide 15 ("Macam prinsip etika profesi"). Kolom "Perilaku programmer" adalah terjemahan kelompok ke konteks programmer di software house.

| Kode | Prinsip (materi) | Definisi (materi) | Perilaku programmer yang dinilai | Bobot |
|---|---|---|---|---|
| `standar_teknis` | Standar Teknis | Profesi dilakukan sesuai keahlian | Mengikuti coding standard tim, lolos code review, menulis test, dokumentasi memadai | 10% |
| `kompetensi` | Kompetensi | Melaksanakan pekerjaan sesuai jasa profesionalnya, kompetensi dan ketekunan | Mengerjakan task sesuai kemampuan, tekun, terus belajar teknologi baru | 10% |
| `tanggung_jawab` | Tanggung Jawab | Profesi melaksanakan tanggung jawabnya sebagai profesional | Tepat deadline, mengakui dan memperbaiki bug sendiri, tidak lempar tanggung jawab | 10% |
| `kepentingan_publik` | Kepentingan Publik | Menghormati kepentingan publik | Memperhatikan keamanan dan privasi pengguna akhir, tidak membuat fitur yang merugikan pengguna | 10% |
| `integritas` | Integritas | Menjunjung tinggi nilai tanggung jawab profesional | Jujur dalam laporan progres, tidak plagiat kode, tidak melanggar lisensi software | **20%** |
| `objektivitas` | Objektivitas | Menjaga objektivitas dalam pemenuhan kewajiban | Keputusan teknis berbasis data/fakta, code review adil tanpa pilih kasih | 10% |
| `kerahasiaan` | Kerahasiaan | Menghormati kerahasiaan informasi | Menjaga source code, data klien, dan credential (API key, password) tidak bocor | **20%** |
| `perilaku_profesional` | Perilaku Profesional | Berperilaku konsisten dengan reputasi profesi | Komunikasi sopan dengan tim dan klien, menjaga nama baik perusahaan | 10% |
| | | | **Total** | **100%** |

Integritas dan kerahasiaan diberi bobot lebih besar karena di software house pelanggaran keduanya (plagiat/pelanggaran lisensi, kebocoran data klien) berdampak langsung pada kepercayaan klien.

### Skala skor per indikator

| Skor | Arti |
|---|---|
| 1 | Sangat kurang (sering melanggar) |
| 2 | Kurang |
| 3 | Cukup |
| 4 | Baik |
| 5 | Sangat baik (selalu konsisten, jadi contoh) |

## 5. Rumus dan kategori

```
Nilai Akhir = Σ ( skor_i / 5 × bobot_i )      → rentang 20–100
```

| Nilai akhir | Kategori | Rekomendasi keputusan pimpinan |
|---|---|---|
| 85–100 | Sangat Etis | Layak promosi / bonus |
| 70–84 | Etis | Pertahankan |
| 55–69 | Cukup Etis | Pembinaan / pelatihan |
| < 55 | Kurang Etis | Surat Peringatan (SP) / evaluasi kontrak |

Tambahan: tampilkan **indikator terlemah** (skor terendah) di halaman hasil, misalnya "Perlu perhatian: Kerahasiaan (skor 2)", supaya rekomendasi lebih spesifik. Bila skor terendah 5 (semua sangat baik), bagian ini tidak ditampilkan.

### Contoh perhitungan (bisa dipakai di laporan)

Programmer "Budi" mendapat skor: standar teknis 4, kompetensi 4, tanggung jawab 3, kepentingan publik 4, integritas 5, objektivitas 4, kerahasiaan 3, perilaku profesional 4.

| Indikator | Skor | Bobot | skor/5 × bobot |
|---|---|---|---|
| Standar Teknis | 4 | 10 | 8 |
| Kompetensi | 4 | 10 | 8 |
| Tanggung Jawab | 3 | 10 | 6 |
| Kepentingan Publik | 4 | 10 | 8 |
| Integritas | 5 | 20 | 20 |
| Objektivitas | 4 | 10 | 8 |
| Kerahasiaan | 3 | 20 | 12 |
| Perilaku Profesional | 4 | 10 | 8 |
| **Nilai Akhir** | | | **78** |

Hasil: **78 → Etis → Pertahankan**. Indikator terlemah: Tanggung Jawab dan Kerahasiaan (skor 3).

## 6. Fitur

### F1. Kelola data programmer
- Tabel daftar programmer: nama, level (Junior/Middle/Senior), tim/proyek, tanggal bergabung.
- Tambah, ubah, hapus. Hapus programmer juga menghapus penilaiannya (konfirmasi dulu).
- Validasi: nama wajib diisi.

### F2. Form penilaian
- Pilih programmer, isi periode (mis. "2026-Q4"), nama penilai.
- 8 indikator, masing-masing pilihan skor 1–5 (radio button), dengan definisi materi dan perilaku programmer tampil sebagai keterangan.
- Kolom catatan opsional.
- Nilai akhir dan kategori dihitung langsung (live preview) selama form diisi.
- Tombol simpan aktif hanya jika semua 8 indikator sudah diberi skor.
- Satu programmer hanya boleh punya satu penilaian per periode; bila sudah ada, simpan ditolak dengan pesan.
- **Ubah penilaian:** dari halaman hasil, tombol "Ubah" membuka form yang sama dengan data terisi. Hapus penilaian juga tersedia (konfirmasi dulu).

### F3. Hasil penilaian
- Nilai akhir, kategori (badge berwarna), rekomendasi keputusan.
- Rincian per indikator: skor, bobot, kontribusi nilai (tabel seperti contoh di bagian 5).
- Indikator terlemah.
- Riwayat penilaian programmer tersebut dari periode ke periode.

### F4. Dashboard rekap dan ranking
- Kartu ringkasan: jumlah programmer, rata-rata nilai, jumlah per kategori.
- Tabel ranking berdasarkan nilai akhir penilaian terbaru (periode terbaru) tiap programmer. Bila difilter per periode, hanya penilaian di periode itu yang ditampilkan.
- Grafik batang nilai tiap programmer dengan ApexCharts, warna batang mengikuti kategori.
- Klik baris → ke halaman hasil.

### F5. Matriks penilaian per periode
- Pilih satu periode (default periode terbaru); semua programmer yang dinilai di periode itu tampil sebagai baris, 8 indikator sebagai kolom, plus nilai akhir dan kategori.
- Skor 3 diberi latar kuning, skor 1–2 merah, supaya pola kelemahan terlihat.
- Baris bawah: rata-rata tim per indikator; indikator dengan rata-rata terendah ditandai "terlemah".
- Klik baris → ke halaman hasil.

## 7. Data

Disimpan di store Zustand (in-memory). Data awal (seed) berisi 5–6 programmer dan 1–2 penilaian per programmer dengan variasi kategori, agar dashboard langsung terisi saat demo.

```js
programmer = { id, nama, level, tim, tanggalBergabung }

penilaian = {
  id, programmerId, periode, penilai, tanggal,
  skor: { standar_teknis: 4, kompetensi: 4, ... },  // 8 kunci, nilai 1–5
  catatan
}
```

Nilai akhir, kategori, dan rekomendasi **tidak disimpan**, tetapi dihitung dari `skor` lewat fungsi di `src/lib/penilaian.js`.

## 8. Halaman dan alur

```
Dashboard ──► Hasil Penilaian (detail)
   │
Programmer (CRUD) ──► Nilai programmer ini ──► Form Penilaian ──► Hasil Penilaian
                                                    ▲                  │
                                                    └──── Ubah ────────┘
```

| Route | Halaman |
|---|---|
| `/` | Dashboard rekap & ranking |
| `/matriks` | Matriks skor per periode (`?periode=` opsional) |
| `/programmer` | Kelola data programmer |
| `/penilaian/baru` | Form penilaian (`?programmerId=` opsional) |
| `/penilaian/:id` | Hasil penilaian |
| `/penilaian/:id/ubah` | Form penilaian (mode ubah) |

## 9. Kriteria selesai

- [x] CRUD programmer berjalan.
- [x] Form penilaian menghitung nilai sesuai rumus; contoh "Budi" di bagian 5 menghasilkan 78 / Etis.
- [x] Penilaian bisa diubah dan dihapus; hasil dan dashboard ikut berubah.
- [x] Batas kategori tepat: 85 → Sangat Etis, 84 → Etis, 70 → Etis, 69 → Cukup Etis, 55 → Cukup Etis, 54 → Kurang Etis.
- [x] Dashboard menampilkan ranking dan grafik dari data seed.
- [x] Tampilan rapi di laptop (layar presentasi) dan tidak rusak di HP.

## 10. Panduan untuk laporan Bab IV

| Sub-bab | Ambil dari |
|---|---|
| Indikator penilaian | Tabel bagian 4 (prinsip, definisi materi, perilaku programmer, bobot) dan skala skor |
| Pembahasan program | Rumus dan kategori (bagian 5), contoh perhitungan "Budi", alur halaman (bagian 8), struktur data (bagian 7) |
| Tampilan program | Screenshot: Dashboard, Daftar Programmer, Form Penilaian (terisi), Hasil Penilaian per kategori (minimal satu Sangat Etis dan satu Kurang Etis) |

Untuk bagian "mendukung keputusan pimpinan", tunjukkan alur: pimpinan menilai → aplikasi memberi kategori + rekomendasi + indikator terlemah → pimpinan memutuskan (promosi, pertahankan, pelatihan, atau SP).
