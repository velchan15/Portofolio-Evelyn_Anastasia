<script lang="ts">
	import { PROJECTS } from '$lib/data/projects';
	import { sfx } from '$lib/audio';
	import { appState, closeProjectDrawer } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).projects);
	const proj = $derived(appState.drawerIdx !== null ? (PROJECTS[appState.drawerIdx] ?? null) : null);

	// Diskominfo synthetic monitoring simulator state
	let diskStatus = $state<'200' | '502' | 'timeout' | null>(null);

	// FlyRank AI simulator state
	let frLen = $state(68);
	let frEng = $state(74);
	const frScore = $derived(Math.round(frLen * 0.42 + frEng * 0.58));

	// PLN 20kV outage simulator state
	let plnYear = $state<'all' | '2023' | '2024' | '2025'>('all');
	const plnData: Record<'all' | '2023' | '2024' | '2025', { xlpe: number; pilc: number; risk: number }> = {
		all: { xlpe: 88.3, pilc: 11.7, risk: 4.8 },
		'2023': { xlpe: 84.1, pilc: 15.9, risk: 6.2 },
		'2024': { xlpe: 86.7, pilc: 13.3, risk: 5.1 },
		'2025': { xlpe: 88.3, pilc: 11.7, risk: 3.9 }
	};

	// Sentiment NLP simulator state
	let sentInput = $state('');
	const posWords = ['good', 'great', 'bagus', 'keren', 'mantap', 'helpful', 'awesome', 'love', 'baik', 'hebat'];
	const negWords = ['bad', 'buruk', 'jelek', 'error', 'rusak', 'slow', 'lambat', 'worst', 'kecewa', 'gagal'];
	const sentResult = $derived.by(() => {
		const tokens = sentInput.toLowerCase().split(/\W+/).filter(Boolean);
		let sc = 0;
		tokens.forEach((w) => {
			if (posWords.includes(w)) sc += 1;
			if (negWords.includes(w)) sc -= 1;
		});
		return { empty: tokens.length === 0, score: sc };
	});

	// PureStream IoT simulator state
	let psTemp = $state(27);
	let psPh = $state(7.1);
	let psTurb = $state(2.0);
	const psBad = $derived(psPh < 6.5 || psPh > 8.5 || psTurb > 5);

	// Bahterra simulator state
	let bhRole = $state<'admin' | 'student'>('admin');

	// Air Safe House simulator state
	let ashPpm = $state(180);
	const ashDanger = $derived(ashPpm >= 500);
	const ashWarn = $derived(ashPpm >= 300 && ashPpm < 500);

	// SPP simulator state
	let sppMonths = $state(0);

	// Reset Diskominfo transient state when project changes
	$effect(() => {
		if (proj?.id === 'diskominfo') {
			diskStatus = null;
		}
	});

	function handleSimAir(e: Event) {
		const val = Number((e.currentTarget as HTMLInputElement).value);
		ashPpm = val;
		if (val >= 500) sfx('alarm');
	}

	function handleClose() {
		closeProjectDrawer();
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="drawer-backdrop"
	class:open={proj !== null}
	id="drawer-backdrop"
	onclick={handleClose}
></div>

<aside
	class="drawer-panel"
	class:open={proj !== null}
	id="drawer-panel"
	aria-label="Project Interactive Lab"
>
	<div class="drawer-head">
		<span class="card-kicker" id="drawer-kicker">{t.drawerKicker}</span>
		<button type="button" class="mini-btn" onclick={handleClose} aria-label="Close drawer">
			✕ ESC
		</button>
	</div>

	<div class="drawer-body" id="drawer-body">
		{#if proj}
			<div style="display:flex;gap:8px;flex-wrap:wrap;">
				<span class="proj-period">{proj.period[appState.lang]}</span>
				<span class="proj-badge">{proj.badge[appState.lang]}</span>
			</div>
			<h2>{proj.title[appState.lang]}</h2>
			<div class="proj-org" style="margin-top:4px;">{proj.org}</div>
			<p style="font-size:13.5px;color:var(--text-soft);line-height:1.7;margin-top:12px;">
				{proj.desc[appState.lang]}
			</p>

			{#if proj.sim === 'diskominfo'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>Dual-Browser Probe Simulator</span>
						<span>Playwright / Puppeteer</span>
					</div>
					<div class="sim-row">
						<button type="button" class="mini-btn" onclick={() => { diskStatus = '200'; sfx('ping'); }}>
							Simulate 200 OK
						</button>
						<button type="button" class="mini-btn" onclick={() => { diskStatus = '502'; sfx('alarm'); }}>
							Simulate 502 Down
						</button>
						<button type="button" class="mini-btn" onclick={() => { diskStatus = 'timeout'; sfx('alarm'); }}>
							Simulate Timeout
						</button>
					</div>
					<div style="margin-top:12px;font-family:var(--font-mono);font-size:11.5px;color:var(--text-soft);">
						{#if diskStatus === '200'}
							<span style="color:var(--mint);">[OK] Playwright: 214ms | Puppeteer: 238ms • All checks passed</span>
						{:else if diskStatus === '502'}
							<span style="color:var(--danger);">[ALERT] HTTP 502 Bad Gateway detected by dual-engine probe!</span>
						{:else if diskStatus === 'timeout'}
							<span style="color:var(--warn);">[WARN] Request exceeded 15,000ms threshold!</span>
						{:else}
							{appState.lang === 'id' ? 'Klik tombol untuk mensimulasikan probe monitoring:' : 'Click a button to run a synthetic check:'}
						{/if}
					</div>
					{#if diskStatus === '502' || diskStatus === 'timeout'}
						<div class="wa-bubble" style="display:block;">
							<strong>🚨 APTIKA ALERT • Baileys Bot</strong><br />
							{#if diskStatus === '502'}
								Target: layanan.jabarprov.go.id<br />Status: 502 Bad Gateway • Action required
							{:else}
								Target: portal.jabarprov.go.id<br />Status: Timeout &gt;15s • Escalating to on-call
							{/if}
						</div>
					{/if}
				</div>

			{:else if proj.sim === 'flyrank'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>ML Feature Scoring Preview</span>
						<span>Illustrative Model</span>
					</div>
					<label class="sim-label" for="fr-len">
						{appState.lang === 'id' ? 'Skor Kedalaman Konten' : 'Content Depth Score'}:
						<strong style="color:var(--pink);">{frLen}</strong>
					</label>
					<input id="fr-len" class="sim-slider" type="range" min="10" max="100" bind:value={frLen} />
					<label class="sim-label" for="fr-eng">
						{appState.lang === 'id' ? 'Sinyal Interaksi' : 'Engagement Signal'}:
						<strong style="color:var(--pink);">{frEng}</strong>
					</label>
					<input id="fr-eng" class="sim-slider" type="range" min="10" max="100" bind:value={frEng} />
					<div class="sim-metrics">
						<div class="sim-metric">
							<span class="k">{appState.lang === 'id' ? 'Skor Prediksi' : 'Predicted Score'}</span>
							<span class="v">{frScore}%</span>
						</div>
						<div class="sim-metric">
							<span class="k">{appState.lang === 'id' ? 'Kelas' : 'Class'}</span>
							<span class="v" style="color:{frScore >= 70 ? 'var(--mint)' : frScore >= 45 ? 'var(--warn)' : 'var(--danger)'};">
								{frScore >= 70
									? appState.lang === 'id' ? 'Tinggi' : 'High'
									: frScore >= 45
										? appState.lang === 'id' ? 'Sedang' : 'Medium'
										: appState.lang === 'id' ? 'Rendah' : 'Low'}
							</span>
						</div>
					</div>
				</div>

			{:else if proj.sim === 'pln'}
				{@const d = plnData[plnYear]}
				<div class="sim-panel">
					<div class="sim-title">
						<span>20kV Cable Segment Filter</span>
						<span>UP3 Bandung</span>
					</div>
					<div class="sim-row">
						{#each (['all', '2023', '2024', '2025'] as const) as yr (yr)}
							<button type="button" class="mini-btn" onclick={() => { plnYear = yr; sfx('tick'); }}>
								{yr === 'all' ? '2023–2025' : yr}
							</button>
						{/each}
					</div>
					<div class="sim-metrics" style="margin-top:12px;">
						<div class="sim-metric">
							<span class="k">XLPE Share</span>
							<span class="v">{d.xlpe}%</span>
						</div>
						<div class="sim-metric">
							<span class="k">Critical Est.</span>
							<span class="v">{d.risk}%</span>
						</div>
					</div>
					<div style="margin-top:10px;">
						<div class="skill-track" style="height:10px;">
							<div class="skill-fill" style="width:{d.xlpe}%;"></div>
						</div>
						<div style="font-family:var(--font-mono);font-size:10px;color:var(--muted);margin-top:5px;">
							XLPE {d.xlpe}% vs PILC/Other {d.pilc}% (real 2023–2025 dominant share: 88.3%)
						</div>
					</div>
				</div>

			{:else if proj.sim === 'sentiment'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>Live Lexicon Analyzer</span>
						<span>EN / ID</span>
					</div>
					<input
						class="form-input"
						style="width:100%;"
						placeholder={appState.lang === 'id' ? 'Ketik komentar YouTube...' : 'Type a YouTube comment...'}
						bind:value={sentInput}
					/>
					<div class="sim-metrics">
						<div class="sim-metric">
							<span class="k">Label</span>
							<span
								class="v"
								style="color:{sentResult.empty ? 'var(--text)' : sentResult.score > 0 ? 'var(--mint)' : sentResult.score < 0 ? 'var(--danger)' : 'var(--warn)'};"
							>
								{#if sentResult.empty}
									Neutral
								{:else if sentResult.score > 0}
									Positive
								{:else if sentResult.score < 0}
									Negative
								{:else}
									Neutral
								{/if}
							</span>
						</div>
						<div class="sim-metric">
							<span class="k">Polarity</span>
							<span class="v">{sentResult.score > 0 ? `+${sentResult.score}` : sentResult.score}</span>
						</div>
					</div>
				</div>

			{:else if proj.sim === 'purestream'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>ESP32 Telemetry Simulator</span>
						<span>Blynk IoT</span>
					</div>
					<label class="sim-label" for="ps-temp">
						DS18B20 Temp: <strong style="color:var(--pink);">{psTemp}°C</strong>
					</label>
					<input id="ps-temp" class="sim-slider" type="range" min="15" max="45" bind:value={psTemp} />
					<label class="sim-label" for="ps-ph">
						pH-4502C: <strong style="color:var(--pink);">{psPh.toFixed(1)}</strong>
					</label>
					<input id="ps-ph" class="sim-slider" type="range" min="3" max="11" step="0.1" bind:value={psPh} />
					<label class="sim-label" for="ps-turb">
						Turbidity: <strong style="color:var(--pink);">{psTurb.toFixed(1)} NTU</strong>
					</label>
					<input id="ps-turb" class="sim-slider" type="range" min="0" max="15" step="0.5" bind:value={psTurb} />
					<div class="lcd-mock" style="color:{psBad ? 'var(--danger)' : 'var(--mint)'};border-color:{psBad ? 'var(--danger)' : 'rgba(56,217,169,0.4)'};">
						{#if psBad}
							ALERT: UNSAFE WATER
						{:else}
							STATUS: SAFE / DRINKABLE
						{/if}
					</div>
				</div>

			{:else if proj.sim === 'bahterra'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>Role Access Matrix</span>
						<span>Node.js + PostgreSQL</span>
					</div>
					<div class="sim-row">
						<button type="button" class="mini-btn" onclick={() => { bhRole = 'admin'; sfx('click'); }}>Admin View</button>
						<button type="button" class="mini-btn" onclick={() => { bhRole = 'student'; sfx('click'); }}>Student View</button>
					</div>
					<div style="margin-top:10px;font-family:var(--font-mono);font-size:11.5px;color:var(--text-soft);">
						{#if bhRole === 'admin'}
							• Manage Class Roster (CRUD)<br />• Approve Schedules &amp; Announcements<br />• Export PostgreSQL Reports
						{:else}
							• View Schedule &amp; Deadlines<br />• Access Class Announcements<br />• Submit Notes &amp; Queries
						{/if}
					</div>
				</div>

			{:else if proj.sim === 'airsafe'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>MQ-135 Gas Leak Simulator</span>
						<span>Arduino</span>
					</div>
					<label class="sim-label" for="ash-ppm">
						Gas Concentration: <strong style="color:var(--pink);">{ashPpm} ppm</strong>
					</label>
					<input
						id="ash-ppm"
						class="sim-slider"
						type="range"
						min="50"
						max="900"
						value={ashPpm}
						oninput={handleSimAir}
					/>
					<div
						class="lcd-mock"
						style="color:{ashDanger ? 'var(--danger)' : ashWarn ? 'var(--warn)' : 'var(--mint)'};border-color:{ashDanger ? 'var(--danger)' : ashWarn ? 'var(--warn)' : 'rgba(56,217,169,0.4)'};"
					>
						{#if ashDanger}
							DANGER! BUZZER ON • {ashPpm} ppm
						{:else if ashWarn}
							WARN: VENTILATE • {ashPpm} ppm
						{:else}
							AIR SAFE • {ashPpm} ppm
						{/if}
					</div>
				</div>

			{:else if proj.sim === 'spp'}
				<div class="sim-panel">
					<div class="sim-title">
						<span>SPP Ledger Simulator</span>
						<span>Laravel + MySQL</span>
					</div>
					<label class="sim-label" for="spp-m">
						Unpaid Months: <strong style="color:var(--pink);">{sppMonths}</strong>
					</label>
					<input id="spp-m" class="sim-slider" type="range" min="0" max="12" bind:value={sppMonths} />
					<div class="sim-metrics">
						<div class="sim-metric">
							<span class="k">Status</span>
							<span class="v" style="color:{sppMonths === 0 ? 'var(--mint)' : 'var(--warn)'};">
								{sppMonths === 0 ? 'Paid Off' : 'Pending'}
							</span>
						</div>
						<div class="sim-metric">
							<span class="k">Arrears (est.)</span>
							<span class="v">Rp {(sppMonths * 350000).toLocaleString('id-ID')}</span>
						</div>
					</div>
				</div>
			{/if}
		{/if}
	</div>
</aside>
