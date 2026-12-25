# Peta Kesiapan Aplikasi — MathMaster ID

**Tanggal pembaruan:** 25 Desember 2026  
**Sumber:** inspeksi repository `main` pada `src/App.jsx`, `src/practice.js`, `src/math.js`, `src/supabase.js`, `supabase/functions/mm-auth-siswa/index.ts`, `public/sw.js`, `package.json`, dan workflow GitHub Pages.

## Ringkasan

MathMaster ID sudah memiliki kerangka React/Vite, aktivasi siswa memakai kode akses acak, validasi sesi/lisensi melalui Supabase Edge Function, pemuatan materi terbit, pembaca materi terstruktur, kalkulator, dan pilot latihan Bilangan Bulat kelas VII.

Build dan deployment terakhir yang diperiksa berhasil pada GitHub Actions run #90. Status build bukan bukti bahwa seluruh alur sudah lulus uji fungsional di perangkat Android.

## Status fitur berdasarkan kode yang diperiksa

| Area | Kondisi saat ini | Status |
|---|---|---|
| Frontend | React 19 + Vite 7; aplikasi utama di `src/App.jsx` | Kerangka aktif |
| Aktivasi siswa | Kode acak format XXXX-XXXX-XXXX, nama siswa, dan pilihan kelas VII–XII | Terimplementasi; perlu uji end-to-end |
| Identitas siswa | Tidak menggunakan ID siswa atau PIN untuk login | Sesuai keputusan proyek |
| Sesi dan lisensi | Sesi anonim Supabase, validasi perangkat dan lisensi melalui `mm-auth-siswa`; batas dua perangkat aktif | Online terimplementasi |
| Lisensi offline | Aplikasi menyimpan bukti sesi dan batas lisensi/verifikasi tujuh hari; saat offline, sesi lokal dapat dipulihkan selama kedua batas belum lewat | Implementasi dasar; perlu uji perangkat dan skenario pencabutan saat kembali online |
| Daftar materi | Memuat materi berstatus diterbitkan sesuai kelas siswa | Terimplementasi |
| Pembaca materi | Menampilkan tujuan pembelajaran dan konten terstruktur dari versi terbit | Implementasi dasar tersedia |
| Latihan | Satu unit pilot Bilangan Bulat kelas VII dengan lima soal bertingkat, pilihan jawaban, umpan balik, dan pembahasan; menu latihan kelas lain menampilkan pemberitahuan, bukan soal kelas VII | Pilot lokal tersedia |
| Progres latihan | Ringkasan jumlah soal dan jawaban benar tersimpan di localStorage dengan kunci terpisah per akun siswa | Lokal per akun siswa; belum disinkronkan |
| Riwayat server | Endpoint `save_progress` dapat mencatat aktivitas materi; belum digunakan untuk menyinkronkan hasil setiap jawaban latihan | Sebagian |
| Catatan | Disimpan di localStorage perangkat | Lokal |
| Attalla | Tampilan percakapan prototipe; belum terhubung ke mesin jawaban | Prototipe |
| Kalkulator | Evaluator aritmetika frontend dengan pengujian unit | Fitur dasar tersedia |
| PWA/offline | App shell disimpan service worker; materi terbit dapat disimpan lokal per siswa melalui tombol Unduh offline dan dibuka saat offline | Implementasi dasar; perlu uji unduh, buka, kapasitas perangkat, dan pemulihan koneksi |
| Build/deploy | GitHub Actions menjalankan pengujian dan build/deploy Pages | Run #90 berhasil |

## Prioritas pengerjaan

1. Menyelesaikan penyimpanan progres latihan yang tahan offline dan sinkron saat koneksi pulih, dengan penggunaan database hemat dan mekanisme anti-duplikasi.
2. Memulihkan ringkasan progres siswa dari akun saat login di perangkat lain.
3. Menyelesaikan paket materi terbit yang dapat diunduh dan dibaca offline.
4. Memenuhi verifikasi lisensi offline maksimum tujuh hari tanpa mengabaikan pencabutan atau kedaluwarsa saat perangkat kembali online.
5. Memperluas latihan per bab setelah pola pilot dan penyimpanan progres teruji.
6. Memperluas materi kelas VII–XII mengikuti alur mutu: Penulis → Editor Kurikulum → Pemeriksa Matematika → persetujuan Owner → publikasi.

## Prinsip efisiensi dan biaya

- Pertahankan paket Supabase Free; tidak melakukan upgrade, add-on, atau tindakan berbayar tanpa persetujuan eksplisit Owner.
- Optimalkan ukuran data, jumlah permintaan, Storage, bandwidth, dan pemanggilan Edge Function.
- Simpan aktivitas sementara di perangkat ketika offline; kirim hanya perubahan yang diperlukan saat koneksi pulih.
- Hindari tabel, log, atau histori tambahan jika struktur yang sudah ada dapat memenuhi kebutuhan.
- Pantau kuota dan beri tahu Owner sebelum mendekati batas; utamakan optimasi atau alternatif gratis.
- Jangan mengubah atau menghapus data SATHORIK Warung. Semua perubahan database MathMaster harus dibatasi pada objek berawalan `mm_`.

## Batasan yang harus dipertahankan

- Materi yang belum disetujui dan diterbitkan tidak boleh tampil sebagai materi resmi siswa.
- Kode akses mentah hanya ditampilkan ketika dibuat; penyimpanan server menggunakan hash.
- Tidak menambah ID siswa atau PIN.
- Maksimal dua perangkat aktif per siswa.
- Tidak mengklaim fitur offline, sinkronisasi, pemulihan lintas perangkat, atau pengujian Android selesai sebelum skenario terkait benar-benar diuji.
- Persentase progres keseluruhan tidak dinaikkan hanya karena build berhasil; perubahan status harus didukung implementasi dan bukti uji.
