# Kelas XII — Pemodelan, Program Linear, dan Optimasi
**Fase F | Draf; dapat menjadi penguatan/pengayaan sesuai program**

## Tujuan belajar
Menyusun model matematika dari masalah optimasi, mengidentifikasi variabel keputusan dan kendala, menentukan daerah layak, menguji titik pojok, serta menjelaskan keterbatasan model.

## 1. Model matematika
Model menyederhanakan situasi nyata dengan variabel, tujuan, dan kendala.
Misal x jumlah produk A dan y jumlah produk B. Keuntungan per unit Rp4.000 dan Rp5.000. Fungsi tujuan Z=4.000x+5.000y.
Kendala bahan/waktu diterjemahkan menjadi pertidaksamaan linear.

## 2. Daerah layak
Setiap kendala menghasilkan setengah bidang. Irisan seluruh kendala dan syarat nonnegatif adalah daerah layak. Solusi harus memenuhi semuanya.
Jika x dan y menyatakan jumlah barang, tambahkan x≥0,y≥0 dan dalam hasil nyata jumlahnya bilangan bulat.

## 3. Titik pojok dan optimum
Untuk daerah poligon tertutup yang tidak kosong, fungsi tujuan linear mencapai maksimum/minimum di setidaknya satu titik pojok.
Cari koordinat titik potong garis batas, lalu substitusi ke fungsi tujuan.
Jika daerah tak terbatas, nilai optimum dapat tidak terbatas; periksa arah fungsi tujuan.

## 4. Contoh
Maksimalkan Z=3x+4y dengan kendala x+y≤8, x≤5, y≤6, x≥0,y≥0.
Titik pojok: (0,0),(5,0),(5,3),(2,6),(0,6).
Z: 0,15,27,30,24.
Maksimum 30 di (2,6).

## 5. Menafsirkan hasil
Solusi matematis harus diterjemahkan ke konteks. Jika hasil menyatakan 2,5 orang atau 3,7 mesin, perlu model bilangan bulat atau penyesuaian operasional. Jangan membulatkan sembarang karena dapat melanggar kendala.

## 6. Sensitivitas sederhana
Jika keuntungan atau sumber daya berubah, titik optimal dapat berubah. Model perlu diuji dengan skenario berbeda. Hasil optimum bergantung pada data dan asumsi.

## 7. Kesalahan umum
- Tidak memasukkan kendala nonnegatif.
- Salah menentukan titik potong.
- Menguji titik di luar daerah layak.
- Menganggap setiap titik pojok otomatis optimum.
- Mengabaikan jumlah barang harus bulat.
- Menganggap model sederhana menggambarkan seluruh kenyataan.

## 8. Latihan
1. Maksimalkan Z=2x+3y pada titik pojok (0,0),(4,0),(2,3),(0,4).
2. Kendala x+y≤10 dan x≥0,y≥0. Apakah (8,3) layak?
3. Mengapa jumlah produk perlu kendala nonnegatif?
4. Apa yang harus dilakukan jika titik optimal matematis menghasilkan 2,5 unit produk?
5. Jelaskan kapan program linear tidak memiliki maksimum hingga.

## 9. Kunci
1. Nilai Z: 0,8,13,12; maksimum 13 di (2,3).
2. Tidak, 8+3=11>10.
3. Jumlah produksi tidak negatif.
4. Periksa model bilangan bulat; uji bilangan bulat yang memenuhi semua kendala.
5. Daerah layak kosong atau fungsi tujuan meningkat tanpa batas pada daerah layak (untuk maksimum).

**Catatan:** materi perlu diselaraskan dengan CP dan program belajar siswa.