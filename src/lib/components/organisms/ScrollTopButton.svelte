<script lang="ts">
	import { appState } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	let { visible = false }: { visible?: boolean } = $props();
	const t = $derived(uiFor(appState.lang));
</script>

<button
	type="button"
	id="scroll-top-btn"
	class:show={visible}
	onclick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
	aria-label={t.scrollTopTitle}
	title={t.scrollTopTitle}
>
	↑
</button>
