<script lang="ts">
	import { onMount } from 'svelte';
	import { i18n, ui } from '$lib/i18n.svelte';

	type Mode = 'sine' | 'psk' | 'noise' | 'wifi';

	let canvasEl: HTMLCanvasElement | undefined = $state();
	let wrapperEl: HTMLDivElement | undefined = $state();
	let mode = $state<Mode>('sine');
	let freq = $state(2.2);

	const modes: { id: Mode; label: string }[] = [
		{ id: 'sine', label: 'Sine' },
		{ id: 'psk', label: 'PSK' },
		{ id: 'wifi', label: 'Mod' },
		{ id: 'noise', label: 'Noise' }
	];

	onMount(() => {
		if (!canvasEl || !wrapperEl) return;
		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;

		let raf = 0;
		let t = 0;
		let inView = true;

		function resize() {
			if (!canvasEl) return;
			const rect = canvasEl.getBoundingClientRect();
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvasEl.width = Math.max(1, Math.floor(rect.width * dpr));
			canvasEl.height = Math.max(1, Math.floor(rect.height * dpr));
			ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
		}

		resize();
		window.addEventListener('resize', resize);

		const io = new IntersectionObserver(
			(entries) => {
				inView = entries[0]?.isIntersecting ?? true;
				if (inView && !raf) raf = requestAnimationFrame(draw);
			},
			{ threshold: 0.05 }
		);
		io.observe(wrapperEl);

		function draw() {
			if (!canvasEl || !inView) {
				raf = 0;
				return;
			}
			const w = canvasEl.clientWidth;
			const h = canvasEl.clientHeight;
			const mid = h / 2;

			ctx!.clearRect(0, 0, w, h);

			// Subtle grid lines
			ctx!.strokeStyle = 'rgba(255, 77, 148, 0.1)';
			ctx!.lineWidth = 1;
			ctx!.beginPath();
			ctx!.moveTo(0, mid);
			ctx!.lineTo(w, mid);
			for (let gx = 40; gx < w; gx += 40) {
				ctx!.moveTo(gx, 0);
				ctx!.lineTo(gx, h);
			}
			ctx!.stroke();

			// Waveform
			ctx!.strokeStyle = '#ff4d94';
			ctx!.lineWidth = 2.2;
			ctx!.beginPath();
			const steps = Math.min(w, 260);
			for (let i = 0; i <= steps; i++) {
				const x = (i / steps) * w;
				const nx = (i / steps) * Math.PI * 2 * freq;
				let y = mid;
				if (mode === 'sine') {
					y = mid + Math.sin(nx - t) * (h * 0.31);
				} else if (mode === 'psk') {
					const bit = Math.floor((nx - t) / 2.2) % 2 === 0 ? 1 : -1;
					y = mid + Math.sin(nx * 2.4 - t * 1.4) * bit * (h * 0.3);
				} else if (mode === 'wifi') {
					const carrier = Math.sin(nx * 3.1 - t * 1.8);
					const env = 0.55 + 0.45 * Math.sin(nx * 0.65 - t * 0.55);
					y = mid + carrier * env * (h * 0.34);
				} else {
					const n = Math.sin(i * 1.9 + t * 5) * 0.35 + Math.cos(i * 0.7 - t * 3.2) * 0.25;
					y = mid + (Math.sin(nx - t) * 0.45 + n * 0.55) * (h * 0.31);
				}
				if (i === 0) ctx!.moveTo(x, y);
				else ctx!.lineTo(x, y);
			}
			ctx!.stroke();

			// Secondary harmonic echo
			ctx!.strokeStyle = 'rgba(255, 209, 227, 0.35)';
			ctx!.lineWidth = 1.2;
			ctx!.beginPath();
			for (let i = 0; i <= steps; i++) {
				const x = (i / steps) * w;
				const nx = (i / steps) * Math.PI * 2 * freq;
				const y = mid + Math.sin(nx * 0.5 - t * 0.7 + 0.9) * (h * 0.16);
				if (i === 0) ctx!.moveTo(x, y);
				else ctx!.lineTo(x, y);
			}
			ctx!.stroke();

			t += 0.045;
			raf = requestAnimationFrame(draw);
		}

		raf = requestAnimationFrame(draw);

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener('resize', resize);
			io.disconnect();
		};
	});
</script>

<div class="osc-box" bind:this={wrapperEl}>
	<div class="osc-top">
		<span class="card-kicker" style="margin-bottom:0">{i18n.pick(ui.about.oscLabel)}</span>
		<div class="osc-modes">
			{#each modes as m}
				<button
					type="button"
					class="mode-btn"
					class:active={mode === m.id}
					onclick={() => (mode = m.id)}
				>
					{m.label}
				</button>
			{/each}
		</div>
	</div>

	<canvas bind:this={canvasEl} class="osc-canvas" aria-label="Interactive signal waveform"></canvas>

	<div class="osc-controls">
		<label for="osc-freq" class="freq-label">Freq: {freq.toFixed(1)}× </label>
		<input id="osc-freq" type="range" min="1" max="5" step="0.2" bind:value={freq} class="freq-slider" />
	</div>
</div>

<style>
	.osc-box {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.osc-top {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.5rem;
	}

	.osc-modes {
		display: flex;
		gap: 0.3rem;
	}

	.mode-btn {
		padding: 0.24rem 0.56rem;
		border-radius: var(--radius-pill);
		font-family: var(--font-mono);
		font-size: 0.68rem;
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.32);
		color: var(--text-secondary);
		transition: background-color 0.16s ease, color 0.16s ease;
	}

	.mode-btn.active {
		background: var(--pink-bright);
		border-color: transparent;
		color: #ffffff;
	}

	.osc-canvas {
		width: 100%;
		height: 112px;
		border-radius: 12px;
		background: #0a0610;
		border: 1px solid rgba(255, 77, 148, 0.24);
	}

	.osc-controls {
		display: flex;
		align-items: center;
		gap: 0.7rem;
	}

	.freq-label {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--pink-soft);
		min-width: 78px;
	}

	.freq-slider {
		flex: 1;
		accent-color: var(--pink-bright);
	}
</style>
