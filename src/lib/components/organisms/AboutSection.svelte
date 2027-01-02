<script lang="ts">
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import StatBox from '$lib/components/molecules/StatBox.svelte';
	import MiniRow from '$lib/components/molecules/MiniRow.svelte';
	import PolaroidDeck from './PolaroidDeck.svelte';
	import { resolveAssetUrl, swapImgWithFallback } from '$lib/assets';
	import { CV_PDF_PATH, CV_PREVIEW_PATH } from '$lib/config';
	import { ACADEMIC_ROWS, SOFT_SKILLS, STATS } from '$lib/data/profile';
	import { sfx } from '$lib/audio';
	import { appState, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).about);
	const heroT = $derived(uiFor(appState.lang).hero);
	const cvHref = $derived(resolveAssetUrl(CV_PDF_PATH));
	const cvPreviewSrc = $derived(resolveAssetUrl(CV_PREVIEW_PATH));

	let radarHover = $state(false);
	let radarPings = $state<number[]>([]);
	let pingId = 0;
	let activeSoft = $state<number>(0);
	let cvImgFailed = $state(false);

	function handleRadarPing() {
		sfx('ping');
		const id = ++pingId;
		radarPings = [...radarPings, id];
		setTimeout(() => {
			radarPings = radarPings.filter((p) => p !== id);
		}, 1000);
	}

	function pickSoftSkill(idx: number) {
		activeSoft = idx;
		sfx('tick');
	}
</script>

<!-- ═══ ABOUT ME ═══ -->
<section id="about" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<div class="about-layout">
		<!-- Left Column: Interactive Wi-Fi Radar + Stats + Dual-Mode Gallery -->
		<div class="about-col">
			<div class="glass-card" style="position:relative;">
				<span class="radar-readout" id="radar-readout">
					{radarHover ? t.radarLocked : t.radarReady}
				</span>
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<!-- svelte-ignore a11y_no_static_element_interactions -->
				<svg
					viewBox="0 0 360 220"
					class="sakura-fan-svg"
					id="wifi-radar-svg"
					xmlns="http://www.w3.org/2000/svg"
					data-cursor="PING"
					role="img"
					aria-label="Interactive RF Wi-Fi Signal Radar"
					onclick={handleRadarPing}
					onmouseenter={() => (radarHover = true)}
					onmouseleave={() => (radarHover = false)}
				>
					<defs>
						<radialGradient id="wifiGlow" cx="50%" cy="60%" r="55%">
							<stop offset="0%" stop-color="#ff4d94" stop-opacity="0.45" />
							<stop offset="60%" stop-color="#9d174d" stop-opacity="0.18" />
							<stop offset="100%" stop-color="#131629" stop-opacity="0" />
						</radialGradient>
						<linearGradient id="wifiArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
							<stop offset="0%" stop-color="#ff85b3" />
							<stop offset="50%" stop-color="#ff4d94" />
							<stop offset="100%" stop-color="#ffd1e3" />
						</linearGradient>
					</defs>
					<circle cx="180" cy="128" r="108" fill="url(#wifiGlow)" />
					<circle
						cx="180"
						cy="168"
						r="132"
						fill="none"
						stroke="#ff4d94"
						stroke-width="0.9"
						stroke-dasharray="3 6"
						opacity="0.25"
					/>
					<g id="sonar-layer">
						{#each radarPings as pid (pid)}
							<circle
								cx="180"
								cy="168"
								r="10"
								fill="none"
								stroke="#ffd1e3"
								stroke-width="2.5"
								class="sonar-ring"
							/>
						{/each}
					</g>
					<g fill="none" stroke="url(#wifiArcGrad)" stroke-linecap="round">
						<path class="wifi-arc-3" d="M 105 93 A 106 106 0 0 1 255 93" stroke-width="11" />
						<path class="wifi-arc-2" d="M 129 117 A 72 72 0 0 1 231 117" stroke-width="11" />
						<path class="wifi-arc-1" d="M 153 141 A 38 38 0 0 1 207 141" stroke-width="11" />
					</g>
					<g class="wifi-core">
						<circle cx="180" cy="168" r="15" fill="#ff4d94" opacity="0.28" />
						<circle cx="180" cy="168" r="9.5" fill="#ff4d94" stroke="#ffd1e3" stroke-width="2" />
					</g>
				</svg>

				<div class="stats-row">
					{#each STATS as stat (stat.label.en)}
						<StatBox item={stat} />
					{/each}
				</div>
			</div>

			<PolaroidDeck />
		</div>

		<!-- Right Column: Bio + Equal Info Cards + Soft Skills -->
		<div class="about-col">
			<div class="glass-card">
				<div class="card-kicker">{t.whoKicker}</div>
				<p class="body-text">{@html t.bio1}</p>
				<p class="body-text" style="margin-top:0.85rem;">{t.bio2}</p>
			</div>

			<div class="info-cards-grid">
				<div class="glass-card accent-left-pink">
					<div class="card-kicker">{t.acadKicker}</div>
					{#each ACADEMIC_ROWS as row (row.label.en)}
						<MiniRow label={row.label[appState.lang]} value={row.value[appState.lang]} />
					{/each}
				</div>

				<div class="glass-card accent-left-pink">
					<div class="card-kicker">{t.cvKicker}</div>
					<div class="cv-mini-wrap">
						{#if !cvImgFailed}
							<!-- svelte-ignore a11y_click_events_have_key_events -->
							<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
							<img
								src={cvPreviewSrc}
								alt="CV Preview"
								class="cv-mini-thumb"
								data-cursor="ZOOM"
								loading="lazy"
								onclick={() => openLightbox(CV_PDF_PATH, heroT.cvCaption)}
								onerror={(e) =>
									swapImgWithFallback(
										e.currentTarget as HTMLImageElement,
										CV_PREVIEW_PATH,
										() => (cvImgFailed = true)
									)}
							/>
						{:else}
							<button
								type="button"
								class="asset-fallback"
								style="height:96px;display:flex;width:100%;"
								onclick={() => openLightbox(CV_PDF_PATH, heroT.cvCaption)}
							>
								<span class="af-icon">📄</span>
								<span class="af-lbl">CV Preview PDF</span>
							</button>
						{/if}
						<div class="cv-mini-actions">
							<button
								type="button"
								class="btn-sm-pink"
								onclick={() => openLightbox(CV_PDF_PATH, heroT.cvCaption)}
							>
								{t.cvPreviewBtn}
							</button>
							<a
								href={cvHref}
								download="CV_Evelyn_Anastasia.pdf"
								class="btn-sm-outline"
							>
								{t.cvDownloadBtn}
							</a>
						</div>
					</div>
				</div>
			</div>

			<div class="glass-card" style="flex:1;">
				<div class="card-kicker">{t.softKicker}</div>
				<div class="tag-cloud" id="soft-skill-chips">
					{#each SOFT_SKILLS as sk, i (sk.label.en)}
						<button
							type="button"
							class={activeSoft === i ? 'pill-tag active' : 'pill-tag'}
							style="cursor:pointer;"
							onclick={() => pickSoftSkill(i)}
						>
							{sk.label[appState.lang]}
						</button>
					{/each}
				</div>
				<div class="soft-insight" id="soft-insight">
					{SOFT_SKILLS[activeSoft]?.insight[appState.lang]}
				</div>
			</div>
		</div>
	</div>
</section>
