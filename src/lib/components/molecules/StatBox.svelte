<script lang="ts">
	interface Props {
		value: string;
		label: string;
	}

	let { value, label }: Props = $props();
</script>

<div class="stat-box">
	<span class="stat-num">{value}</span>
	<span class="stat-label">{label}</span>
</div>

<style>
	.stat-box {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 0.7rem 0.5rem;
		border-radius: var(--radius-sm);
		background: rgba(255, 77, 148, 0.08);
		border: 1px solid rgba(255, 133, 179, 0.24);
		text-align: center;
	}

	.stat-num {
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 800;
		color: var(--pink-bright);
		line-height: 1.1;
	}

	.stat-label {
		font-size: 0.72rem;
		color: var(--text-secondary);
		margin-top: 0.2rem;
	}
</style>
