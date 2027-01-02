<script lang="ts">
	import { onMount } from "svelte";
	import { sfx } from "$lib/audio";
	import { appState } from "$lib/state.svelte";
	import { uiFor } from "$lib/i18n.svelte";

	type OscMode = "rf" | "pulse" | "fft" | "pause";

	let oscMode = $state<OscMode>("rf");
	let canvas: HTMLCanvasElement | undefined = $state();
	let oscT = 0;
	let oscAmp = 1;
	let oscFreq = 1;

	const t = $derived(uiFor(appState.lang).hero);
	const oscLabel = $derived(
		oscMode === "rf"
			? t.oscLblRf
			: oscMode === "pulse"
				? t.oscLblPulse
				: oscMode === "fft"
					? t.oscLblFft
					: t.oscLblPause,
	);

	function setMode(mode: OscMode) {
		oscMode = mode;
		sfx("tick");
	}

	onMount(() => {
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let heroVisible = true;
		let rafId = 0;
		let lastTime = 0;
		const host = canvas.closest(".hero-card") as HTMLElement | null;

		const obs = new IntersectionObserver(
			(entries) => {
				heroVisible = entries.some((e) => e.isIntersecting);
			},
			{ threshold: 0.05 },
		);
		if (host) obs.observe(host);

		const onMove = (e: MouseEvent) => {
			if (!host) return;
			const r = host.getBoundingClientRect();
			oscFreq = 0.7 + ((e.clientX - r.left) / Math.max(1, r.width)) * 1.1;
			oscAmp =
				0.65 + (1 - (e.clientY - r.top) / Math.max(1, r.height)) * 0.7;
		};
		host?.addEventListener("mousemove", onMove, { passive: true });

		const render = (now: number) => {
			if (!lastTime) lastTime = now;
			const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
			lastTime = now;
			const frameScale = dt * 60;

			if (heroVisible && !document.hidden && canvas) {
				const dpr = Math.min(window.devicePixelRatio || 1, 2);
				const w = canvas.clientWidth || 800;
				const h = canvas.clientHeight || 82;
				if (canvas.width !== Math.floor(w * dpr)) {
					canvas.width = Math.floor(w * dpr);
					canvas.height = Math.floor(h * dpr);
				}
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				ctx.clearRect(0, 0, w, h);

				ctx.strokeStyle = "rgba(255,77,148,0.09)";
				ctx.lineWidth = 1;
				for (let x = 0; x < w; x += 44) {
					ctx.beginPath();
					ctx.moveTo(x, 0);
					ctx.lineTo(x, h);
					ctx.stroke();
				}
				ctx.beginPath();
				ctx.moveTo(0, h / 2);
				ctx.lineTo(w, h / 2);
				ctx.stroke();

				if (oscMode !== "pause") oscT += 0.045 * frameScale;
				if (oscMode === "fft") {
					const bars = 38;
					const bw = w / bars;
					for (let i = 0; i < bars; i++) {
						const v =
							Math.abs(
								Math.sin(oscT * 1.4 + i * 0.34 * oscFreq),
							) * Math.cos(oscT * 0.6 + i * 0.14);
						const bh = Math.max(4, Math.abs(v) * (h - 16) * oscAmp);
						const grad = ctx.createLinearGradient(0, h - bh, 0, h);
						grad.addColorStop(0, "#ffd1e3");
						grad.addColorStop(0.5, "#ff4d94");
						grad.addColorStop(1, "rgba(247,37,133,0.2)");
						ctx.fillStyle = grad;
						ctx.fillRect(i * bw + 3, h - bh - 4, bw - 6, bh);
					}
				} else {
					ctx.beginPath();
					ctx.lineWidth = 2;
					ctx.strokeStyle =
						oscMode === "pulse" ? "#ff85b3" : "#ff4d94";
					ctx.shadowColor = "#ff4d94";
					ctx.shadowBlur = 10;
					for (let x = 0; x <= w; x += 4) {
						const p = x / w;
						let y = h / 2;
						if (oscMode === "rf") {
							const env = Math.sin(p * Math.PI);
							y =
								h / 2 +
								Math.sin(x * 0.032 * oscFreq + oscT * 1.9) *
									Math.cos(x * 0.011 - oscT) *
									24 *
									env *
									oscAmp;
						} else if (oscMode === "pulse") {
							const ph = (x * 0.025 + oscT * 1.1) % (Math.PI * 2);
							const spike =
								ph > 1.0 && ph < 1.35
									? -24
									: ph >= 1.35 && ph < 1.6
										? 12
										: 0;
							y =
								h / 2 +
								spike * oscAmp +
								Math.sin(x * 0.08 + oscT) * 2;
						}
						if (x === 0) ctx.moveTo(x, y);
						else ctx.lineTo(x, y);
					}
					ctx.stroke();
					ctx.shadowBlur = 0;
				}
			}
			rafId = requestAnimationFrame(render);
		};

		rafId = requestAnimationFrame(render);
		return () => {
			cancelAnimationFrame(rafId);
			obs.disconnect();
			host?.removeEventListener("mousemove", onMove);
		};
	});
</script>

<div class="osc-strip">
	<div class="osc-controls">
		<button
			type="button"
			class="osc-btn"
			class:active={oscMode === "rf"}
			onclick={() => setMode("rf")}
		>
			{t.oscRf}
		</button>
		<button
			type="button"
			class="osc-btn"
			class:active={oscMode === "pulse"}
			onclick={() => setMode("pulse")}
		>
			{t.oscPulse}
		</button>
		<button
			type="button"
			class="osc-btn"
			class:active={oscMode === "fft"}
			onclick={() => setMode("fft")}
		>
			{t.oscFft}
		</button>
		<button
			type="button"
			class="osc-btn"
			class:active={oscMode === "pause"}
			onclick={() => setMode("pause")}
		>
			{t.oscPause}
		</button>
	</div>
	<div class="osc-label" id="osc-label">{oscLabel}</div>
	<canvas
		id="osc-canvas"
		aria-label="Interactive signal oscilloscope"
		bind:this={canvas}
	></canvas>
</div>
