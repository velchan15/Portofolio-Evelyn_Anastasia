<script lang="ts">
	interface Props {
		name: string;
		level: number;
		visible?: boolean;
	}

	let { name, level, visible = true }: Props = $props();
</script>

<div class="skill-row">
	<div class="skill-top">
		<span class="skill-name">{name}</span>
		<span class="skill-pct">{level}%</span>
	</div>
	<div class="skill-track" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={name}>
		<div class="skill-fill" style="width: {visible ? level : 0}%"></div>
	</div>
</div>

<style>
	.skill-row + .skill-row {
		margin-top: 0.85rem;
	}

	.skill-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.6rem;
		font-size: 0.84rem;
		margin-bottom: 0.32rem;
	}

	.skill-name {
		color: var(--text-primary);
		font-weight: 500;
	}

	.skill-pct {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		color: var(--pink-soft);
	}

	.skill-track {
		height: 7px;
		border-radius: var(--radius-pill);
		background: rgba(255, 255, 255, 0.08);
		overflow: hidden;
	}

	.skill-fill {
		height: 100%;
		border-radius: var(--radius-pill);
		background: linear-gradient(90deg, var(--pink-core), var(--pink-bright), var(--pink-blush));
		transition: width 0.65s cubic-bezier(0.22, 1, 0.36, 1);
	}
</style>
