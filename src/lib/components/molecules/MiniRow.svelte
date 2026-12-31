<script lang="ts">
	interface Props {
		label: string;
		value: string;
		href?: string;
		external?: boolean;
	}

	let { label, value, href, external = false }: Props = $props();
</script>

<div class="mini-row">
	<span class="mini-label">{label}</span>
	{#if href}
		<a {href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} class="mini-link">
			{value}
		</a>
	{:else}
		<strong class="mini-value">{value}</strong>
	{/if}
</div>

<style>
	.mini-row {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.75rem;
		padding: 0.5rem 0;
		border-bottom: 1px dashed rgba(255, 133, 179, 0.16);
		font-size: 0.86rem;
	}

	.mini-row:last-child {
		border-bottom: none;
		padding-bottom: 0;
	}

	.mini-label {
		color: var(--text-muted);
		flex-shrink: 0;
	}

	.mini-value,
	.mini-link {
		color: var(--text-primary);
		text-align: right;
		font-weight: 600;
		word-break: break-word;
	}

	.mini-link {
		color: var(--pink-soft);
	}

	.mini-link:hover {
		color: var(--pink-blush);
		text-decoration: underline;
	}
</style>
