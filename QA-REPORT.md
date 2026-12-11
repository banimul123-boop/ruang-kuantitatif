# Laporan QA
Diuji dengan Chromium otomatis, lebar 375 px dan 1280 px.
| Komponen | Status | Catatan |
|---|---|---|
| Navigasi 7 menu | Perlu perbaikan | Lihat temuan diagnostik di AUDIT.md |
| Materi 30 topik | Lulus (tampil, tanpa gulir samping) | Isi akademik belum diuji |
| Diagnostik | Lulus (selesai sampai hasil) | |
| Simulasi 4 bentuk PM | Lulus (kumpulkan, hasil tampil) | |
| Paket 20 soal | Lulus sebagian (terbuka) | Belum diklik sampai selesai di peramban |
| Simulasi lama, kecepatan, Hasil saya | Belum diuji di peramban | |
| Safari, Firefox, perangkat fisik, aksesibilitas, keamanan, SEO | Belum diuji | |

## Pembaruan 0.2.0
- Keluaran data dan generator (angka acak yang disamakan) identik dengan versi asli.
- Temuan menu setelah diagnostik: diperbaiki dan lulus uji.
- Simulasi lama: lulus (dibuka dan diakhiri). Hasil saya: tampil. Latihan kecepatan: baru dicek menunya.

## 0.3.0
Chromium 375 px dan 1280 px: 9 menu tampil tanpa gulir samping, 4 jenis simulasi terbuka dengan 20 soal, tanpa error JavaScript. Mode gelap, tablet, Safari, Firefox, ponsel fisik: belum diuji. Informasi pengelola belum dicantumkan.

## 0.4.0
Lulus (Chromium): progres 20 soal tercatat 20, riwayat simulasi 4 bentuk tersimpan, 5 jenis data rusak tidak memunculkan error pada menu yang diuji, 9 menu tetap lulus.

## 0.5.0 (Tahap 6)
| Komponen | Status | Catatan |
|---|---|---|
| Aset dan tautan lokal | Lulus | tidak ada yang hilang, +-159 KB di luar font |
| Layar 320, 375, 768 px | Lulus | 9 menu dan 1 simulasi |
| Mode gelap | Diperbaiki | kontras label soal |
| Aksesibilitas dasar | Lulus sebagian | label input dan kontras; keyboard dan pembaca layar belum diuji |
| Pola rahasia di kode | Lulus | pemeriksaan pola sederhana |
| Kebenaran matematika menyeluruh | Belum diuji | perlu guru matematika |
| Safari, Firefox, perangkat fisik, kecepatan di jaringan seluler | Belum diuji | |
