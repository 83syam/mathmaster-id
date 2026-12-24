# Kelas XII — Pengantar Limit dan Turunan
**Fase F | Draf; kedalaman disesuaikan dengan mata pelajaran/program**

## Tujuan belajar
Memahami gagasan limit secara intuitif, menghitung limit fungsi sederhana, mengenali turunan sebagai laju perubahan sesaat/gradien garis singgung, menentukan turunan polinom sederhana, dan menerapkan turunan pada masalah laju serta optimasi dasar jika termasuk program siswa.

## 1. Gagasan limit
Limit f(x) saat x mendekati a adalah nilai yang didekati f(x), jika nilai itu ada. Notasi lim(x→a)f(x)=L.
Contoh f(x)=x+2. Saat x mendekati 3, f(x) mendekati 5, sehingga lim(x→3)(x+2)=5.

Limit membahas perilaku di sekitar titik, tidak selalu nilai fungsi tepat di titik tersebut.

## 2. Limit dengan substitusi langsung
Jika fungsi kontinu pada titik yang dituju, substitusi langsung dapat digunakan.
lim(x→2)(x²+3x)=4+6=10.

## 3. Bentuk tak tentu 0/0
Jika substitusi menghasilkan 0/0, itu bukan jawaban; sederhanakan bentuknya.
Contoh lim(x→2)(x²−4)/(x−2).
Faktorkan x²−4=(x−2)(x+2). Untuk x≠2, bentuk menjadi x+2. Limitnya 4.

## 4. Turunan sebagai gradien
Turunan f'(x) menyatakan laju perubahan sesaat atau gradien garis singgung grafik pada x.
Didefinisikan melalui limit hasil bagi perubahan:
f'(x)=lim(h→0)[f(x+h)−f(x)]/h, jika limit ada.

## 5. Turunan fungsi pangkat
Untuk f(x)=xⁿ dengan n bilangan bulat positif, f'(x)=n xⁿ⁻¹.
Contoh:
- f(x)=x³, f'(x)=3x².
- f(x)=5x²−3x+4, f'(x)=10x−3.
Turunan konstanta adalah 0; turunan jumlah diperoleh dengan menurunkan tiap suku.

## 6. Garis singgung
Gradien garis singgung y=f(x) di x=a adalah f'(a).
Contoh f(x)=x², f'(x)=2x. Di x=3, gradien=6.

## 7. Laju perubahan
Jika posisi s(t)=t²+2t meter, laju sesaat v(t)=s'(t)=2t+2 m/s. Pada t=3 detik, v=8 m/s.
Pastikan satuan turunan mengikuti besaran asal dibagi satuan variabel.

## 8. Optimasi dasar
Turunan dapat membantu menemukan titik stasioner saat f'(x)=0. Titik tersebut kandidat maksimum/minimum lokal, bukan otomatis optimum global. Periksa interval, ujung domain, dan sifat grafik.
Contoh f(x)=−x²+6x pada domain real. f'(x)=−2x+6=0 → x=3. Karena parabola terbuka ke bawah, nilai maksimum f(3)=9.

## 9. Kesalahan umum
- Menganggap 0/0 sebagai hasil limit.
- Menggunakan aturan turunan tanpa memperhatikan pangkat dan koefisien.
- Mengira f'(a) adalah nilai fungsi f(a).
- Menganggap semua titik f'=0 pasti maksimum.
- Mengabaikan domain dan satuan.

## 10. Latihan
1. Hitung lim(x→2)(3x+1).
2. Hitung lim(x→3)(x²−9)/(x−3).
3. Tentukan turunan f(x)=x⁴.
4. Tentukan turunan f(x)=3x³−2x²+5x−7.
5. Jika f(x)=x²+4x, tentukan f'(2).
6. Posisi s(t)=3t²−t. Tentukan laju sesaat pada t=2.
7. Tentukan titik stasioner f(x)=−x²+8x.
8. Jelaskan mengapa f'(a) bukan sama dengan f(a).

## 11. Kunci
1. 7.
2. Faktorkan (x−3)(x+3); limit=6.
3. 4x³.
4. 9x²−4x+5.
5. f'(x)=2x+4; f'(2)=8.
6. v=6t−1; v(2)=11 satuan panjang per detik.
7. f'=−2x+8=0 → x=4; f(4)=16, maksimum karena parabola terbuka ke bawah.
8. f(a) adalah nilai fungsi; f'(a) adalah laju perubahan/gradien di titik tersebut.

**Catatan:** kalkulus hanya diajarkan pada jalur Fase F yang sesuai. Perlu validasi CP program, guru, dan buku acuan.