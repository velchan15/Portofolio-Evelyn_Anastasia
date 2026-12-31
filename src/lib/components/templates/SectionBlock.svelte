<script lang="ts">
	import { onMount } from 'svelte';
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		children?: Snippet;
	}

	let { id, children }: Props = $props();
	let el: HTMLElement | undefined = $state();
	let visible = $state(false);

	onMount(() => {
		if (!el || !('IntersectionObserver' in window)) {
			visible = true;
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					visible = true;
					io.disconnect();
				}
			},
			{ threshold: 0.06 }
		);
		io.observe(el);
		return () => io.disconnect();
	});
</script>

<section {id} bind:this={el} class="section-block reveal" class:visible>
	{@render children?.()}
</section>
