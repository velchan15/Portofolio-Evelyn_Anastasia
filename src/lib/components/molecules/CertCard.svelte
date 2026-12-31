<script lang="ts">
	import type { CertItem } from '$lib/types';
	import Badge from '../atoms/Badge.svelte';
	import { i18n, ui } from '$lib/i18n.svelte';

	interface Props {
		cert: CertItem;
		onOpen: (cert: CertItem) => void;
	}

	let { cert, onOpen }: Props = $props();
</script>

<button type="button" class="cert-card" class:incomplete={cert.incompletePath} onclick={() => onOpen(cert)}>
	<div class="cert-top">
		<span class="cert-icon" aria-hidden="true">{cert.icon}</span>
		<Badge variant="year">{cert.date}</Badge>
	</div>
	<h3 class="cert-title">{cert.title}</h3>
	<div class="cert-issuer">
		{cert.issuer}
		{#if cert.credentialId}
			<span> &bull; ID: {cert.credentialId}</span>
		{/if}
	</div>
	<span class="tap-hint">
		{cert.incompletePath ? i18n.pick(ui.certs.pathMissing) : i18n.pick(ui.certs.tapView)}
	</span>
</button>

<style>
	.cert-card {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		text-align: left;
		width: 100%;
		padding: 1.15rem;
		border-radius: var(--radius-md);
		background: var(--bg-card);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-card);
		transition: transform 0.18s ease, border-color 0.18s ease, background-color 0.18s ease;
	}

	.cert-card:hover {
		transform: translate3d(0, -3px, 0);
		border-color: var(--pink-bright);
		background: var(--bg-card-hover);
	}

	.cert-card:hover .tap-hint {
		color: #ffffff;
		transform: translate3d(2px, 0, 0);
	}

	.cert-card.incomplete {
		border-style: dashed;
		border-color: rgba(255, 133, 179, 0.45);
	}

	.cert-top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.7rem;
	}

	.cert-icon {
		font-size: 1.35rem;
	}

	.cert-title {
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 700;
		color: var(--text-primary);
		line-height: 1.34;
	}

	.cert-issuer {
		margin-top: 0.35rem;
		font-size: 0.78rem;
		color: var(--text-secondary);
		line-height: 1.45;
		word-break: break-word;
	}

	.tap-hint {
		margin-top: 0.8rem;
	}
</style>
