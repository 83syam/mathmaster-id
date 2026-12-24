# Audit Hitung Awal — Kelas VIII: Teorema Pythagoras

**Tanggal:** 24 Desember 2026  
**Berkas sumber:** `materi/kelas-viii/teorema-pythagoras.md`  
**Jenis pemeriksaan:** hitung ulang internal atas contoh, kunci latihan, dan klaim matematis yang dapat diverifikasi dari teks.  
**Status:** audit awal; bukan pemeriksaan independen oleh guru/pemeriksa lain, bukan validasi CP/ATP, bukan uji siswa, dan bukan persetujuan Owner.

## 1. Pemeriksaan konsep dan syarat

- Rumus (a^2+b^2=c^2) dinyatakan untuk segitiga siku-siku; (c) adalah sisi yang berhadapan dengan sudut 90° dan merupakan sisi terpanjang. Benar.
- Saat mencari panjang, mengambil akar kuadrat utama/nonnegatif sudah tepat karena panjang sisi tidak negatif.
- Kebalikan teorema dirumuskan dengan syarat tiga panjang positif dan (c) sisi terpanjang. Syarat ini penting dan sudah disebut.
- Tripel (3,4,5), (5,12,13), (8,15,17), serta kelipatannya (6,8,10) memenuhi hubungan kuadrat.
- Rumus jarak dua titik merupakan penerapan Pythagoras pada bidang koordinat Euclid; selisih koordinat harus memakai satuan yang sama.
- Penerapan tangga menyatakan asumsi dinding dan lantai tegak lurus serta tangga lurus. Asumsi model sudah dinyatakan.
- Pembuktian luas empat segitiga kongruen konsisten secara aljabar: ((a+b)^2=4(\frac12 ab)+c^2), sehingga (a^2+b^2=c^2). Kebenaran susunan visual tetap perlu dicek pada diagram yang akan digunakan.

## 2. Contoh dan klaim numerik

| Bagian | Hitung ulang | Hasil |
|---|---|---|
| Contoh hipotenusa 3 dan 4 | (\sqrt{3^2+4^2}=\sqrt{25}) | 5 cm |
| Contoh kaki, hipotenusa 13 dan kaki 5 | (\sqrt{13^2-5^2}=\sqrt{144}) | 12 cm |
| Kebalikan, 6-8-10 | (36+64=100) | Siku-siku |
| Uji 4-5-6 | (16+25=41\ne36) | Bukan siku-siku |
| Jarak (0,0) ke (3,4) | (\sqrt{9+16}) | 5 satuan |
| Tangga 10 m, jarak kaki 6 m | (\sqrt{100-36}) | 8 m |
| Diagonal balok 3,4,12 | (\sqrt{3^2+4^2+12^2}=\sqrt{169}) | 13 cm |
| Jarak A(-2,1) ke B(4,9) | (\sqrt{6^2+8^2}) | 10 satuan |
| Contoh A, kaki 5 dan 7 | (\sqrt{25+49}) | (\sqrt{74}\approx8,60) cm |
| Contoh B, hipotenusa 25 dan kaki 15 | (\sqrt{625-225}) | 20 cm |
| Contoh C, diagonal alas balok 3×4 | (\sqrt{9+16}) | 5 cm |
| Contoh C, diagonal ruang | (\sqrt{25+144}) | 13 cm |
| Contoh D, A(-2,1), B(4,9) | (\sqrt{6^2+8^2}) | 10 satuan |

Semua hasil pada tabel konsisten.

## 3. Hitung ulang seluruh kunci latihan utama

| No. | Hitung ulang | Hasil |
|---|---|---|
| 1 | (\sqrt{6^2+8^2}=\sqrt{100}) | 10 cm |
| 2 | (\sqrt{17^2-8^2}=\sqrt{225}) | 15 cm |
| 3 | (9^2+12^2=225=15^2) | Ya |
| 4 | (5^2+6^2=61\ne64=8^2) | Tidak |
| 5 | (\sqrt{9^2+12^2}) | 15 cm |
| 6 | (\sqrt{13^2-5^2}) | 12 m |
| 7 | (\sqrt{7^2+24^2}=\sqrt{625}) | 25 km |
| 8 | (\sqrt{10^2+10^2}=10\sqrt2) | (\approx14,14) m |
| 9 | Sisi terpanjang menjadi kandidat hipotenusa; dua sisi lain diuji kuadratnya | Penjelasan benar |
| 10 | (2(3,4,5)) | (6,8,10), benar |

**Hasil latihan utama:** 10/10 kunci konsisten.

## 4. Hitung ulang seluruh kunci latihan tambahan

