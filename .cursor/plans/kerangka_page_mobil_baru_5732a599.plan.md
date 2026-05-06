---
name: Kerangka Page Mobil Baru
overview: Menyusun kerangka page mobil berbasis data Astra Daihatsu dengan kategori baru, struktur media 360 (Exterior/Interior), filter harga Min-Max, dan compare mobil dua level (listing + halaman compare). Implementasi fokus ke scaffolding dan fallback data dummy agar mudah diisi URL image + data final dari kamu.
todos:
  - id: extend-car-schema
    content: Perluas model `Car` dan data dummy di `cars.ts` dengan struktur kategori, media360, dan compareSpecs (backward compatible).
    status: pending
  - id: listing-filter-compare
    content: Tambahkan filter harga Min-Max dan compare ringan di `CarListing` + integrasi tombol compare di `CarCard`.
    status: pending
  - id: compare-route-page
    content: Buat route `/cars/compare` dan halaman compare untuk menampilkan matriks fitur mobil terpilih.
    status: pending
  - id: detail-360-scaffold
    content: Tambahkan section `360 Exterior` dan `Interior` di `CarDetail` dengan fallback placeholder.
    status: pending
  - id: sync-nav-footer-categories
    content: Selaraskan kategori/link di `Navbar` dan `Footer` agar konsisten dengan sumber kategori tunggal.
    status: pending
  - id: smoke-check
    content: Validasi alur utama dan cek lint error pada file yang diubah.
    status: pending
isProject: false
---

# Kerangka Page Mobil Baru

## Tujuan
Membangun pondasi fitur page mobil tanpa menunggu data final: kategori kendaraan standar, struktur foto 360, filter harga, dan fitur compare mobil.

## File yang Akan Disentuh
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\data\cars.ts](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\data\cars.ts)
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\pages\CarListing.tsx](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\pages\CarListing.tsx)
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\pages\CarDetail.tsx](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\pages\CarDetail.tsx)
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\components\CarCard.tsx](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\components\CarCard.tsx)
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\routes.tsx](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\routes.tsx)
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\components\Navbar.tsx](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\components\Navbar.tsx)
- [\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\components\Footer.tsx](\\wsl.localhost\Ubuntu\var\www\personal\landing_mobil\src\app\components\Footer.tsx)

## Rencana Implementasi
1. Standarisasi kategori kendaraan menjadi: `Hatchback`, `Commercial` (label UI: Komersial), `MPV`, `SUV` dan sinkronkan sumber kategori agar tidak hardcoded di banyak tempat.
2. Upgrade model data mobil di `cars.ts` dengan field opsional untuk kerangka:
   - `categoryLabel` (display lokal),
   - `images` (galeri biasa),
   - `media360.exterior` dan `media360.interior` (placeholder URL array),
   - `compareSpecs` (key-value fitur untuk perbandingan).
   Field lama tetap dipertahankan agar UI existing tidak rusak.
3. Implementasi filter harga Min-Max di `CarListing`:
   - input Min dan Max,
   - validasi dasar,
   - integrasi ke pipeline filter existing,
   - sinkronisasi ke query params agar shareable.
4. Implementasi compare di dua level:
   - level listing: pilih mobil untuk compare (limit 2-3 mobil), tampilkan ringkasan compare ringan,
   - level halaman khusus: route baru `/cars/compare` untuk tabel perbandingan `compareSpecs`.
5. Implementasi kerangka media di `CarDetail`:
   - section tab `360 Exterior` dan `Interior`,
   - fallback aman jika URL belum ada,
   - section tetap tampil sebagai placeholder siap isi data final.
6. Sinkronkan entry point kategori di `Navbar` dan `Footer` agar semua link konsisten dengan kategori baru.
7. Uji cepat alur utama: listing kategori, filter harga, tambah/hapus compare, buka halaman compare, dan fallback media 360 tanpa data lengkap.

## Kriteria Selesai
- Halaman mobil sudah punya kerangka fitur lengkap meski data final belum masuk.
- Tidak ada regression pada listing/detail existing.
- Semua fitur baru punya fallback placeholder sehingga aman diisi bertahap dengan image URL dan data dari kamu.

## Catatan Integrasi Data Berikutnya
Setelah kerangka jadi, kamu bisa kirim:
- daftar URL image per mobil (`cover`, `images`, `360 exterior`, `360 interior`),
- data harga numeric untuk filtering,
- data fitur compare per mobil.
Lalu saya tinggal mapping ke struktur yang sudah disiapkan tanpa ubah arsitektur lagi.