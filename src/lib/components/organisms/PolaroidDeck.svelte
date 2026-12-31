<script lang="ts">
	import type { AboutPhoto } from '$lib/types';
	import { i18n, ui } from '$lib/i18n.svelte';
	import { playTone } from '$lib/audio';
	import PolaroidCard from '../molecules/PolaroidCard.svelte';

	interface Props {
		photos: AboutPhoto[];
		onZoom: (photo: AboutPhoto) => void;
	}

	let { photos, onZoom }: Props = $props();

	let viewMode = $state<'stack' | 'carousel'>('stack');
	let current = $state(0);
	let dragX = $state(0);
	let dragging = $state(false);
	let startX = 0;

	const visibleStack = $derived(
		[0, 1, 2].map((offset) => {
			const idx = (current + offset) % photos.length;
			return { photo: photos[idx], idx, offset };
		})
	);

	function next() {
		current = (current + 1) % photos.length;
		playTone(580, 0.04, 'triangle', 0.02);
	}

	function prev() {
		current = (current - 1 + photos.length) % photos.length;
		playTone(460, 0.04, 'triangle', 0.02);
	}

	function onPointerDown(e: PointerEvent) {
		if (viewMode !== 'stack') return;
		dragging = true;
		startX = e.clientX;
		dragX = 0;
		(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
	}

	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		dragX = e.clientX - startX;
	}

	function onPointerUp() {
		if (!dragging) return;
		if (dragX > 65) prev();
		else if (dragX < -65) next();
		dragging = false;
		dragX = 0;
	}
</script>

<div class="deck-wrap">
	<div class="deck-head">
		<span class="card-kicker" style="margin-bottom:0">{i18n.pick(ui.about.highlightsTitle)}</span>
		<div class="mode-switch" role="tablist">
			<button
				type="button"
				role="tab"
				aria-selected={viewMode === 'stack'}
				class="switch-btn"
				class:active={viewMode === 'stack'}
				onclick={() => (viewMode = 'stack')}
			>
				{i18n.pick(ui.about.modeStack)}
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={viewMode === 'carousel'}
				class="switch-btn"
				class:active={viewMode === 'carousel'}
				onclick={() => (viewMode = 'carousel')}
			>
				{i18n.pick(ui.about.modeCarousel)}
			</button>
		</div>
	</div>

	{#if viewMode === 'stack'}
		<div
			class="stack-stage"
			role="region"
			aria-label="Draggable photo deck"
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={onPointerUp}
			onpointercancel={onPointerUp}
		>
			{#each [...visibleStack].reverse() as card (card.idx)}
				{@const tilt = card.offset === 0 ? dragX * 0.06 : card.offset === 1 ? 3.5 : -3.5}
				{@const tx = card.offset === 0 ? dragX : card.offset * 8}
				{@const ty = card.offset * 6}
				{@const scale = 1 - card.offset * 0.045}
				<div
					class="stack-layer"
					style="
						z-index: {10 - card.offset};
						transform: translate3d({tx}px, {ty}px, 0) rotate({tilt}deg) scale({scale});
						opacity: {1 - card.offset * 0.14};
						transition: {dragging && card.offset === 0 ? 'none' : 'transform 0.28s cubic-bezier(0.22,1,0.36,1), opacity 0.28s ease'};
					"
				>
					<PolaroidCard photo={card.photo} index={card.idx} total={photos.length} isTop={card.offset === 0} />
				</div>
			{/each}
		</div>
	{:else}
		<div class="carousel-grid">
			{#each photos as photo, idx (photo.src)}
				<button type="button" class="carousel-item" onclick={() => onZoom(photo)}>
					<PolaroidCard {photo} index={idx} total={photos.length} compact />
				</button>
			{/each}
		</div>
	{/if}

	<!-- Clear gap and high-contrast borders so buttons never blend into dark bg -->
	<div class="deck-controls">
		<button type="button" class="deck-btn" onclick={prev}>
			{i18n.pick(ui.about.prev)}
		</button>
		<button type="button" class="deck-btn deck-btn-primary" onclick={next}>
			{i18n.pick(ui.about.nextCard)}
		</button>
		<button type="button" class="deck-btn" onclick={() => onZoom(photos[current])}>
			{i18n.pick(ui.about.zoom)}
		</button>
	</div>
</div>

<style>
	.deck-wrap {
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.deck-head {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.65rem;
	}

	.mode-switch {
		display: inline-flex;
		padding: 3px;
		gap: 3px;
		border-radius: var(--radius-pill);
		background: rgba(11, 7, 17, 0.92);
		border: 1px solid rgba(255, 133, 179, 0.36);
	}

	.switch-btn {
		background: transparent;
		border: none;
		padding: 0.3rem 0.72rem;
		border-radius: var(--radius-pill);
		font-size: 0.74rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.switch-btn.active {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		color: #ffffff;
	}

	.stack-stage {
		position: relative;
		width: 100%;
		min-height: 292px;
		max-width: 440px;
		margin: 0.35rem auto 0;
		touch-action: pan-y;
		cursor: grab;
	}

	.stack-stage:active {
		cursor: grabbing;
	}

	.stack-layer {
		position: absolute;
		inset: 0;
		will-change: transform;
	}

	.carousel-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 0.75rem;
		max-height: 310px;
		overflow-y: auto;
		padding-right: 0.25rem;
	}

	.carousel-item {
		background: transparent;
		border: none;
		padding: 0;
		text-align: left;
		transition: transform 0.16s ease;
	}

	.carousel-item:hover {
		transform: translate3d(0, -2px, 0);
	}

	.deck-controls {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		align-items: center;
		gap: 0.78rem;
		margin-top: 0.35rem;
	}

	.deck-btn {
		padding: 0.56rem 1.05rem;
		border-radius: var(--radius-pill);
		background: #271839;
		border: 1px solid rgba(255, 133, 179, 0.52);
		color: #fce7f3;
		font-size: 0.82rem;
		font-weight: 600;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
		transition: background-color 0.16s ease, border-color 0.16s ease, transform 0.16s ease;
	}

	.deck-btn:hover {
		background: #36214f;
		border-color: var(--pink-bright);
		color: #ffffff;
		transform: translate3d(0, -1px, 0);
	}

	.deck-btn-primary {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		border-color: rgba(255, 209, 227, 0.55);
		color: #ffffff;
		box-shadow: 0 8px 22px rgba(247, 37, 133, 0.32);
	}

	.deck-btn-primary:hover {
		background: linear-gradient(135deg, #ff6aa6, #ff2e8d);
	}

	@media (max-width: 520px) {
		.stack-stage {
			min-height: 255px;
		}
	}
</style>
