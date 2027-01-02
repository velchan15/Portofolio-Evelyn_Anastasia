<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		class: extraClass = '',
		style = '',
		children
	}: {
		class?: string;
		style?: string;
		children: Snippet;
	} = $props();
</script>

<div class="glass-card {extraClass}" {style}>
	{@render children()}
</div>
