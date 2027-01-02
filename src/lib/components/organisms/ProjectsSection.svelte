<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import ProjectCard from '$lib/components/molecules/ProjectCard.svelte';
	import { PROJECTS } from '$lib/data/projects';
	import { sfx } from '$lib/audio';
	import { appState } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';
	import type { ProjectCategory } from '$lib/types';

	const t = $derived(uiFor(appState.lang).projects);
	const filterOpts = $derived([
		{ value: 'all', label: t.filterAll },
		{ value: 'systems', label: t.filterSystems },
		{ value: 'data', label: t.filterData },
		{ value: 'iot', label: t.filterIot }
	]);

	const filtered = $derived(
		appState.projFilter === 'all'
			? PROJECTS
			: PROJECTS.filter((p) => p.cat === appState.projFilter)
	);

	function selectFilter(val: string) {
		appState.projFilter = val as ProjectCategory;
		sfx('tick');
	}

	function setView(v: 'grid' | 'list') {
		appState.projView = v;
		sfx('click');
	}
</script>

<!-- ═══ FEATURED PROJECTS ═══ -->
<section id="projects" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitleHtml={t.subtitleHtml}
	/>

	<div class="filter-row">
		{#each filterOpts as opt (opt.value)}
			<button
				type="button"
				class={appState.projFilter === opt.value ? 'filter-pill active' : 'filter-pill'}
				data-proj-filter={opt.value}
				onclick={() => selectFilter(opt.value)}
			>
				{opt.label}
			</button>
		{/each}
		<div class="mode-switch" style="margin-left:6px;">
			<button
				type="button"
				class={appState.projView === 'grid' ? 'mode-btn active' : 'mode-btn'}
				id="proj-btn-grid"
				onclick={() => setView('grid')}
			>
				{t.gridBtn}
			</button>
			<button
				type="button"
				class={appState.projView === 'list' ? 'mode-btn active' : 'mode-btn'}
				id="proj-btn-list"
				onclick={() => setView('list')}
			>
				{t.listBtn}
			</button>
		</div>
	</div>

	<div class={appState.projView === 'list' ? 'projects-grid list-mode' : 'projects-grid'} id="projects-grid">
		{#each filtered as project (project.id)}
			<ProjectCard {project} />
		{/each}
	</div>
</section>
