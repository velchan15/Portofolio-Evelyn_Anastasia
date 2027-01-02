<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes, HTMLAnchorAttributes } from 'svelte/elements';

	type Props = {
		variant?: 'primary' | 'secondary' | 'ghost' | 'mini' | 'tool';
		size?: 'default' | 'sm';
		href?: string;
		class?: string;
		children: Snippet;
	} & HTMLButtonAttributes &
		Pick<HTMLAnchorAttributes, 'download' | 'target' | 'rel'>;

	let {
		variant = 'secondary',
		size = 'default',
		href,
		class: extraClass = '',
		download,
		target,
		rel,
		type = 'button',
		children,
		...rest
	}: Props = $props();

	const variantClass = $derived(
		variant === 'primary'
			? 'btn btn-primary'
			: variant === 'secondary'
				? 'btn btn-secondary'
				: variant === 'ghost'
					? 'btn btn-ghost'
					: variant === 'mini'
						? 'mini-btn'
						: 'nav-tool-btn'
	);
	const sizeClass = $derived(size === 'sm' ? 'btn-sm' : '');
</script>

{#if href}
	<a {href} {download} {target} {rel} class="{variantClass} {sizeClass} {extraClass}">
		{@render children()}
	</a>
{:else}
	<button {type} class="{variantClass} {sizeClass} {extraClass}" {...rest}>
		{@render children()}
	</button>
{/if}
