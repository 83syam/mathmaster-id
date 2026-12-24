# Kelas XII — Variabel Acak dan Distribusi Peluang
**Fase F — Matematika reguler/pengayaan sesuai kedalaman ATP | Draf**

## Tujuan belajar
Siswa mampu mengenali variabel acak diskrit, menyusun distribusi peluang sederhana, memeriksa jumlah peluang, menghitung nilai harapan, serta menafsirkan frekuensi harapan kejadian majemuk. Distribusi binomial/normal yang lebih formal dapat menjadi pendalaman sesuai jalur mata pelajaran.

## 1. Variabel acak diskrit
Variabel acak X memberi nilai numerik pada hasil percobaan acak.
Contoh dua lemparan koin: X=banyak gambar. Nilai X adalah 0, 1, atau 2.

## 2. Distribusi peluang
Untuk dua koin adil:
- P(X=0)=1/4
- P(X=1)=1/2
- P(X=2)=1/4
Setiap peluang tidak negatif dan jumlah seluruh peluang harus 1.

## 3. Nilai harapan
E(X)=ΣxP(X=x).
Contoh:
E(X)=0(1/4)+1(1/2)+2(1/4)=1.
Nilai harapan adalah rata-rata teoretis jangka panjang, bukan hasil yang dijamin pada satu percobaan.

## 4. Frekuensi harapan
Jika peluang kejadian A adalah p dan percobaan dilakukan n kali dalam kondisi yang sesuai, frekuensi harapan = np.
Contoh peluang muncul angka genap pada dadu adil adalah 1/2. Dalam 100 lemparan, frekuensi harapan 50 kali. Hasil nyata dapat berbeda.

## 5. Distribusi binomial sebagai pendalaman
Model binomial digunakan jika:
- banyak percobaan n tetap;
- tiap percobaan memiliki dua hasil (sukses/gagal);
- peluang sukses p tetap;
- percobaan saling bebas.
Untuk X~Bin(n,p), P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ, E(X)=np.
Materi formal distribusi binomial dan normal diperdalam pada jalur Matematika Tingkat Lanjut sesuai CP.

## 6. Kesalahan umum
- Distribusi peluang tidak berjumlah 1.
- Menyamakan nilai harapan dengan hasil pasti.
- Menggunakan model binomial ketika peluang berubah atau percobaan tidak independen.
- Menganggap setiap percobaan harus menghasilkan proporsi persis sesuai peluang teoretis.

## 7. Latihan
1. Dua koin adil dilempar. Tentukan distribusi X=banyak gambar.
2. Hitung E(X).
3. Peluang A=0,2 dalam 50 percobaan. Tentukan frekuensi harapan.
4. Dadu adil dilempar 60 kali. Tentukan frekuensi harapan muncul angka 6.
5. Sebutkan empat syarat model binomial.
6. X memiliki distribusi P(0)=0,2, P(1)=0,5, P(2)=0,3. Hitung E(X).
7. Mengapa frekuensi harapan bukan jaminan hasil aktual?

## 8. Kunci
1. P(0)=1/4,P(1)=1/2,P(2)=1/4.
2. 1.
3. 50×0,2=10.
4. 60×1/6=10.
5. n tetap, dua hasil, p tetap, independen.
6. 0(0,2)+1(0,5)+2(0,3)=1,1.
7. Karena hasil acak bervariasi; frekuensi harapan adalah nilai rata-rata teoretis.