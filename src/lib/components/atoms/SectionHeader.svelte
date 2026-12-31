<script lang="ts">
	interface Props {
		prefix?: string;
		accent: string;
		suffix?: string;
		subtitle?: string;
	}

	let { prefix = '', accent, suffix = '', subtitle = '' }: Props = $props();
</script>

<div class="section-header">
	<h2 class="section-title">
		{#if prefix}{prefix}{' '}{/if}<span class="text-pink">{accent}</span>{#if suffix}{' '}{suffix}{/if}
	</h2>
	{#if subtitle}
		<p class="section-subtitle">{subtitle}</p>
	{/if}
</div>

<style>
	.section-header {
		text-align: center;
		max-width: 680px;
		margin: 0 auto 2.2rem;
	}

	.section-title {
		font-family: var(--font-display);
		font-size: clamp(1.7rem, 3.2vw, 2.35rem);
		font-weight: 800;
		letter-spacing: -0.02em;
		color: var(--text-primary);
		line-height: 1.2;
	}

	.section-subtitle {
		margin-top: 0.55rem;
		color: var(--text-secondary);
		font-size: 0.96rem;
	}
</style>
