/**
 * Konfigurasi terpusat untuk path aset.
 * - Saat file masih berada di static/assets/, biarkan VITE_ASSET_BASE_URL kosong.
 * - Saat video/PDF sudah dipindahkan ke Cloudflare R2, isi VITE_ASSET_BASE_URL di .env
 *   tanpa perlu mengubah satu per satu komponen.
 */
const rawBase = (import.meta.env.VITE_ASSET_BASE_URL as string | undefined) ?? '';
const rawFallback = (import.meta.env.VITE_FALLBACK_ASSET_BASE_URL as string | undefined) ?? 'https://anstevelynnn.web.app';

export const ASSET_BASE_URL = rawBase.replace(/\/+$/, '');
export const FALLBACK_ASSET_BASE_URL = rawFallback.replace(/\/+$/, '');
export const GITHUB_RAW_BASE_URL =
	'https://raw.githubusercontent.com/velchan15/Portofolio-Evelyn_Anastasia/main/public';

export function assetUrl(path: string): string {
	if (!path) return '';
	if (/^(https?:|mailto:|data:|blob:)/.test(path)) return path;
	const clean = path.replace(/^\/+/, '');
	if (ASSET_BASE_URL) return `${ASSET_BASE_URL}/${encodeURI(clean)}`;
	return `/${encodeURI(clean)}`;
}

export function getFallbackCandidates(path: string): string[] {
	if (!path || /^(https?:|data:|blob:)/.test(path)) return [];
	const clean = encodeURI(path.replace(/^\/+/, ''));
	const list: string[] = [];
	if (FALLBACK_ASSET_BASE_URL) list.push(`${FALLBACK_ASSET_BASE_URL}/${clean}`);
	list.push(`${GITHUB_RAW_BASE_URL}/${clean}`);
	return list;
}

export function isPdfPath(path: string): boolean {
	return /\.pdf($|\?)/i.test(path);
}

export function isIncompleteAsset(path: string): boolean {
	return !path || /\/$/.test(path.trim());
}
