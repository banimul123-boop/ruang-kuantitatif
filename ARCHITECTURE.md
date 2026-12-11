# Rancangan data (Tahap 5) — konsep, belum diimplementasikan

## Sekarang: tanpa akun, tersimpan di perangkat
| Kunci | Isi |
|---|---|
| pkpm-topik | { idTopik: {b: benar, n: soal} } |
| pkpm-riwayat | 20 hasil terakhir {nama, skor, total, waktu} |
| pkpm-daftar | centang Daftar materi |
| pkpm-cepat | rekor latihan kecepatan |

## Rancangan tabel jika akun diaktifkan
- pengguna(id, peran: siswa | guru | admin, dibuat_pada)
- profil(pengguna_id, nama_tampilan)
- kelas(id, nama, guru_id); anggota_kelas(kelas_id, pengguna_id)
- topik(id, subtes, nama); materi(topik_id, isi, versi, status_tinjau)
- soal(id, topik_id, bentuk, tingkat, teks, opsi, kunci, pembahasan, status_tinjau)
- pengerjaan(id, pengguna_id, jenis, mulai, selesai); jawaban(pengerjaan_id, soal_id, jawaban, benar)
Progres dihitung dari tabel jawaban.

## Hak akses
Siswa hanya melihat datanya sendiri. Guru melihat kelasnya. Admin mengelola konten. Aturan ditegakkan di server.

## Usulan teknologi
Pilihan awal: Supabase (PostgreSQL, autentikasi, aturan akses per baris). Alternatif: Cloudflare D1 dengan Workers, satu ekosistem dengan hosting tetapi autentikasi dibangun sendiri. Cek harga dan ketentuan terbaru sebelum memilih.

## Privasi dan pemeliharaan
- Kumpulkan data seminimal mungkin; pengguna banyak yang di bawah 18 tahun, jadi perlu persetujuan orang tua/wali dan telaah UU Pelindungan Data Pribadi.
- Cadangan terjadwal dan uji pemulihan.
- Kunci jawaban untuk penilaian resmi harus disimpan di server, bukan di berkas publik.
