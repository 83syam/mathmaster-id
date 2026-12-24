# Kelas XI — Matriks Dasar dan Operasinya
**Fase F | Draf untuk pemeriksaan guru dan penyesuaian program**

## Tujuan belajar
Memahami notasi dan ordo matriks, mengidentifikasi elemen, melakukan penjumlahan/pengurangan dan perkalian skalar, mengalikan matriks yang sesuai, serta menggunakan matriks untuk menyusun dan menyelesaikan model sederhana.

## 1. Pengertian dan ordo
Matriks adalah susunan bilangan dalam baris dan kolom.
A=[[1,2,3],[4,5,6]] memiliki 2 baris dan 3 kolom, sehingga ordonya 2×3.
Elemen baris i kolom j ditulis aᵢⱼ.

## 2. Kesamaan matriks
Dua matriks sama jika ordonya sama dan setiap elemen bersesuaian sama.
Jika [[x,2],[3,4]]=[[1,2],[3,y]], maka x=1 dan y=4.

## 3. Penjumlahan dan pengurangan
Hanya matriks berordo sama yang dapat dijumlah/dikurangkan.
[[1,2],[3,4]]+[[5,6],[7,8]]=[[6,8],[10,12]].

## 4. Perkalian skalar
Kalikan setiap elemen dengan skalar.
3[[1,−2],[0,4]]=[[3,−6],[0,12]].

## 5. Perkalian matriks
A berordo m×n dapat dikalikan B berordo n×p. Hasil AB berordo m×p.
Setiap elemen hasil diperoleh dari hasil kali titik baris A dengan kolom B.
Contoh:
A=[[1,2],[3,4]], B=[[2,0],[1,5]].
AB=[[4,10],[10,20]].
BA=[[2,4],[16,22]], sehingga umumnya AB≠BA.

## 6. Matriks identitas
I=[[1,0],[0,1]]. Untuk matriks A yang sesuai, AI=IA=A.
Matriks nol memiliki semua elemen nol.

## 7. Determinan dan invers matriks 2×2
Untuk A=[[a,b],[c,d]], det(A)=ad−bc.
Jika determinan tidak nol:
A⁻¹=1/(ad−bc)[[d,−b],[−c,a]].
Contoh A=[[2,1],[1,1]], det=1, invers=[[1,−1],[−1,2]].
Jika determinan nol, matriks tidak memiliki invers.

## 8. Sistem linear sebagai matriks
Sistem 2x+y=5 dan x+y=3 dapat ditulis:
[[2,1],[1,1]][[x],[y]]=[[5],[3]].
Matriks koefisien memiliki determinan 1, sehingga solusi tunggal. Penyelesaian memberi x=2,y=1.

## 9. Kesalahan umum
- Menjumlahkan matriks dengan ordo berbeda.
- Mengira perkalian matriks komutatif.
- Mengalikan elemen seposisi untuk perkalian matriks.
- Membalik matriks saat determinan nol.
- Salah urutan baris dan kolom.

## 10. Latihan
1. Tentukan ordo [[1,2],[3,4],[5,6]].
2. Jumlahkan [[1,3],[2,4]] dan [[5,1],[0,2]].
3. Hitung 2[[3,−1],[4,0]].
4. Kalikan [[1,2],[0,1]] dengan [[2,1],[3,4]].
5. Tentukan determinan [[3,2],[1,4]].
6. Tentukan invers [[1,2],[3,5]].
7. Apakah [[1,2],[2,4]] memiliki invers?
8. Tuliskan sistem 2x+y=7 dan x−y=2 dalam bentuk matriks.

## 11. Kunci
1. 3×2.
2. [[6,4],[2,6]].
3. [[6,−2],[8,0]].
4. [[8,9],[3,4]].
5. 12−2=10.
6. det=5−6=−1; invers=[[-5,2],[3,−1]].
7. Tidak, determinan 4−4=0.
8. [[2,1],[1,−1]][[x],[y]]=[[7],[2]].

**Catatan:** materi matriks dipakai sebagai pengayaan/program sesuai kurikulum sekolah dan pilihan mata pelajaran.