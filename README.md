# Portofolio Evelyn Anastasia — SvelteKit + Atomic Design

Versi migrasi penuh portofolio `anstevelynnn.web.app` ke **SvelteKit 2 + Svelte 5 (Runes) + TypeScript** dengan arsitektur **Atomic Design**, tetap mempertahankan tema **Obsidian Black & Signature Pink** dan mendukung deploy statis gratis ke **Firebase Hosting**.

## Fitur Utama
- **Atomic Design rapi**: `atoms/` → `molecules/` → `organisms/` → `templates/` → `src/routes/+page.svelte` (Pages).
- **Data terpisah dari tampilan**: seluruh proyek, pengalaman, organisasi, pendidikan, dan 23 sertifikat ada di `src/lib/data/`.
- **Bilingual `EN | ID` Toggle** di navbar (tersimpan di `localStorage`).
- **Tanpa `EA_` di navbar**, nama **Evelyn Anastasia** bersih tanpa efek acak huruf.
- **Scroll ringan & mulus**: gradient ambien statis (tanpa blur orbital berat), tanpa `backdrop-filter: blur` per kartu, dan osiloskop otomatis pause saat keluar layar.
- **Polaroid Stack + Carousel** dengan tombol kontrol (`← Prev`, `Next Card ↻`, `Zoom ↗`) yang jelas dan berjarak lega.
- **Interactive Lab Drawer** di 8 proyek (simulator konsep APTIKA, FlyRank, PLN 20kV, Sentiment, PureStream IoT, Bahterra, Air Safe House, SPP) + galeri media & dokumen.
- **Interactive CLI Terminal**, **`⌘K` Command Palette**, **Certificates Search & Filter Vault**, **Blog Reader** (Firestore + fallback catatan lokal), **Contact Form** (Firestore + fallback `mailto:`).
- **Path aset terpusat (`src/lib/config.ts`)** agar mudah pindah aset berat ke **Cloudflare R2**.

## Cara Menjalankan di Lokal (`D:\App\Portofolio-Evelyn_Anastasia`)

1. Backup dulu folder lama (atau buat branch baru `feat/sveltekit-atomic`).
2. Ekstrak isi ZIP ini ke folder proyek (pertahankan file `.firebaserc` lama milikmu).
3. Salin isi `public/assets/` lama ke `static/assets/` (kecuali file video/PDF besar jika ingin dipindahkan ke Cloudflare R2).
4. Salin `.env.example` menjadi `.env`, lalu isi `VITE_FIREBASE_*` (opsional) dan `VITE_ASSET_BASE_URL` (jika memakai R2).
5. Install dependency dan jalankan:
   ```powershell
   npm install
   npm run dev
   ```
6. Cek tipe & build statis:
   ```powershell
   npm run check
   npm run build
   ```
7. Deploy ke Firebase Hosting (`firebase.json` sudah diarahkan ke folder `build`):
   ```powershell
   firebase deploy --only hosting
   ```

## Catatan Penting
- Sertifikat **Cloud Security Fundamentals** (`id: 'palo-cloud'`) di `src/lib/data/certificates.ts` masih memakai path `'assets/certificate/'` mengikuti HTML lama—silakan tambahkan nama file PDF-nya di sana.
- Untuk mengecek 15 file terbesar di aset lama sebelum dipindahkan ke R2 / dikompres:
  ```powershell
  Get-ChildItem -Path public\assets -Recurse -File | Sort-Object Length -Descending | Select-Object -First 15 @{N='MB';E={[math]::Round($_.Length/1MB,2)}}, FullName
  ```
