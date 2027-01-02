<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import FilterBar from '$lib/components/molecules/FilterBar.svelte';
	import CertCard from '$lib/components/molecules/CertCard.svelte';
	import { CERTIFICATES } from '$lib/data/certificates';
	import { sfx } from '$lib/audio';
	import { appState } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';
	import type { CertCategory } from '$lib/types';

	const t = $derived(uiFor(appState.lang).certs);
	let activeCat = $state<CertCategory>('all');
	let searchQ = $state('');

	const filterOpts = $derived([
		{ value: 'all', label: t.filterAll },
		{ value: 'it', label: t.filterIt },
		{ value: 'lang', label: t.filterLang },
		{ value: 'webinar', label: t.filterWebinar }
	]);

	const filtered = $derived.by(() => {
		const q = searchQ.trim().toLowerCase();
		return CERTIFICATES.filter((c) => {
			const catOk = activeCat === 'all' || c.cat === activeCat;
			const textOk = !q || `${c.title} ${c.issuer} ${c.year}`.toLowerCase().includes(q);
			return catOk && textOk;
		});
	});

	function selectCat(val: string) {
		activeCat = val as CertCategory;
		sfx('tick');
	}

	function resetSearch() {
		searchQ = '';
		activeCat = 'all';
		sfx('click');
	}
</script>

<section id="certs" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<div class="cert-toolbar">
		<FilterBar
			options={filterOpts}
			active={activeCat}
			onselect={selectCat}
			ariaLabel="Filter certificates"
		/>
		<input
			id="cert-search"
			class="search-input"
			type="search"
			placeholder={t.searchPlaceholder}
			bind:value={searchQ}
		/>
	</div>

	<div class="cert-cards-grid" id="certs-grid">
		{#each filtered as cert (cert.id)}
			<CertCard {cert} />
		{/each}
	</div>

	{#if filtered.length === 0}
		<div id="certs-empty" class="glass-card" style="text-align:center;">
			<p class="body-text">{t.emptyText}</p>
			<button type="button" class="btn-sm-outline" style="margin-top:10px;" onclick={resetSearch}>
				{t.resetBtn}
			</button>
		</div>
	{/if}
</section>
