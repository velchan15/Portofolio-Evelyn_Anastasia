<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import { EXPERIENCES } from '$lib/data/experience';
	import { sfx } from '$lib/audio';
	import { appState, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	let { railPct = 0 }: { railPct?: number } = $props();

	const t = $derived(uiFor(appState.lang).experience);
	let collapsedMap = $state<Record<string, boolean>>({});

	function toggleOne(id: string) {
		collapsedMap = { ...collapsedMap, [id]: !collapsedMap[id] };
		sfx('tick');
	}

	function setAll(collapse: boolean) {
		const next: Record<string, boolean> = {};
		for (const item of EXPERIENCES) next[item.id] = collapse;
		collapsedMap = next;
		sfx('click');
	}
</script>

<!-- ═══ EXPERIENCE ═══ -->
<section id="experience" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<div class="filter-row">
		<button type="button" class="filter-pill" onclick={() => setAll(false)}>
			{t.expandAll}
		</button>
		<button type="button" class="filter-pill" onclick={() => setAll(true)}>
			{t.collapseAll}
		</button>
	</div>

	<div class="timeline-vertical" id="exp-timeline">
		<div class="timeline-rail-bg" aria-hidden="true"></div>
		<div class="timeline-rail-fill" id="timeline-rail-fill" style="height:{railPct}%;" aria-hidden="true"></div>

		{#each EXPERIENCES as exp (exp.id)}
			{@const isCollapsed = Boolean(collapsedMap[exp.id])}
			<div class={isCollapsed ? 'timeline-card glass-card collapsed' : 'timeline-card glass-card'}>
				<div class="timeline-dot" aria-hidden="true"></div>
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<div class="exp-toggle-head" onclick={() => toggleOne(exp.id)}>
					<div>
						<div class="date-badge" style="margin-bottom:8px;">{exp.date[appState.lang]}</div>
						<h3 class="card-title">{exp.title[appState.lang]}</h3>
						<div class="card-org">{exp.org}</div>
					</div>
					<span class="exp-chevron">▾</span>
				</div>

				<div class="exp-collapsible">
					{#if exp.bullets && exp.bullets.length > 0}
						<ul class="clean-list">
							{#each exp.bullets as bullet, bi (bi)}
								<li>{@html bullet[appState.lang]}</li>
							{/each}
						</ul>
					{:else if exp.text}
						<p class="body-text" style="margin:10px 0 12px;">{exp.text[appState.lang]}</p>
					{/if}

					{#if exp.tags && exp.tags.length > 0}
						<div class="tag-cloud" style={exp.cert ? 'margin-bottom:10px;' : ''}>
							{#each exp.tags as tag (tag)}
								<span class="pill-tag">{tag}</span>
							{/each}
						</div>
					{/if}

					{#if exp.cert}
						<div class="card-actions">
							<button
								type="button"
								class="btn-sm-pink"
								onclick={() => openLightbox(exp.cert!.href, exp.cert!.caption)}
								data-cursor="VIEW"
							>
								{exp.cert.btnLabel[appState.lang]}
							</button>
						</div>
					{/if}
				</div>
			</div>
		{/each}
	</div>
</section>
