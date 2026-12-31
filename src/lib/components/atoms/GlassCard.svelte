<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		accentLeft?: boolean;
		clickable?: boolean;
		hoverable?: boolean;
		padding?: 'sm' | 'md' | 'lg';
		class?: string;
		onclick?: () => void;
		onkeydown?: (e: KeyboardEvent) => void;
		children?: Snippet;
	}

	let {
		accentLeft = false,
		clickable = false,
		hoverable = false,
		padding = 'md',
		class: extraClass = '',
		onclick,
		onkeydown,
		children
	}: Props = $props();

	function handleKey(e: KeyboardEvent) {
		if (clickable && (e.key === 'Enter' || e.key === ' ')) {
			e.preventDefault();
			onclick?.();
		}
		onkeydown?.(e);
	}
</script>

{#if clickable}
	<div
		role="button"
		tabindex="0"
		class="glass-card pad-{padding} is-clickable {accentLeft ? 'accent-left' : ''} {extraClass}"
		{onclick}
		onkeydown={handleKey}
	>
		{@render children?.()}
	</div>
{:else}
	<div
		class="glass-card pad-{padding} {hoverable ? 'is-hoverable' : ''} {accentLeft ? 'accent-left' : ''} {extraClass}"
	>
		{@render children?.()}
	</div>
{/if}

<style>
	/* Performance-tuned card surface: avoids expensive backdrop-filter blur per card */
	.glass-card {
		background: var(--bg-card);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-card);
		position: relative;
		transition:
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.2s ease;
	}

	.pad-sm {
		padding: 1rem;
	}

	.pad-md {
		padding: 1.35rem;
	}

	.pad-lg {
		padding: 1.85rem;
	}

	.accent-left {
		border-left: 3px solid var(--pink-bright);
	}

	.is-hoverable:hover,
	.is-clickable:hover {
		background: var(--bg-card-hover);
		border-color: var(--border-strong);
		transform: translate3d(0, -2px, 0);
	}

	.is-clickable {
		cursor: pointer;
	}
</style>
