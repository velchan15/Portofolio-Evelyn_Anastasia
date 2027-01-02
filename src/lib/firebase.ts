import { browser } from '$app/environment';
import type { BlogPost } from './types';

// Exact Firebase client configuration from the main HTML branch (public web app config)
const DEFAULT_FIREBASE_CONFIG = {
	apiKey: 'AIzaSyDlg97RpRHNLFslcyNr1ObDOjFmipqSe3o',
	authDomain: 'anstevelynnn.firebaseapp.com',
	projectId: 'anstevelynnn',
	storageBucket: 'anstevelynnn.firebasestorage.app',
	messagingSenderId: '506625072031',
	appId: '1:506625072031:web:95fbf9b97bb0225965fbaa'
};

function readFirebaseConfig() {
	return {
		apiKey:
			(import.meta.env.VITE_FIREBASE_API_KEY as string | undefined) ||
			DEFAULT_FIREBASE_CONFIG.apiKey,
		authDomain:
			(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) ||
			DEFAULT_FIREBASE_CONFIG.authDomain,
		projectId:
			(import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined) ||
			DEFAULT_FIREBASE_CONFIG.projectId,
		storageBucket:
			(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined) ||
			DEFAULT_FIREBASE_CONFIG.storageBucket,
		messagingSenderId:
			(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined) ||
			DEFAULT_FIREBASE_CONFIG.messagingSenderId,
		appId:
			(import.meta.env.VITE_FIREBASE_APP_ID as string | undefined) ||
			DEFAULT_FIREBASE_CONFIG.appId
	};
}

export function isFirebaseConfigured(): boolean {
	const cfg = readFirebaseConfig();
	return Boolean(cfg.apiKey && cfg.projectId && cfg.appId);
}

let dbPromise: Promise<import('firebase/firestore').Firestore | null> | null = null;

async function getDb() {
	if (!browser || !isFirebaseConfigured()) return null;
	if (!dbPromise) {
		dbPromise = (async () => {
			const [{ initializeApp, getApps }, { initializeFirestore, getFirestore }] =
				await Promise.all([import('firebase/app'), import('firebase/firestore')]);
			const existing = getApps();
			if (existing.length) {
				return getFirestore(existing[0]);
			}
			const app = initializeApp(readFirebaseConfig());
			try {
				return initializeFirestore(app, {
					experimentalForceLongPolling: true
				});
			} catch {
				return getFirestore(app);
			}
		})().catch(() => null);
	}
	return dbPromise;
}

/* ── 1. VISITOR COUNTER (matches original firebase.js: analytics/visitors.total) ── */
export async function incrementVisitorCount(): Promise<number | null> {
	const db = await getDb();
	if (!db) return null;
	try {
		const { doc, getDoc, setDoc, updateDoc, increment, serverTimestamp } = await import(
			'firebase/firestore'
		);
		const ref = doc(db, 'analytics', 'visitors');
		const snap = await getDoc(ref);
		if (snap.exists()) {
			const current = Number(snap.data()?.total ?? 0);
			const counted = sessionStorage.getItem('ea_visited');
			if (!counted) {
				await updateDoc(ref, { total: increment(1), lastVisit: serverTimestamp() });
				sessionStorage.setItem('ea_visited', '1');
				return current + 1;
			}
			return current || 1;
		} else {
			await setDoc(ref, { total: 1, lastVisit: serverTimestamp() });
			sessionStorage.setItem('ea_visited', '1');
			return 1;
		}
	} catch {
		return null;
	}
}

/* ── 2. BLOG POSTS (matches original firebase.js: posts, status=published, coverUrl/videoUrl) ── */
export async function fetchBlogPosts(): Promise<BlogPost[] | null> {
	const db = await getDb();
	if (!db) return null;
	try {
		const { collection, getDocs } = await import('firebase/firestore');
		const snap = await getDocs(collection(db, 'posts'));
		const rawPosts: Array<{ id: string; data: Record<string, unknown>; ms: number }> = [];
		snap.forEach((d) => {
			const data = d.data() as Record<string, unknown>;
			if (!data.status || data.status === 'published') {
				const createdAt = data.createdAt as { toMillis?: () => number; toDate?: () => Date } | undefined;
				const ms = createdAt?.toMillis?.() ?? 0;
				rawPosts.push({ id: d.id, data, ms });
			}
		});
		rawPosts.sort((a, b) => b.ms - a.ms);

		return rawPosts.map(({ id, data }) => {
			const createdAt = data.createdAt as { toDate?: () => Date } | undefined;
			const formattedDate =
				createdAt?.toDate?.()?.toLocaleDateString('en-US', {
					day: 'numeric',
					month: 'long',
					year: 'numeric'
				}) ?? String(data.date ?? '—');

			const rawContent = data.content ?? '';
			const paragraphs = Array.isArray(rawContent)
				? rawContent.map(String)
				: String(rawContent)
						.split(/\n+/)
						.map((p) => p.trim())
						.filter(Boolean);

			const rawVideo = data.videoUrl ?? data.videoEmbed;
			let videoEmbed: string | undefined;
			if (rawVideo) {
				const vStr = String(rawVideo);
				const ytId = vStr.match(/(?:youtu\.be\/|v=)([^&?]+)/)?.[1];
				videoEmbed = ytId ? `https://www.youtube.com/embed/${ytId}` : vStr;
			}

			const cover = data.coverUrl ?? data.heroImage;

			return {
				id,
				title: String(data.title ?? 'Untitled'),
				category: String(data.category ?? 'Article'),
				date: formattedDate,
				readTime: String(data.readTime ?? '3 min read'),
				excerpt: String(data.excerpt ?? String(rawContent).substring(0, 120)).trim(),
				content: paragraphs,
				heroImage: cover ? String(cover) : undefined,
				videoEmbed,
				gallery: Array.isArray(data.gallery) ? data.gallery.map(String) : undefined
			} satisfies BlogPost;
		});
	} catch {
		return null;
	}
}

/* ── 3. CONTACT MESSAGES (matches original firebase.js: messages + isRead: false) ── */
export async function submitContactMessage(payload: {
	name: string;
	email: string;
	subject: string;
	message: string;
}): Promise<boolean> {
	const db = await getDb();
	if (!db) return false;
	try {
		const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
		await addDoc(collection(db, 'messages'), {
			...payload,
			createdAt: serverTimestamp(),
			isRead: false
		});
		return true;
	} catch {
		return false;
	}
}
