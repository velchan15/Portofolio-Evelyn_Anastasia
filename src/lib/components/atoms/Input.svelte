<script lang="ts">
	interface Props {
		id: string;
		label?: string;
		type?: 'text' | 'email' | 'search' | 'textarea';
		placeholder?: string;
		value?: string;
		rows?: number;
		required?: boolean;
		oninput?: (e: Event) => void;
	}

	let {
		id,
		label,
		type = 'text',
		placeholder = '',
		value = $bindable(''),
		rows = 4,
		required = false,
		oninput
	}: Props = $props();
</script>

<div class="field">
	{#if label}
		<label class="field-label" for={id}>{label}</label>
	{/if}
	{#if type === 'textarea'}
		<textarea {id} {rows} {placeholder} {required} bind:value {oninput} class="field-control"></textarea>
	{:else}
		<input {id} {type} {placeholder} {required} bind:value {oninput} class="field-control" />
	{/if}
</div>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.field-label {
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--pink-soft);
	}

	.field-control {
		width: 100%;
		padding: 0.72rem 0.92rem;
		border-radius: var(--radius-sm);
		background: rgba(11, 7, 17, 0.92);
		border: 1px solid rgba(255, 133, 179, 0.3);
		color: var(--text-primary);
		font-size: 0.92rem;
		transition: border-color 0.18s ease, box-shadow 0.18s ease;
	}

	.field-control::placeholder {
		color: var(--text-muted);
	}

	.field-control:focus {
		outline: none;
		border-color: var(--pink-bright);
		box-shadow: 0 0 0 3px rgba(255, 77, 148, 0.18);
	}

	textarea.field-control {
		resize: vertical;
		min-height: 112px;
	}
</style>
