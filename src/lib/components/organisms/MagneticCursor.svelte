<script lang="ts">
	import { onMount } from 'svelte';

	let dot: HTMLDivElement | undefined = $state();
	let ring: HTMLDivElement | undefined = $state();
	let active = $state(false);
	let cursorText = $state('');

	onMount(() => {
		if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
		let mx = -100;
		let my = -100;
		let rx = -100;
		let ry = -100;
		let rafId = 0;

		const onMove = (e: MouseEvent) => {
			mx = e.clientX;
			my = e.clientY;
			if (dot) dot.style.transform = `translate3d(${mx}px,${my}px,0) translate(-50%,-50%)`;
		};

		const onOver = (e: MouseEvent) => {
			const target = e.target as HTMLElement | null;
			const match = target?.closest('[data-cursor], a, button, .cert-box, .org-card, .polaroid-card, .proj-card');
			if (match) {
				active = true;
				cursorText = match.getAttribute('data-cursor') ?? '';
			} else {
				active = false;
				cursorText = '';
			}
		};

		const loop = () => {
			rx += (mx - rx) * 0.16;
			ry += (my - ry) * 0.16;
			if (ring) ring.style.transform = `translate3d(${rx}px,${ry}px,0) translate(-50%,-50%)`;
			rafId = requestAnimationFrame(loop);
		};

		window.addEventListener('mousemove', onMove, { passive: true });
		document.addEventListener('mouseover', onOver, { passive: true });
		rafId = requestAnimationFrame(loop);

		return () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener('mousemove', onMove);
			document.removeEventListener('mouseover', onOver);
		};
	});
</script>

<div class="cursor-dot" id="cursor-dot" aria-hidden="true" bind:this={dot}></div>
<div class={active ? 'cursor-ring active' : 'cursor-ring'} id="cursor-ring" aria-hidden="true" bind:this={ring}>
	{cursorText}
</div>
