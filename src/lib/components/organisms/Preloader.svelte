<script lang="ts">
	import { onMount } from 'svelte';

	let done = $state(false);
	let pct = $state(0);

	function finish() {
		done = true;
	}

	onMount(() => {
		const tick = setInterval(() => {
			pct = Math.min(100, pct + 16);
			if (pct >= 100) {
				clearInterval(tick);
				setTimeout(() => (done = true), 160);
			}
		}, 48);
		const safety = setTimeout(() => {
			clearInterval(tick);
			done = true;
		}, 1800);
		return () => {
			clearInterval(tick);
			clearTimeout(safety);
		};
	});
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div id="preloader" class={done ? 'done' : ''} onclick={finish} title="Click to skip">
	<div class="pre-brand">EVELYN<span>.SYS</span></div>
	<svg class="pre-wave" viewBox="0 0 220 36" fill="none">
		<path
			d="M0 18 Q 28 2, 55 18 T 110 18 T 165 18 T 220 18"
			stroke="#ff4d94"
			stroke-width="2.5"
			stroke-linecap="round"
		/>
	</svg>
	<div class="pre-bar-wrap">
		<div class="pre-bar" id="pre-bar" style="width:{pct}%;"></div>
	</div>
	<div class="pre-status" id="pre-status">LOCKING SIGNAL {pct}%</div>
</div>
