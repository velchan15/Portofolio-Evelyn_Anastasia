<script lang="ts">
	import { onMount } from 'svelte';
	import { skillCategories, toolTags } from '$lib/data/skills';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import PillTag from '../atoms/PillTag.svelte';
	import SkillBar from '../molecules/SkillBar.svelte';
	import InteractiveTerminal from './InteractiveTerminal.svelte';

	interface Props {
		onJump: (sectionId: string) => void;
		onOpenProject: (projectId: string) => void;
	}

	let { onJump, onOpenProject }: Props = $props();

	let sectionEl: HTMLDivElement | undefined = $state();
	let barsVisible = $state(false);
	let selectedTool = $state<string | null>(null);

	onMount(() => {
		if (!sectionEl || !('IntersectionObserver' in window)) {
			barsVisible = true;
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					barsVisible = true;
					io.disconnect();
				}
			},
			{ threshold: 0.12 }
		);
		io.observe(sectionEl);
		return () => io.disconnect();
	});
</script>

<div bind:this={sectionEl}>
	<SectionHeader
		prefix={i18n.pick(ui.skills.titlePrefix)}
		accent={i18n.pick(ui.skills.titleAccent)}
		subtitle={i18n.pick(ui.skills.subtitle)}
	/>

	<div class="skills-grid">
		{#each skillCategories as cat (cat.id)}
			<GlassCard hoverable>
				<div class="card-kicker">{i18n.pick(cat.title)}</div>
				{#each cat.skills as s (s.name)}
					<SkillBar name={s.name} level={s.level} visible={barsVisible} />
				{/each}
			</GlassCard>
		{/each}
	</div>

	<GlassCard class="tools-card">
		<div class="card-kicker">{i18n.pick(ui.skills.toolsKicker)}</div>
		<div class="tag-cloud">
			{#each toolTags as tag}
				<PillTag
					interactive
					active={selectedTool === tag}
					onclick={() => (selectedTool = selectedTool === tag ? null : tag)}
				>
					{tag}
				</PillTag>
			{/each}
		</div>
	</GlassCard>

	<InteractiveTerminal {onJump} {onOpenProject} />
</div>

<style>
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.25rem;
	}

	:global(.tools-card) {
		margin-top: 1.25rem;
	}

	@media (max-width: 980px) {
		.skills-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
