<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		eyebrow,
		titlePre,
		titleAccent,
		titlePost,
		subtitle,
		subtitleHtml,
		rightSlot
	}: {
		eyebrow: string;
		titlePre: string;
		titleAccent: string;
		titlePost: string;
		subtitle?: string;
		subtitleHtml?: string;
		rightSlot?: Snippet;
	} = $props();
</script>

<div class="section-header">
	<span class="section-eyebrow">{eyebrow}</span>
	<h2 class="section-title">
		{@html titlePre}<span class="text-pink">{titleAccent}</span>{@html titlePost}
	</h2>
	{#if subtitleHtml}
		<p class="section-subtitle">{@html subtitleHtml}</p>
	{:else if subtitle}
		<p class="section-subtitle">{subtitle}</p>
	{/if}
	{#if rightSlot}
		<div style="margin-top:16px;display:flex;justify-content:center;">
			{@render rightSlot()}
		</div>
	{/if}
</div>
