<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		variant?: 'date' | 'score' | 'year' | 'pink';
		children?: Snippet;
	}

	let { variant = 'date', children }: Props = $props();
</script>

<span class="badge badge-{variant}">{@render children?.()}</span>

<style>
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 500;
		padding: 0.26rem 0.65rem;
		border-radius: var(--radius-pill);
		line-height: 1.25;
		white-space: nowrap;
	}

	.badge-date {
		background: rgba(255, 77, 148, 0.12);
		color: var(--pink-soft);
		border: 1px solid rgba(255, 77, 148, 0.3);
	}

	.badge-score {
		background: rgba(255, 209, 227, 0.12);
		color: var(--pink-blush);
		border: 1px solid rgba(255, 209, 227, 0.32);
	}

	.badge-year {
		background: rgba(28, 18, 41, 0.95);
		color: var(--pink-soft);
		border: 1px solid rgba(255, 133, 179, 0.34);
	}

	.badge-pink {
		background: var(--pink-bright);
		color: #ffffff;
		border: 1px solid transparent;
	}
</style>
