# Target Rilis dan Papan Progres MathMaster ID
**Tanggal pemeriksaan:** 24 Desember 2026  
**Repositori:** 83syam/mathmaster-id  
**Status:** Rencana kerja aktif; persentase adalah estimasi kemajuan produk, bukan hasil audit kelulusan.

## Target
- **Rilis uji terbatas (pilot): 7–14 Januari 2027.**
- **Cadangan penyelesaian: sampai 21 Januari 2027** bila pengujian perangkat, lisensi, atau kualitas materi menemukan masalah.
- Target ini bukan janji bahwa seluruh materi VII–XII sudah lengkap pada tanggal pilot. Pilot hanya boleh memuat materi yang sudah lolos pemeriksaan dan disetujui Owner.

## Ringkasan progres
Estimasi kemajuan produk saat pemeriksaan: **35%**.

| Area | Kondisi yang ditemukan | Status |
|---|---|---|
| Repository dan build | React 19 + Vite 7; workflow GitHub Pages khusus tersedia | Dasar tersedia |
| Halaman siswa | Login, navigasi, beberapa halaman awal, kalkulator lokal, catatan lokal | Prototipe |
| Backend siswa | Edge Function mm-auth-siswa aktif, versi 4, verify_jwt aktif | Tersedia; perlu uji alur nyata |
| Owner/admin | Tabel MathMaster tersedia menurut pemeriksaan sebelumnya; akun Owner Pusat83 belum disiapkan | Belum selesai |
| Konten kurikulum | 39 berkas bab draf pada kelas VII–XII | Draf, belum berarti tervalidasi |
| Latihan | Ada contoh pemanasan di antarmuka; bank soal lengkap dan pembahasan belum terintegrasi | Belum selesai |
| Offline | Penyimpanan catatan/progres lokal sebagian; cache materi dan sinkronisasi belum terbukti | Belum selesai |
| QA dan rilis | Build pernah berhasil; pengujian menyeluruh di perangkat dan deployment terkini belum selesai | Belum selesai |

## Inventaris draf materi
Jumlah berkas bab (tidak termasuk README):
- Kelas VII: 10
- Kelas VIII: 5
- Kelas IX: 6
- Kelas X: 5
- Kelas XI: 7
- Kelas XII: 6
- **Total: 39 berkas bab draf.**

Audit cakupan CP sudah tersedia di `docs/audit-cakupan-cp-matematika-vii-xii.md`. Audit tersebut adalah audit meja awal, bukan sertifikat kesesuaian kurikulum atau verifikasi matematika.

## Pekerjaan yang harus diselesaikan untuk pilot
1. **Konten:** tetapkan paket bab pilot per kelas; setiap bab harus melalui Penulis → Editor kurikulum → Pemeriksa matematika → Persetujuan Owner → Publikasi. Jangan tampilkan draf sebagai materi resmi.
2. **Penyajian materi:** pastikan aplikasi dapat membaca dan menampilkan konten bab beserta rumus, contoh, latihan, kunci, dan pembahasan. Berkas Markdown di GitHub belum otomatis menjadi materi yang tersedia di aplikasi.
3. **Owner:** sediakan akses Owner MathMaster ID tersendiri dengan username `Pusat83`; jangan memakai akun admin lama aplikasi Warung.
4. **Siswa dan lisensi:** siapkan alur penerbitan kode akses unik siswa, lisensi, login, dan pengujian tanpa membuat histori aktivitas yang tidak diperlukan di Supabase.
5. **Latihan dan progres:** utamakan latihan yang benar, pembahasan bertahap, penyimpanan lokal, serta sinkronisasi hanya untuk progres yang memang diperlukan.
6. **Offline:** uji pembukaan materi yang sudah diunduh dan latihan dasar tanpa koneksi; validasi ulang lisensi setiap 7 hari sesuai keputusan proyek.
7. **QA:** uji build, tautan GitHub Pages, login, pemuatan materi, tampilan ponsel, jawaban soal, pemulihan koneksi, dan logout.

## Prioritas kurikulum
- Fase D (VII–IX): lengkapi dan audit bilangan real/notasi ilmiah/estimasi, geometri dan bangun ruang, perubahan skala, data, serta peluang.
- Fase E (X): audit domain eksponen, grafik pertidaksamaan, fungsi kuadrat, trigonometri, dan literasi data.
- Fase F reguler (XI–XII): pastikan fungsi, bunga/anuitas, lingkaran, asosiasi data, dan peluang sesuai jalur Matematika reguler.
- Fase F Tingkat Lanjut: pisahkan jelas sebagai jalur pilihan; jangan mewajibkan polinomial, matriks lanjutan, trigonometri lanjut, vektor, distribusi, atau kalkulus kepada semua siswa.

