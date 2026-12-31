<script lang="ts">
	import { experiences } from '$lib/data/experience';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import Badge from '../atoms/Badge.svelte';
	import PillTag from '../atoms/PillTag.svelte';
	import Button from '../atoms/Button.svelte';

	interface Props {
		onOpenPdf: (href: string, title: string) => void;
	}

	let { onOpenPdf }: Props = $props();

	let expanded = $state<Record<string, boolean>>({
		'diskominfo-jabar': true,
		'flyrank-ai': true,
		'pln-up3-bandung': true,
		'gracia-tech': true,
		cyberlabs: true
	});

	function toggle(id: string) {
		expanded = { ...expanded, [id]: !expanded[id] };
	}
</script>

<SectionHeader
	prefix={i18n.pick(ui.experience.titlePrefix)}
	accent={i18n.pick(ui.experience.titleAccent)}
	subtitle={i18n.pick(ui.experience.subtitle)}
/>

<div class="timeline">
	{#each experiences as exp (exp.id)}
		<div class="timeline-item">
			<span class="dot" aria-hidden="true"></span>
			<GlassCard hoverable>
				<div class="exp-head">
					<div>
						<Badge variant="date">{exp.date}</Badge>
						<h3 class="card-title exp-title">{i18n.pick(exp.role)}</h3>
						<div class="card-org">
							{exp.org}{#if exp.location} &bull; {exp.location}{/if}
						</div>
					</div>
					{#if exp.bullets.length > 0}
						<button type="button" class="collapse-btn" onclick={() => toggle(exp.id)}>
							{expanded[exp.id] ? i18n.pick(ui.experience.showLess) : i18n.pick(ui.experience.showMore)}
						</button>
					{/if}
				</div>

				{#if exp.summary}
					<p class="body-text">{i18n.pick(exp.summary)}</p>
				{/if}

				{#if exp.bullets.length > 0 && expanded[exp.id]}
					<ul class="clean-list">
						{#each exp.bullets as b}
							<li>{i18n.pick(b)}</li>
						{/each}
					</ul>
				{/if}

				<div class="tag-cloud" style="margin-top:0.85rem">
					{#each exp.tags as tag}
						<PillTag>{tag}</PillTag>
					{/each}
				</div>

				{#if exp.cert}
					<div style="margin-top:0.95rem">
						<Button
							variant="pink-sm"
							size="sm"
							onclick={() => onOpenPdf(exp.cert!.href, exp.cert!.title)}
						>
							{i18n.pick(ui.experience.viewCert)}
						</Button>
					</div>
				{/if}
			</GlassCard>
		</div>
	{/each}
</div>

<style>
	.timeline {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
		padding-left: 1.75rem;
	}

	.timeline::before {
		content: '';
		position: absolute;
		left: 7px;
		top: 8px;
		bottom: 8px;
		width: 2px;
		background: linear-gradient(180deg, var(--pink-bright), rgba(255, 77, 148, 0.2));
	}

	.timeline-item {
		position: relative;
	}

	.dot {
		position: absolute;
		left: -1.75rem;
		top: 1.45rem;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background: var(--bg-void);
		border: 3px solid var(--pink-bright);
		box-shadow: 0 0 12px rgba(255, 77, 148, 0.6);
	}

	.exp-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.exp-title {
		margin-top: 0.6rem;
	}

	.collapse-btn {
		padding: 0.3rem 0.72rem;
		border-radius: var(--radius-pill);
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.35);
		color: var(--pink-soft);
		font-family: var(--font-mono);
		font-size: 0.7rem;
		flex-shrink: 0;
	}

	.collapse-btn:hover {
		color: #fff;
		border-color: var(--pink-bright);
	}

	.clean-list {
		margin: 0.35rem 0 0 1.15rem;
		color: var(--text-secondary);
		font-size: 0.91rem;
		display: flex;
		flex-direction: column;
		gap: 0.42rem;
	}
</style>
