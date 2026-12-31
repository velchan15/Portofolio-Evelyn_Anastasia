<script lang="ts">
	import type { Snippet } from 'svelte';
	import { playTone } from '$lib/audio';

	interface Props {
		variant?: 'primary' | 'glass' | 'outline' | 'pink-sm' | 'subtle';
		size?: 'sm' | 'md';
		href?: string;
		download?: string | boolean;
		target?: string;
		rel?: string;
		type?: 'button' | 'submit' | 'reset';
		disabled?: boolean;
		fullWidth?: boolean;
		class?: string;
		ariaLabel?: string;
		onclick?: (e: MouseEvent) => void;
		children?: Snippet;
	}

	let {
		variant = 'primary',
		size = 'md',
		href,
		download,
		target,
		rel,
		type = 'button',
		disabled = false,
		fullWidth = false,
		class: extraClass = '',
		ariaLabel,
		onclick,
		children
	}: Props = $props();

	function handleClick(e: MouseEvent) {
		playTone(variant === 'primary' ? 600 : 480, 0.04, 'triangle', 0.02);
		onclick?.(e);
	}
</script>

{#if href}
	<a
		{href}
		download={download === true ? '' : download || undefined}
		{target}
		rel={target === '_blank' ? (rel ?? 'noreferrer') : rel}
		aria-label={ariaLabel}
		onclick={handleClick}
		class="btn btn-{variant} btn-{size} {fullWidth ? 'btn-full' : ''} {extraClass}"
	>
		{@render children?.()}
	</a>
{:else}
	<button
		{type}
		{disabled}
		aria-label={ariaLabel}
		onclick={handleClick}
		class="btn btn-{variant} btn-{size} {fullWidth ? 'btn-full' : ''} {extraClass}"
	>
		{@render children?.()}
	</button>
{/if}

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.45rem;
		border-radius: var(--radius-pill);
		font-weight: 600;
		line-height: 1.2;
		white-space: nowrap;
		transition:
			transform 0.18s ease,
			background-color 0.18s ease,
			border-color 0.18s ease,
			box-shadow 0.18s ease;
		border: 1px solid transparent;
	}

	.btn:disabled {
		opacity: 0.55;
		cursor: not-allowed;
	}

	.btn:not(:disabled):hover {
		transform: translate3d(0, -1px, 0);
	}

	.btn:not(:disabled):active {
		transform: translate3d(0, 0, 0);
	}

	.btn-md {
		padding: 0.72rem 1.35rem;
		font-size: 0.9rem;
	}

	.btn-sm {
		padding: 0.52rem 0.95rem;
		font-size: 0.8rem;
	}

	.btn-full {
		width: 100%;
	}

	.btn-primary {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		color: #ffffff;
		border-color: rgba(255, 209, 227, 0.35);
		box-shadow: var(--shadow-pink);
	}

	.btn-primary:not(:disabled):hover {
		background: linear-gradient(135deg, #ff6aa6, #ff2e8d);
		box-shadow: 0 10px 28px rgba(247, 37, 133, 0.42);
	}

	.btn-glass,
	.btn-subtle {
		background: var(--bg-btn-subtle);
		color: var(--pink-blush);
		border-color: var(--border-strong);
	}

	.btn-glass:not(:disabled):hover,
	.btn-subtle:not(:disabled):hover {
		background: var(--bg-btn-subtle-hover);
		border-color: var(--pink-bright);
		color: #ffffff;
	}

	.btn-outline {
		background: rgba(24, 15, 34, 0.85);
		color: var(--text-primary);
		border-color: rgba(255, 133, 179, 0.38);
	}

	.btn-outline:not(:disabled):hover {
		background: rgba(255, 77, 148, 0.16);
		border-color: var(--pink-bright);
		color: var(--pink-blush);
	}

	.btn-pink-sm {
		background: rgba(247, 37, 133, 0.2);
		color: var(--pink-blush);
		border-color: rgba(255, 77, 148, 0.55);
	}

	.btn-pink-sm:not(:disabled):hover {
		background: var(--pink-bright);
		border-color: var(--pink-bright);
		color: #ffffff;
	}
</style>
