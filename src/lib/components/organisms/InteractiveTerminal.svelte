<script lang="ts">
	import { tick } from 'svelte';
	import { CV_PDF_PATH } from '$lib/config';
	import { PROFILE } from '$lib/data/profile';
	import { sfx } from '$lib/audio';
	import {
		appState,
		openLightbox,
		setLanguage,
		triggerSakuraBurst
	} from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	interface TermEntry {
		id: number;
		kind: 'line' | 'cmd';
		text: string;
		cls?: string;
	}

	let outEl: HTMLDivElement | undefined = $state();
	let inputVal = $state('');
	let lineId = 2;
	let lines = $state<TermEntry[]>([
		{ id: 1, kind: 'line', text: 'System online. Type help to list commands.' },
		{ id: 2, kind: 'line', text: 'Tip: try lang id, lang en, matrix, or sakura.', cls: 'ok' }
	]);

	const t = $derived(uiFor(appState.lang).skills);
	const heroT = $derived(uiFor(appState.lang).hero);
	const quickChips = ['help', 'whoami', 'skills', 'projects', 'lang id', 'matrix', 'sakura'];

	async function scrollBottom() {
		await tick();
		if (outEl) outEl.scrollTop = outEl.scrollHeight;
	}

	async function runTerm(raw: string) {
		const cmd = raw.trim().toLowerCase();
		if (!cmd) return;
		sfx('tick');
		lines = [...lines, { id: ++lineId, kind: 'cmd', text: raw.trim() }];

		const out = (text: string, cls = '') => {
			lines = [...lines, { id: ++lineId, kind: 'line', text, cls }];
		};

		if (cmd === 'clear') {
			lines = [];
			return;
		} else if (cmd === 'help') {
			out(
				appState.lang === 'id'
					? 'Perintah: whoami | skills | projects | exp | certs | contact | cv | ping | lang [en|id] | matrix | sakura | clear'
					: 'Commands: whoami | skills | projects | exp | certs | contact | cv | ping | lang [en|id] | matrix | sakura | clear',
				'ok'
			);
		} else if (cmd === 'lang en' || cmd === 'lang id') {
			const target = cmd.split(' ')[1] as 'en' | 'id';
			setLanguage(target);
			out(target === 'id' ? 'Bahasa diubah ke Bahasa Indonesia.' : 'Language switched to English.', 'ok');
		} else if (cmd === 'lang') {
			out('Usage: lang en  OR  lang id');
		} else if (cmd === 'whoami') {
			out(
				appState.lang === 'id'
					? 'Evelyn Anastasia — Mahasiswi Sistem Telekomunikasi UPI (2023) | Bandung'
					: 'Evelyn Anastasia — Telecommunication System Student, UPI (2023) | Bandung'
			);
		} else if (cmd === 'skills') {
			out('ESP32 (96%) • Laravel/PHP (95%) • NetOps (95%) • Playwright/Puppeteer (92%) • ML/PyTorch (87%)');
		} else if (cmd === 'projects') {
			out('8 projects: Synthetic Monitoring, FlyRank ML, PLN 20kV, Sentiment NLP, PureStream IoT, Bahterra, Air Safe House, SPP');
		} else if (cmd === 'exp') {
			out('5 internships: Diskominfo Jabar • FlyRank AI • PT PLN UP3 Bandung • Gracia Tech • Cyberlabs');
		} else if (cmd === 'certs') {
			out('23 verified certs: 17 IT & Dev • 3 Language • 3 Webinars');
		} else if (cmd === 'contact') {
			out(`Email: ${PROFILE.email} | Phone: ${PROFILE.phone} | LinkedIn: ${PROFILE.linkedInHandle}`);
		} else if (cmd === 'cv') {
			openLightbox(CV_PDF_PATH, heroT.cvCaption);
			out('Opening CV preview...', 'ok');
		} else if (cmd === 'ping') {
			out('PONG from evelyn-node (2.4 GHz RF) — rtt 12ms ✓', 'ok');
			sfx('ping');
		} else if (cmd === 'sakura') {
			triggerSakuraBurst();
			out('Sakura petals deployed 🌸', 'ok');
		} else if (cmd === 'matrix') {
			out('01000101 01010110 01000101 01001100 01011001 01001110 // SIGNAL LOCKED', 'ok');
			sfx('ping');
		} else {
			out(
				appState.lang === 'id'
					? `Perintah tidak dikenali: ${cmd}. Ketik "help".`
					: `Unknown command: ${cmd}. Type "help".`,
				'err'
			);
		}
		await scrollBottom();
	}

	function handleKeyDown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			runTerm(inputVal);
			inputVal = '';
		}
	}
</script>

<div class="glass-card terminal-card">
	<div class="term-head">
		<div class="term-dots"><i></i><i></i><i></i><span>evelyn@upi:~$ interactive-shell</span></div>
		<span>{t.termHint}</span>
	</div>
	<div class="term-quick">
		{#each quickChips as qc (qc)}
			<button type="button" class="term-chip" onclick={() => runTerm(qc)}>
				{qc}
			</button>
		{/each}
	</div>
	<div class="term-out" id="term-out" bind:this={outEl}>
		{#each lines as ln (ln.id)}
			{#if ln.kind === 'cmd'}
				<div><span style="color:var(--pink);">evelyn@upi:~$</span> {ln.text}</div>
			{:else}
				<div class={ln.cls ?? ''}>{ln.text}</div>
			{/if}
		{/each}
	</div>
	<form
		class="term-input-row"
		onsubmit={(e) => {
			e.preventDefault();
			if (inputVal.trim()) {
				runTerm(inputVal);
				inputVal = '';
			}
		}}
	>
		<span style="color:var(--pink);">evelyn@upi:~$</span>
		<input
			id="term-input"
			type="text"
			autocomplete="off"
			placeholder={t.termPlaceholder}
			bind:value={inputVal}
			onkeydown={handleKeyDown}
		/>
	</form>
</div>
