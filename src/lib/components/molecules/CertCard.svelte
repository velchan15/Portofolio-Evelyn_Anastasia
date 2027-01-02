<script lang="ts">
	import { appState, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';
	import type { CertItem } from '$lib/types';

	let { cert }: { cert: CertItem } = $props();
	const t = $derived(uiFor(appState.lang).certs);

	let tiltStyle = $state('');
	let shineStyle = $state('--mx:50%;--my:50%;');

	function handleMove(e: MouseEvent) {
		const el = e.currentTarget as HTMLElement;
		const r = el.getBoundingClientRect();
		const px = (e.clientX - r.left) / r.width;
		const py = (e.clientY - r.top) / r.height;
		tiltStyle = `transform:perspective(650px) rotateX(${(0.5 - py) * 14}deg) rotateY(${(px - 0.5) * 14}deg) translateY(-3px);`;
		shineStyle = `--mx:${px * 100}%;--my:${py * 100}%;`;
	}

	function handleLeave() {
		tiltStyle = '';
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="glass-card cert-box"
	style="{tiltStyle}{shineStyle}"
	data-cat={cert.cat}
	data-cursor="VIEW"
	onclick={() => openLightbox(cert.path, cert.caption)}
	onmousemove={handleMove}
	onmouseleave={handleLeave}
>
	<div class="cert-top">
		<span class="cert-icon">{cert.icon}</span>
		<span class="year-pill">{cert.year}</span>
	</div>
	<div class="cert-heading">{cert.title}</div>
	<div class="cert-issuer">{cert.issuer}</div>
	<span class="tap-hint">{t.tapHint}</span>
</div>
