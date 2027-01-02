<script lang="ts">
	import { tick } from 'svelte';
	import { CV_PDF_PATH } from '$lib/config';
	import { CERTIFICATES } from '$lib/data/certificates';
	import { PROFILE } from '$lib/data/profile';
	import { PROJECTS } from '$lib/data/projects';
	import {
		appState,
		closeCmdPalette,
		copyValue,
		openLightbox,
		openProjectDrawer,
		scrollToSection,
		setLanguage,
		toggleSfx,
		triggerSakuraBurst
	} from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	interface CmdItem {
		kind: string;
		label: string;
		action: () => void;
	}

	let inputEl: HTMLInputElement | undefined = $state();
	let query = $state('');

	const t = $derived(uiFor(appState.lang));

	const allItems = $derived.by<CmdItem[]>(() => {
		const navItems: CmdItem[] = t.nav.map((n) => ({
			kind: 'Section',
			label: n.label,
			action: () => scrollToSection(n.id)
		}));
		const actionItems: CmdItem[] = [
			{
				kind: 'Action',
				label: appState.lang === 'en' ? 'Switch Language → Bahasa Indonesia' : 'Ganti Bahasa → English',
				action: () => setLanguage(appState.lang === 'en' ? 'id' : 'en')
			},
			{
				kind: 'Action',
				label: appState.lang === 'id' ? 'Pratinjau CV (PDF)' : 'Preview CV (PDF)',
				action: () => openLightbox(CV_PDF_PATH, t.hero.cvCaption)
			},
			{
				kind: 'Action',
				label: 'Trigger Sakura Burst 🌸',
				action: triggerSakuraBurst
			},
			{
				kind: 'Action',
				label: 'Toggle Sound Effects (SFX)',
				action: toggleSfx
			},
			{
				kind: 'Action',
				label: `Copy Email (${PROFILE.email})`,
				action: () => copyValue(PROFILE.email)
			}
		];
		const projItems: CmdItem[] = PROJECTS.map((p) => ({
			kind: 'Project Lab',
			label: p.title[appState.lang],
			action: () => openProjectDrawer(p.index)
		}));
		const certItems: CmdItem[] = CERTIFICATES.map((c) => ({
			kind: 'Cert',
			label: c.title,
			action: () => openLightbox(c.path, c.caption)
		}));
		return [...navItems, ...actionItems, ...projItems, ...certItems];
	});

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		return allItems
			.filter((i) => !q || `${i.kind} ${i.label}`.toLowerCase().includes(q))
			.slice(0, 18);
	});

	$effect(() => {
		if (appState.cmdOpen) {
			query = '';
			tick().then(() => inputEl?.focus());
		}
	});

	function runItem(item: CmdItem) {
		closeCmdPalette();
		item.action();
	}

	function handleOverlayClick(e: MouseEvent) {
		if (e.target === e.currentTarget) closeCmdPalette();
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div id="cmd-overlay" class:open={appState.cmdOpen} onclick={handleOverlayClick}>
	<div class="cmd-box">
		<input
			id="cmd-input"
			class="cmd-input"
			placeholder={t.cmdPlaceholder}
			bind:this={inputEl}
			bind:value={query}
		/>
		<div class="cmd-list" id="cmd-list">
			{#each filtered as item, idx (`${item.kind}-${idx}-${item.label}`)}
				<button type="button" class="cmd-item" onclick={() => runItem(item)}>
					<span>{item.label}</span>
					<small>{item.kind}</small>
				</button>
			{/each}
		</div>
	</div>
</div>
