# DESIGN.md: arah desain Rapor Etika

Status: mencatat desain yang sudah dibangun. Pemilik repo boleh mengubah bagian mana pun; ubah di sini dulu, baru di kode.

## Design Read

Aplikasi penilaian internal untuk pimpinan (CTO / Tech Lead), dipresentasikan di kelas lewat proyektor, gaya **rapor cetak**: kertas, angka nilai besar bergaya serif, warna hanya untuk makna.

Dial: ENERGY 1 / RHYTHM 2 / MOTION 1

- **ENERGY 1:** alat kerja untuk menilai orang, bukan halaman promosi. Tenang dan serius.
- **RHYTHM 2:** tiap halaman punya bentuk sesuai isinya (bento ringkasan, tabel, form kartu, matriks), dengan elemen bersama yang konsisten.
- **MOTION 1:** hanya transisi hover dan bar progres form. Semua gerak berhenti di `prefers-reduced-motion`.

## Keputusan dan alasannya

| Keputusan | Alasan (satu baris) |
|---|---|
| Latar kertas `#f6f4ee`, kartu `#fffdf8`, teks tinta `#1d1c1a` | Metafora rapor; krem lebih nyaman dilihat di proyektor daripada putih murni. |
| Tema terang saja, tanpa dark mode | Dipakai di proyektor kelas dan untuk screenshot laporan cetak; tema gelap tidak dibutuhkan. |
| Aksen indigo `#2f3e9e` hanya untuk link, fokus keyboard, dan titik di logo | Satu aksen yang tidak bentrok dengan empat warna kategori. |
| Hijau / biru / kuning / merah hanya untuk kategori nilai | Warna = keputusan pimpinan (promosi, pertahankan, pelatihan, SP); diwajibkan CLAUDE.md. |
| Fraunces (serif) untuk judul dan angka nilai | Memberi suara "rapor resmi"; angka nilai jadi titik fokus tiap halaman. |
| Plus Jakarta Sans untuk teks | Sans dari desainer Indonesia, terbaca jelas di ukuran kecil dan cocok dengan UI berbahasa Indonesia. |
| Ringkasan Dashboard berbentuk bento (rata-rata besar + proporsi + 4 kategori) | Isinya memang berbeda bobot: satu angka utama, satu proporsi, empat hitungan. |
| Kartu dengan bayangan 1px | Memisahkan kartu dari latar tanpa membuat halaman terasa melayang. |
| Radius: kartu `2xl`, tombol dan input `lg`, badge `full` | Bentuk berbeda menandai jenis elemen. |
| Tombol min 44px, hover = garis bawah + warna | Area sentuh HP dan penanda yang tetap terlihat di proyektor kontras rendah. |
| Label pakai huruf biasa; huruf kapital hanya di kepala tabel | Huruf kapital membedakan kepala kolom dari isi; di tempat lain cukup tebal dan redup. |
| Skor rendah ditandai netral: skor 1–2 latar tinta, skor 3 latar garis, terlemah = garis bawah | Kuning dan merah sudah berarti kategori nilai akhir; skor per indikator tidak boleh terbaca sebagai kategori. |
| Badge kategori: kapsul + teks + warna, tanpa titik | Titik hanya mengulang warna badge dan tidak menandai keadaan lain. |
| Judul grafik berupa pertanyaan ("Siapa yang perlu pembinaan atau SP?") | Grafik ada untuk menjawab keputusan pimpinan, bukan mengulang tabel. |

## Motif identitas

Angka nilai besar bergaya serif dengan warna kategori, muncul di Dashboard (rata-rata), Form (pratinjau), Hasil (nilai akhir), dan Matriks (kolom nilai).

## Yang sengaja tidak dipakai

Gradient, glow, glassmorphism, pola latar, ilustrasi, ikon dekoratif, emoji, em dash di teks UI, dan label kecil di atas judul yang hanya mengulang judul.
