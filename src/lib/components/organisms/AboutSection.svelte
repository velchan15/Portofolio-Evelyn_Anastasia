<script lang="ts">
	import { profile, stats, aboutPhotos } from '$lib/data/profile';
	import { assetUrl, getFallbackCandidates } from '$lib/config';
	import { i18n, ui } from '$lib/i18n.svelte';
	import type { AboutPhoto } from '$lib/types';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import Button from '../atoms/Button.svelte';
	import PillTag from '../atoms/PillTag.svelte';
	import StatBox from '../molecules/StatBox.svelte';
	import MiniRow from '../molecules/MiniRow.svelte';
	import OscilloscopeCanvas from './OscilloscopeCanvas.svelte';
	import PolaroidDeck from './PolaroidDeck.svelte';

	interface Props {
		onOpenImage: (src: string, title: string) => void;
		onPreviewCv: () => void;
	}

	let { onOpenImage, onPreviewCv }: Props = $props();

	let cvThumbSrc = $state(assetUrl(profile.cvPreview));
	let cvFb = $state(0);
	let cvFailed = $state(false);

	function handleCvErr() {
		const cands = getFallbackCandidates(profile.cvPreview);
		if (cvFb < cands.length) {
			cvThumbSrc = cands[cvFb];
			cvFb += 1;
		} else {
			cvFailed = true;
		}
	}

	function handleZoom(photo: AboutPhoto) {
		onOpenImage(photo.src, photo.caption);
	}
</script>

<SectionHeader
	prefix={i18n.pick(ui.about.titlePrefix)}
	accent={i18n.pick(ui.about.titleAccent)}
	subtitle={i18n.pick(ui.about.subtitle)}
/>

<div class="about-layout">
	<div class="about-col">
		<GlassCard>
			<OscilloscopeCanvas />
			<div class="stats-row">
				{#each stats as s}
					<StatBox value={s.value} label={i18n.pick(s.label)} />
				{/each}
			</div>
		</GlassCard>

		<GlassCard class="flex-grow">
			<PolaroidDeck photos={aboutPhotos} onZoom={handleZoom} />
		</GlassCard>
	</div>

	<div class="about-col">
		<GlassCard>
			<div class="card-kicker">{i18n.pick(ui.about.whoKicker)}</div>
			{#each i18n.pick(profile.bio) as paragraph, i}
				<p class="body-text" style={i > 0 ? 'margin-top:0.85rem' : ''}>{paragraph}</p>
			{/each}
		</GlassCard>

		<div class="info-pair">
			<GlassCard accentLeft>
				<div class="card-kicker">{i18n.pick(ui.about.academicKicker)}</div>
				<MiniRow label={i18n.pick(ui.about.universityLabel)} value={profile.university} />
				<MiniRow label={i18n.pick(ui.about.programLabel)} value={profile.program} />
				<MiniRow label={i18n.pick(ui.about.locationLabel)} value={profile.location} />
				<MiniRow label={i18n.pick(ui.about.cohortLabel)} value={profile.cohort} />
			</GlassCard>

			<GlassCard accentLeft>
				<div class="card-kicker">{i18n.pick(ui.about.cvKicker)}</div>
				<div class="cv-mini">
					{#if !cvFailed}
						<img
							src={cvThumbSrc}
							alt="CV Preview"
							class="cv-thumb"
							loading="lazy"
							onerror={handleCvErr}
						/>
					{/if}
					<div class="cv-actions">
						<Button variant="pink-sm" size="sm" fullWidth onclick={onPreviewCv}>
							🔍 {i18n.pick(ui.hero.previewCv)}
						</Button>
						<Button
							variant="outline"
							size="sm"
							fullWidth
							href={assetUrl(profile.cvPdf)}
							download={profile.cvDownloadName}
						>
							📥 {i18n.pick(ui.hero.downloadCv)}
						</Button>
					</div>
				</div>
			</GlassCard>
		</div>

		<GlassCard class="flex-grow">
			<div class="card-kicker">{i18n.pick(ui.about.softSkillsKicker)}</div>
			<div class="tag-cloud">
				{#each profile.softSkills as s}
					<PillTag>{i18n.pick(s)}</PillTag>
				{/each}
			</div>
		</GlassCard>
	</div>
</div>

<style>
	.about-layout {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
		align-items: stretch;
	}

	.about-col {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.stats-row {
		margin-top: 1rem;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.65rem;
	}

	.info-pair {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.1rem;
	}

	.cv-mini {
		display: flex;
		align-items: center;
		gap: 0.85rem;
	}

	.cv-thumb {
		width: 68px;
		height: 92px;
		object-fit: cover;
		border-radius: 8px;
		border: 1px solid var(--border-strong);
		flex-shrink: 0;
	}

	.cv-actions {
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		flex: 1;
	}

	:global(.flex-grow) {
		flex: 1;
	}

	@media (max-width: 960px) {
		.about-layout {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 560px) {
		.info-pair {
			grid-template-columns: 1fr;
		}
		.stats-row {
			grid-template-columns: repeat(2, 1fr);
		}
	}
</style>
