<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		active?: boolean;
		interactive?: boolean;
		onclick?: () => void;
		children?: Snippet;
	}

	let { active = false, interactive = false, onclick, children }: Props = $props();
</script>

{#if interactive || onclick}
	<button type="button" class="pill-tag is-interactive" class:active {onclick}>
		{@render children?.()}
	</button>
{:else}
	<span class="pill-tag" class:active>{@render children?.()}</span>
{/if}

<style>
	.pill-tag {
		display: inline-flex;
		align-items: center;
		padding: 0.34rem 0.78rem;
		border-radius: var(--radius-pill);
		font-size: 0.78rem;
		font-weight: 500;
		color: var(--pink-blush);
		background: rgba(255, 77, 148, 0.1);
		border: 1px solid rgba(255, 133, 179, 0.28);
		transition:
			background-color 0.18s ease,
			border-color 0.18s ease,
			color 0.18s ease,
			transform 0.15s ease;
	}

	.is-interactive {
		cursor: pointer;
	}

	.is-interactive:hover {
		background: rgba(255, 77, 148, 0.24);
		border-color: var(--pink-bright);
		color: #ffffff;
		transform: translate3d(0, -1px, 0);
	}

	.pill-tag.active {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		border-color: transparent;
		color: #ffffff;
	}
</style>
