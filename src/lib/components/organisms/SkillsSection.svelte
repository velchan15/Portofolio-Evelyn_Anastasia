<script lang="ts">
	import { onMount } from 'svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import SkillBar from '$lib/components/molecules/SkillBar.svelte';
	import InteractiveTerminal from './InteractiveTerminal.svelte';
	import { SKILL_CATEGORIES, TOOL_LIST } from '$lib/data/skills';
	import { appState } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).skills);

	let matrixEl: HTMLDivElement | undefined = $state();
	let barsAnimated = $state(false);

	onMount(() => {
		const obs = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					barsAnimated = true;
					obs.disconnect();
				}
			},
			{ threshold: 0.15 }
		);
		if (matrixEl) obs.observe(matrixEl);
		return () => obs.disconnect();
	});
</script>

<!-- ═══ TECHNICAL SKILLS ═══ -->
<section id="skills" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<div id="skill-matrix-wrap" bind:this={matrixEl}>
		<div class="skills-grid">
			{#each SKILL_CATEGORIES as cat (cat.id)}
				<div class="glass-card">
					<div class="card-kicker">{cat.title[appState.lang]}</div>
					{#each cat.items as item (item.name)}
						<SkillBar {item} animated={barsAnimated} />
					{/each}
				</div>
			{/each}
		</div>
	</div>

	<!-- Tools Cloud -->
	<div class="glass-card" style="padding:18px 20px;margin-top:16px;">
		<span class="card-kicker" style="display:block;margin-bottom:10px;">{t.toolsKicker}</span>
		<div class="tag-cloud" id="tools-cloud">
			{#each TOOL_LIST as tool (tool)}
				<span class="pill-tag">{tool}</span>
			{/each}
		</div>
	</div>

	<InteractiveTerminal />
</section>
