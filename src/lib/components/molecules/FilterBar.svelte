<script lang="ts">
	export interface FilterOption<T extends string = string> {
		value: T;
		label: string;
	}

	let {
		options,
		active,
		onselect,
		ariaLabel = 'Filter options',
		class: extraClass = ''
	}: {
		options: FilterOption[];
		active: string;
		onselect: (val: string) => void;
		ariaLabel?: string;
		class?: string;
	} = $props();
</script>

<div class="filter-row {extraClass}" role="tablist" aria-label={ariaLabel}>
	{#each options as opt (opt.value)}
		<button
			type="button"
			class={active === opt.value ? 'filter-pill active' : 'filter-pill'}
			role="tab"
			aria-selected={active === opt.value}
			onclick={() => onselect(opt.value)}
		>
			{opt.label}
		</button>
	{/each}
</div>
