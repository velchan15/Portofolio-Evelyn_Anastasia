<script lang="ts">
	import type { AboutPhoto } from '$lib/types';
	import { assetUrl, getFallbackCandidates } from '$lib/config';
	import { i18n } from '$lib/i18n.svelte';

	interface Props {
		photo: AboutPhoto;
		index: number;
		total: number;
		isTop?: boolean;
		compact?: boolean;
	}

	let { photo, index, total, isTop = false, compact = false }: Props = $props();

	let currentSrc = $state('');
	let fallbackIdx = $state(0);
	let failed = $state(false);

	$effect(() => {
		currentSrc = assetUrl(photo.src);
		fallbackIdx = 0;
		failed = false;
	});

	function handleError() {
		const candidates = getFallbackCandidates(photo.src);
		if (fallbackIdx < candidates.length) {
			currentSrc = candidates[fallbackIdx];
			fallbackIdx += 1;
		} else {
			failed = true;
		}
	}
</script>

<div class="polaroid" class:is-top={isTop} class:compact>
	<div class="photo-frame">
		{#if !failed}
			<img src={currentSrc} alt={photo.caption} loading="lazy" decoding="async" onerror={handleError} />
		{:else}
			<div class="photo-fallback">
				<span>📷</span>
				<small>{photo.caption}</small>
			</div>
		{/if}
		<span class="photo-tag">{i18n.pick(photo.tag)}</span>
	</div>
	<div class="polaroid-foot">
		<span class="polaroid-caption">{photo.caption}</span>
		<span class="polaroid-count">{index + 1}/{total}</span>
	</div>
</div>

<style>
	.polaroid {
		background: linear-gradient(165deg, #21142d, #130b1d);
		border: 1px solid rgba(255, 133, 179, 0.42);
		border-radius: 14px;
		padding: 0.65rem 0.65rem 0.72rem;
		box-shadow: 0 18px 38px rgba(0, 0, 0, 0.52);
		user-select: none;
		width: 100%;
	}

	.polaroid.is-top {
		border-color: var(--pink-soft);
	}

	.photo-frame {
		position: relative;
		width: 100%;
		aspect-ratio: 16 / 10;
		border-radius: 10px;
		overflow: hidden;
		background: #0b0711;
	}

	.photo-frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		pointer-events: none;
	}

	.photo-fallback {
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		color: var(--pink-soft);
		font-size: 1.5rem;
	}

	.photo-fallback small {
		font-family: var(--font-mono);
		font-size: 0.72rem;
	}

	.photo-tag {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		padding: 0.2rem 0.55rem;
		border-radius: var(--radius-pill);
		font-family: var(--font-mono);
		font-size: 0.66rem;
		font-weight: 600;
		color: #ffffff;
		background: rgba(12, 7, 20, 0.78);
		border: 1px solid rgba(255, 133, 179, 0.42);
	}

	.polaroid-foot {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		margin-top: 0.55rem;
		padding: 0 0.2rem;
	}

	.polaroid-caption {
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: var(--text-primary);
		font-weight: 500;
	}

	.polaroid-count {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--pink-soft);
	}

	.compact .photo-frame {
		aspect-ratio: 4 / 3;
	}
</style>
