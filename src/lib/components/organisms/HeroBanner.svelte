<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { assetUrl, getFallbackCandidates } from '$lib/config';
	import { i18n, ui } from '$lib/i18n.svelte';
	import Button from '../atoms/Button.svelte';

	interface Props {
		onPreviewCv: () => void;
		onOpenPalette: () => void;
	}

	let { onPreviewCv, onOpenPalette }: Props = $props();

	let imgSrc = $state(assetUrl(profile.avatar));
	let fbIndex = $state(0);
	let imgLoaded = $state(false);
	let imgFailed = $state(false);

	function handleImgError() {
		const cands = getFallbackCandidates(profile.avatar);
		if (fbIndex < cands.length) {
			imgSrc = cands[fbIndex];
			fbIndex += 1;
		} else {
			imgFailed = true;
		}
	}
</script>

<section class="hero-card" aria-label="Introduction">
	<div class="hero-grid">
		<div class="hero-content">
			<div class="eyebrow">🌸 {i18n.pick(ui.hero.eyebrow)}</div>
			<h1 class="hero-title">
				{i18n.pick(ui.hero.greeting)} <span class="text-gradient">{profile.name}</span>
			</h1>
			<div class="code-badge">{i18n.pick(ui.hero.badge)}</div>
			<p class="hero-desc">{i18n.pick(ui.hero.desc)}</p>

			<div class="hero-actions">
				<Button
					variant="primary"
					href={assetUrl(profile.cvPdf)}
					download={profile.cvDownloadName}
				>
					<span>📥 {i18n.pick(ui.hero.downloadCv)}</span>
				</Button>
				<Button variant="glass" onclick={onPreviewCv}>
					<span>🔍 {i18n.pick(ui.hero.previewCv)}</span>
				</Button>
				<Button variant="outline" onclick={onOpenPalette}>
					<span>⌘K {i18n.pick(ui.hero.quickJump)}</span>
				</Button>
			</div>

			<div class="hero-socials">
				{#each profile.socials as s}
					<a
						href={s.href}
						target={s.external ? '_blank' : undefined}
						rel={s.external ? 'noreferrer' : undefined}
						class="social-chip"
					>
						{s.label}
					</a>
				{/each}
			</div>
		</div>

		<div class="hero-visual">
			<div class="avatar-ring">
				<div class="avatar-inner">
					<div class="avatar-fallback" aria-hidden="true">EA</div>
					{#if !imgFailed}
						<img
							src={imgSrc}
							alt={profile.name}
							class="hero-avatar"
							class:loaded={imgLoaded}
							loading="eager"
							decoding="async"
							onload={() => (imgLoaded = true)}
							onerror={handleImgError}
						/>
					{/if}
				</div>
			</div>
			<div class="floating-pill pill-top">📍 {i18n.pick(ui.hero.location)}</div>
			<div class="floating-pill pill-bottom">✨ {i18n.pick(ui.hero.status)}</div>
		</div>
	</div>
</section>

<style>
	.hero-card {
		margin-top: 1.75rem;
		padding: clamp(1.7rem, 4vw, 3rem);
		border-radius: 28px;
		background:
			radial-gradient(circle at 85% 20%, rgba(255, 77, 148, 0.16), transparent 48%),
			linear-gradient(155deg, rgba(22, 13, 33, 0.96), rgba(11, 7, 18, 0.98));
		border: 1px solid rgba(255, 133, 179, 0.3);
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(240px, 0.85fr);
		gap: 2.2rem;
		align-items: center;
	}

	.eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.36rem 0.85rem;
		border-radius: var(--radius-pill);
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 600;
		color: var(--pink-blush);
		background: rgba(255, 77, 148, 0.14);
		border: 1px solid rgba(255, 133, 179, 0.35);
	}

	.hero-title {
		margin-top: 1rem;
		font-family: var(--font-display);
		font-size: clamp(2.15rem, 4.7vw, 3.5rem);
		font-weight: 800;
		line-height: 1.08;
		letter-spacing: -0.025em;
		color: var(--text-primary);
	}

	.code-badge {
		margin-top: 0.9rem;
		display: inline-block;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: var(--pink-soft);
		padding: 0.32rem 0.75rem;
		border-radius: 8px;
		background: rgba(9, 6, 14, 0.75);
		border: 1px solid rgba(255, 77, 148, 0.28);
	}

	.hero-desc {
		margin-top: 1.05rem;
		font-size: 0.98rem;
		line-height: 1.72;
		color: var(--text-secondary);
		max-width: 58ch;
	}

	.hero-actions {
		margin-top: 1.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.72rem;
	}

	.hero-socials {
		margin-top: 1.35rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.social-chip {
		padding: 0.36rem 0.82rem;
		border-radius: var(--radius-pill);
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--text-secondary);
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 133, 179, 0.28);
		transition: background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease;
	}

	.social-chip:hover {
		background: rgba(255, 77, 148, 0.2);
		border-color: var(--pink-bright);
		color: #ffffff;
	}

	.hero-visual {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: 290px;
	}

	.avatar-ring {
		width: clamp(220px, 24vw, 286px);
		aspect-ratio: 1;
		border-radius: 50%;
		padding: 5px;
		background: linear-gradient(135deg, var(--pink-bright), #6b1340, var(--pink-blush));
		box-shadow: 0 0 42px rgba(247, 37, 133, 0.34);
	}

	.avatar-inner {
		position: relative;
		width: 100%;
		height: 100%;
		border-radius: 50%;
		overflow: hidden;
		background: #140b20;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.avatar-fallback {
		font-family: var(--font-display);
		font-size: 3.6rem;
		font-weight: 800;
		color: var(--pink-soft);
		letter-spacing: -0.04em;
	}

	.hero-avatar {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transition: opacity 0.35s ease;
	}

	.hero-avatar.loaded {
		opacity: 1;
	}

	.floating-pill {
		position: absolute;
		padding: 0.42rem 0.85rem;
		border-radius: var(--radius-pill);
		font-size: 0.76rem;
		font-weight: 600;
		color: #fff;
		background: rgba(20, 12, 31, 0.96);
		border: 1px solid rgba(255, 133, 179, 0.45);
		box-shadow: 0 10px 24px rgba(0, 0, 0, 0.45);
		white-space: nowrap;
	}

	.pill-top {
		top: 10px;
		left: 4px;
		animation: gentleFloat 4.2s ease-in-out infinite;
	}

	.pill-bottom {
		bottom: 10px;
		right: 2px;
		animation: gentleFloat 4.2s ease-in-out infinite 2.1s;
	}

	@keyframes gentleFloat {
		0%,
		100% {
			transform: translate3d(0, 0, 0);
		}
		50% {
			transform: translate3d(0, -6px, 0);
		}
	}

	@media (max-width: 860px) {
		.hero-grid {
			grid-template-columns: 1fr;
			text-align: center;
		}
		.hero-desc {
			margin-left: auto;
			margin-right: auto;
		}
		.hero-actions,
		.hero-socials {
			justify-content: center;
		}
		.hero-visual {
			order: -1;
			min-height: 240px;
		}
		.pill-top {
			left: 50%;
			transform: translateX(-110%);
			animation: none;
		}
		.pill-bottom {
			right: 50%;
			transform: translateX(110%);
			animation: none;
		}
	}
</style>
