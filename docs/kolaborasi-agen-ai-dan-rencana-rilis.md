# Kolaborasi AI Gratis dan Rencana Rilis MathMaster ID

## Perangkat yang tersedia
Pengguna bekerja dari Android dan memiliki ChatGPT Web, Gemini Web, dan Meta AI. Tidak diasumsikan memiliki Codex, Claude Code, Copilot, atau terminal agent berbayar.

## Pembagian peran
| Peran | Alat | Pekerjaan |
|---|---|---|
| Koordinator dan integrator | ChatGPT Web | Prioritas, rancangan, inspeksi repo, perubahan GitHub, integrasi, tes dan laporan |
| Asisten coding kedua | Gemini Web | Usulan implementasi satu tugas kecil pada satu waktu; analisis file yang dibagikan; menyiapkan patch dan tes |
| Pemeriksa independen | Meta AI | Review potongan diff, logika, kualitas bahasa, dan latihan matematika |
| Pemilik keputusan | Owner | Persetujuan produk, lisensi, privasi, dan perubahan produksi |

## Batas kemampuan dan akses
- ChatGPT Web yang terhubung ke GitHub dapat melakukan perubahan repo melalui konektor yang tersedia.
- Gemini Web dan Meta AI tidak diasumsikan memiliki akses langsung ke repository atau Supabase. Gunakan keduanya untuk analisis/review berbasis file atau potongan kode yang diberikan.
- Jangan pernah mengirim API keys, Supabase service-role key, token GitHub, data siswa, pengenal perangkat, atau konfigurasi rahasia kepada Gemini/Meta AI.
- Tidak perlu memasang aplikasi/agen tambahan atau membayar layanan untuk memulai.
- Jika suatu saat menggunakan Termux/Acode, itu hanya lingkungan lokal opsional; jangan jadikan instalasi CLI sebagai penghalang pekerjaan.

## Pola kerja aman
1. ChatGPT menetapkan satu task dan menyebut file yang boleh disentuh.
2. Gemini Web dapat diminta mengusulkan patch dan tes untuk task itu.
3. Meta AI dapat memeriksa diff atau jawaban matematika secara independen.
4. ChatGPT membandingkan saran, memeriksa kesesuaian arsitektur, lalu menerapkan perubahan pada branch GitHub khusus.
5. Jalankan `npm test` dan `npm run build`; cek GitHub Actions.
6. Buka Pull Request; jangan merge sampai review dan tes lolos.
7. Satu agen/satu task/satu branch. Hindari edit bersamaan pada file yang sama.

## Prioritas rilis
A. Kode akses dan panel Owner: buat kode acak, tampilkan sekali, simpan hash, status lisensi, perpanjang/cabut, maksimal dua perangkat.
B. Alur siswa: aktivasi kode, pemulihan sesi, pemilihan kelas, akses materi.
C. Pembelajaran: konten kelas VII–XII, latihan bertingkat, pembahasan, nilai, progres.
D. Offline: unduh materi, latihan dasar offline, antrean sinkronisasi, verifikasi lisensi tujuh hari.
E. Uji rilis: Android, alur Owner → kode → siswa → materi → latihan → progres → offline/online.

## Aturan mutlak
- Jangan menambah ID atau PIN siswa.
- Jangan menghapus akun, progres, materi, riwayat lisensi, atau data Warung SATHORIK.
- Semua perubahan Supabase produksi harus dibatasi ke objek `mm_*`, melalui migrasi yang ditinjau, dan tidak dijalankan tanpa persetujuan eksplisit.
- Tidak ada layanan berbayar, upgrade, atau tagihan tanpa persetujuan eksplisit.
- Persentase progres hanya dinaikkan berdasarkan bukti fitur dan uji nyata.

## Format hasil tiap task
Sertakan ringkasan, file berubah, tes yang benar-benar dijalankan, hasil build, tautan PR/Actions, pengujian manual tersisa, serta dampak privasi/data.
