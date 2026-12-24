# Kelas XII — Variabel Acak dan Distribusi Peluang
**Fase F — Matematika Tingkat Lanjut (pilihan) | Draf**

> Materi ini bukan materi wajib untuk semua siswa yang hanya mengambil Matematika reguler. Tempatkan pada jalur Matematika Tingkat Lanjut sesuai pilihan mata pelajaran siswa.

## Tujuan belajar
Siswa mampu mengenali variabel acak diskrit, menyusun distribusi peluang, memeriksa jumlah peluang, menghitung nilai harapan, memahami distribusi binomial dan normal, serta menafsirkan parameter distribusi dalam konteks.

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

## 4. Distribusi binomial
Model binomial digunakan jika:
- banyak percobaan n tetap;
- tiap percobaan memiliki dua hasil (sukses/gagal);
- peluang sukses p tetap;
- percobaan saling bebas.

Jika X~Bin(n,p), maka:
P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ, untuk k=0,1,...,n.
Nilai harapan E(X)=np dan varians Var(X)=np(1−p).

Contoh: sebuah koin adil dilempar 3 kali. Peluang tepat 2 gambar:
C(3,2)(1/2)²(1/2)¹=3/8.
Nilai harapan banyak gambar=3×1/2=1,5.

## 5. Distribusi normal
Distribusi normal adalah model kontinu berbentuk kurva lonceng yang simetris terhadap mean μ. Parameter:
- μ: mean/pusat distribusi;
- σ: simpangan baku, dengan σ>0;
- σ²: varians.

Notasi umum X~N(μ,σ²).
Standardisasi:
Z=(X−μ)/σ.
Nilai Z menyatakan jarak suatu nilai dari mean dalam satuan simpangan baku.

Aturan pendekatan untuk distribusi normal:
- sekitar 68% data berada dalam μ±1σ;
- sekitar 95% berada dalam μ±2σ;
- sekitar 99,7% berada dalam μ±3σ.
Angka ini pendekatan, bukan batas pasti. Untuk peluang yang lebih tepat, gunakan tabel normal baku atau kalkulator statistik yang tervalidasi.

Contoh: nilai ujian dimodelkan normal dengan μ=70 dan σ=10. Nilai 80 memiliki Z=(80−70)/10=1, yaitu satu simpangan baku di atas mean.

## 6. Memilih model
Distribusi binomial cocok untuk jumlah keberhasilan dalam n percobaan Bernoulli yang memenuhi syarat independen dan p tetap.
Distribusi normal cocok sebagai model kontinu untuk data yang pola dan asumsi konteksnya mendukung bentuk lonceng. Tidak semua data mendekati normal.

## 7. Kesalahan umum
- Distribusi peluang diskrit tidak berjumlah 1.
- Menyamakan nilai harapan dengan hasil pasti.
- Menggunakan model binomial ketika peluang berubah atau percobaan tidak independen.
- Menggunakan normal hanya karena data berupa angka.
- Menafsirkan Z tanpa memperhatikan tanda dan satuan simpangan baku.
- Menganggap aturan 68–95–99,7 tepat untuk semua distribusi.

## 8. Latihan
1. Dua koin adil dilempar. Tentukan distribusi X=banyak gambar.
2. Hitung E(X) pada soal 1.
3. Peluang sukses 0,2 dalam 50 percobaan Bernoulli independen. Tentukan nilai harapan banyak sukses.
4. Koin adil dilempar 3 kali. Tentukan peluang tepat 2 gambar.
5. X~Bin(10,0,3). Tentukan E(X) dan Var(X).
6. Sebutkan empat syarat model binomial.
7. Suatu distribusi normal memiliki μ=60 dan σ=5. Tentukan Z untuk x=70.
8. Nilai ujian X~N(75,10²). Berapa nilai Z untuk x=65?
9. Jelaskan makna pendekatan 68% pada μ±σ.
10. Mengapa model normal tidak cocok untuk semua data?

## 9. Kunci
1. P(0)=1/4, P(1)=1/2, P(2)=1/4.
2. E(X)=0(1/4)+1(1/2)+2(1/4)=1.
3. E(X)=np=50×0,2=10.
4. C(3,2)(1/2)²(1/2)=3/8.
5. E(X)=10×0,3=3; Var(X)=10×0,3×0,7=2,1.
6. n tetap, dua hasil, p tetap, independen.
7. Z=(70−60)/5=2.
8. Z=(65−75)/10=−1.
9. Sekitar 68% pengamatan berada satu simpangan baku di bawah hingga satu simpangan baku di atas mean jika model normal sesuai.
10. Karena bentuk data dapat miring, memiliki beberapa puncak, batas kategori, pencilan, atau pola lain yang tidak menyerupai kurva lonceng.

**Catatan:** contoh dan latihan ini adalah draf awal. Perlu verifikasi independen, tabel normal baku, visual distribusi, dan latihan interpretasi sebelum publikasi.