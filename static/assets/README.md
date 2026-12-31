# Folder Aset Portofolio

Salin folder aset lama dari `public/assets/` ke sini (`static/assets/`).

Tips agar ukuran repo tetap ramping (jauh di bawah 100 MB):
1. **Foto `.jpg`/`.png`** → konversi ke `.webp` (lebar maks 1000 px, kualitas ~78%).
2. **Video `.mp4`** (`Monitoring Data Gangguan 2023-2025.mp4`, `airsafehouse.mp4`, `rangkaian.mp4`) dan **PDF berukuran besar** → simpan di **Cloudflare R2** lalu isi `VITE_ASSET_BASE_URL` pada file `.env`.
3. Saat `VITE_ASSET_BASE_URL` kosong, komponen tetap otomatis mencari file di `/assets/...` dan fallback ke `https://anstevelynnn.web.app/assets/...`.
