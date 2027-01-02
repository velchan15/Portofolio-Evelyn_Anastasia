<script lang="ts">
	import { onMount } from 'svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import { fallbackPosts } from '$lib/data/blog';
	import { fetchBlogPosts, isFirebaseConfigured } from '$lib/firebase';
	import { resolveAssetUrl } from '$lib/assets';
	import { sfx } from '$lib/audio';
	import { appState, openLightbox } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';
	import type { BlogPost } from '$lib/types';

	const t = $derived(uiFor(appState.lang).blog);

	let loading = $state(true);
	let usingFallback = $state(false);
	let posts = $state<BlogPost[]>([]);
	let activePost = $state<BlogPost | null>(null);

	function openPost(post: BlogPost) {
		activePost = post;
		sfx('click');
		if (typeof document !== 'undefined') {
			document.getElementById('blog')?.scrollIntoView({ behavior: 'smooth' });
		}
	}

	function closeBlog() {
		activePost = null;
		sfx('click');
	}

	onMount(() => {
		window.closeBlog = closeBlog;
		(async () => {
			if (!isFirebaseConfigured()) {
				posts = fallbackPosts;
				usingFallback = true;
				loading = false;
				return;
			}
			const live = await fetchBlogPosts();
			if (live === null) {
				posts = fallbackPosts;
				usingFallback = true;
			} else {
				posts = live;
				usingFallback = false;
			}
			loading = false;
		})();
	});
</script>

<section id="blog" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	{#if !activePost}
		<div id="blog-list-view">
			<div id="blog-grid" class="blog-grid">
				{#if loading}
					<div class="loading-line">{t.loading}</div>
				{:else if posts.length === 0}
					<div class="loading-line">{t.empty}</div>
				{:else}
					{#if usingFallback}
						<div class="loading-line" style="padding:8px 0 4px;color:var(--muted);">{t.localNote}</div>
					{/if}
					{#each posts as post (post.id)}
						<button
							type="button"
							class="glass-card blog-card-click"
							style="width:100%;text-align:left;"
							onclick={() => openPost(post)}
						>
							{#if post.heroImage}
								<img
									src={resolveAssetUrl(post.heroImage)}
									alt={post.title}
									class="blog-hero"
									style="max-height:190px;margin-bottom:6px;"
									loading="lazy"
								/>
							{/if}
							<div>
								<div class="cert-top" style="margin-bottom:8px;">
									<span class="date-badge">{post.category}</span>
									<span style="font-family:var(--font-mono);font-size:10.5px;color:var(--muted);">{post.date}</span>
								</div>
								<div class="card-title" style="font-size:1.05rem;margin-bottom:6px;">{post.title}</div>
								<p class="body-text" style="font-size:13px;">{post.excerpt}</p>
							</div>
							<div style="font-family:var(--font-mono);font-size:11px;color:var(--pink);margin-top:6px;">
								{t.readMore} · {post.readTime}
							</div>
						</button>
					{/each}
				{/if}
			</div>
		</div>
	{:else}
		<div id="blog-detail-view" class="glass-card" style="display:block;">
			<button type="button" class="btn-sm-outline" onclick={closeBlog} style="margin-bottom:1rem;">
				{t.backBtn}
			</button>
			{#if activePost.heroImage}
				<img
					id="bd-hero"
					class="blog-hero"
					alt={activePost.title}
					src={resolveAssetUrl(activePost.heroImage)}
				/>
			{/if}
			{#if activePost.videoEmbed}
				<iframe
					id="bd-video"
					class="blog-video"
					src={activePost.videoEmbed}
					title={activePost.title}
					frameborder="0"
					allowfullscreen
				></iframe>
			{/if}
			<div class="date-badge" id="bd-cat">{activePost.category}</div>
			<h2 class="card-title" id="bd-title" style="font-size:1.6rem;margin:0.5rem 0;">{activePost.title}</h2>
			<p class="card-org" id="bd-meta">{activePost.date} — by Evelyn Anastasia</p>
			<div class="body-text" id="bd-content" style="margin-top:1rem;">
				{#each activePost.content as para, pi (pi)}
					<p style="margin-bottom:12px;">{para}</p>
				{/each}
			</div>
			{#if activePost.gallery && activePost.gallery.length > 0}
				<div id="bd-gallery" class="media-gallery">
					{#each activePost.gallery as imgSrc (imgSrc)}
						<!-- svelte-ignore a11y_click_events_have_key_events -->
						<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
						<img
							src={resolveAssetUrl(imgSrc)}
							alt={activePost.title}
							loading="lazy"
							onclick={() => openLightbox(imgSrc, activePost!.title)}
						/>
					{/each}
				</div>
			{/if}
		</div>
	{/if}
</section>