## Batasan biaya dan data
- Gunakan GitHub Pages/GitHub Actions dan paket Supabase yang sudah tersedia; tidak boleh ada layanan berbayar, langganan, atau upgrade tanpa persetujuan eksplisit.
- Jangan mengubah atau menghapus data SATHORIK/Warung.
- Jangan menambah histori aktivitas siswa atau penyimpanan Supabase yang tidak diperlukan. Simpan materi dan versi konten di GitHub; simpan progres lokal terlebih dahulu dan sinkronkan hanya bila diperlukan.
- Jangan menambah lapisan keamanan yang tidak sebanding dengan kebutuhan aplikasi.

## Aturan pembaruan progres
Persentase keseluruhan hanya boleh dinaikkan setelah fitur diuji, bukan hanya setelah file dibuat. Catat hasil uji yang dapat diulang dan daftar masalah yang masih terbuka. Rilis pilot hanya dinyatakan siap setelah semua gerbang kritis di atas lulus.


## Catatan pekerjaan — 24 Desember 2026 (sesi dimulai sekarang)
- Menambahkan draf unit pilot kelas VII: **Bilangan Bulat dan Operasinya** di `docs/draf-materi-pilot-kelas-vii-bilangan-bulat.md`.
- Draf mencakup tujuan belajar, prasyarat, konsep, garis bilangan, nilai mutlak, operasi, contoh kontekstual, miskonsepsi, latihan diagnostik, latihan penerapan, penalaran, kunci, dan pembahasan.
- Pemeriksaan aritmetika awal pada 13 hasil latihan/klaim perbandingan dilakukan terpisah; hasilnya konsisten dengan kunci yang ditulis. Ini belum menggantikan pemeriksaan matematika independen dan review kurikulum.
- Draf diberi status **DRAFT** dan tidak dipublikasikan ke katalog siswa.
- Progres keseluruhan **tetap 35%**; tidak dinaikkan karena satu draf baru belum melewati editor kurikulum, pemeriksa matematika independen, persetujuan Owner, integrasi aplikasi, dan uji perangkat.
- Build aplikasi, alur login, dan deployment tidak diuji dalam sesi ini. Tidak ada perubahan pada Supabase, konfigurasi deployment, atau proyek SATHORIK/Warung.


## Catatan pekerjaan lanjutan — 24 Desember 2026
- Menambahkan draf unit pilot kelas VII **Pecahan dan Operasinya** pada `docs/draf-materi-pilot-kelas-vii-pecahan.md`.
- Cakupan: makna pecahan, pecahan senilai, perbandingan, operasi empat hitung, desimal/persen, konteks, miskonsepsi, latihan diagnostik, latihan penerapan, penalaran, kunci, dan pembahasan.
- Audit aritmetika awal dilakukan pada contoh dan kunci latihan. Satu konteks penalaran pembagian pecahan secara eksplisit membedakan hasil bagi matematis (8/3) dari banyak potongan utuh (2 potong dengan sisa 1/6 m).
- Status unit tetap **DRAFT**; belum dinyatakan lulus pemeriksaan kurikulum, editorial, atau matematika independen, dan belum disetujui Owner.
- Progres keseluruhan tetap **35%**. Penambahan dokumen belum membuktikan integrasi aplikasi, uji build, atau kelulusan kendali mutu.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar atau langganan yang digunakan.


## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit rasio kelas VII)
- Memeriksa berkas `materi/kelas-vii/rasio-perbandingan.md` dan membuat catatan hitung ulang pada `docs/audit-awal-matematika-kelas-vii-rasio-perbandingan.md`.
- Hitung ulang internal mencakup 4 butir diagnostik dan 15 butir latihan. Seluruh 19 kunci/perhitungan konsisten pada pemeriksaan aritmetika yang dicatat.
- Audit menyebutkan asumsi penting pada soal perbandingan berbalik nilai, harga per kilogram, dan model biaya awal + tarif per jarak.
- Berkas materi rasio tidak diubah; statusnya tetap draf. Audit awal internal bukan review independen oleh guru, bukan validasi CP, bukan uji siswa, dan bukan persetujuan Owner.
- Progres keseluruhan tetap **35%**. Audit dokumen belum membuktikan integrasi materi ke aplikasi, build terbaru, uji perangkat, atau kesiapan rilis.
- Tidak ada perubahan pada Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.


## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit pola bilangan dan aljabar kelas VII)
- Melakukan hitung ulang terhadap 15 soal pada `materi/kelas-vii/pola-bilangan-bentuk-aljabar.md`; hasil kunci konsisten pada audit internal.
- Mencatat tiga hal untuk review editorial/kurikulum: penegasan biaya administrasi satu kali, penempatan perkalian dua bentuk aljabar, dan asumsi persegi tersusun satu baris.
- Audit disimpan di `docs/audit-awal-matematika-kelas-vii-pola-bilangan-aljabar.md` dan dibaca kembali untuk verifikasi.
- Materi sumber tetap DRAF. Audit internal bukan pengganti review kurikulum, pemeriksaan independen, uji guru/siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; belum ada bukti integrasi bab ke aplikasi atau uji build/perangkat dari pekerjaan ini.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.


## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit PLSV/PtLSV kelas VII)
- Hitung ulang internal 4 soal diagnostik, contoh utama, dan 17 soal latihan pada `materi/kelas-vii/persamaan-pertidaksamaan-linear-satu-variabel.md`.
- Seluruh 4 kunci diagnostik dan 17 kunci latihan konsisten. Contoh PLSV, PtLSV, identitas/kontradiksi, model umur, dan batas anggaran juga dihitung ulang.
- Dicatat perbaikan editorial untuk review: nyatakan domain bilangan bulat nonnegatif pada soal jumlah permainan dan pertegas domain bilangan real pada pertidaksamaan umum.
- Catatan audit tersimpan di `docs/audit-awal-matematika-kelas-vii-plsv-ptlsv.md` dan dibaca kembali.
- Status materi tetap DRAF. Review independen, CP, editorial/pedagogi, uji guru/siswa, dan persetujuan Owner belum tercatat.
- Progres keseluruhan tetap **35%**; audit hitungan belum membuktikan integrasi aplikasi atau uji build/perangkat.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.


## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit geometri, peluang, pengukuran, dan data kelas VII)
- Menambahkan audit hitung ulang internal untuk lima materi: bangun datar; garis dan sudut; peluang dasar; pengukuran, satuan, dan skala; penyajian dan analisis data.
- Hasil hitung numerik pada contoh/kunci yang dicantumkan konsisten dengan perhitungan ulang. Audit juga mencatat asumsi dan bagian kualitatif yang memerlukan review diagram, bahasa, dan pedagogi.
- Catatan audit disimpan di `docs/audit-awal-matematika-kelas-vii-geometri-peluang-pengukuran-data.md` dan dibaca kembali.
- Materi sumber tidak diubah dan tetap DRAF. Belum ada pemeriksaan independen, validasi CP/ATP, uji guru/siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; audit dokumen belum membuktikan integrasi materi ke aplikasi, build, atau uji perangkat.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.


## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit bilangan bulat serta pecahan kelas VII)
- Hitung ulang internal 4 diagnostik dan 15 latihan bilangan bulat; semua kunci konsisten.
- Hitung ulang internal 4 diagnostik dan 17 latihan pecahan, desimal, dan persen; semua kunci konsisten.
- Total pemeriksaan pada dua bab: 8 diagnostik dan 32 latihan.
- Catatan audit disimpan di `docs/audit-awal-matematika-kelas-vii-bilangan-pecahan.md` dan dibaca kembali untuk verifikasi.
- Materi sumber tidak diubah dan tetap DRAF. Pemeriksaan independen, validasi CP/ATP, review bahasa/pedagogi, uji guru/siswa, dan persetujuan Owner belum dilakukan.
- Progres keseluruhan tetap **35%**; audit kunci tidak membuktikan integrasi materi atau pengujian aplikasi.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.


## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit bilangan real kelas IX)
- Membuat catatan audit hitung ulang internal untuk `materi/kelas-ix/bilangan-real-notasi-ilmiah-dan-estimasi.md` pada `docs/audit-awal-matematika-kelas-ix-bilangan-real-notasi-ilmiah-estimasi.md`.
- Hitung ulang 15 latihan: seluruh kunci numerik konsisten; contoh notasi ilmiah, akar, estimasi, diskon, bunga tunggal, dan konversi satuan juga diperiksa.
- Dicatat perbaikan editorial: definisi bilangan asli, domain pangkat negatif, pengecualian nol dalam notasi ilmiah, kejelasan frasa “perhitungan panjang”, dan asumsi bunga tunggal.
- Materi sumber tetap DRAF; audit internal bukan pemeriksaan independen, validasi CP/ATP, uji guru/siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; audit materi belum membuktikan integrasi aplikasi, build terbaru, uji perangkat, atau kesiapan pilot.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.



## Catatan pekerjaan lanjutan — 24 Desember 2026 (audit Teorema Pythagoras kelas VIII)
- Melakukan hitung ulang internal pada `materi/kelas-viii/teorema-pythagoras.md`, mencakup konsep dan syarat teorema, contoh, 10 latihan utama, 15 latihan tambahan, pengayaan, serta klaim numerik pendukung.
- Hasil hitung ulang: seluruh 10/10 kunci latihan utama dan 15/15 kunci latihan tambahan konsisten; contoh dan klaim pengayaan yang diperiksa juga konsisten.
- Catatan tindak lanjut mencakup verifikasi diagram, urutan uji kebalikan teorema, pembulatan akar, konsistensi satuan koordinat, derivasi diagonal kubus, aksesibilitas ponsel, CP/ATP, dan uji pembelajaran.
- Laporan disimpan di `docs/audit-awal-matematika-kelas-viii-teorema-pythagoras.md`. Berkas materi sumber tidak diubah dan tetap DRAF.
- Audit ini adalah hitung ulang internal, bukan pemeriksaan matematika independen, validasi CP/ATP, review guru/editor, uji siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; audit dokumen belum membuktikan integrasi bab ke aplikasi, kelulusan build terkini, uji perangkat, atau kesiapan pilot.
- Tidak ada perubahan Supabase, autentikasi, lisensi, konfigurasi deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.



## Catatan pekerjaan lanjutan — 25 Desember 2026 (audit bangun ruang sisi datar kelas VIII)
- Melakukan hitung ulang internal terhadap `materi/kelas-viii/bangun-ruang-sisi-datar.md`, termasuk rumus, contoh, konversi satuan, 8 latihan utama, dan 16 latihan tambahan.
- Hasil hitung ulang: 8/8 latihan utama dan 16/16 latihan tambahan konsisten; contoh numerik yang diperiksa juga konsisten.
- Catatan editor: demonstrasi tiga limas perlu batasan bentuk/konstruksi yang tepat; tegaskan tinggi prisma, faktor skala positif, serta verifikasi diagram jaring-jaring dan bangun gabungan.
- Laporan disimpan di `docs/audit-awal-matematika-kelas-viii-bangun-ruang-sisi-datar.md`. Materi sumber tidak diubah dan tetap DRAF.
- Audit ini adalah hitung ulang internal, bukan pemeriksaan independen, validasi CP/ATP, review guru/editor, uji siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; audit dokumen belum membuktikan integrasi bab ke aplikasi, uji perangkat, atau kesiapan pilot.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.



## Catatan pekerjaan lanjutan — 25 Desember 2026 (audit relasi/fungsi, SPLDV, dan transformasi kelas VIII)
- Menghitung ulang seluruh kunci latihan pada tiga bab: relasi/fungsi (10), SPLDV (12), dan transformasi geometri (10).
- Relasi/fungsi: 10/10 konsisten. Transformasi: 10/10 konsisten. SPLDV: 11 kunci bersih; nomor 2 memiliki kontradiksi redaksional: pembuka kunci menyatakan “Ya”, tetapi substitusi menghasilkan 9, bukan 10, sehingga jawaban yang benar adalah “Tidak”.
- Catatan editor juga meminta penegasan aturan pembulatan tarif parkir dan penyajian visual grafik/transformasi.
- Laporan audit disimpan di `docs/audit-awal-matematika-kelas-viii-relasi-spldv-transformasi.md`. Materi sumber tidak diubah dan tetap DRAF.
- Total tiga bab: 31/32 kunci konsisten tanpa koreksi; satu butir memerlukan koreksi redaksional sebelum tahap pemeriksaan final.
- Audit ini adalah pemeriksaan internal, bukan review independen, validasi CP/ATP, uji guru/siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; audit materi belum membuktikan integrasi aplikasi, build fungsional terbaru, atau uji perangkat.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.



