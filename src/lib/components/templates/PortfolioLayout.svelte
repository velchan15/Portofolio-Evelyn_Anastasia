<script lang="ts">
	import type { Snippet } from 'svelte';
	import { profile } from '$lib/data/profile';
	import { i18n, ui } from '$lib/i18n.svelte';

	interface Props {
		navbar?: Snippet;
		children?: Snippet;
	}

	let { navbar, children }: Props = $props();
</script>

<div class="shell">
	{@render navbar?.()}

	<main class="container">
		{@render children?.()}
	</main>

	<footer class="site-footer">
		<div class="container footer-inner">
			<span>🌸 {profile.name} &mdash; {profile.program}</span>
			<span>{i18n.pick(ui.footer.right)}</span>
		</div>
	</footer>
</div>

<style>
	.shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	main {
		flex: 1;
	}

	.site-footer {
		margin-top: 2rem;
		padding: 1.75rem 0 2.25rem;
		border-top: 1px solid rgba(255, 77, 148, 0.2);
		background: rgba(10, 6, 15, 0.9);
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.65rem;
		font-size: 0.85rem;
		color: var(--text-secondary);
	}
</style>
