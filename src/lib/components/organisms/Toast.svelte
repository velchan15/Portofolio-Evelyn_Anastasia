<script lang="ts">
	import { appState } from '$lib/state.svelte';
</script>

<div id="toast" class:show={appState.toastVisible} role="status" aria-live="polite">
	{appState.toastMsg}
</div>
