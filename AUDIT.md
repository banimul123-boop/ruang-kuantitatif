# Audit awal (Tahap 1) — 11 Desember 2026
Sumber: versi terakhir "Belajar PK dan PM untuk SNBT" (file "(2).html" tidak ada di unggahan).

## Teknis
- Satu file ±167 KB: satu blok CSS dan satu blok JavaScript. Dependensi luar: Google Fonts saja.
- 30 generator soal; 27 baris menimpa generator lama (kode mati). Fungsi `latihan` dibungkus ulang.
- Data materi tersebar di beberapa objek tambalan (TOP, ML, FULL, DL, DF, DG, DP).
- Penyimpanan di peramban: pkpm-cepat, pkpm-daftar, pkpm-riwayat, pkpm-topik.

## Fitur (dipertahankan semua)
Panduan; Materi + pencarian; Daftar materi; Latihan topik; paket 20 soal; simulasi lama; simulasi 4 bentuk; latihan kecepatan; Bentuk soal; Tes diagnostik; Hasil saya; ulangi soal salah.

## Konten
- 19 topik PK (57 soal tetap), 11 topik PM (39 soal tetap), 9 soal contoh bentuk.
- Struktur kunci: tidak ada opsi kembar, kunci di luar rentang, atau pembahasan kosong. Ini bukan bukti kebenaran hitungan.
- 16 topik belum punya bagian "Kesalahan"; 3 topik belum punya bagian "Contoh".

## Temuan dan usulan (belum diubah)
| Prioritas | Temuan | Usulan |
|---|---|---|
| Selesai (0.2.0) | Setelah tes diagnostik selesai, menu Latihan soal tetap menampilkan hasil diagnostik | Kosongkan sesi selesai saat pindah menu |
| Tinggi | Isi materi dan soal belum ditinjau guru matematika | Tinjauan per topik |
| Tinggi | Format SNBT 2027 dan bentuk soal belum dicek ke sumber resmi | Cek snpmb.id |
| Sedang | MCMA/Kategori pada paket dibentuk otomatis dari soal hitungan | Tulis soal penalaran khusus |
| Sedang | "Hasil saya" menghitung tiap pernyataan kompleks sebagai satu soal | Hitung per soal |
| Sedang | Simulasi 4 bentuk tidak masuk riwayat dan tanpa tanda ragu | Samakan dengan simulasi lama |
| Sedang | Dua jenis simulasi membingungkan | Satukan (perlu persetujuan) |
| Rendah | Nomor halaman rujukan buku dibaca dari pindaian beresolusi rendah | Cocokkan ulang |
