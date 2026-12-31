<script lang="ts">
	import { playTone } from '$lib/audio';

	interface Option {
		id: string;
		label: string;
		count?: number;
	}

	interface Props {
		options: Option[];
		selected: string;
		onSelect: (id: string) => void;
		search?: string;
		searchPlaceholder?: string;
	}

	let {
		options,
		selected,
		onSelect,
		search = $bindable(''),
		searchPlaceholder
	}: Props = $props();

	function handlePick(id: string) {
		playTone(540, 0.035, 'triangle', 0.02);
		onSelect(id);
	}
</script>

<div class="filter-bar">
	<div class="filter-pills" role="tablist">
		{#each options as opt (opt.id)}
			<button
				type="button"
				role="tab"
				aria-selected={selected === opt.id}
				class="filter-pill"
				class:active={selected === opt.id}
				onclick={() => handlePick(opt.id)}
			>
				<span>{opt.label}</span>
				{#if typeof opt.count === 'number'}
					<span class="pill-count">{opt.count}</span>
				{/if}
			</button>
		{/each}
	</div>

	{#if searchPlaceholder !== undefined}
		<div class="filter-search-wrap">
			<input
				type="search"
				bind:value={search}
				placeholder={searchPlaceholder}
				class="filter-search"
				aria-label={searchPlaceholder}
			/>
		</div>
	{/if}
</div>

<style>
	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: center;
		gap: 0.85rem;
		margin-bottom: 1.5rem;
	}

	.filter-pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.filter-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.46rem 0.95rem;
		border-radius: var(--radius-pill);
		background: var(--bg-btn-subtle);
		border: 1px solid rgba(255, 133, 179, 0.34);
		color: var(--text-secondary);
		font-size: 0.82rem;
		font-weight: 600;
		transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
	}

	.filter-pill:hover {
		background: var(--bg-btn-subtle-hover);
		color: #ffffff;
		border-color: var(--pink-bright);
	}

	.filter-pill.active {
		background: linear-gradient(135deg, var(--pink-bright), var(--pink-core));
		color: #ffffff;
		border-color: transparent;
		box-shadow: 0 6px 16px rgba(247, 37, 133, 0.28);
	}

	.pill-count {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		opacity: 0.85;
	}

	.filter-search-wrap {
		flex: 1;
		min-width: 220px;
		max-width: 340px;
	}

	.filter-search {
		width: 100%;
		padding: 0.52rem 0.95rem;
		border-radius: var(--radius-pill);
		background: rgba(14, 9, 22, 0.95);
		border: 1px solid rgba(255, 133, 179, 0.35);
		color: var(--text-primary);
		font-size: 0.84rem;
	}

	.filter-search::placeholder {
		color: var(--text-muted);
	}

	.filter-search:focus {
		outline: none;
		border-color: var(--pink-bright);
		box-shadow: 0 0 0 3px rgba(255, 77, 148, 0.18);
	}
</style>
