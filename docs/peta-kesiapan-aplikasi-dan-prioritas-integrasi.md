# Peta Kesiapan Aplikasi — MathMaster ID

**Tanggal pembaruan:** 26 Desember 2026  
**Dasar pemeriksaan:** kode pada branch `main`, khususnya `src/App.jsx`, `src/practice.js`, `src/progress.js`, `src/offline.js`, `supabase/functions/mm-auth-siswa/index.ts`, dan pengujian di `tests/`.

## Ringkasan kondisi

MathMaster ID telah memiliki alur aktivasi dengan kode akses acak, pemilihan kelas VII–XII, katalog 10 unit latihan kelas VII berisi 95 soal, penyimpanan hasil latihan lokal, antrean sinkronisasi ke server, ringkasan progres server, serta penyimpanan materi terbit untuk dibaca offline.

Status build dan tes otomatis terbaru yang diperiksa: **berhasil** pada commit `50babb2b0b9aa5fa0696a060e258646302e94652`. Ini membuktikan pemeriksaan teknis di CI pada commit tersebut lulus; bukan bukti bahwa seluruh skenario telah diuji pada perangkat Android nyata atau seluruh materi telah disahkan.

## Status fitur berdasarkan implementasi yang diperiksa

| Area | Kondisi terverifikasi dari kode | Batasan / pekerjaan tersisa |
|---|---|---|
| Frontend | React 19 + Vite 7; halaman belajar, kurikulum, visual, latihan, kalkulator, catatan, progres, Attalla, dan pengaturan tersedia | Uji alur penggunaan menyeluruh pada Android masih diperlukan |
| Aktivasi siswa | Kode acak format XXXX-XXXX-XXXX, nama, dan pilihan kelas VII–XII; tidak meminta ID siswa atau PIN | Panel Owner untuk membuat, melihat sekali, memperpanjang, dan mencabut kode perlu dipastikan lengkap |
| Sesi dan lisensi | Verifikasi sesi melalui Edge Function; perangkat dibatasi maksimal dua perangkat aktif | Perlu uji end-to-end untuk aktivasi, login ulang, logout, pencabutan, dan batas perangkat |
| Materi kurikulum | Folder materi tersedia untuk kelas VII–XII; materi terbit diambil berdasarkan kelas dan status publikasi | Ketersediaan file Markdown tidak sama dengan materi terbit; editor kurikulum, pemeriksa matematika, dan persetujuan Owner tetap wajib |
| Latihan kelas VII | 10 unit, total 95 soal; tiap unit memiliki soal bertingkat, empat opsi, kunci, dan pembahasan; filter mencegah soal kelas VII tampil untuk kelas VIII–XII | Perlu telaah independen atas substansi dan keterkaitan dengan tujuan pembelajaran; bank latihan kelas VIII–XII belum tersedia |
| Progres lokal | Ringkasan jumlah dijawab dan benar disimpan per akun siswa di perangkat | Catatan dan progres lokal tidak boleh dianggap otomatis tersedia lintas perangkat |
| Antrean sinkronisasi | Hasil latihan masuk antrean lokal; pengiriman dilakukan dalam kelompok maksimal 50; item lokal dihapus setelah server mengonfirmasi ID yang diterima | Uji kegagalan jaringan, pengulangan, duplikasi, dan perpindahan perangkat masih perlu dilakukan |
| Progres server | Edge Function menyimpan hasil latihan dengan ID unik melalui upsert anti-duplikasi dan menyediakan ringkasan jumlah jawaban serta jawaban benar | Ringkasan server masih berupa hitungan agregat, belum laporan rinci per bab/unit atau analisis penguasaan konsep |
| Materi offline | Materi terbit dapat disimpan per siswa di perangkat; batas 25 materi dan sekitar 2 MB; dapat dihapus satu per satu | Perlu uji perangkat Android, ruang penyimpanan, perubahan versi materi, dan pemulihan koneksi |
| Lisensi offline | Sesi lokal menyimpan masa berlaku lisensi dan batas verifikasi offline tujuh hari; keduanya diperiksa saat pemulihan offline | Uji pencabutan/kedaluwarsa saat kembali online dan perubahan jam perangkat masih diperlukan |
| Catatan | Catatan tersimpan di localStorage perangkat | Belum tersinkron lintas perangkat |
| Attalla | Antarmuka percakapan prototipe | Belum menjadi tutor AI fungsional; jangan mengaktifkan API berbayar |
| Kalkulator | Evaluator aritmetika frontend dengan pengujian | Fitur dasar; perlu pengujian tambahan untuk input tidak valid dan batas ekspresi |
| PWA/offline | App shell disimpan service worker; materi yang diunduh dibaca dari penyimpanan lokal | Belum boleh diklaim sebagai pengalaman offline penuh sebelum uji perangkat nyata |
| Build dan kualitas | GitHub Actions menjalankan tes, build, inventaris materi, dan pemeriksaan berkas kosong | CI tidak menggantikan penelaahan matematika, kurikulum, aksesibilitas, dan uji pengguna |

