# MathMaster ID

Aplikasi pembelajaran matematika SYAM SATHORIK 4S. Frontend React + Vite dan backend Supabase berada dalam satu repository.

## Yang sudah terhubung
- Login siswa dengan ID + PIN melalui Edge Function mm-auth-siswa.
- Sesi anonim Supabase diikat ke perangkat; pemulihan sesi memakai action session dan logout mencabut ikatan perangkat.
- Pemeriksaan akun, PIN, lisensi, dan batas maksimal dua perangkat di server.
- Masa verifikasi offline maksimal tujuh hari diterbitkan oleh server saat verifikasi online.
- Service worker menyimpan app shell saja; request API/auth Supabase tidak di-cache.

## Yang masih berupa prototipe
Kurikulum dan latihan adalah contoh; catatan/progres belum disinkronkan; offline penuh, pendaftaran/token lisensi, pemulihan akun, panel admin, dan Attalla AI belum selesai. Jangan gunakan untuk data siswa produksi sebelum seluruh modul diuji.

## Menjalankan
Node.js LTS dan npm diperlukan:

```bash
npm install
cp .env.example .env
npm run dev
```

Isi .env dengan URL proyek dan publishable/anon key. Jangan pernah menaruh service_role atau secret key di frontend, GitHub, atau APK.

Build: `npm run build`.

## Backend
Edge Function berada di `supabase/functions/mm-auth-siswa/index.ts`. Pastikan Anonymous Sign-ins diaktifkan di Auth settings. Fungsi memakai secret key hanya di sisi server. Jangan buka tabel mm_siswa/mm_lisensi/mm_perangkat ke akses publik.

## Prinsip
Gratis dahulu; tidak ada upgrade, penagihan, atau layanan berlangganan tanpa persetujuan Owner. Data SATHORIK tidak boleh dihapus atau di-reset. Maksimal dua perangkat aktif per siswa. Lisensi offline tujuh hari.
