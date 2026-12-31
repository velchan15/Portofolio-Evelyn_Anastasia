<script lang="ts">
	import type { LightboxState } from '$lib/types';
	import { assetUrl, getFallbackCandidates } from '$lib/config';
	import { i18n, ui } from '$lib/i18n.svelte';

	interface Props {
		state: LightboxState;
		onClose: () => void;
	}

	let { state: lb, onClose }: Props = $props();

	let resolvedSrc = $state('');
	let fbIdx = $state(0);
	let imgFailed = $state(false);

	$effect(() => {
		if (!lb.open) return;
		resolvedSrc = assetUrl(lb.src);
		fbIdx = 0;
		imgFailed = false;

		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	function handleImgErr() {
		const cands = getFallbackCandidates(lb.src);
		if (fbIdx < cands.length) {
			resolvedSrc = cands[fbIdx];
			fbIdx += 1;
		} else {
			imgFailed = true;
		}
	}
</script>

{#if lb.open}
	<div class="lb-backdrop" role="dialog" aria-modal="true" aria-label={lb.title}>
		<div class="lb-toolbar">
			<span class="lb-title">{lb.title}</span>
			<div class="lb-actions">
				<a href={resolvedSrc} target="_blank" rel="noreferrer" class="lb-btn">
					{i18n.pick(ui.lightbox.openNew)}
				</a>
				<a href={resolvedSrc} download class="lb-btn">
					{i18n.pick(ui.lightbox.download)}
				</a>
				<button type="button" class="lb-btn lb-close" onclick={onClose}>
					{i18n.pick(ui.lightbox.close)}
				</button>
			</div>
		</div>

		<div class="lb-stage" role="presentation" onclick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
			{#if lb.kind === 'pdf'}
				<iframe src={resolvedSrc} title={lb.title} class="lb-pdf"></iframe>
			{:else if !imgFailed}
				<img src={resolvedSrc} alt={lb.title} class="lb-img" onerror={handleImgErr} />
			{:else}
				<div class="lb-fallback">{i18n.pick(ui.lightbox.fallbackMsg)}</div>
			{/if}
		</div>
	</div>
{/if}

<style>
	.lb-backdrop {
		position: fixed;
		inset: 0;
		z-index: 120;
		background: rgba(5, 3, 9, 0.94);
		display: flex;
		flex-direction: column;
	}

	.lb-toolbar {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		padding: 0.85rem 1.25rem;
		background: #140c21;
		border-bottom: 1px solid var(--border-strong);
	}

	.lb-title {
		font-weight: 700;
		color: #fff;
		font-size: 0.92rem;
	}

	.lb-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.lb-btn {
		padding: 0.42rem 0.88rem;
		border-radius: var(--radius-pill);
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.45);
		color: var(--pink-blush);
		font-size: 0.78rem;
		font-weight: 600;
	}

	.lb-btn:hover {
		background: var(--bg-btn-subtle-hover);
		color: #fff;
	}

	.lb-close {
		background: var(--pink-bright);
		border-color: transparent;
		color: #fff;
	}

	.lb-stage {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
		overflow: auto;
	}

	.lb-img {
		max-width: 92vw;
		max-height: 82vh;
		border-radius: 12px;
		border: 1px solid var(--border-subtle);
	}

	.lb-pdf {
		width: min(94vw, 980px);
		height: 82vh;
		border: 1px solid var(--border-subtle);
		border-radius: 12px;
		background: #ffffff;
	}

	.lb-fallback {
		padding: 1.5rem 2rem;
		border-radius: 14px;
		background: var(--bg-card);
		border: 1px solid var(--border-strong);
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 0.84rem;
	}
</style>
