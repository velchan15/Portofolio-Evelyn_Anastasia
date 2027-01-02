<script lang="ts">
	import PolaroidCard from '$lib/components/molecules/PolaroidCard.svelte';
	import { resolveAssetUrl, swapImgWithFallback } from '$lib/assets';
	import { ABOUT_PHOTOS } from '$lib/data/profile';
	import { sfx } from '$lib/audio';
	import { appState, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).about);
	const total = ABOUT_PHOTOS.length;

	let galMode = $state<'polaroid' | 'carousel'>('polaroid');
	let polOrder = $state<number[]>(ABOUT_PHOTOS.map((_, i) => i));
	let carIdx = $state(0);
	let dragging = $state(false);
	let startX = 0;
	let dragX = $state(0);
	let carouselFailed = $state<Record<number, boolean>>({});

	function setMode(mode: 'polaroid' | 'carousel') {
		galMode = mode;
		sfx('click');
	}

	function polNext() {
		const [first, ...rest] = polOrder;
		polOrder = [...rest, first];
		sfx('tick');
	}

	function polPrev() {
		const last = polOrder[polOrder.length - 1];
		polOrder = [last, ...polOrder.slice(0, -1)];
		sfx('tick');
	}

	function nextGal() {
		if (galMode === 'polaroid') polNext();
		else {
			carIdx = (carIdx + 1) % total;
			sfx('tick');
		}
	}

	function prevGal() {
		if (galMode === 'polaroid') polPrev();
		else {
			carIdx = (carIdx - 1 + total) % total;
			sfx('tick');
		}
	}

	function zoomCurrentGal() {
		const idx = galMode === 'polaroid' ? polOrder[0] : carIdx;
		const item = ABOUT_PHOTOS[idx];
		openLightbox(item.src, item.title[appState.lang]);
	}

	function handlePointerDown(e: PointerEvent) {
		dragging = true;
		startX = e.clientX;
		dragX = 0;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function handlePointerMove(e: PointerEvent) {
		if (!dragging) return;
		dragX = e.clientX - startX;
	}

	function handlePointerUp() {
		if (!dragging) return;
		dragging = false;
		const dx = dragX;
		dragX = 0;
		if (Math.abs(dx) > 70) {
			polNext();
		}
	}
</script>

<div class="glass-card" style="flex:1;">
	<div class="gallery-head-row">
		<div class="card-kicker" style="margin-bottom:0;">{t.galleryTitle}</div>
		<div class="mode-switch">
			<button
				type="button"
				class={galMode === 'polaroid' ? 'mode-btn active' : 'mode-btn'}
				id="gal-btn-polaroid"
				onclick={() => setMode('polaroid')}
			>
				{t.polaroidTab}
			</button>
			<button
				type="button"
				class={galMode === 'carousel' ? 'mode-btn active' : 'mode-btn'}
				id="gal-btn-carousel"
				onclick={() => setMode('carousel')}
			>
				{t.carouselTab}
			</button>
		</div>
	</div>

	{#if galMode === 'polaroid'}
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			id="gal-polaroid-view"
			onpointermove={handlePointerMove}
			onpointerup={handlePointerUp}
			onpointercancel={handlePointerUp}
		>
			<div class="polaroid-stage" id="polaroid-stage" data-cursor="DRAG">
				{#each ABOUT_PHOTOS as photo, i (photo.src)}
					{@const pos = polOrder.indexOf(i)}
					<PolaroidCard
						{photo}
						index={i}
						{total}
						front={pos === 0}
						{pos}
						{dragX}
						{dragging}
						onpointerdown={pos === 0 ? handlePointerDown : undefined}
					/>
				{/each}
			</div>
			<div class="polaroid-controls">
				<button type="button" class="btn-sm-outline" onclick={prevGal}>{t.prevBtn}</button>
				<button type="button" class="btn-sm-pink" onclick={nextGal}>{t.nextBtn}</button>
				<button type="button" class="btn-sm-outline" onclick={zoomCurrentGal}>{t.zoomBtn}</button>
			</div>
		</div>
	{:else}
		<div id="gal-carousel-view">
			<div class="carousel-container">
				<div class="carousel-wrapper" id="about-carousel" style="transform:translateX(-{carIdx * 100}%);">
					{#each ABOUT_PHOTOS as photo, i (photo.src)}
						{@const title = photo.title[appState.lang]}
						<!-- svelte-ignore a11y_click_events_have_key_events -->
						<!-- svelte-ignore a11y_no_static_element_interactions -->
						<div class="carousel-item" onclick={() => openLightbox(photo.src, title)}>
							{#if !carouselFailed[i]}
								<img
									src={resolveAssetUrl(photo.src)}
									alt={title}
									loading="lazy"
									onerror={(e) =>
										swapImgWithFallback(e.currentTarget as HTMLImageElement, photo.src, () => {
											carouselFailed = { ...carouselFailed, [i]: true };
										})}
								/>
							{:else}
								<div class="asset-fallback">
									<span class="af-icon">{photo.icon}</span>
									<span class="af-lbl">{title}</span>
								</div>
							{/if}
						</div>
					{/each}
				</div>
				<button type="button" class="carousel-control-prev" onclick={prevGal}>❮</button>
				<button type="button" class="carousel-control-next" onclick={nextGal}>❯</button>
			</div>
			<div class="carousel-dots" id="carousel-dots">
				{#each ABOUT_PHOTOS as _, i (i)}
					<button
						type="button"
						class={carIdx === i ? 'c-dot active' : 'c-dot'}
						aria-label="Slide {i + 1}"
						onclick={() => { carIdx = i; sfx('tick'); }}
					></button>
				{/each}
			</div>
		</div>
	{/if}
</div>
