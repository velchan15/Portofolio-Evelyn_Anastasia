<script lang="ts">
	import { onMount } from 'svelte';
	import SectionHeader from '$lib/components/atoms/SectionHeader.svelte';
	import { PROFILE } from '$lib/data/profile';
	import { isFirebaseConfigured, submitContactMessage } from '$lib/firebase';
	import { sfx } from '$lib/audio';
	import { appState, copyValue, showToast } from '$lib/state.svelte';
	import { uiFor } from '$lib/i18n.svelte';

	const t = $derived(uiFor(appState.lang).contact);

	let name = $state('');
	let email = $state('');
	let subject = $state('');
	let message = $state('');
	let sending = $state(false);
	let statusText = $state('');
	let statusColor = $state('var(--blossom)');

	async function sendMsg() {
		const n = name.trim();
		const e = email.trim();
		const s = subject.trim();
		const m = message.trim();
		if (!n || !e || !m) {
			statusText = t.missingErr;
			statusColor = '#ff6b9d';
			sfx('alarm');
			return;
		}
		sending = true;
		statusText = '';
		if (isFirebaseConfigured()) {
			const ok = await submitContactMessage({ name: n, email: e, subject: s, message: m });
			sending = false;
			if (ok) {
				statusText = t.savedOk;
				statusColor = '#6ee7b7';
				name = '';
				email = '';
				subject = '';
				message = '';
				sfx('ping');
				showToast(t.savedOk);
				return;
			}
		}
		sending = false;
		statusText = t.previewOk;
		statusColor = '#6ee7b7';
		sfx('ping');
		showToast(t.previewToast);
	}

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		sendMsg();
	}

	onMount(() => {
		window.sendMsg = sendMsg;
	});
</script>

<section id="contact" class="section-block">
	<SectionHeader
		eyebrow={t.eyebrow}
		titlePre={t.titlePre}
		titleAccent={t.titleAccent}
		titlePost={t.titlePost}
		subtitle={t.subtitle}
	/>

	<div class="two-col-equal">
		<div class="glass-card">
			<div class="card-kicker">{t.directKicker}</div>
			<div class="mini-row">
				<span>{t.phone}</span>
				<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
					<strong>{PROFILE.phone}</strong>
					<button
						type="button"
						class="btn-sm-outline"
						style="padding:3px 8px;font-size:10px;"
						onclick={() => copyValue(PROFILE.phone)}
						data-cursor="COPY"
					>
						{t.copyBtn}
					</button>
				</div>
			</div>
			<div class="mini-row">
				<span>{t.email}</span>
				<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
					<a href="mailto:{PROFILE.email}">{PROFILE.email}</a>
					<button
						type="button"
						class="btn-sm-outline"
						style="padding:3px 8px;font-size:10px;"
						onclick={() => copyValue(PROFILE.email)}
						data-cursor="COPY"
					>
						{t.copyBtn}
					</button>
				</div>
			</div>
			<div class="mini-row">
				<span>{t.linkedin}</span>
				<a href={PROFILE.linkedInUrl} target="_blank" rel="noreferrer">{PROFILE.linkedInHandle}</a>
			</div>
			<div class="mini-row">
				<span>{t.location}</span>
				<strong>{PROFILE.location}</strong>
			</div>

			<div style="margin-top:1.5rem;">
				<div class="card-kicker">{t.availKicker}</div>
				<div class="tag-cloud">
					{#each t.availTags as tag (tag)}
						<span class="pill-tag">{tag}</span>
					{/each}
				</div>
			</div>
		</div>

		<form class="glass-card" onsubmit={handleSubmit}>
			<div class="card-kicker">{t.formKicker}</div>
			<div class="form-group">
				<label class="form-label" for="c-name">{t.nameLabel}</label>
				<input id="c-name" class="form-input" type="text" placeholder={t.namePh} bind:value={name} />
			</div>
			<div class="form-group">
				<label class="form-label" for="c-email">{t.emailLabel}</label>
				<input id="c-email" class="form-input" type="email" placeholder={t.emailPh} bind:value={email} />
			</div>
			<div class="form-group">
				<label class="form-label" for="c-subject">{t.subjectLabel}</label>
				<input id="c-subject" class="form-input" type="text" placeholder={t.subjectPh} bind:value={subject} />
			</div>
			<div class="form-group">
				<label class="form-label" for="c-message">{t.messageLabel}</label>
				<textarea id="c-message" class="form-textarea" placeholder={t.messagePh} bind:value={message}></textarea>
			</div>
			<button type="submit" id="c-btn" class="btn-primary" style="width:100%;" disabled={sending} data-cursor="OPEN">
				{sending ? t.sendingBtn : t.sendBtn}
			</button>
			<div id="c-status" class="form-status" style="color:{statusColor};">{statusText}</div>
		</form>
	</div>
</section>
