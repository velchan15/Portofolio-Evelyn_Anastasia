<script lang="ts">
	import { certificates } from '$lib/data/certificates';
	import type { CertCategory, CertItem } from '$lib/types';
	import { i18n, ui } from '$lib/i18n.svelte';
	import { isIncompleteAsset, isPdfPath } from '$lib/config';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import FilterBar from '../molecules/FilterBar.svelte';
	import CertCard from '../molecules/CertCard.svelte';

	interface Props {
		onOpenCert: (href: string, title: string, kind: 'image' | 'pdf') => void;
	}

	let { onOpenCert }: Props = $props();

	let category = $state<CertCategory>('all');
	let search = $state('');

	const options = $derived([
		{ id: 'all', label: i18n.pick(ui.certs.all), count: certificates.length },
		{
			id: 'it',
			label: i18n.pick(ui.certs.it),
			count: certificates.filter((c) => c.category === 'it').length
		},
		{
			id: 'language',
			label: i18n.pick(ui.certs.language),
			count: certificates.filter((c) => c.category === 'language').length
		},
		{
			id: 'webinar',
			label: i18n.pick(ui.certs.webinar),
			count: certificates.filter((c) => c.category === 'webinar').length
		}
	]);

	const filtered = $derived.by(() => {
		const q = search.trim().toLowerCase();
		return certificates.filter((c) => {
			if (category !== 'all' && c.category !== category) return false;
			if (!q) return true;
			return (
				c.title.toLowerCase().includes(q) ||
				c.issuer.toLowerCase().includes(q) ||
				(c.credentialId ?? '').toLowerCase().includes(q)
			);
		});
	});

	function handleOpen(cert: CertItem) {
		if (cert.incompletePath || isIncompleteAsset(cert.href)) {
			alert(
				i18n.lang === 'id'
					? `Path file untuk "${cert.title}" masih belum lengkap di src/lib/data/certificates.ts.`
					: `File path for "${cert.title}" is incomplete in src/lib/data/certificates.ts.`
			);
			return;
		}
		onOpenCert(
			cert.href,
			`${cert.title} — ${cert.issuer}`,
			isPdfPath(cert.href) ? 'pdf' : 'image'
		);
	}
</script>

<SectionHeader
	accent={i18n.pick(ui.certs.titleAccent)}
	subtitle={i18n.pick(ui.certs.subtitle)}
/>

<FilterBar
	{options}
	selected={category}
	onSelect={(id) => (category = id as CertCategory)}
	bind:search
	searchPlaceholder={i18n.pick(ui.certs.searchPlaceholder)}
/>

{#if filtered.length > 0}
	<div class="certs-grid">
		{#each filtered as cert (cert.id)}
			<CertCard {cert} onOpen={handleOpen} />
		{/each}
	</div>
{:else}
	<p class="empty-msg">{i18n.pick(ui.certs.empty)}</p>
{/if}

<style>
	.certs-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}

	.empty-msg {
		text-align: center;
		padding: 2rem;
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 0.85rem;
	}

	@media (max-width: 980px) {
		.certs-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 600px) {
		.certs-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
