<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import FilterBar from '$lib/components/molecules/FilterBar.svelte';
	import { ORGANIZATIONS } from '$lib/data/organization';
	import { sfx } from '$lib/audio';
	import { appState, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).org);
	let filter = $state<'all' | 'student' | 'event'>('all');

	const filterOpts = $derived([
		{ value: 'all', label: t.filterAll },
		{ value: 'student', label: t.filterStudent },
		{ value: 'event', label: t.filterEvent }
	]);

	const filtered = $derived(
		filter === 'all' ? ORGANIZATIONS : ORGANIZATIONS.filter((o) => o.group === filter)
	);

	function handleSelect(val: string) {
		filter = val as 'all' | 'student' | 'event';
		sfx('tick');
	}
</script>

<!-- ═══ ORGANIZATION & VOLUNTEER ═══ -->
<section id="org" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<FilterBar
		options={filterOpts}
		active={filter}
		onselect={handleSelect}
		ariaLabel="Filter organizations"
	/>

	<div class="two-col-equal" id="org-grid">
		{#each filtered as org (org.id)}
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div
				class="glass-card clickable-card org-item"
				data-org-cat={org.group}
				data-cursor="VIEW"
				onclick={() => openLightbox(org.certHref, org.certCaption)}
			>
				<div class="date-badge" style="margin-bottom:8px;">{org.date[appState.lang]}</div>
				<h3 class="card-title">{org.title[appState.lang]}</h3>
				{#if org.org}
					<div class="card-org">{org.org}</div>
				{/if}
				{#if org.desc}
					<p class="body-text">{org.desc[appState.lang]}</p>
				{/if}
				<span class="tap-hint">{t.tapHint}</span>
			</div>
		{/each}
	</div>
</section>
