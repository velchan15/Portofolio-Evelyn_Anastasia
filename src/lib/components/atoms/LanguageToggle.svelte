<script lang="ts">
	import { i18n } from '$lib/i18n.svelte';
	import { playTone } from '$lib/audio';

	function choose(lang: 'en' | 'id') {
		if (i18n.lang === lang) return;
		i18n.set(lang);
		playTone(lang === 'id' ? 540 : 660, 0.045, 'sine', 0.025);
	}
</script>

<div class="lang-toggle" role="group" aria-label="Language switch">
	<button
		type="button"
		class="lang-btn"
		class:active={i18n.lang === 'en'}
		onclick={() => choose('en')}
		aria-pressed={i18n.lang === 'en'}
	>
		EN
	</button>
	<button
		type="button"
		class="lang-btn"
		class:active={i18n.lang === 'id'}
		onclick={() => choose('id')}
		aria-pressed={i18n.lang === 'id'}
	>
		ID
	</button>
</div>

<style>
	.lang-toggle {
		display: inline-flex;
		align-items: center;
		padding: 2px;
		gap: 2px;
		border-radius: var(--radius-pill);
		background: rgba(24, 15, 34, 0.96);
		border: 1px solid var(--border-strong);
	}

	.lang-btn {
		background: transparent;
		border: none;
		padding: 0.28rem 0.58rem;
		border-radius: var(--radius-pill);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--text-secondary);
		transition: background-color 0.16s ease, color 0.16s ease;
	}

	.lang-btn:hover {
		color: #ffffff;
	}

	.lang-btn.active {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		color: #ffffff;
	}
</style>
