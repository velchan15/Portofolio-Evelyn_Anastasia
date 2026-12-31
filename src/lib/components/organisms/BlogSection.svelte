<script lang="ts">
	import { onMount } from 'svelte';
	import { fallbackPosts } from '$lib/data/blog';
	import { fetchBlogPosts, isFirebaseConfigured } from '$lib/firebase';
	import type { BlogPost } from '$lib/types';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import Badge from '../atoms/Badge.svelte';
	import Button from '../atoms/Button.svelte';

	let posts = $state<BlogPost[]>(fallbackPosts);
	let selected = $state<BlogPost | null>(null);
	let usingSeed = $state(true);

	onMount(async () => {
		if (!isFirebaseConfigured()) return;
		const remote = await fetchBlogPosts();
		if (remote && remote.length > 0) {
			posts = remote;
			usingSeed = false;
		}
	});
</script>

<SectionHeader
	prefix={i18n.pick(ui.blog.titlePrefix)}
	accent={i18n.pick(ui.blog.titleAccent)}
	subtitle={i18n.pick(ui.blog.subtitle)}
/>

{#if usingSeed}
	<p class="seed-note">{i18n.pick(ui.blog.seedNotice)}</p>
{/if}

{#if selected}
	<GlassCard padding="lg">
		<div style="margin-bottom:1rem">
			<Button variant="outline" size="sm" onclick={() => (selected = null)}>
				{i18n.pick(ui.blog.back)}
			</Button>
		</div>
		{#if selected.heroImage}
			<img src={selected.heroImage} alt={selected.title} class="detail-hero" loading="lazy" />
		{/if}
		{#if selected.videoEmbed}
			<iframe src={selected.videoEmbed} title={selected.title} class="detail-video" allowfullscreen></iframe>
		{/if}
		<Badge variant="date">{selected.category}</Badge>
		<h3 class="detail-title">{selected.title}</h3>
		<p class="card-org">{selected.date} &bull; {selected.readTime}</p>
		<div class="detail-body">
			{#each selected.content as p}
				<p class="body-text">{p}</p>
			{/each}
		</div>
	</GlassCard>
{:else}
	<div class="blog-grid">
		{#each posts as post (post.id)}
			<GlassCard clickable hoverable onclick={() => (selected = post)}>
				<div class="post-meta">
					<Badge variant="date">{post.category}</Badge>
					<span class="read-time">{post.date} &bull; {post.readTime}</span>
				</div>
				<h3 class="card-title post-title">{post.title}</h3>
				<p class="body-text">{post.excerpt}</p>
				<span class="tap-hint">{i18n.pick(ui.blog.readMore)}</span>
			</GlassCard>
		{/each}
	</div>
{/if}

<style>
	.seed-note {
		text-align: center;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--text-muted);
		margin: -1.1rem 0 1.4rem;
	}

	.blog-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.15rem;
	}

	.post-meta {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.45rem;
		flex-wrap: wrap;
	}

	.read-time {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--text-muted);
	}

	.post-title {
		margin: 0.65rem 0 0.5rem;
	}

	.detail-hero {
		width: 100%;
		max-height: 360px;
		object-fit: cover;
		border-radius: 14px;
		margin-bottom: 1.1rem;
	}

	.detail-video {
		width: 100%;
		aspect-ratio: 16 / 9;
		border: 0;
		border-radius: 14px;
		margin-bottom: 1.1rem;
	}

	.detail-title {
		font-family: var(--font-display);
		font-size: clamp(1.35rem, 2.8vw, 1.85rem);
		color: #fff;
		margin-top: 0.7rem;
	}

	.detail-body {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		margin-top: 0.9rem;
	}

	@media (max-width: 960px) {
		.blog-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
