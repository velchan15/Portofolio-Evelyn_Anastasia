<script lang="ts">
	let { label, active = false, class: extraClass = '' }: { label: string; active?: boolean; class?: string } = $props();
</script>

<span class="pill-tag {extraClass}{active ? ' active' : ''}">{label}</span>
