<script lang="ts">
	import {
		buildAssetCandidates,
		getNextAssetCandidate,
		isIncompleteAssetPath,
		resolveAssetUrl
	} from '$lib/assets';
	import { sfx } from '$lib/audio';
	import { appState, closeLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).lightbox);
	const lb = $derived(appState.lightbox);

	let zoomed = $state(false);
	let mediaFailed = $state(false);
	let pdfLoading = $state(false);
	let resolvedSrc = $state('');

	const cleanSrc = $derived(lb.src.split('?')[0].toLowerCase());
	const isIncomplete = $derived(lb.open && isIncompleteAssetPath(lb.src));
	const isPdf = $derived(cleanSrc.endsWith('.pdf'));
	const isVid = $derived(/\.(mp4|webm|ogg)$/i.test(cleanSrc));

	async function resolvePdfUrl(rawPath: string, signal: AbortSignal): Promise<string> {
		const candidates = buildAssetCandidates(rawPath);
		if (candidates.length === 0) return '';
		// Try local / same-origin first; if 404 (e.g. dev without static/assets/), fall back to CDN/GitHub
		for (const url of candidates) {
			try {
				const res = await fetch(url, { method: 'HEAD', signal });
				if (res.ok) {
					const ct = (res.headers.get('content-type') || '').toLowerCase();
					// Avoid accepting SvelteKit SPA fallback HTML as a PDF
					if (!ct.includes('text/html')) return url;
				}
			} catch (err) {
				if ((err as { name?: string })?.name === 'AbortError') return '';
				// Cross-origin HEAD blocked or network error: try next candidate
			}
		}
		// Fallback to first remote HTTPS candidate if HEAD probes were blocked by CORS
		const remote = candidates.find((u) => /^https?:\/\//i.test(u));
		return remote || candidates[0];
	}

	$effect(() => {
		if (!lb.open) return;
		zoomed = false;
		mediaFailed = false;
		pdfLoading = false;

		if (isIncompleteAssetPath(lb.src)) {
			resolvedSrc = '';
			return;
		}

		const srcNow = lb.src;
		if (srcNow.split('?')[0].toLowerCase().endsWith('.pdf')) {
			const ctrl = new AbortController();
			pdfLoading = true;
			resolvedSrc = resolveAssetUrl(srcNow);
			resolvePdfUrl(srcNow, ctrl.signal).then((best) => {
				if (ctrl.signal.aborted) return;
				if (best) resolvedSrc = best;
				else mediaFailed = true;
				pdfLoading = false;
			});
			return () => ctrl.abort();
		} else {
			resolvedSrc = resolveAssetUrl(srcNow);
		}
	});

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) closeLightbox();
	}

	function toggleZoom() {
		zoomed = !zoomed;
		sfx('tick');
	}

	function handleImgError(e: Event) {
		const img = e.currentTarget as HTMLImageElement;
		const next = getNextAssetCandidate(img, lb.src);
		if (next) {
			resolvedSrc = next;
			return;
		}
		mediaFailed = true;
	}

	function handleVidError(e: Event) {
		const vid = e.currentTarget as HTMLVideoElement;
		const next = getNextAssetCandidate(vid, lb.src);
		if (next) {
			resolvedSrc = next;
			vid.src = next;
			vid.load();
			return;
		}
		mediaFailed = true;
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class={lb.open ? 'lightbox open' : 'lightbox'} id="lightbox" onclick={handleBackdropClick}>
	<div class="lb-toolbar">
		{#if !isIncomplete && !isPdf && !isVid && !mediaFailed}
			<button type="button" class="lightbox-close" id="lb-zoom-btn" onclick={toggleZoom}>
				{zoomed ? '🔍 1x' : '🔍 1.75x'}
			</button>
		{/if}
		{#if !isIncomplete && resolvedSrc}
			<a href={resolvedSrc} target="_blank" rel="noopener noreferrer" class="lightbox-close" id="lb-open-btn">
				{t.openFile}
			</a>
			<a href={resolvedSrc} download class="lightbox-close" id="lb-dl-btn">
				{t.download}
			</a>
		{/if}
		<button type="button" class="lightbox-close" onclick={closeLightbox}>
			{t.close}
		</button>
	</div>

	{#if lb.open}
		{#if isIncomplete}
			<div id="lb-notice" class="lb-notice" style="display:block;">
				<strong>{t.incompleteTitle}</strong><br />
				<code>{lb.src || 'empty path'}</code> {t.incompleteDetail}
			</div>
		{:else if isPdf}
			{#if pdfLoading}
				<div class="lb-notice" style="display:block;">
					<span style="font-family:var(--font-mono);font-size:12px;color:var(--blossom);">
						⟳ Loading PDF...
					</span>
				</div>
			{:else if !mediaFailed && resolvedSrc}
				<iframe
					id="lightbox-pdf"
					class="lightbox-pdf"
					title="Document Preview"
					src={resolvedSrc}
					style="display:block;"
				></iframe>
			{:else}
				<div id="lb-notice" class="lb-notice" style="display:block;">
					<strong>PDF preview unavailable</strong><br />
					<code>{lb.src}</code>
				</div>
			{/if}
		{:else if isVid}
			{#if !mediaFailed}
				<video
					id="lightbox-video"
					class="lightbox-img"
					controls
					autoplay
					playsinline
					src={resolvedSrc}
					style="display:block;"
					onerror={handleVidError}
				>
					<track kind="captions" />
				</video>
			{:else}
				<div id="lb-notice" class="lb-notice" style="display:block;">
					<strong>{t.videoFailTitle}</strong><br />
					<code>{lb.src}</code> {t.videoFailDetail}
				</div>
			{/if}
		{:else if !mediaFailed}
			<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
			<img
				id="lightbox-img"
				class={zoomed ? 'lightbox-img zoomed' : 'lightbox-img'}
				src={resolvedSrc}
				alt={lb.caption || 'Preview'}
				style="display:block;"
				onclick={toggleZoom}
				onerror={handleImgError}
			/>
		{:else}
			<div id="lb-notice" class="lb-notice" style="display:block;">
				<strong>{t.imgFailTitle}</strong><br />
				<code>{lb.src}</code> {t.imgFailDetail}
			</div>
		{/if}
	{/if}

	<div class="lightbox-caption" id="lightbox-caption">{lb.caption}</div>
</div>
