# Peta Kesiapan Aplikasi — MathMaster ID

**Tanggal pemeriksaan:** 25 Desember 2026  
**Sumber:** inspeksi repository `main` pada `src/App.jsx`, `src/main.jsx`, `src/supabase.js`, `supabase/functions/mm-auth-siswa/index.ts`, `public/sw.js`, `package.json`, dan workflow GitHub Pages.  
**Tujuan:** memindahkan fokus dari audit dokumen yang sudah tersedia ke penyelesaian alur belajar yang benar-benar dipakai siswa.

## Ringkasan keputusan

Repository sudah memiliki kerangka React/Vite, login siswa berbasis ID/PIN melalui Supabase Edge Function, pemuatan materi yang berstatus diterbitkan, dan deployment GitHub Pages. Namun aplikasi belum siap menjadi bimbingan belajar matematika kelas VII–XII karena latihan, progres, dan akses offline belum menjadi alur belajar utuh.

**Prioritas berikutnya: materi terbit → pembaca materi → latihan per bab → hasil dan progres lokal → sinkronisasi saat online.** Jangan mengerjakan ulang audit kelas VII yang sudah terdokumentasi.

## Status fitur berdasarkan kode yang diperiksa

| Area | Kondisi yang ditemukan | Penilaian |
|---|---|---|
| Frontend | React 19 + Vite 7; satu aplikasi utama di `src/App.jsx` | Kerangka tersedia |
| Login siswa | ID/PIN, sesi anonim, validasi melalui `mm-auth-siswa` | Implementasi ada; perlu uji end-to-end |
| Pemulihan sesi | Memanggil action `session` ke Edge Function | Online saja pada kode saat ini |
| Daftar materi | Memuat `mm_materi` dan versi materi berstatus `diterbitkan`, difilter menurut kelas siswa | Gerbang publikasi sudah diterapkan di endpoint |
| Pembaca materi | Mengambil `tujuan_pembelajaran` dan `konten.sections` dari versi terbit | Pembaca dasar ada; perlu uji format konten dan tampilan ponsel |
| Latihan | Satu soal contoh hard-coded tentang (3x+2=11) | Belum menjadi latihan per materi |
| Progres | Statistik latihan disimpan di localStorage; endpoint juga menerima event riwayat | Belum ada sinkronisasi antrean lokal yang andal |
| Catatan | Disimpan di localStorage perangkat | Fitur lokal dasar |
| Attalla | Tampilan chat contoh; belum ada mesin jawaban | Prototipe |
| Kalkulator | Evaluator aritmetika sederhana di frontend | Fitur dasar tersedia; perlu pengujian kasus |
| PWA | Service worker menyimpan app shell dan aset same-origin; API Supabase tidak di-cache | Bukan offline belajar |
| Build/deploy | GitHub Actions menjalankan `npm install`, `npm run build`, lalu deploy Pages | Build terbaru terverifikasi berhasil pada run #70 |

## Hambatan prioritas

1. **Belum ada paket latihan berbasis bab.** Satu soal contoh tidak cukup untuk menguji penguasaan konsep kelas VII–XII.
2. **Offline belum memenuhi keputusan proyek.** Ketika jaringan tidak tersedia, pemulihan sesi tetap memanggil server; daftar dan konten materi belum disimpan sebagai paket unduhan; hasil latihan belum masuk antrean sinkronisasi lokal.
3. **Belum ada bukti uji end-to-end.** Status build berhasil hanya membuktikan bundel dapat dibuat dan dipublikasikan, bukan login, lisensi, pembaca materi, atau latihan berjalan benar.
4. **Struktur konten perlu dikunci untuk integrasi.** Pembaca saat ini mengharapkan `konten.sections` dan `tujuan_pembelajaran`; setiap materi yang diimpor harus dipetakan ke struktur ini dan tetap mengikuti status draf → review → persetujuan Owner → diterbitkan.
5. **Dokumentasi kelas VII–IX sudah memiliki audit awal.** Jangan mengulang hitung ulang yang sudah tercatat; tindak lanjuti temuan spesifik pada tahap editor/pemeriksa.

## Urutan pengerjaan yang paling hemat

### Tahap A — Uji alur yang sudah ada
- Tambahkan pemeriksaan build dan uji manual terstruktur pada login, pemulihan sesi online, daftar materi terbit, pembaca materi, logout, dan tampilan layar kecil.
- Catat hasil lulus/gagal dan bukti run; jangan menganggap build sebagai uji fungsional.

### Tahap B — Satu unit belajar lengkap sebagai pola
- Pilih satu bab yang sudah diperiksa sebagai pilot.
- Petakan materi ke struktur versi konten yang digunakan pembaca.
- Buat latihan bertingkat dengan kunci dan pembahasan; simpan jawaban/progres lokal.
- Uji alur dari daftar bab sampai evaluasi selesai sebelum memperluas ke semua kelas.

### Tahap C — Offline sesuai kesepakatan
- Cache hanya materi yang sudah diterbitkan dan dipilih/diunduh siswa.
- Simpan hasil latihan lokal ketika offline.
- Sinkronkan antrean saat koneksi pulih tanpa menggandakan catatan.
- Pertahankan validasi lisensi offline maksimum tujuh hari berdasarkan verifikasi server terakhir.
- Jangan mengklaim offline selesai sebelum skenario putus jaringan, lewat masa tujuh hari, dan sinkronisasi ulang diuji.

### Tahap D — Perluasan kelas VII–XII
- Setelah pola pilot terbukti, terapkan pada materi yang sudah melalui alur mutu.
- Lanjutkan audit matematika kelas X–XII yang belum memiliki laporan, tetapi kerjakan paralel hanya jika tidak menghambat integrasi pilot.

## Batasan dan keputusan

- Materi draf tidak boleh tampil sebagai materi resmi siswa.
- Tidak mengubah data SATHORIK atau melakukan reset database.
- Tidak menambah layanan berbayar, upgrade, atau penagihan.
- Tidak menambah tabel/histori yang tidak dibutuhkan untuk fungsi belajar.
- Audit kode ini hanya inspeksi repository; belum ada akses atau pengujian langsung terhadap akun siswa, data produksi Supabase, atau perangkat Android.
- Persentase progres keseluruhan tetap 35% sampai unit belajar pilot dan alur aplikasi diuji nyata.
