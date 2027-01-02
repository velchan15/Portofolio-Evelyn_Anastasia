<script lang="ts">
	import { resolveAssetUrl, swapImgWithFallback } from '$lib/assets';
	import { appState } from '$lib/state.svelte';
	import type { AboutPhoto } from '$lib/types';

	let {
		photo,
		index,
		total,
		front = false,
		pos = 0,
		dragX = 0,
		dragging = false,
		onpointerdown
	}: {
		photo: AboutPhoto;
		index: number;
		total: number;
		front?: boolean;
		pos?: number;
		dragX?: number;
		dragging?: boolean;
		onpointerdown?: (e: PointerEvent) => void;
	} = $props();

	let imgFailed = $state(false);
	const src = $derived(resolveAssetUrl(photo.src));
	const alt = $derived(photo.title[appState.lang]);
	const baseRot = $derived(pos === 0 ? -1 : pos === 1 ? 5 : pos === 2 ? -6 : pos % 2 === 0 ? 3 : -3);
	const cardStyle = $derived.by(() => {
		if (front && dragging) {
			return `z-index:${total};opacity:1;pointer-events:auto;transform:translateX(${dragX}px) rotate(${dragX * 0.08}deg);`;
		}
		if (pos === 0) {
			return `z-index:${total};opacity:1;pointer-events:auto;transform:translateY(0) scale(1) rotate(${baseRot}deg);`;
		}
		if (pos === 1) {
			return `z-index:${total - 1};opacity:0.95;pointer-events:none;transform:translateY(10px) scale(0.95) rotate(${baseRot}deg);`;
		}
		if (pos === 2) {
			return `z-index:${total - 2};opacity:0.7;pointer-events:none;transform:translateY(20px) scale(0.9) rotate(${baseRot}deg);`;
		}
		return `z-index:1;opacity:0;pointer-events:none;transform:translateY(28px) scale(0.86) rotate(${baseRot}deg);`;
	});
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class={front && dragging ? 'polaroid-card dragging' : 'polaroid-card'}
	style={cardStyle}
	{onpointerdown}
>
	<div class="polaroid-media">
		{#if !imgFailed}
			<img
				{src}
				{alt}
				loading="lazy"
				draggable="false"
				onerror={(e) => swapImgWithFallback(e.currentTarget as HTMLImageElement, photo.src, () => (imgFailed = true))}
			/>
		{:else}
			<div class="asset-fallback">
				<span class="af-icon">{photo.icon}</span>
				<span class="af-lbl">{alt}</span>
			</div>
		{/if}
	</div>
	<div class="polaroid-cap">
		<span>{alt}</span>
		<span style="opacity:0.75;">{index + 1}/{total}</span>
	</div>
</div>
