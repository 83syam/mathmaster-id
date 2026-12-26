# Batasan Kerja Wajib — MathMaster ID

Instruksi ini berlaku untuk setiap AI coding agent, kontributor, dan otomatisasi yang bekerja di repositori ini. Sebelum mengubah kode, materi, konfigurasi, atau workflow, baca dan patuhi file ini. Jika instruksi teknis bertentangan dengan batasan pemilik, batasan pemilik yang berlaku.

## 1. Prinsip biaya: wajib gratis
- Pertahankan seluruh pengembangan pada layanan dan paket gratis yang sudah digunakan.
- DILARANG mengaktifkan, membeli, menguji coba, atau merekomendasikan aktivasi paket berbayar, upgrade, add-on, langganan, domain berbayar, API berbayar, model AI berbayar, atau layanan yang menimbulkan tagihan tanpa persetujuan eksplisit pemilik.
- Jangan menambahkan kartu pembayaran, billing, metode pembayaran, atau mengubah spend cap.
- Jangan menganggap free trial sebagai layanan gratis permanen. Hindari layanan yang otomatis berubah menjadi berbayar setelah masa uji coba.
- Jangan membuat ketergantungan baru pada layanan eksternal sebelum memeriksa bahwa layanan tersebut benar-benar memiliki opsi gratis yang memadai dan tidak meminta komitmen pembayaran.
- Jika kuota gratis mendekati batas, hentikan penambahan beban, jelaskan dampaknya, lalu cari optimasi atau alternatif gratis. Jangan upgrade sendiri.

## 2. Batas penggunaan GitHub Actions dan otomatisasi
- Gunakan workflow yang sudah ada dan seperlunya. Jangan menambah jadwal, frekuensi, matriks, runner, job, atau artefak yang memperbesar pemakaian kuota tanpa kebutuhan jelas.
- Jangan membuat loop, polling, retry tanpa batas, workflow berulang, bot commit otomatis, atau proses yang menghabiskan menit Actions.
- Jangan menambah runner berbayar, self-hosted runner berbiaya, layanan deployment berbayar, atau penyimpanan artefak besar.
- Pertahankan retensi artefak sesingkat yang berguna. Jangan memperbesar retensi/ukuran tanpa alasan dan persetujuan.
- Otomatisasi hanya boleh memeriksa, menguji, membangun, dan menerapkan pekerjaan yang sudah disetujui. Otomatisasi tidak boleh menerbitkan materi baru tanpa persetujuan pemilik.
- Jika sebuah pekerjaan berpotensi menambah biaya atau menghabiskan kuota gratis secara tidak wajar, jangan jalankan; minta persetujuan dahulu.

## 3. Data dan layanan SATHORIK / Supabase
- Pertahankan Supabase pada paket Free. Tidak boleh upgrade, mengaktifkan add-on, atau mengubah billing.
- Jangan mengubah, menghapus, memindahkan, atau memigrasikan tabel/data aplikasi Warung dan data SATHORIK lain.
- Operasi MathMaster hanya boleh menyentuh objek yang jelas merupakan milik MathMaster (awalan `mm_`) dan hanya jika memang diperlukan.
- Jangan menjalankan SQL destruktif, reset database, drop/truncate, penghapusan storage, atau migrasi berisiko tanpa persetujuan eksplisit pemilik.
- Jangan menaruh secret, service-role key, token, password, atau kredensial di kode, log, commit, dokumentasi, atau artefak. Gunakan konfigurasi rahasia yang sudah tersedia; jangan meminta atau menampilkan secret kepada siswa.

