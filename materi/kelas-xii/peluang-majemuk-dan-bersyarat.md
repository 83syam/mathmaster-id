# Kelas XII — Peluang Majemuk, Bersyarat, Permutasi, dan Kombinasi
**Fase F — Matematika reguler | Draf untuk pemeriksaan guru**

## Tujuan belajar
Siswa mampu membedakan kejadian saling lepas dan saling bebas, menghitung peluang gabungan, menggunakan peluang bersyarat, serta menghitung banyak susunan dan pilihan dengan permutasi dan kombinasi.

## 1. Gabungan kejadian
P(A∪B)=P(A)+P(B)−P(A∩B).
Jika A dan B saling lepas, P(A∩B)=0, sehingga P(A∪B)=P(A)+P(B).
Saling lepas berarti tidak dapat terjadi bersamaan dalam satu percobaan.

Contoh dadu: A={1,2}, B={2,3}. A dan B tidak saling lepas karena irisan {2}.
P(A∪B)=2/6+2/6−1/6=3/6=1/2.

## 2. Kejadian saling bebas
A dan B saling bebas jika terjadinya A tidak mengubah peluang B.
P(A∩B)=P(A)P(B).
Saling bebas berbeda dengan saling lepas. Dua kejadian dengan peluang positif yang saling lepas tidak saling bebas.

Contoh dua lemparan koin adil: peluang gambar pada kedua lemparan=1/2×1/2=1/4.

## 3. Peluang bersyarat
P(A|B)=P(A∩B)/P(B), jika P(B)>0.
Artinya peluang A terjadi dengan syarat B telah terjadi.
Contoh pada dadu: A=angka genap {2,4,6}, B=angka lebih dari 3 {4,5,6}. Irisan {4,6}.
P(A|B)=2/3.

Jika A dan B saling bebas, P(A|B)=P(A), selama P(B)>0.

## 4. Diagram pohon dan tabel
Diagram pohon membantu mencatat tahapan percobaan. Kalikan peluang sepanjang satu cabang untuk kejadian berurutan yang sesuai; jumlahkan peluang cabang yang memenuhi kejadian.
Pastikan peluang pada setiap percabangan bersyarat dan jumlahnya 1.

## 5. Aturan pencacahan
Jika satu pilihan pertama memiliki m kemungkinan dan pilihan kedua n kemungkinan, serta setiap pilihan pertama dapat dipasangkan dengan setiap pilihan kedua, banyak pasangan adalah m×n.
Contoh 3 baju dan 2 celana menghasilkan 3×2=6 pasangan pakaian.

## 6. Permutasi
Permutasi memperhatikan urutan.
Banyak susunan r objek yang dipilih dari n objek berbeda:
P(n,r)=n!/(n−r)!.
Faktorial: n!=n(n−1)...2·1 dan 0!=1.
Contoh memilih ketua, sekretaris, dan bendahara dari 5 siswa: 5×4×3=60 susunan jabatan.

## 7. Kombinasi
Kombinasi tidak memperhatikan urutan:
C(n,r)=n!/[r!(n−r)!].
Contoh memilih 2 wakil dari 5 siswa:
C(5,2)=10 kelompok.
Kelompok A-B sama dengan B-A, sehingga urutan tidak dihitung dua kali.

## 8. Memilih permutasi atau kombinasi
Tanyakan: apakah posisi/urutan berbeda menghasilkan hasil berbeda?
- Menentukan juara 1, 2, 3: permutasi.
- Memilih 3 anggota tim tanpa jabatan: kombinasi.

## 9. Kesalahan umum
- Menggunakan rumus saling bebas untuk kejadian yang tidak bebas.
- Menganggap saling lepas sama dengan saling bebas.
- Lupa mengurangi irisan pada peluang gabungan.
- Menggunakan permutasi untuk pemilihan kelompok tanpa urutan.
- Menggunakan kombinasi ketika urutan/peran berbeda.

## 10. Latihan
1. P(A)=0,4, P(B)=0,5, P(A∩B)=0,2. Hitung P(A∪B).
2. Dua kejadian saling lepas memiliki peluang 0,3 dan 0,25. Hitung peluang gabungannya.
3. Dua kejadian bebas memiliki peluang 0,6 dan 0,2. Hitung peluang keduanya terjadi.
4. Pada dadu, A=angka genap dan B=angka lebih dari 3. Hitung P(A|B).
5. Ada 4 pilihan minuman dan 3 pilihan makanan. Berapa pasangan menu?
6. Berapa banyak susunan 2 juara berbeda dari 6 peserta?
7. Berapa banyak cara memilih 2 anggota dari 6 orang tanpa jabatan?
8. Dari 5 siswa, dipilih ketua dan wakil. Berapa cara?
9. Jelaskan perbedaan saling lepas dan saling bebas.
10. Sebuah kantong berisi 3 bola merah dan 2 biru. Diambil dua bola tanpa pengembalian. Apakah kejadian “merah pada pengambilan pertama” dan “merah pada pengambilan kedua” saling bebas? Hitung peluang merah kedua jika merah pertama telah terambil.

## 11. Kunci
1. 0,4+0,5−0,2=0,7.
2. 0,3+0,25=0,55.
3. 0,6×0,2=0,12.
4. B={4,5,6}, irisan={4,6}, sehingga 2/3.
5. 4×3=12.
6. 6×5=30.
7. C(6,2)=15.
8. 5×4=20.
9. Saling lepas tidak bisa terjadi bersamaan; saling bebas berarti peluang satu kejadian tidak berubah oleh kejadian lain.
10. Tidak bebas. Setelah satu merah terambil, tersisa 2 merah dari 4 bola, sehingga peluang merah kedua=2/4=1/2, bukan 3/5.

**Catatan:** peluang bersyarat dan pencacahan perlu latihan visual (diagram pohon/tabel) sebelum rumus formal.