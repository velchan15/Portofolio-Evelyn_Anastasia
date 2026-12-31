import { browser } from '$app/environment';

let ctx: AudioContext | null = null;
let enabled = false;

export function isSfxEnabled(): boolean {
	return enabled;
}

export function setSfxEnabled(next: boolean): void {
	enabled = next;
	if (browser) {
		try {
			localStorage.setItem('ea_sfx', next ? '1' : '0');
		} catch {
			// ignore storage restrictions
		}
	}
	if (next) playTone(620, 0.055, 'sine', 0.03);
}

export function hydrateSfx(): boolean {
	if (!browser) return false;
	try {
		enabled = localStorage.getItem('ea_sfx') === '1';
	} catch {
		enabled = false;
	}
	return enabled;
}

export function playTone(
	freq = 520,
	duration = 0.045,
	type: OscillatorType = 'triangle',
	volume = 0.025
): void {
	if (!browser || !enabled) return;
	try {
		const AudioCtor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
		if (!AudioCtor) return;
		if (!ctx) ctx = new AudioCtor();
		if (ctx.state === 'suspended') {
			ctx.resume().catch(() => {});
		}
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = type;
		osc.frequency.setValueAtTime(freq, ctx.currentTime);
		gain.gain.setValueAtTime(volume, ctx.currentTime);
		gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start();
		osc.stop(ctx.currentTime + duration);
	} catch {
		// ignore audio block errors
	}
}
