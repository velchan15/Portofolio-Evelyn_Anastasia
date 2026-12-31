<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { isFirebaseConfigured, submitContactMessage } from '$lib/firebase';
	import { i18n, ui } from '$lib/i18n.svelte';
	import SectionHeader from '../atoms/SectionHeader.svelte';
	import GlassCard from '../atoms/GlassCard.svelte';
	import Input from '../atoms/Input.svelte';
	import Button from '../atoms/Button.svelte';
	import PillTag from '../atoms/PillTag.svelte';
	import MiniRow from '../molecules/MiniRow.svelte';

	let name = $state('');
	let email = $state('');
	let subject = $state('');
	let message = $state('');
	let sending = $state(false);
	let statusText = $state('');
	let statusOk = $state(true);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		if (!name.trim() || !email.trim() || !message.trim()) {
			statusOk = false;
			statusText = i18n.pick(ui.contact.requiredErr);
			return;
		}

		sending = true;
		statusText = '';

		if (isFirebaseConfigured()) {
			const ok = await submitContactMessage({
				name: name.trim(),
				email: email.trim(),
				subject: subject.trim() || 'Portfolio Inquiry',
				message: message.trim()
			});
			sending = false;
			if (ok) {
				statusOk = true;
				statusText = i18n.pick(ui.contact.sentOk);
				name = '';
				email = '';
				subject = '';
				message = '';
				return;
			}
		}

		// Graceful fallback via mailto if Firestore env isn't set
		sending = false;
		statusOk = true;
		statusText = i18n.pick(ui.contact.sentMailto);
		const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent(
			subject.trim() || `Hello from ${name.trim()}`
		)}&body=${encodeURIComponent(`${message.trim()}\n\n— ${name.trim()} (${email.trim()})`)}`;
		window.location.href = mailHref;
	}
</script>

<SectionHeader
	prefix={i18n.pick(ui.contact.titlePrefix)}
	accent={i18n.pick(ui.contact.titleAccent)}
	subtitle={i18n.pick(ui.contact.subtitle)}
/>

<div class="contact-grid">
	<GlassCard class="contact-card">
		<div>
			<div class="card-kicker">{i18n.pick(ui.contact.directKicker)}</div>
			<MiniRow label={i18n.pick(ui.contact.phone)} value={profile.phone} href="tel:+62895110061066" />
			<MiniRow label={i18n.pick(ui.contact.email)} value={profile.email} href="mailto:{profile.email}" />
			<MiniRow
				label="LinkedIn"
				value="anstevelynnn"
				href="https://www.linkedin.com/in/anstevelynnn/"
				external
			/>
			<MiniRow
				label="GitHub"
				value="velchan15"
				href="https://www.github.com/velchan15/"
				external
			/>
			<MiniRow label={i18n.pick(ui.contact.location)} value={profile.location} />
		</div>

		<div style="margin-top:1.5rem">
			<div class="card-kicker">{i18n.pick(ui.contact.availKicker)}</div>
			<div class="tag-cloud">
				{#each profile.availability as a}
					<PillTag>{a}</PillTag>
				{/each}
			</div>
		</div>
	</GlassCard>

	<GlassCard>
		<form class="form-stack" onsubmit={handleSubmit} novalidate>
			<div class="card-kicker" style="margin-bottom:0">{i18n.pick(ui.contact.formKicker)}</div>
			<Input id="c-name" label={i18n.pick(ui.contact.nameLabel)} placeholder={i18n.pick(ui.contact.namePh)} bind:value={name} required />
			<Input id="c-email" type="email" label="Email" placeholder={i18n.pick(ui.contact.emailPh)} bind:value={email} required />
			<Input id="c-subject" label={i18n.pick(ui.contact.subjectLabel)} placeholder={i18n.pick(ui.contact.subjectPh)} bind:value={subject} />
			<Input id="c-message" type="textarea" label={i18n.pick(ui.contact.msgLabel)} placeholder={i18n.pick(ui.contact.msgPh)} bind:value={message} required />

			<Button type="submit" variant="primary" fullWidth disabled={sending}>
				{sending ? i18n.pick(ui.contact.sending) : i18n.pick(ui.contact.sendBtn)}
			</Button>

			{#if statusText}
				<p class="form-status" class:err={!statusOk} role="status">{statusText}</p>
			{/if}
		</form>
	</GlassCard>
</div>

<style>
	.contact-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	:global(.contact-card) {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.form-stack {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.form-status {
		font-size: 0.82rem;
		font-family: var(--font-mono);
		color: #ffd1e3;
		text-align: center;
	}

	.form-status.err {
		color: #ff6b9e;
	}

	@media (max-width: 840px) {
		.contact-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
