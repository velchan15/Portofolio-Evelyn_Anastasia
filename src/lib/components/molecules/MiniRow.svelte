<script lang="ts">
	let {
		label,
		value,
		muted = false
	}: {
		label: string;
		value: string;
		muted?: boolean;
	} = $props();
</script>

<div class="mini-row" class:mini-row-plain={muted}>
	<span class="k">{label}</span>
	<span class="v">{value}</span>
</div>
