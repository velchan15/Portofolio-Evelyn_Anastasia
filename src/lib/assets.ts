import { ASSET_BASE_URL, REMOTE_ASSET_BASES } from './config';

export function isPreviewSandbox(): boolean {
	if (typeof window === 'undefined') return false;
	const p = window.location.protocol;
	return p === 'blob:' || p === 'data:' || p === 'about:';
}

export function normalizeAssetPath(rawPath: string): string {
	return String(rawPath || '').trim().replace(/^\/+/, '');
}

export function encodeAssetPath(cleanPath: string): string {
	return cleanPath
		.split('/')
		.map((seg) => encodeURIComponent(seg))
		.join('/');
}

export function isIncompleteAssetPath(rawPath: string): boolean {
	const s = String(rawPath || '').trim();
	return !s || s.endsWith('/');
}

export function resolveAssetUrl(rawPath: string): string {
	if (!rawPath) return '';
	const s = String(rawPath).trim();
	if (/^(https?:|data:|blob:|mailto:)/i.test(s)) return s;
	const clean = normalizeAssetPath(s);
	if (!clean || clean.endsWith('/')) return s;
	if (ASSET_BASE_URL) {
		return `${ASSET_BASE_URL}/${encodeAssetPath(clean)}`;
	}
	if (isPreviewSandbox()) {
		return `${REMOTE_ASSET_BASES[0]}${encodeAssetPath(clean)}`;
	}
	return s.startsWith('/') ? s : `/${clean}`;
}

export function buildAssetCandidates(rawPath: string): string[] {
	const s = String(rawPath || '').trim();
	if (!s || s.endsWith('/')) return [];
	if (/^(https?:|data:|blob:)/i.test(s)) return [s];
	const clean = normalizeAssetPath(s);
	const encoded = encodeAssetPath(clean);
	const list: string[] = [];

	if (ASSET_BASE_URL) {
		list.push(`${ASSET_BASE_URL}/${encoded}`);
	}
	if (!isPreviewSandbox()) {
		if (s.startsWith('/')) {
			list.push(s, clean);
		} else {
			list.push(`/${clean}`, s);
		}
	}
	for (const base of REMOTE_ASSET_BASES) {
		list.push(`${base}${encoded}`);
	}
	return Array.from(new Set(list));
}

export function getNextAssetCandidate(
	el: HTMLElement | HTMLImageElement | HTMLVideoElement | HTMLSourceElement,
	rawPath: string
): string {
	const candidates = buildAssetCandidates(rawPath);
	let tried: string[] = [];
	try {
		tried = el.dataset.fbTried ? (JSON.parse(el.dataset.fbTried) as string[]) : [];
	} catch {
		tried = [];
	}
	const curAttr = el.getAttribute('src');
	if (curAttr && !tried.includes(curAttr)) tried.push(curAttr);
	if ('currentSrc' in el && el.currentSrc && !tried.includes(el.currentSrc)) {
		tried.push(el.currentSrc);
	}
	for (const cand of candidates) {
		if (!tried.includes(cand)) {
			tried.push(cand);
			el.dataset.fbTried = JSON.stringify(tried);
			return cand;
		}
	}
	el.dataset.fbTried = JSON.stringify(tried);
	return '';
}

export function swapImgWithFallback(
	img: HTMLImageElement,
	rawPath: string,
	onExhausted: () => void
): void {
	if (img.dataset.fbDone === '1') return;
	const next = getNextAssetCandidate(img, rawPath);
	if (next) {
		img.src = next;
		return;
	}
	img.dataset.fbDone = '1';
	onExhausted();
}
