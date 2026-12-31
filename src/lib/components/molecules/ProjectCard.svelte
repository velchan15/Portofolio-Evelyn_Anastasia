<script lang="ts">
	import type { ProjectItem } from '$lib/types';
	import Badge from '../atoms/Badge.svelte';
	import PillTag from '../atoms/PillTag.svelte';
	import { i18n, ui } from '$lib/i18n.svelte';
	import { playTone } from '$lib/audio';

	interface Props {
		project: ProjectItem;
		onOpen: (project: ProjectItem) => void;
	}

	let { project, onOpen }: Props = $props();

	function handleOpen() {
		playTone(620, 0.045, 'triangle', 0.025);
		onOpen(project);
	}
</script>

<article class="project-card">
	<div class="project-body">
		<div class="meta-row">
			<Badge variant="date">{project.date}</Badge>
			<Badge variant="score">{project.badge}</Badge>
		</div>

		<h3 class="card-title">{i18n.pick(project.title)}</h3>
		<div class="card-org">{project.org}</div>
		<p class="body-text">{i18n.pick(project.summary)}</p>

		<div class="tag-cloud tags">
			{#each project.tags as tag}
				<PillTag>{tag}</PillTag>
			{/each}
		</div>
	</div>

	<div class="project-footer">
		<div class="asset-chips">
			{#if project.media.some((m) => m.type === 'image')}
				<span class="chip">IMG</span>
			{/if}
			{#if project.media.some((m) => m.type === 'video')}
				<span class="chip">MP4</span>
			{/if}
			{#if project.docs.length > 0}
				<span class="chip">DOCS</span>
			{/if}
			<span class="chip chip-sim">LAB</span>
		</div>

		<button type="button" class="open-lab-btn" onclick={handleOpen}>
			{i18n.pick(ui.projects.openLab)}
		</button>
	</div>
</article>

<style>
	.project-card {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		background: var(--bg-card);
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		padding: 1.35rem;
		box-shadow: var(--shadow-card);
		transition: transform 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;
	}

	.project-card:hover {
		transform: translate3d(0, -3px, 0);
		border-color: var(--border-strong);
		background: var(--bg-card-hover);
	}

	.meta-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.45rem;
		margin-bottom: 0.75rem;
	}

	.tags {
		margin-top: 0.9rem;
	}

	.project-footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.7rem;
		margin-top: 1.15rem;
		padding-top: 0.9rem;
		border-top: 1px solid rgba(255, 133, 179, 0.16);
	}

	.asset-chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.32rem;
	}

	.chip {
		font-family: var(--font-mono);
		font-size: 0.65rem;
		padding: 0.18rem 0.48rem;
		border-radius: 6px;
		background: rgba(255, 255, 255, 0.06);
		color: var(--text-secondary);
		border: 1px solid rgba(255, 255, 255, 0.12);
	}

	.chip-sim {
		color: var(--pink-blush);
		background: rgba(247, 37, 133, 0.18);
		border-color: rgba(255, 77, 148, 0.45);
	}

	.open-lab-btn {
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.45);
		color: var(--pink-blush);
		padding: 0.48rem 0.92rem;
		border-radius: var(--radius-pill);
		font-size: 0.8rem;
		font-weight: 600;
		transition: background-color 0.18s ease, color 0.18s ease, border-color 0.18s ease;
	}

	.open-lab-btn:hover {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		border-color: transparent;
		color: #ffffff;
	}
</style>