## Catatan pekerjaan lanjutan — 25 Desember 2026 (audit lima bab kelas IX)
- Menghitung ulang 56 kunci latihan dari lima bab: bilangan berpangkat/bentuk akar (14), kesebangunan/kekongruenan (10), lingkaran/bangun ruang sisi lengkung (10), perubahan skala (12), serta statistika/peluang lanjutan (10).
- Hasil hitung ulang internal: 56/56 kunci konsisten. Tidak ditemukan kesalahan hitung pada butir yang diperiksa.
- Catatan editor: pertegas domain sifat pangkat/akar, arah faktor skala, gambar tinggi dan garis pelukis kerucut, serta konsistensi konvensi kuartil dan asumsi independensi peluang.
- Laporan tersimpan di `docs/audit-awal-matematika-kelas-ix-pangkat-kesebangunan-lingkaran-skala-statistika.md`. Materi sumber tidak diubah dan tetap DRAF.
- Audit internal bukan pemeriksaan independen, validasi CP/ATP, review guru/editor, uji siswa, atau persetujuan Owner.
- Progres keseluruhan tetap **35%**; audit materi belum membuktikan integrasi aplikasi, build fungsional, atau uji perangkat.
- Tidak ada perubahan Supabase, autentikasi, lisensi, deployment, atau proyek SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.



## Catatan pekerjaan lanjutan — 25 Desember 2026 (peralihan fokus ke kesiapan aplikasi)
- Meninjau ulang inventaris audit kelas VII dan memastikan laporan untuk bilangan bulat/pecahan, rasio, pola/aljabar, PLSV/PtLSV, geometri/peluang/pengukuran/data sudah ada. Audit tersebut tidak diulang.
- Memeriksa frontend React/Vite, login dan pemulihan sesi, endpoint daftar materi terbit, pembaca konten, latihan contoh, progres lokal, Attalla, kalkulator, service worker, serta workflow deploy.
- Temuan utama: daftar materi hanya mengambil status diterbitkan; latihan masih satu soal contoh hard-coded; progres belum tersinkronisasi; service worker hanya app shell/aset same-origin dan belum menyediakan paket materi offline; pemulihan sesi memerlukan jaringan.
- Membuat `docs/peta-kesiapan-aplikasi-dan-prioritas-integrasi.md` untuk menetapkan urutan kerja paling efisien: uji alur yang ada → satu unit belajar pilot lengkap → offline dan sinkronisasi → perluasan VII–XII.
- GitHub Actions run #70 untuk commit progres sebelumnya berstatus success. Ini membuktikan build/deploy workflow selesai, bukan uji fungsional aplikasi.
- Progres keseluruhan tetap **35%** sampai pilot pembelajaran dan alur aplikasi diuji nyata.
- Tidak ada perubahan kode aplikasi, Supabase, autentikasi, lisensi, data SATHORIK, atau layanan berbayar dalam langkah inspeksi ini.


## Catatan pekerjaan lanjutan — 25 Desember 2026 (penguatan kendali mutu bank latihan)
- Pemeriksaan terbaru repository main menunjukkan paket latihan kelas VII yang terintegrasi saat ini: Bilangan Bulat (5 soal), Pecahan dan Operasinya (10), Rasio dan Perbandingan (10), serta Persamaan dan Pertidaksamaan Linear (10).
- GitHub Actions #122 untuk commit 0ed746996fb9562286ad8e2485b2a827609388c9 selesai dengan status success. Ini membuktikan workflow build/test/deploy berhasil, bukan pengujian siswa nyata atau persetujuan materi untuk publikasi kurikulum.
- Menambahkan pemeriksaan otomatis umum: ID unit harus unik, metadata wajib terisi, kelas harus berada pada rentang VII–XII, setiap soal wajib memiliki empat opsi berbeda, tingkat kesulitan yang dikenal, pertanyaan, kunci, dan pembahasan.
- Keempat paket latihan tersebut tetap merupakan latihan pilot terbatas kelas VII; kelas VIII–XII tidak diarahkan ke soal kelas VII. Paket materi draf belum otomatis menjadi materi resmi di katalog.
- Estimasi progres keseluruhan tetap 35% sampai alur siswa, Owner, materi terbit, perangkat, dan rilis pilot diuji menyeluruh.
- Tidak ada perubahan Supabase, skema data, akun, lisensi, konfigurasi billing, atau data SATHORIK/Warung. Tidak ada layanan berbayar/langganan digunakan.
