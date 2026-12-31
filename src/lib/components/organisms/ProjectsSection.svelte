<script lang="ts">
	import { projects } from '$lib/data/projects';
	import type { ProjectCategory, ProjectItem } from '$lib/types';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import FilterBar from '../molecules/FilterBar.svelte';
	import ProjectCard from '../molecules/ProjectCard.svelte';

	interface Props {
		onOpenProject: (project: ProjectItem) => void;
	}

	let { onOpenProject }: Props = $props();

	let category = $state<ProjectCategory>('all');

	const filterOptions = $derived([
		{ id: 'all', label: i18n.pick(ui.projects.all), count: projects.length },
		{
			id: 'systems',
			label: i18n.pick(ui.projects.systems),
			count: projects.filter((p) => p.category === 'systems').length
		},
		{
			id: 'ml',
			label: i18n.pick(ui.projects.ml),
			count: projects.filter((p) => p.category === 'ml').length
		},
		{
			id: 'iot',
			label: i18n.pick(ui.projects.iot),
			count: projects.filter((p) => p.category === 'iot').length
		},
		{
			id: 'web',
			label: i18n.pick(ui.projects.web),
			count: projects.filter((p) => p.category === 'web').length
		}
	]);

	const filtered = $derived(
		category === 'all' ? projects : projects.filter((p) => p.category === category)
	);
</script>

<SectionHeader
	prefix={i18n.pick(ui.projects.titlePrefix)}
	accent={i18n.pick(ui.projects.titleAccent)}
	subtitle={i18n.pick(ui.projects.subtitle)}
/>

<FilterBar
	options={filterOptions}
	selected={category}
	onSelect={(id) => (category = id as ProjectCategory)}
/>

<div class="projects-grid">
	{#each filtered as project (project.id)}
		<ProjectCard {project} onOpen={onOpenProject} />
	{/each}
</div>

<style>
	.projects-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	@media (max-width: 860px) {
		.projects-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
