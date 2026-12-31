<script lang="ts">
	import { organizations } from '$lib/data/organization';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import Badge from '../atoms/Badge.svelte';

	interface Props {
		onOpenPdf: (href: string, title: string) => void;
	}

	let { onOpenPdf }: Props = $props();

	const studentOrgs = $derived(organizations.filter((o) => o.group === 'student'));
	const events = $derived(organizations.filter((o) => o.group === 'event'));
</script>

<SectionHeader
	prefix={i18n.pick(ui.org.titlePrefix)}
	accent={i18n.pick(ui.org.titleAccent)}
	subtitle={i18n.pick(ui.org.subtitle)}
/>

<div class="two-col">
	<div class="col">
		<div class="group-heading">{i18n.pick(ui.org.studentHeading)}</div>
		<div class="stack">
			{#each studentOrgs as item (item.id)}
				<GlassCard clickable onclick={() => onOpenPdf(item.certHref, item.certTitle)}>
					<Badge variant="date">{item.date}</Badge>
					<h3 class="card-title item-title">{i18n.pick(item.role)}</h3>
					{#if item.org}
						<div class="card-org">{item.org}</div>
					{/if}
					{#if item.desc}
						<p class="body-text">{i18n.pick(item.desc)}</p>
					{/if}
					<span class="tap-hint">{i18n.pick(ui.org.tapHint)}</span>
				</GlassCard>
			{/each}
		</div>
	</div>

	<div class="col">
		<div class="group-heading">{i18n.pick(ui.org.eventHeading)}</div>
		<div class="stack">
			{#each events as item (item.id)}
				<GlassCard clickable padding="sm" onclick={() => onOpenPdf(item.certHref, item.certTitle)}>
					<Badge variant="date">{item.date}</Badge>
					<h3 class="card-title item-title">{i18n.pick(item.role)}</h3>
					<span class="tap-hint">{i18n.pick(ui.org.tapHint)}</span>
				</GlassCard>
			{/each}
		</div>
	</div>
</div>

<style>
	.two-col {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.35rem;
	}

	.stack {
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.item-title {
		margin-top: 0.55rem;
		font-size: 1.04rem;
	}

	@media (max-width: 860px) {
		.two-col {
			grid-template-columns: 1fr;
		}
	}
</style>
