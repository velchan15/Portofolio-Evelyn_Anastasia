<script lang="ts">
	import { i18n, ui } from '$lib/i18n.svelte';
	import { projects } from '$lib/data/projects';
	import { certificates } from '$lib/data/certificates';

	interface CommandItem {
		id: string;
		group: string;
		label: string;
		action: () => void;
	}

	interface Props {
		open: boolean;
		onClose: () => void;
		onJump: (id: string) => void;
		onOpenProject: (projectId: string) => void;
		onPreviewCv: () => void;
		onOpenCert: (href: string, title: string) => void;
	}

	let { open, onClose, onJump, onOpenProject, onPreviewCv, onOpenCert }: Props = $props();

	let query = $state('');
	let inputEl: HTMLInputElement | undefined = $state();

	const commands = $derived<CommandItem[]>([
		{ id: 'lang', group: 'Action', label: `Toggle Language (${i18n.lang === 'en' ? 'Switch to ID' : 'Switch to EN'})`, action: () => i18n.toggle() },
		{ id: 'cv', group: 'Action', label: 'Preview CV (PDF)', action: onPreviewCv },
		...['about', 'skills', 'projects', 'experience', 'org', 'certs', 'education', 'blog', 'contact'].map((sec) => ({
			id: `sec-${sec}`,
			group: 'Section',
			label: `Go to #${sec}`,
			action: () => onJump(sec)
		})),
		...projects.map((p) => ({
			id: `proj-${p.id}`,
			group: 'Project Lab',
			label: i18n.pick(p.title),
			action: () => onOpenProject(p.id)
		})),
		...certificates
			.filter((c) => !c.incompletePath)
			.slice(0, 12)
			.map((c) => ({
				id: `cert-${c.id}`,
				group: 'Certificate',
				label: `${c.title} — ${c.issuer}`,
				action: () => onOpenCert(c.href, `${c.title} — ${c.issuer}`)
			}))
	]);

	const filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return commands.slice(0, 14);
		return commands.filter(
			(c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
		);
	});

	$effect(() => {
		if (!open) {
			query = '';
			return;
		}
		setTimeout(() => inputEl?.focus(), 20);
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	});

	function execute(cmd: CommandItem) {
		onClose();
		cmd.action();
	}
</script>

{#if open}
	<div class="pal-backdrop" role="presentation" onclick={onClose}>
		<div class="pal-dialog" role="dialog" aria-modal="true" aria-label="Command Palette" onclick={(e) => e.stopPropagation()} onkeydown={() => {}} tabindex="-1">
			<input
				bind:this={inputEl}
				type="text"
				bind:value={query}
				placeholder={i18n.pick(ui.palette.placeholder)}
				class="pal-input"
			/>
			<div class="pal-list">
				{#each filtered as item (item.id)}
					<button type="button" class="pal-item" onclick={() => execute(item)}>
						<span class="pal-label">{item.label}</span>
						<span class="pal-group">{item.group}</span>
					</button>
				{:else}
					<div class="pal-empty">{i18n.pick(ui.palette.empty)}</div>
				{/each}
			</div>
		</div>
	</div>
{/if}

<style>
	.pal-backdrop {
		position: fixed;
		inset: 0;
		z-index: 130;
		background: rgba(5, 3, 9, 0.78);
		display: flex;
		align-items: flex-start;
		justify-content: center;
		padding: 12vh 1rem 1rem;
	}

	.pal-dialog {
		width: min(94vw, 560px);
		border-radius: 18px;
		background: #140c21;
		border: 1px solid var(--border-strong);
		box-shadow: 0 24px 64px rgba(0, 0, 0, 0.7);
		overflow: hidden;
	}

	.pal-input {
		width: 100%;
		padding: 0.95rem 1.15rem;
		background: #0d0816;
		border: none;
		border-bottom: 1px solid rgba(255, 77, 148, 0.25);
		color: #fff;
		font-size: 0.94rem;
		outline: none;
	}

	.pal-list {
		max-height: 360px;
		overflow-y: auto;
		padding: 0.45rem;
		display: flex;
		flex-direction: column;
		gap: 0.22rem;
	}

	.pal-item {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 0.75rem;
		text-align: left;
		padding: 0.62rem 0.85rem;
		border-radius: 10px;
		background: transparent;
		border: 1px solid transparent;
		color: var(--text-primary);
		font-size: 0.86rem;
	}

	.pal-item:hover {
		background: rgba(255, 77, 148, 0.16);
		border-color: rgba(255, 133, 179, 0.4);
	}

	.pal-group {
		font-family: var(--font-mono);
		font-size: 0.66rem;
		color: var(--pink-soft);
		white-space: nowrap;
	}

	.pal-empty {
		padding: 1.5rem;
		text-align: center;
		color: var(--text-muted);
		font-size: 0.85rem;
	}
</style>
