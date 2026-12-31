<script lang="ts">
	import { i18n, ui } from '$lib/i18n.svelte';
	import { projects } from '$lib/data/projects';
	import { profile } from '$lib/data/profile';
	import { playTone } from '$lib/audio';

	interface Line {
		type: 'cmd' | 'out';
		text: string;
	}

	interface Props {
		onJump: (sectionId: string) => void;
		onOpenProject: (projectId: string) => void;
	}

	let { onJump, onOpenProject }: Props = $props();

	let input = $state('');
	let history = $state<Line[]>([
		{ type: 'out', text: 'Evelyn Anastasia Interactive CLI — ready.' },
		{ type: 'out', text: 'Type "help" to see available commands.' }
	]);

	function runCommand(e: SubmitEvent) {
		e.preventDefault();
		const raw = input.trim();
		if (!raw) return;
		playTone(640, 0.035, 'square', 0.015);
		const parts = raw.toLowerCase().split(/\s+/);
		const cmd = parts[0];
		const arg = parts.slice(1).join(' ');

		const next: Line[] = [...history, { type: 'cmd', text: `$ ${raw}` }];

		if (cmd === 'help') {
			next.push({
				type: 'out',
				text: 'Commands: whoami | projects | open <id> | certs | skills | contact | lang en|id | clear'
			});
		} else if (cmd === 'whoami') {
			next.push({
				type: 'out',
				text: `${profile.name} — ${profile.program}, ${profile.universityId} (${profile.location})`
			});
		} else if (cmd === 'projects') {
			next.push({
				type: 'out',
				text: projects.map((p, i) => `${i + 1}. ${p.id} — ${p.badge}`).join(' | ')
			});
		} else if (cmd === 'open') {
			if (['about', 'skills', 'projects', 'experience', 'org', 'certs', 'education', 'blog', 'contact'].includes(arg)) {
				onJump(arg);
				next.push({ type: 'out', text: `Jumping to #${arg}...` });
			} else {
				const found = projects.find((p) => p.id.includes(arg));
				if (found && arg) {
					onOpenProject(found.id);
					next.push({ type: 'out', text: `Launching lab: ${i18n.pick(found.title)}` });
				} else {
					next.push({ type: 'out', text: 'Usage: open <section> OR open <project-id> (e.g. open purestream)' });
				}
			}
		} else if (cmd === 'certs') {
			onJump('certs');
			next.push({ type: 'out', text: 'Opening Certificates Vault (23 entries)...' });
		} else if (cmd === 'skills') {
			next.push({ type: 'out', text: 'ESP32, Arduino, Playwright, Puppeteer, Node.js, Laravel, Python, PyTorch, Looker Studio, PostgreSQL' });
		} else if (cmd === 'contact') {
			next.push({ type: 'out', text: `Email: ${profile.email} | Phone: ${profile.phone}` });
		} else if (cmd === 'lang') {
			if (arg === 'id' || arg === 'en') {
				i18n.set(arg);
				next.push({ type: 'out', text: `Language switched to ${arg.toUpperCase()}.` });
			} else {
				i18n.toggle();
				next.push({ type: 'out', text: `Language toggled to ${i18n.lang.toUpperCase()}.` });
			}
		} else if (cmd === 'clear') {
			history = [{ type: 'out', text: 'Terminal cleared. Type "help".' }];
			input = '';
			return;
		} else {
			next.push({ type: 'out', text: `Unknown command: "${cmd}". Type "help".` });
		}

		history = next.slice(-14);
		input = '';
	}
</script>

<div class="terminal">
	<div class="term-bar">
		<div class="dots">
			<span class="dot r"></span>
			<span class="dot y"></span>
			<span class="dot g"></span>
		</div>
		<span class="term-title">velchan@upi:~/portfolio — {i18n.pick(ui.skills.terminalKicker)}</span>
	</div>

	<div class="term-body" role="log" aria-live="polite">
		{#each history as line}
			<div class="term-line {line.type}">{line.text}</div>
		{/each}
	</div>

	<form class="term-input-row" onsubmit={runCommand}>
		<span class="prompt">$</span>
		<input
			type="text"
			bind:value={input}
			placeholder={i18n.pick(ui.skills.terminalHint)}
			class="term-input"
			aria-label="Interactive terminal command"
		/>
		<button type="submit" class="run-btn">Run</button>
	</form>
</div>

<style>
	.terminal {
		margin-top: 1.25rem;
		border-radius: var(--radius-lg);
		overflow: hidden;
		background: #0a060f;
		border: 1px solid rgba(255, 133, 179, 0.34);
		box-shadow: var(--shadow-card);
	}

	.term-bar {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		padding: 0.62rem 1rem;
		background: #170e24;
		border-bottom: 1px solid rgba(255, 77, 148, 0.22);
	}

	.dots {
		display: flex;
		gap: 0.38rem;
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
	}

	.r { background: #ff4d94; }
	.y { background: #ff99c2; }
	.g { background: #ffd1e3; }

	.term-title {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--text-secondary);
	}

	.term-body {
		padding: 0.9rem 1rem;
		min-height: 112px;
		max-height: 190px;
		overflow-y: auto;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		display: flex;
		flex-direction: column;
		gap: 0.32rem;
	}

	.term-line.cmd {
		color: var(--pink-soft);
	}

	.term-line.out {
		color: var(--text-secondary);
		word-break: break-word;
	}

	.term-input-row {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.55rem 0.9rem;
		border-top: 1px solid rgba(255, 77, 148, 0.18);
		background: #110a1a;
	}

	.prompt {
		font-family: var(--font-mono);
		color: var(--pink-bright);
		font-weight: 700;
	}

	.term-input {
		flex: 1;
		background: transparent;
		border: none;
		color: #ffffff;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		outline: none;
	}

	.term-input::placeholder {
		color: var(--text-muted);
	}

	.run-btn {
		padding: 0.28rem 0.75rem;
		border-radius: var(--radius-pill);
		background: rgba(255, 77, 148, 0.22);
		border: 1px solid rgba(255, 133, 179, 0.45);
		color: var(--pink-blush);
		font-family: var(--font-mono);
		font-size: 0.72rem;
		font-weight: 600;
	}

	.run-btn:hover {
		background: var(--pink-bright);
		color: #fff;
	}
</style>
