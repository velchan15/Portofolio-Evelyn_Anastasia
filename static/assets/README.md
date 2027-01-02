# Folder Aset Portofolio

Salin seluruh isi folder aset lama (`assets/` atau `public/assets/`) ke dalam folder ini (`static/assets/`).

Tips:
1. Semua path aset di kode otomatis mencoba URL lokal terlebih dahulu, lalu fallback ke:
   - `https://anstevelynnn.web.app/`
   - `https://raw.githubusercontent.com/velchan15/Portofolio-Evelyn_Anastasia/main/`
2. Jika ingin memindahkan video `.mp4` / PDF besar ke Cloudflare R2, isi `VITE_ASSET_BASE_URL` di `.env`.
3. Periksa 2 path sensitif yang sengaja dipertahankan persis seperti `index.html`:
   - Sertifikat `Cloud Security Fundamentals — Palo Alto Networks`: `assets/certificate/` (isi nama file PDF-nya di `src/lib/data/certificates.ts`).
   - Notebook Sentiment Analysis: `assets/projects/sentimen-lexicon/2312101_EVELEYN_ANASTASIA_Tugas_Scraping_Data_Komentar_di_Youtube.ipynb`.
