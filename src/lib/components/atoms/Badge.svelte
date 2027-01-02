<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		variant = 'default',
		class: extraClass = '',
		children
	}: {
		variant?: 'default' | 'period' | 'badge' | 'kicker' | 'eyebrow';
		class?: string;
		children: Snippet;
	} = $props();

	const baseClass = $derived(
		variant === 'period'
			? 'proj-period'
			: variant === 'badge'
				? 'proj-badge'
				: variant === 'kicker'
					? 'card-kicker'
					: variant === 'eyebrow'
						? 'section-eyebrow'
						: 'proj-badge'
	);
</script>

<span class="{baseClass} {extraClass}">{@render children()}</span>