## Prioritas pengerjaan berikutnya

1. **Selesaikan dan validasi materi kurikulum kelas VII–XII.** Lengkapi tujuan pembelajaran, prasyarat, penjelasan konsep, contoh bertahap, visual/diagram yang bermakna, latihan formatif, remedial, dan pengayaan.
2. **Audit mutu matematika secara terarah.** Periksa jawaban, notasi, satuan, asumsi, dan konsistensi contoh; jangan mengulang audit yang sudah selesai tanpa alasan.
3. **Lengkapi bank latihan kelas VIII–XII** setelah pola latihan kelas VII dan mekanisme penyimpanan/sinkronisasi stabil. Jangan menganggap 95 soal kelas VII mewakili seluruh kurikulum.
4. **Uji sinkronisasi progres dan akses offline** pada skenario online/offline, batch lebih dari 50 hasil, retry, perangkat kedua, lisensi kedaluwarsa, dan sesi dicabut.
5. **Pastikan panel Owner dan alur penerbitan** memenuhi persetujuan Owner serta tidak menampilkan materi draf sebagai materi resmi siswa.
6. **Uji aplikasi pada Android** untuk tampilan responsif, navigasi, input, aksesibilitas, dan performa; perbaiki masalah yang ditemukan.
7. **Tunda pengembangan fitur tambahan** yang tidak meningkatkan mutu belajar atau kesiapan rilis.

## Alur kendali mutu materi

Penulis → Editor Kurikulum → Pemeriksa Matematika → persetujuan Owner → publikasi.

Materi yang belum disetujui tidak boleh tampil sebagai materi resmi. Perubahan isi harus mempertahankan versi dan catatan perubahan; jangan menghapus riwayat belajar siswa.

## Prinsip biaya, data, dan batasan

- Pertahankan GitHub dan Supabase pada paket gratis; tidak melakukan upgrade, add-on, langganan, atau tindakan yang menimbulkan biaya tanpa persetujuan eksplisit Owner.
- Semua perubahan database MathMaster dibatasi pada objek berawalan `mm_`.
- Jangan mengubah atau menghapus tabel maupun data Warung SATHORIK.
- Tidak menambah ID siswa atau PIN. Kode akses mentah hanya ditampilkan ketika dibuat; server menyimpan hash.
- Maksimal dua perangkat aktif per siswa.
- Optimalkan ukuran data, jumlah permintaan, Storage, bandwidth, dan pemanggilan Edge Function.
- Jangan mengklaim sinkronisasi lintas perangkat, offline penuh, atau kesiapan rilis sebelum skenario terkait benar-benar diuji.
- Jangan menaikkan persentase progres proyek hanya karena penambahan file atau build berhasil; gunakan bukti implementasi dan pengujian.
