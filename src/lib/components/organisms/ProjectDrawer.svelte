<script lang="ts">
	import type { ProjectItem } from '$lib/types';
	import { assetUrl, getFallbackCandidates, isPdfPath } from '$lib/config';
	import { i18n, ui } from '$lib/i18n.svelte';
	import Badge from '../atoms/Badge.svelte';
	import PillTag from '../atoms/PillTag.svelte';
	import Button from '../atoms/Button.svelte';

	interface Props {
		project: ProjectItem | null;
		onClose: () => void;
		onOpenLightbox: (src: string, title: string, kind: 'image' | 'pdf') => void;
	}

	let { project, onClose, onOpenLightbox }: Props = $props();

	// Interactive simulator states
	let engine = $state<'playwright' | 'puppeteer'>('playwright');
	let webUp = $state(true);
	let flyScore = $state(78);
	let plnFilter = $state<'all' | 'xlpe' | 'pilc'>('all');
	let sentimentText = $state('Sistem monitoring sangat cepat dan membantu tim!');
	let waterPh = $state(7.1);
	let waterTemp = $state(26.5);
	let waterTurb = $state(12);
	let bahterraCount = $state(38);
	let gasPpm = $state(180);
	let sppFilter = $state<'all' | 'lunas' | 'belum'>('all');

	let imgErrMap = $state<Record<string, number>>({});

	const sppData = [
		{ name: 'Raka Pratama', cls: 'XII RPL 1', amount: 'Rp 350.000', status: 'lunas' },
		{ name: 'Nadia Putri', cls: 'XII RPL 1', amount: 'Rp 350.000', status: 'belum' },
		{ name: 'Bima Sakti', cls: 'XII RPL 2', amount: 'Rp 350.000', status: 'lunas' },
		{ name: 'Siti Aulia', cls: 'XI RPL 1', amount: 'Rp 350.000', status: 'belum' }
	];

	const plnSegments = [
		{ name: 'Bandung Selatan', type: 'xlpe', share: '88.3%', status: 'Optimal' },
		{ name: 'Cijawura Feeder', type: 'xlpe', share: '91.0%', status: 'Optimal' },
		{ name: 'Asia Afrika Old', type: 'pilc', share: '11.7%', status: 'Monitor' }
	];

	const sentimentResult = $derived.by(() => {
		const txt = sentimentText.toLowerCase();
		const pos = ['bagus', 'cepat', 'membantu', 'keren', 'mantap', 'good', 'great', 'fast', 'love'];
		const neg = ['lambat', 'error', 'buruk', 'jelek', 'gagal', 'slow', 'bad', 'broken'];
		let score = 0;
		for (const w of pos) if (txt.includes(w)) score += 1;
		for (const w of neg) if (txt.includes(w)) score -= 1;
		if (score > 0) return { label: i18n.lang === 'id' ? 'Positif' : 'Positive', score };
		if (score < 0) return { label: i18n.lang === 'id' ? 'Negatif' : 'Negative', score };
		return { label: i18n.lang === 'id' ? 'Netral' : 'Neutral', score };
	});

	const waterStatus = $derived(
		waterPh >= 6.5 && waterPh <= 8.5 && waterTurb <= 25
			? { label: i18n.lang === 'id' ? 'Layak / Aman' : 'Safe / Normal', ok: true }
			: { label: i18n.lang === 'id' ? 'Peringatan Kualitas Air' : 'Quality Alert', ok: false }
	);

	const filteredPln = $derived(
		plnFilter === 'all' ? plnSegments : plnSegments.filter((s) => s.type === plnFilter)
	);

	const filteredSpp = $derived(
		sppFilter === 'all' ? sppData : sppData.filter((r) => r.status === sppFilter)
	);

	function resolveImg(path: string): string {
		const attempt = imgErrMap[path] ?? 0;
		if (attempt === 0) return assetUrl(path);
		const cands = getFallbackCandidates(path);
		return cands[attempt - 1] ?? '';
	}

	function nextFallback(path: string) {
		const cands = getFallbackCandidates(path);
		const current = imgErrMap[path] ?? 0;
		if (current < cands.length) {
			imgErrMap = { ...imgErrMap, [path]: current + 1 };
		}
	}

	$effect(() => {
		if (!project) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});
