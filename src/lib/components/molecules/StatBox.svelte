<script lang="ts">
	import { onMount } from 'svelte';
	import { appState } from '$lib/state.svelte';
	import type { StatItem } from '$lib/types';

	let { item }: { item: StatItem } = $props();
	let el: HTMLDivElement | undefined = $state();
	let displayVal = $state(0);
	let animated = false;

	onMount(() => {
		if (!el) return;
		const obs = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting && !animated) {
						animated = true;
						const target = item.target;
						const start = target > 100 ? target - 25 : 0;
						const t0 = performance.now();
						const step = (now: number) => {
							const p = Math.min(1, (now - t0) / 900);
							displayVal = Math.round(start + (target - start) * (1 - Math.pow(1 - p, 3)));
							if (p < 1) requestAnimationFrame(step);
						};
						requestAnimationFrame(step);
						obs.disconnect();
					}
				}
			},
			{ threshold: 0.25 }
		);
		obs.observe(el);
		return () => obs.disconnect();
	});
</script>

<div class="stat-box" bind:this={el}>
	<span class="stat-num">{displayVal}</span>
	<span class="stat-label">{item.label[appState.lang]}</span>
</div>
