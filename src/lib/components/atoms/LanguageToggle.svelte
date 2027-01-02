<script lang="ts">
	import { appState, setLanguage } from '$lib/state.svelte';
</script>

<div class="lang-toggle" id="lang-toggle" role="group" aria-label="Language switch">
	<button
		type="button"
		class="lang-btn"
		class:active={appState.lang === 'en'}
		onclick={() => setLanguage('en')}
	>
		EN
	</button>
	<button
		type="button"
		class="lang-btn"
		class:active={appState.lang === 'id'}
		onclick={() => setLanguage('id')}
	>
		ID
	</button>
</div>
