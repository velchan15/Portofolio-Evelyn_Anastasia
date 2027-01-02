<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import Preloader from '$lib/components/organisms/Preloader.svelte';
	import BackgroundCanvas from '$lib/components/organisms/BackgroundCanvas.svelte';
	import MagneticCursor from '$lib/components/organisms/MagneticCursor.svelte';
	import FloatingNavbar from '$lib/components/organisms/FloatingNavbar.svelte';
	import ProjectDrawer from '$lib/components/organisms/ProjectDrawer.svelte';
	import LightboxModal from '$lib/components/organisms/LightboxModal.svelte';
	import CommandPalette from '$lib/components/organisms/CommandPalette.svelte';
	import Toast from '$lib/components/organisms/Toast.svelte';
	import ScrollTopButton from '$lib/components/organisms/ScrollTopButton.svelte';
	import { incrementVisitorCount, isFirebaseConfigured } from '$lib/firebase';
	import {
		appState,
		closeCmdPalette,
		closeLightbox,
		closeProjectDrawer,
		hydrateLanguage,
		openCmdPalette,
		openLightbox,
		triggerSakuraBurst
	} from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	let {
		onRailUpdate,
		children
	}: {
		onRailUpdate?: (pct: number) => void;
		children: Snippet;
	} = $props();

	let scrollPct = $state(0);
	let showScrollTop = $state(false);
	const t = $derived(uiFor(appState.lang));

	onMount(() => {
		hydrateLanguage();

		// Preserve global window helpers for parity with index.html
		window.openLightbox = openLightbox;
		window.closeLightbox = closeLightbox;
		window.triggerSakuraBurst = triggerSakuraBurst;

		// Scroll progress, scroll-top button, and timeline rail fill (rAF-throttled)
		let scrollRafPending = false;
		const updateScroll = () => {
			scrollRafPending = false;
			const h = document.documentElement.scrollHeight - window.innerHeight;
			scrollPct = h > 0 ? (window.scrollY / h) * 100 : 0;
			showScrollTop = window.scrollY > 400;
			const tl = document.getElementById('exp-timeline');
			if (tl && onRailUpdate) {
				const r = tl.getBoundingClientRect();
				const pct = Math.max(0, Math.min(1, (window.innerHeight * 0.7 - r.top) / r.height));
				onRailUpdate(pct * 100);
			}
		};
		const onScroll = () => {
			if (!scrollRafPending) {
				scrollRafPending = true;
				requestAnimationFrame(updateScroll);
			}
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		updateScroll();

		// Section reveal observer
		const revealObs = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						revealObs.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.08 }
		);
		document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

		// Scroll spy observer for active nav link
		const sectionObs = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						appState.activeNav = entry.target.id;
					}
				}
			},
			{ rootMargin: '-35% 0px -55% 0px' }
		);
		document.querySelectorAll('section[id]').forEach((sec) => sectionObs.observe(sec));

		// Global keyboard shortcuts (Cmd/Ctrl+K, Escape)
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				if (appState.cmdOpen) closeCmdPalette();
				else openCmdPalette();
			}
			if (e.key === 'Escape') {
				closeCmdPalette();
				closeLightbox();
				closeProjectDrawer();
			}
		};
		document.addEventListener('keydown', onKeyDown);

		// Visitor counter via Firestore (with 2.4s fallback to Live Preview)
		let fallbackTimer: ReturnType<typeof setTimeout> | null = setTimeout(() => {
			if (appState.visitorStatus === 'loading') {
				appState.visitorStatus = 'preview';
				appState.visitorText = appState.lang === 'id' ? '● Pratinjau Aktif' : '● Live Preview';
			}
		}, 2400);

		if (isFirebaseConfigured()) {
			incrementVisitorCount().then((count) => {
				if (count !== null) {
					if (fallbackTimer) clearTimeout(fallbackTimer);
					fallbackTimer = null;
					appState.visitorCount = count;
					appState.visitorStatus = 'count';
					appState.visitorText = `👁 ${count.toLocaleString('en-US')} ${count === 1 ? 'visitor' : 'visitors'}`;
				}
			});
		} else {
			if (fallbackTimer) clearTimeout(fallbackTimer);
			fallbackTimer = null;
			appState.visitorStatus = 'preview';
			appState.visitorText = appState.lang === 'id' ? '● Pratinjau Aktif' : '● Live Preview';
		}

		return () => {
			if (fallbackTimer) clearTimeout(fallbackTimer);
			window.removeEventListener('scroll', onScroll);
			document.removeEventListener('keydown', onKeyDown);
			revealObs.disconnect();
			sectionObs.disconnect();
		};
	});
</script>

<Preloader />
<div id="scroll-progress" style="transform:scaleX({scrollPct / 100});" aria-hidden="true"></div>
<BackgroundCanvas />
<MagneticCursor />
<FloatingNavbar />

<main class="container" id="top">
	{@render children()}
</main>

<footer class="site-footer">
	<span>🌸 Evelyn Anastasia &mdash; Telecommunication System</span>
	<span>Universitas Pendidikan Indonesia</span>
</footer>

<ProjectDrawer />
<LightboxModal />
<CommandPalette />
<Toast />
<ScrollTopButton visible={showScrollTop} />
