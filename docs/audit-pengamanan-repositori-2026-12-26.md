# Audit pengamanan repositori MathMaster ID

Tanggal pemeriksaan: 26 Desember 2026
Repositori: https://github.com/83syam/mathmaster-id
Branch dasar yang diperiksa: main
Commit dasar: 9f4cea048b56f085457afed11e2e889db1d9ef28

## Temuan terverifikasi

1. Perlindungan branch `main` belum aktif pada saat pemeriksaan. Endpoint branch menunjukkan `protected: false`, `protection.enabled: false`, dan pemeriksaan status wajib tidak diberlakukan.
2. Daftar repository rulesets yang dapat dibaca mengembalikan array kosong.
3. File `AGENTS.md` sudah memuat batasan kerja: penggunaan layanan gratis, larangan upgrade/biaya tanpa izin, perlindungan data Warung/SATHORIK, pembatasan perubahan Supabase, alur persetujuan materi, dan larangan perubahan besar tanpa persetujuan. File tersebut adalah pedoman, bukan kontrol teknis.
4. Workflow `.github/workflows/quality-check.yml` menggunakan izin `contents: read`, membatasi durasi job 15 menit, menjalankan tes dan build, serta memicu pemeriksaan melalui push, pull request, jadwal harian, dan manual.
5. Koneksi GitHub yang tersedia untuk pemeriksaan ini tidak menyediakan hak administrasi yang diperlukan untuk mengubah aturan perlindungan branch atau pengaturan akses repository. Pengaturan tersebut tidak diubah.

## Pengamanan operasional yang mulai diterapkan untuk pekerjaan asisten

- Pekerjaan asisten berikutnya dilakukan pada branch terpisah, bukan commit langsung ke `main`.
- Perubahan diajukan sebagai pull request untuk diperiksa pemilik.
- Pull request tidak akan digabungkan oleh asisten.
- Perubahan yang menyentuh biaya, billing, paket layanan, data, akses, rahasia, migrasi/penghapusan, atau publikasi materi tetap dihentikan untuk persetujuan eksplisit pemilik.
- Pedoman `AGENTS.md` tetap berlaku; pemeriksaan otomatis tidak dianggap sebagai pengganti penelaahan manusia.

## Tindakan pemilik yang masih diperlukan

Karena pengaturan administrasi tidak dapat diubah melalui koneksi ini, pemilik perlu mengaktifkan perlindungan `main` dari GitHub Settings:

1. Wajibkan pull request sebelum perubahan masuk ke `main`.
2. Wajibkan pemeriksaan status CI yang relevan sebelum merge.
3. Blokir force push dan penghapusan branch.
4. Batasi pihak yang dapat melakukan bypass; hanya pemilik tepercaya yang boleh menggabungkan perubahan.
5. Tinjau akses kolaborator dan aplikasi pihak ketiga; cabut izin tulis yang tidak diperlukan.
6. Periksa pengaturan Actions dan secrets tanpa menampilkan atau menyalin nilai rahasia.

## Batas audit

Audit ini tidak membuktikan bahwa seluruh kolaborator, aplikasi OAuth/GitHub App, token, secrets, atau pengaturan Supabase aman. Endpoint administrasi dan data rahasia tidak dapat diperiksa oleh koneksi yang tersedia. Tidak ada pengaturan Supabase, billing, kolaborator, secrets, atau branch protection yang diubah dalam audit ini.

## Status

- [x] Status perlindungan branch diperiksa.
- [x] Rulesets yang dapat dibaca diperiksa.
- [x] Workflow quality-check ditinjau.
- [x] Branch kerja terpisah dibuat untuk alur owner-review.
- [x] Laporan audit disiapkan pada branch terpisah.
- [ ] Perlindungan teknis `main` diaktifkan oleh pemilik melalui GitHub Settings.
- [ ] Pull request laporan ini ditinjau dan diputuskan oleh pemilik.
