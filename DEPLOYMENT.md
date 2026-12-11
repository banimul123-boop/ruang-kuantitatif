# Publikasi: GitHub + Cloudflare Pages
Status: BELUM dipublikasikan. Antarmuka layanan bisa berubah.

## Sebelum mulai
Isi informasi pengelola di halaman Tentang (fungsi tentang() di js/merek.js).

## GitHub
1. Daftar di github.com dan aktifkan verifikasi dua langkah.
2. Buat repository `ruang-kuantitatif`, branch utama `main`.
3. Add file > Upload files, seret ISI folder ruang-kuantitatif (index.html harus berada di akar). Commit.
4. Jangan unggah folder backup, PDF buku, kata sandi, atau token. Semua berkas di repository, termasuk dokumen .md, akan ikut terbuka di situs.

## Cloudflare Pages
1. Daftar di dash.cloudflare.com.
2. Workers & Pages > Create application > tab Pages > Import an existing Git repository.
3. Izinkan akses hanya ke repository ruang-kuantitatif.
4. Production branch `main`; Framework None; Build command `exit 0`; Build output directory `/`.
5. Deploy, lalu buka alamat *.pages.dev.

## Uji setelah terbit
Di ponsel lain: Beranda, tiap menu, logo tampil, satu paket, satu simulasi, progres tersimpan setelah dimuat ulang.

## Pemeliharaan
- Materi: data/materi.js. Soal: data/soal.js. Uji lokal dulu (buka index.html).
- Unggah berkas yang berubah ke GitHub; Cloudflare menerbitkan ulang otomatis. Cek status di tab Deployments.
- Kembali ke versi lama: Deployments > pilih deployment sebelumnya > Rollback.

## Domain (Tahap 8, butuh persetujuan)
Cek ketersediaan dan harga perpanjangan ruangkuantitatif.id di registrar resmi PANDI, serta syarat dokumennya. Setelah dimiliki: tambahkan di Pages > Custom domains, ikuti petunjuk DNS, tunggu HTTPS aktif.