| No. | Hitung ulang | Hasil |
|---|---|---|
| 11 | (\sqrt{7^2+9^2}) | (\sqrt{130}) cm |
| 12 | (\sqrt{26^2-10^2}=\sqrt{576}) | 24 cm |
| 13 | (49+576=625=25^2) | Ya |
| 14 | (64+100=164\ne144=12^2) | Tidak |
| 15 | (\sqrt{74}\) eksak; 8,60 pembulatan dua desimal | Benar |
| 16 | (\sqrt{48^2+36^2}=\sqrt{3600}) | 60 cm |
| 17 | (\sqrt{15^2+20^2}=\sqrt{625}) | 25 m |
| 18 | (\sqrt{9^2+12^2}=\sqrt{225}) | 15 m |
| 19 | Diagonal alas (=10); diagonal ruang (=\sqrt{10^2+24^2}) | 26 cm |
| 20 | Selisih koordinat 8 dan 6; (\sqrt{64+36}) | 10 satuan |
| 21 | (\sqrt{5^2+12^2}=\sqrt{169}) | 13; penjumlahan langsung salah |
| 22 | Sisi terpanjang 7; (16+25=41\ne49) | Bukan siku-siku |
| 23 | ((3a)^2+(3b)^2=9a^2+9b^2=9c^2=(3c)^2) | Hubungan tetap berlaku |
| 24 | Jarak garis lurus adalah jarak terpendek antara dua titik pada bidang Euclid | Benar |
| 25 | Tangga, dinding, dan lantai dimodelkan dengan sudut siku-siku serta tangga lurus | Contoh/asumsi benar |

**Hasil latihan tambahan:** 15/15 kunci dan penjelasan konsisten.

## 5. Pemeriksaan remedial, pengayaan, dan rubrik

- Paket remedial menguji identifikasi sudut siku-siku/hipotenusa, rumus, hitung sisi, dan substitusi. Urutannya sesuai untuk pemulihan prasyarat.
- Pengayaan: kelipatan tripel tetap tripel karena ((ka)^2+(kb)^2=k^2(a^2+b^2)=k^2c^2=(kc)^2), untuk (k>0); koordinat (0,0), (6,0), (6,8) membentuk kaki 6 dan 8; diagonal ruang kubus (s\sqrt3); diagonal persegi (10\sqrt2) memberi sisi 10 cm. Semua klaim benar.
- Rubrik penguasaan selaras dengan keterampilan inti, tetapi penetapan ambang kuantitatif dan instrumen penilaian belum tersedia.

## 6. Temuan editorial dan pedagogis untuk tindak lanjut

1. **Diagram wajib diperiksa:** naskah merujuk gambar segitiga, persegi pada sisi, susunan empat segitiga, dan bidang koordinat, tetapi audit teks tidak dapat memverifikasi diagram yang belum disertakan. Pastikan label (a,b,c), sudut 90°, orientasi, dan skala tidak menyesatkan.
2. **Kebalikan teorema:** tambahkan langkah eksplisit untuk mengurutkan tiga sisi, menetapkan sisi terpanjang sebagai (c), lalu menguji (a^2+b^2=c^2). Ini mencegah siswa memilih sisi secara sembarang.
3. **Akar dan pembulatan:** bedakan jawaban eksak dan pendekatan; untuk (\sqrt{74}\), 8,60 adalah pendekatan, bukan nilai tepat. Nyatakan aturan pembulatan bila soal memintanya.
4. **Satuan koordinat:** tegaskan kedua selisih koordinat berada dalam satuan yang sama; jika skala peta digunakan, konversi skala dilakukan setelah jarak koordinat dihitung.
5. **Pengayaan kubus:** beri derivasi bertahap diagonal alas (s\sqrt2), lalu diagonal ruang (\sqrt{(s\sqrt2)^2+s^2}=s\sqrt3), agar rumus tidak muncul tiba-tiba.
6. **Keterbacaan:** notasi akar, pangkat, koordinat negatif, dan diagram harus diuji pada layar ponsel serta diberi deskripsi teks yang membantu aksesibilitas.
7. **Kurikulum dan urutan:** pembagian Pythagoras pada kelas VIII adalah rancangan ATP proyek, bukan ketetapan CP per kelas. Perlu dicocokkan dengan CP Fase D dan prasyarat nyata.
8. **Uji pembelajaran:** guru/tutor dan siswa sasaran tetap perlu mencoba materi; catat bagian yang membingungkan dan revisi setelah uji.

## 7. Keputusan audit

- Hitung ulang internal: **10/10 latihan utama dan 15/15 latihan tambahan konsisten**; contoh numerik dan klaim pengayaan yang dicantumkan juga konsisten.
- Tidak ditemukan kesalahan hitung pada kunci yang diperiksa dalam teks sumber.
- Diagram, kesesuaian CP/ATP, review independen, bahasa/pedagogi, aksesibilitas, dan uji siswa belum disahkan.
- Berkas sumber tidak diubah. Status bab tetap **DRAF / menunggu review**.
- Audit ini tidak memberi status disetujui atau diterbitkan.
