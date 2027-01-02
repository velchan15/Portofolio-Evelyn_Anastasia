/**
 * Konfigurasi terpusat URL aset.
 * Mengikuti <head> index.html:
 *   1. https://anstevelynnn.web.app/
 *   2. https://raw.githubusercontent.com/velchan15/Portofolio-Evelyn_Anastasia/main/static/
 *
 * Jika aset berat sudah dipindahkan ke Cloudflare R2, isi VITE_ASSET_BASE_URL di .env.
 */
const rawAssetBase = (import.meta.env.VITE_ASSET_BASE_URL as string | undefined) ?? '';
const rawFallbackBase =
	(import.meta.env.VITE_FALLBACK_ASSET_BASE_URL as string | undefined) ??
	'https://anstevelynnn.web.app/';

export const ASSET_BASE_URL = rawAssetBase.trim().replace(/\/+$/, '');

function ensureTrailingSlash(url: string): string {
	const trimmed = url.trim();
	if (!trimmed) return '';
	return trimmed.endsWith('/') ? trimmed : trimmed + '/';
}

export const REMOTE_ASSET_BASES: string[] = Array.from(
	new Set(
		[
			ensureTrailingSlash(rawFallbackBase),
			'https://anstevelynnn.web.app/',
			'https://raw.githubusercontent.com/velchan15/Portofolio-Evelyn_Anastasia/main/static/'
		].filter(Boolean)
	)
);

export const HERO_AVATAR_PATH = '/assets/copy.jpg';
export const CV_PDF_PATH = 'assets/CV Evelyn Anastasia.pdf';
export const CV_PREVIEW_PATH = 'assets/cv_preview.png';
