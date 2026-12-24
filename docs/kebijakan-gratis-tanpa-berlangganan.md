# Kebijakan Gratis MathMaster ID — Wajib Dipatuhi
**Versi:** 1.0 | **Tanggal:** 24 Desember 2026

## Komitmen
MathMaster ID dibangun dengan target biaya layanan pihak ketiga **Rp0**. Tidak boleh mengaktifkan uji coba berbayar, langganan, upgrade paket, runner berbayar, add-on berbayar, atau memasukkan metode pembayaran tanpa persetujuan eksplisit Owner.

Tidak ada penyedia yang dapat menjamin harga dan kebijakan gratis selamanya. Karena itu, aturan teknis proyek adalah: jika layanan gratis berubah, kuota habis, atau fitur memerlukan pembayaran, hentikan fitur tersebut dan pilih alternatif gratis atau nonaktifkan—jangan otomatis berpindah ke layanan berbayar.

## Aturan GitHub yang sedang dipakai
- Repository harus tetap **public** agar GitHub Pages dan GitHub Actions standard runners tetap pada jalur gratis yang didokumentasikan GitHub.
- Pages hanya untuk situs statis.
- Workflow hanya menggunakan standard GitHub-hosted runner `ubuntu-latest`; dilarang memakai larger runners.
- Tidak menggunakan GitHub Codespaces untuk build/deploy.
- Tidak menggunakan GitHub Packages, LFS, custom images, cache/artifact tambahan, atau produk metered lain kecuali telah diperiksa gratis dan disetujui.
- Actions hanya untuk build/deploy ringan saat push ke `main` atau validasi fungsi saat file backend berubah.
- Jangan membuat workflow terjadwal yang berjalan terus-menerus atau workflow berulang yang tidak diperlukan.
- Jangan menambahkan layanan eksternal yang memerlukan kartu pembayaran, uji coba, atau langganan.
- Jangan menyimpan data siswa atau histori aktivitas di GitHub.

## Pemeriksaan sebelum menambah layanan
1. Periksa halaman harga dan dokumentasi resmi terbaru.
2. Pastikan fungsi yang dipakai memang termasuk gratis tanpa kartu atau komitmen berlangganan.
3. Pastikan tidak ada mekanisme auto-upgrade/auto-billing yang akan digunakan.
4. Jika ada risiko biaya atau ketidakjelasan, jangan aktifkan.
5. Beri tahu Owner sebelum perubahan arsitektur yang berpotensi menimbulkan biaya.

## Kondisi sekarang
Repository `83syam/mathmaster-id` saat diperiksa adalah public. Workflow deploy menggunakan `ubuntu-latest`, checkout, setup-node, npm install/build, upload Pages artifact, dan deploy Pages. Workflow validasi Deno juga menggunakan `ubuntu-latest`. Tidak terlihat penggunaan runner larger, Codespaces, atau paket build berbayar pada dua workflow tersebut.

GitHub menyatakan standard runners pada repository public gratis; GitHub Pages pada repository public tersedia pada GitHub Free. Lihat:
- https://docs.github.com/en/actions/concepts/billing-and-usage
- https://docs.github.com/en/billing/concepts/product-billing/github-actions
- https://docs.github.com/en/get-started/learning-about-github/githubs-plans

**Peringatan:** kebijakan dan harga dapat berubah. Komitmen proyek adalah tidak membayar; bukan klaim bahwa kebijakan vendor tidak akan pernah berubah.
