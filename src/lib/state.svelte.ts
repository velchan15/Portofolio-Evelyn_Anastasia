import { setSfxState, sfx } from './audio';
import type { Lang, LightboxState, ProjectCategory } from './types';

export const appState = $state<{
	lang: Lang;
	sfxOn: boolean;
	activeNav: string;
	visitorText: string;
	visitorStatus: 'loading' | 'count' | 'preview';
	visitorCount: number | null;
	projFilter: ProjectCategory;
	projView: 'grid' | 'list';
	drawerIdx: number | null;
	cmdOpen: boolean;
	sakuraSignal: number;
	toastMsg: string;
	toastVisible: boolean;
	lightbox: LightboxState;
}>({
	lang: 'en',
	sfxOn: false,
	activeNav: 'about',
	visitorText: '👁 loading...',
	visitorStatus: 'loading',
	visitorCount: null,
	projFilter: 'all',
	projView: 'grid',
	drawerIdx: null,
	cmdOpen: false,
	sakuraSignal: 0,
	toastMsg: '',
	toastVisible: false,
	lightbox: {
		open: false,
		src: '',
		caption: ''
	}
});

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export function showToast(msg: string): void {
	appState.toastMsg = msg;
	appState.toastVisible = true;
	if (toastTimer) clearTimeout(toastTimer);
	toastTimer = setTimeout(() => {
		appState.toastVisible = false;
	}, 2400);
}

export function hydrateLanguage(): void {
	if (typeof window === 'undefined') return;
	try {
		const saved = localStorage.getItem('ea_lang');
		if (saved === 'en' || saved === 'id') {
			appState.lang = saved;
		}
	} catch {
		// Ignore storage errors
	}
	applyDocumentMeta(appState.lang);
}

function applyDocumentMeta(lang: Lang): void {
	if (typeof document === 'undefined') return;
	document.documentElement.lang = lang;
	document.title = lang === 'id' ? 'Evelyn Anastasia — Portofolio' : 'Evelyn Anastasia — Portfolio';
	if (appState.visitorStatus === 'loading') {
		appState.visitorText = lang === 'id' ? '👁 memuat...' : '👁 loading...';
	} else if (appState.visitorStatus === 'preview') {
		appState.visitorText = lang === 'id' ? '● Pratinjau Aktif' : '● Live Preview';
	}
}

export function setLanguage(lang: Lang, silent = false): void {
	appState.lang = lang;
	if (typeof window !== 'undefined') {
		try {
			localStorage.setItem('ea_lang', lang);
		} catch {
			// Ignore storage errors
		}
	}
	applyDocumentMeta(lang);
	if (!silent) {
		showToast(lang === 'id' ? 'Beralih ke Bahasa Indonesia' : 'Switched to English');
		sfx('click');
	}
}

export function toggleSfx(): void {
	appState.sfxOn = !appState.sfxOn;
	setSfxState(appState.sfxOn);
}

export function copyValue(val: string): void {
	if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
		navigator.clipboard.writeText(val).catch(() => { });
	} else if (typeof document !== 'undefined') {
		const ta = document.createElement('textarea');
		ta.value = val;
		ta.style.position = 'fixed';
		ta.style.opacity = '0';
		document.body.appendChild(ta);
		ta.select();
		try {
			document.execCommand('copy');
		} catch {
			// Ignore clipboard fallback error
		}
		document.body.removeChild(ta);
	}
	showToast((appState.lang === 'id' ? 'Disalin: ' : 'Copied: ') + val);
	sfx('click');
}

export function openLightbox(src: string, caption = ''): void {
	appState.lightbox = { open: true, src, caption };
	sfx('click');
}

export function closeLightbox(): void {
	appState.lightbox = { open: false, src: '', caption: '' };
}

export function openProjectDrawer(idx: number, silent = false): void {
	appState.drawerIdx = idx;
	if (!silent) sfx('click');
}

export function closeProjectDrawer(): void {
	appState.drawerIdx = null;
}

export function openCmdPalette(): void {
	appState.cmdOpen = true;
	sfx('click');
}

export function closeCmdPalette(): void {
	appState.cmdOpen = false;
}

export function triggerSakuraBurst(): void {
	appState.sakuraSignal += 1;
	sfx('ping');
	showToast('🌸 Sakura Burst!');
}

export function jumpFilterProject(cat: Exclude<ProjectCategory, 'all'>): void {
	appState.projFilter = cat;
	sfx('click');
	if (typeof document !== 'undefined') {
		document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
	}
}

export function scrollToSection(id: string): void {
	appState.activeNav = id;
	sfx('click');
	if (typeof document !== 'undefined') {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
	}
}
