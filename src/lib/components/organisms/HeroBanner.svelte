<script lang="ts">
	import { onMount } from 'svelte';
	import { resolveAssetUrl, swapImgWithFallback } from '$lib/assets';
	import { CV_PDF_PATH, HERO_AVATAR_PATH } from '$lib/config';
	import { MARQUEE_ITEMS, PROFILE, ROLE_LISTS, SPEC_ROWS } from '$lib/data/profile';
	import { sfx } from '$lib/audio';
	import { appState, openCmdPalette, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';
	import OscilloscopeCanvas from './OscilloscopeCanvas.svelte';

	const t = $derived(uiFor(appState.lang).hero);
	const marqueeItems = $derived([...MARQUEE_ITEMS[appState.lang], ...MARQUEE_ITEMS[appState.lang]]);

	let wibClock = $state('--:--:-- WIB');
	let typedText = $state('Network Operations & Reliability');
	let flipped = $state(false);
	let avatarLoaded = $state(false);
	let avatarFailed = $state(false);
	let tiltTransform = $state('');

	const cvHref = $derived(resolveAssetUrl(CV_PDF_PATH));
	const avatarSrc = $derived(resolveAssetUrl(HERO_AVATAR_PATH));

	function toggleFlip() {
		flipped = !flipped;
		sfx('click');
	}

	function handleVisualMove(e: MouseEvent) {
		const el = e.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		const dx = (e.clientX - r.left) / r.width - 0.5;
		const dy = (e.clientY - r.top) / r.height - 0.5;
		tiltTransform = `perspective(900px) rotateX(${-dy * 7}deg) rotateY(${dx * 7}deg)`;
	}

	function handleVisualLeave() {
		tiltTransform = '';
	}

	onMount(() => {
		const updateClock = () => {
			try {
				wibClock =
					new Intl.DateTimeFormat('en-GB', {
						timeZone: 'Asia/Jakarta',
						hour: '2-digit',
						minute: '2-digit',
						second: '2-digit'
					}).format(new Date()) + ' WIB';
			} catch {
				wibClock = 'WIB';
			}
		};
		updateClock();
		const clockTimer = setInterval(updateClock, 1000);

		let rIdx = 0;
		let cIdx = 0;
		let deleting = false;
		let typeTimer: ReturnType<typeof setTimeout>;
		const typeLoop = () => {
			const list = ROLE_LISTS[appState.lang];
			const word = list[rIdx % list.length];
			typedText = deleting ? word.slice(0, --cIdx) : word.slice(0, ++cIdx);
			if (!deleting && cIdx === word.length) {
				deleting = true;
				typeTimer = setTimeout(typeLoop, 1800);
				return;
			}
			if (deleting && cIdx === 0) {
				deleting = false;
				rIdx = (rIdx + 1) % list.length;
			}
			typeTimer = setTimeout(typeLoop, deleting ? 28 : 54);
		};
		typeTimer = setTimeout(typeLoop, 400);

		return () => {
			clearInterval(clockTimer);
			clearTimeout(typeTimer);
		};
	});
</script>

<!-- ═══ HERO SPLIT INTERACTIVE STUDIO ═══ -->
<section class="hero-card">
	<div class="hero-grid">
		<div class="hero-content">
			<div class="hero-status-bar">
				<div class="sakura-eyebrow">{t.eyebrow}</div>
				<div class="live-clock" id="live-clock">{wibClock}</div>
			</div>

			<h1 class="hero-title">
				{t.greeting} <span class="text-gradient" id="hero-name">{PROFILE.name}</span>
			</h1>

			<div class="code-badge">
				<span>[</span>
				<span id="typed-role">{typedText}</span>
				<span class="caret" aria-hidden="true"></span>
				<span>]</span>
			</div>

			<p class="hero-desc">{t.desc}</p>

			<div class="hero-actions">
				<a
					href={cvHref}
					download="CV_Evelyn_Anastasia.pdf"
					class="btn-primary"
					data-cursor="OPEN"
				>
					<span>{t.downloadCv}</span>
				</a>
				<button
					type="button"
					class="btn-glass"
					onclick={() => openLightbox(CV_PDF_PATH, t.cvCaption)}
					data-cursor="VIEW"
				>
					<span>{t.previewCv}</span>
				</button>
				<button
					type="button"
					class="btn-glass"
					onclick={openCmdPalette}
					data-cursor="OPEN"
				>
					<span>{t.explore}</span>
				</button>
			</div>

			<div class="hero-socials">
				<a href="mailto:{PROFILE.email}" class="social-chip" data-cursor="OPEN">Email</a>
				<a
					href={PROFILE.linkedInUrl}
					target="_blank"
					rel="noreferrer"
					class="social-chip"
					data-cursor="OPEN"
				>
					LinkedIn
				</a>
				<a
					href={PROFILE.githubUrl}
					target="_blank"
					rel="noreferrer"
					class="social-chip"
					data-cursor="OPEN"
				>
					GitHub
				</a>
				<a
					href={PROFILE.instagramUrl}
					target="_blank"
					rel="noreferrer"
					class="social-chip"
					data-cursor="OPEN"
				>
					Instagram
				</a>
			</div>
		</div>

		<!-- 3D-Tilt Flippable Portrait / Engineering Spec Card -->
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="hero-visual"
			id="hero-visual"
			style={tiltTransform ? `transform:${tiltTransform}` : ''}
			onmousemove={handleVisualMove}
			onmouseleave={handleVisualLeave}
		>
			<div class="floating-pill pill-top">📍 Bandung, West Java</div>
			<div
				class={flipped ? 'portrait-flip-wrap flipped' : 'portrait-flip-wrap'}
				id="portrait-flip"
				data-cursor="VIEW"
			>
				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<div class="portrait-face portrait-front" onclick={toggleFlip} style="cursor:pointer;">
					<div class="portrait-img-box">
						{#if !avatarLoaded || avatarFailed}
							<div id="hero-avatar-ph" class="hero-avatar-placeholder">
								<div class="monogram">{PROFILE.monogram}</div>
								<small>{PROFILE.name}</small>
							</div>
						{/if}
						{#if !avatarFailed}
							<img
								src={avatarSrc}
								alt={PROFILE.name}
								class="hero-avatar"
								id="hero-avatar-img"
								style={avatarLoaded ? 'opacity:1;' : 'opacity:0;'}
								onload={() => (avatarLoaded = true)}
								onerror={(e) =>
									swapImgWithFallback(
										e.currentTarget as HTMLImageElement,
										HERO_AVATAR_PATH,
										() => (avatarFailed = true)
									)}
							/>
						{/if}
						<span class="portrait-corner pc-tl" aria-hidden="true"></span>
						<span class="portrait-corner pc-tr" aria-hidden="true"></span>
						<span class="portrait-corner pc-bl" aria-hidden="true"></span>
						<span class="portrait-corner pc-br" aria-hidden="true"></span>
					</div>
				</div>

				<!-- svelte-ignore a11y_click_events_have_key_events -->
				<div class="portrait-face portrait-back" onclick={toggleFlip} style="cursor:pointer;">
					<div>
						<div class="card-kicker">{t.specKicker}</div>
						{#each SPEC_ROWS as row (row.label.en)}
							<div class="spec-row">
								<span>{row.label[appState.lang]}</span>
								<strong>{row.value[appState.lang]}</strong>
							</div>
						{/each}
					</div>
					<div
						style="font-family:var(--font-mono);font-size:10.5px;color:var(--pink);text-align:center;padding-top:8px;border-top:1px dashed rgba(255,77,148,0.2);"
					>
						<span class="pulse-dot"></span>{t.specAvail}
					</div>
				</div>
			</div>
			<div class="floating-pill pill-bottom">
				<span class="pulse-dot"></span>{t.openOpp}
			</div>
			<button type="button" class="flip-trigger-btn" onclick={toggleFlip}>
				{t.flipBtn}
			</button>
		</div>
	</div>

	<OscilloscopeCanvas />
</section>

<!-- Infinite Velocity Marquee Strip -->
<div class="marquee-wrap" aria-hidden="true">
	<div class="marquee-track" id="marquee-track">
		{#each marqueeItems as item, idx (idx)}
			<span class="marquee-item">{item}</span>
		{/each}
	</div>
</div>
