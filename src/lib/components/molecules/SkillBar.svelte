<script lang="ts">
	import { jumpFilterProject } from '$lib/state.svelte';
	import type { SkillItem } from '$lib/types';

	let { item, animated = false }: { item: SkillItem; animated?: boolean } = $props();
</script>

<button
	type="button"
	class="skill-row"
	onclick={() => jumpFilterProject(item.jumpCat)}
	style="width:100%;text-align:left;"
>
	<div class="skill-top">
		<span>{item.name}</span>
		<span>{item.pct}%</span>
	</div>
	<div class="skill-track">
		<div class="skill-fill" style="width:{animated ? item.pct : 0}%;"></div>
	</div>
</button>
