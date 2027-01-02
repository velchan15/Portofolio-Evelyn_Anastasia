<script lang="ts">
	import { onMount } from "svelte";
	import { appState } from "$lib/state.svelte";

	interface BgNode {
		x: number;
		y: number;
		vx: number;
		vy: number;
		r: number;
	}

	interface Petal {
		x: number;
		y: number;
		vx: number;
		vy: number;
		s: number;
		rot: number;
		vrot: number;
		a: number;
	}

	let canvas: HTMLCanvasElement | undefined = $state();
	let petals: Petal[] = [];

	function spawnBurst() {
		if (typeof window === "undefined") return;
		for (let i = 0; i < 32; i++) {
			petals.push({
				x: Math.random() * window.innerWidth,
				y: -20 - Math.random() * 140,
				vx: (Math.random() - 0.5) * 2.4,
				vy: 1.5 + Math.random() * 2.2,
				s: 5 + Math.random() * 5,
				rot: Math.random() * Math.PI * 2,
				vrot: (Math.random() - 0.5) * 0.08,
				a: 0.9,
			});
		}
	}

	$effect(() => {
		if (appState.sakuraSignal > 0) {
			spawnBurst();
		}
	});

	onMount(() => {
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const reducedMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (reducedMotion) return;

		let W = window.innerWidth;
		let H = window.innerHeight;
		const mouse = { x: W / 2, y: H / 2 };
		let isScrolling = false;
		let scrollPauseTimer: ReturnType<typeof setTimeout> | null = null;
		let rafId = 0;
		let lastTime = 0;

		const resize = () => {
			W = window.innerWidth;
			H = window.innerHeight;
			if (!canvas) return;
			canvas.width = W;
			canvas.height = H;
		};
		resize();

		const bgNodes: BgNode[] = Array.from({ length: 18 }, () => ({
			x: Math.random() * W,
			y: Math.random() * H,
			vx: (Math.random() - 0.5) * 0.35,
			vy: (Math.random() - 0.5) * 0.35,
			r: Math.random() * 1.4 + 0.8,
		}));

		const onScroll = () => {
			isScrolling = true;
			if (scrollPauseTimer) clearTimeout(scrollPauseTimer);
			scrollPauseTimer = setTimeout(() => {
				isScrolling = false;
			}, 140);
		};

		const onMouseMove = (e: MouseEvent) => {
			mouse.x = e.clientX;
			mouse.y = e.clientY;
		};

		const draw = (now: number) => {
			if (!lastTime) lastTime = now;
			const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
			lastTime = now;
			const frameScale = dt * 60;

			if (!document.hidden && !isScrolling) {
				ctx.clearRect(0, 0, W, H);
				ctx.fillStyle = "rgba(255,77,148,0.45)";
				for (let i = 0; i < bgNodes.length; i++) {
					const n = bgNodes[i];
					n.x += n.vx * frameScale;
					n.y += n.vy * frameScale;
					if (n.x < 0 || n.x > W) n.vx *= -1;
					if (n.y < 0 || n.y > H) n.vy *= -1;
					ctx.beginPath();
					ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
					ctx.fill();
					for (let j = i + 1; j < bgNodes.length; j++) {
						const m = bgNodes[j];
						const dx = n.x - m.x;
						const dy = n.y - m.y;
						const d = Math.hypot(dx, dy);
						if (d < 135) {
							ctx.strokeStyle = `rgba(255,77,148,${0.1 * (1 - d / 135)})`;
							ctx.lineWidth = 0.7;
							ctx.beginPath();
							ctx.moveTo(n.x, n.y);
							ctx.lineTo(m.x, m.y);
							ctx.stroke();
						}
					}
					const md = Math.hypot(n.x - mouse.x, n.y - mouse.y);
					if (md < 150) {
						ctx.strokeStyle = `rgba(255,133,179,${0.22 * (1 - md / 150)})`;
						ctx.lineWidth = 0.9;
						ctx.beginPath();
						ctx.moveTo(n.x, n.y);
						ctx.lineTo(mouse.x, mouse.y);
						ctx.stroke();
					}
				}
				if (petals.length > 0) {
					petals = petals.filter((p) => {
						p.x += (p.vx + Math.sin(p.y * 0.02) * 0.6) * frameScale;
						p.y += p.vy * frameScale;
						p.rot += p.vrot * frameScale;
						p.a -= 0.004 * frameScale;
						ctx.save();
						ctx.translate(p.x, p.y);
						ctx.rotate(p.rot);
						ctx.globalAlpha = Math.max(0, p.a);
						ctx.fillStyle = "#ff85b3";
						ctx.beginPath();
						ctx.ellipse(0, 0, p.s, p.s * 0.58, 0, 0, Math.PI * 2);
						ctx.fill();
						ctx.restore();
						return p.y < H + 30 && p.a > 0;
					});
				}
			}
			rafId = requestAnimationFrame(draw);
		};

		window.addEventListener("resize", resize, { passive: true });
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("mousemove", onMouseMove, { passive: true });
		rafId = requestAnimationFrame(draw);

		return () => {
			cancelAnimationFrame(rafId);
			if (scrollPauseTimer) clearTimeout(scrollPauseTimer);
			window.removeEventListener("resize", resize);
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("mousemove", onMouseMove);
		};
	});
</script>

<canvas id="bg-canvas" aria-hidden="true" bind:this={canvas}></canvas>