## 4. Aturan produk dan data siswa
- Jangan menambahkan Student ID, PIN, password siswa, atau mekanisme identitas baru. Akses siswa menggunakan kode acak yang diterbitkan pemilik, format `XXXX-XXXX-XXXX`.
- Jangan menyimpan histori belajar atau data pribadi siswa di server kecuali pemilik menyetujui kebutuhan spesifiknya. Utamakan progres lokal dan minimisasi data.
- Batas maksimal dua perangkat aktif per siswa tetap berlaku.
- Jangan menambahkan pelacakan, iklan, analitik pihak ketiga, pelacakan lokasi, atau pengumpulan data siswa tanpa persetujuan eksplisit.
- Jangan mengubah akun/otoritas Owner atau akun admin aplikasi Warung.

## 5. Mutu materi dan persetujuan publikasi
- Prioritaskan materi matematika Indonesia kelas VII–XII yang akurat, lengkap, bertahap, mudah dipahami, dan sesuai kurikulum.
- Setiap soal harus memiliki kunci benar, pilihan yang tidak ambigu, dan pembahasan yang dapat diverifikasi. Tambahkan tes otomatis untuk mencegah regresi.
- Tandai materi yang belum diverifikasi sebagai DRAF. Jangan menyebut materi telah disetujui atau tervalidasi penuh jika belum diperiksa.
- Alur materi: Penulis → Editor Kurikulum → Pemeriksa Matematika → persetujuan Owner → publikasi.
- Jangan menerbitkan materi baru, mengubah materi yang sudah disetujui, atau mengubah pengalaman siswa secara signifikan sebelum persetujuan Owner.
- Jangan mengklaim kurikulum kelas VII–XII lengkap hanya karena sebagian unit/soal telah tersedia.

## 6. Cara bekerja dan batas perubahan
- Kembangkan secara bertahap: materi dan fitur yang bernilai, uji, perbaiki, lalu lanjutkan.
- Jangan menunda pengembangan fitur bermanfaat hanya karena seluruh materi kelas VII–XII belum selesai. Fitur yang sejalan dengan tujuan aplikasi boleh dikembangkan bertahap selama tidak melanggar batas biaya, data, akses, dan persetujuan publikasi.
- Stabilitas, ketepatan matematika, kelengkapan materi, penambahan fitur bermanfaat, dan pengalaman siswa harus seimbang.
- Jangan mengulang audit yang sudah selesai tanpa alasan baru. Jangan membuat fitur keamanan, penyimpanan, atau kompleksitas yang tidak memberi nilai nyata.
- Pertahankan kompatibilitas aplikasi dan dukungan Android/perangkat siswa.
- Jangan menghapus atau mengganti file/data penting tanpa memahami dampak dan memperoleh persetujuan.
- Jangan melakukan refactor besar, mengganti stack, mengganti arsitektur, mengubah lisensi, atau mengubah kebijakan akses tanpa persetujuan.
- Buat perubahan kecil dan terfokus, jalankan tes/build yang relevan, periksa hasilnya, dan laporkan commit serta status CI apa adanya.
- Jangan menyatakan berhasil jika workflow masih antre/berjalan atau gagal. Jangan mengarang progres, tes, atau hasil.
- Jika ada keputusan yang dapat menimbulkan biaya, risiko kehilangan data, perubahan akses, atau publikasi yang belum disetujui, BERHENTI dan minta persetujuan Owner.

## 7. Persetujuan yang tidak boleh diasumsikan
Persetujuan untuk melanjutkan pengembangan rutin bukan persetujuan untuk:
- membayar atau berlangganan layanan;
- upgrade Supabase/GitHub atau layanan lain;
- mengubah billing, spend cap, atau metode pembayaran;
- menghapus/memigrasikan data;
- mengubah sistem akses siswa atau menambah pengumpulan data;
- menerbitkan materi/fitur baru tanpa alur persetujuan Owner;
- mengaktifkan layanan eksternal atau API berbayar.

**Aturan terakhir: MathMaster ID harus tetap gratis bagi pemilik untuk dikembangkan dan dijalankan. Jika gratis tidak lagi memungkinkan, jangan beralih ke paket berbayar; hentikan bagian yang membutuhkan biaya dan laporkan pilihan gratis yang tersedia.**
