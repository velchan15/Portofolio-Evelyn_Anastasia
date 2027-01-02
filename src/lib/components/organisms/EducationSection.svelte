<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import { EDUCATION_ITEMS } from '$lib/data/education';
	import { appState, openLightbox, triggerSakuraBurst } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).education);
</script>

<!-- ═══ EDUCATION & SCIENTIFIC PAPER ═══ -->
<section id="education" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<div class="edu-layout">
		<div class="glass-card" style="text-align:center;">
			<!-- svelte-ignore a11y_click_events_have_key_events -->
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<svg
				viewBox="0 0 280 340"
				class="sakura-branch-svg"
				id="sakura-branch"
				onclick={triggerSakuraBurst}
				data-cursor="PINK"
				xmlns="http://www.w3.org/2000/svg"
			>
				<defs>
					<radialGradient id="blossomGlow" cx="50%" cy="50%" r="50%">
						<stop offset="0%" stop-color="#ff4d94" stop-opacity="0.45" />
						<stop offset="100%" stop-color="#090a14" stop-opacity="0" />
					</radialGradient>
				</defs>
				<circle cx="140" cy="170" r="130" fill="url(#blossomGlow)" />
				<path d="M35,320 Q95,220 135,160 T235,45" fill="none" stroke="#6b2146" stroke-width="5" stroke-linecap="round" />
				<path d="M120,185 Q175,180 220,145" fill="none" stroke="#6b2146" stroke-width="3" stroke-linecap="round" />
				<path d="M155,130 Q120,90 85,75" fill="none" stroke="#6b2146" stroke-width="3" stroke-linecap="round" />
				<g transform="translate(135,155)"><circle r="18" fill="#ff7eb3" /><circle r="12" fill="#ffc2d9" /><circle r="5" fill="#be185d" /></g>
				<g transform="translate(220,145)"><circle r="15" fill="#ff4d94" /><circle r="9" fill="#ffd6e7" /><circle r="4" fill="#9d174d" /></g>
				<g transform="translate(85,75)"><circle r="16" fill="#ff85b3" /><circle r="10" fill="#ffe4ef" /><circle r="4" fill="#be185d" /></g>
				<g transform="translate(228,52)"><circle r="14" fill="#ff4d94" /><circle r="8" fill="#ffd6e7" /><circle r="3.5" fill="#831843" /></g>
				<g transform="translate(175,92)"><circle r="11" fill="#ffa3c7" /><circle r="6" fill="#fff0f6" /></g>
			</svg>
			<div style="font-family:var(--font-mono);font-size:10px;color:var(--blossom);margin-top:6px;">
				{t.sakuraHint}
			</div>
		</div>

		<div class="stack-list">
			{#each EDUCATION_ITEMS as edu (edu.id)}
				{#if edu.paperHref}
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<!-- svelte-ignore a11y_no_static_element_interactions -->
					<div
						class="glass-card clickable-card accent-left-pink"
						data-cursor="VIEW"
						onclick={() => openLightbox(edu.paperHref!, edu.paperCaption ?? '')}
					>
						<div class="card-meta-top">
							<span class="date-badge">{edu.date[appState.lang]}</span>
							<span class="score-badge">{edu.badge[appState.lang]}</span>
						</div>
						<h3 class="card-title">{edu.title[appState.lang]}</h3>
						<span class="tap-hint">{t.paperHint}</span>
					</div>
				{:else}
					<div class="glass-card accent-left-pink">
						<div class="card-meta-top">
							<span class="date-badge">{edu.date[appState.lang]}</span>
							<span class="score-badge">{edu.badge[appState.lang]}</span>
						</div>
						<h3 class="card-title">{edu.title[appState.lang]}</h3>
						{#if edu.school}
							<div class="card-org">{edu.school}</div>
						{/if}
						{#if edu.desc}
							<p class="body-text">{edu.desc[appState.lang]}</p>
						{/if}
					</div>
				{/if}
			{/each}
		</div>
	</div>
</section>
