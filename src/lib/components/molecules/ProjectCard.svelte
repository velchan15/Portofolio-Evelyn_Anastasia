<script lang="ts">
	import { resolveAssetUrl, getNextAssetCandidate, swapImgWithFallback } from '$lib/assets';
	import { appState, openLightbox, openProjectDrawer } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';
	import type { MediaAsset, ProjectItem } from '$lib/types';

	let { project }: { project: ProjectItem } = $props();
	const t = $derived(uiFor(appState.lang).projects);

	let failedMap = $state<Record<number, boolean>>({});

	function handleVideoError(e: Event, m: MediaAsset, idx: number) {
		const vid = e.currentTarget as HTMLVideoElement;
		const next = getNextAssetCandidate(vid, m.src);
		if (next) {
			vid.src = next;
			vid.load();
			return;
		}
		failedMap = { ...failedMap, [idx]: true };
	}

	function handleMediaClick(m: MediaAsset) {
		openLightbox(m.src, m.label);
	}

	function handleImgKey(e: KeyboardEvent, m: MediaAsset) {
		if (e.key === 'Enter' || e.key === ' ') {
			e.preventDefault();
			openLightbox(m.src, m.label);
		}
	}
</script>

<article class="glass-card project-card" data-cat={project.cat} data-proj={project.index}>
	<div>
		<div class="card-meta-top">
			<span class="date-badge">{project.period[appState.lang]}</span>
			<span class="score-badge">{project.badge[appState.lang]}</span>
		</div>
		<h3 class="card-title">{project.title[appState.lang]}</h3>
		<div class="card-org">{project.org}</div>
		<p class="body-text">{project.desc[appState.lang]}</p>
		<div class="tag-cloud" style="margin-top:12px;">
			{#each project.tags as tag (tag)}
				<span class="pill-tag">{tag}</span>
			{/each}
		</div>
	</div>

	<div>
		{#if project.media.length > 0}
			<div class="media-row">
				{#each project.media as m, idx (m.src)}
					{#if failedMap[idx]}
						<button
							type="button"
							class="asset-fallback media-thumb-card"
							onclick={() => handleMediaClick(m)}
						>
							<span class="af-icon">{m.icon ?? (m.type === 'video' ? '🎬' : '🖼️')}</span>
							<span class="af-lbl">{m.label}</span>
						</button>
					{:else if m.type === 'image'}
						<!-- svelte-ignore a11y_no_noninteractive_element_to_interactive_role -->
						<img
							class="media-thumb-card"
							src={resolveAssetUrl(m.src)}
							alt={m.alt ?? m.label}
							loading="lazy"
							role="button"
							tabindex="0"
							onclick={() => handleMediaClick(m)}
							onkeydown={(e) => handleImgKey(e, m)}
							onerror={(e) =>
								swapImgWithFallback(e.currentTarget as HTMLImageElement, m.src, () => {
									failedMap = { ...failedMap, [idx]: true };
								})}
						/>
					{:else}
						<video
							class="media-thumb-card"
							src={resolveAssetUrl(m.src)}
							controls
							muted
							playsinline
							preload="metadata"
							poster={m.poster ? resolveAssetUrl(m.poster) : undefined}
							onerror={(e) => handleVideoError(e, m, idx)}
						>
							<track kind="captions" />
						</video>
					{/if}
				{/each}
			</div>
		{/if}

		<div class="card-actions">
			<button type="button" class="btn-sm-pink" onclick={() => openProjectDrawer(project.index)} data-cursor="OPEN">
				{t.labBtn}
			</button>
			{#each project.links as lnk (lnk.label.en)}
				{#if lnk.lightboxSrc}
					<button
						type="button"
						class="btn-sm-outline"
						onclick={() => openLightbox(lnk.lightboxSrc ?? '', lnk.lightboxCaption ?? '')}
					>
						{lnk.label[appState.lang]}
					</button>
				{:else if lnk.href}
					<a
						class="btn-sm-outline"
						href={resolveAssetUrl(lnk.href)}
						download={lnk.download ? '' : undefined}
						target={lnk.download ? undefined : '_blank'}
						rel={lnk.download ? undefined : 'noopener noreferrer'}
					>
						{lnk.label[appState.lang]}
					</a>
				{/if}
			{/each}
		</div>
	</div>
</article>