</script>

{#if project}
	<div class="drawer-backdrop" role="presentation" onclick={onClose}></div>
	<aside class="drawer" role="dialog" aria-modal="true" aria-label={i18n.pick(project.title)}>
		<div class="drawer-head">
			<div>
				<div class="meta">
					<Badge variant="date">{project.date}</Badge>
					<Badge variant="score">{project.badge}</Badge>
				</div>
				<h2 class="drawer-title">{i18n.pick(project.title)}</h2>
				<div class="card-org">{project.org}</div>
			</div>
			<button type="button" class="close-btn" onclick={onClose} aria-label={i18n.pick(ui.projects.close)}>
				✕
			</button>
		</div>

		<p class="body-text">{i18n.pick(project.summary)}</p>

		<div class="tag-cloud" style="margin-top:0.85rem">
			{#each project.tags as t}
				<PillTag>{t}</PillTag>
			{/each}
		</div>

		<!-- Interactive Simulator -->
		<div class="lab-box">
			<div class="card-kicker">{i18n.pick(ui.projects.simTitle)}</div>

			{#if project.sim === 'aptika'}
				<div class="sim-row">
					<button type="button" class="sim-pill" class:active={engine === 'playwright'} onclick={() => (engine = 'playwright')}>
						Playwright
					</button>
					<button type="button" class="sim-pill" class:active={engine === 'puppeteer'} onclick={() => (engine = 'puppeteer')}>
						Puppeteer
					</button>
					<button type="button" class="sim-pill" class:active={!webUp} onclick={() => (webUp = !webUp)}>
						{webUp ? 'Simulate Downtime' : 'Restore UP'}
					</button>
				</div>
				<div class="sim-readout" class:alert={!webUp}>
					<div>Engine: <strong>{engine}</strong> | Status: <strong>{webUp ? '200 OK' : '503 TIMEOUT'}</strong></div>
					<div>Latency: <strong>{webUp ? (engine === 'playwright' ? '412 ms' : '528 ms') : '—'}</strong> | Alert: <strong>{webUp ? 'Standby' : 'WhatsApp Baileys Sent!'}</strong></div>
				</div>
			{:else if project.sim === 'flyrank'}
				<label class="slider-lbl" for="fly-score">Content Signal Score: <strong>{flyScore}</strong></label>
				<input id="fly-score" type="range" min="10" max="100" bind:value={flyScore} class="sim-slider" />
				<div class="sim-readout">
					Recommendation: <strong>{flyScore >= 75 ? 'High Priority Refresh' : flyScore >= 45 ? 'Monitor & Optimize' : 'Low Urgency'}</strong>
				</div>
			{:else if project.sim === 'pln'}
				<div class="sim-row">
					<button type="button" class="sim-pill" class:active={plnFilter === 'all'} onclick={() => (plnFilter = 'all')}>All</button>
					<button type="button" class="sim-pill" class:active={plnFilter === 'xlpe'} onclick={() => (plnFilter = 'xlpe')}>XLPE (88.3%)</button>
					<button type="button" class="sim-pill" class:active={plnFilter === 'pilc'} onclick={() => (plnFilter = 'pilc')}>PILC</button>
				</div>
				<div class="sim-list">
					{#each filteredPln as seg}
						<div class="sim-item"><span>{seg.name} ({seg.type.toUpperCase()})</span><strong>{seg.share} • {seg.status}</strong></div>
					{/each}
				</div>
			{:else if project.sim === 'sentiment'}
				<input type="text" bind:value={sentimentText} class="sim-input" placeholder="Type a sample comment..." />
				<div class="sim-readout">
					Sentiment: <strong>{sentimentResult.label}</strong> (score: {sentimentResult.score})
				</div>
			{:else if project.sim === 'purestream'}
				<div class="sliders-stack">
					<label class="slider-lbl">pH: <strong>{waterPh.toFixed(1)}</strong>
						<input type="range" min="4" max="10" step="0.1" bind:value={waterPh} class="sim-slider" />
					</label>
					<label class="slider-lbl">Temp: <strong>{waterTemp.toFixed(1)} °C</strong>
						<input type="range" min="15" max="40" step="0.5" bind:value={waterTemp} class="sim-slider" />
					</label>
					<label class="slider-lbl">Turbidity: <strong>{waterTurb} NTU</strong>
						<input type="range" min="0" max="60" step="1" bind:value={waterTurb} class="sim-slider" />
					</label>
				</div>
				<div class="sim-readout" class:alert={!waterStatus.ok}>
					Blynk Status: <strong>{waterStatus.label}</strong>
				</div>
			{:else if project.sim === 'bahterra'}
				<label class="slider-lbl" for="bah-cnt">Active Students: <strong>{bahterraCount}</strong></label>
				<input id="bah-cnt" type="range" min="20" max="60" bind:value={bahterraCount} class="sim-slider" />
				<div class="sim-readout">
					PostgreSQL Records: <strong>{bahterraCount}</strong> rows | Weekly Fund Est.: <strong>Rp {(bahterraCount * 5000).toLocaleString('id-ID')}</strong>
				</div>
			{:else if project.sim === 'airsafe'}
				<label class="slider-lbl" for="gas-ppm">MQ-135 Reading: <strong>{gasPpm} ppm</strong></label>
				<input id="gas-ppm" type="range" min="80" max="900" step="10" bind:value={gasPpm} class="sim-slider" />
				<div class="sim-readout" class:alert={gasPpm >= 450}>
					LCD: <strong>{gasPpm >= 450 ? 'DANGER: GAS LEAK!' : 'AIR SAFE — NORMAL'}</strong> | Buzzer: <strong>{gasPpm >= 450 ? 'ON (880Hz)' : 'OFF'}</strong>
				</div>
			{:else if project.sim === 'spp'}
				<div class="sim-row">
					<button type="button" class="sim-pill" class:active={sppFilter === 'all'} onclick={() => (sppFilter = 'all')}>All</button>
					<button type="button" class="sim-pill" class:active={sppFilter === 'lunas'} onclick={() => (sppFilter = 'lunas')}>Lunas</button>
					<button type="button" class="sim-pill" class:active={sppFilter === 'belum'} onclick={() => (sppFilter = 'belum')}>Belum Lunas</button>
				</div>
				<div class="sim-list">
					{#each filteredSpp as row}
						<div class="sim-item">
							<span>{row.name} ({row.cls})</span>
							<strong class:txt-pink={row.status === 'belum'}>{row.amount} • {row.status.toUpperCase()}</strong>
						</div>
					{/each}
				</div>
			{/if}
		</div>

		{#if project.media.length}
			<div class="media-block">
				<div class="card-kicker">{i18n.pick(ui.projects.mediaTitle)}</div>
				<div class="media-grid">
					{#each project.media as m (m.src)}
						{#if m.type === 'image'}
							<button
								type="button"
								class="media-item"
								onclick={() => onOpenLightbox(m.src, m.alt, 'image')}
							>
								<img
									src={resolveImg(m.src)}
									alt={m.alt}
									loading="lazy"
									onerror={() => nextFallback(m.src)}
								/>
							</button>
						{:else}
							<video
								class="media-video"
								controls
								muted
								playsinline
								poster={m.poster ? assetUrl(m.poster) : undefined}
							>
								<source src={assetUrl(m.src)} type="video/mp4" />
							</video>
						{/if}
					{/each}
				</div>
			</div>
		{/if}

		{#if project.docs.length}
			<div class="docs-block">
				<div class="card-kicker">{i18n.pick(ui.projects.docsTitle)}</div>
				<div class="docs-row">
					{#each project.docs as doc}
						{#if doc.mode === 'lightbox'}
							<Button
								variant="pink-sm"
								size="sm"
								onclick={() => onOpenLightbox(doc.href, i18n.pick(doc.label), isPdfPath(doc.href) ? 'pdf' : 'image')}
							>
								📄 {i18n.pick(doc.label)}
							</Button>
						{:else if doc.mode === 'download'}
							<Button variant="outline" size="sm" href={assetUrl(doc.href)} download>
								📓 {i18n.pick(doc.label)}
							</Button>
						{:else}
							<Button variant="outline" size="sm" href={assetUrl(doc.href)} target="_blank">
								📊 {i18n.pick(doc.label)}
							</Button>
						{/if}
					{/each}
				</div>
			</div>
		{/if}
	</aside>
{/if}

<style>
	.drawer-backdrop {
		position: fixed;
		inset: 0;
		z-index: 90;
		background: rgba(5, 3, 9, 0.78);
	}

	.drawer {
		position: fixed;
		top: 0;
		right: 0;
		z-index: 95;
		width: min(94vw, 560px);
		height: 100vh;
		overflow-y: auto;
		padding: 1.5rem;
		background: #120b1c;
		border-left: 1px solid var(--border-strong);
		box-shadow: -20px 0 60px rgba(0, 0, 0, 0.65);
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.drawer-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.85rem;
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		margin-bottom: 0.5rem;
	}

	.drawer-title {
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 800;
		color: #fff;
		line-height: 1.25;
	}

	.close-btn {
		width: 36px;
		height: 36px;
		border-radius: 50%;
		background: var(--bg-btn-subtle);
		border: 1px solid var(--border-strong);
		color: #fff;
		flex-shrink: 0;
	}

	.close-btn:hover {
		background: var(--pink-bright);
	}

	.lab-box {
		margin-top: 0.5rem;
		padding: 1.05rem;
		border-radius: var(--radius-md);
		background: rgba(8, 5, 13, 0.9);
		border: 1px solid rgba(255, 77, 148, 0.34);
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.sim-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.sim-pill {
		padding: 0.36rem 0.78rem;
		border-radius: var(--radius-pill);
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.35);
		color: var(--text-secondary);
		font-size: 0.78rem;
		font-weight: 600;
	}

	.sim-pill.active {
		background: var(--pink-bright);
		border-color: transparent;
		color: #ffffff;
	}

	.sim-readout {
		padding: 0.72rem 0.85rem;
		border-radius: 10px;
		background: rgba(255, 77, 148, 0.1);
		border: 1px solid rgba(255, 133, 179, 0.28);
		font-family: var(--font-mono);
		font-size: 0.78rem;
		color: var(--text-primary);
		line-height: 1.5;
	}

	.sim-readout.alert {
		background: rgba(247, 37, 133, 0.28);
		border-color: #ff4d94;
	}

	.sliders-stack {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.slider-lbl {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		font-size: 0.8rem;
		color: var(--text-secondary);
	}

	.sim-slider {
		width: 100%;
		accent-color: var(--pink-bright);
	}

	.sim-input {
		width: 100%;
		padding: 0.6rem 0.85rem;
		border-radius: 10px;
		background: #170e24;
		border: 1px solid rgba(255, 133, 179, 0.35);
		color: #fff;
		font-size: 0.86rem;
	}

	.sim-list {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
	}

	.sim-item {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.74rem;
		padding: 0.45rem 0.65rem;
		border-radius: 8px;
		background: rgba(255, 255, 255, 0.04);
	}

	.txt-pink {
		color: var(--pink-soft);
	}

	.media-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
		gap: 0.65rem;
	}

	.media-item {
		padding: 0;
		border: 1px solid var(--border-subtle);
		border-radius: 10px;
		overflow: hidden;
		background: #0a0610;
	}

	.media-item img,
	.media-video {
		width: 100%;
		aspect-ratio: 16 / 10;
		object-fit: cover;
		border-radius: 10px;
		border: 1px solid var(--border-subtle);
	}

	.docs-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
	}
</style>
