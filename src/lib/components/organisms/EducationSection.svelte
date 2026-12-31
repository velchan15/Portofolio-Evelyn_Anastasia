<script lang="ts">
	import { educationList, scientificPaper } from '$lib/data/education';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import Badge from '../atoms/Badge.svelte';

	interface Props {
		onOpenPdf: (href: string, title: string) => void;
	}

	let { onOpenPdf }: Props = $props();
</script>

<SectionHeader
	accent={i18n.pick(ui.education.titleAccent)}
	suffix={i18n.pick(ui.education.titleSuffix)}
	subtitle={i18n.pick(ui.education.subtitle)}
/>

<div class="edu-layout">
	<GlassCard class="sakura-panel">
		<svg viewBox="0 0 280 340" class="sakura-svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
			<defs>
				<radialGradient id="blossomGlow" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stop-color="#ff4d94" stop-opacity="0.42" />
					<stop offset="100%" stop-color="#07050a" stop-opacity="0" />
				</radialGradient>
			</defs>
			<circle cx="140" cy="170" r="126" fill="url(#blossomGlow)" />
			<path d="M35,320 Q95,220 135,160 T235,45" fill="none" stroke="#852256" stroke-width="5" stroke-linecap="round" />
			<path d="M120,185 Q175,180 220,145" fill="none" stroke="#852256" stroke-width="3" stroke-linecap="round" />
			<path d="M155,130 Q120,90 85,75" fill="none" stroke="#852256" stroke-width="3" stroke-linecap="round" />
			<g transform="translate(135,155)" class="bloom b1">
				<circle r="18" fill="#ff7eb3" /><circle r="12" fill="#ffc2d9" /><circle r="5" fill="#be185d" />
			</g>
			<g transform="translate(220,145)" class="bloom b2">
				<circle r="15" fill="#ff4d94" /><circle r="9" fill="#ffd6e7" /><circle r="4" fill="#9d174d" />
			</g>
			<g transform="translate(85,75)" class="bloom b3">
				<circle r="16" fill="#ff85b3" /><circle r="10" fill="#ffe4ef" /><circle r="4" fill="#be185d" />
			</g>
			<g transform="translate(228,52)" class="bloom b1">
				<circle r="14" fill="#ff4d94" /><circle r="8" fill="#ffd6e7" /><circle r="3.5" fill="#831843" />
			</g>
			<g transform="translate(175,92)" class="bloom b2">
				<circle r="11" fill="#ffa3c7" /><circle r="6" fill="#fff0f6" />
			</g>
		</svg>
	</GlassCard>

	<div class="edu-stack">
		{#each educationList as edu (edu.id)}
			<GlassCard accentLeft hoverable>
				<div class="meta-row">
					<Badge variant="date">{edu.date}</Badge>
					<Badge variant="score">{i18n.pick(edu.badge)}</Badge>
				</div>
				<h3 class="card-title">{i18n.pick(edu.degree)}</h3>
				<div class="card-org">{edu.school}</div>
				<p class="body-text">{i18n.pick(edu.desc)}</p>
			</GlassCard>
		{/each}

		<GlassCard
			accentLeft
			clickable
			onclick={() => onOpenPdf(scientificPaper.href, scientificPaper.lightboxTitle)}
		>
			<div class="meta-row">
				<Badge variant="date">{i18n.pick(ui.education.paperBadge)}</Badge>
				<Badge variant="score">{i18n.pick(ui.education.pubBadge)}</Badge>
			</div>
			<h3 class="card-title">{scientificPaper.title}</h3>
			<span class="tap-hint">{i18n.pick(ui.education.readPaper)}</span>
		</GlassCard>
	</div>
</div>

<style>
	.edu-layout {
		display: grid;
		grid-template-columns: minmax(220px, 0.72fr) minmax(0, 1.45fr);
		gap: 1.25rem;
		align-items: stretch;
	}

	:global(.sakura-panel) {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.sakura-svg {
		width: 100%;
		max-width: 260px;
	}

	.bloom {
		transform-box: fill-box;
		transform-origin: center;
		animation: pulseBloom 3.8s ease-in-out infinite;
	}
	.b2 { animation-delay: 1.2s; }
	.b3 { animation-delay: 2.3s; }

	@keyframes pulseBloom {
		0%, 100% { transform: scale(1); }
		50% { transform: scale(1.07); }
	}

	.edu-stack {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.meta-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.45rem;
		margin-bottom: 0.65rem;
	}

	@media (max-width: 840px) {
		.edu-layout {
			grid-template-columns: 1fr;
		}
		.sakura-svg {
			max-width: 190px;
		}
	}
</style>
