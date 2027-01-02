import type { SfxType } from './types';

let audioCtx: AudioContext | null = null;
let sfxEnabled = false;

export function setSfxState(next: boolean): void {
	sfxEnabled = next;
	if (next) sfx('ping');
}

export function getSfxState(): boolean {
	return sfxEnabled;
}

/**
 * Exact Web Audio API synthesizer matching index.html (ping / alarm / click / tick).
 */
export function sfx(type: SfxType = 'click'): void {
	if (!sfxEnabled || typeof window === 'undefined') return;
	try {
		const AudioCtor =
			window.AudioContext ||
			(window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
		if (!AudioCtor) return;
		if (!audioCtx) audioCtx = new AudioCtor();
		if (audioCtx.state === 'suspended') {
			audioCtx.resume().catch(() => {});
		}
		const o = audioCtx.createOscillator();
		const g = audioCtx.createGain();
		o.connect(g);
		g.connect(audioCtx.destination);
		const now = audioCtx.currentTime;
		if (type === 'ping') {
			o.type = 'sine';
			o.frequency.setValueAtTime(760, now);
			o.frequency.exponentialRampToValueAtTime(1180, now + 0.12);
			g.gain.setValueAtTime(0.06, now);
			g.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
			o.start(now);
			o.stop(now + 0.26);
		} else if (type === 'alarm') {
			o.type = 'sawtooth';
			o.frequency.setValueAtTime(220, now);
			g.gain.setValueAtTime(0.05, now);
			g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
			o.start(now);
			o.stop(now + 0.17);
		} else {
			o.type = 'triangle';
			o.frequency.setValueAtTime(type === 'click' ? 600 : 880, now);
			g.gain.setValueAtTime(0.035, now);
			g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
			o.start(now);
			o.stop(now + 0.05);
		}
	} catch {
		// Ignore Web Audio blocks or unsupported browsers
	}
}
