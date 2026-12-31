<script lang="ts">
	import { onMount } from 'svelte';
	import { i18n, ui } from '$lib/i18n.svelte';
	import LanguageToggle from '../atoms/LanguageToggle.svelte';
	import { isSfxEnabled, setSfxEnabled, hydrateSfx } from '$lib/audio';

	interface Props {
		visitorText: string;
		onOpenPalette: () => void;
	}

	let { visitorText, onOpenPalette }: Props = $props();

	const navItems = [
		{ id: 'about', label: () => i18n.pick(ui.nav.about) },
		{ id: 'skills', label: () => i18n.pick(ui.nav.skills) },
		{ id: 'projects', label: () => i18n.pick(ui.nav.projects) },
		{ id: 'experience', label: () => i18n.pick(ui.nav.experience) },
		{ id: 'org', label: () => i18n.pick(ui.nav.org) },
		{ id: 'certs', label: () => i18n.pick(ui.nav.certs) },
		{ id: 'education', label: () => i18n.pick(ui.nav.education) },
		{ id: 'blog', label: () => i18n.pick(ui.nav.blog) },
		{ id: 'contact', label: () => i18n.pick(ui.nav.contact) }
	];

	let activeId = $state('about');
	let sfxOn = $state(false);
	let mobileOpen = $state(false);

	function toggleSfx() {
		const next = !isSfxEnabled();
		setSfxEnabled(next);
		sfxOn = next;
	}

	function handleNavClick(id: string) {
		activeId = id;
		mobileOpen = false;
	}

	onMount(() => {
		sfxOn = hydrateSfx();

		const sections = navItems
			.map((item) => document.getElementById(item.id))
			.filter((el): el is HTMLElement => Boolean(el));

		if (!sections.length || !('IntersectionObserver' in window)) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						activeId = entry.target.id;
					}
				}
			},
			{ rootMargin: '-32% 0px -56% 0px', threshold: 0.01 }
		);

		for (const el of sections) observer.observe(el);
		return () => observer.disconnect();
	});
</script>

<header class="nav-wrapper">
	<nav class="floating-nav" aria-label="Primary navigation">
		<div class="nav-links">
			{#each navItems as item (item.id)}
				<a
					href="#{item.id}"
					class="nav-link"
					class:active={activeId === item.id}
					onclick={() => handleNavClick(item.id)}
				>
					{item.label()}
				</a>
			{/each}
		</div>

		<div class="nav-utils">
			<LanguageToggle />
			<button
				type="button"
				class="util-btn"
				class:active={sfxOn}
				onclick={toggleSfx}
				aria-label="Toggle sound effects"
			>
				{sfxOn ? 'SFX ON' : 'SFX OFF'}
			</button>
			<button
				type="button"
				class="util-btn cmd-btn"
				onclick={onOpenPalette}
				aria-label="Open command palette"
			>
				⌘K
			</button>
			<span class="visitor-pill" title="Visitor counter">{visitorText}</span>
			<button
				type="button"
				class="mobile-toggle"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-expanded={mobileOpen}
				aria-label="Toggle navigation menu"
			>
				{mobileOpen ? '✕' : '☰'}
			</button>
		</div>
	</nav>

	{#if mobileOpen}
		<div class="mobile-menu">
			{#each navItems as item (item.id)}
				<a
					href="#{item.id}"
					class="mobile-link"
					class:active={activeId === item.id}
					onclick={() => handleNavClick(item.id)}
				>
					{item.label()}
				</a>
			{/each}
		</div>
	{/if}
</header>

<style>
	.nav-wrapper {
		position: sticky;
		top: 0.75rem;
		z-index: 60;
		width: 100%;
		padding: 0 0.9rem;
		display: flex;
		flex-direction: column;
		align-items: center;
		pointer-events: none;
	}

	.floating-nav {
		pointer-events: auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.65rem;
		max-width: 1160px;
		width: fit-content;
		padding: 0.42rem 0.55rem 0.42rem 0.75rem;
		border-radius: var(--radius-pill);
		background: rgba(15, 10, 23, 0.92);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 133, 179, 0.34);
		box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45);
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 0.12rem;
	}

	.nav-link {
		padding: 0.38rem 0.68rem;
		border-radius: var(--radius-pill);
		font-size: 0.8rem;
		font-weight: 500;
		color: var(--text-secondary);
		white-space: nowrap;
		transition: background-color 0.16s ease, color 0.16s ease;
	}

	.nav-link:hover {
		color: #ffffff;
		background: rgba(255, 77, 148, 0.14);
	}

	.nav-link.active {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		color: #ffffff;
		font-weight: 600;
	}

	.nav-utils {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		padding-left: 0.45rem;
		border-left: 1px solid rgba(255, 133, 179, 0.22);
	}

	.util-btn {
		padding: 0.32rem 0.62rem;
		border-radius: var(--radius-pill);
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.36);
		color: var(--pink-blush);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		font-weight: 600;
		white-space: nowrap;
		transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
	}

	.util-btn:hover,
	.util-btn.active {
		background: rgba(255, 77, 148, 0.25);
		border-color: var(--pink-bright);
		color: #ffffff;
	}

	.visitor-pill {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--pink-soft);
		background: rgba(255, 77, 148, 0.1);
		border: 1px solid rgba(255, 77, 148, 0.24);
		padding: 0.3rem 0.62rem;
		border-radius: var(--radius-pill);
		white-space: nowrap;
	}

	.mobile-toggle {
		display: none;
		padding: 0.34rem 0.62rem;
		border-radius: var(--radius-pill);
		background: var(--bg-btn-subtle);
		border: 1px solid var(--border-strong);
		color: #ffffff;
		font-size: 0.85rem;
	}

	.mobile-menu {
		pointer-events: auto;
		display: none;
		width: min(94vw, 420px);
		margin-top: 0.5rem;
		padding: 0.65rem;
		border-radius: var(--radius-md);
		background: rgba(15, 10, 23, 0.98);
		border: 1px solid var(--border-strong);
		box-shadow: 0 18px 40px rgba(0, 0, 0, 0.6);
		grid-template-columns: repeat(2, 1fr);
		gap: 0.35rem;
	}

	.mobile-link {
		padding: 0.55rem 0.75rem;
		border-radius: var(--radius-sm);
		font-size: 0.84rem;
		color: var(--text-secondary);
		text-align: center;
		border: 1px solid transparent;
	}

	.mobile-link.active,
	.mobile-link:hover {
		background: rgba(255, 77, 148, 0.18);
		border-color: rgba(255, 77, 148, 0.45);
		color: #ffffff;
	}

	@media (max-width: 1080px) {
		.visitor-pill {
			display: none;
		}
	}

	@media (max-width: 920px) {
		.floating-nav {
			width: 100%;
			max-width: 680px;
			padding: 0.45rem 0.65rem;
		}
		.nav-links {
			display: none;
		}
		.nav-utils {
			width: 100%;
			justify-content: space-between;
			border-left: none;
			padding-left: 0;
		}
		.mobile-toggle {
			display: inline-flex;
			align-items: center;
			justify-content: center;
		}
		.mobile-menu {
			display: grid;
		}
	}
</style>
