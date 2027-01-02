<script lang="ts">
	import LanguageToggle from '$lib/components/atoms/LanguageToggle.svelte';
	import { appState, openCmdPalette, scrollToSection, toggleSfx } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang));

	function handleNavClick(e: MouseEvent, id: string) {
		e.preventDefault();
		scrollToSection(id);
	}
</script>

<header class="nav-wrapper">
	<nav id="main-nav" class="floating-nav" aria-label="Main Navigation">
		{#each t.nav as item (item.id)}
			<a
				href="#{item.id}"
				class={appState.activeNav === item.id ? 'nav-link active' : 'nav-link'}
				onclick={(e) => handleNavClick(e, item.id)}
			>
				{item.label}
			</a>
		{/each}
		<span id="visitor-pill" class="visitor-pill" title="Visitor count">
			{appState.visitorText}
		</span>
		<LanguageToggle />
		<button
			type="button"
			class={appState.sfxOn ? 'nav-tool-btn active' : 'nav-tool-btn'}
			id="sfx-toggle"
			onclick={toggleSfx}
		>
			{appState.sfxOn ? 'SFX ON' : 'SFX OFF'}
		</button>
		<button
			type="button"
			class="nav-tool-btn"
			onclick={openCmdPalette}
			data-cursor="OPEN"
			title="Command Palette (Ctrl+K)"
		>
			⌘K
		</button>
	</nav>
</header>
