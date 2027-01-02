# Portofolio Evelyn Anastasia — SvelteKit + Atomic Design (Paritas Penuh `index.html`)

Migrasi penuh `index.html` ke **SvelteKit 2 + Svelte 5 (Runes) + TypeScript** dengan arsitektur **Atomic Design** dan tema **Obsidian Black & Signature Pink** (`#060508`, `#ff4d94`, `#F72585`, `#ff85b3`, `#ffd1e3`) yang dipertahankan sama persis.

## Paritas dengan `index.html`
- **Desain & Tipografi**: CSS disalin utuh dari `index.html` (1.274 baris + animasi Wi-Fi radar SVG), memuat font `Bricolage Grotesque`, `Instrument Sans`, `Fira Code` (400–700), dan `Plus Jakarta Sans`, dengan `theme-color: #060508`.
- **Global Shell & FX**: Preloader *signal-lock* (klik untuk skip, auto-exit 1.3s/1.8s), neon scroll progress bar, canvas konstelasi + Sakura Burst, cursor magnetik desktop, scroll-to-top, toast, dan SFX Web Audio API (`ping`, `alarm`, `click`, `tick`; default `SFX OFF`).
- **Hero & Oscilloscope**: Live WIB clock, role mengetik bilingual, tombol Download/Preview CV & `⌘K Explore`, kartu foto 3D *flip* ke *Engineering Spec Sheet*, osiloskop RF (`rf`, `pulse`, `fft`, `pause`), dan marquee.
- **About**: Wi-Fi radar SVG klikable (hover `5.8 GHz · LOCKED`, sonar ripple ping), 4 statistik *count-up*, galeri dua mode (**Polaroid Stack** drag & **#about-carousel** 9 foto), bio, Academic Profile, CV mini preview, dan 5 chip Soft Skills interaktif.
- **Skills & Terminal**: Filter **Skill Matrix** (klik bar langsung loncat & filter proyek) / **Physics Sandbox** (`Drop / Reset`, `Zero-G Float`, `Shake`), 16 tools cloud, dan CLI **EVELYN.SYS TERMINAL v3.0**.
- **Projects (8) & Interactive Lab Drawer**: Filter `all | systems | data | iot`, toggle **Grid / List**, dan drawer simulator interaktif per proyek (`diskominfo`, `flyrank`, `pln`, `sentiment`, `purestream`, `bahterra`, `airsafe`, `spp`).
- **Experience (5), Organization (8), Certificates (23), Education**: Timeline vertikal dengan progres rail scroll & Expand/Collapse All, filter Organisasi (3 student / 5 event), 23 sertifikat dengan filter (`all | it | lang | webinar`) + search + tilt 3D holografik, serta ranting sakura burst + 2 pendidikan + 1 karya ilmiah.
- **Blog & Contact (Firestore Ready)**: Terhubung ke koleksi `meta/visitors` (pakai `sessionStorage` `ea_visited`), `posts`, dan `messages`. Jika `.env` Firebase belum diisi, menampilkan 3 artikel catatan cadangan dari `src/lib/data/blog.ts` dan status validasi formulir siap kirim.
- **Command Palette (`⌘K` / `Ctrl+K`) & Lightbox**: Pencarian 9 section, aksi cepat, 8 proyek lab, dan 23 sertifikat; Lightbox mendukung gambar (zoom `1x / 1.75x`), video, PDF, tombol Open File & Download, serta guard path belum lengkap.
- **Fallback Aset**: `src/lib/assets.ts` mengikuti logika `<head>` `index.html` (`https://anstevelynnn.web.app/` dan `https://raw.githubusercontent.com/velchan15/Portofolio-Evelyn_Anastasia/main/`).

## Struktur Atomic Design
- `src/lib/components/atoms/` — `Badge`, `Button`, `GlassCard`, `PillTag`, `SectionHeader`, `LanguageToggle`
- `src/lib/components/molecules/` — `StatBox`, `MiniRow`, `FilterBar`, `SkillBar`, `PolaroidCard`, `ProjectCard`, `CertCard`
- `src/lib/components/organisms/` — `Preloader`, `BackgroundCanvas`, `MagneticCursor`, `FloatingNavbar`, `HeroBanner`, `OscilloscopeCanvas`, `AboutSection`, `PolaroidDeck`, `SkillsSection`, `InteractiveTerminal`, `ProjectsSection`, `ProjectDrawer`, `ExperienceTimeline`, `OrganizationSection`, `CertificatesVault`, `EducationSection`, `BlogSection`, `ContactSection`, `LightboxModal`, `CommandPalette`, `Toast`, `ScrollTopButton`
- `src/lib/components/templates/` — `PortfolioLayout`, `SectionBlock`
- `src/routes/+page.svelte` — Halaman utama yang merakit semua section

## Cara Menjalankan
1. Ekstrak isi ZIP ke folder proyek.
2. Salin seluruh aset lama ke `static/assets/`.
3. Salin `.env.example` menjadi `.env`, lalu isi `VITE_FIREBASE_*` jika ingin mengaktifkan Firestore (dan `VITE_ASSET_BASE_URL` jika memakai R2).
4. Jalankan perintah berikut di terminal lokal:
   ```powershell
   npm install
   npm run dev
   ```
5. Cek tipe TypeScript/Svelte lalu build statis:
   ```powershell
   npm run check
   npm run build
   ```
6. Deploy ke Firebase Hosting (`firebase.json` mengarah ke folder `build`):
   ```powershell
   firebase deploy --only hosting
   ```
